/* ============================================================================
 * ÔN THI TIỀN TỆ, NGÂN HÀNG & FINTECH — APP CONTROLLER
 * Split-screen Practice + Auto Video Remediation on Wrong/Unsure + Timed Exam
 * + Wrong-by-Clip Review + 55-Clip Library + Randomized Formula Trainer
 * + Flashcards + Studocu/Word Importer with Automatic Clip Matching
 * ============================================================================ */

(function () {
  "use strict";

  const STORAGE_KEY = "ttnh_quiz_state_v1";
  const LETTERS = ["A", "B", "C", "D"];

  // ---- Load static datasets safely ----
  const CLIPS = Array.isArray(window.TTNH_VIDEO_CLIPS) ? window.TTNH_VIDEO_CLIPS : [];
  const CLIP_MAP = new Map(CLIPS.map((c) => [c.id, c]));
  const CHAPTERS = Array.isArray(window.TTNH_CHAPTERS) ? window.TTNH_CHAPTERS : [];
  const FORMULAS = Array.isArray(window.TTNH_CALC_FORMULAS) && window.TTNH_CALC_FORMULAS.length
    ? window.TTNH_CALC_FORMULAS
    : (Array.isArray(window.TTNH_FORMULA_GENERATORS) ? window.TTNH_FORMULA_GENERATORS : []);
  const CALC_MCQS = Array.isArray(window.TTNH_CALC_MCQS) ? window.TTNH_CALC_MCQS : [];
  const FORMULA_QUIZ = Array.isArray(window.TTNH_FORMULA_QUIZ) ? window.TTNH_FORMULA_QUIZ : [];
  const FLASHCARDS = Array.isArray(window.TTNH_FLASHCARDS) ? window.TTNH_FLASHCARDS : [];

  const BUILTIN_QUESTIONS = [
    ...(Array.isArray(window.TTNH_QUESTIONS_123) ? window.TTNH_QUESTIONS_123 : []),
    ...(Array.isArray(window.TTNH_QUESTIONS_456) ? window.TTNH_QUESTIONS_456 : []),
    ...(Array.isArray(window.TTNH_QUESTIONS_WEB_BONUS) ? window.TTNH_QUESTIONS_WEB_BONUS : []),
    ...CALC_MCQS
  ];

  // ---- Persistent user state ----
  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        return {
          records: parsed.records || {},        // { [qid]: { selected: number|null, status: 'correct'|'wrong'|'unsure', ts: number } }
          bookmarks: parsed.bookmarks || {},    // { [qid]: true }
          solvedFormulas: parsed.solvedFormulas || {},
          customQuestions: Array.isArray(parsed.customQuestions) ? parsed.customQuestions : [],
          autoplayOnWrong: !!parsed.autoplayOnWrong,
          playbackSpeed: parsed.playbackSpeed || 1,
          resetAt: Number(parsed.resetAt) || 0,
          updatedAt: Number(parsed.updatedAt) || 0
        };
      }
    } catch (_) {}
    return {
      records: {},
      bookmarks: {},
      solvedFormulas: {},
      customQuestions: [],
      autoplayOnWrong: false,
      playbackSpeed: 1,
      resetAt: 0,
      updatedAt: 0
    };
  }

  const state = loadState();
  function saveState() {
    state.updatedAt = Date.now();
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (_) {}
  }

  function getAllQuestions() {
    return [...BUILTIN_QUESTIONS, ...state.customQuestions];
  }

  function getClip(clipId) {
    return CLIP_MAP.get(clipId) || CLIPS[0] || null;
  }

  function formatDuration(sec) {
    const s = Math.max(0, Math.round(sec || 0));
    const m = Math.floor(s / 60);
    const r = s % 60;
    return `${String(m).padStart(2, "0")}:${String(r).padStart(2, "0")}`;
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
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
      if (v !== exceptEl && !v.paused) {
        try { v.pause(); } catch (_) {}
      }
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

  // Rock-solid video binder + player: avoids hidden-tab stalls & load()/play() races
  function bindVideoSource(videoEl, clip, forceReload = false) {
    if (!videoEl || !clip) return;
    videoEl.poster = `./thumbs/${clip.id}.jpg`;
    if (forceReload || videoEl.dataset.loadedClip !== clip.id) {
      pauseAllVideos(null);
      videoEl.src = clip.file;
      videoEl.dataset.loadedClip = clip.id;
      videoEl.load();
    }
    videoEl.playbackRate = state.playbackSpeed || 1;
  }

  function safePlayVideo(videoEl, clip, { fromStart = false, statusTarget = false } = {}) {
    if (!videoEl || !clip) return;
    pauseAllVideos(videoEl);
    const needLoad = videoEl.dataset.loadedClip !== clip.id || !videoEl.currentSrc || videoEl.readyState === 0;
    if (needLoad) {
      bindVideoSource(videoEl, clip, true);
    } else {
      videoEl.playbackRate = state.playbackSpeed || 1;
    }

    const startPlayback = () => {
      if (fromStart) {
        try { videoEl.currentTime = 0; } catch (_) {}
      } else if (videoEl.currentTime === 0) {
        // Nudge timeline to avoid Chromium hidden-element frame-0 stall
        try { videoEl.currentTime = 0.01; } catch (_) {}
      }
      videoEl.muted = false;
      const p = videoEl.play();
      if (p && typeof p.then === "function") {
        p.then(() => {
          if (statusTarget) setSideVideoStatus("");
          updateSidePlayButton();
        }).catch((err) => {
          if (err && err.name === "NotAllowedError") {
            // Browser blocked unmuted autoplay: retry muted and notify user clearly
            videoEl.muted = true;
            videoEl.play().then(() => {
              if (statusTarget) setSideVideoStatus("🔇 Trình duyệt tạm tắt tiếng khi tự phát — bấm biểu tượng loa trên video để bật tiếng!", false);
              updateSidePlayButton();
            }).catch(() => {
              if (statusTarget) setSideVideoStatus("▶ Bấm nút Phát trên khung video (hoặc '↗ Mở riêng') để xem clip.", false);
            });
          } else if (err && err.name !== "AbortError") {
            if (statusTarget) setSideVideoStatus("⚠ Không tự phát được — hãy bấm nút Play trên khung video hoặc bấm '↗ Mở riêng'.", true);
          }
        });
      }
    };

    if (videoEl.readyState >= 2) {
      startPlayback();
    } else {
      if (statusTarget) setSideVideoStatus("⏳ Đang tải clip bài giảng...");
      const onReady = () => {
        videoEl.removeEventListener("canplay", onReady);
        videoEl.removeEventListener("loadeddata", onReady);
        startPlayback();
      };
      videoEl.addEventListener("canplay", onReady, { once: true });
      videoEl.addEventListener("loadeddata", onReady, { once: true });
    }
  }

  // ---- View Switching ----
  let currentView = "home";
  function switchView(viewName) {
    pauseAllVideos(null);
    currentView = viewName;
    document.querySelectorAll(".view").forEach((v) => v.classList.remove("active"));
    const target = document.getElementById(`view-${viewName}`);
    if (target) target.classList.add("active");

    document.querySelectorAll(".nav-tab").forEach((t) => {
      t.classList.toggle("active", t.dataset.view === viewName);
    });

    if (viewName === "home") renderHome();
    if (viewName === "practice") {
      // Force fresh visible bind so Chromium never stalls a previously hidden <video>
      practice.sideClipLoaded = null;
      const sv = document.getElementById("side-video");
      if (sv) sv.dataset.loadedClip = "";
      renderPracticeQuestion();
    }
    if (viewName === "wrong") renderWrongView();
    if (viewName === "videos") renderVideoLibrary();
    if (viewName === "formulas") renderFormulaTrainer();
    if (viewName === "flashcards") renderFlashcard();
    if (viewName === "import") updateCustomCount();

    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function updateGlobalBadges() {
    const allQ = getAllQuestions();
    let wrongCount = 0;
    allQ.forEach((q) => {
      const rec = state.records[q.id];
      if (rec && (rec.status === "wrong" || rec.status === "unsure")) wrongCount++;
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
    const wrongClipSet = new Set();

    allQ.forEach((q) => {
      const rec = state.records[q.id];
      if (!rec) return;
      if (rec.status === "correct") { done++; correct++; }
      else if (rec.status === "wrong") { done++; wrongOrUnsure++; wrongClipSet.add(q.clipId); }
      else if (rec.status === "unsure") { wrongOrUnsure++; wrongClipSet.add(q.clipId); }
    });

    const acc = done > 0 ? Math.round((correct / done) * 100) : 0;
    document.getElementById("stat-total-q").textContent = String(allQ.length);
    document.getElementById("stat-accuracy").textContent = `${acc}%`;
    document.getElementById("stat-done-sub").textContent = `Đã làm ${done} câu · Đúng ${correct}`;
    document.getElementById("stat-wrong-q").textContent = String(wrongOrUnsure);
    document.getElementById("stat-total-clips").textContent = String(CLIPS.length);

    const banner = document.getElementById("home-wrong-banner");
    if (wrongOrUnsure > 0) {
      banner.classList.remove("hidden");
      document.getElementById("home-wrong-q-count").textContent = String(wrongOrUnsure);
      document.getElementById("home-wrong-clip-count").textContent = String(wrongClipSet.size);
    } else {
      banner.classList.add("hidden");
    }

    const grid = document.getElementById("home-chapters-grid");
    grid.innerHTML = CHAPTERS.map((ch) => {
      const chQs = allQ.filter((q) => q.chapter === ch.id);
      const chClips = CLIPS.filter((c) => c.chapter === ch.id);
      let chCorrect = 0, chDone = 0, chWrong = 0;
      chQs.forEach((q) => {
        const rec = state.records[q.id];
        if (!rec) return;
        if (rec.status === "correct") { chCorrect++; chDone++; }
        else if (rec.status === "wrong") { chWrong++; chDone++; }
        else if (rec.status === "unsure") { chWrong++; }
      });
      const pct = chQs.length ? Math.round((chCorrect / chQs.length) * 100) : 0;
      const clipText = `${chClips.length} clip bài giảng`;

      return `
        <article class="chapter-card">
          <div class="ch-top">
            <div class="ch-icon" style="background:${ch.bg}; color:${ch.color};">${ch.icon}</div>
            <div>
              <div class="ch-code">${escapeHtml(ch.code)} · ${chQs.length} CÂU</div>
              <h3 class="ch-title">${escapeHtml(ch.title)}</h3>
            </div>
          </div>
          <div class="ch-prog-bar"><div class="ch-prog-fill" style="width:${pct}%"></div></div>
          <div class="ch-meta">
            <span>Đã thuộc ${chCorrect}/${chQs.length} (${pct}%)</span>
            <span>${chWrong > 0 ? `<strong style="color:var(--red);">⚠ ${chWrong} câu cần xem</strong>` : clipText}</span>
          </div>
          <div class="ch-btns">
            <button class="btn btn-emerald btn-sm" data-act="practice-ch" data-ch="${ch.id}">🎯 Luyện tập</button>
            <button class="btn btn-sm" data-act="summary-ch" data-ch="${ch.id}">📄 Tóm tắt</button>
            <button class="btn btn-sm" data-act="videos-ch" data-ch="${ch.id}">🎬 Clip</button>
            ${ch.hasFormula ? `<button class="btn btn-warn btn-sm" data-act="formula-ch" data-ch="${ch.id}">🧮 Công thức</button>` : ""}
          </div>
        </article>
      `;
    }).join("");

    updateGlobalBadges();
  }

  // ============================================================================
  // 2. SPLIT-SCREEN PRACTICE WITH STICKY VIDEO REMEDIATION
  // ============================================================================
  const practice = {
    chapter: "all",
    clipId: "all",
    diff: "all",
    status: "all",
    search: "",
    list: [],
    index: 0,
    sideClipLoaded: null
  };

  function populateClipDropdown() {
    const sel = document.getElementById("filter-clip");
    const prevVal = practice.clipId;
    const chFilter = practice.chapter;
    const matchingClips = CLIPS.filter((c) => {
      if (chFilter === "all" || chFilter === "custom") return true;
      return c.chapter === Number(chFilter);
    });

    sel.innerHTML = `<option value="all">🎬 Tất cả clip (${matchingClips.length} clip)</option>` +
      matchingClips.map((c) => `<option value="${c.id}">[Ch.${c.chapter}] ${escapeHtml(c.title)}</option>`).join("");

    if (matchingClips.some((c) => c.id === prevVal)) {
      sel.value = prevVal;
    } else {
      sel.value = "all";
      practice.clipId = "all";
    }
  }

  function applyPracticeFilters(resetIndex = true) {
    const allQ = getAllQuestions();
    const qText = practice.search.trim().toLowerCase();

    practice.list = allQ.filter((q) => {
      if (practice.chapter === "custom") {
        if (!q.isCustom) return false;
      } else if (practice.chapter !== "all") {
        if (q.chapter !== Number(practice.chapter)) return false;
      }
      if (practice.clipId !== "all" && q.clipId !== practice.clipId) return false;
      if (practice.diff !== "all") {
        const qd = (q.difficulty || "");
        if (practice.diff === "Vận dụng") {
          if (!qd.startsWith("Vận dụng")) return false;
        } else if (qd !== practice.diff) {
          return false;
        }
      }

      const rec = state.records[q.id];
      if (practice.status === "unanswered" && rec && rec.status !== "unsure") return false;
      if (practice.status === "wrong" && (!rec || (rec.status !== "wrong" && rec.status !== "unsure"))) return false;
      if (practice.status === "bookmarked" && !state.bookmarks[q.id]) return false;

      if (qText) {
        const hay = `${q.question} ${(q.options || []).join(" ")} ${q.explanation || ""} ${(q.keywords || []).join(" ")} ${q.section || ""}`.toLowerCase();
        if (!hay.includes(qText)) return false;
      }
      return true;
    });

    if (resetIndex || practice.index >= practice.list.length) {
      practice.index = 0;
    }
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

    if (!clip) {
      headerTitle.textContent = "🎬 Video Bài Giảng";
      return;
    }

    document.getElementById("vp-source-label").textContent = `📺 ${clip.sourceLabel}`;
    document.getElementById("vp-clip-title").textContent = clip.title;
    document.getElementById("vp-time-range").textContent = `⏱ Mốc trong video gốc: ${clip.timeRange} (${formatDuration(clip.duration)})`;
    document.getElementById("vp-clip-duration").textContent = formatDuration(clip.duration);

    const directLink = document.getElementById("vp-open-direct");
    if (directLink) directLink.href = clip.file;

    // Only bind/load <video> while practice view is actually visible (prevents Chromium hidden-element stall!)
    if (currentView === "practice") {
      if (practice.sideClipLoaded !== clip.id) {
        bindVideoSource(videoEl, clip, true);
        practice.sideClipLoaded = clip.id;
        setSideVideoStatus("");
      }
    } else {
      videoEl.poster = `./thumbs/${clip.id}.jpg`;
    }

    if (mode === "wrong") {
      panel.classList.add("wrong-alert");
      headerTitle.textContent = "🚨 Làm sai rồi — Xem ngay clip giải thích câu này!";
      coverEl.classList.add("hidden");
      if (autoPlay && currentView === "practice") {
        safePlayVideo(videoEl, clip, { fromStart: true, statusTarget: true });
      }
    } else if (mode === "unsure") {
      panel.classList.add("attention");
      headerTitle.textContent = "💡 Gợi ý bài giảng — Câu này nằm ở mục này:";
      coverEl.classList.add("hidden");
      if (autoPlay && currentView === "practice") {
        safePlayVideo(videoEl, clip, { fromStart: true, statusTarget: true });
      }
    } else if (mode === "correct") {
      headerTitle.textContent = "✅ Đúng rồi! Xem thêm clip nếu muốn củng cố";
      coverEl.classList.add("hidden");
    } else {
      headerTitle.textContent = "🎬 Video Bài Giảng Gắn Với Câu Hỏi Này";
      coverEl.classList.remove("hidden");
      coverMsg.textContent = `Bấm vào đây để phát clip: ${clip.title}`;
    }
    updateSidePlayButton();

    // Related questions in the SAME clip!
    const sameClipQs = getAllQuestions().filter((item) => item.clipId === clip.id);
    document.getElementById("vp-related-title").textContent =
      `📌 ${sameClipQs.length} câu hỏi nằm cùng clip bài giảng này (bấm để luyện ngay):`;
    document.getElementById("vp-related-chips").innerHTML = sameClipQs.map((item, idx) => {
      const rec = state.records[item.id];
      let cls = "q-chip";
      if (item.id === q.id) cls += " current";
      else if (rec && rec.status === "correct") cls += " answered-ok";
      else if (rec && (rec.status === "wrong" || rec.status === "unsure")) cls += " answered-bad";
      return `<button class="${cls}" data-jump-clip-q="${item.id}" title="${escapeHtml(item.question)}">Câu ${idx + 1}</button>`;
    }).join("");
  }

  function renderPracticeQuestion() {
    const emptyEl = document.getElementById("practice-empty");
    const wsEl = document.getElementById("practice-workspace");

    if (!practice.list.length) {
      emptyEl.style.display = "block";
      wsEl.style.display = "none";
      return;
    }
    emptyEl.style.display = "none";
    wsEl.style.display = "grid";

    const q = practice.list[practice.index];
    const rec = state.records[q.id];
    const isAnswered = rec && (rec.status === "correct" || rec.status === "wrong");
    const isUnsure = rec && rec.status === "unsure";

    document.getElementById("q-index-badge").textContent = `Câu ${practice.index + 1} / ${practice.list.length}`;
    document.getElementById("q-chapter-badge").textContent = `Chương ${q.chapter}`;
    document.getElementById("q-diff-badge").textContent = q.difficulty || "Cơ bản";

    const srcBadge = document.getElementById("q-source-badge");
    if (q.source) {
      srcBadge.style.display = "inline-flex";
      srcBadge.textContent = q.source;
    } else {
      srcBadge.style.display = "none";
    }

    document.getElementById("q-section-label").textContent = q.section || `Chương ${q.chapter}`;
    document.getElementById("q-text").textContent = q.question;

    const bmBtn = document.getElementById("btn-bookmark");
    bmBtn.textContent = state.bookmarks[q.id] ? "★ Đã lưu câu" : "☆ Lưu câu";
    bmBtn.classList.toggle("btn-warn", !!state.bookmarks[q.id]);

    // Render options
    const optWrap = document.getElementById("q-options");
    optWrap.innerHTML = q.options.map((opt, idx) => {
      let cls = "opt-btn";
      if (isAnswered) {
        if (idx === q.answer) cls += " correct";
        else if (idx === rec.selected && rec.selected !== q.answer) cls += " wrong";
      }
      return `
        <button class="${cls}" data-opt="${idx}" ${isAnswered ? "disabled" : ""}>
          <span class="opt-key">${LETTERS[idx]}</span>
          <span>${escapeHtml(opt)}</span>
        </button>
      `;
    }).join("");

    // Retry button
    document.getElementById("btn-retry-q").style.display = (isAnswered || isUnsure) ? "inline-flex" : "none";

    // Explanation box
    const expBox = document.getElementById("q-explain");
    const expTitle = document.getElementById("q-explain-title");
    const expBody = document.getElementById("q-explain-body");
    expBox.classList.remove("show", "is-correct", "is-wrong", "is-hint");

    const clip = getClip(q.clipId);
    if (isAnswered) {
      expBox.classList.add("show", rec.status === "correct" ? "is-correct" : "is-wrong");
      expTitle.textContent = rec.status === "correct"
        ? `✅ Chính xác! Đáp án đúng là ${LETTERS[q.answer]}.`
        : `❌ Chưa chính xác — Đáp án đúng là ${LETTERS[q.answer]}. Hãy xem ngay clip giải thích bên phải!`;
      expBody.innerHTML = `
        <div>${escapeHtml(q.explanation)}</div>
        ${clip ? `<div style="margin-top:8px; font-size:12.5px; font-weight:800; color:var(--emerald-dark);">📍 Nguồn video: ${escapeHtml(clip.sourceLabel)} · ${escapeHtml(clip.title)} (${escapeHtml(clip.timeRange)})</div>` : ""}
      `;
    } else if (isUnsure) {
      expBox.classList.add("show", "is-hint");
      expTitle.textContent = "💡 Bạn đã đánh dấu 'Không nhớ' — Video bài giảng đã mở khóa bên phải!";
      expBody.innerHTML = `
        <div>Hãy bấm phát clip <strong>${clip ? escapeHtml(clip.title) : ""}</strong> ở khung bên phải (${clip ? escapeHtml(clip.timeRange) : ""}) để hiểu bản chất, rồi quay lại chọn đáp án A/B/C/D ở trên nhé!</div>
      `;
    }

    // Load side video panel state
    if (isAnswered) {
      loadSideVideoForQuestion(q, rec.status === "correct" ? "correct" : "wrong", false);
    } else if (isUnsure) {
      loadSideVideoForQuestion(q, "unsure", false);
    } else {
      loadSideVideoForQuestion(q, "standby", false);
    }

    // Prev / Next state
    document.getElementById("btn-prev-q").disabled = practice.index === 0;
    document.getElementById("btn-next-q").textContent =
      practice.index < practice.list.length - 1 ? "Câu tiếp theo →" : "↻ Quay về câu 1";

    const doneInList = practice.list.filter((item) => {
      const r = state.records[item.id];
      return r && (r.status === "correct" || r.status === "wrong");
    }).length;
    document.getElementById("q-progress-text").textContent = `Tiến độ lượt này: ${doneInList}/${practice.list.length} câu`;

    // Render Question Palette
    const pal = document.getElementById("q-palette");
    pal.innerHTML = practice.list.map((item, i) => {
      const r = state.records[item.id];
      let cls = "pal-btn";
      if (i === practice.index) cls += " cur";
      else if (r && r.status === "correct") cls += " ok";
      else if (r && r.status === "wrong") cls += " bad";
      else if (r && r.status === "unsure") cls += " unsure";
      return `<button class="${cls}" data-pal-idx="${i}">${i + 1}</button>`;
    }).join("");

    updateGlobalBadges();
  }

  function handleAnswerPractice(optIdx) {
    const q = practice.list[practice.index];
    if (!q) return;
    const isCorrect = optIdx === q.answer;
    state.records[q.id] = {
      selected: optIdx,
      status: isCorrect ? "correct" : "wrong",
      ts: Date.now()
    };
    saveState();
    renderPracticeQuestion();

    if (!isCorrect) {
      loadSideVideoForQuestion(q, "wrong", state.autoplayOnWrong);
      showToast("🚨 Làm sai rồi! Video giải thích đã sẵn sàng ở khung bên phải.");
    } else {
      loadSideVideoForQuestion(q, "correct", false);
    }
  }

  function handleMarkUnsure() {
    const q = practice.list[practice.index];
    if (!q) return;
    const existing = state.records[q.id];
    if (!existing || existing.status === "unsure") {
      state.records[q.id] = { selected: null, status: "unsure", ts: Date.now() };
      saveState();
    }
    renderPracticeQuestion();
    loadSideVideoForQuestion(q, "unsure", true);
    showToast("🎬 Đã mở đúng clip bài giảng ở bên phải — xem xong chọn lại đáp án nhé!");
  }

  // ============================================================================
  // 3. TIMED MOCK EXAM
  // ============================================================================
  const exam = {
    active: false,
    title: "",
    questions: [],
    answers: {},
    flags: {},
    index: 0,
    remainingSec: 0,
    timerId: null
  };

  function shuffleArr(arr) {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function startExam(count, minutes, chapterPick) {
    const allQ = getAllQuestions();
    let selected = [];

    if (chapterPick === "all") {
      const perCh = Math.floor(count / 6);
      const pickedIds = new Set();
      for (let ch = 1; ch <= 6; ch++) {
        const pool = shuffleArr(allQ.filter((q) => q.chapter === ch));
        pool.slice(0, perCh).forEach((q) => { selected.push(q); pickedIds.add(q.id); });
      }
      const rest = shuffleArr(allQ.filter((q) => !pickedIds.has(q.id)));
      while (selected.length < count && rest.length) {
        selected.push(rest.shift());
      }
      selected = shuffleArr(selected);
      exam.title = `Đề thi thử tổng hợp ${selected.length} câu (${minutes} phút)`;
    } else {
      const chNum = Number(chapterPick);
      selected = shuffleArr(allQ.filter((q) => q.chapter === chNum)).slice(0, count);
      exam.title = `Đề kiểm tra Chương ${chNum} — ${selected.length} câu (${minutes} phút)`;
    }

    if (!selected.length) {
      showToast("Không đủ câu hỏi để tạo đề!");
      return;
    }

    exam.active = true;
    exam.questions = selected;
    exam.answers = {};
    exam.flags = {};
    exam.index = 0;
    exam.remainingSec = minutes * 60;

    document.getElementById("exam-setup").style.display = "none";
    document.getElementById("exam-result").style.display = "none";
    document.getElementById("exam-active").style.display = "block";
    document.getElementById("exam-title").textContent = exam.title;

    clearInterval(exam.timerId);
    updateExamTimerDisplay();
    exam.timerId = setInterval(() => {
      exam.remainingSec--;
      updateExamTimerDisplay();
      if (exam.remainingSec <= 0) {
        clearInterval(exam.timerId);
        submitExam();
      }
    }, 1000);

    renderExamQuestion();
  }

  function updateExamTimerDisplay() {
    const el = document.getElementById("exam-timer");
    el.textContent = formatDuration(exam.remainingSec);
    el.style.color = exam.remainingSec <= 60 ? "#f87171" : "var(--gold)";
  }

  function renderExamQuestion() {
    const q = exam.questions[exam.index];
    const picked = exam.answers[q.id];
    const answeredCount = Object.keys(exam.answers).length;

    document.getElementById("exam-progress-sub").textContent =
      `Đã tô đáp án: ${answeredCount} / ${exam.questions.length} câu`;
    document.getElementById("ex-q-idx").textContent = `Câu ${exam.index + 1} / ${exam.questions.length}`;
    document.getElementById("ex-q-ch").textContent = `Chương ${q.chapter}`;
    document.getElementById("ex-q-text").textContent = q.question;

    const flagBtn = document.getElementById("ex-btn-flag");
    flagBtn.classList.toggle("btn-warn", !!exam.flags[q.id]);
    flagBtn.textContent = exam.flags[q.id] ? "🚩 Đã đánh dấu" : "🚩 Đánh dấu xem lại";

    document.getElementById("ex-q-options").innerHTML = q.options.map((opt, idx) => `
      <button class="opt-btn ${picked === idx ? "correct" : ""}" data-ex-opt="${idx}">
        <span class="opt-key">${LETTERS[idx]}</span>
        <span>${escapeHtml(opt)}</span>
      </button>
    `).join("");

    document.getElementById("ex-btn-prev").disabled = exam.index === 0;
    document.getElementById("ex-btn-next").textContent =
      exam.index < exam.questions.length - 1 ? "Câu tiếp theo →" : "✔ Xong câu cuối";

    document.getElementById("ex-palette").innerHTML = exam.questions.map((item, i) => {
      let cls = "pal-btn";
      if (i === exam.index) cls += " cur";
      else if (exam.flags[item.id]) cls += " unsure";
      else if (exam.answers[item.id] !== undefined) cls += " ok";
      return `<button class="${cls}" data-ex-pal="${i}">${i + 1}</button>`;
    }).join("");
  }

  function submitExam() {
    clearInterval(exam.timerId);
    exam.active = false;

    let correctCount = 0;
    const chStats = {};
    const missed = [];

    exam.questions.forEach((q, idx) => {
      if (!chStats[q.chapter]) chStats[q.chapter] = { total: 0, ok: 0 };
      chStats[q.chapter].total++;
      const picked = exam.answers[q.id];
      const nowTs = Date.now();
      if (picked === q.answer) {
        correctCount++;
        chStats[q.chapter].ok++;
        state.records[q.id] = { selected: picked, status: "correct", ts: nowTs };
      } else {
        missed.push({ num: idx + 1, q, picked });
        state.records[q.id] = { selected: picked !== undefined ? picked : null, status: "wrong", ts: nowTs };
      }
    });
    saveState();
    updateGlobalBadges();

    const score10 = ((correctCount / exam.questions.length) * 10).toFixed(1);
    const pct = Math.round((correctCount / exam.questions.length) * 100);

    document.getElementById("exam-active").style.display = "none";
    document.getElementById("exam-result").style.display = "block";
    document.getElementById("ex-res-score").textContent = `${score10} / 10`;
    document.getElementById("ex-res-summary").textContent =
      `Đúng ${correctCount}/${exam.questions.length} câu (${pct}%) · Sai/Bỏ trống ${missed.length} câu (đã tự động lưu vào mục Ôn câu sai!).`;

    document.getElementById("ex-res-chapters").innerHTML = Object.keys(chStats)
      .sort((a, b) => Number(a) - Number(b))
      .map((ch) => {
        const s = chStats[ch];
        const cp = Math.round((s.ok / s.total) * 100);
        return `
          <div class="csb-card">
            <div style="display:flex; justify-content:space-between; font-weight:800; font-size:13.5px; margin-bottom:6px;">
              <span>Chương ${ch}</span>
              <span>${s.ok}/${s.total} (${cp}%)</span>
            </div>
            <div class="ch-prog-bar"><div class="ch-prog-fill" style="width:${cp}%"></div></div>
          </div>
        `;
      }).join("");

    const revEl = document.getElementById("ex-res-review");
    if (!missed.length) {
      revEl.innerHTML = `<div class="empty-state"><div style="font-size:44px;">🎉</div><h3>Xuất sắc! Bạn trả lời đúng 100% toàn bộ đề thi!</h3></div>`;
    } else {
      revEl.innerHTML = missed.map(({ num, q, picked }) => {
        const clip = getClip(q.clipId);
        const pickedLabel = picked !== undefined
          ? `${LETTERS[picked]}. ${escapeHtml(q.options[picked])}`
          : "Chưa chọn đáp án";
        return `
          <div class="review-group">
            <div>
              <div class="q-badges" style="margin-bottom:6px;">
                <span class="badge badge-red">Câu ${num} · Sai / Bỏ trống</span>
                <span class="badge badge-blue">Chương ${q.chapter}</span>
              </div>
              <div class="review-q-title">${escapeHtml(q.question)}</div>
              <div style="font-size:13px; color:var(--red); font-weight:700; margin-bottom:4px;">✗ Bạn chọn: ${pickedLabel}</div>
              <div class="review-q-ans">✓ Đáp án đúng: ${LETTERS[q.answer]}. ${escapeHtml(q.options[q.answer])}</div>
              <div class="review-q-exp">${escapeHtml(q.explanation)}</div>
            </div>
            <div>
              ${clip ? `
                <div class="vp-location-card" style="margin-bottom:8px;">
                  <div class="vp-loc-source">📺 ${escapeHtml(clip.sourceLabel)}</div>
                  <div class="vp-loc-clip">${escapeHtml(clip.title)}</div>
                  <div class="vp-loc-time">⏱ ${escapeHtml(clip.timeRange)} (${formatDuration(clip.duration)})</div>
                </div>
                <video controls preload="metadata" poster="./thumbs/${clip.id}.jpg" playsinline style="width:100%; aspect-ratio:16/9; border-radius:10px; background:#000;" src="${clip.file}"></video>
              ` : ""}
            </div>
          </div>
        `;
      }).join("");
    }
  }

  // ============================================================================
  // 4. WRONG & UNSURE REVIEW GROUPED BY VIDEO CLIP
  // ============================================================================
  function renderWrongView() {
    const allQ = getAllQuestions();
    const groups = new Map();

    allQ.forEach((q) => {
      const rec = state.records[q.id];
      if (!rec || (rec.status !== "wrong" && rec.status !== "unsure")) return;
      if (!groups.has(q.clipId)) groups.set(q.clipId, []);
      groups.get(q.clipId).push({ q, rec });
    });

    const container = document.getElementById("wrong-groups-container");
    if (!groups.size) {
      container.innerHTML = `
        <div class="empty-state">
          <div style="font-size:46px;">🌟</div>
          <h3>Tuyệt vời! Bạn chưa có câu nào làm sai hoặc chưa nhớ</h3>
          <p>Trong lúc luyện tập hoặc thi thử, bất kỳ câu nào bạn trả lời sai hoặc bấm "Không nhớ" sẽ tự động gom vào đây kèm đúng clip bài giảng để ôn lại.</p>
          <button class="btn btn-emerald" onclick="document.querySelector('[data-view=practice]').click()">🎯 Sang Luyện tập ngay</button>
        </div>
      `;
      return;
    }

    container.innerHTML = Array.from(groups.entries()).map(([clipId, items]) => {
      const clip = getClip(clipId);
      return `
        <div class="review-group">
          <div>
            ${clip ? `
              <div class="vp-location-card" style="margin-bottom:10px;">
                <div class="vp-loc-source">📺 ${escapeHtml(clip.sourceLabel)}</div>
                <div class="vp-loc-clip">${escapeHtml(clip.title)}</div>
                <div class="vp-loc-time">⏱ Mốc video gốc: ${escapeHtml(clip.timeRange)} · ${items.length} câu cần ôn</div>
              </div>
              <video controls preload="metadata" poster="./thumbs/${clip.id}.jpg" playsinline style="width:100%; aspect-ratio:16/9; border-radius:12px; background:#000;" src="${clip.file}"></video>
              <div style="margin-top:10px; display:flex; gap:8px; flex-wrap:wrap;">
                <button class="btn btn-emerald btn-sm" data-drill-clip="${clip.id}">🎯 Làm lại các câu của clip này</button>
              </div>
            ` : ""}
          </div>
          <div>
            ${items.map(({ q, rec }) => `
              <div class="review-q-item">
                <div style="display:flex; justify-content:space-between; gap:8px; margin-bottom:5px;">
                  <span class="badge ${rec.status === "wrong" ? "badge-red" : "badge-gold"}">
                    ${rec.status === "wrong" ? "❌ Từng làm sai" : "❓ Đánh dấu chưa nhớ"}
                  </span>
                  <button class="btn btn-sm" data-mark-mastered="${q.id}">✓ Đã hiểu</button>
                </div>
                <div class="review-q-title">${escapeHtml(q.question)}</div>
                <div class="review-q-ans">✓ Đáp án đúng: ${LETTERS[q.answer]}. ${escapeHtml(q.options[q.answer])}</div>
                <div class="review-q-exp">${escapeHtml(q.explanation)}</div>
              </div>
            `).join("")}
          </div>
        </div>
      `;
    }).join("");
  }

  // ============================================================================
  // 5. 55-CLIP VIDEO LIBRARY
  // ============================================================================
  function populateVlibChapterDropdown() {
    const sel = document.getElementById("vlib-chapter");
    if (!sel) return;
    const prev = sel.value || "all";
    const opts = [
      `<option value="all">Tất cả 6 chương (${CLIPS.length} clip)</option>`,
      ...[1, 2, 3, 4, 5, 6].map((ch) => {
        const cnt = CLIPS.filter((c) => c.chapter === ch).length;
        return `<option value="${ch}">Chương ${ch} (${cnt} clip)</option>`;
      })
    ];
    sel.innerHTML = opts.join("");
    sel.value = [...sel.options].some((o) => o.value === prev) ? prev : "all";
  }

  function renderVideoLibrary() {
    const chVal = document.getElementById("vlib-chapter").value;
    const kw = document.getElementById("vlib-search").value.trim().toLowerCase();
    const allQ = getAllQuestions();

    const filtered = CLIPS.filter((c) => {
      if (chVal !== "all" && c.chapter !== Number(chVal)) return false;
      if (kw && !`${c.title} ${c.sourceLabel}`.toLowerCase().includes(kw)) return false;
      return true;
    });

    const grid = document.getElementById("video-lib-grid");
    grid.innerHTML = filtered.map((c) => {
      const linkedQs = allQ.filter((q) => q.clipId === c.id);
      const wrongCount = linkedQs.filter((q) => {
        const r = state.records[q.id];
        return r && (r.status === "wrong" || r.status === "unsure");
      }).length;

      return `
        <article class="vclip-card">
          <div style="display:flex; justify-content:space-between; align-items:center;">
            <span class="badge badge-emerald">Chương ${c.chapter}</span>
            <span style="font-size:11.5px; font-weight:800; color:var(--text-muted);">⏱ ${escapeHtml(c.timeRange)} (${formatDuration(c.duration)})</span>
          </div>
          <div class="vthumb-wrap" data-play-inline-clip="${c.id}" title="Bấm để phát clip bài giảng">
            <img src="./thumbs/${c.id}.jpg" alt="${escapeHtml(c.title)}" loading="lazy" />
            <button class="vthumb-play" type="button" aria-label="Phát clip">▶</button>
          </div>
          <div class="vclip-title">${escapeHtml(c.title)}</div>
          <div class="vclip-meta">
            <span>📝 ${linkedQs.length} câu trắc nghiệm</span>
            <span>${wrongCount > 0 ? `<strong style="color:var(--red);">⚠ ${wrongCount} câu sai</strong>` : "Sẵn sàng luyện"}</span>
          </div>
          <button class="btn btn-emerald btn-sm" data-drill-clip="${c.id}" style="margin-top:auto;">
            📝 Làm trắc nghiệm clip này (${linkedQs.length} câu)
          </button>
        </article>
      `;
    }).join("");
  }

  // ============================================================================
  // 6. CALCULATION & FORMULA MASTERY STUDIO (4 SUB-TABS)
  // ============================================================================
  let currentCalcTab = "handbook";
  let hbMasked = false;
  let fmMasked = false;
  let currentFormulaIdx = 0;
  let currentFormulaProblem = null;

  const calcMcq = {
    chapter: "all",
    formulaId: "all",
    list: [...CALC_MCQS],
    index: 0,
    loadedClip: null
  };

  const fqState = {
    list: [...FORMULA_QUIZ],
    index: 0,
    answered: {} // { [id]: { selected, ok } }
  };

  function updateCalcMasteryPill() {
    const solvedCount = Object.keys(state.solvedFormulas || {}).filter((id) => state.solvedFormulas[id]).length;
    const pill = document.getElementById("calc-mastery-pill");
    if (pill) pill.textContent = `Đã giải đúng: ${solvedCount}/${FORMULAS.length} dạng`;
  }

  function switchCalcTab(tabName) {
    pauseAllVideos(null);
    currentCalcTab = tabName;
    document.querySelectorAll(".calc-subtab").forEach((b) => {
      b.classList.toggle("active", b.dataset.calcTab === tabName);
    });
    document.querySelectorAll(".calc-pane").forEach((p) => {
      p.classList.toggle("active", p.id === `calc-pane-${tabName}`);
    });
    if (tabName === "handbook") renderFormulaHandbook();
    if (tabName === "drill") {
      if (!currentFormulaProblem) loadFormulaProblem(0);
      else renderFormulaList();
    }
    if (tabName === "calc-mcq") {
      calcMcq.loadedClip = null;
      const cmv = document.getElementById("cm-video");
      if (cmv) cmv.dataset.loadedClip = "";
      renderCalcMcq();
    }
    if (tabName === "recognize") renderFormulaQuiz();
  }

  // ---- 6A. Formula Handbook ----
  function renderFormulaHandbook() {
    const chVal = document.getElementById("hb-chapter").value;
    const kw = document.getElementById("hb-search").value.trim().toLowerCase();
    const hotOnly = document.getElementById("hb-hot-only").checked;

    const filtered = FORMULAS.filter((f) => {
      if (chVal !== "all" && f.chapter !== Number(chVal)) return false;
      if (hotOnly && !f.hot) return false;
      if (kw) {
        const hay = `${f.title} ${f.formula} ${f.trap || ""} ${(f.vars || []).map((v) => v.sym + " " + v.desc).join(" ")}`.toLowerCase();
        if (!hay.includes(kw)) return false;
      }
      return true;
    });

    const grid = document.getElementById("hb-grid");
    if (!filtered.length) {
      if (chVal === "3" && !kw && !hotOnly) {
        grid.innerHTML = `<div class="empty-state" style="grid-column:1/-1;"><h3>Chương 3 (Ngân hàng Thương mại) không có công thức tính toán trong giáo trình</h3><p>Hãy chọn Chương 1, 2 hoặc 4 để ôn 11 công thức chuẩn giáo án, hoặc chuyển sang Luyện tập để ôn câu hỏi lý thuyết Chương 3.</p></div>`;
      } else {
        grid.innerHTML = `<div class="empty-state" style="grid-column:1/-1;"><h3>Không tìm thấy công thức khớp từ khóa</h3></div>`;
      }
      return;
    }

    grid.innerHTML = filtered.map((f) => {
      const idx = FORMULAS.indexOf(f);
      const solved = !!(state.solvedFormulas && state.solvedFormulas[f.id]);
      const mcqCount = CALC_MCQS.filter((q) => q.formulaId === f.id).length;
      const ex = f.workedExample;
      return `
        <article class="hb-card ${f.hot ? "hot" : ""}">
          <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap;">
            <div class="q-badges">
              <span class="badge badge-emerald">Chương ${f.chapter}</span>
              ${f.hot ? `<span class="badge badge-red">🔥 Hay ra thi</span>` : ""}
              ${solved ? `<span class="badge badge-blue">✅ Đã luyện</span>` : ""}
            </div>
            <span style="font-size:11.5px; color:var(--text-muted); font-weight:700;">Đơn vị: ${escapeHtml(f.unit)}</span>
          </div>
          <h3 style="margin:0; font-size:16px; line-height:1.35;">${escapeHtml(f.title)}</h3>
          <div class="hb-formula-box ${hbMasked ? "masked" : ""}" data-unmask-one title="${hbMasked ? "Bấm để soi lại công thức" : ""}">${escapeHtml(f.formula)}</div>
          ${Array.isArray(f.vars) ? `
            <div class="hb-vars">
              ${f.vars.map((v) => `<div><strong>${escapeHtml(v.sym)}:</strong> ${escapeHtml(v.desc)}</div>`).join("")}
            </div>
          ` : ""}
          ${f.trap ? `<div class="hb-trap"><strong>⚠ Mẹo nhớ &amp; Bẫy thi:</strong> ${escapeHtml(f.trap)}</div>` : ""}
          ${ex ? `
            <details class="hb-example">
              <summary>📖 Ví dụ mẫu có lời giải (${escapeHtml(ex.result)}) — bấm để xem từng bước ▾</summary>
              <div class="hb-example-body">
                <div style="font-weight:700; margin-bottom:6px;">Đề: ${escapeHtml(ex.prompt)}</div>
                ${ex.steps.map((s) => `<div>• ${escapeHtml(s)}</div>`).join("")}
                <div style="margin-top:6px; font-weight:900; color:var(--emerald-dark);">➔ Đáp số: ${escapeHtml(ex.result)}</div>
              </div>
            </details>
          ` : ""}
          <div style="display:flex; gap:7px; flex-wrap:wrap; margin-top:auto;">
            <button class="btn btn-emerald btn-sm" data-hb-drill="${idx}">🧮 Bấm máy đổi số</button>
            ${mcqCount > 0 ? `<button class="btn btn-warn btn-sm" data-hb-mcq="${f.id}">📝 Trắc nghiệm (${mcqCount} câu)</button>` : ""}
            <button class="btn btn-sm" data-hb-clip="${f.clipId}" data-hb-title="${escapeHtml(f.title)}">🎬 Xem clip</button>
          </div>
        </article>
      `;
    }).join("");
  }

  // ---- 6B. Randomized Formula Drill (11 forms) ----
  function renderFormulaList() {
    const listEl = document.getElementById("formula-list");
    listEl.innerHTML = FORMULAS.map((f, idx) => {
      const solved = !!(state.solvedFormulas && state.solvedFormulas[f.id]);
      return `
        <button class="formula-item ${idx === currentFormulaIdx ? "active" : ""} ${solved ? "solved" : ""}" data-fm-idx="${idx}">
          <strong>${solved ? "✅ " : ""}${escapeHtml(f.title)}</strong>
          <span>Chương ${f.chapter}${f.hot ? " · 🔥 Hay thi" : ""} · ${escapeHtml(f.unit)}</span>
        </button>
      `;
    }).join("");
  }

  function loadFormulaProblem(idx) {
    currentFormulaIdx = idx;
    const f = FORMULAS[idx];
    if (!f) return;
    currentFormulaProblem = f.generate();

    renderFormulaList();
    document.getElementById("fm-ch-badge").textContent = `Chương ${f.chapter}`;
    document.getElementById("fm-unit-badge").textContent = `Đơn vị: ${f.unit}`;
    document.getElementById("fm-hot-badge").style.display = f.hot ? "inline-flex" : "none";
    document.getElementById("fm-title").textContent = f.title;

    const fBox = document.getElementById("fm-formula");
    fBox.textContent = f.formula;
    fBox.classList.toggle("masked", fmMasked);

    const varsEl = document.getElementById("fm-vars");
    if (Array.isArray(f.vars) && f.vars.length) {
      varsEl.style.display = "grid";
      varsEl.innerHTML = f.vars.map((v) => `<div><strong>${escapeHtml(v.sym)}:</strong> ${escapeHtml(v.desc)}</div>`).join("");
    } else {
      varsEl.style.display = "none";
    }

    const trapEl = document.getElementById("fm-trap");
    if (f.trap) {
      trapEl.style.display = "block";
      trapEl.innerHTML = `<strong>⚠ Mẹo nhớ &amp; Bẫy thi:</strong> ${escapeHtml(f.trap)}`;
    } else {
      trapEl.style.display = "none";
    }

    const exWrap = document.getElementById("fm-worked-example");
    const exBody = document.getElementById("fm-worked-body");
    if (f.workedExample) {
      exWrap.style.display = "block";
      exWrap.open = false;
      exBody.innerHTML = `
        <div style="font-weight:700; margin-bottom:6px;">Đề mẫu: ${escapeHtml(f.workedExample.prompt)}</div>
        ${f.workedExample.steps.map((s) => `<div>• ${escapeHtml(s)}</div>`).join("")}
        <div style="margin-top:6px; font-weight:900; color:var(--emerald-dark);">➔ Đáp số mẫu: ${escapeHtml(f.workedExample.result)}</div>
      `;
    } else {
      exWrap.style.display = "none";
    }

    document.getElementById("fm-prompt").textContent = currentFormulaProblem.prompt;
    document.getElementById("fm-unit-inline").textContent = f.unit;

    const inp = document.getElementById("fm-input");
    inp.value = "";
    const fb = document.getElementById("fm-feedback");
    fb.classList.remove("show", "is-correct", "is-wrong", "is-hint");

    document.getElementById("fm-go-calc-mcq").dataset.hbMcq = f.id;

    const clip = getClip(f.clipId);
    const v = document.getElementById("fm-video");
    if (clip) {
      document.getElementById("fm-clip-label").textContent =
        `🎬 Clip giảng công thức này: ${clip.title} (${clip.timeRange})`;
      if (currentView === "formulas" && currentCalcTab === "drill") {
        bindVideoSource(v, clip, v.dataset.loadedClip !== clip.id);
      } else {
        v.poster = `./thumbs/${clip.id}.jpg`;
      }
      document.getElementById("fm-go-clip-quiz").dataset.drillClip = clip.id;
    }
  }

  // ---- 6C. Calculation-Only Multiple Choice (66 questions + side video) ----
  function populateCalcMcqFormulas() {
    const sel = document.getElementById("cm-formula");
    if (!sel) return;
    const ch = calcMcq.chapter;
    const matching = FORMULAS.filter((f) => ch === "all" || f.chapter === Number(ch));
    sel.innerHTML = `<option value="all">Tất cả công thức (${matching.length} dạng)</option>` +
      matching.map((f) => `<option value="${f.id}">${escapeHtml(f.title)}</option>`).join("");
    if (matching.some((f) => f.id === calcMcq.formulaId)) sel.value = calcMcq.formulaId;
    else { sel.value = "all"; calcMcq.formulaId = "all"; }
  }

  function applyCalcMcqFilter(resetIdx = true) {
    calcMcq.list = CALC_MCQS.filter((q) => {
      if (calcMcq.chapter !== "all" && q.chapter !== Number(calcMcq.chapter)) return false;
      if (calcMcq.formulaId !== "all" && q.formulaId !== calcMcq.formulaId) return false;
      return true;
    });
    if (resetIdx || calcMcq.index >= calcMcq.list.length) calcMcq.index = 0;
    renderCalcMcq();
  }

  function renderCalcMcq() {
    if (!calcMcq.list.length) {
      const chLabel = calcMcq.chapter === "all" ? "Tất cả" : `Chương ${calcMcq.chapter}`;
      document.getElementById("cm-idx-badge").textContent = "Câu 0 / 0";
      document.getElementById("cm-ch-badge").textContent = chLabel;
      document.getElementById("cm-diff-badge").textContent = "0 câu";
      document.getElementById("cm-score-badge").textContent = "Đã làm đúng: 0/0";
      document.getElementById("cm-section").textContent = "";
      document.getElementById("cm-question").textContent = calcMcq.chapter === "3"
        ? "Chương 3 (Ngân hàng Thương mại) không có câu hỏi tính toán trong giáo trình. Vui lòng chọn Chương 1, 2 hoặc 4 (hoặc luyện lý thuyết Chương 3 ở mục Luyện tập)."
        : "Không có câu hỏi tính toán nào khớp bộ lọc hiện tại.";
      document.getElementById("cm-options").innerHTML = "";
      document.getElementById("cm-palette").innerHTML = "";
      document.getElementById("cm-btn-retry").style.display = "none";
      document.getElementById("cm-hint-box").classList.remove("show", "is-hint");
      document.getElementById("cm-explain").classList.remove("show", "is-correct", "is-wrong", "is-hint");
      document.getElementById("cm-prev").disabled = true;
      document.getElementById("cm-next").disabled = true;
      pauseAllVideos(null);
      return;
    }
    document.getElementById("cm-next").disabled = false;
    const q = calcMcq.list[calcMcq.index];
    const rec = state.records[q.id];
    const isAnswered = rec && (rec.status === "correct" || rec.status === "wrong");
    const okCount = calcMcq.list.filter((item) => state.records[item.id]?.status === "correct").length;

    document.getElementById("cm-idx-badge").textContent = `Câu ${calcMcq.index + 1} / ${calcMcq.list.length}`;
    document.getElementById("cm-ch-badge").textContent = `Chương ${q.chapter}`;
    document.getElementById("cm-diff-badge").textContent = q.difficulty || "Cơ bản";
    document.getElementById("cm-score-badge").textContent = `Đã làm đúng: ${okCount}/${calcMcq.list.length}`;
    document.getElementById("cm-section").textContent = q.section || "";
    document.getElementById("cm-question").textContent = q.question;

    document.getElementById("cm-options").innerHTML = q.options.map((opt, idx) => {
      let cls = "opt-btn";
      if (isAnswered) {
        if (idx === q.answer) cls += " correct";
        else if (idx === rec.selected && rec.selected !== q.answer) cls += " wrong";
      }
      return `
        <button class="${cls}" data-cm-opt="${idx}" ${isAnswered ? "disabled" : ""}>
          <span class="opt-key">${LETTERS[idx]}</span>
          <span>${escapeHtml(opt)}</span>
        </button>
      `;
    }).join("");

    document.getElementById("cm-btn-retry").style.display = isAnswered ? "inline-flex" : "none";
    document.getElementById("cm-hint-box").classList.remove("show", "is-hint");
    document.getElementById("cm-hint-formula").textContent = q.formulaHint || "";

    const expBox = document.getElementById("cm-explain");
    const expTitle = document.getElementById("cm-explain-title");
    const expBody = document.getElementById("cm-explain-body");
    expBox.classList.remove("show", "is-correct", "is-wrong", "is-hint");
    if (isAnswered) {
      expBox.classList.add("show", rec.status === "correct" ? "is-correct" : "is-wrong");
      expTitle.textContent = rec.status === "correct"
        ? `✅ Bấm máy chuẩn xác! Đáp án ${LETTERS[q.answer]}.`
        : `❌ Sai mất rồi — Đáp án đúng là ${LETTERS[q.answer]}. Xem cách thay số và clip bên phải nhé!`;
      expBody.innerHTML = `
        <div class="calc-keyline" style="margin:4px 0 8px;">Công thức: ${escapeHtml(q.formulaHint || "")}</div>
        <div>${escapeHtml(q.explanation)}</div>
      `;
    }

    document.getElementById("cm-prev").disabled = calcMcq.index === 0;
    document.getElementById("cm-next").textContent =
      calcMcq.index < calcMcq.list.length - 1 ? "Câu tiếp theo →" : "↻ Quay về câu 1";

    document.getElementById("cm-palette").innerHTML = calcMcq.list.map((item, i) => {
      const r = state.records[item.id];
      let cls = "pal-btn";
      if (i === calcMcq.index) cls += " cur";
      else if (r?.status === "correct") cls += " ok";
      else if (r?.status === "wrong") cls += " bad";
      else if (r?.status === "unsure") cls += " unsure";
      return `<button class="${cls}" data-cm-pal="${i}">${i + 1}</button>`;
    }).join("");

    // Update sticky calculation side video
    const panel = document.getElementById("cm-video-panel");
    const clip = getClip(q.clipId);
    const v = document.getElementById("cm-video");
    panel.classList.remove("wrong-alert", "attention");
    if (isAnswered && rec.status === "wrong") {
      panel.classList.add("wrong-alert");
      document.getElementById("cm-vp-title").textContent = "🚨 Làm sai — Xem ngay clip giảng công thức!";
    } else {
      document.getElementById("cm-vp-title").textContent = "🎬 Clip Giảng Công Thức Câu Này";
    }
    if (clip) {
      document.getElementById("cm-vp-dur").textContent = formatDuration(clip.duration);
      document.getElementById("cm-vp-source").textContent = `📺 ${clip.sourceLabel}`;
      document.getElementById("cm-vp-clip").textContent = clip.title;
      document.getElementById("cm-vp-time").textContent = `⏱ Mốc video gốc: ${clip.timeRange} (${formatDuration(clip.duration)})`;
      if (currentView === "formulas" && currentCalcTab === "calc-mcq") {
        if (calcMcq.loadedClip !== clip.id) {
          bindVideoSource(v, clip, true);
          calcMcq.loadedClip = clip.id;
        }
      } else {
        v.poster = `./thumbs/${clip.id}.jpg`;
      }
    }
    document.getElementById("cm-vp-drill-form").dataset.cmFormId = q.formulaId || "";
    updateGlobalBadges();
  }

  // ---- 6D. Rapid Formula Recognition Drill (11 questions) ----
  function renderFormulaQuiz() {
    if (!fqState.list.length) return;
    const item = fqState.list[fqState.index];
    const ansRec = fqState.answered[item.id];
    const totalAns = Object.keys(fqState.answered).length;
    const totalOk = Object.values(fqState.answered).filter((x) => x.ok).length;

    document.getElementById("fq-idx").textContent = `Thử thách ${fqState.index + 1} / ${fqState.list.length}`;
    document.getElementById("fq-ch").textContent = `Chương ${item.chapter}`;
    document.getElementById("fq-score").textContent = `Đúng: ${totalOk} / ${totalAns}`;
    document.getElementById("fq-scenario").textContent = item.scenario;

    document.getElementById("fq-options").innerHTML = item.options.map((opt, idx) => {
      let cls = "opt-btn";
      if (ansRec) {
        if (idx === item.answer) cls += " correct";
        else if (idx === ansRec.selected && idx !== item.answer) cls += " wrong";
      }
      return `
        <button class="${cls}" data-fq-opt="${idx}" ${ansRec ? "disabled" : ""} style="font-family:'Consolas','Segoe UI',monospace; font-size:14px;">
          <span class="opt-key">${LETTERS[idx]}</span>
          <span>${escapeHtml(opt)}</span>
        </button>
      `;
    }).join("");

    const expBox = document.getElementById("fq-explain");
    expBox.classList.remove("show", "is-correct", "is-wrong");
    if (ansRec) {
      expBox.classList.add("show", ansRec.ok ? "is-correct" : "is-wrong");
      document.getElementById("fq-explain-title").textContent = ansRec.ok
        ? `✅ Nhận diện siêu chuẩn! Công thức đúng là ${LETTERS[item.answer]}.`
        : `❌ Nhầm bẫy rồi! Công thức đúng là ${LETTERS[item.answer]}.`;
      document.getElementById("fq-explain-body").textContent = item.why;
    }

    document.getElementById("fq-prev").disabled = fqState.index === 0;
    document.getElementById("fq-next").textContent =
      fqState.index < fqState.list.length - 1 ? "Câu tiếp theo →" : "↻ Quay về câu 1";
  }

  function renderFormulaTrainer() {
    updateCalcMasteryPill();
    populateCalcMcqFormulas();
    switchCalcTab(currentCalcTab);
  }

  // ============================================================================
  // 7. FLASHCARDS
  // ============================================================================
  let fcList = [...FLASHCARDS];
  let fcIndex = 0;
  let fcFlipped = false;

  function renderFlashcard() {
    if (!fcList.length) return;
    const item = fcList[fcIndex];
    document.getElementById("fc-counter").textContent = `Thẻ ${fcIndex + 1} / ${fcList.length}`;
    document.getElementById("fc-chapter-tag").textContent = `Chương ${item.ch}`;
    document.getElementById("fc-front").textContent = item.front;
    document.getElementById("fc-back").textContent = item.back;

    const card = document.getElementById("fc-card");
    card.classList.toggle("flipped", fcFlipped);
    document.getElementById("fc-side-badge").textContent = fcFlipped
      ? "✅ ĐÁP ÁN / KEYWORD GHI NHỚ"
      : "CÂU HỎI (Bấm thẻ hoặc phím Space để lật)";
    document.getElementById("fc-front").style.display = fcFlipped ? "none" : "block";
    document.getElementById("fc-back").style.display = fcFlipped ? "block" : "none";
  }

  // ============================================================================
  // 8. MODAL: CHAPTER SUMMARY & QUICK VIDEO PLAYER
  // ============================================================================
  function openChapterSummaryModal(chId) {
    const ch = CHAPTERS.find((c) => c.id === chId);
    if (!ch) return;
    document.getElementById("modal-title").textContent = `${ch.icon} Tóm tắt 1 trang — ${ch.code}: ${ch.title}`;
    const vStage = document.getElementById("modal-video-stage");
    vStage.classList.remove("open");
    pauseAllVideos(null);

    document.getElementById("modal-body").innerHTML = ch.summaryPoints.map((pt) => {
      const clip = getClip(pt.clipId);
      return `
        <div class="summary-item">
          <div>
            <h4>${escapeHtml(pt.k)}</h4>
            <p>${escapeHtml(pt.v)}</p>
          </div>
          ${clip ? `<button class="btn btn-emerald btn-sm" style="flex-shrink:0;" data-modal-play="${clip.id}">▶ Xem clip (${escapeHtml(clip.timeRange)})</button>` : ""}
        </div>
      `;
    }).join("");

    document.getElementById("modal-backdrop").classList.add("open");
  }

  function openQuickClipModal(clipId, heading) {
    const clip = getClip(clipId);
    if (!clip) return;
    document.getElementById("modal-title").textContent = heading || `🎬 ${clip.title}`;
    document.getElementById("modal-body").innerHTML = `
      <div class="vp-location-card">
        <div class="vp-loc-source">📺 ${escapeHtml(clip.sourceLabel)}</div>
        <div class="vp-loc-clip">${escapeHtml(clip.title)}</div>
        <div class="vp-loc-time">⏱ Mốc gốc: ${escapeHtml(clip.timeRange)} (${formatDuration(clip.duration)})</div>
      </div>
      <button class="btn btn-emerald btn-sm" data-drill-clip="${clip.id}" id="modal-go-practice">📝 Làm trắc nghiệm clip này</button>
    `;
    const vStage = document.getElementById("modal-video-stage");
    const v = document.getElementById("modal-video");
    vStage.classList.add("open");
    document.getElementById("modal-video-caption").textContent = `${clip.title} (${clip.timeRange})`;
    document.getElementById("modal-backdrop").classList.add("open");
    safePlayVideo(v, clip, { fromStart: true });
  }

  function closeModal() {
    pauseAllVideos(null);
    document.getElementById("modal-backdrop").classList.remove("open");
  }

  // ============================================================================
  // 9. STUDOCU / WORD MCQ IMPORTER + AUTOMATIC CLIP MATCHER
  // ============================================================================
  const CLIP_KEYWORD_RULES = [
    { clipId: "ch1_00", ch: 1, kw: ["karl marx", "mishkin", "thu nhập", "của cải", "tài sản thuần", "net worth", "ngang giá chung"] },
    { clipId: "ch1_01", ch: 1, kw: ["trao đổi", "đo lường giá trị", "lưu giữ giá trị", "thanh khoản", "trùng khớp", "cặp giá", "n(n-1)"] },
    { clipId: "ch1_02", ch: 1, kw: ["hóa tệ", "vỏ sò", "lydia", "phi kim loại", "kim loại", "giá trị nội tại"] },
    { clipId: "ch1_03", ch: 1, kw: ["pháp định", "fiat", "siêu lạm phát", "độc quyền phát hành", "đồng việt nam", "tiền giấy"] },
    { clipId: "ch1_04", ch: 1, kw: ["séc", "mệnh lệnh vô điều kiện", "tài khoản thanh toán"] },
    { clipId: "ch1_05", ch: 1, kw: ["e-money", "tiền điện tử", "thanh toán điện tử", "thẻ ghi nợ", "thẻ tín dụng", "ví điện tử", "mobile banking"] },
    { clipId: "ch1_06", ch: 1, kw: ["cbdc", "bindseil", "bán lẻ", "bán buôn", "tiền kỹ thuật số của nhtw"] },
    { clipId: "ch1_07", ch: 1, kw: ["m0", "m1", "m2", "m3", "m4", "cung tiền", "rút atm", "tiết kiệm"] },
    { clipId: "ch2_00", ch: 2, kw: ["thị trường tiền tệ", "dưới 1 năm", "ngắn hạn", "nhàn rỗi", "kho bạc nhà nước"] },
    { clipId: "ch2_01", ch: 2, kw: ["tín phiếu kho bạc", "tpkb", "treasury bill", "chiết khấu", "360", "365"] },
    { clipId: "ch2_02", ch: 2, kw: ["repo", "hợp đồng mua lại", "cctg", "chứng chỉ tiền gửi", "thị trường thứ cấp"] },
    { clipId: "ch2_03", ch: 2, kw: ["thương phiếu", "270 ngày", "chấp phiếu", "cpnh", "commercial paper"] },
    { clipId: "ch2_04", ch: 2, kw: ["thị trường vốn", "trái phiếu", "coupon", "mệnh giá", "nghĩa vụ chung", "giá trái phiếu", "lợi suất"] },
    { clipId: "ch2_05", ch: 2, kw: ["cổ phiếu phổ thông", "cổ phiếu ưu đãi", "cổ tức", "thế chấp", "cho thuê tài chính"] },
    { clipId: "ch2_06", ch: 2, kw: ["thị trường ngoại hối", "fx", "giao ngay", "spot", "forward", "future", "kỳ hạn", "tương lai"] },
    { clipId: "ch2_07", ch: 2, kw: ["swap", "option", "quyền chọn", "hoán đổi"] },
    { clipId: "ch2_08", ch: 2, kw: ["tỷ giá", "nội tệ tăng giá", "xuất khẩu", "nhập khẩu", "thuế quan", "năng suất"] },
    { clipId: "ch3_00", ch: 3, kw: ["nhtm", "ngân hàng thương mại", "loại hình ngân hàng", "cổ phần", "tnhh"] },
    { clipId: "ch3_01", ch: 3, kw: ["ngân hàng đa năng", "ngân hàng đầu tư", "ngân hàng chuyên doanh", "toàn cầu", "ipo", "m&a"] },
    { clipId: "ch3_02", ch: 3, kw: ["trung gian tín dụng", "trung gian thanh toán", "tạo tiền", "chức năng của ngân hàng", "vai trò"] },
    { clipId: "ch3_03", ch: 3, kw: ["huy động vốn", "ủy nhiệm chi", "nhờ thu", "l/c", "cho vay", "tài trợ dự án", "thanh toán"] },
    { clipId: "ch3_04", ch: 3, kw: ["bao thanh toán", "factoring", "bảo lãnh ngân hàng", "chiết khấu hối phiếu", "khoản phải thu"] },
    { clipId: "ch3_05", ch: 3, kw: ["e-banking", "digital banking", "ngân hàng điện tử", "dịch vụ số"] },
    { clipId: "ch3_06", ch: 3, kw: ["digital bank", "ngân hàng số", "rủi ro tín dụng", "rủi ro thanh khoản", "rủi ro thị trường", "rủi ro lãi suất", "rủi ro tài chính"] },
    { clipId: "ch3_07", ch: 3, kw: ["rủi ro hoạt động", "rủi ro danh tiếng", "rủi ro tuân thủ", "rủi ro chiến lược", "rủi ro phi tài chính"] },
    { clipId: "ch4_00", ch: 4, kw: ["độc lập", "người cho vay cuối cùng", "chức năng nhtw", "cấu trúc nhtw", "ngân hàng trung ương"] },
    { clipId: "ch4_01", ch: 4, kw: ["bảng cân đối nhtw", "tiền cơ sở", "mb", "cơ sở tiền tệ", "tài sản có", "tài sản nợ"] },
    { clipId: "ch4_02", ch: 4, kw: ["omo", "thị trường mở", "chữ t", "vay nhtw", "trả nợ nhtw", "rút tiền mặt"] },
    { clipId: "ch4_03", ch: 4, kw: ["giản đơn", "1/rr", "chuỗi tạo tiền", "dự trữ bắt buộc"] },
    { clipId: "ch4_04", ch: 4, kw: ["số nhân tiền", "m1 =", "m2 =", "dự trữ dư thừa", "tỷ lệ tiền mặt"] },
    { clipId: "ch4_05", ch: 4, kw: ["fisher", "mv=py", "keynes", "ưa thích thanh khoản", "động cơ đầu cơ", "3 động cơ"] },
    { clipId: "ch4_06", ch: 4, kw: ["friedman", "thu nhập thường xuyên", "cân bằng cung", "cầu tiền"] },
    { clipId: "ch4_07", ch: 4, kw: ["chính sách tiền tệ", "tái chiết khấu", "mục tiêu cuối cùng", "thắt chặt", "mở rộng", "công cụ"] },
    { clipId: "ch4_08", ch: 4, kw: ["truyền dẫn", "tobin", "kênh lãi suất", "kênh tỷ giá", "kênh tín dụng"] },
    { clipId: "ch5_00", ch: 5, kw: ["fintech", "3 làn sóng", "bis", "imf", "fsb", "forbes", "động lực"] },
    { clipId: "ch5_01", ch: 5, kw: ["tầm quan trọng", "thách thức", "kinh tế số", "tài chính truyền thống"] },
    { clipId: "ch5_02", ch: 5, kw: ["p2p", "94/2025", "tài chính cá nhân", "thanh toán số", "sandbox"] },
    { clipId: "ch5_03", ch: 5, kw: ["crowdfunding", "insurtech", "regtech", "bảo hiểm số", "tuân thủ"] },
    { clipId: "ch5_04", ch: 5, kw: ["lee & shin", "hệ sinh thái", "hợp tác", "cạnh tranh", "rủi ro fintech", "world bank"] },
    { clipId: "ch6_00", ch: 6, kw: ["big data", "dữ liệu lớn", "mapreduce", "7v", "volume", "variety", "velocity", "veracity"] },
    { clipId: "ch6_01", ch: 6, kw: ["có cấu trúc", "bán cấu trúc", "không cấu trúc", "xml", "json", "ứng dụng big data"] },
    { clipId: "ch6_02", ch: 6, kw: ["trí tuệ nhân tạo", "ai", "học máy", "machine learning", "mitchell", "nasa", "mckinsey"] },
    { clipId: "ch6_03", ch: 6, kw: ["blockchain", "chuỗi khối", "yaga", "smart contract", "hợp đồng thông minh", "hàm băm"] },
    { clipId: "ch6_04", ch: 6, kw: ["api", "open banking", "ngân hàng mở", "giao diện lập trình", "abstraction", "interoperability"] }
  ];

  function autoMatchClip(text) {
    const low = text.toLowerCase();
    let best = { clipId: "ch1_00", ch: 1, score: 0 };
    CLIP_KEYWORD_RULES.forEach((rule) => {
      let score = 0;
      rule.kw.forEach((k) => { if (low.includes(k)) score += k.length > 5 ? 3 : 2; });
      if (score > best.score) best = { clipId: rule.clipId, ch: rule.ch, score };
    });
    return best;
  }

  let parsedImportDraft = [];

  function parseRawMcqText(raw) {
    const cleaned = raw.replace(/\r/g, "").trim();
    if (!cleaned) return [];
    const blocks = cleaned.split(/(?=(?:^|\n)\s*(?:Câu\s*\d+|Question\s*\d+|\d+[\.\)])\s*[:\.\-]?)/i)
      .map((b) => b.trim())
      .filter((b) => b.length > 10);

    const results = [];
    blocks.forEach((block, idx) => {
      const lines = block.split("\n").map((l) => l.trim()).filter(Boolean);
      const optMatches = [];
      let qLines = [];
      let answerIdx = -1;
      let expLine = "";

      lines.forEach((line) => {
        const ansM = line.match(/^(?:Đáp án|Answer|ĐA|Chọn)\s*[:\-]?\s*([A-D])/i);
        if (ansM) {
          answerIdx = LETTERS.indexOf(ansM[1].toUpperCase());
          return;
        }
        const expM = line.match(/^(?:Giải thích|Note)\s*[:\-]\s*(.+)/i);
        if (expM) { expLine = expM[1].trim(); return; }

        const optM = line.match(/^(\*)?\s*([A-D])[\.\)\:]\s*(.+)$/i);
        if (optM) {
          if (optM[1] === "*") answerIdx = optMatches.length;
          optMatches.push(optM[3].trim());
          return;
        }
        if (!optMatches.length) {
          qLines.push(line.replace(/^(?:Câu\s*\d+|Question\s*\d+|\d+[\.\)])\s*[:\.\-]?\s*/i, ""));
        }
      });

      if (qLines.length && optMatches.length === 4) {
        const qStr = qLines.join(" ");
        const match = autoMatchClip(`${qStr} ${optMatches.join(" ")}`);
        results.push({
          id: `custom_${Date.now()}_${idx}`,
          chapter: match.ch,
          clipId: match.clipId,
          section: "Câu hỏi người dùng nhập (Studocu/Word)",
          difficulty: "Trung bình",
          source: "Tự nhập",
          isCustom: true,
          question: qStr,
          options: optMatches,
          answer: answerIdx >= 0 ? answerIdx : 0,
          explanation: expLine || "Câu hỏi được nhập từ tài liệu ôn tập của bạn — xem clip bài giảng gắn kèm bên phải để đối chiếu kiến thức chi tiết."
        });
      }
    });
    return results;
  }

  function renderImportPreview() {
    const wrap = document.getElementById("import-preview-wrap");
    if (!parsedImportDraft.length) {
      wrap.style.display = "none";
      return;
    }
    wrap.style.display = "block";
    document.getElementById("import-preview-title").textContent =
      `✅ Đã tách thành công ${parsedImportDraft.length} câu hỏi & tự ghép clip bài giảng:`;

    const clipOptsHtml = CLIPS.map((c) => `<option value="${c.id}">[Ch.${c.chapter}] ${escapeHtml(c.title)}</option>`).join("");
    document.getElementById("import-preview-list").innerHTML = parsedImportDraft.map((item, i) => `
      <div class="review-q-item">
        <div class="review-q-title">Câu ${i + 1}: ${escapeHtml(item.question)}</div>
        <div style="font-size:13px; color:var(--text-muted); margin-bottom:6px;">
          ${item.options.map((o, oi) => `<span style="margin-right:12px; ${oi === item.answer ? "color:var(--green); font-weight:800;" : ""}">${LETTERS[oi]}. ${escapeHtml(o)}</span>`).join("")}
        </div>
        <div style="display:flex; gap:10px; align-items:center; flex-wrap:wrap; font-size:12.5px;">
          <label>Đáp án đúng:
            <select data-imp-ans="${i}">
              ${LETTERS.map((L, li) => `<option value="${li}" ${li === item.answer ? "selected" : ""}>${L}</option>`).join("")}
            </select>
          </label>
          <label>Clip video gắn kèm:
            <select data-imp-clip="${i}" style="max-width:340px;">${clipOptsHtml}</select>
          </label>
        </div>
      </div>
    `).join("");

    parsedImportDraft.forEach((item, i) => {
      const sel = document.querySelector(`[data-imp-clip="${i}"]`);
      if (sel) sel.value = item.clipId;
    });
  }

  function updateCustomCount() {
    const el = document.getElementById("custom-q-count");
    if (el) el.textContent = String(state.customQuestions.length);
  }

  // ============================================================================
  // EVENT WIRING
  // ============================================================================
  function bindEvents() {
    // Nav tabs & brand
    document.getElementById("brand-home").addEventListener("click", (e) => { e.preventDefault(); switchView("home"); });
    document.getElementById("nav-tabs").addEventListener("click", (e) => {
      const btn = e.target.closest(".nav-tab");
      if (btn) switchView(btn.dataset.view);
    });

    // Hero buttons
    document.getElementById("hero-start-practice").addEventListener("click", () => openPracticeWithFilter({}));
    document.getElementById("hero-open-calc").addEventListener("click", () => {
      currentCalcTab = "handbook";
      switchView("formulas");
    });
    document.getElementById("hero-start-exam").addEventListener("click", () => switchView("exam"));
    document.getElementById("hero-open-videos").addEventListener("click", () => switchView("videos"));
    document.getElementById("home-go-wrong").addEventListener("click", () => switchView("wrong"));

    document.getElementById("btn-reset-progress").addEventListener("click", () => {
      if (!confirm("Bạn có chắc muốn xóa toàn bộ lịch sử đúng/sai để luyện lại từ đầu?")) return;
      state.records = {};
      state.resetAt = Date.now();
      saveState();
      renderHome();
      showToast("↺ Đã đặt lại toàn bộ tiến độ làm bài.");
    });

    // Home chapter card actions
    document.getElementById("home-chapters-grid").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-act]");
      if (!btn) return;
      const ch = Number(btn.dataset.ch);
      const act = btn.dataset.act;
      if (act === "practice-ch") openPracticeWithFilter({ chapter: ch });
      else if (act === "summary-ch") openChapterSummaryModal(ch);
      else if (act === "videos-ch") {
        document.getElementById("vlib-chapter").value = String(ch);
        switchView("videos");
      } else if (act === "formula-ch") {
        document.getElementById("hb-chapter").value = String(ch);
        currentCalcTab = "handbook";
        switchView("formulas");
      }
    });

    // Practice filters
    document.getElementById("filter-chapter").addEventListener("change", (e) => {
      practice.chapter = e.target.value;
      populateClipDropdown();
      applyPracticeFilters(true);
    });
    document.getElementById("filter-clip").addEventListener("change", (e) => {
      practice.clipId = e.target.value;
      applyPracticeFilters(true);
    });
    document.getElementById("filter-diff").addEventListener("change", (e) => {
      practice.diff = e.target.value;
      applyPracticeFilters(true);
    });
    document.getElementById("filter-status").addEventListener("change", (e) => {
      practice.status = e.target.value;
      applyPracticeFilters(true);
    });
    document.getElementById("filter-search").addEventListener("input", (e) => {
      practice.search = e.target.value;
      applyPracticeFilters(true);
    });
    document.getElementById("btn-shuffle").addEventListener("click", () => {
      practice.list = shuffleArr(practice.list);
      practice.index = 0;
      renderPracticeQuestion();
      showToast("🔀 Đã trộn ngẫu nhiên thứ tự câu hỏi!");
    });
    document.getElementById("btn-reset-filter").addEventListener("click", () => {
      practice.list.forEach((q) => { delete state.records[q.id]; });
      saveState();
      practice.index = 0;
      renderPracticeQuestion();
      showToast("↺ Đã xóa kết quả của nhóm câu đang lọc.");
    });
    document.getElementById("btn-clear-all-filters").addEventListener("click", () => openPracticeWithFilter({}));

    // Practice interactions
    document.getElementById("q-options").addEventListener("click", (e) => {
      const btn = e.target.closest(".opt-btn");
      if (!btn || btn.disabled) return;
      handleAnswerPractice(Number(btn.dataset.opt));
    });
    document.getElementById("btn-unsure").addEventListener("click", handleMarkUnsure);
    document.getElementById("btn-open-side-video").addEventListener("click", () => {
      const q = practice.list[practice.index];
      if (!q) return;
      loadSideVideoForQuestion(q, "unsure", true);
    });
    document.getElementById("btn-retry-q").addEventListener("click", () => {
      const q = practice.list[practice.index];
      if (!q) return;
      delete state.records[q.id];
      saveState();
      renderPracticeQuestion();
    });
    document.getElementById("btn-bookmark").addEventListener("click", () => {
      const q = practice.list[practice.index];
      if (!q) return;
      if (state.bookmarks[q.id]) delete state.bookmarks[q.id];
      else state.bookmarks[q.id] = true;
      saveState();
      renderPracticeQuestion();
    });
    document.getElementById("btn-prev-q").addEventListener("click", () => {
      if (practice.index > 0) { practice.index--; renderPracticeQuestion(); }
    });
    document.getElementById("btn-next-q").addEventListener("click", () => {
      practice.index = practice.index < practice.list.length - 1 ? practice.index + 1 : 0;
      renderPracticeQuestion();
    });
    document.getElementById("q-palette").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-pal-idx]");
      if (!btn) return;
      practice.index = Number(btn.dataset.palIdx);
      renderPracticeQuestion();
    });

    // Side Video Controls — entire cover overlay + explicit Play/Pause button
    const sideVideoEl = document.getElementById("side-video");
    sideVideoEl.addEventListener("play", updateSidePlayButton);
    sideVideoEl.addEventListener("pause", updateSidePlayButton);
    sideVideoEl.addEventListener("ended", updateSidePlayButton);
    sideVideoEl.addEventListener("error", () => {
      setSideVideoStatus("⚠ Lỗi tải video — hãy kiểm tra tệp MP4 hoặc bấm nút '↗ Mở riêng'.", true);
    });

    function playCurrentSideClip(fromStart = false) {
      const q = practice.list[practice.index];
      if (!q) return;
      const clip = getClip(q.clipId);
      if (!clip) return;
      document.getElementById("vp-cover").classList.add("hidden");
      safePlayVideo(sideVideoEl, clip, { fromStart, statusTarget: true });
    }

    document.getElementById("vp-cover").addEventListener("click", () => playCurrentSideClip(false));
    document.getElementById("vp-play-btn").addEventListener("click", (e) => {
      e.stopPropagation();
      playCurrentSideClip(false);
    });
    document.getElementById("vp-toggle-play-btn").addEventListener("click", () => {
      if (sideVideoEl.paused) playCurrentSideClip(false);
      else sideVideoEl.pause();
    });
    document.getElementById("vp-replay-btn").addEventListener("click", () => playCurrentSideClip(true));
    document.getElementById("vp-speed-group").addEventListener("click", (e) => {
      const btn = e.target.closest(".speed-btn");
      if (!btn) return;
      const spd = Number(btn.dataset.speed);
      state.playbackSpeed = spd;
      saveState();
      document.getElementById("side-video").playbackRate = spd;
      document.querySelectorAll(".speed-btn").forEach((b) => b.classList.toggle("active", b === btn));
    });
    const chkAuto = document.getElementById("chk-autoplay-wrong");
    chkAuto.checked = state.autoplayOnWrong;
    chkAuto.addEventListener("change", (e) => {
      state.autoplayOnWrong = e.target.checked;
      saveState();
    });
    document.getElementById("vp-related-chips").addEventListener("click", (e) => {
      const chip = e.target.closest("[data-jump-clip-q]");
      if (!chip) return;
      const targetId = chip.dataset.jumpClipQ;
      const inCur = practice.list.findIndex((item) => item.id === targetId);
      if (inCur >= 0) {
        practice.index = inCur;
        renderPracticeQuestion();
      } else {
        const qObj = getAllQuestions().find((item) => item.id === targetId);
        if (qObj) openPracticeWithFilter({ clipId: qObj.clipId, jumpQid: qObj.id });
      }
    });

    // Exam events
    document.querySelectorAll("[data-exam-start]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const [cnt, mins, ch] = btn.dataset.examStart.split(",");
        startExam(Number(cnt), Number(mins), ch);
      });
    });
    document.getElementById("btn-start-chapter-exam").addEventListener("click", () => {
      const ch = document.getElementById("exam-chapter-pick").value;
      startExam(20, 15, ch);
    });
    document.getElementById("ex-q-options").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-ex-opt]");
      if (!btn) return;
      const q = exam.questions[exam.index];
      exam.answers[q.id] = Number(btn.dataset.exOpt);
      renderExamQuestion();
    });
    document.getElementById("ex-btn-flag").addEventListener("click", () => {
      const q = exam.questions[exam.index];
      if (exam.flags[q.id]) delete exam.flags[q.id];
      else exam.flags[q.id] = true;
      renderExamQuestion();
    });
    document.getElementById("ex-btn-prev").addEventListener("click", () => {
      if (exam.index > 0) { exam.index--; renderExamQuestion(); }
    });
    document.getElementById("ex-btn-next").addEventListener("click", () => {
      if (exam.index < exam.questions.length - 1) { exam.index++; renderExamQuestion(); }
      else submitExam();
    });
    document.getElementById("ex-palette").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-ex-pal]");
      if (!btn) return;
      exam.index = Number(btn.dataset.exPal);
      renderExamQuestion();
    });
    document.getElementById("btn-exam-submit").addEventListener("click", () => {
      const unanswered = exam.questions.length - Object.keys(exam.answers).length;
      if (unanswered > 0 && !confirm(`Bạn còn ${unanswered} câu chưa chọn đáp án. Chắc chắn nộp bài ngay?`)) return;
      submitExam();
    });
    document.getElementById("btn-exam-quit").addEventListener("click", () => {
      if (!confirm("Thoát bài thi hiện tại?")) return;
      clearInterval(exam.timerId);
      exam.active = false;
      document.getElementById("exam-active").style.display = "none";
      document.getElementById("exam-setup").style.display = "block";
    });
    document.getElementById("btn-exam-new").addEventListener("click", () => {
      document.getElementById("exam-result").style.display = "none";
      document.getElementById("exam-setup").style.display = "block";
    });
    document.getElementById("btn-exam-go-wrong").addEventListener("click", () => switchView("wrong"));

    // Wrong review actions + global clip-drill delegation
    document.getElementById("btn-practice-all-wrong").addEventListener("click", () => {
      openPracticeWithFilter({ status: "wrong" });
    });
    document.getElementById("btn-clear-wrong-list").addEventListener("click", () => {
      if (!confirm("Xóa toàn bộ trạng thái sai/chưa nhớ?")) return;
      Object.keys(state.records).forEach((qid) => {
        if (state.records[qid].status !== "correct") delete state.records[qid];
      });
      saveState();
      renderWrongView();
      updateGlobalBadges();
    });
    document.getElementById("wrong-groups-container").addEventListener("click", (e) => {
      const mBtn = e.target.closest("[data-mark-mastered]");
      if (mBtn) {
        const qid = mBtn.dataset.markMastered;
        const qObj = getAllQuestions().find((q) => q.id === qid);
        if (qObj) {
          state.records[qid] = { selected: qObj.answer, status: "correct", ts: Date.now() };
          saveState();
          renderWrongView();
          updateGlobalBadges();
          showToast("✅ Đã đánh dấu hoàn thành câu hỏi này!");
        }
      }
    });

    // Global delegation for "data-drill-clip" and click-to-play video library thumbnails
    document.body.addEventListener("click", (e) => {
      const thumb = e.target.closest("[data-play-inline-clip]");
      if (thumb) {
        const clip = getClip(thumb.dataset.playInlineClip);
        if (!clip) return;
        pauseAllVideos(null);
        const v = document.createElement("video");
        v.controls = true;
        v.playsInline = true;
        v.preload = "auto";
        v.poster = `./thumbs/${clip.id}.jpg`;
        thumb.replaceWith(v);
        safePlayVideo(v, clip, { fromStart: true });
        return;
      }
      const btn = e.target.closest("[data-drill-clip]");
      if (!btn) return;
      closeModal();
      openPracticeWithFilter({ clipId: btn.dataset.drillClip });
    });

    // Video library filters
    document.getElementById("vlib-chapter").addEventListener("change", renderVideoLibrary);
    document.getElementById("vlib-search").addEventListener("input", renderVideoLibrary);

    // Calculation & Formula Mastery Studio (4 Sub-tabs)
    document.getElementById("calc-subtabs").addEventListener("click", (e) => {
      const btn = e.target.closest(".calc-subtab");
      if (btn) switchCalcTab(btn.dataset.calcTab);
    });

    // 6A. Handbook events
    document.getElementById("hb-chapter").addEventListener("change", renderFormulaHandbook);
    document.getElementById("hb-search").addEventListener("input", renderFormulaHandbook);
    document.getElementById("hb-hot-only").addEventListener("change", renderFormulaHandbook);
    document.getElementById("hb-toggle-mask").addEventListener("click", (e) => {
      hbMasked = !hbMasked;
      e.target.textContent = hbMasked ? "👁 Hiện lại tất cả công thức" : "🙈 Ẩn công thức để tự nhớ";
      renderFormulaHandbook();
    });
    document.getElementById("hb-grid").addEventListener("click", (e) => {
      const unm = e.target.closest("[data-unmask-one]");
      if (unm && unm.classList.contains("masked")) {
        unm.classList.remove("masked");
        return;
      }
      const drillBtn = e.target.closest("[data-hb-drill]");
      if (drillBtn) {
        loadFormulaProblem(Number(drillBtn.dataset.hbDrill));
        switchCalcTab("drill");
        return;
      }
      const mcqBtn = e.target.closest("[data-hb-mcq]");
      if (mcqBtn) {
        calcMcq.chapter = "all";
        calcMcq.formulaId = mcqBtn.dataset.hbMcq;
        document.getElementById("cm-chapter").value = "all";
        populateCalcMcqFormulas();
        applyCalcMcqFilter(true);
        switchCalcTab("calc-mcq");
        return;
      }
      const clipBtn = e.target.closest("[data-hb-clip]");
      if (clipBtn) {
        openQuickClipModal(clipBtn.dataset.hbClip, `🎬 ${clipBtn.dataset.hbTitle}`);
      }
    });

    // 6B. Formula Drill events
    document.getElementById("formula-list").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-fm-idx]");
      if (btn) loadFormulaProblem(Number(btn.dataset.fmIdx));
    });
    document.getElementById("fm-mask-toggle").addEventListener("click", (e) => {
      fmMasked = !fmMasked;
      e.target.textContent = fmMasked ? "👁 Hiện công thức" : "🙈 Ẩn công thức để tự nhẩm";
      document.getElementById("fm-formula").classList.toggle("masked", fmMasked);
    });
    document.getElementById("fm-regen-btn").addEventListener("click", () => loadFormulaProblem(currentFormulaIdx));
    document.getElementById("fm-input").addEventListener("keydown", (e) => {
      if (e.key === "Enter") document.getElementById("fm-check-btn").click();
    });
    document.getElementById("fm-check-btn").addEventListener("click", () => {
      const val = parseFloat(document.getElementById("fm-input").value);
      const fb = document.getElementById("fm-feedback");
      const title = document.getElementById("fm-feedback-title");
      const stepsEl = document.getElementById("fm-feedback-steps");
      fb.classList.remove("is-correct", "is-wrong", "is-hint");
      if (Number.isNaN(val)) {
        fb.classList.add("show", "is-hint");
        title.textContent = "⚠ Bạn hãy nhập con số kết quả trước khi kiểm tra nhé!";
        stepsEl.innerHTML = "";
        return;
      }
      const ok = Math.abs(val - currentFormulaProblem.answer) <= currentFormulaProblem.tolerance;
      fb.classList.add("show", ok ? "is-correct" : "is-wrong");
      title.textContent = ok
        ? `✅ Chính xác tuyệt đối! Đáp số là ${currentFormulaProblem.answer}.`
        : `❌ Chưa khớp rồi! Đáp số đúng là ${currentFormulaProblem.answer}. Xem từng bước bấm máy bên dưới:`;
      const calcHtml = currentFormulaProblem.calcLine
        ? `<div class="calc-keyline">🖩 Bấm máy: ${escapeHtml(currentFormulaProblem.calcLine)}</div>` : "";
      stepsEl.innerHTML = currentFormulaProblem.steps.map((s) => `<div style="margin-top:4px;">• ${escapeHtml(s)}</div>`).join("") + calcHtml;
      if (ok) {
        const f = FORMULAS[currentFormulaIdx];
        if (f) {
          state.solvedFormulas[f.id] = true;
          saveState();
          renderFormulaList();
          updateCalcMasteryPill();
        }
      }
    });
    document.getElementById("fm-show-sol-btn").addEventListener("click", () => {
      const fb = document.getElementById("fm-feedback");
      fb.classList.remove("is-correct", "is-wrong");
      fb.classList.add("show", "is-hint");
      document.getElementById("fm-feedback-title").textContent = `💡 Lời giải chi tiết (Đáp số: ${currentFormulaProblem.answer}):`;
      const calcHtml = currentFormulaProblem.calcLine
        ? `<div class="calc-keyline">🖩 Bấm máy: ${escapeHtml(currentFormulaProblem.calcLine)}</div>` : "";
      document.getElementById("fm-feedback-steps").innerHTML =
        currentFormulaProblem.steps.map((s) => `<div style="margin-top:4px;">• ${escapeHtml(s)}</div>`).join("") + calcHtml;
    });
    document.getElementById("fm-go-calc-mcq").addEventListener("click", (e) => {
      const fid = e.target.dataset.hbMcq;
      if (!fid) return;
      calcMcq.chapter = "all";
      calcMcq.formulaId = fid;
      document.getElementById("cm-chapter").value = "all";
      populateCalcMcqFormulas();
      applyCalcMcqFilter(true);
      switchCalcTab("calc-mcq");
    });

    // 6C. Calculation-Only MCQ events
    document.getElementById("cm-chapter").addEventListener("change", (e) => {
      calcMcq.chapter = e.target.value;
      populateCalcMcqFormulas();
      applyCalcMcqFilter(true);
    });
    document.getElementById("cm-formula").addEventListener("change", (e) => {
      calcMcq.formulaId = e.target.value;
      applyCalcMcqFilter(true);
    });
    document.getElementById("cm-shuffle").addEventListener("click", () => {
      calcMcq.list = shuffleArr(calcMcq.list);
      calcMcq.index = 0;
      renderCalcMcq();
      showToast("🔀 Đã trộn thứ tự câu trắc nghiệm tính toán!");
    });
    document.getElementById("cm-reset").addEventListener("click", () => {
      calcMcq.list.forEach((q) => { delete state.records[q.id]; });
      saveState();
      calcMcq.index = 0;
      renderCalcMcq();
    });
    document.getElementById("cm-options").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-cm-opt]");
      if (!btn || btn.disabled) return;
      const q = calcMcq.list[calcMcq.index];
      const idx = Number(btn.dataset.cmOpt);
      const ok = idx === q.answer;
      state.records[q.id] = { selected: idx, status: ok ? "correct" : "wrong", ts: Date.now() };
      saveState();
      renderCalcMcq();
      if (!ok) {
        const clip = getClip(q.clipId);
        if (clip && state.autoplayOnWrong) safePlayVideo(document.getElementById("cm-video"), clip, { fromStart: true });
        showToast("🚨 Bấm sai rồi — Xem công thức & clip bài giảng bên phải nhé!");
      }
    });
    document.getElementById("cm-btn-hint").addEventListener("click", () => {
      const box = document.getElementById("cm-hint-box");
      box.classList.add("show", "is-hint");
    });
    document.getElementById("cm-btn-unsure").addEventListener("click", () => {
      const q = calcMcq.list[calcMcq.index];
      if (!q) return;
      if (!state.records[q.id] || state.records[q.id].status === "unsure") {
        state.records[q.id] = { selected: null, status: "unsure", ts: Date.now() };
        saveState();
      }
      renderCalcMcq();
      const clip = getClip(q.clipId);
      if (clip) safePlayVideo(document.getElementById("cm-video"), clip, { fromStart: true });
    });
    document.getElementById("cm-btn-retry").addEventListener("click", () => {
      const q = calcMcq.list[calcMcq.index];
      if (!q) return;
      delete state.records[q.id];
      saveState();
      renderCalcMcq();
    });
    document.getElementById("cm-prev").addEventListener("click", () => {
      if (calcMcq.index > 0) { calcMcq.index--; renderCalcMcq(); }
    });
    document.getElementById("cm-next").addEventListener("click", () => {
      calcMcq.index = calcMcq.index < calcMcq.list.length - 1 ? calcMcq.index + 1 : 0;
      renderCalcMcq();
    });
    document.getElementById("cm-palette").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-cm-pal]");
      if (btn) { calcMcq.index = Number(btn.dataset.cmPal); renderCalcMcq(); }
    });
    document.getElementById("cm-vp-play").addEventListener("click", () => {
      const q = calcMcq.list[calcMcq.index];
      const clip = q ? getClip(q.clipId) : null;
      if (clip) safePlayVideo(document.getElementById("cm-video"), clip, { fromStart: false });
    });
    document.getElementById("cm-vp-drill-form").addEventListener("click", (e) => {
      const fid = e.target.dataset.cmFormId;
      const idx = FORMULAS.findIndex((f) => f.id === fid);
      loadFormulaProblem(idx >= 0 ? idx : 0);
      switchCalcTab("drill");
    });

    // 6D. Formula Recognition Drill events
    document.getElementById("fq-options").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-fq-opt]");
      if (!btn || btn.disabled) return;
      const item = fqState.list[fqState.index];
      const idx = Number(btn.dataset.fqOpt);
      fqState.answered[item.id] = { selected: idx, ok: idx === item.answer };
      renderFormulaQuiz();
    });
    document.getElementById("fq-prev").addEventListener("click", () => {
      if (fqState.index > 0) { fqState.index--; renderFormulaQuiz(); }
    });
    document.getElementById("fq-next").addEventListener("click", () => {
      fqState.index = fqState.index < fqState.list.length - 1 ? fqState.index + 1 : 0;
      renderFormulaQuiz();
    });
    document.getElementById("fq-shuffle").addEventListener("click", () => {
      fqState.list = shuffleArr(FORMULA_QUIZ);
      fqState.index = 0;
      fqState.answered = {};
      renderFormulaQuiz();
    });
    document.getElementById("fq-watch-clip").addEventListener("click", () => {
      const item = fqState.list[fqState.index];
      if (item) openQuickClipModal(item.clipId, `🎬 Clip giảng công thức Chương ${item.chapter}`);
    });

    // Flashcards
    document.getElementById("fc-chapter").addEventListener("change", (e) => {
      const v = e.target.value;
      fcList = v === "all" ? [...FLASHCARDS] : FLASHCARDS.filter((f) => f.ch === Number(v));
      fcIndex = 0;
      fcFlipped = false;
      renderFlashcard();
    });
    document.getElementById("fc-shuffle").addEventListener("click", () => {
      fcList = shuffleArr(fcList);
      fcIndex = 0;
      fcFlipped = false;
      renderFlashcard();
    });
    document.getElementById("fc-card").addEventListener("click", () => { fcFlipped = !fcFlipped; renderFlashcard(); });
    document.getElementById("fc-flip-btn").addEventListener("click", () => { fcFlipped = !fcFlipped; renderFlashcard(); });
    document.getElementById("fc-prev").addEventListener("click", () => {
      fcIndex = (fcIndex - 1 + fcList.length) % fcList.length;
      fcFlipped = false;
      renderFlashcard();
    });
    document.getElementById("fc-next").addEventListener("click", () => {
      fcIndex = (fcIndex + 1) % fcList.length;
      fcFlipped = false;
      renderFlashcard();
    });
    document.getElementById("fc-watch-clip").addEventListener("click", () => {
      const item = fcList[fcIndex];
      if (item) openQuickClipModal(item.clipId, `🎬 Clip giải thích thẻ ghi nhớ Chương ${item.ch}`);
    });

    // Modal
    document.getElementById("modal-close").addEventListener("click", closeModal);
    document.getElementById("modal-backdrop").addEventListener("click", (e) => {
      if (e.target.id === "modal-backdrop") closeModal();
    });
    document.getElementById("modal-video-hide").addEventListener("click", () => {
      pauseAllVideos(null);
      document.getElementById("modal-video-stage").classList.remove("open");
    });
    document.getElementById("modal-body").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-modal-play]");
      if (!btn) return;
      const clip = getClip(btn.dataset.modalPlay);
      if (!clip) return;
      const vStage = document.getElementById("modal-video-stage");
      const v = document.getElementById("modal-video");
      vStage.classList.add("open");
      document.getElementById("modal-video-caption").textContent = `${clip.title} (${clip.timeRange})`;
      safePlayVideo(v, clip, { fromStart: true });
    });

    // Import tab
    document.getElementById("btn-fill-sample-import").addEventListener("click", () => {
      document.getElementById("import-raw").value =
`Câu 1: Khi người dân rút 10 triệu đồng từ tài khoản thanh toán tại cây ATM ra tiền mặt, khối cung tiền M1 sẽ thay đổi như thế nào?
A. Tăng 10 triệu đồng
B. Giảm 10 triệu đồng
C. Không thay đổi
D. Tăng gấp đôi
Đáp án: C

Câu 2: Trong hệ sinh thái Fintech theo Lee & Shin (2018), thành phần nào giữ vai trò trung tâm thúc đẩy đổi mới?
A. Cơ quan thuế
*B. Các công ty khởi nghiệp Fintech (Fintech Startups)
C. Tòa án kinh tế
D. Doanh nghiệp xuất nhập khẩu nông sản`;
    });
    document.getElementById("btn-parse-import").addEventListener("click", () => {
      parsedImportDraft = parseRawMcqText(document.getElementById("import-raw").value);
      if (!parsedImportDraft.length) {
        showToast("⚠ Không nhận diện được câu hỏi nào — hãy kiểm tra định dạng A. B. C. D.");
        return;
      }
      renderImportPreview();
    });
    document.getElementById("import-preview-list").addEventListener("change", (e) => {
      if (e.target.dataset.impAns !== undefined) {
        parsedImportDraft[Number(e.target.dataset.impAns)].answer = Number(e.target.value);
      }
      if (e.target.dataset.impClip !== undefined) {
        const idx = Number(e.target.dataset.impClip);
        const clip = getClip(e.target.value);
        parsedImportDraft[idx].clipId = e.target.value;
        if (clip) parsedImportDraft[idx].chapter = clip.chapter;
      }
    });
    document.getElementById("btn-save-import").addEventListener("click", () => {
      if (!parsedImportDraft.length) return;
      state.customQuestions.push(...parsedImportDraft);
      saveState();
      const added = parsedImportDraft.length;
      parsedImportDraft = [];
      document.getElementById("import-raw").value = "";
      renderImportPreview();
      updateCustomCount();
      showToast(`💾 Đã lưu ${added} câu hỏi và tự ghép clip bài giảng!`);
      openPracticeWithFilter({ chapter: "custom" });
    });
    document.getElementById("btn-clear-custom-q").addEventListener("click", () => {
      if (!state.customQuestions.length) return;
      if (!confirm("Xóa toàn bộ câu hỏi bạn đã tự nhập?")) return;
      state.customQuestions = [];
      saveState();
      updateCustomCount();
      showToast("🗑 Đã xóa toàn bộ câu hỏi tự nhập.");
    });

    // Keyboard shortcuts
    document.addEventListener("keydown", (e) => {
      if (["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement.tagName)) return;
      if (currentView === "practice" && practice.list.length) {
        if (["1", "2", "3", "4"].includes(e.key)) {
          const btn = document.querySelector(`#q-options .opt-btn[data-opt="${Number(e.key) - 1}"]`);
          if (btn && !btn.disabled) btn.click();
        } else if (e.key === "ArrowRight") {
          document.getElementById("btn-next-q").click();
        } else if (e.key === "ArrowLeft") {
          document.getElementById("btn-prev-q").click();
        } else if (e.key.toLowerCase() === "h") {
          handleMarkUnsure();
        } else if (e.key.toLowerCase() === "v") {
          const v = document.getElementById("side-video");
          document.getElementById("vp-cover").classList.add("hidden");
          if (v.paused) v.play().catch(() => {});
          else v.pause();
        }
      } else if (currentView === "flashcards") {
        if (e.code === "Space") { e.preventDefault(); fcFlipped = !fcFlipped; renderFlashcard(); }
        else if (e.key === "ArrowRight") document.getElementById("fc-next").click();
        else if (e.key === "ArrowLeft") document.getElementById("fc-prev").click();
      }
    });
  }

  // ---- Live Cross-Device Cloud Sync Refresh ----
  window.addEventListener("onthi-state-synced", () => {
    Object.assign(state, loadState());
    const chkAuto = document.getElementById("chk-autoplay-wrong");
    if (chkAuto) chkAuto.checked = !!state.autoplayOnWrong;
    document.querySelectorAll(".speed-btn").forEach((b) => {
      b.classList.toggle("active", Number(b.dataset.speed) === (state.playbackSpeed || 1));
    });
    updateGlobalBadges();
    updateCustomCount();
    updateCalcMasteryPill();
    renderHome();
    if (currentView === "practice") applyPracticeFilters(false);
    else if (currentView === "wrong") renderWrongView();
    else if (currentView === "videos") renderVideoLibrary();
    else if (currentView === "formulas") renderFormulaTrainer();
    else if (currentView === "flashcards") renderFlashcard();
  });

  // ---- Boot ----
  bindEvents();
  populateClipDropdown();
  populateVlibChapterDropdown();
  applyPracticeFilters(true);
  renderHome();
  updateCustomCount();
})();
