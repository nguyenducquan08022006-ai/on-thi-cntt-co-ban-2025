(function () {
  "use strict";

  const STORAGE_KEY = "bk_cntt_2025_state_v1";
  const ACTIVE_EXAM_KEY = "bk_cntt_2025_running_exam_v1";
  const LETTERS = ["A", "B", "C", "D"];

  const BANK = window.QUIZ_BANK || { modules: [], questions: [] };
  const PRACTICAL = window.PRACTICAL_DATA || { mockExams: [], excelExercises: [], cheatSheets: [] };

  const QUESTIONS_BY_ID = new Map();
  BANK.questions.forEach((q) => QUESTIONS_BY_ID.set(q.id, q));

  // Persistent User State
  const defaultState = {
    theme: "light",
    playerName: "",
    autoNext: false,
    answers: {},    // { [qid]: chosenOriginalIndex }
    mistakes: {},   // { [qid]: wrongCount }
    starred: {},    // { [qid]: true }
    examHistory: [] // [{ code, total, correct, score10, secondsUsed, date, playerName }]
  };

  let state = loadState();

  // Ephemeral UI State
  let activeTab = "dashboard";
  let practice = {
    module: "all",
    status: "all",
    search: "",
    shuffleQuestions: false,
    shuffleOptions: false,
    alwaysShowExp: false,
    viewMode: "single", // "single" | "list"
    filteredIds: [],
    currentIndex: 0,
    optionOrderMap: {} // { [qid]: [0,1,2,3] }
  };

  let mockExam = {
    running: false,
    code: "BK-2025",
    presetTotal: 30,
    durationSec: 1800,
    remainingSec: 1800,
    endTimestamp: 0,
    timerId: null,
    items: [], // [{ qid, optOrder: [..], pickedOrigIdx: null | number, flagged: false }]
    lastResult: null,
    reviewOnlyWrong: false
  };

  let autoNextTimerId = null;

  function saveRunningExamSession() {
    if (!mockExam.running) return;
    try {
      sessionStorage.setItem(
        ACTIVE_EXAM_KEY,
        JSON.stringify({
          code: mockExam.code,
          presetTotal: mockExam.presetTotal,
          durationSec: mockExam.durationSec,
          endTimestamp: mockExam.endTimestamp,
          items: mockExam.items
        })
      );
    } catch (_) {}
  }

  function clearRunningExamSession() {
    try {
      sessionStorage.removeItem(ACTIVE_EXAM_KEY);
    } catch (_) {}
  }

  function updateMobileFabAndDrawer() {
    const fab = document.getElementById("mobileSheetFab");
    const drawerGrid = document.getElementById("mobileDrawerGrid");
    const drawerTitle = document.getElementById("mobileDrawerTitle");
    if (!fab) return;

    if (activeTab === "practice" && practice.filteredIds.length > 0) {
      const doneInSet = practice.filteredIds.filter((id) => state.answers[id] !== undefined).length;
      fab.textContent = `📋 Phiếu (${doneInSet}/${practice.filteredIds.length})`;
      fab.classList.remove("hidden");
      if (drawerTitle) drawerTitle.textContent = `Phiếu luyện tập (${doneInSet}/${practice.filteredIds.length} câu)`;
      if (drawerGrid) {
        drawerGrid.innerHTML = document.getElementById("practiceQuestionGrid").innerHTML;
      }
    } else if (activeTab === "exam" && mockExam.running) {
      const ans = mockExam.items.filter((it) => it.pickedOrigIdx !== null).length;
      fab.textContent = `📋 Phiếu thi (${ans}/${mockExam.items.length})`;
      fab.classList.remove("hidden");
      if (drawerTitle) drawerTitle.textContent = `Phiếu bài thi (${ans}/${mockExam.items.length} câu đã chọn)`;
      if (drawerGrid) {
        drawerGrid.innerHTML = document.getElementById("examNavigatorGrid").innerHTML;
      }
    } else {
      fab.classList.add("hidden");
      closeMobileDrawer();
    }
  }

  function openMobileDrawer() {
    updateMobileFabAndDrawer();
    const dr = document.getElementById("mobileSheetDrawer");
    if (dr) dr.classList.remove("hidden");
  }

  function closeMobileDrawer() {
    const dr = document.getElementById("mobileSheetDrawer");
    if (dr) dr.classList.add("hidden");
  }

  let activePracticalSubtab = "de-1";

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return structuredCloneFallback(defaultState);
      const parsed = JSON.parse(raw);
      return Object.assign(structuredCloneFallback(defaultState), parsed);
    } catch (_) {
      return structuredCloneFallback(defaultState);
    }
  }

  function structuredCloneFallback(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (_) {}
  }

  // Safe HTML + Lightweight Markdown Formatter
  function escapeHtml(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function formatRich(str) {
    let html = escapeHtml(str);
    // Inline code `...`
    html = html.replace(/`([^`\n]+)`/g, "<code>$1</code>");
    // Bold **...**
    html = html.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
    // Italic *...*
    html = html.replace(/(^|[\s(])\*([^*\n]+)\*(?=[\s).,;:!?]|$)/g, "$1<em>$2</em>");
    return html;
  }

  // Seeded PRNG (Mulberry32 + FNV-1a string hash) for deterministic friend exams
  function hashSeed(str) {
    let h = 2166136261 >>> 0;
    const clean = String(str || "BK-2025").trim().toUpperCase();
    for (let i = 0; i < clean.length; i++) {
      h ^= clean.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }

  function createRng(seedStr) {
    let a = hashSeed(seedStr) || 123456789;
    return function () {
      let t = (a += 0x6d2b79f5);
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function seededShuffle(arr, rng) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(rng() * (i + 1));
      const tmp = copy[i];
      copy[i] = copy[j];
      copy[j] = tmp;
    }
    return copy;
  }

  // Toast helper
  function showToast(msg) {
    const box = document.getElementById("toastContainer");
    if (!box) return;
    const el = document.createElement("div");
    el.className = "toast";
    el.textContent = msg;
    box.appendChild(el);
    setTimeout(() => {
      el.remove();
    }, 2800);
  }

  async function copyToClipboard(text, successMsg) {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
      } else {
        const ta = document.createElement("textarea");
        ta.value = text;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        ta.remove();
      }
      showToast(successMsg || "Đã sao chép vào bộ nhớ tạm!");
    } catch (_) {
      showToast("Không thể tự sao chép, bạn hãy copy thủ công nhé.");
    }
  }

  function getBaseShareUrl() {
    const url = new URL(window.location.href);
    url.search = "";
    url.hash = "";
    return url.toString();
  }

  // Theme Management
  function applyTheme() {
    document.documentElement.setAttribute("data-theme", state.theme === "dark" ? "dark" : "light");
    const icon = document.getElementById("themeIcon");
    if (icon) icon.textContent = state.theme === "dark" ? "☀️" : "🌙";
  }

  // Navigation Tabs
  function switchTab(tabName) {
    if (autoNextTimerId) {
      clearTimeout(autoNextTimerId);
      autoNextTimerId = null;
    }
    activeTab = tabName;
    document.querySelectorAll(".nav-btn, .mob-nav-item").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.tab === tabName);
    });
    document.querySelectorAll(".tab-panel").forEach((panel) => {
      panel.classList.toggle("active", panel.id === `tab-${tabName}`);
    });

    if (tabName === "dashboard") renderDashboard();
    if (tabName === "practice") renderPractice();
    if (tabName === "exam" && !mockExam.running) renderExamHistory();
    if (tabName === "practical") renderPractical();
    if (tabName === "cheatsheet") renderCheatSheets();
    updateMobileFabAndDrawer();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // =========================================================================
  // TAB 1: DASHBOARD
  // =========================================================================
  function renderDashboard() {
    const total = BANK.questions.length;
    let answeredCount = 0;
    let correctCount = 0;

    BANK.questions.forEach((q) => {
      const picked = state.answers[q.id];
      if (picked !== undefined) {
        answeredCount++;
        if (picked === q.answer) correctCount++;
      }
    });

    const mistakeIds = Object.keys(state.mistakes).filter((id) => state.mistakes[id]);
    const starredIds = Object.keys(state.starred).filter((id) => state.starred[id]);
    const accuracy = answeredCount > 0 ? Math.round((correctCount / answeredCount) * 100) : 0;

    const statsBox = document.getElementById("dashboardStatsBox");
    if (statsBox) {
      statsBox.innerHTML = `
        <div class="stat-tile">
          <div class="stat-val">${answeredCount}/${total}</div>
          <div class="stat-lbl">Câu đã luyện</div>
        </div>
        <div class="stat-tile">
          <div class="stat-val">${accuracy}%</div>
          <div class="stat-lbl">Tỷ lệ trả lời đúng</div>
        </div>
        <div class="stat-tile">
          <div class="stat-val">${correctCount}</div>
          <div class="stat-lbl">Câu đã nắm vững</div>
        </div>
        <div class="stat-tile">
          <div class="stat-val">${mistakeIds.length}</div>
          <div class="stat-lbl">Câu sai cần ôn lại</div>
        </div>
      `;
    }

    document.getElementById("mistakeCountBadge").textContent = mistakeIds.length;
    document.getElementById("starredCountBadge").textContent = starredIds.length;
    const mistakeText = document.getElementById("mistakeSummaryText");
    if (mistakeText) {
      mistakeText.textContent =
        mistakeIds.length > 0
          ? `Bạn đang có ${mistakeIds.length} câu từng chọn sai. Hãy ôn lại kèm giải thích để không mất điểm khi đi thi!`
          : "Tuyệt vời! Hiện chưa có câu nào nằm trong danh sách làm sai.";
    }

    const grid = document.getElementById("modulesGrid");
    if (grid) {
      grid.innerHTML = BANK.modules
        .map((mod) => {
          const modQs = BANK.questions.filter((q) => q.module === mod.id);
          let mDone = 0;
          let mRight = 0;
          let mWrong = 0;
          modQs.forEach((q) => {
            const p = state.answers[q.id];
            if (p !== undefined) {
              mDone++;
              if (p === q.answer) mRight++;
              else mWrong++;
            }
          });
          const pct = Math.round((mRight / modQs.length) * 100);
          return `
            <div class="card module-card">
              <div>
                <div class="mod-top">
                  <div>
                    <div class="mod-code">${escapeHtml(mod.code)} • Câu ${mod.range[0]}–${mod.range[1]}</div>
                    <h3 class="mod-title">${escapeHtml(mod.title)}</h3>
                  </div>
                  <div class="mod-icon">${mod.icon}</div>
                </div>
                <div class="progress-track">
                  <div class="progress-fill" style="width:${pct}%"></div>
                </div>
                <div class="mod-stats-line">
                  <span>Đúng: <strong>${mRight}/${modQs.length}</strong> (${pct}%)</span>
                  <span>Đã làm: ${mDone} • Sai: ${mWrong}</span>
                </div>
              </div>
              <div class="mod-actions">
                <button class="btn btn-primary btn-sm" data-open-mod="${mod.id}">Ôn Modul ${mod.id}</button>
                ${
                  mWrong > 0
                    ? `<button class="btn btn-danger-soft btn-sm" data-open-mod-wrong="${mod.id}">Sửa ${mWrong} câu sai</button>`
                    : `<button class="btn btn-outline btn-sm" data-open-mod-unanswered="${mod.id}">Làm câu mới</button>`
                }
              </div>
            </div>
          `;
        })
        .join("");
    }
  }

  // =========================================================================
  // TAB 2: PRACTICE 300 QUESTIONS
  // =========================================================================
  function getOptionOrderForPractice(qid) {
    if (!practice.shuffleOptions) return [0, 1, 2, 3];
    if (!practice.optionOrderMap[qid]) {
      const rng = createRng("OPT-" + qid + "-" + Date.now() + "-" + Math.random());
      practice.optionOrderMap[qid] = seededShuffle([0, 1, 2, 3], rng);
    }
    return practice.optionOrderMap[qid];
  }

  function recomputePracticeList(preserveCurrentQid) {
    const prevQid = preserveCurrentQid ? practice.filteredIds[practice.currentIndex] : null;
    const kw = practice.search.trim().toLowerCase();

    let list = BANK.questions.filter((q) => {
      if (practice.module !== "all" && q.module !== Number(practice.module)) return false;

      const picked = state.answers[q.id];
      if (practice.status === "unanswered" && picked !== undefined) return false;
      if (practice.status === "wrong" && !(state.mistakes[q.id] || (picked !== undefined && picked !== q.answer))) return false;
      if (practice.status === "starred" && !state.starred[q.id]) return false;
      if (practice.status === "trap" && !q.note) return false;
      if (practice.status === "image" && !q.img) return false;

      if (kw) {
        if (String(q.id) === kw || `câu ${q.id}` === kw) return true;
        const hay = (
          q.id +
          " " +
          q.q +
          " " +
          q.options.join(" ") +
          " " +
          q.exp +
          " " +
          (q.note || "")
        ).toLowerCase();
        return hay.includes(kw);
      }
      return true;
    });

    let ids = list.map((q) => q.id);
    if (practice.shuffleQuestions) {
      const rng = createRng("SHUF-" + Date.now());
      ids = seededShuffle(ids, rng);
    }

    practice.filteredIds = ids;
    if (prevQid && ids.includes(prevQid)) {
      practice.currentIndex = ids.indexOf(prevQid);
    } else {
      practice.currentIndex = 0;
    }
  }

  function buildQuestionCardHtml(q, opts) {
    // opts: { mode: 'practice'|'exam'|'review', optOrder, pickedOrigIdx, indexLabel, totalLabel, flagged }
    const modMeta = BANK.modules[q.module - 1];
    const isStarred = !!state.starred[q.id];
    const isMistake = !!state.mistakes[q.id];
    const hasAnswered = opts.pickedOrigIdx !== undefined && opts.pickedOrigIdx !== null;
    const isPracticeLike = opts.mode === "practice" || opts.mode === "review";
    const showAnswerFeedback = isPracticeLike && (hasAnswered || (opts.mode === "practice" && practice.alwaysShowExp) || opts.mode === "review");

    const optionsHtml = opts.optOrder
      .map((origIdx, displayIdx) => {
        const letter = LETTERS[displayIdx];
        const text = q.options[origIdx];
        let cls = "option-btn";
        let tagHtml = "";

        if (opts.mode === "exam") {
          if (opts.pickedOrigIdx === origIdx) cls += " selected-exam";
        } else if (showAnswerFeedback) {
          if (origIdx === q.answer) {
            cls += " is-correct";
            tagHtml = `<span class="opt-tag badge-green">✓ Đáp án đúng</span>`;
          } else if (hasAnswered && opts.pickedOrigIdx === origIdx && origIdx !== q.answer) {
            cls += " is-wrong";
            tagHtml = `<span class="opt-tag badge-red">✕ Bạn chọn</span>`;
          }
        }

        return `
          <button type="button" class="${cls}" data-qid="${q.id}" data-orig-idx="${origIdx}" data-mode="${opts.mode}">
            <span class="opt-letter">${letter}</span>
            <span class="opt-content">${escapeHtml(text)}</span>
            ${tagHtml}
          </button>
        `;
      })
      .join("");

    let explanationHtml = "";
    if (showAnswerFeedback) {
      const isUserWrong = hasAnswered && opts.pickedOrigIdx !== q.answer;
      const boxTone = !hasAnswered ? "" : isUserWrong ? "exp-wrong" : "exp-correct";
      const headerLabel = !hasAnswered
        ? "💡 Giải thích kiến thức:"
        : isUserWrong
        ? "❌ Chưa chính xác — Giải thích dễ hiểu:"
        : "✅ Chính xác! Giải thích củng cố:";

      explanationHtml = `
        <div class="explanation-box ${boxTone}">
          <div class="exp-header">${headerLabel}</div>
          <div>${formatRich(q.exp)}</div>
          ${
            q.note
              ? `<div class="trap-note-box">${formatRich(q.note)}</div>`
              : ""
          }
          ${
            opts.mode === "practice" && isMistake
              ? `<div style="margin-top:0.65rem;">
                   <button type="button" class="btn btn-sm btn-outline" data-clear-mistake="${q.id}">✓ Đã thuộc câu này (Xóa khỏi Kho câu sai)</button>
                 </div>`
              : ""
          }
        </div>
      `;
    }

    return `
      <article class="card question-card" id="qcard-${q.id}">
        <div class="q-meta-bar">
          <div class="q-badges">
            <span class="badge badge-blue">Câu ${q.id} ${opts.indexLabel ? `(${opts.indexLabel}/${opts.totalLabel})` : ""}</span>
            <span class="badge" style="background:var(--surface-alt);border:1px solid var(--border);">Modul ${q.module}: ${escapeHtml(modMeta ? modMeta.title : "")}</span>
            <span class="text-muted text-sm">Trang ${q.page} PDF</span>
            ${q.note && opts.mode !== "exam" ? `<span class="badge badge-amber">⚠️ Có lưu ý đáp án trường</span>` : ""}
          </div>
          <div class="q-tool-btns">
            ${
              opts.mode === "exam"
                ? `<button type="button" class="star-btn ${opts.flagged ? "starred" : ""}" data-flag-exam="${q.id}">
                     🚩 ${opts.flagged ? "Đã đặt cờ" : "Đặt cờ xem lại"}
                   </button>`
                : `<button type="button" class="star-btn ${isStarred ? "starred" : ""}" data-toggle-star="${q.id}" title="Đánh dấu câu khó">
                     ${isStarred ? "⭐ Đã lưu" : "☆ Đánh dấu"}
                   </button>
                   <button type="button" class="star-btn" data-share-q="${q.id}" title="Copy câu hỏi này gửi hỏi bạn bè">
                     📤 Hỏi bạn
                   </button>`
            }
          </div>
        </div>

        <h3 class="q-prompt">${escapeHtml(q.q)}</h3>

        ${
          q.img
            ? `<div class="q-image-box">
                 <img src="${escapeHtml(q.img)}" alt="Hình minh họa câu ${q.id}" data-zoom-src="${escapeHtml(q.img)}" data-zoom-caption="Hình minh họa Câu ${q.id} (Trang ${q.page} PDF)" />
               </div>`
            : ""
        }

        <div class="options-list">
          ${optionsHtml}
        </div>

        ${explanationHtml}

        ${
          opts.mode === "practice" && practice.viewMode === "single"
            ? `<div class="single-nav-footer">
                 <button type="button" class="btn btn-outline" id="btnPrevQ" ${practice.currentIndex === 0 ? "disabled" : ""}>← Câu trước</button>
                 <span class="text-muted text-sm">${practice.currentIndex + 1} / ${practice.filteredIds.length}</span>
                 <button type="button" class="btn btn-primary" id="btnNextQ" ${practice.currentIndex >= practice.filteredIds.length - 1 ? "disabled" : ""}>Câu tiếp theo →</button>
               </div>`
            : ""
        }
      </article>
    `;
  }

  function renderPractice() {
    if (practice.filteredIds.length === 0) {
      recomputePracticeList(false);
    }

    const mainArea = document.getElementById("practiceMainArea");
    const gridArea = document.getElementById("practiceQuestionGrid");
    const countLbl = document.getElementById("sidebarCountLabel");

    if (countLbl) {
      countLbl.textContent = `Danh sách (${practice.filteredIds.length} câu)`;
    }

    if (practice.filteredIds.length === 0) {
      mainArea.innerHTML = `
        <div class="card" style="text-align:center;padding:2.5rem 1.25rem;">
          <h3>Không tìm thấy câu hỏi nào khớp bộ lọc</h3>
          <p class="text-muted">Bạn hãy thử chuyển bộ lọc trạng thái về "Tất cả câu hỏi" hoặc xóa từ khóa tìm kiếm nhé.</p>
          <button type="button" class="btn btn-primary" id="btnResetFilters">Xem toàn bộ 300 câu</button>
        </div>
      `;
      gridArea.innerHTML = "";
      return;
    }

    if (practice.viewMode === "single") {
      const qid = practice.filteredIds[practice.currentIndex];
      const q = QUESTIONS_BY_ID.get(qid);
      mainArea.innerHTML = buildQuestionCardHtml(q, {
        mode: "practice",
        optOrder: getOptionOrderForPractice(qid),
        pickedOrigIdx: state.answers[qid],
        indexLabel: practice.currentIndex + 1,
        totalLabel: practice.filteredIds.length
      });
    } else {
      // List view (render all matching, crisp and fast)
      mainArea.innerHTML = practice.filteredIds
        .map((qid, idx) => {
          const q = QUESTIONS_BY_ID.get(qid);
          return buildQuestionCardHtml(q, {
            mode: "practice",
            optOrder: getOptionOrderForPractice(qid),
            pickedOrigIdx: state.answers[qid],
            indexLabel: idx + 1,
            totalLabel: practice.filteredIds.length
          });
        })
        .join("");
    }

    // Sidebar Navigator Grid
    gridArea.innerHTML = practice.filteredIds
      .map((qid, idx) => {
        const q = QUESTIONS_BY_ID.get(qid);
        const picked = state.answers[qid];
        let cls = "q-pill";
        if (practice.viewMode === "single" && idx === practice.currentIndex) cls += " current";
        if (picked !== undefined) {
          cls += picked === q.answer ? " ans-correct" : " ans-wrong";
        }
        if (q.note) cls += " has-trap";
        return `<button type="button" class="${cls}" data-jump-idx="${idx}" title="Câu ${qid}">${qid}</button>`;
      })
      .join("");
    updateMobileFabAndDrawer();
  }

  function handlePracticeAnswer(qid, origIdx) {
    const q = QUESTIONS_BY_ID.get(qid);
    if (!q) return;

    if (autoNextTimerId) {
      clearTimeout(autoNextTimerId);
      autoNextTimerId = null;
    }

    state.answers[qid] = origIdx;
    const isRight = origIdx === q.answer;
    if (!isRight) {
      state.mistakes[qid] = (state.mistakes[qid] || 0) + 1;
    }
    saveState();

    if (practice.viewMode === "single") {
      renderPractice();
      if (isRight && state.autoNext && practice.currentIndex < practice.filteredIds.length - 1) {
        autoNextTimerId = setTimeout(() => {
          autoNextTimerId = null;
          if (activeTab === "practice" && practice.viewMode === "single" && practice.currentIndex < practice.filteredIds.length - 1) {
            practice.currentIndex++;
            renderPractice();
          }
        }, 850);
      }
    } else {
      // Update just that card and sidebar pill smoothly without jumping scroll!
      const cardEl = document.getElementById(`qcard-${qid}`);
      const idx = practice.filteredIds.indexOf(qid);
      if (cardEl) {
        const temp = document.createElement("div");
        temp.innerHTML = buildQuestionCardHtml(q, {
          mode: "practice",
          optOrder: getOptionOrderForPractice(qid),
          pickedOrigIdx: origIdx,
          indexLabel: idx + 1,
          totalLabel: practice.filteredIds.length
        });
        cardEl.replaceWith(temp.firstElementChild);
      }
      const pill = document.querySelector(`#practiceQuestionGrid [data-jump-idx="${idx}"]`);
      if (pill) {
        pill.classList.remove("ans-correct", "ans-wrong");
        pill.classList.add(isRight ? "ans-correct" : "ans-wrong");
      }
      updateMobileFabAndDrawer();
    }
  }

  // =========================================================================
  // TAB 3: MOCK EXAM & FRIEND SEEDED CHALLENGE
  // =========================================================================
  function generateRandomCode() {
    const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
    let suffix = "";
    for (let i = 0; i < 4; i++) {
      suffix += chars[Math.floor(Math.random() * chars.length)];
    }
    return `BK-${suffix}`;
  }

  function buildSeededExamItems(seedCode, totalQuestions) {
    const cleanCode = (seedCode || "BK-2025").trim().toUpperCase();
    const rng = createRng(`${cleanCode}::${totalQuestions}`);
    const perModule = Math.floor(totalQuestions / 6);

    let chosenIds = [];
    for (let m = 1; m <= 6; m++) {
      const modIds = BANK.questions.filter((q) => q.module === m).map((q) => q.id);
      const shuffledMod = seededShuffle(modIds, rng);
      chosenIds.push(...shuffledMod.slice(0, perModule));
    }

    // Shuffle overall exam order deterministically
    chosenIds = seededShuffle(chosenIds, rng);

    return chosenIds.map((qid) => ({
      qid,
      optOrder: seededShuffle([0, 1, 2, 3], rng),
      pickedOrigIdx: null,
      flagged: false
    }));
  }

  function startMockExam() {
    const presetInput = document.querySelector('input[name="examPreset"]:checked');
    const total = presetInput ? Number(presetInput.value) : 30;
    const durationMinutes = total === 60 ? 45 : total === 18 ? 15 : 30;

    const codeInput = document.getElementById("examSeedCode");
    const nameInput = document.getElementById("examPlayerName");
    const code = (codeInput.value || "BK-2025").trim().toUpperCase();
    codeInput.value = code;

    if (nameInput && nameInput.value.trim()) {
      state.playerName = nameInput.value.trim();
      saveState();
    }

    if (mockExam.timerId) clearInterval(mockExam.timerId);

    mockExam.running = true;
    mockExam.code = code;
    mockExam.presetTotal = total;
    mockExam.durationSec = durationMinutes * 60;
    mockExam.remainingSec = durationMinutes * 60;
    mockExam.endTimestamp = Date.now() + durationMinutes * 60 * 1000;
    mockExam.items = buildSeededExamItems(code, total);
    mockExam.lastResult = null;
    saveRunningExamSession();

    launchExamTimerAndView();
  }

  function launchExamTimerAndView() {
    document.getElementById("examSetupView").classList.add("hidden");
    document.getElementById("examResultView").classList.add("hidden");
    document.getElementById("examRunningView").classList.remove("hidden");

    renderRunningExam();
    updateMobileFabAndDrawer();

    if (mockExam.timerId) clearInterval(mockExam.timerId);
    mockExam.timerId = setInterval(() => {
      mockExam.remainingSec = Math.max(0, Math.round((mockExam.endTimestamp - Date.now()) / 1000));
      updateExamTimerUi();
      if (mockExam.remainingSec <= 0) {
        clearInterval(mockExam.timerId);
        mockExam.timerId = null;
        showToast("⏰ Đã hết thời gian làm bài! Hệ thống tự động chấm điểm.");
        finishMockExam();
      }
    }, 1000);
  }

  function restoreRunningExamIfAny() {
    try {
      const raw = sessionStorage.getItem(ACTIVE_EXAM_KEY);
      if (!raw) return false;
      const saved = JSON.parse(raw);
      if (!saved || !Array.isArray(saved.items) || !saved.endTimestamp) return false;
      const rem = Math.round((saved.endTimestamp - Date.now()) / 1000);
      mockExam.code = saved.code || "BK-2025";
      mockExam.presetTotal = saved.presetTotal || saved.items.length;
      mockExam.durationSec = saved.durationSec || 1800;
      mockExam.endTimestamp = saved.endTimestamp;
      mockExam.items = saved.items;
      mockExam.running = true;

      switchTab("exam");
      if (rem <= 0) {
        mockExam.remainingSec = 0;
        finishMockExam();
        showToast("⏰ Bài thi đang làm dở đã hết giờ và được tự động chấm điểm!");
      } else {
        mockExam.remainingSec = rem;
        launchExamTimerAndView();
        showToast(`🔄 Đã khôi phục bài thi Mã đề ${mockExam.code} đang làm dở!`);
      }
      return true;
    } catch (_) {
      return false;
    }
  }

  function formatTimeMMSS(sec) {
    const s = Math.max(0, sec);
    const m = Math.floor(s / 60);
    const r = s % 60;
    return `${String(m).padStart(2, "0")}:${String(r).padStart(2, "0")}`;
  }

  function updateExamTimerUi() {
    const el = document.getElementById("examTimerDisplay");
    if (!el) return;
    el.textContent = formatTimeMMSS(mockExam.remainingSec);
    el.classList.toggle("urgent", mockExam.remainingSec <= 120);
  }

  function renderRunningExam() {
    document.getElementById("runningExamCodeBadge").textContent = `Mã đề: ${mockExam.code}`;
    updateExamTimerUi();

    const container = document.getElementById("examQuestionsContainer");
    container.innerHTML = mockExam.items
      .map((item, idx) => {
        const q = QUESTIONS_BY_ID.get(item.qid);
        return `<div id="exam-slot-${idx}">${buildQuestionCardHtml(q, {
          mode: "exam",
          optOrder: item.optOrder,
          pickedOrigIdx: item.pickedOrigIdx,
          indexLabel: idx + 1,
          totalLabel: mockExam.items.length,
          flagged: item.flagged
        })}</div>`;
      })
      .join("");

    updateExamProgressAndNav();
  }

  function updateExamProgressAndNav() {
    const answered = mockExam.items.filter((it) => it.pickedOrigIdx !== null).length;
    document.getElementById("runningExamProgress").textContent = `Đã chọn: ${answered}/${mockExam.items.length}`;

    const nav = document.getElementById("examNavigatorGrid");
    nav.innerHTML = mockExam.items
      .map((it, idx) => {
        let cls = "q-pill";
        if (it.pickedOrigIdx !== null) cls += " ans-picked";
        if (it.flagged) cls += " flagged";
        return `<button type="button" class="${cls}" data-exam-jump="${idx}">${idx + 1}</button>`;
      })
      .join("");
    updateMobileFabAndDrawer();
  }

  function finishMockExam() {
    if (mockExam.timerId) {
      clearInterval(mockExam.timerId);
      mockExam.timerId = null;
    }
    mockExam.running = false;
    clearRunningExamSession();

    let correct = 0;
    const modStats = {};
    BANK.modules.forEach((m) => {
      modStats[m.id] = { right: 0, total: 0 };
    });

    mockExam.items.forEach((it) => {
      const q = QUESTIONS_BY_ID.get(it.qid);
      modStats[q.module].total++;
      if (it.pickedOrigIdx === q.answer) {
        correct++;
        modStats[q.module].right++;
        state.answers[q.id] = it.pickedOrigIdx;
      } else {
        if (it.pickedOrigIdx !== null) {
          state.answers[q.id] = it.pickedOrigIdx;
        }
        // Automatically save wrong/missed exam questions into Mistake Bank!
        state.mistakes[q.id] = (state.mistakes[q.id] || 0) + 1;
      }
    });

    const total = mockExam.items.length;
    const score10 = Number(((correct / total) * 10).toFixed(2));
    const secondsUsed = mockExam.durationSec - Math.max(0, mockExam.remainingSec);

    const record = {
      code: mockExam.code,
      total,
      correct,
      score10,
      secondsUsed,
      playerName: state.playerName || "Thí sinh BK",
      date: new Date().toLocaleString("vi-VN"),
      modStats
    };

    mockExam.lastResult = record;
    mockExam.reviewOnlyWrong = false;
    state.examHistory.unshift(record);
    state.examHistory = state.examHistory.slice(0, 12);
    saveState();

    document.getElementById("examRunningView").classList.add("hidden");
    document.getElementById("examResultView").classList.remove("hidden");
    renderExamResultView();
  }

  function renderExamResultView() {
    const res = mockExam.lastResult;
    if (!res) return;
    const passed = res.score10 >= 5.0;
    const resultEl = document.getElementById("examResultView");

    const breakdownHtml = BANK.modules
      .map((m) => {
        const st = res.modStats[m.id] || { right: 0, total: 0 };
        const pct = st.total > 0 ? Math.round((st.right / st.total) * 100) : 0;
        return `
          <div class="breakdown-item">
            <div style="display:flex;justify-content:space-between;font-weight:700;">
              <span>${m.icon} Modul ${m.id}</span>
              <span>${st.right}/${st.total} (${pct}%)</span>
            </div>
            <div class="text-muted text-sm">${escapeHtml(m.title)}</div>
            <div class="progress-track" style="margin-bottom:0;">
              <div class="progress-fill" style="width:${pct}%"></div>
            </div>
          </div>
        `;
      })
      .join("");

    const reviewItems = mockExam.items.filter((it) => {
      if (!mockExam.reviewOnlyWrong) return true;
      const q = QUESTIONS_BY_ID.get(it.qid);
      return it.pickedOrigIdx !== q.answer;
    });

    resultEl.innerHTML = `
      <div class="card result-summary-card">
        <span class="badge ${passed ? "badge-green" : "badge-red"}">
          ${passed ? "🎉 ĐẠT YÊU CẦU LÝ THUYẾT (>= 5.0)" : "⚠️ CHƯA ĐẠT — CẦN ÔN LẠI CÂU SAI"}
        </span>
        <h2 style="margin:0.5rem 0 0.2rem;">Kết quả bài thi — ${escapeHtml(res.playerName)}</h2>
        <div class="text-muted text-sm">Mã đề: <strong>${escapeHtml(res.code)}</strong> • Thời gian làm: <strong>${formatTimeMMSS(res.secondsUsed)}</strong></div>

        <div class="score-circle" style="border-color:${passed ? "#16a34a" : "#dc2626"}">
          <div class="score-big">${res.score10}</div>
          <div class="score-sub">${res.correct}/${res.total} câu</div>
        </div>

        <div class="module-breakdown-grid">
          ${breakdownHtml}
        </div>

        <div style="display:flex;justify-content:center;gap:0.65rem;flex-wrap:wrap;">
          <button type="button" class="btn btn-primary" id="btnShareScoreCard">📤 Copy Thẻ Điểm &amp; Link thách đấu</button>
          <button type="button" class="btn btn-secondary" id="btnDownloadScorePng">🖼️ Tải ảnh Thẻ Điểm (.PNG)</button>
          <button type="button" class="btn btn-outline" id="btnBackToExamSetup">🔄 Thi mã đề khác</button>
          <button type="button" class="btn btn-danger-soft" id="btnGoMistakesAfterExam">🎯 Vào Kho câu sai ôn lại</button>
        </div>
      </div>

      <div class="section-header">
        <h3>Chi tiết đáp án &amp; Giải thích bài thi (${reviewItems.length} câu)</h3>
        <div style="display:flex;gap:0.5rem;">
          <button type="button" class="btn btn-sm ${!mockExam.reviewOnlyWrong ? "btn-primary" : "btn-outline"}" id="btnReviewAll">Tất cả (${mockExam.items.length})</button>
          <button type="button" class="btn btn-sm ${mockExam.reviewOnlyWrong ? "btn-primary" : "btn-outline"}" id="btnReviewWrongOnly">Chỉ câu sai / bỏ trống (${res.total - res.correct})</button>
        </div>
      </div>

      <div>
        ${reviewItems
          .map((it) => {
            const origPos = mockExam.items.indexOf(it) + 1;
            const q = QUESTIONS_BY_ID.get(it.qid);
            return buildQuestionCardHtml(q, {
              mode: "review",
              optOrder: it.optOrder,
              pickedOrigIdx: it.pickedOrigIdx,
              indexLabel: origPos,
              totalLabel: mockExam.items.length
            });
          })
          .join("")}
      </div>
    `;
    updateMobileFabAndDrawer();
  }

  function downloadScoreCardImage(res) {
    const canvas = document.createElement("canvas");
    canvas.width = 1080;
    canvas.height = 620;
    const ctx = canvas.getContext("2d");

    // Gradient background
    const grad = ctx.createLinearGradient(0, 0, 1080, 620);
    grad.addColorStop(0, "#0c4a6e");
    grad.addColorStop(1, "#1e3a8a");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 1080, 620);

    // Card inner panel
    ctx.fillStyle = "#0f172a";
    ctx.strokeStyle = "#38bdf8";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.roundRect(40, 40, 1000, 540, 24);
    ctx.fill();
    ctx.stroke();

    // Header text
    ctx.fillStyle = "#7dd3fc";
    ctx.font = "bold 20px 'Segoe UI', Arial, sans-serif";
    ctx.fillText("CHỨNG NHẬN KẾT QUẢ THI THỬ – CNTT CƠ BẢN BÁCH KHOA 2025", 80, 95);

    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 38px 'Segoe UI', Arial, sans-serif";
    ctx.fillText(`Thí sinh: ${res.playerName}`, 80, 152);

    ctx.fillStyle = "#cbd5e1";
    ctx.font = "22px 'Segoe UI', Arial, sans-serif";
    ctx.fillText(`Mã đề chung: ${res.code}   •   Thời gian làm bài: ${formatTimeMMSS(res.secondsUsed)}   •   ${res.date}`, 80, 195);

    // Big Score Circle on right
    const passed = res.score10 >= 5;
    ctx.beginPath();
    ctx.arc(885, 215, 92, 0, Math.PI * 2);
    ctx.fillStyle = passed ? "rgba(22, 163, 74, 0.2)" : "rgba(220, 38, 38, 0.2)";
    ctx.fill();
    ctx.lineWidth = 8;
    ctx.strokeStyle = passed ? "#4ade80" : "#f87171";
    ctx.stroke();

    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 54px 'Segoe UI', Arial, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(`${res.score10}`, 885, 222);
    ctx.font = "bold 20px 'Segoe UI', Arial, sans-serif";
    ctx.fillStyle = "#bae6fd";
    ctx.fillText(`${res.correct}/${res.total} câu`, 885, 258);
    ctx.textAlign = "left";

    // 6 Modules breakdown bars
    ctx.font = "bold 20px 'Segoe UI', Arial, sans-serif";
    ctx.fillStyle = "#38bdf8";
    ctx.fillText("Kết quả chi tiết theo 6 Modul:", 80, 255);

    BANK.modules.forEach((m, idx) => {
      const st = res.modStats[m.id] || { right: 0, total: 0 };
      const pct = st.total > 0 ? st.right / st.total : 0;
      const col = idx % 2;
      const row = Math.floor(idx / 2);
      const x = 80 + col * 355;
      const y = 290 + row * 72;

      ctx.fillStyle = "#e2e8f0";
      ctx.font = "bold 18px 'Segoe UI', Arial, sans-serif";
      ctx.fillText(`Modul ${m.id}: ${st.right}/${st.total} (${Math.round(pct * 100)}%)`, x, y);

      ctx.fillStyle = "#1e293b";
      ctx.beginPath();
      ctx.roundRect(x, y + 10, 310, 14, 7);
      ctx.fill();

      ctx.fillStyle = pct >= 0.5 ? "#38bdf8" : "#f87171";
      ctx.beginPath();
      ctx.roundRect(x, y + 10, Math.max(10, Math.round(310 * pct)), 14, 7);
      ctx.fill();
    });

    // Footer share url
    ctx.fillStyle = "#94a3b8";
    ctx.font = "19px Consolas, monospace";
    ctx.fillText(`Thách đấu mã đề này tại: ${getBaseShareUrl()}?exam=${res.code}&n=${res.total}`, 80, 540);

    const link = document.createElement("a");
    link.download = `KetQua_${res.code}_${res.score10}d.png`;
    link.href = canvas.toDataURL("image/png");
    link.click();
    showToast("🖼️ Đã tải ảnh Thẻ Điểm về máy để gửi nhóm chat!");
  }

  function renderExamHistory() {
    const listEl = document.getElementById("examHistoryList");
    const nameInput = document.getElementById("examPlayerName");
    if (nameInput && state.playerName && !nameInput.value) {
      nameInput.value = state.playerName;
    }
    if (!listEl) return;
    if (!state.examHistory.length) {
      listEl.innerHTML = `<p class="text-muted text-sm" style="margin:0;">Bạn chưa có lượt thi thử nào. Hãy chọn một đề bên trên để thử sức nhé!</p>`;
      return;
    }
    listEl.innerHTML = `
      <div style="display:flex;flex-direction:column;gap:0.5rem;">
        ${state.examHistory
          .map(
            (h) => `
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:0.5rem;padding:0.6rem 0.85rem;border-radius:9px;background:var(--surface-alt);border:1px solid var(--border);font-size:0.86rem;">
            <div>
              <strong>${escapeHtml(h.playerName)}</strong> • Mã đề <code>${escapeHtml(h.code)}</code>
              <span class="text-muted">(${escapeHtml(h.date)})</span>
            </div>
            <div style="display:flex;align-items:center;gap:0.65rem;">
              <span>⏱️ ${formatTimeMMSS(h.secondsUsed)}</span>
              <span class="badge ${h.score10 >= 5 ? "badge-green" : "badge-red"}">${h.score10} điểm (${h.correct}/${h.total})</span>
              <button type="button" class="copy-mini-btn" data-replay-code="${escapeHtml(h.code)}" data-replay-total="${h.total}">Thi lại đề này</button>
            </div>
          </div>
        `
          )
          .join("")}
      </div>
    `;
  }

  // =========================================================================
  // TAB 4: PRACTICAL GUIDES & 4 MOCK EXAMS
  // =========================================================================
  function renderStepWithFormulaCopy(stepStr) {
    // Split out lines starting with ` =... ` into interactive copyable formula boxes!
    const lines = stepStr.split("\n");
    const htmlParts = [];
    lines.forEach((line) => {
      const trimmed = line.trim();
      const m = trimmed.match(/^`\s*(=[^`]+?)\s*`$/);
      if (m) {
        const formula = m[1].trim();
        htmlParts.push(`
          <div class="formula-box">
            <code>${escapeHtml(formula)}</code>
            <button type="button" class="copy-mini-btn" data-copy-text="${escapeHtml(formula)}">📋 Copy công thức</button>
          </div>
        `);
      } else {
        htmlParts.push(`<div>${formatRich(line)}</div>`);
      }
    });
    return htmlParts.join("");
  }

  function renderPractical() {
    const subtabsEl = document.getElementById("practicalSubtabs");
    const contentEl = document.getElementById("practicalContentArea");
    if (!subtabsEl || !contentEl) return;

    const tabs = [
      ...PRACTICAL.mockExams.map((ex) => ({ id: ex.id, label: `📄 ${ex.title}` })),
      { id: "excel-14", label: "📊 Giải 14 Bài Excel (Phần 3)" },
      { id: "win-word-pp", label: "📘 Giải Bài tập Win – Word – PP (Phần 1, 2, 4)" }
    ];

    subtabsEl.innerHTML = tabs
      .map(
        (t) =>
          `<button type="button" class="subtab-btn ${activePracticalSubtab === t.id ? "active" : ""}" data-prac-tab="${t.id}">${escapeHtml(t.label)}</button>`
      )
      .join("");

    if (activePracticalSubtab === "win-word-pp") {
      contentEl.innerHTML = (PRACTICAL.topicExercises || [])
        .map(
          (grp) => `
          <div class="card practical-part-card">
            <h3>${escapeHtml(grp.part)}</h3>
            <ul class="step-list">
              ${grp.items.map((it) => `<li>${formatRich(it)}</li>`).join("")}
            </ul>
          </div>
        `
        )
        .join("");
      return;
    }

    if (activePracticalSubtab === "excel-14") {
      contentEl.innerHTML = `
        <div class="card practical-part-card">
          <h3>📊 Công thức chuẩn giải nhanh 14 Bài tập Thực hành Excel (Trang 15–21 PDF)</h3>
          <ul class="step-list">
            ${PRACTICAL.excelExercises
              .map(
                (ex) => `
              <li>
                <strong style="color:var(--primary);display:block;margin-bottom:0.25rem;">${escapeHtml(ex.title)}</strong>
                <div>${formatRich(ex.summary)}</div>
              </li>
            `
              )
              .join("")}
          </ul>
        </div>
      `;
      return;
    }

    const exam = PRACTICAL.mockExams.find((e) => e.id === activePracticalSubtab) || PRACTICAL.mockExams[0];
    if (!exam) return;

    const answerTableHtml = exam.answerTable
      ? `
        <div class="card practical-part-card">
          <h3>✅ Bảng Đáp số Mẫu Phần Excel (Tự dò kết quả sau khi nhập công thức)</h3>
          <p class="text-muted text-sm" style="margin:0;">${escapeHtml(exam.answerTable.note)}</p>
          <div class="excel-table-wrap">
            <table class="excel-check-table">
              <thead>
                <tr>${exam.answerTable.headers.map((h) => `<th>${escapeHtml(h)}</th>`).join("")}</tr>
              </thead>
              <tbody>
                ${exam.answerTable.rows
                  .map((row) => `<tr>${row.map((cell) => `<td>${escapeHtml(cell)}</td>`).join("")}</tr>`)
                  .join("")}
              </tbody>
            </table>
          </div>
        </div>
      `
      : "";

    contentEl.innerHTML = `
      <div class="card" style="margin-bottom:1rem;">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:0.75rem;margin-bottom:0.85rem;">
          <div>
            <h3 style="margin:0;">${escapeHtml(exam.title)}: ${escapeHtml(exam.topic)}</h3>
            <div class="text-muted text-sm">⏱️ ${escapeHtml(exam.time)} • Nhấp vào ảnh đề bên dưới để phóng to rõ nét</div>
          </div>
          ${
            exam.excelFile
              ? `<a class="btn btn-primary btn-sm" href="${escapeHtml(exam.excelFile)}" download>
                   📥 Tải file Excel mẫu (Đề thô + Sheet Đáp án)
                 </a>`
              : ""
          }
        </div>
        <div class="exam-pages-gallery">
          ${exam.images
            .map(
              (im) => `
            <div class="exam-page-thumb" data-zoom-src="${escapeHtml(im.src)}" data-zoom-caption="${escapeHtml(exam.title)} — ${escapeHtml(im.caption)}">
              <img src="${escapeHtml(im.src)}" alt="${escapeHtml(im.caption)}" loading="lazy" />
              <span>🔍 ${escapeHtml(im.caption)}</span>
            </div>
          `
            )
            .join("")}
        </div>
      </div>

      ${exam.sections
        .map(
          (sec) => `
        <div class="card practical-part-card">
          <h3>${escapeHtml(sec.part)}</h3>
          ${sec.items
            .map(
              (item) => `
            <div class="practical-item-block">
              <h4>${escapeHtml(item.title)}</h4>
              <ul class="step-list">
                ${item.steps.map((st) => `<li>${renderStepWithFormulaCopy(st)}</li>`).join("")}
              </ul>
            </div>
          `
            )
            .join("")}
        </div>
      `
        )
        .join("")}

      ${answerTableHtml}
    `;
  }

  // =========================================================================
  // TAB 5: CHEAT SHEETS & INSTANT 300-QUESTION LOOKUP
  // =========================================================================
  function renderCheatSheets() {
    const grid = document.getElementById("cheatsheetGrid");
    if (!grid) return;

    grid.innerHTML = PRACTICAL.cheatSheets
      .map(
        (cat) => `
      <div class="card">
        <h3 style="margin:0 0 0.75rem;display:flex;align-items:center;gap:0.45rem;">
          <span>${cat.icon}</span><span>${escapeHtml(cat.category)}</span>
        </h3>
        <div>
          ${cat.items
            .map(
              (it) => `
            <div class="cheat-item">
              <div class="cheat-key">${escapeHtml(it.key)}</div>
              <div class="cheat-desc">${formatRich(it.desc)}</div>
            </div>
          `
            )
            .join("")}
        </div>
      </div>
    `
      )
      .join("");
  }

  function handleGlobalLookup(query) {
    const out = document.getElementById("globalLookupResults");
    const kw = query.trim().toLowerCase();
    if (!kw) {
      out.innerHTML = "";
      return;
    }

    const matches = BANK.questions
      .filter((q) => {
        if (String(q.id) === kw) return true;
        const hay = `${q.id} ${q.q} ${q.options.join(" ")} ${q.exp} ${q.note || ""}`.toLowerCase();
        return hay.includes(kw);
      })
      .slice(0, 20);

    if (!matches.length) {
      out.innerHTML = `<div class="text-muted text-sm">Không tìm thấy câu nào khớp với từ khóa "${escapeHtml(query)}".</div>`;
      return;
    }

    out.innerHTML = matches
      .map(
        (q) => `
      <div style="padding:0.9rem 1rem;border-radius:10px;border:1px solid var(--border);background:var(--surface-alt);">
        <div style="display:flex;justify-content:space-between;gap:0.5rem;flex-wrap:wrap;margin-bottom:0.3rem;">
          <span class="badge badge-blue">Câu ${q.id} • Modul ${q.module}</span>
          <button type="button" class="copy-mini-btn" data-open-single-q="${q.id}">Mở làm câu này →</button>
        </div>
        <div style="font-weight:700;margin-bottom:0.35rem;">${escapeHtml(q.q)}</div>
        <div style="color:var(--success);font-weight:700;font-size:0.92rem;margin-bottom:0.35rem;">
          ✓ Đáp án đúng: ${escapeHtml(q.options[q.answer])}
        </div>
        <div style="font-size:0.88rem;color:var(--text-secondary);">${formatRich(q.exp)}</div>
        ${q.note ? `<div class="trap-note-box" style="margin-top:0.5rem;">${formatRich(q.note)}</div>` : ""}
      </div>
    `
      )
      .join("");
  }

  // =========================================================================
  // LIGHTBOX MODAL & URL DEEP-LINKING
  // =========================================================================
  function openImageModal(src, caption) {
    const modal = document.getElementById("imageModal");
    document.getElementById("modalImg").src = src;
    document.getElementById("modalCaption").textContent = caption || "";
    modal.classList.remove("hidden");
  }

  function closeImageModal() {
    document.getElementById("imageModal").classList.add("hidden");
  }

  function applyUrlParams() {
    const params = new URLSearchParams(window.location.search);
    const examCode = params.get("exam") || params.get("de");
    const examN = params.get("n");
    const qJump = params.get("q");

    if (examCode) {
      const codeInput = document.getElementById("examSeedCode");
      if (codeInput) codeInput.value = examCode.trim().toUpperCase();
      if (examN && ["18", "30", "60"].includes(examN)) {
        document.querySelectorAll('input[name="examPreset"]').forEach((r) => {
          r.checked = r.value === examN;
          r.closest(".preset-card").classList.toggle("active", r.checked);
        });
      }
      switchTab("exam");
      showToast(`🎯 Đã nạp Mã đề "${examCode.toUpperCase()}" bạn bè gửi! Bấm Bắt đầu để thi ngay.`);
      return;
    }

    if (qJump && QUESTIONS_BY_ID.has(Number(qJump))) {
      const targetId = Number(qJump);
      practice.module = "all";
      practice.status = "all";
      practice.search = "";
      practice.viewMode = "single";
      recomputePracticeList(false);
      practice.currentIndex = practice.filteredIds.indexOf(targetId);
      switchTab("practice");
      return;
    }

    renderDashboard();
  }

  // =========================================================================
  // EVENT DELEGATION & LISTENERS
  // =========================================================================
  function bindEvents() {
    // Top nav tabs & Mobile bottom nav tabs
    document.getElementById("mainNav").addEventListener("click", (e) => {
      const btn = e.target.closest(".nav-btn");
      if (!btn) return;
      switchTab(btn.dataset.tab);
    });

    document.getElementById("mobileBottomNav").addEventListener("click", (e) => {
      const btn = e.target.closest(".mob-nav-item");
      if (!btn) return;
      switchTab(btn.dataset.tab);
    });

    document.getElementById("mobileSheetFab").addEventListener("click", openMobileDrawer);
    document.getElementById("mobileDrawerCloseBtn").addEventListener("click", closeMobileDrawer);
    document.getElementById("mobileDrawerBackdrop").addEventListener("click", closeMobileDrawer);

    document.getElementById("brandLink").addEventListener("click", (e) => {
      e.preventDefault();
      switchTab("dashboard");
    });

    // Theme toggle
    document.getElementById("themeToggleBtn").addEventListener("click", () => {
      state.theme = state.theme === "dark" ? "light" : "dark";
      saveState();
      applyTheme();
    });

    // Share site button
    document.getElementById("shareSiteBtn").addEventListener("click", () => {
      const url = getBaseShareUrl();
      copyToClipboard(
        `📚 Web ôn thi Chứng chỉ CNTT Cơ bản Bách Khoa 2025 (300 câu có giải thích + 4 đề mẫu):\n${url}`,
        "🔗 Đã copy lời mời & link web để gửi cho bạn bè!"
      );
    });

    // Dashboard buttons
    document.getElementById("heroStartPractice").addEventListener("click", () => {
      practice.module = "all";
      practice.status = "all";
      document.getElementById("moduleSelect").value = "all";
      document.getElementById("statusFilter").value = "all";
      recomputePracticeList(false);
      switchTab("practice");
    });

    document.getElementById("heroStartExam").addEventListener("click", () => {
      switchTab("exam");
    });

    document.getElementById("heroTrapQuestions").addEventListener("click", () => {
      practice.module = "all";
      practice.status = "trap";
      practice.search = "";
      document.getElementById("moduleSelect").value = "all";
      document.getElementById("statusFilter").value = "trap";
      document.getElementById("practiceSearchInput").value = "";
      recomputePracticeList(false);
      switchTab("practice");
    });

    document.getElementById("btnReviewMistakes").addEventListener("click", () => {
      practice.module = "all";
      practice.status = "wrong";
      practice.search = "";
      document.getElementById("moduleSelect").value = "all";
      document.getElementById("statusFilter").value = "wrong";
      document.getElementById("practiceSearchInput").value = "";
      recomputePracticeList(false);
      switchTab("practice");
    });

    document.getElementById("btnReviewStarred").addEventListener("click", () => {
      practice.module = "all";
      practice.status = "starred";
      practice.search = "";
      document.getElementById("moduleSelect").value = "all";
      document.getElementById("statusFilter").value = "starred";
      document.getElementById("practiceSearchInput").value = "";
      recomputePracticeList(false);
      switchTab("practice");
    });

    document.getElementById("btnQuickJoinExam").addEventListener("click", () => {
      const val = document.getElementById("quickJoinCodeInput").value.trim().toUpperCase();
      if (!val) {
        showToast("Bạn hãy nhập mã đề bạn bè gửi (VD: BK-2025) nhé!");
        return;
      }
      document.getElementById("examSeedCode").value = val;
      switchTab("exam");
      showToast(`Đã điền mã đề ${val}. Bấm "Bắt đầu làm bài thi" để vào thi!`);
    });

    document.getElementById("btnResetProgress").addEventListener("click", () => {
      if (confirm("Bạn có chắc muốn xóa toàn bộ lịch sử câu đã làm và đặt lại tiến độ về 0% không?")) {
        state.answers = {};
        state.mistakes = {};
        saveState();
        renderDashboard();
        showToast("Đã đặt lại tiến độ học tập.");
      }
    });

    // Practice filter controls
    document.getElementById("moduleSelect").addEventListener("change", (e) => {
      practice.module = e.target.value;
      recomputePracticeList(false);
      renderPractice();
    });

    document.getElementById("statusFilter").addEventListener("change", (e) => {
      practice.status = e.target.value;
      recomputePracticeList(false);
      renderPractice();
    });

    document.getElementById("practiceSearchInput").addEventListener("input", (e) => {
      practice.search = e.target.value;
      recomputePracticeList(false);
      renderPractice();
    });

    document.getElementById("chkShuffleQuestions").addEventListener("change", (e) => {
      practice.shuffleQuestions = e.target.checked;
      recomputePracticeList(false);
      renderPractice();
    });

    document.getElementById("chkShuffleOptions").addEventListener("change", (e) => {
      practice.shuffleOptions = e.target.checked;
      practice.optionOrderMap = {};
      renderPractice();
    });

    document.getElementById("chkAlwaysShowExp").addEventListener("change", (e) => {
      practice.alwaysShowExp = e.target.checked;
      renderPractice();
    });

    const autoNextChk = document.getElementById("chkAutoNext");
    if (autoNextChk) {
      autoNextChk.checked = !!state.autoNext;
      autoNextChk.addEventListener("change", (e) => {
        state.autoNext = e.target.checked;
        saveState();
        showToast(
          state.autoNext
            ? "⚡ Đã bật: Tự qua câu mới sau 0.85s khi bạn chọn Đúng!"
            : "Đã tắt tự động chuyển câu."
        );
      });
    }

    document.getElementById("btnModeSingle").addEventListener("click", () => {
      practice.viewMode = "single";
      document.getElementById("btnModeSingle").classList.add("active");
      document.getElementById("btnModeList").classList.remove("active");
      renderPractice();
    });

    document.getElementById("btnModeList").addEventListener("click", () => {
      practice.viewMode = "list";
      document.getElementById("btnModeList").classList.add("active");
      document.getElementById("btnModeSingle").classList.remove("active");
      renderPractice();
    });

    document.getElementById("btnRedoCurrentSet").addEventListener("click", () => {
      if (!practice.filteredIds.length) return;
      practice.filteredIds.forEach((id) => {
        delete state.answers[id];
      });
      saveState();
      renderPractice();
      showToast(`Đã làm mới lựa chọn của ${practice.filteredIds.length} câu hiện tại!`);
    });

    // Exam controls
    document.getElementById("examPresets").addEventListener("click", (e) => {
      const card = e.target.closest(".preset-card");
      if (!card) return;
      const radio = card.querySelector('input[type="radio"]');
      if (radio) radio.checked = true;
      document.querySelectorAll(".preset-card").forEach((c) => c.classList.toggle("active", c === card));
    });

    document.getElementById("btnRandomSeed").addEventListener("click", () => {
      document.getElementById("examSeedCode").value = generateRandomCode();
    });

    document.getElementById("btnStartMockExam").addEventListener("click", startMockExam);

    document.getElementById("btnCopyExamInvite").addEventListener("click", () => {
      const code = (document.getElementById("examSeedCode").value || "BK-2025").trim().toUpperCase();
      const preset = document.querySelector('input[name="examPreset"]:checked');
      const n = preset ? preset.value : "30";
      const shareUrl = `${getBaseShareUrl()}?exam=${encodeURIComponent(code)}&n=${n}`;
      const msg = `🔥 Thách đấu đề Trắc nghiệm CNTT Cơ bản Bách Khoa 2025!\n📌 Mã đề chung: ${code} (${n} câu)\n👉 Bấm vào link để làm chung đúng bộ đề này rồi đọ điểm nhé:\n${shareUrl}`;
      copyToClipboard(msg, `🔗 Đã copy link thách đấu Mã đề ${code}!`);
    });

    document.getElementById("btnSubmitExam").addEventListener("click", () => {
      const unanswered = mockExam.items.filter((it) => it.pickedOrigIdx === null).length;
      if (unanswered > 0) {
        if (!confirm(`Bạn còn ${unanswered} câu chưa chọn đáp án. Bạn vẫn muốn nộp bài chấm điểm ngay chứ?`)) {
          return;
        }
      }
      finishMockExam();
    });

    document.getElementById("btnCancelExam").addEventListener("click", () => {
      if (confirm("Thoát bài thi thử hiện tại (kết quả chưa nộp sẽ bị hủy)?")) {
        if (mockExam.timerId) clearInterval(mockExam.timerId);
        mockExam.running = false;
        clearRunningExamSession();
        document.getElementById("examRunningView").classList.add("hidden");
        document.getElementById("examSetupView").classList.remove("hidden");
        updateMobileFabAndDrawer();
        renderExamHistory();
      }
    });

    // Global Lookup input
    document.getElementById("globalLookupInput").addEventListener("input", (e) => {
      handleGlobalLookup(e.target.value);
    });

    // Modal close
    document.getElementById("modalCloseBtn").addEventListener("click", closeImageModal);
    document.getElementById("modalBackdrop").addEventListener("click", closeImageModal);

    // Delegated clicks across dynamic UI
    document.body.addEventListener("click", (e) => {
      // Image Zoom
      const zoomEl = e.target.closest("[data-zoom-src]");
      if (zoomEl) {
        openImageModal(zoomEl.dataset.zoomSrc, zoomEl.dataset.zoomCaption);
        return;
      }

      // Copy text button (Excel formulas)
      const copyBtn = e.target.closest("[data-copy-text]");
      if (copyBtn) {
        copyToClipboard(copyBtn.dataset.copyText, "📋 Đã copy công thức Excel!");
        return;
      }

      // Module cards on Dashboard
      const openMod = e.target.closest("[data-open-mod]");
      if (openMod) {
        practice.module = openMod.dataset.openMod;
        practice.status = "all";
        practice.search = "";
        document.getElementById("moduleSelect").value = practice.module;
        document.getElementById("statusFilter").value = "all";
        document.getElementById("practiceSearchInput").value = "";
        recomputePracticeList(false);
        switchTab("practice");
        return;
      }

      const openModWrong = e.target.closest("[data-open-mod-wrong]");
      if (openModWrong) {
        practice.module = openModWrong.dataset.openModWrong;
        practice.status = "wrong";
        practice.search = "";
        document.getElementById("moduleSelect").value = practice.module;
        document.getElementById("statusFilter").value = "wrong";
        document.getElementById("practiceSearchInput").value = "";
        recomputePracticeList(false);
        switchTab("practice");
        return;
      }

      const openModUnans = e.target.closest("[data-open-mod-unanswered]");
      if (openModUnans) {
        practice.module = openModUnans.dataset.openModUnanswered;
        practice.status = "unanswered";
        practice.search = "";
        document.getElementById("moduleSelect").value = practice.module;
        document.getElementById("statusFilter").value = "unanswered";
        document.getElementById("practiceSearchInput").value = "";
        recomputePracticeList(false);
        switchTab("practice");
        return;
      }

      // Option clicks (Practice vs Exam)
      const optBtn = e.target.closest(".option-btn");
      if (optBtn) {
        const qid = Number(optBtn.dataset.qid);
        const origIdx = Number(optBtn.dataset.origIdx);
        const mode = optBtn.dataset.mode;
        if (mode === "practice") {
          handlePracticeAnswer(qid, origIdx);
        } else if (mode === "exam" && mockExam.running) {
          const itemIdx = mockExam.items.findIndex((it) => it.qid === qid);
          if (itemIdx !== -1) {
            mockExam.items[itemIdx].pickedOrigIdx = origIdx;
            saveRunningExamSession();
            const slot = document.getElementById(`exam-slot-${itemIdx}`);
            if (slot) {
              slot.innerHTML = buildQuestionCardHtml(QUESTIONS_BY_ID.get(qid), {
                mode: "exam",
                optOrder: mockExam.items[itemIdx].optOrder,
                pickedOrigIdx: origIdx,
                indexLabel: itemIdx + 1,
                totalLabel: mockExam.items.length,
                flagged: mockExam.items[itemIdx].flagged
              });
            }
            updateExamProgressAndNav();
          }
        }
        return;
      }

      // Star toggle
      const starBtn = e.target.closest("[data-toggle-star]");
      if (starBtn) {
        const qid = Number(starBtn.dataset.toggleStar);
        if (state.starred[qid]) delete state.starred[qid];
        else state.starred[qid] = true;
        saveState();
        starBtn.classList.toggle("starred", !!state.starred[qid]);
        starBtn.textContent = state.starred[qid] ? "⭐ Đã lưu" : "☆ Đánh dấu";
        return;
      }

      // Share specific question with friend
      const shareQBtn = e.target.closest("[data-share-q]");
      if (shareQBtn) {
        const q = QUESTIONS_BY_ID.get(Number(shareQBtn.dataset.shareQ));
        if (q) {
          const link = `${getBaseShareUrl()}?q=${q.id}`;
          const text =
            `❓ Câu ${q.id} (CNTT Cơ bản BK): ${q.q}\n` +
            q.options.map((o, i) => `${LETTERS[i]}. ${o}`).join("\n") +
            `\n👉 Xem đáp án & giải thích tại: ${link}`;
          copyToClipboard(text, `📤 Đã copy Câu ${q.id} để gửi hỏi bạn bè!`);
        }
        return;
      }

      // Clear mistake
      const clearMistakeBtn = e.target.closest("[data-clear-mistake]");
      if (clearMistakeBtn) {
        const qid = Number(clearMistakeBtn.dataset.clearMistake);
        delete state.mistakes[qid];
        saveState();
        showToast(`✓ Đã xóa Câu ${qid} khỏi Kho câu sai!`);
        if (practice.status === "wrong") {
          recomputePracticeList(false);
        }
        renderPractice();
        return;
      }

      // Single mode Next / Prev / Sidebar Jump
      if (e.target.closest("#btnPrevQ")) {
        if (practice.currentIndex > 0) {
          practice.currentIndex--;
          renderPractice();
        }
        return;
      }
      if (e.target.closest("#btnNextQ")) {
        if (practice.currentIndex < practice.filteredIds.length - 1) {
          practice.currentIndex++;
          renderPractice();
        }
        return;
      }
      if (e.target.closest("#btnResetFilters")) {
        practice.module = "all";
        practice.status = "all";
        practice.search = "";
        document.getElementById("moduleSelect").value = "all";
        document.getElementById("statusFilter").value = "all";
        document.getElementById("practiceSearchInput").value = "";
        recomputePracticeList(false);
        renderPractice();
        return;
      }

      const jumpPill = e.target.closest("[data-jump-idx]");
      if (jumpPill) {
        const idx = Number(jumpPill.dataset.jumpIdx);
        practice.currentIndex = idx;
        closeMobileDrawer();
        if (practice.viewMode === "single") {
          renderPractice();
        } else {
          const qid = practice.filteredIds[idx];
          const el = document.getElementById(`qcard-${qid}`);
          if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
        }
        return;
      }

      // Exam flag & jump
      const flagBtn = e.target.closest("[data-flag-exam]");
      if (flagBtn && mockExam.running) {
        const qid = Number(flagBtn.dataset.flagExam);
        const item = mockExam.items.find((it) => it.qid === qid);
        if (item) {
          item.flagged = !item.flagged;
          saveRunningExamSession();
          flagBtn.classList.toggle("starred", item.flagged);
          flagBtn.textContent = item.flagged ? "🚩 Đã đặt cờ" : "🚩 Đặt cờ xem lại";
          updateExamProgressAndNav();
        }
        return;
      }

      const examJump = e.target.closest("[data-exam-jump]");
      if (examJump) {
        closeMobileDrawer();
        const slot = document.getElementById(`exam-slot-${examJump.dataset.examJump}`);
        if (slot) slot.scrollIntoView({ behavior: "smooth", block: "center" });
        return;
      }

      if (e.target.closest("#btnDownloadScorePng") && mockExam.lastResult) {
        downloadScoreCardImage(mockExam.lastResult);
        return;
      }

      // Exam Result actions
      if (e.target.closest("#btnShareScoreCard") && mockExam.lastResult) {
        const r = mockExam.lastResult;
        const shareUrl = `${getBaseShareUrl()}?exam=${encodeURIComponent(r.code)}&n=${r.total}`;
        const cardTxt =
          `🏆 KẾT QUẢ THI THỬ CNTT CƠ BẢN BÁCH KHOA 2025\n` +
          `👤 Thí sinh: ${r.playerName}\n` +
          `📌 Mã đề: ${r.code} | Điểm: ${r.score10}/10 (${r.correct}/${r.total} câu)\n` +
          `⏱️ Thời gian: ${formatTimeMMSS(r.secondsUsed)}\n` +
          `🔥 Vào thử sức đúng mã đề này xem ai cao điểm hơn:\n${shareUrl}`;
        copyToClipboard(cardTxt, "📤 Đã copy Thẻ Điểm & Link thách đấu!");
        return;
      }

      if (e.target.closest("#btnBackToExamSetup")) {
        document.getElementById("examResultView").classList.add("hidden");
        document.getElementById("examSetupView").classList.remove("hidden");
        renderExamHistory();
        return;
      }

      if (e.target.closest("#btnGoMistakesAfterExam")) {
        practice.module = "all";
        practice.status = "wrong";
        practice.search = "";
        document.getElementById("moduleSelect").value = "all";
        document.getElementById("statusFilter").value = "wrong";
        document.getElementById("practiceSearchInput").value = "";
        recomputePracticeList(false);
        switchTab("practice");
        return;
      }

      if (e.target.closest("#btnReviewAll")) {
        mockExam.reviewOnlyWrong = false;
        renderExamResultView();
        return;
      }

      if (e.target.closest("#btnReviewWrongOnly")) {
        mockExam.reviewOnlyWrong = true;
        renderExamResultView();
        return;
      }

      const replayBtn = e.target.closest("[data-replay-code]");
      if (replayBtn) {
        document.getElementById("examSeedCode").value = replayBtn.dataset.replayCode;
        const tot = replayBtn.dataset.replayTotal;
        document.querySelectorAll('input[name="examPreset"]').forEach((r) => {
          r.checked = r.value === tot;
          r.closest(".preset-card").classList.toggle("active", r.checked);
        });
        startMockExam();
        return;
      }

      // Practical subtabs
      const pracTabBtn = e.target.closest("[data-prac-tab]");
      if (pracTabBtn) {
        activePracticalSubtab = pracTabBtn.dataset.pracTab;
        renderPractical();
        return;
      }

      // Lookup jump to question
      const openSingleQ = e.target.closest("[data-open-single-q]");
      if (openSingleQ) {
        const qid = Number(openSingleQ.dataset.openSingleQ);
        practice.module = "all";
        practice.status = "all";
        practice.search = "";
        practice.viewMode = "single";
        document.getElementById("moduleSelect").value = "all";
        document.getElementById("statusFilter").value = "all";
        document.getElementById("practiceSearchInput").value = "";
        document.getElementById("btnModeSingle").classList.add("active");
        document.getElementById("btnModeList").classList.remove("active");
        recomputePracticeList(false);
        practice.currentIndex = practice.filteredIds.indexOf(qid);
        switchTab("practice");
        return;
      }
    });

    // Keyboard shortcuts for fast laptop studying
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        closeImageModal();
        return;
      }
      const tag = (e.target && e.target.tagName) || "";
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
      if (activeTab !== "practice" || practice.viewMode !== "single" || !practice.filteredIds.length) return;

      const qid = practice.filteredIds[practice.currentIndex];
      const order = getOptionOrderForPractice(qid);
      const key = e.key.toLowerCase();

      if (["1", "2", "3", "4"].includes(key)) {
        e.preventDefault();
        const pos = Number(key) - 1;
        if (order[pos] !== undefined) handlePracticeAnswer(qid, order[pos]);
      } else if (["a", "b", "c", "d"].includes(key)) {
        e.preventDefault();
        const pos = key.charCodeAt(0) - 97;
        if (order[pos] !== undefined) handlePracticeAnswer(qid, order[pos]);
      } else if (e.key === "ArrowRight" || e.key === "Enter") {
        if (practice.currentIndex < practice.filteredIds.length - 1) {
          e.preventDefault();
          practice.currentIndex++;
          renderPractice();
        }
      } else if (e.key === "ArrowLeft") {
        if (practice.currentIndex > 0) {
          e.preventDefault();
          practice.currentIndex--;
          renderPractice();
        }
      } else if (key === "s") {
        e.preventDefault();
        if (state.starred[qid]) delete state.starred[qid];
        else state.starred[qid] = true;
        saveState();
        renderPractice();
      }
    });
  }

  // Initialize App
  applyTheme();
  recomputePracticeList(false);
  bindEvents();
  if (!restoreRunningExamIfAny()) {
    applyUrlParams();
  }

  // Register PWA Service Worker for Offline Exam Waiting-Room Study
  if ("serviceWorker" in navigator && window.location.protocol.startsWith("http")) {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("./sw.js").catch(() => {});
    });
  }
})();
