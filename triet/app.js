/* ============================================================================
 * ÔN THI TRIẾT HỌC MÁC – LÊNIN — APP CONTROLLER (361 MCQs · 36 Video Clips)
 * Split-Screen Practice + Auto Video Remediation + 50-Q Matrix Timed Exam
 * + Wrong-by-Clip Review + 36-Clip Library + Philosophy Mastery Studio
 * + 36 Flashcards + Word/PDF/Google Docs Auto-Clip Quiz Importer
 * ============================================================================ */
(function () {
  "use strict";

  const STORAGE_KEY = "triet_quiz_state_v1";
  const LETTERS = ["A", "B", "C", "D"];

  const CLIPS = Array.isArray(window.TRIET_VIDEO_CLIPS) ? window.TRIET_VIDEO_CLIPS : [];
  const CLIP_MAP = new Map(CLIPS.map((c) => [c.id, c]));
  const CHAPTERS = Array.isArray(window.TRIET_CHAPTERS) ? window.TRIET_CHAPTERS : [];
  const HANDBOOK = Array.isArray(window.TRIET_HANDBOOK) ? window.TRIET_HANDBOOK : [];
  const PHILOSOPHERS = Array.isArray(window.TRIET_PHILOSOPHERS) ? window.TRIET_PHILOSOPHERS : [];
  const TRAPS = Array.isArray(window.TRIET_TRAPS) ? window.TRIET_TRAPS : [];
  const ESSAYS = Array.isArray(window.TRIET_ESSAYS) ? window.TRIET_ESSAYS : [];
  const FLASHCARDS = Array.isArray(window.TRIET_FLASHCARDS) ? window.TRIET_FLASHCARDS : [];

  const BUILTIN_QUESTIONS = [
    ...(Array.isArray(window.TRIET_QUESTIONS_CH1) ? window.TRIET_QUESTIONS_CH1 : []),
    ...(Array.isArray(window.TRIET_QUESTIONS_CH2) ? window.TRIET_QUESTIONS_CH2 : []),
    ...(Array.isArray(window.TRIET_QUESTIONS_CH3) ? window.TRIET_QUESTIONS_CH3 : []),
    ...(Array.isArray(window.TRIET_QUESTIONS_BONUS) ? window.TRIET_QUESTIONS_BONUS : []),
  ];

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const p = JSON.parse(raw);
        return {
          records: p.records || {},
          bookmarks: p.bookmarks || {},
          studioSolved: p.studioSolved || {},
          customQuestions: Array.isArray(p.customQuestions) ? p.customQuestions : [],
          autoplayOnWrong: !!p.autoplayOnWrong,
          playbackSpeed: p.playbackSpeed || 1,
          resetAt: Number(p.resetAt) || 0,
          updatedAt: Number(p.updatedAt) || 0,
        };
      }
    } catch (_) {}
    return { records: {}, bookmarks: {}, studioSolved: {}, customQuestions: [], autoplayOnWrong: false, playbackSpeed: 1, resetAt: 0, updatedAt: 0 };
  }

  const state = loadState();
  function saveState() {
    state.updatedAt = Date.now();
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (_) {}
  }

  function getAllQuestions() { return [...BUILTIN_QUESTIONS, ...state.customQuestions]; }
  function getClip(id) { return CLIP_MAP.get(id) || CLIPS[0] || null; }
  function formatDuration(sec) {
    const s = Math.max(0, Math.round(sec || 0));
    return `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
  }
  function escapeHtml(str) {
    return String(str || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  function shuffleArr(arr) {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById("toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 2600);
  }

  function pauseAllVideos(exceptEl) {
    document.querySelectorAll("video").forEach((v) => {
      if (v !== exceptEl && !v.paused) { try { v.pause(); } catch (_) {} }
    });
  }

  function setSideVideoStatus(msg, isErr = false) {
    const el = document.getElementById("vp-status");
    if (!el) return;
    el.textContent = msg || "";
    el.classList.toggle("is-err", !!isErr);
  }

  function updateSidePlayButton() {
    const btn = document.getElementById("vp-toggle-play-btn");
    const v = document.getElementById("side-video");
    if (!btn || !v) return;
    btn.textContent = v.paused ? "▶ Phát clip" : "⏸ Tạm dừng";
  }

  function bindVideoSource(videoEl, clip, forceReload = false) {
    if (!videoEl || !clip) return;
    if (clip.ready) videoEl.poster = `./thumbs/${clip.id}.jpg`;
    if (forceReload || videoEl.dataset.loadedClip !== clip.id) {
      pauseAllVideos(null);
      videoEl.src = clip.ready ? clip.file : "";
      videoEl.dataset.loadedClip = clip.id;
      if (clip.ready) videoEl.load();
    }
    videoEl.playbackRate = state.playbackSpeed || 1;
  }

  function safePlayVideo(videoEl, clip, { fromStart = false, statusTarget = false } = {}) {
    if (!videoEl || !clip) return;
    if (!clip.ready) {
      if (statusTarget) setSideVideoStatus("⏳ Clip này đang được xuất MP4 — sẽ tự động phát ngay khi hoàn tất render!", false);
      return;
    }
    pauseAllVideos(videoEl);
    if (videoEl.dataset.loadedClip !== clip.id || !videoEl.currentSrc || videoEl.readyState === 0) {
      bindVideoSource(videoEl, clip, true);
    } else {
      videoEl.playbackRate = state.playbackSpeed || 1;
    }
    const startPlay = () => {
      try { if (fromStart) videoEl.currentTime = 0; else if (videoEl.currentTime === 0) videoEl.currentTime = 0.01; } catch (_) {}
      videoEl.muted = false;
      const p = videoEl.play();
      if (p && typeof p.then === "function") {
        p.then(() => { if (statusTarget) setSideVideoStatus(""); updateSidePlayButton(); }).catch((err) => {
          if (err && err.name === "NotAllowedError") {
            videoEl.muted = true;
            videoEl.play().then(() => {
              if (statusTarget) setSideVideoStatus("🔇 Trình duyệt tạm tắt tiếng — bấm biểu tượng loa trên video để bật tiếng!");
              updateSidePlayButton();
            }).catch(() => {});
          }
        });
      }
    };
    if (videoEl.readyState >= 2) startPlay();
    else {
      if (statusTarget) setSideVideoStatus("⏳ Đang tải clip bài giảng...");
      const onReady = () => { videoEl.removeEventListener("canplay", onReady); startPlay(); };
      videoEl.addEventListener("canplay", onReady, { once: true });
    }
  }

  // ---- View Switching (instant scroll-to-top fix!) ----
  let currentView = "home";
  function switchView(viewName) {
    pauseAllVideos(null);
    currentView = viewName;
    document.querySelectorAll(".view").forEach((v) => v.classList.remove("active"));
    const target = document.getElementById(`view-${viewName}`);
    if (target) target.classList.add("active");
    document.querySelectorAll(".nav-tab").forEach((t) => t.classList.toggle("active", t.dataset.view === viewName));

    if (viewName === "home") renderHome();
    if (viewName === "practice") {
      practice.sideClipLoaded = null;
      const sv = document.getElementById("side-video");
      if (sv) sv.dataset.loadedClip = "";
      renderPracticeQuestion();
    }
    if (viewName === "wrong") renderWrongView();
    if (viewName === "videos") renderVideoLibrary();
    if (viewName === "studio") renderStudioAll();
    if (viewName === "flashcards") renderFlashcard();
    if (viewName === "import") updateCustomCount();

    window.scrollTo({ top: 0, behavior: "instant" });
  }

  function updateGlobalBadges() {
    const allQ = getAllQuestions();
    let wrongCount = 0;
    allQ.forEach((q) => {
      const r = state.records[q.id];
      if (r && (r.status === "wrong" || r.status === "unsure")) wrongCount++;
    });
    const navBadge = document.getElementById("nav-wrong-count");
    if (navBadge) navBadge.textContent = String(wrongCount);
  }

  // ============================================================================
  // 1. HOME DASHBOARD
  // ============================================================================
  function renderHome() {
    const allQ = getAllQuestions();
    let done = 0, correct = 0, wrongOrUnsure = 0;
    const wrongClips = new Set();
    allQ.forEach((q) => {
      const r = state.records[q.id];
      if (!r) return;
      if (r.status === "correct") { done++; correct++; }
      else if (r.status === "wrong") { done++; wrongOrUnsure++; wrongClips.add(q.clipId); }
      else if (r.status === "unsure") { wrongOrUnsure++; wrongClips.add(q.clipId); }
    });
    const readyClips = CLIPS.filter((c) => c.ready).length;
    const acc = done ? Math.round((correct / done) * 100) : 0;
    document.getElementById("stat-total-q").textContent = String(allQ.length);
    document.getElementById("stat-accuracy").textContent = `${acc}%`;
    document.getElementById("stat-done-sub").textContent = `Đã làm ${done} câu · Đúng ${correct}`;
    document.getElementById("stat-wrong-q").textContent = String(wrongOrUnsure);
    document.getElementById("stat-total-clips").textContent = String(CLIPS.length);
    document.getElementById("stat-clips-sub").textContent =
      readyClips === CLIPS.length ? "36/36 clip bài giảng sẵn sàng phát" : `${readyClips}/${CLIPS.length} clip đã xuất MP4`;

    const banner = document.getElementById("home-wrong-banner");
    if (wrongOrUnsure > 0) {
      banner.classList.remove("hidden");
      document.getElementById("home-wrong-q-count").textContent = String(wrongOrUnsure);
      document.getElementById("home-wrong-clip-count").textContent = String(wrongClips.size);
    } else banner.classList.add("hidden");

    document.getElementById("home-chapters-grid").innerHTML = CHAPTERS.map((ch) => {
      const chQs = allQ.filter((q) => q.chapter === ch.id);
      const chClips = CLIPS.filter((c) => c.chapter === ch.id);
      let chOk = 0, chBad = 0;
      chQs.forEach((q) => {
        const r = state.records[q.id];
        if (!r) return;
        if (r.status === "correct") chOk++;
        else chBad++;
      });
      const pct = chQs.length ? Math.round((chOk / chQs.length) * 100) : 0;
      return `
        <article class="chapter-card">
          <div class="ch-top">
            <div class="ch-icon" style="background:${ch.bg}; color:${ch.color};">${ch.icon}</div>
            <div>
              <div class="ch-code">${escapeHtml(ch.code)} · ${chQs.length} CÂU</div>
              <h3 class="ch-title">${escapeHtml(ch.title)}</h3>
              <div class="ch-weight">📊 Ma trận đề thi: ${escapeHtml(ch.weight)}</div>
            </div>
          </div>
          <div class="ch-prog-bar"><div class="ch-prog-fill" style="width:${pct}%"></div></div>
          <div class="ch-meta">
            <span>Đã thuộc ${chOk}/${chQs.length} (${pct}%)</span>
            <span>${chBad > 0 ? `<strong style="color:var(--red);">⚠ ${chBad} câu cần ôn</strong>` : `${chClips.length} clip bài giảng`}</span>
          </div>
          <div class="ch-btns">
            <button class="btn btn-accent btn-sm" data-act="practice-ch" data-ch="${ch.id}">🎯 Luyện tập</button>
            <button class="btn btn-sm" data-act="summary-ch" data-ch="${ch.id}">📄 Tóm tắt</button>
            <button class="btn btn-sm" data-act="videos-ch" data-ch="${ch.id}">🎬 ${chClips.length} Clip</button>
            <button class="btn btn-warn btn-sm" data-act="studio-ch" data-ch="${ch.id}">🏛️ Sổ tay</button>
          </div>
        </article>
      `;
    }).join("");
    updateGlobalBadges();
  }

  // ============================================================================
  // 2. SPLIT-SCREEN PRACTICE WITH STICKY VIDEO REMEDIATION
  // ============================================================================
  const practice = { chapter: "all", clipId: "all", diff: "all", status: "all", search: "", list: [], index: 0, sideClipLoaded: null };

  function populateClipDropdown() {
    const sel = document.getElementById("filter-clip");
    const prev = practice.clipId;
    const ch = practice.chapter;
    const matching = CLIPS.filter((c) => ch === "all" || ch === "custom" ? true : c.chapter === Number(ch));
    sel.innerHTML = `<option value="all">🎬 Tất cả clip (${matching.length} clip)</option>` +
      matching.map((c) => {
        const tag = c.id.startsWith("ch1p1") ? "Ch.1 P1" : c.id.startsWith("ch1p2") ? "Ch.1 P2" : `Ch.${c.chapter}`;
        return `<option value="${c.id}">[${tag}] ${escapeHtml(c.title)}</option>`;
      }).join("");
    if (matching.some((c) => c.id === prev)) sel.value = prev;
    else { sel.value = "all"; practice.clipId = "all"; }
  }

  function applyPracticeFilters(resetIdx = true) {
    const allQ = getAllQuestions();
    const kw = practice.search.trim().toLowerCase();
    practice.list = allQ.filter((q) => {
      if (practice.chapter === "custom") { if (!q.isCustom) return false; }
      else if (practice.chapter !== "all" && q.chapter !== Number(practice.chapter)) return false;
      if (practice.clipId !== "all" && q.clipId !== practice.clipId) return false;
      if (practice.diff !== "all") {
        const qd = q.difficulty || "";
        if (practice.diff === "Vận dụng" ? !qd.startsWith("Vận dụng") : qd !== practice.diff) return false;
      }
      const r = state.records[q.id];
      if (practice.status === "unanswered" && r && r.status !== "unsure") return false;
      if (practice.status === "wrong" && (!r || (r.status !== "wrong" && r.status !== "unsure"))) return false;
      if (practice.status === "bookmarked" && !state.bookmarks[q.id]) return false;
      if (kw) {
        const hay = `${q.question} ${(q.options || []).join(" ")} ${q.explanation || ""} ${(q.keywords || []).join(" ")} ${q.section || ""}`.toLowerCase();
        if (!hay.includes(kw)) return false;
      }
      return true;
    });
    if (resetIdx || practice.index >= practice.list.length) practice.index = 0;
    renderPracticeQuestion();
  }

  function openPracticeWithFilter(opts = {}) {
    practice.chapter = opts.chapter !== undefined ? String(opts.chapter) : "all";
    practice.clipId = opts.clipId !== undefined ? String(opts.clipId) : "all";
    practice.diff = opts.diff || "all";
    practice.status = opts.status || "all";
    practice.search = opts.search || "";

    document.getElementById("filter-chapter").value = practice.chapter;
    populateClipDropdown();
    document.getElementById("filter-clip").value = practice.clipId;
    document.getElementById("filter-diff").value = practice.diff;
    document.getElementById("filter-status").value = practice.status;
    document.getElementById("filter-search").value = practice.search;

    applyPracticeFilters(true);
    if (opts.jumpQid) {
      const idx = practice.list.findIndex((q) => q.id === opts.jumpQid);
      if (idx >= 0) practice.index = idx;
    }
    switchView("practice");
  }

  function loadSideVideoForQuestion(q, mode = "standby", autoPlay = false) {
    const panel = document.getElementById("side-video-panel");
    const headerTitle = document.getElementById("vp-header-title");
    const clip = getClip(q.clipId);
    const videoEl = document.getElementById("side-video");
    const coverEl = document.getElementById("vp-cover");
    const coverMsg = document.getElementById("vp-cover-msg");

    panel.classList.remove("wrong-alert", "attention");
    if (!clip) return;

    document.getElementById("vp-source-label").textContent = `📺 ${clip.sourceLabel}`;
    document.getElementById("vp-clip-title").textContent = clip.title;
    document.getElementById("vp-time-range").textContent = clip.ready
      ? `⏱ Mốc trong video gốc: ${clip.timeRange} (${formatDuration(clip.duration)})`
      : `⏳ Clip mục này đang được xuất MP4 — vẫn luyện trắc nghiệm & xem giải thích bình thường!`;
    document.getElementById("vp-clip-duration").textContent = clip.ready ? formatDuration(clip.duration) : "Đang xuất";

    const directLink = document.getElementById("vp-open-direct");
    if (directLink) {
      directLink.href = clip.ready ? clip.file : "#";
      directLink.style.display = clip.ready ? "inline-flex" : "none";
    }

    if (currentView === "practice" && practice.sideClipLoaded !== clip.id) {
      bindVideoSource(videoEl, clip, true);
      practice.sideClipLoaded = clip.id;
      setSideVideoStatus(clip.ready ? "" : "⏳ Clip bài giảng mục này sẽ tự động phát sau khi render xong video gốc.");
    }

    if (mode === "wrong") {
      panel.classList.add("wrong-alert");
      headerTitle.textContent = "🚨 Làm sai rồi — Xem ngay clip giải thích câu này!";
      coverEl.classList.toggle("hidden", !!clip.ready);
      if (!clip.ready) coverMsg.textContent = `Clip "${clip.title}" đang xuất MP4 — đọc giải thích chi tiết bên trái nhé!`;
      if (autoPlay && clip.ready && currentView === "practice") safePlayVideo(videoEl, clip, { fromStart: true, statusTarget: true });
    } else if (mode === "unsure") {
      panel.classList.add("attention");
      headerTitle.textContent = "💡 Gợi ý bài giảng — Câu này nằm ở mục này:";
      coverEl.classList.toggle("hidden", !!clip.ready);
      if (!clip.ready) coverMsg.textContent = `Clip "${clip.title}" đang xuất MP4!`;
      if (autoPlay && clip.ready && currentView === "practice") safePlayVideo(videoEl, clip, { fromStart: true, statusTarget: true });
    } else if (mode === "correct") {
      headerTitle.textContent = "✅ Đúng rồi! Xem thêm clip nếu muốn củng cố";
      coverEl.classList.toggle("hidden", !!clip.ready);
    } else {
      headerTitle.textContent = "🎬 Video Bài Giảng Gắn Với Câu Hỏi Này";
      coverEl.classList.remove("hidden");
      coverMsg.textContent = clip.ready ? `Bấm để phát clip: ${clip.title}` : `Đang xuất clip: ${clip.title}`;
    }
    updateSidePlayButton();

    const sameClipQs = getAllQuestions().filter((it) => it.clipId === clip.id);
    document.getElementById("vp-related-title").textContent =
      `📌 ${sameClipQs.length} câu hỏi nằm cùng clip bài giảng này:`;
    document.getElementById("vp-related-chips").innerHTML = sameClipQs.map((it, idx) => {
      const r = state.records[it.id];
      let cls = "q-chip";
      if (it.id === q.id) cls += " current";
      else if (r && r.status === "correct") cls += " answered-ok";
      else if (r && (r.status === "wrong" || r.status === "unsure")) cls += " answered-bad";
      return `<button class="${cls}" data-jump-clip-q="${it.id}" title="${escapeHtml(it.question)}">Câu ${idx + 1}</button>`;
    }).join("");
  }

  function renderPracticeQuestion() {
    const emptyEl = document.getElementById("practice-empty");
    const wsEl = document.getElementById("practice-workspace");
    if (!practice.list.length) {
      emptyEl.style.display = "block"; wsEl.style.display = "none"; return;
    }
    emptyEl.style.display = "none"; wsEl.style.display = "grid";

    const q = practice.list[practice.index];
    const r = state.records[q.id];
    const isAns = r && (r.status === "correct" || r.status === "wrong");
    const isUnsure = r && r.status === "unsure";

    document.getElementById("q-index-badge").textContent = `Câu ${practice.index + 1} / ${practice.list.length}`;
    document.getElementById("q-chapter-badge").textContent = `Chương ${q.chapter}`;
    document.getElementById("q-diff-badge").textContent = q.difficulty || "Cơ bản";
    const srcBadge = document.getElementById("q-source-badge");
    if (q.source) { srcBadge.style.display = "inline-flex"; srcBadge.textContent = q.source; }
    else srcBadge.style.display = "none";

    document.getElementById("q-section-label").textContent = q.section || `Chương ${q.chapter}`;
    document.getElementById("q-text").textContent = q.question;

    const bmBtn = document.getElementById("btn-bookmark");
    bmBtn.textContent = state.bookmarks[q.id] ? "★ Đã lưu câu" : "☆ Lưu câu";
    bmBtn.classList.toggle("btn-warn", !!state.bookmarks[q.id]);

    document.getElementById("q-options").innerHTML = q.options.map((opt, idx) => {
      let cls = "opt-btn";
      if (isAns) {
        if (idx === q.answer) cls += " correct";
        else if (idx === r.selected && r.selected !== q.answer) cls += " wrong";
      }
      return `<button class="${cls}" data-opt="${idx}" ${isAns ? "disabled" : ""}><span class="opt-key">${LETTERS[idx]}</span><span>${escapeHtml(opt)}</span></button>`;
    }).join("");

    document.getElementById("btn-retry-q").style.display = (isAns || isUnsure) ? "inline-flex" : "none";

    const expBox = document.getElementById("q-explain");
    const expTitle = document.getElementById("q-explain-title");
    const expBody = document.getElementById("q-explain-body");
    expBox.classList.remove("show", "is-correct", "is-wrong", "is-hint");
    const clip = getClip(q.clipId);

    if (isAns) {
      expBox.classList.add("show", r.status === "correct" ? "is-correct" : "is-wrong");
      expTitle.textContent = r.status === "correct"
        ? `✅ Chính xác! Đáp án đúng là ${LETTERS[q.answer]}.`
        : `❌ Chưa chính xác — Đáp án đúng là ${LETTERS[q.answer]}. Xem ngay clip giải thích bên phải!`;
      expBody.innerHTML = `<div>${escapeHtml(q.explanation)}</div>` +
        (clip ? `<div style="margin-top:8px; font-size:12.5px; font-weight:800; color:var(--accent-dark);">📍 Nguồn video: ${escapeHtml(clip.sourceLabel)} · ${escapeHtml(clip.title)} (${escapeHtml(clip.timeRange)})</div>` : "");
    } else if (isUnsure) {
      expBox.classList.add("show", "is-hint");
      expTitle.textContent = "💡 Bạn đã đánh dấu 'Không nhớ' — Xem gợi ý bài giảng ở khung bên phải!";
      expBody.innerHTML = `<div>Câu này thuộc mục <strong>${clip ? escapeHtml(clip.title) : ""}</strong>. Xem clip xong quay lại chọn A/B/C/D để chốt chắc nhé!</div>`;
    }

    loadSideVideoForQuestion(q, isAns ? (r.status === "correct" ? "correct" : "wrong") : isUnsure ? "unsure" : "standby", false);

    document.getElementById("btn-prev-q").disabled = practice.index === 0;
    document.getElementById("btn-next-q").textContent = practice.index < practice.list.length - 1 ? "Câu tiếp theo →" : "↻ Quay về câu 1";
    const doneInList = practice.list.filter((it) => { const x = state.records[it.id]; return x && (x.status === "correct" || x.status === "wrong"); }).length;
    document.getElementById("q-progress-text").textContent = `Tiến độ lượt này: ${doneInList}/${practice.list.length} câu`;

    document.getElementById("q-palette").innerHTML = practice.list.map((it, i) => {
      const x = state.records[it.id];
      let cls = "pal-btn";
      if (i === practice.index) cls += " cur";
      else if (x && x.status === "correct") cls += " ok";
      else if (x && x.status === "wrong") cls += " bad";
      else if (x && x.status === "unsure") cls += " unsure";
      return `<button class="${cls}" data-pal-idx="${i}">${i + 1}</button>`;
    }).join("");
    updateGlobalBadges();
  }

  function handleAnswerPractice(optIdx) {
    const q = practice.list[practice.index];
    if (!q) return;
    const ok = optIdx === q.answer;
    state.records[q.id] = { selected: optIdx, status: ok ? "correct" : "wrong", ts: Date.now() };
    saveState();
    renderPracticeQuestion();
    if (!ok) {
      loadSideVideoForQuestion(q, "wrong", state.autoplayOnWrong);
      showToast("🚨 Làm sai rồi! Video giải thích đã mở sẵn ở khung bên phải.");
    }
  }

  function handleMarkUnsure() {
    const q = practice.list[practice.index];
    if (!q) return;
    const ex = state.records[q.id];
    if (!ex || ex.status === "unsure") {
      state.records[q.id] = { selected: null, status: "unsure", ts: Date.now() };
      saveState();
    }
    renderPracticeQuestion();
    loadSideVideoForQuestion(q, "unsure", true);
    showToast("🎬 Đã mở đúng clip bài giảng ở khung bên phải!");
  }

  // ============================================================================
  // 3. TIMED MOCK EXAM (EXACT 50-Q MATRIX: 9 CH1 + 18 CH2 + 23 CH3)
  // ============================================================================
  const exam = { active: false, title: "", questions: [], answers: {}, flags: {}, index: 0, remainingSec: 0, timerId: null };

  function startExam(count, minutes, mode) {
    const allQ = getAllQuestions();
    let selected = [];
    if (mode === "matrix" || mode === "matrix30") {
      const quotas = mode === "matrix" ? { 1: 9, 2: 18, 3: 23 } : { 1: 5, 2: 11, 3: 14 };
      [1, 2, 3].forEach((ch) => {
        selected.push(...shuffleArr(allQ.filter((q) => q.chapter === ch)).slice(0, quotas[ch]));
      });
      selected = shuffleArr(selected);
      exam.title = mode === "matrix"
        ? `Đề thi chuẩn Cuối kỳ 50 câu (${minutes} phút — Ch.1: 9 · Ch.2: 18 · Ch.3: 23)`
        : `Đề thi nhanh 30 câu (${minutes} phút — Chuẩn tỷ lệ 3 chương)`;
    } else {
      const ch = Number(mode);
      selected = shuffleArr(allQ.filter((q) => q.chapter === ch)).slice(0, count);
      exam.title = `Đề kiểm tra Chương ${ch} — ${selected.length} câu (${minutes} phút)`;
    }
    if (!selected.length) return showToast("Không đủ câu hỏi!");

    exam.active = true; exam.questions = selected; exam.answers = {}; exam.flags = {};
    exam.index = 0; exam.remainingSec = minutes * 60;
    document.getElementById("exam-setup").style.display = "none";
    document.getElementById("exam-result").style.display = "none";
    document.getElementById("exam-active").style.display = "block";
    document.getElementById("exam-title").textContent = exam.title;

    clearInterval(exam.timerId);
    updateExamTimer();
    exam.timerId = setInterval(() => {
      exam.remainingSec--;
      updateExamTimer();
      if (exam.remainingSec <= 0) { clearInterval(exam.timerId); submitExam(); }
    }, 1000);
    renderExamQuestion();
  }

  function updateExamTimer() {
    const el = document.getElementById("exam-timer");
    el.textContent = formatDuration(exam.remainingSec);
    el.style.color = exam.remainingSec <= 120 ? "#f87171" : "var(--gold)";
  }

  function renderExamQuestion() {
    const q = exam.questions[exam.index];
    const picked = exam.answers[q.id];
    document.getElementById("exam-progress-sub").textContent = `Đã tô đáp án: ${Object.keys(exam.answers).length} / ${exam.questions.length} câu`;
    document.getElementById("ex-q-idx").textContent = `Câu ${exam.index + 1} / ${exam.questions.length}`;
    document.getElementById("ex-q-ch").textContent = `Chương ${q.chapter}`;
    document.getElementById("ex-q-text").textContent = q.question;
    const fbtn = document.getElementById("ex-btn-flag");
    fbtn.classList.toggle("btn-warn", !!exam.flags[q.id]);
    fbtn.textContent = exam.flags[q.id] ? "🚩 Đã đánh dấu" : "🚩 Đánh dấu xem lại";

    document.getElementById("ex-q-options").innerHTML = q.options.map((opt, idx) =>
      `<button class="opt-btn ${picked === idx ? "correct" : ""}" data-ex-opt="${idx}"><span class="opt-key">${LETTERS[idx]}</span><span>${escapeHtml(opt)}</span></button>`
    ).join("");
    document.getElementById("ex-btn-prev").disabled = exam.index === 0;
    document.getElementById("ex-btn-next").textContent = exam.index < exam.questions.length - 1 ? "Câu tiếp theo →" : "✔ Xong câu cuối";
    document.getElementById("ex-palette").innerHTML = exam.questions.map((it, i) => {
      let cls = "pal-btn";
      if (i === exam.index) cls += " cur";
      else if (exam.flags[it.id]) cls += " unsure";
      else if (exam.answers[it.id] !== undefined) cls += " ok";
      return `<button class="${cls}" data-ex-pal="${i}">${i + 1}</button>`;
    }).join("");
  }

  function submitExam() {
    clearInterval(exam.timerId);
    exam.active = false;
    let okCount = 0;
    const chStats = {};
    const missed = [];
    exam.questions.forEach((q, idx) => {
      if (!chStats[q.chapter]) chStats[q.chapter] = { total: 0, ok: 0 };
      chStats[q.chapter].total++;
      const picked = exam.answers[q.id];
      const nowTs = Date.now();
      if (picked === q.answer) {
        okCount++; chStats[q.chapter].ok++;
        state.records[q.id] = { selected: picked, status: "correct", ts: nowTs };
      } else {
        missed.push({ num: idx + 1, q, picked });
        state.records[q.id] = { selected: picked !== undefined ? picked : null, status: "wrong", ts: nowTs };
      }
    });
    saveState(); updateGlobalBadges();

    const score10 = ((okCount / exam.questions.length) * 10).toFixed(1);
    const pct = Math.round((okCount / exam.questions.length) * 100);
    document.getElementById("exam-active").style.display = "none";
    document.getElementById("exam-result").style.display = "block";
    document.getElementById("ex-res-score").textContent = `${score10} / 10`;
    document.getElementById("ex-res-summary").textContent =
      `Đúng ${okCount}/${exam.questions.length} câu (${pct}%) · Sai/Bỏ trống ${missed.length} câu (đã tự lưu sang mục Ôn câu sai!).`;

    document.getElementById("ex-res-chapters").innerHTML = Object.keys(chStats).sort((a, b) => a - b).map((ch) => {
      const s = chStats[ch], cp = Math.round((s.ok / s.total) * 100);
      return `<div class="csb-card"><div style="display:flex;justify-content:space-between;font-weight:800;font-size:13.5px;margin-bottom:6px;"><span>Chương ${ch}</span><span>${s.ok}/${s.total} (${cp}%)</span></div><div class="ch-prog-bar"><div class="ch-prog-fill" style="width:${cp}%"></div></div></div>`;
    }).join("");

    const revEl = document.getElementById("ex-res-review");
    if (!missed.length) {
      revEl.innerHTML = `<div class="empty-state"><div style="font-size:44px;">🎉</div><h3>Xuất sắc! Bạn đúng 100% toàn bộ đề thi!</h3></div>`;
    } else {
      revEl.innerHTML = missed.map(({ num, q, picked }) => {
        const clip = getClip(q.clipId);
        const pickedLabel = picked !== undefined ? `${LETTERS[picked]}. ${escapeHtml(q.options[picked])}` : "Chưa chọn đáp án";
        return `
          <div class="review-group">
            <div>
              <div class="q-badges" style="margin-bottom:6px;"><span class="badge badge-red">Câu ${num} · Sai / Bỏ trống</span><span class="badge badge-blue">Chương ${q.chapter}</span></div>
              <div class="review-q-title">${escapeHtml(q.question)}</div>
              <div style="font-size:13px; color:var(--red); font-weight:700; margin-bottom:4px;">✗ Bạn chọn: ${pickedLabel}</div>
              <div class="review-q-ans">✓ Đáp án đúng: ${LETTERS[q.answer]}. ${escapeHtml(q.options[q.answer])}</div>
              <div class="review-q-exp">${escapeHtml(q.explanation)}</div>
            </div>
            <div>
              ${clip ? `<div class="vp-location-card" style="margin-bottom:8px;"><div class="vp-loc-source">📺 ${escapeHtml(clip.sourceLabel)}</div><div class="vp-loc-clip">${escapeHtml(clip.title)}</div><div class="vp-loc-time">⏱ ${escapeHtml(clip.timeRange)}</div></div>${clip.ready ? `<video controls preload="metadata" poster="./thumbs/${clip.id}.jpg" playsinline style="width:100%;aspect-ratio:16/9;border-radius:10px;background:#000;" src="${clip.file}"></video>` : `<div class="empty-state" style="padding:18px;">⏳ Clip đang xuất MP4</div>`}` : ""}
            </div>
          </div>`;
      }).join("");
    }
  }

  // ============================================================================
  // 4. WRONG REVIEW GROUPED BY CLIP
  // ============================================================================
  function renderWrongView() {
    const groups = new Map();
    getAllQuestions().forEach((q) => {
      const r = state.records[q.id];
      if (!r || (r.status !== "wrong" && r.status !== "unsure")) return;
      if (!groups.has(q.clipId)) groups.set(q.clipId, []);
      groups.get(q.clipId).push({ q, r });
    });
    const el = document.getElementById("wrong-groups-container");
    if (!groups.size) {
      el.innerHTML = `<div class="empty-state"><div style="font-size:46px;">🌟</div><h3>Tuyệt vời! Chưa có câu nào sai hoặc chưa nhớ</h3><p>Mọi câu trả lời sai hoặc bấm "Không nhớ" sẽ tự gom theo từng clip bài giảng tại đây.</p><button class="btn btn-accent" onclick="document.querySelector('[data-view=practice]').click()">🎯 Sang Luyện tập ngay</button></div>`;
      return;
    }
    el.innerHTML = Array.from(groups.entries()).map(([cid, items]) => {
      const clip = getClip(cid);
      return `
        <div class="review-group">
          <div>
            ${clip ? `
              <div class="vp-location-card" style="margin-bottom:10px;">
                <div class="vp-loc-source">📺 ${escapeHtml(clip.sourceLabel)}</div>
                <div class="vp-loc-clip">${escapeHtml(clip.title)}</div>
                <div class="vp-loc-time">⏱ ${escapeHtml(clip.timeRange)} · ${items.length} câu cần ôn</div>
              </div>
              ${clip.ready ? `<video controls preload="metadata" poster="./thumbs/${clip.id}.jpg" playsinline style="width:100%;aspect-ratio:16/9;border-radius:12px;background:#000;" src="${clip.file}"></video>` : `<div class="empty-state" style="padding:20px;">⏳ Clip đang được xuất MP4</div>`}
              <div style="margin-top:10px;"><button class="btn btn-accent btn-sm" data-drill-clip="${clip.id}">🎯 Làm lại các câu của clip này</button></div>
            ` : ""}
          </div>
          <div>
            ${items.map(({ q, r }) => `
              <div class="review-q-item">
                <div style="display:flex;justify-content:space-between;gap:8px;margin-bottom:5px;">
                  <span class="badge ${r.status === "wrong" ? "badge-red" : "badge-gold"}">${r.status === "wrong" ? "❌ Từng làm sai" : "❓ Chưa nhớ"}</span>
                  <button class="btn btn-sm" data-mark-mastered="${q.id}">✓ Đã hiểu</button>
                </div>
                <div class="review-q-title">${escapeHtml(q.question)}</div>
                <div class="review-q-ans">✓ Đáp án đúng: ${LETTERS[q.answer]}. ${escapeHtml(q.options[q.answer])}</div>
                <div class="review-q-exp">${escapeHtml(q.explanation)}</div>
              </div>
            `).join("")}
          </div>
        </div>`;
    }).join("");
  }

  // ============================================================================
  // 5. 36-CLIP VIDEO LIBRARY
  // ============================================================================
  function renderVideoLibrary() {
    const chVal = document.getElementById("vlib-chapter").value;
    const kw = document.getElementById("vlib-search").value.trim().toLowerCase();
    const allQ = getAllQuestions();
    const filtered = CLIPS.filter((c) => {
      if (chVal !== "all" && c.chapter !== Number(chVal)) return false;
      if (kw && !`${c.title} ${c.sourceLabel}`.toLowerCase().includes(kw)) return false;
      return true;
    });
    document.getElementById("video-lib-grid").innerHTML = filtered.map((c) => {
      const qs = allQ.filter((q) => q.clipId === c.id);
      const bad = qs.filter((q) => { const r = state.records[q.id]; return r && (r.status === "wrong" || r.status === "unsure"); }).length;
      const tag = c.id.startsWith("ch1p1") ? "Chương 1 · P1" : c.id.startsWith("ch1p2") ? "Chương 1 · P2" : `Chương ${c.chapter}`;
      return `
        <article class="vlib-card">
          ${c.ready
            ? `<video controls preload="none" poster="./thumbs/${c.id}.jpg" playsinline src="${c.file}"></video>`
            : `<div style="aspect-ratio:16/9;background:linear-gradient(135deg,#4f101a,#260c11);color:#fde68a;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:16px;text-align:center;"><div style="font-size:28px;">🎬</div><strong style="font-size:13.5px;margin-top:6px;">Đang xuất clip MP4</strong><span style="font-size:11.5px;color:#f5d8dc;margin-top:3px;">${escapeHtml(tag)}</span></div>`
          }
          <div class="vlib-body">
            <div style="display:flex;justify-content:space-between;gap:6px;flex-wrap:wrap;">
              <span class="badge badge-accent">${tag}</span>
              <span class="badge badge-gold">⏱ ${c.ready ? c.timeRange : "Sắp xong"}</span>
            </div>
            <div class="vlib-title">${escapeHtml(c.title)}</div>
            <div class="vlib-meta">${qs.length} câu hỏi gắn clip này ${bad ? `· <strong style="color:var(--red);">⚠ ${bad} câu cần ôn</strong>` : ""}</div>
            <div style="margin-top:auto;padding-top:6px;">
              <button class="btn btn-accent btn-sm" data-drill-clip="${c.id}" style="width:100%;">🎯 Luyện ${qs.length} câu hỏi của clip này</button>
            </div>
          </div>
        </article>`;
    }).join("");
  }

  // ============================================================================
  // 6. PHILOSOPHY MASTERY STUDIO (4 SUB-TABS)
  // ============================================================================
  let hbMasked = false;
  let phOrder = [...PHILOSOPHERS], phIdx = 0, phAns = {}, phOk = 0, phDone = 0;
  let trOrder = [...TRAPS], trIdx = 0, trAns = {}, trOk = 0, trDone = 0;

  function updateStudioPill() {
    const solved = Object.keys(state.studioSolved).length;
    document.getElementById("studio-score-pill").textContent = `Đã chinh phục: ${solved} / ${PHILOSOPHERS.length + TRAPS.length} thử thách`;
  }

  function renderHandbook() {
    const ch = document.getElementById("hb-chapter").value;
    const kw = document.getElementById("hb-search").value.trim().toLowerCase();
    const hotOnly = document.getElementById("hb-hot-only").checked;
    const list = HANDBOOK.filter((h) => {
      if (ch !== "all" && h.chapter !== Number(ch)) return false;
      if (hotOnly && !h.hot) return false;
      if (kw && !`${h.title} ${h.def} ${h.trap} ${h.example}`.toLowerCase().includes(kw)) return false;
      return true;
    });
    document.getElementById("hb-grid").innerHTML = list.map((h) => `
      <article class="hb-card">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
          <span class="badge badge-blue">Chương ${h.chapter}</span>
          ${h.hot ? `<span class="badge badge-red">🔥 Hay ra thi</span>` : ""}
        </div>
        <h3 style="margin:2px 0;font-size:16px;color:var(--accent-dark);">${escapeHtml(h.title)}</h3>
        <div class="hb-def ${hbMasked ? "masked" : ""}" title="Bấm để xem/ẩn">${escapeHtml(h.def)}</div>
        <div class="hb-trap"><strong>⚠️ Bẫy thi:</strong> ${escapeHtml(h.trap)}</div>
        <div class="hb-ex"><strong>💡 Ví dụ / Ghi nhớ:</strong> ${escapeHtml(h.example)}</div>
        <div style="margin-top:auto;padding-top:6px;display:flex;gap:8px;flex-wrap:wrap;">
          <button class="btn btn-accent btn-sm" data-drill-clip="${h.clipId}">🎯 Luyện câu hỏi mục này</button>
          <button class="btn btn-sm" data-open-clip-modal="${h.clipId}">🎬 Xem clip</button>
        </div>
      </article>
    `).join("");
  }

  function renderPhilosopher() {
    const it = phOrder[phIdx];
    if (!it) return;
    const picked = phAns[it.id];
    const done = picked !== undefined;
    document.getElementById("ph-idx").textContent = `Câu ${phIdx + 1} / ${phOrder.length}`;
    document.getElementById("ph-ch").textContent = `Chương ${it.ch}`;
    document.getElementById("ph-score").textContent = `Đúng: ${phOk} / ${phDone}`;
    document.getElementById("ph-prompt").textContent = it.prompt;
    document.getElementById("ph-options").innerHTML = it.opts.map((o, idx) => {
      let cls = "opt-btn";
      if (done) {
        if (idx === it.ans) cls += " correct";
        else if (idx === picked) cls += " wrong";
      }
      return `<button class="${cls}" data-ph-opt="${idx}" ${done ? "disabled" : ""}><span class="opt-key">${LETTERS[idx]}</span><span>${escapeHtml(o)}</span></button>`;
    }).join("");
    const exp = document.getElementById("ph-explain");
    exp.classList.remove("show", "is-correct", "is-wrong");
    if (done) {
      exp.classList.add("show", picked === it.ans ? "is-correct" : "is-wrong");
      document.getElementById("ph-explain-title").textContent = picked === it.ans ? "✅ Chính xác!" : `❌ Đáp án đúng: ${LETTERS[it.ans]}`;
      document.getElementById("ph-explain-body").textContent = it.exp;
    }
    document.getElementById("ph-prev").disabled = phIdx === 0;
  }

  function renderTrap() {
    const it = trOrder[trIdx];
    if (!it) return;
    const picked = trAns[it.id];
    const done = picked !== undefined;
    document.getElementById("tr-idx").textContent = `Bẫy ${trIdx + 1} / ${trOrder.length}`;
    document.getElementById("tr-ch").textContent = `Chương ${it.ch}`;
    document.getElementById("tr-score").textContent = `Đúng: ${trOk} / ${trDone}`;
    document.getElementById("tr-scenario").textContent = it.scenario;
    document.getElementById("tr-options").innerHTML = it.opts.map((o, idx) => {
      let cls = "opt-btn";
      if (done) {
        if (idx === it.ans) cls += " correct";
        else if (idx === picked) cls += " wrong";
      }
      return `<button class="${cls}" data-tr-opt="${idx}" ${done ? "disabled" : ""}><span class="opt-key">${LETTERS[idx]}</span><span>${escapeHtml(o)}</span></button>`;
    }).join("");
    const exp = document.getElementById("tr-explain");
    exp.classList.remove("show", "is-correct", "is-wrong");
    if (done) {
      exp.classList.add("show", picked === it.ans ? "is-correct" : "is-wrong");
      document.getElementById("tr-explain-title").textContent = picked === it.ans ? "✅ Phá bẫy thành công!" : `❌ Cẩn thận bẫy! Đáp án đúng: ${LETTERS[it.ans]}`;
      document.getElementById("tr-explain-body").textContent = it.exp;
    }
    document.getElementById("tr-prev").disabled = trIdx === 0;
  }

  function renderEssays() {
    const ch = document.getElementById("es-chapter").value;
    const list = ESSAYS.filter((e) => ch === "all" || e.ch === Number(ch));
    document.getElementById("es-list").innerHTML = list.map((e) => `
      <details class="essay-card">
        <summary>${escapeHtml(e.title)}</summary>
        <div class="essay-outline">
          <div style="white-space:pre-line;">${escapeHtml(e.outline)}</div>
          <div style="margin-top:12px;display:flex;gap:8px;flex-wrap:wrap;">
            <button class="btn btn-accent btn-sm" data-drill-clip="${e.clipId}">🎯 Luyện trắc nghiệm liên quan</button>
            <button class="btn btn-sm" data-open-clip-modal="${e.clipId}">🎬 Xem clip giảng</button>
          </div>
        </div>
      </details>
    `).join("");
  }

  function renderStudioAll() {
    updateStudioPill(); renderHandbook(); renderPhilosopher(); renderTrap(); renderEssays();
  }

  // ============================================================================
  // 7. FLASHCARDS
  // ============================================================================
  let fcList = [...FLASHCARDS], fcIdx = 0, fcFlipped = false;
  function filterFlashcards() {
    const ch = document.getElementById("fc-chapter").value;
    fcList = FLASHCARDS.filter((f) => ch === "all" || f.ch === Number(ch));
    fcIdx = 0; fcFlipped = false; renderFlashcard();
  }
  function renderFlashcard() {
    if (!fcList.length) return;
    const card = fcList[fcIdx];
    document.getElementById("fc-counter").textContent = `Thẻ ${fcIdx + 1} / ${fcList.length}`;
    document.getElementById("fc-chapter-tag").textContent = `Chương ${card.ch}`;
    document.getElementById("fc-side-badge").textContent = fcFlipped ? "ĐÁP ÁN CHỐT ĐIỂM (Bấm để lật lại)" : "CÂU HỎI (Bấm thẻ hoặc Space để lật)";
    document.getElementById("fc-front").style.display = fcFlipped ? "none" : "block";
    document.getElementById("fc-back").style.display = fcFlipped ? "block" : "none";
    document.getElementById("fc-front").textContent = card.front;
    document.getElementById("fc-back").textContent = card.back;
  }

  // ============================================================================
  // 8. AUTO-CLIP QUIZ IMPORTER (WORD / PDF / GOOGLE DOCS)
  // ============================================================================
  let parsedPreview = [];
  function autoMatchClip(text) {
    const t = text.toLowerCase();
    const rules = [
      ["ch3_08", 3, ["con người", "tha hóa", "quần chúng", "lãnh tụ", "tổng hòa"]],
      ["ch3_07", 3, ["tồn tại xã hội", "ý thức xã hội", "vượt trước", "tâm lý xã hội", "hệ tư tưởng"]],
      ["ch3_06", 3, ["nhà nước", "cách mạng xã hội", "thuế khóa", "chính thể"]],
      ["ch3_05", 3, ["dân tộc", "thị tộc", "bộ lạc", "bộ tộc", "nhân loại"]],
      ["ch3_04", 3, ["giai cấp", "đấu tranh giai cấp", "tư hữu", "trí thức"]],
      ["ch3_03", 3, ["hình thái kinh tế", "lịch sử - tự nhiên", "bỏ qua"]],
      ["ch3_02", 3, ["cơ sở hạ tầng", "kiến trúc thượng tầng", "duy vật tầm thường"]],
      ["ch3_01", 3, ["phù hợp", "kinh tế nhiều thành phần"]],
      ["ch3_00", 3, ["phương thức sản xuất", "lực lượng sản xuất", "quan hệ sản xuất", "công cụ lao động", "sản xuất vật chất"]],
      ["ch2_08", 2, ["thực tiễn", "chân lý", "cảm giác", "tri giác", "biểu tượng", "khái niệm", "phán đoán", "suy lý", "nhận thức"]],
      ["ch2_07", 2, ["lượng", "chất", "điểm nút", "bước nhảy", "mâu thuẫn", "mặt đối lập", "phủ định", "xoáy ốc"]],
      ["ch2_06", 2, ["nội dung", "hình thức", "bản chất", "hiện tượng", "khả năng", "hiện thực", "truyện kiều"]],
      ["ch2_05", 2, ["cái riêng", "cái chung", "đơn nhất", "nguyên nhân", "kết quả", "tất nhiên", "ngẫu nhiên"]],
      ["ch2_04", 2, ["nguyên lý", "mối liên hệ", "phát triển", "toàn diện"]],
      ["ch2_02", 2, ["ý thức", "bộ óc", "ngôn ngữ", "phản ánh", "tri thức"]],
      ["ch2_01", 2, ["vật chất", "tồn tại khách quan", "vận động", "đứng im"]],
      ["ch1p2_05", 1, ["chức năng", "hệ thống mở", "tính đảng", "4.0", "đổi mới"]],
      ["ch1p2_01", 1, ["nguồn gốc lý luận", "tế bào", "bảo toàn", "đácuyn", "tuyên ngôn", "lênin"]],
      ["ch1p1_05", 1, ["siêu hình", "biện chứng"]],
      ["ch1p1_03", 1, ["duy vật", "duy tâm", "khả tri", "bất khả tri", "vấn đề cơ bản", "thế giới quan"]],
    ];
    for (const [cid, ch, kws] of rules) {
      if (kws.some((k) => t.includes(k))) return { clipId: cid, chapter: ch };
    }
    return { clipId: "ch1p1_00", chapter: 1 };
  }

  function parseImportedText(raw) {
    const blocks = raw.split(/(?=(?:^|\n)\s*(?:Câu|Question|Q)?\s*\d+[\.\:\)])/i).map((b) => b.trim()).filter(Boolean);
    const results = [];
    blocks.forEach((blk) => {
      const lines = blk.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
      const qLines = [], opts = [];
      let ansIdx = -1;
      lines.forEach((ln) => {
        const ansM = ln.match(/^(?:Đáp án|Answer|ĐA|Key)\s*[:\-\.]?\s*([A-D])/i);
        if (ansM) { ansIdx = LETTERS.indexOf(ansM[1].toUpperCase()); return; }
        const optM = ln.match(/^(\*)?\s*([A-D])[\.\)\:]\s*(.+)$/i);
        if (optM) {
          if (optM[1]) ansIdx = opts.length;
          opts.push(optM[3].trim());
        } else if (!opts.length) {
          qLines.push(ln.replace(/^(?:Câu|Question|Q)?\s*\d+[\.\:\)]\s*/i, ""));
        }
      });
      if (qLines.length && opts.length >= 2) {
        const qText = qLines.join(" ");
        const match = autoMatchClip(qText + " " + opts.join(" "));
        const clip = getClip(match.clipId);
        results.push({
          id: `custom_${Date.now()}_${results.length}`,
          chapter: match.chapter,
          clipId: match.clipId,
          section: clip ? clip.title : `Chương ${match.chapter}`,
          difficulty: "Tự nhập",
          source: "📥 Câu tôi tự nhập",
          isCustom: true,
          question: qText,
          options: opts.slice(0, 4),
          answer: ansIdx >= 0 && ansIdx < opts.length ? ansIdx : 0,
          explanation: `Câu hỏi tự nhập đã tự động ghép vào clip: ${clip ? clip.title : ""}.`,
          keywords: [],
        });
      }
    });
    return results;
  }

  function updateCustomCount() {
    document.getElementById("custom-q-count").textContent = String(state.customQuestions.length);
  }

  // ============================================================================
  // MODAL: SUMMARY & QUICK CLIP VIEWER
  // ============================================================================
  function openSummaryModal(chId) {
    const ch = CHAPTERS.find((c) => c.id === chId);
    if (!ch) return;
    document.getElementById("modal-title").textContent = `${ch.code}: ${ch.title} (${ch.weight})`;
    document.getElementById("modal-video-stage").classList.remove("open");
    document.getElementById("modal-body").innerHTML = ch.summaryPoints.map((pt) => {
      const clip = getClip(pt.clipId);
      return `
        <div class="summary-item">
          <div><h4>${escapeHtml(pt.k)}</h4><p>${escapeHtml(pt.v)}</p></div>
          <div style="display:flex;gap:6px;flex-shrink:0;">
            ${clip ? `<button class="btn btn-sm" data-modal-play="${clip.id}">🎬 Clip</button>` : ""}
            <button class="btn btn-accent btn-sm" data-drill-clip="${pt.clipId}">🎯 Luyện</button>
          </div>
        </div>`;
    }).join("");
    document.getElementById("modal-backdrop").classList.add("open");
  }

  function openSingleClipModal(clipId) {
    const clip = getClip(clipId);
    if (!clip) return;
    document.getElementById("modal-title").textContent = clip.title;
    document.getElementById("modal-body").innerHTML = `<div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;"><span style="font-size:13.5px;color:var(--text-muted);">${escapeHtml(clip.sourceLabel)} · ${escapeHtml(clip.timeRange)}</span><button class="btn btn-accent btn-sm" data-drill-clip="${clip.id}">🎯 Luyện các câu hỏi của clip này</button></div>`;
    const stage = document.getElementById("modal-video-stage");
    const vid = document.getElementById("modal-video");
    document.getElementById("modal-video-caption").textContent = clip.ready ? `📺 ${clip.title} (${clip.timeRange})` : `⏳ Clip đang xuất MP4 — sẽ tự động phát khi render xong`;
    stage.classList.add("open");
    document.getElementById("modal-backdrop").classList.add("open");
    if (clip.ready) safePlayVideo(vid, clip, { fromStart: true });
  }

  function closeModal() {
    pauseAllVideos(null);
    document.getElementById("modal-backdrop").classList.remove("open");
    document.getElementById("modal-video-stage").classList.remove("open");
  }

  // ============================================================================
  // EVENT WIRING
  // ============================================================================
  document.getElementById("nav-tabs").addEventListener("click", (e) => {
    const btn = e.target.closest(".nav-tab");
    if (btn) switchView(btn.dataset.view);
  });
  document.getElementById("brand-home").addEventListener("click", (e) => { e.preventDefault(); switchView("home"); });
  document.getElementById("hero-start-practice").onclick = () => openPracticeWithFilter();
  document.getElementById("hero-open-studio").onclick = () => switchView("studio");
  document.getElementById("hero-start-exam").onclick = () => switchView("exam");
  document.getElementById("hero-open-videos").onclick = () => switchView("videos");
  document.getElementById("home-go-wrong").onclick = () => switchView("wrong");
  document.getElementById("btn-reset-progress").onclick = () => {
    if (confirm("Xóa toàn bộ tiến độ làm bài và câu sai?")) {
      state.records = {}; state.bookmarks = {}; state.resetAt = Date.now(); saveState(); renderHome(); showToast("Đã đặt lại tiến độ!");
    }
  };

  // Delegated clicks for chapters, modal, wrong review, studio
  document.body.addEventListener("click", (e) => {
    const actBtn = e.target.closest("[data-act]");
    if (actBtn) {
      const ch = Number(actBtn.dataset.ch);
      const act = actBtn.dataset.act;
      if (act === "practice-ch") openPracticeWithFilter({ chapter: ch });
      else if (act === "summary-ch") openSummaryModal(ch);
      else if (act === "videos-ch") { document.getElementById("vlib-chapter").value = String(ch); switchView("videos"); }
      else if (act === "studio-ch") { document.getElementById("hb-chapter").value = String(ch); switchView("studio"); }
      return;
    }
    const drillBtn = e.target.closest("[data-drill-clip]");
    if (drillBtn) { closeModal(); openPracticeWithFilter({ clipId: drillBtn.dataset.drillClip }); return; }
    const modalPlay = e.target.closest("[data-modal-play]");
    if (modalPlay) {
      const clip = getClip(modalPlay.dataset.modalPlay);
      const stage = document.getElementById("modal-video-stage");
      const vid = document.getElementById("modal-video");
      document.getElementById("modal-video-caption").textContent = clip.ready ? `📺 ${clip.title} (${clip.timeRange})` : `⏳ Clip đang xuất MP4`;
      stage.classList.add("open");
      if (clip.ready) safePlayVideo(vid, clip, { fromStart: true });
      return;
    }
    const openClipBtn = e.target.closest("[data-open-clip-modal]");
    if (openClipBtn) { openSingleClipModal(openClipBtn.dataset.openClipModal); return; }
    const masterBtn = e.target.closest("[data-mark-mastered]");
    if (masterBtn) {
      const qid = masterBtn.dataset.markMastered;
      const q = getAllQuestions().find((x) => x.id === qid);
      if (q) { state.records[qid] = { selected: q.answer, status: "correct", ts: Date.now() }; saveState(); renderWrongView(); updateGlobalBadges(); showToast("✓ Đã đánh dấu thuộc câu này!"); }
      return;
    }
    const hbDef = e.target.closest(".hb-def.masked");
    if (hbDef) hbDef.classList.remove("masked");
  });

  // Practice filters & buttons
  document.getElementById("filter-chapter").onchange = (e) => { practice.chapter = e.target.value; populateClipDropdown(); applyPracticeFilters(true); };
  document.getElementById("filter-clip").onchange = (e) => { practice.clipId = e.target.value; applyPracticeFilters(true); };
  document.getElementById("filter-diff").onchange = (e) => { practice.diff = e.target.value; applyPracticeFilters(true); };
  document.getElementById("filter-status").onchange = (e) => { practice.status = e.target.value; applyPracticeFilters(true); };
  document.getElementById("filter-search").oninput = (e) => { practice.search = e.target.value; applyPracticeFilters(true); };
  document.getElementById("btn-shuffle").onclick = () => { practice.list = shuffleArr(practice.list); practice.index = 0; renderPracticeQuestion(); showToast("🔀 Đã trộn câu hỏi!"); };
  document.getElementById("btn-reset-filter").onclick = () => { practice.list.forEach((q) => delete state.records[q.id]); saveState(); renderPracticeQuestion(); showToast("↺ Đã làm mới lượt này!"); };
  document.getElementById("btn-clear-all-filters").onclick = () => openPracticeWithFilter();

  document.getElementById("q-options").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-opt]");
    if (btn && !btn.disabled) handleAnswerPractice(Number(btn.dataset.opt));
  });
  document.getElementById("btn-unsure").onclick = handleMarkUnsure;
  document.getElementById("btn-open-side-video").onclick = () => {
    const q = practice.list[practice.index];
    if (q) { document.getElementById("vp-cover").classList.add("hidden"); safePlayVideo(document.getElementById("side-video"), getClip(q.clipId), { fromStart: false, statusTarget: true }); }
  };
  document.getElementById("btn-retry-q").onclick = () => {
    const q = practice.list[practice.index];
    if (q) { delete state.records[q.id]; saveState(); renderPracticeQuestion(); }
  };
  document.getElementById("btn-bookmark").onclick = () => {
    const q = practice.list[practice.index];
    if (!q) return;
    if (state.bookmarks[q.id]) delete state.bookmarks[q.id]; else state.bookmarks[q.id] = true;
    saveState(); renderPracticeQuestion();
  };
  document.getElementById("btn-prev-q").onclick = () => { if (practice.index > 0) { practice.index--; renderPracticeQuestion(); } };
  document.getElementById("btn-next-q").onclick = () => { practice.index = (practice.index + 1) % practice.list.length; renderPracticeQuestion(); };
  document.getElementById("q-palette").addEventListener("click", (e) => {
    const b = e.target.closest("[data-pal-idx]");
    if (b) { practice.index = Number(b.dataset.palIdx); renderPracticeQuestion(); }
  });
  document.getElementById("vp-related-chips").addEventListener("click", (e) => {
    const b = e.target.closest("[data-jump-clip-q]");
    if (b) openPracticeWithFilter({ clipId: practice.list[practice.index]?.clipId || "all", jumpQid: b.dataset.jumpClipQ });
  });

  // Side Video Controls
  const sideVideoEl = document.getElementById("side-video");
  sideVideoEl.addEventListener("play", updateSidePlayButton);
  sideVideoEl.addEventListener("pause", updateSidePlayButton);
  document.getElementById("vp-cover").onclick = () => {
    const q = practice.list[practice.index];
    if (q) { document.getElementById("vp-cover").classList.add("hidden"); safePlayVideo(sideVideoEl, getClip(q.clipId), { fromStart: false, statusTarget: true }); }
  };
  document.getElementById("vp-toggle-play-btn").onclick = () => {
    const q = practice.list[practice.index];
    if (!q) return;
    if (sideVideoEl.paused) { document.getElementById("vp-cover").classList.add("hidden"); safePlayVideo(sideVideoEl, getClip(q.clipId), { fromStart: false, statusTarget: true }); }
    else sideVideoEl.pause();
  };
  document.getElementById("vp-replay-btn").onclick = () => {
    const q = practice.list[practice.index];
    if (q) { document.getElementById("vp-cover").classList.add("hidden"); safePlayVideo(sideVideoEl, getClip(q.clipId), { fromStart: true, statusTarget: true }); }
  };
  document.getElementById("vp-speed-group").addEventListener("click", (e) => {
    const b = e.target.closest("[data-speed]");
    if (!b) return;
    state.playbackSpeed = Number(b.dataset.speed);
    sideVideoEl.playbackRate = state.playbackSpeed;
    document.querySelectorAll(".speed-btn").forEach((x) => x.classList.toggle("active", x === b));
    saveState();
  });
  const chkAuto = document.getElementById("chk-autoplay-wrong");
  chkAuto.checked = state.autoplayOnWrong;
  chkAuto.onchange = () => { state.autoplayOnWrong = chkAuto.checked; saveState(); };

  // Exam controls
  document.querySelectorAll("[data-exam-start]").forEach((btn) => {
    btn.onclick = () => {
      const [c, m, mode] = btn.dataset.examStart.split(",");
      startExam(Number(c), Number(m), mode);
    };
  });
  document.getElementById("btn-start-chapter-exam").onclick = () => startExam(25, 20, document.getElementById("exam-chapter-pick").value);
  document.getElementById("ex-q-options").addEventListener("click", (e) => {
    const b = e.target.closest("[data-ex-opt]");
    if (b) { exam.answers[exam.questions[exam.index].id] = Number(b.dataset.exOpt); renderExamQuestion(); }
  });
  document.getElementById("ex-btn-flag").onclick = () => { const id = exam.questions[exam.index].id; exam.flags[id] = !exam.flags[id]; renderExamQuestion(); };
  document.getElementById("ex-btn-prev").onclick = () => { if (exam.index > 0) { exam.index--; renderExamQuestion(); } };
  document.getElementById("ex-btn-next").onclick = () => { if (exam.index < exam.questions.length - 1) { exam.index++; renderExamQuestion(); } else submitExam(); };
  document.getElementById("ex-palette").addEventListener("click", (e) => { const b = e.target.closest("[data-ex-pal]"); if (b) { exam.index = Number(b.dataset.exPal); renderExamQuestion(); } });
  document.getElementById("btn-exam-submit").onclick = () => { if (confirm("Nộp bài và xem điểm ngay?")) submitExam(); };
  document.getElementById("btn-exam-quit").onclick = () => { clearInterval(exam.timerId); exam.active = false; document.getElementById("exam-active").style.display = "none"; document.getElementById("exam-setup").style.display = "block"; };
  document.getElementById("btn-exam-new").onclick = () => { document.getElementById("exam-result").style.display = "none"; document.getElementById("exam-setup").style.display = "block"; };
  document.getElementById("btn-exam-go-wrong").onclick = () => switchView("wrong");

  // Wrong view buttons
  document.getElementById("btn-practice-all-wrong").onclick = () => openPracticeWithFilter({ status: "wrong" });
  document.getElementById("btn-clear-wrong-list").onclick = () => {
    if (confirm("Xóa các câu sai khỏi danh sách ôn lại?")) {
      Object.keys(state.records).forEach((id) => { if (state.records[id].status !== "correct") delete state.records[id]; });
      saveState(); renderWrongView(); updateGlobalBadges();
    }
  };

  // Video library filters
  document.getElementById("vlib-chapter").onchange = renderVideoLibrary;
  document.getElementById("vlib-search").oninput = renderVideoLibrary;

  // Studio subtabs & controls
  document.getElementById("studio-subtabs").addEventListener("click", (e) => {
    const b = e.target.closest(".studio-subtab");
    if (!b) return;
    document.querySelectorAll(".studio-subtab").forEach((x) => x.classList.toggle("active", x === b));
    document.querySelectorAll(".studio-pane").forEach((p) => p.classList.toggle("active", p.id === `studio-pane-${b.dataset.studioTab}`));
  });
  document.getElementById("hb-chapter").onchange = renderHandbook;
  document.getElementById("hb-search").oninput = renderHandbook;
  document.getElementById("hb-hot-only").onchange = renderHandbook;
  document.getElementById("hb-toggle-mask").onclick = () => {
    hbMasked = !hbMasked;
    document.getElementById("hb-toggle-mask").textContent = hbMasked ? "👁 Hiện tất cả định nghĩa" : "🙈 Ẩn định nghĩa để tự nhẩm";
    renderHandbook();
  };
  document.getElementById("ph-options").addEventListener("click", (e) => {
    const b = e.target.closest("[data-ph-opt]");
    if (!b || b.disabled) return;
    const it = phOrder[phIdx], pick = Number(b.dataset.phOpt);
    phAns[it.id] = pick; phDone++;
    if (pick === it.ans) { phOk++; state.studioSolved[it.id] = true; saveState(); updateStudioPill(); }
    renderPhilosopher();
  });
  document.getElementById("ph-shuffle").onclick = () => { phOrder = shuffleArr(PHILOSOPHERS); phIdx = 0; phAns = {}; phOk = 0; phDone = 0; renderPhilosopher(); };
  document.getElementById("ph-prev").onclick = () => { if (phIdx > 0) { phIdx--; renderPhilosopher(); } };
  document.getElementById("ph-next").onclick = () => { phIdx = (phIdx + 1) % phOrder.length; renderPhilosopher(); };
  document.getElementById("ph-watch-clip").onclick = () => openSingleClipModal(phOrder[phIdx].clipId);

  document.getElementById("tr-options").addEventListener("click", (e) => {
    const b = e.target.closest("[data-tr-opt]");
    if (!b || b.disabled) return;
    const it = trOrder[trIdx], pick = Number(b.dataset.trOpt);
    trAns[it.id] = pick; trDone++;
    if (pick === it.ans) { trOk++; state.studioSolved[it.id] = true; saveState(); updateStudioPill(); }
    renderTrap();
  });
  document.getElementById("tr-shuffle").onclick = () => { trOrder = shuffleArr(TRAPS); trIdx = 0; trAns = {}; trOk = 0; trDone = 0; renderTrap(); };
  document.getElementById("tr-prev").onclick = () => { if (trIdx > 0) { trIdx--; renderTrap(); } };
  document.getElementById("tr-next").onclick = () => { trIdx = (trIdx + 1) % trOrder.length; renderTrap(); };
  document.getElementById("tr-watch-clip").onclick = () => openSingleClipModal(trOrder[trIdx].clipId);
  document.getElementById("es-chapter").onchange = renderEssays;

  // Flashcards
  document.getElementById("fc-chapter").onchange = filterFlashcards;
  document.getElementById("fc-shuffle").onclick = () => { fcList = shuffleArr(fcList); fcIdx = 0; fcFlipped = false; renderFlashcard(); };
  document.getElementById("fc-card").onclick = () => { fcFlipped = !fcFlipped; renderFlashcard(); };
  document.getElementById("fc-flip-btn").onclick = () => { fcFlipped = !fcFlipped; renderFlashcard(); };
  document.getElementById("fc-prev").onclick = () => { fcIdx = (fcIdx - 1 + fcList.length) % fcList.length; fcFlipped = false; renderFlashcard(); };
  document.getElementById("fc-next").onclick = () => { fcIdx = (fcIdx + 1) % fcList.length; fcFlipped = false; renderFlashcard(); };
  document.getElementById("fc-watch-clip").onclick = () => openSingleClipModal(fcList[fcIdx].clipId);

  // Import
  document.getElementById("btn-fill-sample-import").onclick = () => {
    document.getElementById("import-raw").value = `Câu 1: Thuộc tính đặc trưng nhất của vật chất theo định nghĩa V.I.Lênin là gì?\nA. Có khối lượng và năng lượng\n*B. Tồn tại khách quan, độc lập với ý thức con người\nC. Nhìn thấy được bằng mắt thường\nD. Không vận động\n\nCâu 2: Trong kiến trúc thượng tầng của xã hội có đối kháng giai cấp, bộ phận nào có quyền lực mạnh nhất?\nA. Pháp luật\nB. Triết học\nC. Nhà nước\nD. Tôn giáo\nĐáp án: C`;
  };
  document.getElementById("btn-parse-import").onclick = () => {
    parsedPreview = parseImportedText(document.getElementById("import-raw").value);
    const wrap = document.getElementById("import-preview-wrap");
    if (!parsedPreview.length) { wrap.style.display = "none"; return showToast("⚠ Không tách được câu nào — kiểm tra định dạng Câu 1 / A. B. C. D."); }
    wrap.style.display = "block";
    document.getElementById("import-preview-title").textContent = `Đã tách ${parsedPreview.length} câu & tự động ghép clip bài giảng:`;
    document.getElementById("import-preview-list").innerHTML = parsedPreview.map((q, i) =>
      `<div class="review-q-item"><div class="review-q-title">Câu ${i + 1}: ${escapeHtml(q.question)}</div><div class="review-q-ans">✓ ${LETTERS[q.answer]}. ${escapeHtml(q.options[q.answer])}</div><div class="review-q-exp">🎬 Tự ghép: Chương ${q.chapter} · ${escapeHtml(q.section)}</div></div>`
    ).join("");
  };
  document.getElementById("btn-save-import").onclick = () => {
    if (!parsedPreview.length) return;
    state.customQuestions.push(...parsedPreview);
    saveState(); updateCustomCount();
    const added = parsedPreview.length; parsedPreview = [];
    document.getElementById("import-preview-wrap").style.display = "none";
    document.getElementById("import-raw").value = "";
    showToast(`💾 Đã lưu ${added} câu tự nhập!`);
    openPracticeWithFilter({ chapter: "custom" });
  };
  document.getElementById("btn-clear-custom-q").onclick = () => {
    if (confirm("Xóa toàn bộ câu bạn tự nhập?")) { state.customQuestions = []; saveState(); updateCustomCount(); showToast("Đã xóa!"); }
  };

  // Modal & Keyboard Shortcuts
  document.getElementById("modal-close").onclick = closeModal;
  document.getElementById("modal-video-hide").onclick = () => { pauseAllVideos(null); document.getElementById("modal-video-stage").classList.remove("open"); };
  document.getElementById("modal-backdrop").onclick = (e) => { if (e.target.id === "modal-backdrop") closeModal(); };

  document.addEventListener("keydown", (e) => {
    if (["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement?.tagName)) return;
    if (currentView === "practice" && practice.list.length) {
      if (["1", "2", "3", "4"].includes(e.key)) {
        const btn = document.querySelector(`[data-opt="${Number(e.key) - 1}"]`);
        if (btn && !btn.disabled) btn.click();
      } else if (e.key.toLowerCase() === "h") handleMarkUnsure();
      else if (e.key.toLowerCase() === "v") document.getElementById("vp-toggle-play-btn").click();
      else if (e.key === "ArrowLeft") document.getElementById("btn-prev-q").click();
      else if (e.key === "ArrowRight") document.getElementById("btn-next-q").click();
    } else if (currentView === "flashcards") {
      if (e.code === "Space") { e.preventDefault(); fcFlipped = !fcFlipped; renderFlashcard(); }
      else if (e.key === "ArrowLeft") document.getElementById("fc-prev").click();
      else if (e.key === "ArrowRight") document.getElementById("fc-next").click();
    }
  });

  // Live Cross-Device Cloud Sync Refresh
  window.addEventListener("onthi-state-synced", () => {
    Object.assign(state, loadState());
    const chkAutoEl = document.getElementById("chk-autoplay-wrong");
    if (chkAutoEl) chkAutoEl.checked = !!state.autoplayOnWrong;
    document.querySelectorAll(".speed-btn").forEach((x) => {
      x.classList.toggle("active", Number(x.dataset.speed) === (state.playbackSpeed || 1));
    });
    updateGlobalBadges();
    updateCustomCount();
    updateStudioPill();
    renderHome();
    if (currentView === "practice") applyPracticeFilters(false);
    else if (currentView === "wrong") renderWrongView();
    else if (currentView === "videos") renderVideoLibrary();
    else if (currentView === "studio") renderStudioAll();
    else if (currentView === "flashcards") renderFlashcard();
  });

  // Boot
  populateClipDropdown();
  renderHome();
})();
