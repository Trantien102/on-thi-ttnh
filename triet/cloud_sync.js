/* ============================================================================
 * ON-THI CLOUD SYNC — Cross-Device Login, Smart Merge & Instant Transfer
 * Zero external dependencies · Pure-JS Local QR Encoder · 100% Client-Side
 * Syncs ttnh_quiz_state_v1 + triet_quiz_state_v1 together across Portal/TTNH/Triet
 * ============================================================================ */
(function () {
  "use strict";

  if (window.__ONTHI_CLOUD_SYNC_LOADED__) return;
  window.__ONTHI_CLOUD_SYNC_LOADED__ = true;

  const TTNH_KEY = "ttnh_quiz_state_v1";
  const TRIET_KEY = "triet_quiz_state_v1";
  const AUTH_KEY = "onthi_cloud_auth_v1";
  const META_KEY = "onthi_cloud_meta_v1";
  const GIST_FILENAME = "on-thi-cloud-sync-v1.json";
  const GIST_DESC = "On Thi Cloud Sync (Private Backup)";
  const DEBOUNCE_MS = 1500;
  const VISIBILITY_COOLDOWN_MS = 8000;

  // Preserve native localStorage.setItem before hooking
  const origSetItem = Storage.prototype.setItem;
  let isInternalWrite = false;
  let debounceTimer = null;
  let syncInFlight = false;
  let pendingPushAfterSync = false;
  let lastPullAt = 0;

  function rawSetItem(key, val) {
    isInternalWrite = true;
    try {
      origSetItem.call(window.localStorage, key, val);
    } finally {
      isInternalWrite = false;
    }
  }

  function safeParseJSON(raw, fallback) {
    if (!raw || typeof raw !== "string") return fallback;
    try { return JSON.parse(raw); } catch (_) { return fallback; }
  }

  function readAuth() {
    return safeParseJSON(localStorage.getItem(AUTH_KEY), null);
  }

  function writeAuth(authObj) {
    if (!authObj) localStorage.removeItem(AUTH_KEY);
    else rawSetItem(AUTH_KEY, JSON.stringify(authObj));
  }

  function readMeta() {
    return safeParseJSON(localStorage.getItem(META_KEY), {
      lastSyncedAt: 0,
      status: "idle",
      error: ""
    });
  }

  function writeMeta(patch) {
    const cur = Object.assign(readMeta(), patch || {});
    rawSetItem(META_KEY, JSON.stringify(cur));
    updateSyncButtonUI();
    return cur;
  }

  function readSubjectState(key) {
    const parsed = safeParseJSON(localStorage.getItem(key), null);
    return normalizeSubjectState(parsed, key);
  }

  function normalizeSubjectState(raw, key) {
    const p = raw && typeof raw === "object" ? raw : {};
    const out = {
      records: (p.records && typeof p.records === "object") ? p.records : {},
      bookmarks: (p.bookmarks && typeof p.bookmarks === "object") ? p.bookmarks : {},
      customQuestions: Array.isArray(p.customQuestions) ? p.customQuestions : [],
      autoplayOnWrong: !!p.autoplayOnWrong,
      playbackSpeed: (typeof p.playbackSpeed === "number" && p.playbackSpeed > 0) ? p.playbackSpeed : 1,
      resetAt: Number(p.resetAt) || 0,
      updatedAt: Number(p.updatedAt) || 0
    };
    if (key === TTNH_KEY) {
      out.solvedFormulas = (p.solvedFormulas && typeof p.solvedFormulas === "object") ? p.solvedFormulas : {};
    } else {
      out.studioSolved = (p.studioSolved && typeof p.studioSolved === "object") ? p.studioSolved : {};
    }
    return out;
  }

  function buildLocalPayload() {
    const ttnh = readSubjectState(TTNH_KEY);
    const triet = readSubjectState(TRIET_KEY);
    const updatedAt = Math.max(ttnh.updatedAt || 0, triet.updatedAt || 0, Date.now());
    return {
      schema: 1,
      updatedAt,
      ttnh,
      triet
    };
  }

  // ==========================================================================
  // SMART NON-DESTRUCTIVE MERGE ENGINE
  // ==========================================================================
  function scoreRecord(rec) {
    if (!rec || typeof rec !== "object") return -1;
    let s = 0;
    if (rec.status === "correct") s = 3;
    else if (rec.status === "wrong") s = 2;
    else if (rec.status === "unsure") s = 1;
    if (rec.selected !== null && rec.selected !== undefined) s += 0.5;
    return s;
  }

  function pickPref(lVal, rVal, defVal, lUpd, rUpd) {
    const lNon = lVal !== undefined && lVal !== defVal;
    const rNon = rVal !== undefined && rVal !== defVal;
    if (lNon && rNon) return lUpd >= rUpd ? lVal : rVal;
    if (lNon) return lVal;
    if (rNon) return rVal;
    return defVal;
  }

  function unionTruthyMap(a, b) {
    const out = {};
    if (a && typeof a === "object") {
      Object.keys(a).forEach((k) => { if (a[k]) out[k] = true; });
    }
    if (b && typeof b === "object") {
      Object.keys(b).forEach((k) => { if (b[k]) out[k] = true; });
    }
    return out;
  }

  function mergeCustomQuestions(localArr, remoteArr) {
    const seen = new Set();
    const out = [];
    const add = (arr) => {
      if (!Array.isArray(arr)) return;
      arr.forEach((item) => {
        if (!item || typeof item !== "object") return;
        const id = item.id ? String(item.id) : JSON.stringify(item);
        if (!seen.has(id)) {
          seen.add(id);
          out.push(item);
        }
      });
    };
    add(localArr);
    add(remoteArr);
    return out;
  }

  function mergeSubjectState(localRaw, remoteRaw, key) {
    const local = normalizeSubjectState(localRaw, key);
    const remote = normalizeSubjectState(remoteRaw, key);

    const localResetAt = Number(local.resetAt) || 0;
    const remoteResetAt = Number(remote.resetAt) || 0;
    const effectiveResetAt = Math.max(localResetAt, remoteResetAt);

    const lUpd = Number(local.updatedAt) || 0;
    const rUpd = Number(remote.updatedAt) || 0;

    const mergedRecords = {};
    const allIds = new Set([
      ...Object.keys(local.records || {}),
      ...Object.keys(remote.records || {})
    ]);

    allIds.forEach((qid) => {
      const lRec = local.records[qid];
      const rRec = remote.records[qid];

      const lRecTs = lRec ? (Number(lRec.ts) || lUpd || 0) : -1;
      const rRecTs = rRec ? (Number(rRec.ts) || rUpd || 0) : -1;

      const lValid = !!lRec && (remoteResetAt === 0 || lRecTs >= remoteResetAt);
      const rValid = !!rRec && (localResetAt === 0 || rRecTs >= localResetAt);

      if (lValid && rValid) {
        const lExactTs = Number(lRec.ts) || 0;
        const rExactTs = Number(rRec.ts) || 0;
        if (lExactTs > rExactTs) {
          mergedRecords[qid] = Object.assign({}, lRec);
        } else if (rExactTs > lExactTs) {
          mergedRecords[qid] = Object.assign({}, rRec);
        } else {
          mergedRecords[qid] = Object.assign({}, scoreRecord(lRec) >= scoreRecord(rRec) ? lRec : rRec);
        }
      } else if (lValid) {
        mergedRecords[qid] = Object.assign({}, lRec);
      } else if (rValid) {
        mergedRecords[qid] = Object.assign({}, rRec);
      }
    });

    const merged = {
      records: mergedRecords,
      bookmarks: unionTruthyMap(local.bookmarks, remote.bookmarks),
      customQuestions: mergeCustomQuestions(local.customQuestions, remote.customQuestions),
      autoplayOnWrong: pickPref(local.autoplayOnWrong, remote.autoplayOnWrong, false, lUpd, rUpd),
      playbackSpeed: pickPref(local.playbackSpeed, remote.playbackSpeed, 1, lUpd, rUpd),
      resetAt: effectiveResetAt,
      updatedAt: Math.max(lUpd, rUpd)
    };

    if (key === TTNH_KEY) {
      merged.solvedFormulas = unionTruthyMap(local.solvedFormulas, remote.solvedFormulas);
    } else {
      merged.studioSolved = unionTruthyMap(local.studioSolved, remote.studioSolved);
    }
    return merged;
  }

  function applyMergedPayload(remotePayload, sourceLabel) {
    if (!remotePayload || typeof remotePayload !== "object") return buildLocalPayload();
    const localTtnh = readSubjectState(TTNH_KEY);
    const localTriet = readSubjectState(TRIET_KEY);
    const mergedTtnh = mergeSubjectState(localTtnh, remotePayload.ttnh || {}, TTNH_KEY);
    const mergedTriet = mergeSubjectState(localTriet, remotePayload.triet || {}, TRIET_KEY);

    rawSetItem(TTNH_KEY, JSON.stringify(mergedTtnh));
    rawSetItem(TRIET_KEY, JSON.stringify(mergedTriet));

    const mergedPayload = {
      schema: 1,
      updatedAt: Math.max(
        Number(remotePayload.updatedAt) || 0,
        mergedTtnh.updatedAt || 0,
        mergedTriet.updatedAt || 0,
        Date.now()
      ),
      ttnh: mergedTtnh,
      triet: mergedTriet
    };

    dispatchStateSynced(sourceLabel || "cloud");
    return mergedPayload;
  }

  function dispatchStateSynced(source) {
    try {
      window.dispatchEvent(new CustomEvent("onthi-state-synced", {
        detail: { source: source || "sync", ts: Date.now() }
      }));
    } catch (_) {}
    refreshModalStats();
  }

  function statesEqual(a, b) {
    try {
      const strip = (p) => JSON.stringify({
        ttnh: Object.assign({}, p.ttnh, { updatedAt: 0 }),
        triet: Object.assign({}, p.triet, { updatedAt: 0 })
      });
      return strip(a) === strip(b);
    } catch (_) {
      return false;
    }
  }

  // ==========================================================================
  // BASE64URL, COMPRESSION (CompressionStream + Fallback) & SHA-256
  // ==========================================================================
  function bytesToBase64Url(bytes) {
    let bin = "";
    const chunk = 0x8000;
    for (let i = 0; i < bytes.length; i += chunk) {
      bin += String.fromCharCode.apply(null, bytes.subarray(i, i + chunk));
    }
    return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
  }

  function base64UrlToBytes(str) {
    let b64 = String(str || "").trim().replace(/-/g, "+").replace(/_/g, "/");
    while (b64.length % 4) b64 += "=";
    const bin = atob(b64);
    const out = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
    return out;
  }

  function encodeJsonB64Url(obj) {
    const bytes = new TextEncoder().encode(JSON.stringify(obj));
    return bytesToBase64Url(bytes);
  }

  function decodeJsonB64Url(str) {
    const bytes = base64UrlToBytes(str);
    return JSON.parse(new TextDecoder().decode(bytes));
  }

  async function compressUtf8(text) {
    const rawBytes = new TextEncoder().encode(text);
    if (typeof CompressionStream === "function") {
      try {
        const cs = new CompressionStream("deflate-raw");
        const writer = cs.writable.getWriter();
        writer.write(rawBytes);
        writer.close();
        const buf = await new Response(cs.readable).arrayBuffer();
        const compressed = new Uint8Array(buf);
        if (compressed.length < rawBytes.length) {
          return "z." + bytesToBase64Url(compressed);
        }
      } catch (_) {}
    }
    return "r." + bytesToBase64Url(rawBytes);
  }

  async function decompressUtf8(packed) {
    const clean = String(packed || "").trim();
    if (clean.startsWith("z.")) {
      if (typeof DecompressionStream !== "function") {
        throw new Error("Trình duyệt không hỗ trợ giải nén deflate-raw.");
      }
      const bytes = base64UrlToBytes(clean.slice(2));
      const ds = new DecompressionStream("deflate-raw");
      const writer = ds.writable.getWriter();
      writer.write(bytes);
      writer.close();
      const buf = await new Response(ds.readable).arrayBuffer();
      return new TextDecoder().decode(buf);
    }
    if (clean.startsWith("r.")) {
      return new TextDecoder().decode(base64UrlToBytes(clean.slice(2)));
    }
    // Raw base64url JSON fallback
    return new TextDecoder().decode(base64UrlToBytes(clean));
  }

  // SHA-256 via WebCrypto with pure-JS fallback (works even on non-HTTPS LAN)
  function sha256FallbackHex(str) {
    const bytes = new TextEncoder().encode(str);
    const K = [
      0x428a2f98,0x71374491,0xb5c0fbcf,0xe9b5dba5,0x3956c25b,0x59f111f1,0x923f82a4,0xab1c5ed5,
      0xd807aa98,0x12835b01,0x243185be,0x550c7dc3,0x72be5d74,0x80deb1fe,0x9bdc06a7,0xc19bf174,
      0xe49b69c1,0xefbe4786,0x0fc19dc6,0x240ca1cc,0x2de92c6f,0x4a7484aa,0x5cb0a9dc,0x76f988da,
      0x983e5152,0xa831c66d,0xb00327c8,0xbf597fc7,0xc6e00bf3,0xd5a79147,0x06ca6351,0x14292967,
      0x27b70a85,0x2e1b2138,0x4d2c6dfc,0x53380d13,0x650a7354,0x766a0abb,0x81c2c92e,0x92722c85,
      0xa2bfe8a1,0xa81a664b,0xc24b8b70,0xc76c51a3,0xd192e819,0xd6990624,0xf40e3585,0x106aa070,
      0x19a4c116,0x1e376c08,0x2748774c,0x34b0bcb5,0x391c0cb3,0x4ed8aa4a,0x5b9cca4f,0x682e6ff3,
      0x748f82ee,0x78a5636f,0x84c87814,0x8cc70208,0x90befffa,0xa4506ceb,0xbef9a3f7,0xc67178f2
    ];
    let h0=0x6a09e667, h1=0xbb67ae85, h2=0x3c6ef372, h3=0xa54ff53a;
    let h4=0x510e527f, h5=0x9b05688c, h6=0x1f83d9ab, h7=0x5be0cd19;
    const bitLen = bytes.length * 8;
    const paddedLen = Math.ceil((bytes.length + 9) / 64) * 64;
    const buf = new Uint8Array(paddedLen);
    buf.set(bytes);
    buf[bytes.length] = 0x80;
    const dv = new DataView(buf.buffer);
    dv.setUint32(paddedLen - 8, Math.floor(bitLen / 0x100000000), false);
    dv.setUint32(paddedLen - 4, bitLen >>> 0, false);
    const w = new Uint32Array(64);
    const rotr = (x, n) => (x >>> n) | (x << (32 - n));
    for (let off = 0; off < paddedLen; off += 64) {
      for (let i = 0; i < 16; i++) w[i] = dv.getUint32(off + i * 4, false);
      for (let i = 16; i < 64; i++) {
        const s0 = rotr(w[i-15], 7) ^ rotr(w[i-15], 18) ^ (w[i-15] >>> 3);
        const s1 = rotr(w[i-2], 17) ^ rotr(w[i-2], 19) ^ (w[i-2] >>> 10);
        w[i] = (w[i-16] + s0 + w[i-7] + s1) >>> 0;
      }
      let a=h0, b=h1, c=h2, d=h3, e=h4, f=h5, g=h6, h=h7;
      for (let i = 0; i < 64; i++) {
        const S1 = rotr(e, 6) ^ rotr(e, 11) ^ rotr(e, 25);
        const ch = (e & f) ^ (~e & g);
        const t1 = (h + S1 + ch + K[i] + w[i]) >>> 0;
        const S0 = rotr(a, 2) ^ rotr(a, 13) ^ rotr(a, 22);
        const maj = (a & b) ^ (a & c) ^ (b & c);
        const t2 = (S0 + maj) >>> 0;
        h=g; g=f; f=e; e=(d+t1)>>>0; d=c; c=b; b=a; a=(t1+t2)>>>0;
      }
      h0=(h0+a)>>>0; h1=(h1+b)>>>0; h2=(h2+c)>>>0; h3=(h3+d)>>>0;
      h4=(h4+e)>>>0; h5=(h5+f)>>>0; h6=(h6+g)>>>0; h7=(h7+h)>>>0;
    }
    return [h0,h1,h2,h3,h4,h5,h6,h7].map((n) => n.toString(16).padStart(8, "0")).join("");
  }

  async function sha256Hex(str) {
    if (window.crypto && window.crypto.subtle && typeof window.crypto.subtle.digest === "function") {
      try {
        const buf = await window.crypto.subtle.digest("SHA-256", new TextEncoder().encode(str));
        return Array.from(new Uint8Array(buf)).map((b) => b.toString(16).padStart(2, "0")).join("");
      } catch (_) {}
    }
    return sha256FallbackHex(str);
  }

  // ==========================================================================
  // COMPACT SNAPSHOT PACKING / UNPACKING (TAB 3)
  // ==========================================================================
  function compactSubject(st, key) {
    const out = {};
    const recs = {};
    let hasRec = false;
    Object.keys(st.records || {}).forEach((qid) => {
      const r = st.records[qid];
      if (!r) return;
      const sc = r.status === "correct" ? "c" : r.status === "wrong" ? "w" : "u";
      const arr = [r.selected === undefined ? null : r.selected, sc];
      if (r.ts) arr.push(Math.floor(r.ts / 1000));
      recs[qid] = arr;
      hasRec = true;
    });
    if (hasRec) out.r = recs;

    const bm = Object.keys(st.bookmarks || {}).filter((k) => st.bookmarks[k]);
    if (bm.length) out.b = bm;

    if (key === TTNH_KEY) {
      const sf = Object.keys(st.solvedFormulas || {}).filter((k) => st.solvedFormulas[k]);
      if (sf.length) out.f = sf;
    } else {
      const ss = Object.keys(st.studioSolved || {}).filter((k) => st.studioSolved[k]);
      if (ss.length) out.s = ss;
    }

    if (Array.isArray(st.customQuestions) && st.customQuestions.length) out.q = st.customQuestions;
    if (st.autoplayOnWrong) out.a = 1;
    if (st.playbackSpeed && st.playbackSpeed !== 1) out.sp = st.playbackSpeed;
    if (st.resetAt) out.ra = st.resetAt;
    if (st.updatedAt) out.ua = st.updatedAt;
    return out;
  }

  function expandSubject(c, key) {
    const src = c && typeof c === "object" ? c : {};
    const records = {};
    if (src.r && typeof src.r === "object") {
      Object.keys(src.r).forEach((qid) => {
        const v = src.r[qid];
        if (Array.isArray(v)) {
          const stStr = v[1] === "c" ? "correct" : v[1] === "w" ? "wrong" : "unsure";
          const rec = { selected: v[0] === undefined ? null : v[0], status: stStr };
          if (v[2]) rec.ts = v[2] > 1e11 ? v[2] : v[2] * 1000;
          records[qid] = rec;
        } else if (v && typeof v === "object") {
          records[qid] = v;
        }
      });
    }
    const bookmarks = {};
    if (Array.isArray(src.b)) src.b.forEach((k) => { bookmarks[k] = true; });
    const out = {
      records,
      bookmarks,
      customQuestions: Array.isArray(src.q) ? src.q : [],
      autoplayOnWrong: !!src.a,
      playbackSpeed: src.sp || 1,
      resetAt: Number(src.ra) || 0,
      updatedAt: Number(src.ua) || 0
    };
    if (key === TTNH_KEY) {
      const sf = {};
      if (Array.isArray(src.f)) src.f.forEach((k) => { sf[k] = true; });
      out.solvedFormulas = sf;
    } else {
      const ss = {};
      if (Array.isArray(src.s)) src.s.forEach((k) => { ss[k] = true; });
      out.studioSolved = ss;
    }
    return out;
  }

  async function packSnapshotCode() {
    const tCompact = compactSubject(readSubjectState(TTNH_KEY), TTNH_KEY);
    const pCompact = compactSubject(readSubjectState(TRIET_KEY), TRIET_KEY);
    const minimal = { v: 1 };
    if (Object.keys(tCompact).length) minimal.t = tCompact;
    if (Object.keys(pCompact).length) minimal.p = pCompact;
    const packed = await compressUtf8(JSON.stringify(minimal));
    return "ONTHI1_" + packed;
  }

  async function unpackSnapshotInput(rawInput) {
    let str = String(rawInput || "").trim();
    if (!str) throw new Error("Vui lòng dán mã sao lưu hoặc đường link.");
    const hashIdx = str.indexOf("#onthi_snap=");
    if (hashIdx !== -1) {
      str = decodeURIComponent(str.slice(hashIdx + "#onthi_snap=".length).split("&")[0].trim());
    }
    if (str.startsWith("ONTHI1_")) str = str.slice("ONTHI1_".length);
    const jsonText = await decompressUtf8(str);
    const obj = JSON.parse(jsonText);
    if (obj && obj.schema === 1 && (obj.ttnh || obj.triet)) {
      return obj;
    }
    if (!obj || obj.v !== 1) throw new Error("Mã sao lưu không đúng định dạng.");
    return {
      schema: 1,
      updatedAt: Date.now(),
      ttnh: expandSubject(obj.t, TTNH_KEY),
      triet: expandSubject(obj.p, TRIET_KEY)
    };
  }

  // ==========================================================================
  // PURE-JS LOCAL QR CODE GENERATOR (ISO/IEC 18004, Byte Mode, Level L, V1-40)
  // Zero external requests — renders directly to <canvas>
  // ==========================================================================
  const QR = (function () {
    // ECC Level L: [ecCodewordsPerBlock, numBlocks] for versions 1..40
    const ECC_L = [
      null,
      [7,1],[10,1],[15,1],[20,1],[26,1],[18,2],[20,2],[24,2],[30,2],[18,4],
      [20,4],[24,4],[26,4],[30,4],[22,6],[24,6],[28,6],[30,6],[28,7],[28,8],
      [28,8],[28,9],[30,9],[30,10],[26,12],[28,12],[30,12],[30,13],[30,14],[30,15],
      [30,16],[30,17],[30,18],[30,19],[30,19],[30,20],[30,21],[30,22],[30,24],[30,25]
    ];

    function getNumRawDataModules(ver) {
      let res = (16 * ver + 128) * ver + 64;
      if (ver >= 2) {
        const na = Math.floor(ver / 7) + 2;
        res -= (25 * na - 10) * na - 55;
        if (ver >= 7) res -= 36;
      }
      return res;
    }

    function getDataCapacityBytes(ver) {
      const totalCW = Math.floor(getNumRawDataModules(ver) / 8);
      const [ecPerBlock, numBlocks] = ECC_L[ver];
      return totalCW - ecPerBlock * numBlocks;
    }

    function getAlignPos(ver) {
      if (ver === 1) return [];
      const na = Math.floor(ver / 7) + 2;
      const step = ver === 32 ? 26 : Math.ceil((ver * 4 + 4) / (na * 2 - 2)) * 2;
      const res = [6];
      for (let pos = ver * 4 + 10; res.length < na; pos -= step) {
        res.splice(1, 0, pos);
      }
      return res;
    }

    function gfMul(x, y) {
      let z = 0;
      for (let i = 7; i >= 0; i--) {
        z = (z << 1) ^ ((z >>> 7) * 0x11d);
        z ^= ((y >>> i) & 1) * x;
      }
      return z;
    }

    function rsDivisor(deg) {
      const res = new Uint8Array(deg);
      res[deg - 1] = 1;
      let root = 1;
      for (let i = 0; i < deg; i++) {
        for (let j = 0; j < deg; j++) {
          res[j] = gfMul(res[j], root);
          if (j + 1 < deg) res[j] ^= res[j + 1];
        }
        root = gfMul(root, 0x02);
      }
      return res;
    }

    function rsRemainder(data, divisor) {
      const res = new Uint8Array(divisor.length);
      for (let i = 0; i < data.length; i++) {
        const factor = data[i] ^ res[0];
        res.copyWithin(0, 1);
        res[res.length - 1] = 0;
        for (let j = 0; j < divisor.length; j++) {
          res[j] ^= gfMul(divisor[j], factor);
        }
      }
      return res;
    }

    function encode(text) {
      const dataBytes = new TextEncoder().encode(String(text || ""));
      let ver = 1;
      for (; ver <= 40; ver++) {
        const ccBits = ver <= 9 ? 8 : 16;
        const neededBits = 4 + ccBits + dataBytes.length * 8;
        if (neededBits <= getDataCapacityBytes(ver) * 8) break;
      }
      if (ver > 40) throw new Error("Dữ liệu quá dài để tạo mã QR.");

      const dataCapBytes = getDataCapacityBytes(ver);
      const dataCapBits = dataCapBytes * 8;
      const bb = [];
      const appendBits = (val, len) => {
        for (let i = len - 1; i >= 0; i--) bb.push((val >>> i) & 1);
      };

      // Mode indicator: Byte = 0100
      appendBits(4, 4);
      appendBits(dataBytes.length, ver <= 9 ? 8 : 16);
      for (let i = 0; i < dataBytes.length; i++) appendBits(dataBytes[i], 8);

      // Terminator + byte alignment
      appendBits(0, Math.min(4, dataCapBits - bb.length));
      while (bb.length % 8 !== 0) bb.push(0);
      for (let pad = 0xec; bb.length < dataCapBits; pad ^= 0xec ^ 0x11) {
        appendBits(pad, 8);
      }

      const dataCW = new Uint8Array(dataCapBytes);
      for (let i = 0; i < bb.length; i++) {
        dataCW[i >>> 3] |= bb[i] << (7 - (i & 7));
      }

      // Split into RS blocks & interleave
      const [ecLen, numBlocks] = ECC_L[ver];
      const totalCW = Math.floor(getNumRawDataModules(ver) / 8);
      const numShortBlocks = numBlocks - (totalCW % numBlocks);
      const shortBlockLen = Math.floor(totalCW / numBlocks);
      const shortDataLen = shortBlockLen - ecLen;
      const divisor = rsDivisor(ecLen);

      const blocks = [];
      let k = 0;
      for (let i = 0; i < numBlocks; i++) {
        const dLen = shortDataLen + (i < numShortBlocks ? 0 : 1);
        const dat = dataCW.subarray(k, k + dLen);
        k += dLen;
        const ecc = rsRemainder(dat, divisor);
        blocks.push({ dat, ecc });
      }

      const allCW = new Uint8Array(totalCW);
      let idx = 0;
      const maxDataLen = shortDataLen + (numShortBlocks < numBlocks ? 1 : 0);
      for (let i = 0; i < maxDataLen; i++) {
        for (let j = 0; j < numBlocks; j++) {
          if (i < blocks[j].dat.length) allCW[idx++] = blocks[j].dat[i];
        }
      }
      for (let i = 0; i < ecLen; i++) {
        for (let j = 0; j < numBlocks; j++) {
          allCW[idx++] = blocks[j].ecc[i];
        }
      }

      // Build matrix
      const size = ver * 4 + 17;
      const modules = Array.from({ length: size }, () => new Uint8Array(size));
      const isFunc = Array.from({ length: size }, () => new Uint8Array(size));

      const setFunc = (r, c, dark) => {
        modules[r][c] = dark ? 1 : 0;
        isFunc[r][c] = 1;
      };

      // Timing patterns
      for (let i = 0; i < size; i++) {
        setFunc(6, i, i % 2 === 0);
        setFunc(i, 6, i % 2 === 0);
      }

      // Finder patterns + separators
      const drawFinder = (cr, cc) => {
        for (let dr = -4; dr <= 4; dr++) {
          for (let dc = -4; dc <= 4; dc++) {
            const r = cr + dr, c = cc + dc;
            if (r >= 0 && r < size && c >= 0 && c < size) {
              const dist = Math.max(Math.abs(dr), Math.abs(dc));
              setFunc(r, c, dist !== 2 && dist !== 4);
            }
          }
        }
      };
      drawFinder(3, 3);
      drawFinder(3, size - 4);
      drawFinder(size - 4, 3);

      // Alignment patterns
      const alignPos = getAlignPos(ver);
      for (let i = 0; i < alignPos.length; i++) {
        for (let j = 0; j < alignPos.length; j++) {
          if ((i === 0 && j === 0) || (i === 0 && j === alignPos.length - 1) || (i === alignPos.length - 1 && j === 0)) {
            continue;
          }
          const cr = alignPos[i], cc = alignPos[j];
          for (let dr = -2; dr <= 2; dr++) {
            for (let dc = -2; dc <= 2; dc++) {
              setFunc(cr + dr, cc + dc, Math.max(Math.abs(dr), Math.abs(dc)) !== 1);
            }
          }
        }
      }

      // Format placeholder (will overwrite after mask choice)
      const drawFormatBits = (mask) => {
        const data = (1 << 3) | mask; // ECC L = 01
        let rem = data;
        for (let i = 0; i < 10; i++) rem = (rem << 1) ^ ((rem >>> 9) * 0x537);
        const bits = ((data << 10) | rem) ^ 0x5412;
        for (let i = 0; i <= 5; i++) setFunc(i, 8, ((bits >>> i) & 1) !== 0);
        setFunc(7, 8, ((bits >>> 6) & 1) !== 0);
        setFunc(8, 8, ((bits >>> 7) & 1) !== 0);
        setFunc(8, 7, ((bits >>> 8) & 1) !== 0);
        for (let i = 9; i < 15; i++) setFunc(8, 14 - i, ((bits >>> i) & 1) !== 0);

        for (let i = 0; i < 8; i++) setFunc(8, size - 1 - i, ((bits >>> i) & 1) !== 0);
        for (let i = 8; i < 15; i++) setFunc(size - 15 + i, 8, ((bits >>> i) & 1) !== 0);
        setFunc(size - 8, 8, true); // dark module
      };
      drawFormatBits(0);

      // Version info (ver >= 7)
      if (ver >= 7) {
        let rem = ver;
        for (let i = 0; i < 12; i++) rem = (rem << 1) ^ ((rem >>> 11) * 0x1f25);
        const bits = (ver << 12) | rem;
        for (let i = 0; i < 18; i++) {
          const dark = ((bits >>> i) & 1) !== 0;
          const a = size - 11 + (i % 3);
          const b = Math.floor(i / 3);
          setFunc(a, b, dark);
          setFunc(b, a, dark);
        }
      }

      // Zig-zag data placement
      let bitIdx = 0;
      const totalBits = allCW.length * 8;
      for (let right = size - 1; right >= 1; right -= 2) {
        if (right === 6) right = 5;
        const upward = ((right + 1) & 2) === 0;
        for (let vert = 0; vert < size; vert++) {
          const r = upward ? size - 1 - vert : vert;
          for (let j = 0; j < 2; j++) {
            const c = right - j;
            if (!isFunc[r][c]) {
              let dark = false;
              if (bitIdx < totalBits) {
                dark = ((allCW[bitIdx >>> 3] >>> (7 - (bitIdx & 7))) & 1) !== 0;
              }
              modules[r][c] = dark ? 1 : 0;
              bitIdx++;
            }
          }
        }
      }

      const applyMask = (mask) => {
        for (let r = 0; r < size; r++) {
          for (let c = 0; c < size; c++) {
            if (isFunc[r][c]) continue;
            let inv = false;
            switch (mask) {
              case 0: inv = (r + c) % 2 === 0; break;
              case 1: inv = r % 2 === 0; break;
              case 2: inv = c % 3 === 0; break;
              case 3: inv = (r + c) % 3 === 0; break;
              case 4: inv = (Math.floor(r / 2) + Math.floor(c / 3)) % 2 === 0; break;
              case 5: inv = (r * c) % 2 + (r * c) % 3 === 0; break;
              case 6: inv = ((r * c) % 2 + (r * c) % 3) % 2 === 0; break;
              case 7: inv = ((r + c) % 2 + (r * c) % 3) % 2 === 0; break;
            }
            if (inv) modules[r][c] ^= 1;
          }
        }
      };

      const penaltyScore = () => {
        let score = 0;
        // N1: adjacent same-color modules in rows & cols
        for (let r = 0; r < size; r++) {
          let run = 1;
          for (let c = 1; c < size; c++) {
            if (modules[r][c] === modules[r][c - 1]) {
              run++;
              if (run === 5) score += 3;
              else if (run > 5) score += 1;
            } else run = 1;
          }
        }
        for (let c = 0; c < size; c++) {
          let run = 1;
          for (let r = 1; r < size; r++) {
            if (modules[r][c] === modules[r - 1][c]) {
              run++;
              if (run === 5) score += 3;
              else if (run > 5) score += 1;
            } else run = 1;
          }
        }
        // N2: 2x2 blocks
        for (let r = 0; r < size - 1; r++) {
          for (let c = 0; c < size - 1; c++) {
            const v = modules[r][c];
            if (v === modules[r][c + 1] && v === modules[r + 1][c] && v === modules[r + 1][c + 1]) {
              score += 3;
            }
          }
        }
        // N4: dark/light balance
        let dark = 0;
        for (let r = 0; r < size; r++) {
          for (let c = 0; c < size; c++) if (modules[r][c]) dark++;
        }
        const total = size * size;
        const k5 = Math.ceil(Math.abs(dark * 20 - total * 10) / total) - 1;
        score += Math.max(0, k5) * 10;
        return score;
      };

      let bestMask = 0;
      let minPenalty = Infinity;
      for (let m = 0; m < 8; m++) {
        applyMask(m);
        drawFormatBits(m);
        const pen = penaltyScore();
        if (pen < minPenalty) {
          minPenalty = pen;
          bestMask = m;
        }
        applyMask(m); // revert
      }
      applyMask(bestMask);
      drawFormatBits(bestMask);

      return { size, version: ver, modules };
    }

    function drawToCanvas(canvas, text, maxPx) {
      if (!canvas) return null;
      const qr = encode(text);
      const quiet = 4;
      const totalMods = qr.size + quiet * 2;
      const target = maxPx || 220;
      const scale = Math.max(2, Math.floor(target / totalMods));
      const dim = totalMods * scale;
      canvas.width = dim;
      canvas.height = dim;
      const ctx = canvas.getContext("2d");
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, 0, dim, dim);
      ctx.fillStyle = "#0f172a";
      for (let r = 0; r < qr.size; r++) {
        for (let c = 0; c < qr.size; c++) {
          if (qr.modules[r][c]) {
            ctx.fillRect((c + quiet) * scale, (r + quiet) * scale, scale, scale);
          }
        }
      }
      return qr;
    }

    return { encode, drawToCanvas };
  })();

  // ==========================================================================
  // CLOUD PROVIDER 1: GITHUB GIST (PRIVATE, FREE)
  // ==========================================================================
  function ghHeaders(token) {
    return {
      "Authorization": "Bearer " + token,
      "Accept": "application/vnd.github+json",
      "X-GitHub-Api-Version": "2022-11-28"
    };
  }

  async function ghValidateUser(token) {
    const res = await fetch("https://api.github.com/user", {
      method: "GET",
      headers: ghHeaders(token)
    });
    if (res.status === 401) throw new Error("Mã khóa GitHub không hợp lệ hoặc đã hết hạn.");
    if (!res.ok) throw new Error("Không thể kết nối GitHub (HTTP " + res.status + ").");
    const user = await res.json();
    if (!user || !user.login) throw new Error("Không đọc được thông tin tài khoản GitHub.");
    return { username: user.login, avatar: user.avatar_url || "" };
  }

  async function ghFetchGistContent(token, gistId) {
    const res = await fetch("https://api.github.com/gists/" + encodeURIComponent(gistId), {
      method: "GET",
      headers: ghHeaders(token)
    });
    if (res.status === 404) return null;
    if (!res.ok) throw new Error("Không thể đọc Gist sao lưu (HTTP " + res.status + ").");
    const gist = await res.json();
    const file = gist && gist.files && gist.files[GIST_FILENAME];
    if (!file) return { gistId: gist.id, payload: null };
    let text = file.content || "";
    if (file.truncated && file.raw_url) {
      const r2 = await fetch(file.raw_url);
      if (r2.ok) text = await r2.text();
    }
    return { gistId: gist.id, payload: safeParseJSON(text, null) };
  }

  async function ghLocateOrReadGist(token, knownGistId) {
    if (knownGistId) {
      const found = await ghFetchGistContent(token, knownGistId);
      if (found) return found;
    }
    const res = await fetch("https://api.github.com/gists?per_page=100", {
      method: "GET",
      headers: ghHeaders(token)
    });
    if (res.status === 403) throw new Error("Mã khóa thiếu quyền 'gist'. Vui lòng tạo lại mã có tích chọn ô gist.");
    if (!res.ok) throw new Error("Không thể liệt kê Gist (HTTP " + res.status + ").");
    const list = await res.json();
    if (Array.isArray(list)) {
      const match = list.find((g) => g && g.files && Object.prototype.hasOwnProperty.call(g.files, GIST_FILENAME));
      if (match && match.id) {
        return await ghFetchGistContent(token, match.id);
      }
    }
    return null;
  }

  async function ghCreatePrivateGist(token, payload) {
    const res = await fetch("https://api.github.com/gists", {
      method: "POST",
      headers: Object.assign(ghHeaders(token), { "Content-Type": "application/json" }),
      body: JSON.stringify({
        description: GIST_DESC,
        public: false,
        files: {
          [GIST_FILENAME]: { content: JSON.stringify(payload) }
        }
      })
    });
    if (res.status === 403 || res.status === 404) {
      throw new Error("Mã khóa không có quyền tạo Gist riêng tư (cần tích scope 'gist').");
    }
    if (!res.ok) throw new Error("Không tạo được Gist sao lưu (HTTP " + res.status + ").");
    const gist = await res.json();
    return gist.id;
  }

  async function ghPatchGist(token, gistId, payload) {
    const res = await fetch("https://api.github.com/gists/" + encodeURIComponent(gistId), {
      method: "PATCH",
      headers: Object.assign(ghHeaders(token), { "Content-Type": "application/json" }),
      body: JSON.stringify({
        files: {
          [GIST_FILENAME]: { content: JSON.stringify(payload) }
        }
      })
    });
    if (res.status === 404) {
      // Gist deleted externally -> recreate
      return await ghCreatePrivateGist(token, payload);
    }
    if (!res.ok) throw new Error("Không thể đẩy dữ liệu lên Gist (HTTP " + res.status + ").");
    return gistId;
  }

  async function loginWithGithubToken(rawToken) {
    const token = String(rawToken || "").trim();
    if (!token || token.length < 10) {
      throw new Error("Vui lòng dán mã khóa GitHub hợp lệ (ghp_... hoặc github_pat_...).");
    }
    writeMeta({ status: "syncing", error: "" });
    try {
      const user = await ghValidateUser(token);
      const existing = await ghLocateOrReadGist(token, null);
      let gistId;
      let merged;
      if (existing && existing.gistId) {
        gistId = existing.gistId;
        merged = existing.payload ? applyMergedPayload(existing.payload, "github-login") : buildLocalPayload();
        if (!existing.payload || !statesEqual(merged, existing.payload)) {
          gistId = await ghPatchGist(token, gistId, merged);
        }
      } else {
        merged = buildLocalPayload();
        gistId = await ghCreatePrivateGist(token, merged);
        dispatchStateSynced("github-login");
      }
      writeAuth({
        mode: "github",
        token,
        username: user.username,
        avatar: user.avatar,
        gistId,
        loggedInAt: Date.now()
      });
      lastPullAt = Date.now();
      writeMeta({ status: "synced", lastSyncedAt: Date.now(), error: "" });
      return { username: user.username, gistId, merged };
    } catch (err) {
      writeMeta({ status: "error", error: err.message || "Lỗi đăng nhập GitHub" });
      throw err;
    }
  }

  // ==========================================================================
  // CLOUD PROVIDER 2: USERNAME + PASSWORD VIA GOOGLE APPS SCRIPT
  // ==========================================================================
  const APPS_SCRIPT_TEMPLATE = `// Dán toàn bộ đoạn mã này vào https://script.google.com
// Triển khai -> Lần triển khai mới -> Ứng dụng web -> Quyền truy cập: Bất kỳ ai
function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    var req = JSON.parse(e.postData.contents);
    var user = String(req.username || "").trim().toLowerCase().replace(/[^a-z0-9._-]/g, "");
    var hash = String(req.passHash || "");
    if (!user || hash.length < 32) return jsonOut({ ok: false, error: "Thông tin đăng nhập không hợp lệ." });
    var props = PropertiesService.getScriptProperties();
    var authKey = "U_AUTH_" + user;
    var savedHash = props.getProperty(authKey);
    if (savedHash && savedHash !== hash) {
      return jsonOut({ ok: false, error: "Sai mật khẩu cho tài khoản @" + user });
    }
    if (!savedHash) props.setProperty(authKey, hash);
    var fileName = "onthi_sync_" + user + ".json";
    var files = DriveApp.getFilesByName(fileName);
    var file = files.hasNext() ? files.next() : null;
    if (req.action === "push" && req.payload) {
      var text = JSON.stringify(req.payload);
      if (file) file.setContent(text);
      else DriveApp.createFile(fileName, text, MimeType.PLAIN_TEXT);
      return jsonOut({ ok: true, saved: true });
    }
    var payload = file ? JSON.parse(file.getBlob().getDataAsString() || "null") : null;
    return jsonOut({ ok: true, payload: payload });
  } catch (err) {
    return jsonOut({ ok: false, error: String(err) });
  } finally {
    lock.releaseLock();
  }
}
function jsonOut(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}`;

  async function appsScriptCall(endpointUrl, bodyObj) {
    // Use text/plain to avoid CORS preflight with Google Apps Script Web Apps
    const res = await fetch(endpointUrl, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify(bodyObj)
    });
    if (!res.ok) throw new Error("Cloud Server trả về lỗi HTTP " + res.status);
    const data = await res.json();
    if (!data || !data.ok) {
      throw new Error((data && data.error) || "Cloud Server từ chối yêu cầu.");
    }
    return data;
  }

  async function loginWithAppsScript(endpointUrl, username, passwordOrHash, isAlreadyHashed) {
    const url = String(endpointUrl || "").trim();
    const user = String(username || "").trim().toLowerCase();
    if (!/^https:\/\/script\.google\.com\/macros\/s\/.+/.test(url) && !/^https?:\/\/.+/.test(url)) {
      throw new Error("URL Web App không hợp lệ (cần bắt đầu bằng https://script.google.com/macros/s/...).");
    }
    if (!/^[a-z0-9._-]{3,32}$/.test(user)) {
      throw new Error("Tên đăng nhập dài 3–32 ký tự, chỉ gồm chữ thường, số, dấu chấm, gạch ngang hoặc gạch dưới.");
    }
    if (!isAlreadyHashed && (!passwordOrHash || String(passwordOrHash).length < 4)) {
      throw new Error("Mật khẩu cần tối thiểu 4 ký tự.");
    }

    writeMeta({ status: "syncing", error: "" });
    try {
      const passHash = isAlreadyHashed
        ? String(passwordOrHash)
        : await sha256Hex("onthi_v1:" + user + ":" + String(passwordOrHash));

      const pulled = await appsScriptCall(url, { action: "pull", username: user, passHash });
      const remotePayload = pulled.payload || null;
      const merged = remotePayload ? applyMergedPayload(remotePayload, "appsscript-login") : buildLocalPayload();
      if (!remotePayload || !statesEqual(merged, remotePayload)) {
        await appsScriptCall(url, { action: "push", username: user, passHash, payload: merged });
      }

      writeAuth({
        mode: "appsscript",
        endpointUrl: url,
        username: user,
        passHash,
        loggedInAt: Date.now()
      });
      lastPullAt = Date.now();
      writeMeta({ status: "synced", lastSyncedAt: Date.now(), error: "" });
      return { username: user, merged };
    } catch (err) {
      writeMeta({ status: "error", error: err.message || "Lỗi kết nối Cloud Server" });
      throw err;
    }
  }

  // ==========================================================================
  // UNIFIED SYNC ORCHESTRATOR (PULL + MERGE + PUSH, DEBOUNCED AUTO-PUSH)
  // ==========================================================================
  async function syncNow(opts) {
    const options = opts || {};
    const auth = readAuth();
    if (!auth) return null;
    if (syncInFlight) {
      if (options.pushOnly) pendingPushAfterSync = true;
      return null;
    }
    syncInFlight = true;
    writeMeta({ status: "syncing", error: "" });

    try {
      if (auth.mode === "github") {
        if (options.pushOnly && auth.gistId) {
          const payload = buildLocalPayload();
          const newId = await ghPatchGist(auth.token, auth.gistId, payload);
          if (newId !== auth.gistId) {
            auth.gistId = newId;
            writeAuth(auth);
          }
        } else {
          const existing = await ghLocateOrReadGist(auth.token, auth.gistId);
          let gistId = existing ? existing.gistId : null;
          let merged;
          if (existing && existing.payload) {
            merged = applyMergedPayload(existing.payload, "github-pull");
            if (!statesEqual(merged, existing.payload)) {
              gistId = await ghPatchGist(auth.token, gistId, merged);
            }
          } else if (gistId) {
            merged = buildLocalPayload();
            gistId = await ghPatchGist(auth.token, gistId, merged);
          } else {
            merged = buildLocalPayload();
            gistId = await ghCreatePrivateGist(auth.token, merged);
          }
          if (gistId && gistId !== auth.gistId) {
            auth.gistId = gistId;
            writeAuth(auth);
          }
          lastPullAt = Date.now();
        }
      } else if (auth.mode === "appsscript") {
        if (options.pushOnly) {
          await appsScriptCall(auth.endpointUrl, {
            action: "push",
            username: auth.username,
            passHash: auth.passHash,
            payload: buildLocalPayload()
          });
        } else {
          const pulled = await appsScriptCall(auth.endpointUrl, {
            action: "pull",
            username: auth.username,
            passHash: auth.passHash
          });
          const merged = pulled.payload ? applyMergedPayload(pulled.payload, "appsscript-pull") : buildLocalPayload();
          if (!pulled.payload || !statesEqual(merged, pulled.payload)) {
            await appsScriptCall(auth.endpointUrl, {
              action: "push",
              username: auth.username,
              passHash: auth.passHash,
              payload: merged
            });
          }
          lastPullAt = Date.now();
        }
      }

      writeMeta({ status: "synced", lastSyncedAt: Date.now(), error: "" });
      if (options.toast) showSyncToast("☁️ Đã đồng bộ tiến độ 2 môn lên Cloud!");
      return true;
    } catch (err) {
      writeMeta({ status: "error", error: err.message || "Lỗi đồng bộ Cloud" });
      if (options.toast) showSyncToast("⚠️ " + (err.message || "Lỗi đồng bộ Cloud"));
      return false;
    } finally {
      syncInFlight = false;
      if (pendingPushAfterSync) {
        pendingPushAfterSync = false;
        scheduleDebouncedPush();
      }
    }
  }

  function scheduleDebouncedPush() {
    const auth = readAuth();
    if (!auth) return;
    clearTimeout(debounceTimer);
    debounceTimer = setTimeout(() => {
      syncNow({ pushOnly: true, toast: false });
    }, DEBOUNCE_MS);
  }

  // Hook localStorage.setItem globally to detect state writes immediately
  Storage.prototype.setItem = function (key, value) {
    origSetItem.call(this, key, value);
    if (this === window.localStorage && !isInternalWrite && (key === TTNH_KEY || key === TRIET_KEY)) {
      scheduleDebouncedPush();
      refreshModalStats();
    }
  };

  // Sync across open tabs on same device
  window.addEventListener("storage", (e) => {
    if (e.key === TTNH_KEY || e.key === TRIET_KEY) {
      dispatchStateSynced("storage-tab");
    } else if (e.key === AUTH_KEY || e.key === META_KEY) {
      updateSyncButtonUI();
      renderModalBody();
    }
  });

  // Pull fresh state when switching back to tab on phone/PC
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible") {
      const auth = readAuth();
      if (auth && Date.now() - lastPullAt > VISIBILITY_COOLDOWN_MS) {
        syncNow({ pushOnly: false, toast: false });
      }
    }
  });

  // ==========================================================================
  // LINK BUILDERS & HASH AUTO-LOGIN / AUTO-SNAPSHOT IMPORT
  // ==========================================================================
  function getBasePageUrl() {
    try {
      return window.location.href.split("#")[0];
    } catch (_) {
      return "";
    }
  }

  function buildMobileLoginLink(auth) {
    if (!auth) return "";
    let cred;
    if (auth.mode === "github") {
      cred = { m: "gh", t: auth.token };
    } else if (auth.mode === "appsscript") {
      cred = { m: "as", u: auth.endpointUrl, n: auth.username, h: auth.passHash };
    } else {
      return "";
    }
    return getBasePageUrl() + "#onthi_login=" + encodeJsonB64Url(cred);
  }

  function wipeUrlHash() {
    try {
      window.history.replaceState(null, "", window.location.pathname + window.location.search);
    } catch (_) {}
  }

  async function processIncomingHash() {
    const hash = window.location.hash || "";
    if (hash.startsWith("#onthi_login=")) {
      const encoded = hash.slice("#onthi_login=".length).split("&")[0];
      wipeUrlHash();
      try {
        const cred = decodeJsonB64Url(decodeURIComponent(encoded));
        if (cred && cred.m === "gh" && cred.t) {
          showSyncToast("☁️ Đang đăng nhập tự động & đồng bộ từ Cloud...");
          const info = await loginWithGithubToken(cred.t);
          renderModalBody();
          showSyncToast("✅ Đã đăng nhập @" + info.username + " & gộp tiến độ thành công!");
        } else if (cred && cred.m === "as" && cred.u && cred.n && cred.h) {
          showSyncToast("🔐 Đang đăng nhập tự động & đồng bộ Cloud...");
          const info = await loginWithAppsScript(cred.u, cred.n, cred.h, true);
          renderModalBody();
          showSyncToast("✅ Đã đăng nhập @" + info.username + " & đồng bộ tiến độ!");
        }
      } catch (err) {
        showSyncToast("⚠️ Lỗi link đăng nhập: " + (err.message || "Không hợp lệ"));
      }
      return true;
    }

    if (hash.startsWith("#onthi_snap=")) {
      const encoded = hash.slice("#onthi_snap=".length).split("&")[0];
      wipeUrlHash();
      try {
        const payload = await unpackSnapshotInput(decodeURIComponent(encoded));
        const merged = applyMergedPayload(payload, "hash-snapshot");
        const c1 = Object.keys(merged.ttnh.records || {}).length;
        const c2 = Object.keys(merged.triet.records || {}).length;
        if (readAuth()) scheduleDebouncedPush();
        showSyncToast(`✅ Đã chuyển & gộp tiến độ tức thì (${c1} câu TTNH · ${c2} câu Triết)!`);
      } catch (err) {
        showSyncToast("⚠️ Không đọc được link tiến độ: " + (err.message || "Dữ liệu lỗi"));
      }
      return true;
    }
    return false;
  }

  // ==========================================================================
  // CLIPBOARD & TOAST HELPERS
  // ==========================================================================
  let syncToastTimer = null;
  function showSyncToast(msg) {
    let el = document.getElementById("onthi-sync-toast");
    if (!el) {
      el = document.createElement("div");
      el.id = "onthi-sync-toast";
      document.body.appendChild(el);
    }
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(syncToastTimer);
    syncToastTimer = setTimeout(() => el.classList.remove("show"), 3400);
  }

  async function copyTextSafe(text) {
    if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
      try {
        await navigator.clipboard.writeText(text);
        return true;
      } catch (_) {}
    }
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.cssText = "position:fixed;left:-9999px;top:0;opacity:0;";
    document.body.appendChild(ta);
    ta.select();
    let ok = false;
    try { ok = document.execCommand("copy"); } catch (_) {}
    document.body.removeChild(ta);
    return ok;
  }

  function escapeHtml(s) {
    return String(s || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function formatRelativeTime(ts) {
    if (!ts) return "Chưa đồng bộ";
    const d = new Date(ts);
    const pad = (n) => String(n).padStart(2, "0");
    return `${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())} · ${pad(d.getDate())}/${pad(d.getMonth() + 1)}`;
  }

  // ==========================================================================
  // INJECTED STYLES (SELF-CONTAINED, RESPONSIVE 390PX MOBILE + DESKTOP)
  // ==========================================================================
  const SYNC_CSS = `
    #onthi-sync-btn {
      display: inline-flex; align-items: center; gap: 7px;
      padding: 6px 13px; border-radius: 999px;
      font-family: inherit; font-size: 12.5px; font-weight: 800;
      border: 1.5px solid #0ea5e9; background: linear-gradient(135deg, #f0f9ff, #e0f2fe);
      color: #0369a1; cursor: pointer; white-space: nowrap;
      transition: all 0.16s ease; max-width: 100%;
      box-shadow: 0 2px 8px rgba(14, 165, 233, 0.15);
    }
    #onthi-sync-btn:hover { transform: translateY(-1px); box-shadow: 0 6px 16px rgba(14, 165, 233, 0.24); }
    #onthi-sync-btn.is-portal {
      background: rgba(255, 255, 255, 0.14); border-color: rgba(253, 224, 71, 0.55);
      color: #ffffff; backdrop-filter: blur(8px); padding: 7px 14px; font-size: 13px;
    }
    #onthi-sync-btn.is-portal:hover { background: rgba(255, 255, 255, 0.24); }
    #onthi-sync-btn.is-logged {
      background: #ecfdf5; border-color: #34d399; color: #065f46;
    }
    #onthi-sync-btn.is-portal.is-logged {
      background: rgba(16, 185, 129, 0.22); border-color: #6ee7b7; color: #ecfdf5;
    }
    #onthi-sync-btn.is-error {
      background: #fef2f2; border-color: #f87171; color: #b91c1c;
    }
    #onthi-sync-btn.is-portal.is-error {
      background: rgba(239, 68, 68, 0.28); border-color: #fca5a5; color: #fee2e2;
    }
    #onthi-sync-btn .onthi-dot {
      width: 8px; height: 8px; border-radius: 50%; flex-shrink: 0;
      background: #0ea5e9; display: inline-block;
    }
    #onthi-sync-btn.is-logged .onthi-dot { background: #10b981; box-shadow: 0 0 0 3px rgba(16,185,129,0.22); }
    #onthi-sync-btn.is-syncing .onthi-dot {
      background: transparent; border: 2px solid currentColor; border-top-color: transparent;
      width: 11px; height: 11px; animation: onthiSpin 0.8s linear infinite; box-shadow: none;
    }
    #onthi-sync-btn.is-error .onthi-dot { background: #ef4444; box-shadow: 0 0 0 3px rgba(239,68,68,0.22); }
    #onthi-sync-btn .onthi-btn-txt { overflow: hidden; text-overflow: ellipsis; max-width: 220px; }
    @keyframes onthiSpin { to { transform: rotate(360deg); } }

    #onthi-sync-backdrop {
      position: fixed; inset: 0; z-index: 9999;
      background: rgba(15, 23, 42, 0.64); backdrop-filter: blur(4px);
      display: none; align-items: center; justify-content: center; padding: 12px;
      font-family: "Segoe UI", system-ui, -apple-system, sans-serif;
    }
    #onthi-sync-backdrop.open { display: flex; }
    #onthi-sync-dialog {
      background: #ffffff; color: #0f172a;
      width: 100%; max-width: 560px; max-height: 92vh;
      border-radius: 22px; overflow-y: auto; overflow-x: hidden;
      box-shadow: 0 28px 70px rgba(15, 23, 42, 0.36);
      border: 1px solid rgba(15, 23, 42, 0.10);
      display: flex; flex-direction: column;
    }
    .os-head {
      background: linear-gradient(130deg, #0f172a, #1e3a5f 60%, #0f766e);
      color: #ffffff; padding: 18px 20px 16px;
      display: flex; align-items: flex-start; justify-content: space-between; gap: 12px;
    }
    .os-head h3 { margin: 0 0 3px; font-size: 17.5px; font-weight: 900; line-height: 1.3; }
    .os-head p { margin: 0; font-size: 12.5px; color: rgba(255,255,255,0.84); line-height: 1.4; }
    .os-close {
      background: rgba(255,255,255,0.16); color: #fff; border: 1px solid rgba(255,255,255,0.28);
      border-radius: 10px; width: 32px; height: 32px; flex-shrink: 0;
      font-size: 15px; font-weight: 800; cursor: pointer;
    }
    .os-close:hover { background: rgba(255,255,255,0.28); }

    .os-stats-strip {
      display: flex; align-items: center; justify-content: space-between; gap: 8px; flex-wrap: wrap;
      background: #f8fafc; border-bottom: 1px solid #e2e8f0;
      padding: 9px 18px; font-size: 12.2px; color: #475569; font-weight: 700;
    }
    .os-tabs {
      display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 6px;
      padding: 12px 16px 0; background: #ffffff;
    }
    .os-tab {
      border: 1.5px solid #e2e8f0; background: #f8fafc; color: #475569;
      border-radius: 12px; padding: 9px 6px; font-size: 12.2px; font-weight: 800;
      cursor: pointer; text-align: center; line-height: 1.25; font-family: inherit;
      transition: all 0.14s ease;
    }
    .os-tab:hover { border-color: #94a3b8; color: #0f172a; }
    .os-tab.active {
      background: #0f766e; border-color: #0f766e; color: #ffffff;
      box-shadow: 0 4px 12px rgba(15, 118, 110, 0.24);
    }

    .os-body { padding: 16px 18px 20px; display: flex; flex-direction: column; gap: 13px; }
    .os-pane { display: none; flex-direction: column; gap: 12px; }
    .os-pane.active { display: flex; }

    .os-card {
      background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 14px; padding: 13px 14px;
      display: flex; flex-direction: column; gap: 9px;
    }
    .os-card.green { background: #ecfdf5; border-color: #a7f3d0; }
    .os-card.amber { background: #fffbeb; border-color: #fde68a; }
    .os-card h4 { margin: 0; font-size: 14px; font-weight: 800; color: #0f172a; }
    .os-note { font-size: 12.5px; color: #475569; line-height: 1.48; margin: 0; }

    .os-field { display: flex; flex-direction: column; gap: 5px; }
    .os-field label { font-size: 12.3px; font-weight: 800; color: #334155; }
    .os-input-wrap { display: flex; gap: 6px; align-items: center; }
    .os-input, .os-textarea {
      width: 100%; max-width: 100%; box-sizing: border-box;
      border: 1.5px solid #cbd5e1; border-radius: 10px;
      padding: 9px 11px; font-size: 13.5px; font-family: inherit;
      background: #ffffff; color: #0f172a;
    }
    .os-input:focus, .os-textarea:focus { outline: none; border-color: #0f766e; box-shadow: 0 0 0 3px rgba(15,118,110,0.14); }
    .os-textarea { min-height: 82px; resize: vertical; font-family: Consolas, monospace; font-size: 12px; }

    .os-row { display: flex; gap: 8px; flex-wrap: wrap; align-items: center; }
    .os-btn {
      display: inline-flex; align-items: center; justify-content: center; gap: 6px;
      border: 1.5px solid #cbd5e1; background: #ffffff; color: #0f172a;
      border-radius: 10px; padding: 9px 13px; font-size: 13px; font-weight: 800;
      cursor: pointer; text-decoration: none; font-family: inherit;
      transition: all 0.14s ease; box-sizing: border-box;
    }
    .os-btn:hover:not(:disabled) { transform: translateY(-1px); box-shadow: 0 4px 12px rgba(15,23,42,0.10); }
    .os-btn:disabled { opacity: 0.55; cursor: not-allowed; }
    .os-btn.primary { background: #0f766e; border-color: #0f766e; color: #ffffff; }
    .os-btn.primary:hover:not(:disabled) { background: #0b5d56; }
    .os-btn.gold { background: #f59e0b; border-color: #d97706; color: #1c1917; }
    .os-btn.blue { background: #0284c7; border-color: #0284c7; color: #ffffff; }
    .os-btn.danger { background: #fef2f2; border-color: #fca5a5; color: #b91c1c; }
    .os-btn.full { width: 100%; }
    .os-btn.sm { padding: 7px 10px; font-size: 12.2px; }

    .os-err {
      background: #fef2f2; border: 1px solid #fca5a5; color: #991b1b;
      border-radius: 10px; padding: 9px 11px; font-size: 12.5px; font-weight: 700;
      display: none;
    }
    .os-err.show { display: block; }
    .os-ok {
      background: #ecfdf5; border: 1px solid #6ee7b7; color: #065f46;
      border-radius: 10px; padding: 9px 11px; font-size: 12.5px; font-weight: 700;
      display: none;
    }
    .os-ok.show { display: block; }

    .os-qr-box {
      display: flex; flex-direction: column; align-items: center; gap: 8px;
      background: #ffffff; border: 1px dashed #94a3b8; border-radius: 14px;
      padding: 14px; text-align: center;
    }
    .os-qr-box canvas {
      display: block; max-width: 100%; height: auto;
      border-radius: 8px; border: 1px solid #e2e8f0; image-rendering: pixelated;
    }

    .os-details {
      background: #f8fafc; border: 1px solid #cbd5e1; border-radius: 12px; padding: 10px 12px;
    }
    .os-details summary {
      font-size: 12.8px; font-weight: 800; color: #0f766e; cursor: pointer;
    }
    .os-code {
      background: #0f172a; color: #e2e8f0; border-radius: 10px;
      padding: 10px; font-size: 11px; line-height: 1.45;
      overflow-x: auto; max-height: 180px; margin: 8px 0;
      font-family: Consolas, monospace; white-space: pre;
    }

    #onthi-sync-toast {
      position: fixed; bottom: 20px; left: 50%; transform: translate(-50%, 16px);
      background: #0f172a; color: #ffffff; border: 1.5px solid #facc15;
      border-radius: 12px; padding: 10px 16px; font-size: 13px; font-weight: 800;
      box-shadow: 0 14px 36px rgba(15, 23, 42, 0.34); z-index: 10050;
      opacity: 0; pointer-events: none; transition: all 0.2s ease;
      max-width: calc(100vw - 24px); text-align: center;
      font-family: "Segoe UI", system-ui, sans-serif;
    }
    #onthi-sync-toast.show { opacity: 1; transform: translate(-50%, 0); }

    @media (max-width: 480px) {
      .os-head { padding: 15px 15px 13px; }
      .os-tabs { padding: 10px 12px 0; gap: 5px; }
      .os-tab { font-size: 11.4px; padding: 8px 4px; }
      .os-body { padding: 13px 13px 16px; }
      #onthi-sync-btn { font-size: 11.8px; padding: 5px 10px; }
      #onthi-sync-btn .onthi-btn-txt { max-width: 155px; }
    }
  `;

  // ==========================================================================
  // MODAL & TOPBAR BUTTON MOUNTING + EVENT WIRING
  // ==========================================================================
  let activeModalTab = "github";
  let uiMounted = false;

  function injectStyles() {
    if (document.getElementById("onthi-sync-style")) return;
    const style = document.createElement("style");
    style.id = "onthi-sync-style";
    style.textContent = SYNC_CSS;
    document.head.appendChild(style);
  }

  function mountButton() {
    if (document.getElementById("onthi-sync-btn")) return;
    const btn = document.createElement("button");
    btn.type = "button";
    btn.id = "onthi-sync-btn";
    btn.innerHTML = `<span class="onthi-dot"></span><span class="onthi-btn-txt">☁️ Đăng nhập sao lưu</span>`;
    btn.addEventListener("click", openSyncModal);

    const portalSlot = document.getElementById("onthi-portal-sync-slot");
    const portalSwitcher = document.querySelector(".portal-switcher");
    const topbarInner = document.querySelector(".topbar-inner");

    if (portalSlot) {
      btn.classList.add("is-portal");
      portalSlot.appendChild(btn);
    } else if (portalSwitcher) {
      portalSwitcher.appendChild(btn);
    } else if (topbarInner) {
      topbarInner.appendChild(btn);
    } else {
      const hero = document.querySelector(".hero");
      if (hero) {
        btn.classList.add("is-portal");
        btn.style.cssText = "position:absolute;top:16px;right:16px;z-index:5;";
        hero.appendChild(btn);
      } else {
        btn.style.cssText = "position:fixed;top:12px;right:12px;z-index:900;";
        document.body.appendChild(btn);
      }
    }
    updateSyncButtonUI();
  }

  function updateSyncButtonUI() {
    const btn = document.getElementById("onthi-sync-btn");
    if (!btn) return;
    const auth = readAuth();
    const meta = readMeta();
    const txtEl = btn.querySelector(".onthi-btn-txt");
    btn.classList.remove("is-logged", "is-syncing", "is-error");

    if (!auth) {
      txtEl.textContent = "☁️ Đăng nhập sao lưu";
      btn.title = "Đăng nhập để đồng bộ tiến độ giữa Máy tính & Điện thoại";
      return;
    }

    const handle = "@" + (auth.username || "user");
    if (meta.status === "syncing") {
      btn.classList.add("is-logged", "is-syncing");
      txtEl.textContent = `☁️ ${handle} · Đang đồng bộ...`;
      btn.title = "Đang đồng bộ dữ liệu lên Cloud...";
    } else if (meta.status === "error") {
      btn.classList.add("is-error");
      txtEl.textContent = `☁️ ${handle} · Lỗi đồng bộ`;
      btn.title = meta.error || "Lỗi đồng bộ — bấm để thử lại";
    } else {
      btn.classList.add("is-logged");
      txtEl.textContent = `☁️ ${handle} · Đã đồng bộ`;
      btn.title = "Đã đồng bộ lúc " + formatRelativeTime(meta.lastSyncedAt);
    }
  }

  function buildModalShell() {
    if (document.getElementById("onthi-sync-backdrop")) return;
    const backdrop = document.createElement("div");
    backdrop.id = "onthi-sync-backdrop";
    backdrop.innerHTML = `
      <div id="onthi-sync-dialog" role="dialog" aria-modal="true" aria-label="Đồng bộ Cloud">
        <div class="os-head">
          <div>
            <h3>☁️ Đồng bộ &amp; Sao lưu Tiến độ 2 Môn</h3>
            <p>Gộp thông minh lịch sử làm bài giữa Máy tính &amp; Điện thoại (không làm mất câu đã luyện).</p>
          </div>
          <button type="button" class="os-close" id="os-btn-close" aria-label="Đóng">✕</button>
        </div>

        <div class="os-stats-strip">
          <span id="os-local-counts">📊 Hiện có: 0 câu TTNH · 0 câu Triết</span>
          <span id="os-last-sync">Chưa kết nối Cloud</span>
        </div>

        <div class="os-tabs" id="os-tabs">
          <button type="button" class="os-tab active" data-os-tab="github">☁️ Đăng nhập Cloud<br><small style="font-weight:600;opacity:0.85;">GitHub Gist</small></button>
          <button type="button" class="os-tab" data-os-tab="appsscript">🔐 Tên ĐN + Mật khẩu<br><small style="font-weight:600;opacity:0.85;">Cloud riêng</small></button>
          <button type="button" class="os-tab" data-os-tab="instant">📲 Chuyển tức thì<br><small style="font-weight:600;opacity:0.85;">Không cần ĐN</small></button>
        </div>

        <div class="os-body">
          <!-- TAB 1: GITHUB GIST -->
          <div class="os-pane active" id="os-pane-github"></div>

          <!-- TAB 2: APPS SCRIPT USERNAME + PASSWORD -->
          <div class="os-pane" id="os-pane-appsscript"></div>

          <!-- TAB 3: INSTANT SNAPSHOT / QR / FILE JSON -->
          <div class="os-pane" id="os-pane-instant">
            <div class="os-card">
              <h4>📤 Gửi tiến độ từ máy này sang Điện thoại / Máy khác</h4>
              <p class="os-note">Nén gọn toàn bộ tiến độ cả 2 môn thành Mã ngắn hoặc Link + Mã QR — không cần tạo tài khoản.</p>
              <div class="os-row">
                <button type="button" class="os-btn primary" id="os-btn-gen-code">📋 Tạo Mã sao lưu nhanh</button>
                <button type="button" class="os-btn blue" id="os-btn-copy-snap-link">🔗 Copy Link chuyển sang Điện thoại</button>
              </div>
              <div id="os-snap-output-wrap" style="display:none;">
                <textarea class="os-textarea" id="os-snap-output" readonly rows="3"></textarea>
              </div>
              <div class="os-qr-box" id="os-snap-qr-wrap" style="display:none;">
                <canvas id="onthi-qr-snap"></canvas>
                <div class="os-note" id="os-snap-qr-caption">📱 Quét QR bằng camera điện thoại để nhập tiến độ tức thì!</div>
              </div>
            </div>

            <div class="os-card">
              <h4>📥 Khôi phục &amp; Gộp tiến độ từ Mã hoặc Link</h4>
              <textarea class="os-textarea" id="os-snap-input" placeholder="Dán Mã sao lưu (ONTHI1_...) hoặc Link (#onthi_snap=...) vào đây..."></textarea>
              <div class="os-err" id="os-snap-err"></div>
              <div class="os-ok" id="os-snap-ok"></div>
              <button type="button" class="os-btn gold full" id="os-btn-import-snap">📥 Khôi phục &amp; Gộp tiến độ</button>
            </div>

            <div class="os-card">
              <h4>💾 Sao lưu bằng File (.json)</h4>
              <div class="os-row">
                <button type="button" class="os-btn" id="os-btn-download-json">⬇️ Tải file sao lưu (.json)</button>
                <button type="button" class="os-btn" id="os-btn-upload-json">⬆️ Nhập file sao lưu (.json)</button>
                <input type="file" id="os-file-json" accept=".json,application/json" style="display:none;" />
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
    document.body.appendChild(backdrop);

    // Wire modal chrome & Tab 3 static controls
    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop) closeSyncModal();
    });
    document.getElementById("os-btn-close").addEventListener("click", closeSyncModal);
    document.getElementById("os-tabs").addEventListener("click", (e) => {
      const tab = e.target.closest("[data-os-tab]");
      if (tab) switchModalTab(tab.dataset.osTab);
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && backdrop.classList.contains("open")) closeSyncModal();
    });

    // Tab 3 handlers
    document.getElementById("os-btn-gen-code").addEventListener("click", async () => {
      try {
        const code = await packSnapshotCode();
        const link = getBasePageUrl() + "#onthi_snap=" + encodeURIComponent(code);
        const wrap = document.getElementById("os-snap-output-wrap");
        const out = document.getElementById("os-snap-output");
        wrap.style.display = "block";
        out.value = code;
        await copyTextSafe(code);
        renderSnapshotQr(link);
        showSyncToast("📋 Đã tạo & copy Mã sao lưu (" + code.length + " ký tự)!");
      } catch (err) {
        showSyncToast("⚠️ Lỗi tạo mã: " + err.message);
      }
    });

    document.getElementById("os-btn-copy-snap-link").addEventListener("click", async () => {
      try {
        const code = await packSnapshotCode();
        const link = getBasePageUrl() + "#onthi_snap=" + encodeURIComponent(code);
        const wrap = document.getElementById("os-snap-output-wrap");
        const out = document.getElementById("os-snap-output");
        wrap.style.display = "block";
        out.value = link;
        await copyTextSafe(link);
        renderSnapshotQr(link);
        showSyncToast("🔗 Đã copy Link chuyển tiến độ sang Điện thoại!");
      } catch (err) {
        showSyncToast("⚠️ Lỗi tạo link: " + err.message);
      }
    });

    document.getElementById("os-btn-import-snap").addEventListener("click", async () => {
      const errEl = document.getElementById("os-snap-err");
      const okEl = document.getElementById("os-snap-ok");
      errEl.classList.remove("show");
      okEl.classList.remove("show");
      try {
        const raw = document.getElementById("os-snap-input").value;
        const payload = await unpackSnapshotInput(raw);
        const merged = applyMergedPayload(payload, "snapshot-import");
        const c1 = Object.keys(merged.ttnh.records || {}).length;
        const c2 = Object.keys(merged.triet.records || {}).length;
        if (readAuth()) scheduleDebouncedPush();
        document.getElementById("os-snap-input").value = "";
        okEl.textContent = `✅ Đã khôi phục & gộp xong! Hiện có ${c1} câu TTNH · ${c2} câu Triết (đã cập nhật ngay).`;
        okEl.classList.add("show");
        showSyncToast(`✅ Đã gộp tiến độ: ${c1} câu TTNH · ${c2} câu Triết!`);
      } catch (err) {
        errEl.textContent = "⚠️ " + (err.message || "Mã sao lưu không hợp lệ.");
        errEl.classList.add("show");
      }
    });

    document.getElementById("os-btn-download-json").addEventListener("click", () => {
      const payload = buildLocalPayload();
      const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      const d = new Date();
      const stamp = `${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, "0")}${String(d.getDate()).padStart(2, "0")}`;
      a.href = url;
      a.download = `on-thi-backup-${stamp}.json`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      showSyncToast("⬇️ Đã tải file sao lưu JSON!");
    });

    document.getElementById("os-btn-upload-json").addEventListener("click", () => {
      document.getElementById("os-file-json").click();
    });

    document.getElementById("os-file-json").addEventListener("change", (e) => {
      const file = e.target.files && e.target.files[0];
      e.target.value = "";
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        const errEl = document.getElementById("os-snap-err");
        const okEl = document.getElementById("os-snap-ok");
        errEl.classList.remove("show");
        okEl.classList.remove("show");
        try {
          const parsed = JSON.parse(String(reader.result || ""));
          let payload = parsed;
          if (!parsed || (!parsed.ttnh && !parsed.triet)) {
            throw new Error("File JSON không chứa dữ liệu ôn thi hợp lệ.");
          }
          const merged = applyMergedPayload(payload, "file-import");
          const c1 = Object.keys(merged.ttnh.records || {}).length;
          const c2 = Object.keys(merged.triet.records || {}).length;
          if (readAuth()) scheduleDebouncedPush();
          okEl.textContent = `✅ Đã nhập file & gộp tiến độ (${c1} câu TTNH · ${c2} câu Triết)!`;
          okEl.classList.add("show");
          showSyncToast("✅ Đã nhập file sao lưu thành công!");
        } catch (err) {
          errEl.textContent = "⚠️ " + (err.message || "Không đọc được file JSON.");
          errEl.classList.add("show");
        }
      };
      reader.readAsText(file);
    });
  }

  function renderSnapshotQr(link) {
    const qrWrap = document.getElementById("os-snap-qr-wrap");
    const canvas = document.getElementById("onthi-qr-snap");
    const cap = document.getElementById("os-snap-qr-caption");
    if (!qrWrap || !canvas) return;
    if (link.length <= 1800) {
      try {
        QR.drawToCanvas(canvas, link, 230);
        qrWrap.style.display = "flex";
        cap.textContent = "📱 Quét mã QR trên bằng camera điện thoại để chuyển tiến độ tức thì (tạo offline 100%).";
        return;
      } catch (_) {}
    }
    qrWrap.style.display = "flex";
    canvas.width = 0;
    canvas.height = 0;
    cap.textContent = "ℹ️ Tiến độ của bạn khá nhiều (" + link.length + " ký tự) nên vượt kích thước QR — hãy dùng nút Copy Link / Mã hoặc Tab 1 Cloud!";
  }

  function refreshModalStats() {
    const cEl = document.getElementById("os-local-counts");
    const sEl = document.getElementById("os-last-sync");
    if (!cEl || !sEl) return;
    const tRecs = Object.keys(readSubjectState(TTNH_KEY).records || {}).length;
    const pRecs = Object.keys(readSubjectState(TRIET_KEY).records || {}).length;
    cEl.textContent = `📊 Tiến độ máy này: ${tRecs} câu TTNH · ${pRecs} câu Triết`;
    const auth = readAuth();
    const meta = readMeta();
    if (!auth) {
      sEl.textContent = "Chưa đăng nhập Cloud";
    } else if (meta.status === "error") {
      sEl.textContent = "⚠️ Lỗi đồng bộ";
    } else {
      sEl.textContent = "☁️ " + formatRelativeTime(meta.lastSyncedAt);
    }
  }

  function renderGithubPane() {
    const pane = document.getElementById("os-pane-github");
    if (!pane) return;
    const auth = readAuth();
    const meta = readMeta();

    if (auth && auth.mode === "github") {
      const mobileLink = buildMobileLoginLink(auth);
      pane.innerHTML = `
        <div class="os-card green">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
            <div>
              <h4>✅ Đang đồng bộ tự động với GitHub Gist riêng tư</h4>
              <p class="os-note">Tài khoản: <strong>@${escapeHtml(auth.username)}</strong> · Gist 🔒 <code>${escapeHtml((auth.gistId || "").slice(0, 10))}...</code></p>
              <p class="os-note">Lần đồng bộ gần nhất: <strong>${escapeHtml(formatRelativeTime(meta.lastSyncedAt))}</strong></p>
            </div>
          </div>
          ${meta.status === "error" && meta.error ? `<div class="os-err show">⚠️ ${escapeHtml(meta.error)}</div>` : ""}
          <div class="os-row">
            <button type="button" class="os-btn primary" id="os-gh-sync-now">🔄 Đồng bộ ngay</button>
            <button type="button" class="os-btn danger" id="os-gh-logout">🚪 Đăng xuất</button>
          </div>
        </div>

        <div class="os-card">
          <h4>📱 Đăng nhập 1 chạm trên Điện thoại (Quét QR hoặc gửi Link)</h4>
          <p class="os-note">Mã QR được vẽ trực tiếp bằng JavaScript trên trình duyệt của bạn — <strong>không gửi mã khóa qua bất kỳ máy chủ bên thứ 3 nào</strong>.</p>
          <div class="os-qr-box">
            <canvas id="onthi-qr-github"></canvas>
            <div class="os-note">Dùng camera điện thoại quét QR này để tự động đăng nhập &amp; gộp tiến độ ngay!</div>
          </div>
          <button type="button" class="os-btn blue full" id="os-gh-copy-mobile">📋 Copy Link đăng nhập điện thoại</button>
        </div>
      `;

      const canvas = document.getElementById("onthi-qr-github");
      try { QR.drawToCanvas(canvas, mobileLink, 220); } catch (_) {}

      document.getElementById("os-gh-sync-now").addEventListener("click", async () => {
        await syncNow({ pushOnly: false, toast: true });
        renderModalBody();
      });
      document.getElementById("os-gh-logout").addEventListener("click", () => {
        writeAuth(null);
        writeMeta({ status: "idle", error: "", lastSyncedAt: 0 });
        renderModalBody();
        showSyncToast("🚪 Đã đăng xuất (tiến độ trên máy vẫn được giữ nguyên).");
      });
      document.getElementById("os-gh-copy-mobile").addEventListener("click", async () => {
        await copyTextSafe(mobileLink);
        showSyncToast("📋 Đã copy Link đăng nhập điện thoại — gửi qua Zalo/Messenger để mở 1 chạm!");
      });
    } else {
      pane.innerHTML = `
        <div class="os-card">
          <h4>☁️ Đồng bộ tự động qua GitHub Gist (Miễn phí · Lưu riêng tư 100%)</h4>
          <p class="os-note">Mỗi khi bạn trả lời câu hỏi trên máy tính hay điện thoại, tiến độ sẽ tự động sao lưu sau 1,5 giây và tự gộp thông minh khi mở lại.</p>
          <a class="os-btn gold full" href="https://github.com/settings/tokens/new?scopes=gist&description=OnThiCloudSync" target="_blank" rel="noopener noreferrer">
            🔑 Bước 1: Lấy mã khóa GitHub (chỉ quyền Gist)
          </a>
          <p class="os-note" style="font-size:12px;">Mẹo: Sau khi mở trang GitHub, chỉ cần cuộn xuống cuối bấm nút xanh <strong>"Generate token"</strong> rồi copy mã bắt đầu bằng <code>ghp_...</code> quay lại đây.</p>
        </div>

        <div class="os-card">
          <div class="os-field">
            <label for="os-gh-token">Bước 2: Dán mã khóa GitHub của bạn</label>
            <div class="os-input-wrap">
              <input type="password" id="os-gh-token" class="os-input" placeholder="ghp_... hoặc github_pat_..." autocomplete="off" />
              <button type="button" class="os-btn sm" id="os-gh-toggle-vis" title="Hiện/ẩn mã">👁</button>
            </div>
          </div>
          <div class="os-err" id="os-gh-err"></div>
          <button type="button" class="os-btn primary full" id="os-gh-login-btn">☁️ Đăng nhập &amp; Đồng bộ ngay</button>
        </div>
      `;

      const inp = document.getElementById("os-gh-token");
      const errEl = document.getElementById("os-gh-err");
      const btnLogin = document.getElementById("os-gh-login-btn");

      document.getElementById("os-gh-toggle-vis").addEventListener("click", () => {
        inp.type = inp.type === "password" ? "text" : "password";
      });

      btnLogin.addEventListener("click", async () => {
        errEl.classList.remove("show");
        btnLogin.disabled = true;
        btnLogin.textContent = "⏳ Đang xác thực & đồng bộ...";
        try {
          const res = await loginWithGithubToken(inp.value);
          renderModalBody();
          showSyncToast("✅ Đã đăng nhập @" + res.username + " & đồng bộ Cloud!");
        } catch (err) {
          errEl.textContent = "⚠️ " + (err.message || "Đăng nhập thất bại.");
          errEl.classList.add("show");
          btnLogin.disabled = false;
          btnLogin.textContent = "☁️ Đăng nhập & Đồng bộ ngay";
        }
      });
    }
  }

  function renderAppsScriptPane() {
    const pane = document.getElementById("os-pane-appsscript");
    if (!pane) return;
    const auth = readAuth();
    const meta = readMeta();

    if (auth && auth.mode === "appsscript") {
      const mobileLink = buildMobileLoginLink(auth);
      pane.innerHTML = `
        <div class="os-card green">
          <h4>✅ Đang đồng bộ với Cloud Server riêng (Apps Script)</h4>
          <p class="os-note">Tài khoản: <strong>@${escapeHtml(auth.username)}</strong> · Mật khẩu được mã hóa SHA-256 trên máy.</p>
          <p class="os-note">Lần đồng bộ gần nhất: <strong>${escapeHtml(formatRelativeTime(meta.lastSyncedAt))}</strong></p>
          ${meta.status === "error" && meta.error ? `<div class="os-err show">⚠️ ${escapeHtml(meta.error)}</div>` : ""}
          <div class="os-row">
            <button type="button" class="os-btn primary" id="os-as-sync-now">🔄 Đồng bộ ngay</button>
            <button type="button" class="os-btn danger" id="os-as-logout">🚪 Đăng xuất</button>
          </div>
        </div>

        <div class="os-card">
          <h4>📱 Đăng nhập 1 chạm trên Điện thoại</h4>
          <div class="os-qr-box">
            <canvas id="onthi-qr-apps"></canvas>
            <div class="os-note">Quét mã QR bằng điện thoại để đăng nhập tài khoản @${escapeHtml(auth.username)} ngay lập tức!</div>
          </div>
          <button type="button" class="os-btn blue full" id="os-as-copy-mobile">📋 Copy Link đăng nhập điện thoại</button>
        </div>
      `;

      try { QR.drawToCanvas(document.getElementById("onthi-qr-apps"), mobileLink, 220); } catch (_) {}

      document.getElementById("os-as-sync-now").addEventListener("click", async () => {
        await syncNow({ pushOnly: false, toast: true });
        renderModalBody();
      });
      document.getElementById("os-as-logout").addEventListener("click", () => {
        writeAuth(null);
        writeMeta({ status: "idle", error: "", lastSyncedAt: 0 });
        renderModalBody();
        showSyncToast("🚪 Đã đăng xuất (tiến độ trên máy vẫn được giữ nguyên).");
      });
      document.getElementById("os-as-copy-mobile").addEventListener("click", async () => {
        await copyTextSafe(mobileLink);
        showSyncToast("📋 Đã copy Link đăng nhập điện thoại!");
      });
    } else {
      const savedUrl = localStorage.getItem("onthi_appsscript_url_v1") || "";
      pane.innerHTML = `
        <div class="os-card">
          <h4>🔐 Đăng nhập bằng Tên đăng nhập + Mật khẩu</h4>
          <p class="os-note">Dùng Google Apps Script miễn phí của riêng bạn làm Cloud Server. Mật khẩu luôn được băm <strong>SHA-256</strong> trước khi gửi đi.</p>
          <div class="os-field">
            <label for="os-as-url">URL Web App Google Apps Script</label>
            <input type="url" id="os-as-url" class="os-input" value="${escapeHtml(savedUrl)}" placeholder="https://script.google.com/macros/s/.../exec" />
          </div>
          <div class="os-field">
            <label for="os-as-user">Tên đăng nhập (tự tạo mới nếu chưa có)</label>
            <input type="text" id="os-as-user" class="os-input" placeholder="VD: minhanh2026" autocomplete="username" />
          </div>
          <div class="os-field">
            <label for="os-as-pass">Mật khẩu</label>
            <input type="password" id="os-as-pass" class="os-input" placeholder="Tối thiểu 4 ký tự" autocomplete="current-password" />
          </div>
          <div class="os-err" id="os-as-err"></div>
          <button type="button" class="os-btn primary full" id="os-as-login-btn">🔐 Đăng nhập / Tạo tài khoản &amp; Đồng bộ</button>
        </div>

        <details class="os-details">
          <summary>📖 Chưa có URL? Bấm xem cách tạo miễn phí trong 60 giây ▾</summary>
          <p class="os-note" style="margin-top:8px;">
            1) Mở <a href="https://script.google.com/home/start" target="_blank" rel="noopener noreferrer"><strong>script.google.com</strong></a> ➔ bấm <strong>Dự án mới</strong>.<br>
            2) Xóa code mặc định, dán đoạn mã 30 dòng bên dưới vào và bấm Lưu.<br>
            3) Bấm <strong>Triển khai ➔ Lần triển khai mới ➔ Ứng dụng web</strong> (Ai có quyền truy cập: <strong>Bất kỳ ai</strong>).<br>
            4) Copy đường dẫn <code>.../exec</code> dán vào ô phía trên là xong!
          </p>
          <pre class="os-code" id="os-as-code">${escapeHtml(APPS_SCRIPT_TEMPLATE)}</pre>
          <button type="button" class="os-btn sm" id="os-as-copy-code">📋 Copy mã Apps Script</button>
        </details>
      `;

      document.getElementById("os-as-copy-code").addEventListener("click", async () => {
        await copyTextSafe(APPS_SCRIPT_TEMPLATE);
        showSyncToast("📋 Đã copy mã Google Apps Script!");
      });

      const btn = document.getElementById("os-as-login-btn");
      const errEl = document.getElementById("os-as-err");
      btn.addEventListener("click", async () => {
        errEl.classList.remove("show");
        const url = document.getElementById("os-as-url").value.trim();
        const user = document.getElementById("os-as-user").value.trim();
        const pass = document.getElementById("os-as-pass").value;
        if (url) rawSetItem("onthi_appsscript_url_v1", url);
        btn.disabled = true;
        btn.textContent = "⏳ Đang xác thực & đồng bộ...";
        try {
          const res = await loginWithAppsScript(url, user, pass, false);
          renderModalBody();
          showSyncToast("✅ Đã đăng nhập @" + res.username + " & đồng bộ Cloud!");
        } catch (err) {
          errEl.textContent = "⚠️ " + (err.message || "Lỗi kết nối Cloud Server.");
          errEl.classList.add("show");
          btn.disabled = false;
          btn.textContent = "🔐 Đăng nhập / Tạo tài khoản & Đồng bộ";
        }
      });
    }
  }

  function renderModalBody() {
    refreshModalStats();
    renderGithubPane();
    renderAppsScriptPane();
    updateSyncButtonUI();
  }

  function switchModalTab(tabName) {
    activeModalTab = tabName;
    document.querySelectorAll("#os-tabs .os-tab").forEach((b) => {
      b.classList.toggle("active", b.dataset.osTab === tabName);
    });
    document.querySelectorAll("#onthi-sync-dialog .os-pane").forEach((p) => {
      p.classList.toggle("active", p.id === "os-pane-" + tabName);
    });
  }

  function openSyncModal() {
    const auth = readAuth();
    if (auth && auth.mode === "appsscript") activeModalTab = "appsscript";
    else if (auth && auth.mode === "github") activeModalTab = "github";
    renderModalBody();
    switchModalTab(activeModalTab);
    const backdrop = document.getElementById("onthi-sync-backdrop");
    if (backdrop) backdrop.classList.add("open");
  }

  function closeSyncModal() {
    const backdrop = document.getElementById("onthi-sync-backdrop");
    if (backdrop) backdrop.classList.remove("open");
  }

  // Expose safe testing/integration API
  window.OnThiCloudSync = {
    open: openSyncModal,
    close: closeSyncModal,
    syncNow,
    mergeSubjectState,
    packSnapshotCode,
    unpackSnapshotInput,
    drawQrToCanvas: QR.drawToCanvas,
    encodeQr: QR.encode
  };

  // ==========================================================================
  // BOOTSTRAP
  // ==========================================================================
  function init() {
    if (uiMounted) return;
    uiMounted = true;
    injectStyles();
    mountButton();
    buildModalShell();

    // Defer hash/initial-pull one tick so app.js / portal listeners finish binding
    setTimeout(async () => {
      const handledHash = await processIncomingHash();
      if (!handledHash && readAuth()) {
        syncNow({ pushOnly: false, toast: false });
      }
    }, 0);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
