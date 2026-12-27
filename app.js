(function () {
  "use strict";

  if (typeof EXTRA_CHAPTERS !== "undefined" && Array.isArray(EXTRA_CHAPTERS)) {
    const cheatIdx = COURSE_DATA.chapters.findIndex((c) => c.id === "cheat");
    if (cheatIdx >= 0) COURSE_DATA.chapters.splice(cheatIdx, 0, ...EXTRA_CHAPTERS);
    else COURSE_DATA.chapters.push(...EXTRA_CHAPTERS);
  }
  if (typeof EXTRA_SECTION_NOTES !== "undefined") {
    Object.assign(SECTION_NOTES, EXTRA_SECTION_NOTES);
  }
  if (typeof EXTRA_QUIZ !== "undefined" && Array.isArray(EXTRA_QUIZ)) {
    QUIZ_DATA.push(...EXTRA_QUIZ);
  }
  if (typeof EXAM_CHAPTER !== "undefined") {
    const ch0Idx = COURSE_DATA.chapters.findIndex((c) => c.id === "ch0");
    if (ch0Idx >= 0) COURSE_DATA.chapters.splice(ch0Idx + 1, 0, EXAM_CHAPTER);
    else COURSE_DATA.chapters.unshift(EXAM_CHAPTER);
  }
  if (typeof EXAM_SECTION_NOTES !== "undefined") {
    Object.assign(SECTION_NOTES, EXAM_SECTION_NOTES);
  }
  if (typeof EXAM_QUIZ !== "undefined" && Array.isArray(EXAM_QUIZ)) {
    QUIZ_DATA.push(...EXAM_QUIZ);
  }
  if (typeof FOCUS_CHAPTER !== "undefined") {
    COURSE_DATA.chapters.unshift(FOCUS_CHAPTER);
  }
  if (typeof PROGRAMMING_CHAPTER !== "undefined") {
    const focusIdx = COURSE_DATA.chapters.findIndex((c) => c.id === "focus");
    if (focusIdx >= 0) COURSE_DATA.chapters.splice(focusIdx + 1, 0, PROGRAMMING_CHAPTER);
    else COURSE_DATA.chapters.unshift(PROGRAMMING_CHAPTER);
  }
  if (typeof PROGRAMMING_QUIZ !== "undefined" && Array.isArray(PROGRAMMING_QUIZ)) {
    QUIZ_DATA.push(...PROGRAMMING_QUIZ);
  }

  const KEYS = {
    theme: "pdc_theme_v1",
    visited: "pdc_visited_v1",
    quiz: "pdc_quiz_v1",
    last: "pdc_last_chapter_v1"
  };

  const state = {
    route: "home",
    session: null,
    searchIndex: null,
    pendingScroll: null,
    quizFilter: { chapter: "all", type: "all" }
  };

  const $ = (sel, root) => (root || document).querySelector(sel);
  const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));

  const content = $("#content");
  const navEl = $("#nav");
  const crumbEl = $("#crumb");
  const sidebar = $("#sidebar");
  const overlay = $("#overlay");
  const sidebarStat = $("#sidebarStat");
  const searchInput = $("#searchInput");
  const searchResults = $("#searchResults");
  const toastEl = $("#toast");
  const themeBtn = $("#themeBtn");

  /* ---------------- Utils ---------------- */
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function escapeRegExp(str) {
    return String(str).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  }

  function stripHtml(html) {
    const div = document.createElement("div");
    div.innerHTML = html;
    return (div.textContent || "").replace(/\s+/g, " ").trim();
  }

  function loadJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      if (!raw) return fallback;
      const val = JSON.parse(raw);
      return val == null ? fallback : val;
    } catch (e) {
      return fallback;
    }
  }

  function saveJSON(key, val) {
    try {
      localStorage.setItem(key, JSON.stringify(val));
    } catch (e) {
      /* ignore storage errors */
    }
  }

  function loadVisited() {
    const v = loadJSON(KEYS.visited, []);
    return Array.isArray(v) ? v : [];
  }

  function markVisited(chapterId) {
    const visited = loadVisited();
    if (!visited.includes(chapterId)) {
      visited.push(chapterId);
      saveJSON(KEYS.visited, visited);
      renderNav();
      updateSidebar();
    }
    saveJSON(KEYS.last, chapterId);
  }

  function chapterById(id) {
    return COURSE_DATA.chapters.find((c) => c.id === id);
  }

  function questionById(id) {
    return QUIZ_DATA.find((q) => q.id === id);
  }

  function chapterLabel(id) {
    const ch = chapterById(id);
    return ch ? ch.num + " " + ch.title : id;
  }

  function chapterShort(id) {
    const ch = chapterById(id);
    return ch ? ch.num : "";
  }

  function questionCountByChapter() {
    const map = {};
    QUIZ_DATA.forEach((q) => {
      map[q.chapter] = (map[q.chapter] || 0) + 1;
    });
    return map;
  }

  const QUIZ_COUNTS = questionCountByChapter();

  function loadQuizStats() {
    const def = { answered: {}, wrong: [] };
    const raw = loadJSON(KEYS.quiz, null);
    if (!raw || typeof raw !== "object") return def;
    return {
      answered: raw.answered && typeof raw.answered === "object" ? raw.answered : {},
      wrong: Array.isArray(raw.wrong) ? raw.wrong.filter((id) => questionById(id)) : []
    };
  }

  function saveQuizStats(stats) {
    saveJSON(KEYS.quiz, stats);
  }

  function quizSummary() {
    const stats = loadQuizStats();
    const entries = Object.entries(stats.answered);
    const answered = entries.length;
    const correct = entries.filter(([, v]) => v && v.correct).length;
    return {
      total: QUIZ_DATA.length,
      answered,
      correct,
      wrong: stats.wrong.length,
      accuracy: answered ? Math.round((correct / answered) * 100) : 0
    };
  }

  let toastTimer = null;
  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2200);
  }

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function wrapTables(root) {
    $$("table", root).forEach((table) => {
      if (table.parentElement && table.parentElement.classList.contains("table-wrap")) return;
      const wrap = document.createElement("div");
      wrap.className = "table-wrap";
      table.parentNode.insertBefore(wrap, table);
      wrap.appendChild(table);
    });
  }

  function renderMath(root) {
    if (typeof renderMathInElement !== "function" || !root) return;
    try {
      renderMathInElement(root, {
        delimiters: [
          { left: "$$", right: "$$", display: true },
          { left: "\\[", right: "\\]", display: true },
          { left: "\\(", right: "\\)", display: false },
          { left: "$", right: "$", display: false }
        ],
        throwOnError: false,
        strict: false,
        ignoredTags: ["script", "noscript", "style", "textarea", "pre", "code", "option"]
      });
    } catch (e) {
      /* keep plain text if KaTeX fails */
    }
  }

  function scrollTop() {
    window.scrollTo({ top: 0, behavior: "auto" });
  }

  /* ---------------- Theme ---------------- */
  function applyTheme(theme) {
    const t = theme === "dark" ? "dark" : "light";
    document.documentElement.dataset.theme = t;
    themeBtn.textContent = t === "dark" ? "浅色模式" : "深色模式";
    try {
      localStorage.setItem(KEYS.theme, t);
    } catch (e) {
      /* ignore */
    }
  }

  function initTheme() {
    let saved = null;
    try {
      saved = localStorage.getItem(KEYS.theme);
    } catch (e) {
      saved = null;
    }
    if (saved !== "dark" && saved !== "light") {
      saved = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    }
    applyTheme(saved);
  }

  /* ---------------- Sidebar / Nav ---------------- */
  function renderNav() {
    const visited = loadVisited();
    const summary = quizSummary();
    const items = [];

    items.push(
      `<button class="nav-item ${state.route === "home" ? "active" : ""}" data-route="home" type="button">
        <span class="nav-num">首页</span><span class="nav-title">学习首页</span><span class="nav-badge">总览</span>
      </button>`
    );
    items.push('<div class="nav-group-title">课程章节</div>');

    COURSE_DATA.chapters.forEach((ch) => {
      const active = state.route === ch.id ? "active" : "";
      const done = visited.includes(ch.id) ? "done" : "";
      const count = QUIZ_COUNTS[ch.id] || 0;
      const badge = count ? count + " 题" : "速查";
      items.push(
        `<button class="nav-item ${active} ${done}" data-route="${ch.id}" type="button">
          <span class="nav-num">${escapeHtml(ch.num)}</span>
          <span class="nav-title">${escapeHtml(ch.title)}</span>
          <span class="nav-badge">${badge}</span>
        </button>`
      );
    });

    items.push('<div class="nav-group-title">自测中心</div>');
    items.push(
      `<button class="nav-item nav-quiz ${state.route === "quiz" ? "active" : ""}" data-route="quiz" type="button">
        <span class="nav-num">题库</span>
        <span class="nav-title">自测中心</span>
        <span class="nav-badge">${summary.wrong ? "错 " + summary.wrong : summary.total + " 题"}</span>
      </button>`
    );

    navEl.innerHTML = items.join("");
    updateSidebar();
  }

  function updateSidebar() {
    const visited = loadVisited().filter((id) => chapterById(id));
    const summary = quizSummary();
    sidebarStat.innerHTML =
      `已学 <b>${visited.length}/${COURSE_DATA.chapters.length}</b> 章 · 已答 <b>${summary.answered}/${summary.total}</b> 题` +
      (summary.wrong ? ` · 错题 <b>${summary.wrong}</b>` : "");
  }

  function updateNavActive() {
    $$(".nav-item", navEl).forEach((el) => {
      el.classList.toggle("active", el.dataset.route === state.route);
    });
  }

  function updateCrumb() {
    if (state.route === "home") {
      crumbEl.textContent = "学习首页";
    } else if (state.route === "quiz") {
      crumbEl.textContent = state.session && !state.session.done ? "自测中心 · 答题中" : "自测中心";
    } else {
      const ch = chapterById(state.route);
      crumbEl.textContent = ch ? ch.num + " · " + ch.title : "学习首页";
    }
  }

  function openSidebar() {
    sidebar.classList.add("open");
    overlay.classList.add("show");
  }

  function closeSidebar() {
    sidebar.classList.remove("open");
    overlay.classList.remove("show");
  }

  /* ---------------- Routing ---------------- */
  function navigate(route) {
    closeSidebar();
    hideSearch();
    if (route !== "quiz") state.session = null;
    if (location.hash === "#" + route) {
      routePage();
    } else {
      location.hash = "#" + route;
    }
  }

  function routePage() {
    const hash = (location.hash || "").replace(/^#/, "") || "home";

    if (hash === "quiz") {
      state.route = "quiz";
      renderQuizView();
      return;
    }

    if (hash !== "home") {
      const ch = chapterById(hash);
      if (ch) {
        state.route = ch.id;
        state.session = null;
        renderChapter(ch);
        return;
      }
    }

    state.route = "home";
    state.session = null;
    renderHome();
  }

  /* ---------------- Home ---------------- */
  function renderHome() {
    const visited = loadVisited().filter((id) => chapterById(id));
    const summary = quizSummary();
    const totalSections = COURSE_DATA.chapters.reduce((acc, ch) => acc + ch.sections.length, 0);
    let last = loadJSON(KEYS.last, null);
    if (!last || !chapterById(last)) last = "ch1";

    const chapterCards = COURSE_DATA.chapters
      .map((ch) => {
        const count = QUIZ_COUNTS[ch.id] || 0;
        const done = visited.includes(ch.id);
        return `
          <button class="chapter-card" data-route="${ch.id}" type="button">
            <div class="cc-top">
              <span class="cc-num">${escapeHtml(ch.num)}</span>
              ${done ? '<span class="cc-done">已学习 ✓</span>' : ""}
            </div>
            <h4>${escapeHtml(ch.title)}</h4>
            <p>${escapeHtml(ch.intro)}</p>
            <div class="cc-meta">
              <span>${ch.sections.length} 个知识卡片</span>
              <span>${count ? count + " 道题" : "速查附录"}</span>
            </div>
          </button>`;
      })
      .join("");

    content.innerHTML = `
      <section class="hero">
        <h2>并行和分布式计算 · 期末冲刺</h2>
        <p>把 19 份课程 PPT/PDF 浓缩成知识卡片与题库：体系结构、并行模型、性能评测、算法设计、稠密矩阵、Qt/OpenMP、CUDA、Socket/RPC/MPI、MapReduce、图算法与数据库、分布式同步算法，以及以大模型训练为例的课程总复习。每张卡片顶部都有<b>「详细讲解」</b>，补充概念之间的关系、推导过程和具体例子；先读懂详细讲解，再看下面的考点清单，最后刷题查漏补缺。</p>
        <div class="hero-stats">
          <div class="hero-stat"><b>${COURSE_DATA.chapters.length}</b><span>章节模块</span></div>
          <div class="hero-stat"><b>${totalSections}</b><span>知识卡片</span></div>
          <div class="hero-stat"><b>${summary.total}</b><span>选择题 / 判断题</span></div>
          <div class="hero-stat"><b>${summary.accuracy}%</b><span>已答正确率（${summary.answered}/${summary.total}）</span></div>
        </div>
        <div class="hero-actions">
          <button class="btn solid" data-action="go-focus" type="button">只看重点：定律 + 编程模板</button>
          <button class="btn" data-action="go-prog" type="button">算法编程四大块：OpenMP / CUDA / MapReduce / MPI</button>
          <button class="btn" data-action="go-exam" type="button">期末真题专项（简答 + 算法 70 分）</button>
          <button class="btn" data-action="random-quiz" type="button">随机测试 20 题</button>
          <button class="btn" data-action="wrong-quiz" type="button">错题重练${summary.wrong ? "（" + summary.wrong + "）" : ""}</button>
          <button class="btn" data-action="continue" type="button">继续学习</button>
        </div>
      </section>

      <div class="section-heading">
        <h3>课程章节</h3>
        <p>点击任意卡片进入知识卡片 · 已学 ${visited.length}/${COURSE_DATA.chapters.length}</p>
      </div>
      <div class="chapter-grid">${chapterCards}</div>

      <div class="section-heading">
        <h3>复习建议</h3>
        <p>按考试题型分配时间</p>
      </div>
      <div class="tips-grid">
        <div class="tip-card">
          <h4>算法 70 分：四大编程模型</h4>
          <p>OpenMP、CUDA、MapReduce、MPI 逐个讲透：线程/进程组织、同步通信、完整代码逐行解释、经典题模板（π 积分、归并排序、向量内积、矩阵乘法、物品对计数、倒排索引、PSRS）与易错点。</p>
        </div>
        <div class="tip-card">
          <h4>时间不够：只看重点速览</h4>
          <p>一页看完必背定律公式（Amdahl/Gustafson/Sun-Ni、BSP/LogP、通信与训练公式）、5 道高频简答一句话答案，以及 OpenMP 归并、CUDA 内积、MapReduce 物品对、PSRS 四个可默写模板。</p>
        </div>
        <div class="tip-card">
          <h4>先刷期末真题专项</h4>
          <p>回忆版 5 道简答 + 4 道算法题：Amdahl、Shared Memory、Barrier、Lamport、环选举，以及并行归并排序、CUDA 向量内积、MapReduce 物品对计数、PSRS，含可落笔的代码与答题模板。</p>
        </div>
        <div class="tip-card">
          <h4>先抓框架</h4>
          <p>第 1–4 章是概念与计算题核心：结构/访存模型、互连网络指标、PRAM/BSP/LogP、Amdahl/Gustafson/Sun-Ni 与可扩放性。</p>
        </div>
        <div class="tip-card">
          <h4>再练算法</h4>
          <p>第 5–6 章记清 PSRS 八步、KMP next、Floyd-Warshall 的 (min,+) 乘法，以及 Cannon/Fox/Systolic/DNS 的区别。</p>
        </div>
        <div class="tip-card">
          <h4>编程是重头</h4>
          <p>第 7–10 章对比进程/线程、同步原语、OpenMP 子句、CUDA 线程与内存层次、UDP/TCP、RPC 语义与 MPI 函数。</p>
        </div>
        <div class="tip-card">
          <h4>MapReduce 与 IR</h4>
          <p>第 11–12 章掌握 Combiner、Pairs/Stripes、倒排索引、Heaps/Zipf、N-gram 平滑、IKN 与 Stupid Backoff，注意 perplexity 与 BLEU 的区别。</p>
        </div>
        <div class="tip-card">
          <h4>新增：图算法与数据库</h4>
          <p>第 13 章掌握邻接矩阵/邻接表、并行 BFS 的 mapper/reducer 流程、带权图迭代、PageRank 的 MapReduce 实现、关系操作、二次排序与各类 Join。</p>
        </div>
        <div class="tip-card">
          <h4>新增：分布式同步</h4>
          <p>第 14 章重点区分时钟偏移/漂移、Cristian/Berkeley/NTP、Lamport 逻辑时钟与向量时钟，以及互斥算法（服务器、环、组播、Maekawa）和选举（环、Bully）。</p>
        </div>
        <div class="tip-card">
          <h4>新增：大模型训练总复习</h4>
          <p>第 16 章把全课串起来：三堵墙、MFU 与强/弱扩展、DP/TP/PP/CP/EP、ZeRO 三阶段、Ring AllReduce、FlashAttention、显存与综合计算题。</p>
        </div>
      </div>
    `;

    renderMath(content);
    scrollTop();
    updateNavActive();
    updateCrumb();
    updateSidebar();
  }

  /* ---------------- Chapter ---------------- */
  function renderChapter(ch) {
    markVisited(ch.id);
    const count = QUIZ_COUNTS[ch.id] || 0;
    const idx = COURSE_DATA.chapters.findIndex((c) => c.id === ch.id);
    const prev = idx > 0 ? COURSE_DATA.chapters[idx - 1] : null;
    const next = idx < COURSE_DATA.chapters.length - 1 ? COURSE_DATA.chapters[idx + 1] : null;

    const toc = ch.sections
      .map(
        (sec, i) =>
          `<button class="toc-pill" data-scroll="sec-${ch.id}-${i}" type="button">${i + 1}. ${escapeHtml(sec.title)}</button>`
      )
      .join("");

    const sectionsHtml = ch.sections
      .map((sec, i) => {
        const note =
          typeof SECTION_NOTES !== "undefined" && SECTION_NOTES[ch.id + "::" + sec.title]
            ? SECTION_NOTES[ch.id + "::" + sec.title]
            : "";
        const noteHtml = note
          ? `<div class="plain-talk"><div class="pt-head">详细讲解</div>${note}</div>`
          : "";
        const secHtml = String(sec.html || "");
        return `
        <section class="section-card" id="sec-${ch.id}-${i}">
          <h3>${escapeHtml(sec.title)}</h3>
          <div class="section-body">${noteHtml}${secHtml}</div>
        </section>`;
      })
      .join("");

    content.innerHTML = `
      <header class="chapter-head">
        <div class="ch-kicker">${escapeHtml(ch.num)} · 知识卡片</div>
        <h2>${escapeHtml(ch.title)}</h2>
        <p>${escapeHtml(ch.intro)}</p>
        <div class="head-actions">
          ${count ? `<button class="btn primary" data-action="quiz-chapter" data-chapter="${ch.id}" type="button">本章自测（${count} 题）</button>` : ""}
          <span class="head-meta">共 ${ch.sections.length} 个知识卡片${count ? " · 快捷键：自测中 1–4 选择，Enter 提交/下一题" : ""}</span>
        </div>
      </header>
      <div class="chapter-toc">${toc}</div>
      ${sectionsHtml}
      <div class="chapter-pager">
        <div>${prev ? `<button class="btn" data-route="${prev.id}" type="button">← ${escapeHtml(prev.num)} ${escapeHtml(prev.title)}</button>` : ""}</div>
        <div>${next ? `<button class="btn" data-route="${next.id}" type="button">${escapeHtml(next.num)} ${escapeHtml(next.title)} →</button>` : ""}</div>
      </div>
    `;

    wrapTables(content);
    renderMath(content);
    scrollTop();
    updateNavActive();
    updateCrumb();
    updateSidebar();

    if (state.pendingScroll) {
      const targetId = state.pendingScroll;
      state.pendingScroll = null;
      const target = document.getElementById(targetId);
      if (target) {
        setTimeout(() => target.scrollIntoView({ behavior: "smooth", block: "start" }), 40);
      }
    }
  }

  /* ---------------- Quiz engine ---------------- */
  function typeName(type) {
    return type === "judge" ? "判断题" : "单选题";
  }

  function filteredQuestions() {
    const { chapter, type } = state.quizFilter;
    return QUIZ_DATA.filter(
      (q) => (chapter === "all" || q.chapter === chapter) && (type === "all" || q.type === type)
    );
  }

  function optionList(q) {
    return q.type === "judge" ? ["正确", "错误"] : q.options;
  }

  function correctIndex(q) {
    return q.type === "judge" ? (q.answer ? 0 : 1) : q.answer;
  }

  function answerText(q, idx) {
    if (idx === null || idx === undefined) return "未作答";
    if (q.type === "judge") return idx === 0 ? "正确" : "错误";
    const label = String.fromCharCode(65 + idx);
    return label + ". " + q.options[idx];
  }

  function createSession(mode, qid, filter) {
    const f = filter ? { ...filter } : { ...state.quizFilter };
    let list = [];

    if (mode === "single" && qid) {
      const q = questionById(qid);
      if (q) list = [q];
    } else if (mode === "wrong" || mode === "wrong-session") {
      const stats = loadQuizStats();
      const wrongSet = new Set(stats.wrong);
      const pool = mode === "wrong" ? filteredQuestions() : QUIZ_DATA;
      list = pool.filter((q) => wrongSet.has(q.id));
      if (mode === "wrong-session") list = shuffle(list);
    } else {
      const pool = QUIZ_DATA.filter(
        (q) => (f.chapter === "all" || q.chapter === f.chapter) && (f.type === "all" || q.type === f.type)
      );
      if (mode === "random") {
        list = shuffle(pool).slice(0, 20);
      } else {
        list = pool.slice();
      }
    }

    if (!list.length) {
      showToast(mode === "wrong" || mode === "wrong-session" ? "当前没有错题，先去练习吧" : "没有符合条件的题目");
      return false;
    }

    state.session = {
      mode,
      singleQid: qid || null,
      filter: f,
      ids: list.map((q) => q.id),
      index: 0,
      selected: null,
      submitted: false,
      results: [],
      done: false
    };
    return true;
  }

  function startSession(mode, qid, filter) {
    if (!createSession(mode, qid, filter)) return;
    state.route = "quiz";
    closeSidebar();
    hideSearch();
    if (location.hash === "#quiz") {
      renderQuizView();
    } else {
      location.hash = "#quiz";
    }
  }

  function submitAnswer() {
    const s = state.session;
    if (!s || s.submitted || s.selected === null) return;
    const q = questionById(s.ids[s.index]);
    if (!q) return;

    const correct = s.selected === correctIndex(q);
    s.submitted = true;
    s.results.push({ qid: q.id, selected: s.selected, correct });

    const stats = loadQuizStats();
    const old = stats.answered[q.id];
    stats.answered[q.id] = {
      correct,
      attempts: old && old.attempts ? old.attempts + 1 : 1
    };
    const wrong = new Set(stats.wrong);
    if (correct) wrong.delete(q.id);
    else wrong.add(q.id);
    stats.wrong = Array.from(wrong);
    saveQuizStats(stats);

    renderSession();
    updateSidebar();
  }

  function nextQuestion() {
    const s = state.session;
    if (!s || !s.submitted) return;
    if (s.index + 1 >= s.ids.length) {
      s.done = true;
      renderSummary();
      updateCrumb();
      return;
    }
    s.index += 1;
    s.selected = null;
    s.submitted = false;
    renderSession();
    scrollTop();
  }

  function renderQuizView() {
    if (state.session) {
      if (state.session.done) renderSummary();
      else renderSession();
    } else {
      renderQuizHome();
    }
  }

  /* ---------------- Quiz home ---------------- */
  function renderQuizHome() {
    const summary = quizSummary();
    const stats = loadQuizStats();
    const filtered = filteredQuestions();
    const wrongFiltered = filtered.filter((q) => stats.wrong.includes(q.id));

    const chapterOptions = [
      `<option value="all" ${state.quizFilter.chapter === "all" ? "selected" : ""}>全部章节</option>`
    ]
      .concat(
        COURSE_DATA.chapters
          .filter((ch) => QUIZ_COUNTS[ch.id])
          .map(
            (ch) =>
              `<option value="${ch.id}" ${state.quizFilter.chapter === ch.id ? "selected" : ""}>${escapeHtml(
                ch.num + " " + ch.title
              )}（${QUIZ_COUNTS[ch.id]} 题）</option>`
          )
      )
      .join("");

    const singleCount = QUIZ_DATA.filter((q) => q.type === "single").length;
    const judgeCount = QUIZ_DATA.filter((q) => q.type === "judge").length;
    const coveredChapters = COURSE_DATA.chapters.filter((ch) => QUIZ_COUNTS[ch.id]).length;
    const typeOptions = `
      <option value="all" ${state.quizFilter.type === "all" ? "selected" : ""}>全部题型</option>
      <option value="single" ${state.quizFilter.type === "single" ? "selected" : ""}>单选题（${singleCount}）</option>
      <option value="judge" ${state.quizFilter.type === "judge" ? "selected" : ""}>判断题（${judgeCount}）</option>
    `;

    const wrongItems = stats.wrong
      .map((id) => questionById(id))
      .filter(Boolean)
      .map(
        (q) => `
        <div class="wrong-item">
          <div class="wi-body">
            <div class="wi-meta">${escapeHtml(chapterLabel(q.chapter))} · ${typeName(q.type)} · ${q.id}</div>
            <div>${escapeHtml(q.question)}</div>
          </div>
          <button class="btn small" data-action="single-question" data-qid="${q.id}" type="button">重做</button>
          <button class="btn small ghost" data-action="remove-wrong" data-qid="${q.id}" type="button">移除</button>
        </div>`
      )
      .join("");

    content.innerHTML = `
      <div class="section-heading">
        <h3>自测中心</h3>
        <p>共 ${summary.total} 道题：${singleCount} 道单选 + ${judgeCount} 道判断</p>
      </div>

      <div class="stats-grid">
        <div class="stat-card accent">
          <div class="stat-label">题库总数</div>
          <div class="stat-value">${summary.total}</div>
          <div class="stat-sub">覆盖 ${coveredChapters} 个章节</div>
        </div>
        <div class="stat-card">
          <div class="stat-label">已答题目</div>
          <div class="stat-value">${summary.answered}</div>
          <div class="stat-sub">去重统计</div>
        </div>
        <div class="stat-card ${summary.answered ? (summary.accuracy >= 70 ? "good" : "bad") : ""}">
          <div class="stat-label">正确率</div>
          <div class="stat-value">${summary.accuracy}%</div>
          <div class="stat-sub">答对 ${summary.correct} / 已答 ${summary.answered}</div>
        </div>
        <div class="stat-card ${summary.wrong ? "bad" : "good"}">
          <div class="stat-label">错题本</div>
          <div class="stat-value">${summary.wrong}</div>
          <div class="stat-sub">答对后自动移出</div>
        </div>
      </div>

      <div class="quiz-panel">
        <h3>选择范围并开始练习</h3>
        <p class="panel-desc">当前筛选：${filtered.length} 道题${wrongFiltered.length ? "，其中错题 " + wrongFiltered.length + " 道" : ""}。答题后错题自动进入错题本，答对会移出。</p>
        <div class="filter-row">
          <div class="field">
            <label for="filterChapter">章节</label>
            <select id="filterChapter">${chapterOptions}</select>
          </div>
          <div class="field">
            <label for="filterType">题型</label>
            <select id="filterType">${typeOptions}</select>
          </div>
        </div>
        <div class="mode-actions">
          <button class="btn primary" data-action="start-random" type="button" ${filtered.length ? "" : "disabled"}>随机测试（最多 20 题）</button>
          <button class="btn" data-action="start-order" type="button" ${filtered.length ? "" : "disabled"}>顺序练习（${filtered.length} 题）</button>
          <button class="btn" data-action="start-wrong" type="button" ${wrongFiltered.length ? "" : "disabled"}>错题重练（${wrongFiltered.length} 题）</button>
          <button class="btn" data-action="wrong-quiz" type="button" ${stats.wrong.length ? "" : "disabled"}>全部错题重练（${stats.wrong.length} 题）</button>
        </div>
        <div class="quiz-note">随机测试每次从当前筛选范围中随机抽取最多 20 题；顺序练习按题库顺序；错题重练只练错题本中符合条件的题目。</div>
      </div>

      <div class="quiz-panel">
        <div class="section-heading" style="margin:0 0 12px;">
          <div>
            <h3>错题本</h3>
            <p class="panel-desc" style="margin-bottom:0;">答错的题自动记录；在错题重练中答对会移出。也可以手动移除。</p>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button class="btn small danger" data-action="clear-wrong" type="button" ${stats.wrong.length ? "" : "disabled"}>清空错题本</button>
            <button class="btn small ghost" data-action="reset-stats" type="button" ${summary.answered ? "" : "disabled"}>重置答题记录</button>
          </div>
        </div>
        ${
          wrongItems
            ? `<div class="wrong-list">${wrongItems}</div>`
            : '<div class="empty-state">暂无错题。去随机测试或按章节练习，把不会的题收进错题本吧。</div>'
        }
      </div>
    `;

    scrollTop();
    updateNavActive();
    updateCrumb();
    updateSidebar();
  }

  /* ---------------- Quiz session ---------------- */
  function renderSession() {
    const s = state.session;
    if (!s) return renderQuizHome();
    const q = questionById(s.ids[s.index]);
    if (!q) {
      s.done = true;
      return renderSummary();
    }

    const total = s.ids.length;
    const options = optionList(q);
    const cIdx = correctIndex(q);
    const progress = total ? Math.round((s.results.length / total) * 100) : 0;

    const optionsHtml = options
      .map((opt, i) => {
        let cls = "option";
        let mark = "";
        if (s.submitted) {
          cls += " disabled";
          if (i === cIdx) {
            cls += " correct";
            mark = '<span class="opt-mark">正确答案</span>';
          }
          if (i === s.selected && i !== cIdx) {
            cls += " wrong";
            mark = '<span class="opt-mark">你的选择</span>';
          }
        } else if (i === s.selected) {
          cls += " selected";
        }
        const key = q.type === "judge" ? (i === 0 ? "对" : "错") : String.fromCharCode(65 + i);
        return `
          <button class="${cls}" data-opt="${i}" type="button" ${s.submitted ? "disabled" : ""}>
            <span class="opt-key">${key}</span>
            <span class="opt-text">${escapeHtml(opt)}</span>
            ${mark}
          </button>`;
      })
      .join("");

    const isLast = s.index === total - 1;
    let explainHtml = "";
    if (s.submitted) {
      const correct = s.selected === cIdx;
      explainHtml = `
        <div class="explain-box ${correct ? "good" : "bad"}">
          <div class="ex-title">${correct ? "回答正确" : "回答错误"}</div>
          <div><b>你的答案：</b>${escapeHtml(answerText(q, s.selected))}　<b>正确答案：</b>${escapeHtml(answerText(q, cIdx))}</div>
          <div style="margin-top:6px;"><b>解析：</b>${escapeHtml(q.explain)}</div>
        </div>`;
    }

    const modeText =
      s.mode === "single"
        ? "单题练习"
        : s.mode === "wrong" || s.mode === "wrong-session"
        ? "错题重练"
        : s.mode === "random"
        ? "随机测试"
        : "顺序练习";

    content.innerHTML = `
      <div class="quiz-top">
        <div class="quiz-info">${modeText} · 第 ${s.index + 1} / ${total} 题 · 已答对 ${s.results.filter((r) => r.correct).length} 题</div>
        <button class="btn small ghost" data-action="quiz-exit" type="button">退出练习</button>
      </div>
      <div class="progress-bar" aria-hidden="true"><i style="width:${progress}%"></i></div>

      <div class="question-card">
        <div class="q-badges">
          <span class="badge accent">${escapeHtml(chapterShort(q.chapter))}</span>
          <span class="badge ${q.type === "judge" ? "judge" : ""}">${typeName(q.type)}</span>
          <span class="badge">${q.id}</span>
        </div>
        <div class="q-text">${escapeHtml(q.question)}</div>
        <div class="options">${optionsHtml}</div>
        ${explainHtml}
        <div class="quiz-footer">
          <span class="hint">快捷键：数字键选择，Enter ${s.submitted ? "下一题" : "提交"}</span>
          <div>
            ${
              s.submitted
                ? `<button class="btn primary" data-action="quiz-next" type="button">${isLast ? "查看结果" : "下一题 →"}</button>`
                : `<button class="btn primary" data-action="quiz-submit" type="button" ${s.selected === null ? "disabled" : ""}>提交答案</button>`
            }
          </div>
        </div>
      </div>
    `;

    updateCrumb();
    updateNavActive();
  }

  function renderSummary() {
    const s = state.session;
    if (!s) return renderQuizHome();
    const results = s.results;
    const total = results.length;
    const correctCount = results.filter((r) => r.correct).length;
    const acc = total ? Math.round((correctCount / total) * 100) : 0;
    const wrongResults = results.filter((r) => !r.correct);

    let headline = "继续加油，回看知识点再战";
    if (acc >= 90) headline = "太棒了，掌握得非常扎实！";
    else if (acc >= 75) headline = "不错，个别细节再巩固一下";
    else if (acc >= 60) headline = "基础还可以，错题要重点复习";

    const wrongHtml = wrongResults.length
      ? `<div class="review-list">${wrongResults
          .map((r) => {
            const q = questionById(r.qid);
            if (!q) return "";
            return `
              <div class="review-item">
                <div class="ri-q">${escapeHtml(q.question)}</div>
                <div class="ri-a">
                  ${escapeHtml(chapterShort(q.chapter))} · ${typeName(q.type)} · ${q.id}　
                  你的答案：<span class="bad">${escapeHtml(answerText(q, r.selected))}</span>　
                  正确答案：<span class="good">${escapeHtml(answerText(q, correctIndex(q)))}</span>
                </div>
                <div class="ri-ex">解析：${escapeHtml(q.explain)}</div>
              </div>`;
          })
          .join("")}</div>`
      : '<div class="empty-state">本次全部答对，没有错题。可以继续挑战其他章节。</div>';

    content.innerHTML = `
      <div class="result-hero">
        <div class="result-score">${acc}%</div>
        <h2>${headline}</h2>
        <p>共 ${total} 题，答对 ${correctCount} 题，答错 ${wrongResults.length} 题</p>
        <div class="result-actions">
          <button class="btn primary" data-action="retry-session" type="button">再来一次</button>
          ${wrongResults.length ? `<button class="btn" data-action="retry-session-wrong" type="button">只练本次错题（${wrongResults.length}）</button>` : ""}
          <button class="btn" data-action="quiz-exit" type="button">返回自测中心</button>
        </div>
      </div>

      <div class="section-heading" style="margin-top:8px;">
        <h3>${wrongResults.length ? "本次错题回顾" : "结果回顾"}</h3>
        <p>${wrongResults.length ? "回到对应章节复习解析中的知识点" : "保持状态"}</p>
      </div>
      ${wrongHtml}
    `;

    scrollTop();
    updateCrumb();
    updateNavActive();
  }

  /* ---------------- Actions ---------------- */
  function handleAction(el) {
    const action = el.dataset.action;
    switch (action) {
      case "go-focus":
        navigate("focus");
        break;
      case "go-prog":
        navigate("prog");
        break;
      case "go-exam":
        navigate("exam");
        break;
      case "random-quiz":
        state.quizFilter = { chapter: "all", type: "all" };
        startSession("random");
        break;
      case "wrong-quiz":
        state.quizFilter = { chapter: "all", type: "all" };
        startSession("wrong");
        break;
      case "continue": {
        const last = loadJSON(KEYS.last, null);
        navigate(last && chapterById(last) ? last : "ch1");
        break;
      }
      case "quiz-chapter": {
        const chId = el.dataset.chapter;
        state.quizFilter = { chapter: chId, type: "all" };
        startSession("random", null, { chapter: chId, type: "all" });
        break;
      }
      case "start-random":
        startSession("random");
        break;
      case "start-order":
        startSession("all");
        break;
      case "start-wrong":
        startSession("wrong");
        break;
      case "single-question": {
        const qid = el.dataset.qid;
        const q = questionById(qid);
        if (!q) break;
        startSession("single", qid, { chapter: q.chapter, type: "all" });
        break;
      }
      case "remove-wrong": {
        const qid = el.dataset.qid;
        const stats = loadQuizStats();
        stats.wrong = stats.wrong.filter((id) => id !== qid);
        saveQuizStats(stats);
        showToast("已从错题本移除");
        renderQuizHome();
        break;
      }
      case "clear-wrong": {
        if (!window.confirm("确定清空错题本吗？答题记录和正确率统计会保留。")) break;
        const stats = loadQuizStats();
        stats.wrong = [];
        saveQuizStats(stats);
        showToast("错题本已清空");
        renderQuizHome();
        break;
      }
      case "reset-stats": {
        if (!window.confirm("确定重置全部答题记录、正确率和错题本吗？此操作不可撤销。")) break;
        const stats = { answered: {}, wrong: [] };
        saveQuizStats(stats);
        state.session = null;
        showToast("答题记录已重置");
        renderQuizHome();
        break;
      }
      case "quiz-submit":
        submitAnswer();
        break;
      case "quiz-next":
        nextQuestion();
        break;
      case "quiz-exit":
      case "go-quiz-center":
        state.session = null;
        if (state.route === "quiz") renderQuizView();
        else navigate("quiz");
        break;
      case "retry-session": {
        const s = state.session;
        if (!s) break;
        const config = { mode: s.mode, qid: s.singleQid, filter: s.filter };
        if (createSession(config.mode, config.qid, config.filter)) {
          state.route = "quiz";
          if (location.hash === "#quiz") renderQuizView();
          else location.hash = "#quiz";
        }
        break;
      }
      case "retry-session-wrong": {
        const s = state.session;
        if (!s) break;
        const ids = s.results.filter((r) => !r.correct).map((r) => r.qid);
        if (!ids.length) {
          showToast("本次没有错题");
          break;
        }
        state.session = {
          mode: "wrong-session",
          singleQid: null,
          filter: s.filter,
          ids: shuffle(ids),
          index: 0,
          selected: null,
          submitted: false,
          results: [],
          done: false
        };
        renderQuizView();
        break;
      }
      default:
        break;
    }
  }

  /* ---------------- Search ---------------- */
  function buildSearchIndex() {
    if (state.searchIndex) return state.searchIndex;
    const idx = [];

    COURSE_DATA.chapters.forEach((ch) => {
      ch.sections.forEach((sec, i) => {
        const note =
          typeof SECTION_NOTES !== "undefined" && SECTION_NOTES[ch.id + "::" + sec.title]
            ? SECTION_NOTES[ch.id + "::" + sec.title]
            : "";
        idx.push({
          kind: "section",
          chapter: ch.id,
          chapterTitle: ch.num + " " + ch.title,
          title: sec.title,
          id: "sec-" + ch.id + "-" + i,
          text: stripHtml(sec.html) + " " + stripHtml(note)
        });
      });
    });

    QUIZ_DATA.forEach((q) => {
      idx.push({
        kind: "quiz",
        chapter: q.chapter,
        chapterTitle: chapterLabel(q.chapter),
        qid: q.id,
        title: "题目 " + q.id + " · " + typeName(q.type),
        text: q.question + " " + (q.options ? q.options.join(" ") : "") + " " + q.explain
      });
    });

    state.searchIndex = idx;
    return idx;
  }

  function makeSnippet(text, query) {
    const lower = text.toLowerCase();
    const qLower = query.toLowerCase();
    const pos = lower.indexOf(qLower);
    if (pos < 0) return escapeHtml(text.slice(0, 90)) + (text.length > 90 ? "…" : "");
    const start = Math.max(0, pos - 28);
    const end = Math.min(text.length, pos + query.length + 60);
    const raw = (start > 0 ? "…" : "") + text.slice(start, end) + (end < text.length ? "…" : "");
    const escapedRaw = escapeHtml(raw);
    const escapedQ = escapeRegExp(escapeHtml(query));
    try {
      return escapedRaw.replace(new RegExp(escapedQ, "gi"), (m) => "<mark>" + m + "</mark>");
    } catch (e) {
      return escapedRaw;
    }
  }

  function renderSearch() {
    const query = searchInput.value.trim();
    if (!query) {
      hideSearch();
      return;
    }
    const qLower = query.toLowerCase();
    const idx = buildSearchIndex();
    const matches = idx.filter(
      (it) =>
        it.title.toLowerCase().includes(qLower) ||
        it.text.toLowerCase().includes(qLower) ||
        it.chapterTitle.toLowerCase().includes(qLower)
    );

    matches.sort((a, b) => {
      const aTitle = a.title.toLowerCase().includes(qLower) ? 0 : 1;
      const bTitle = b.title.toLowerCase().includes(qLower) ? 0 : 1;
      if (aTitle !== bTitle) return aTitle - bTitle;
      return a.kind === b.kind ? 0 : a.kind === "section" ? -1 : 1;
    });

    const top = matches.slice(0, 12);

    if (!top.length) {
      searchResults.innerHTML = '<div class="search-empty">没有找到相关内容，换个关键词试试（如 Amdahl、Warp、Combiner、TF-IDF）。</div>';
      searchResults.hidden = false;
      return;
    }

    searchResults.innerHTML = top
      .map((it) => {
        const meta = it.kind === "section" ? "知识点 · " + it.chapterTitle : "题目 · " + it.chapterTitle;
        const titleText =
          it.kind === "section" ? it.title : it.title;
        return `<button class="search-item" type="button"
          data-kind="${it.kind}"
          data-chapter="${it.chapter}"
          data-id="${it.id || ""}"
          data-qid="${it.qid || ""}">
          <span class="sr-meta">${escapeHtml(meta)}</span>
          <span class="sr-text"><b>${escapeHtml(titleText)}</b><br>${makeSnippet(it.text, query)}</span>
        </button>`;
      })
      .join("");
    searchResults.hidden = false;
  }

  function hideSearch() {
    searchResults.hidden = true;
    searchResults.innerHTML = "";
  }

  /* ---------------- Event bindings ---------------- */
  function bindEvents() {
    themeBtn.addEventListener("click", () => {
      const cur = document.documentElement.dataset.theme === "dark" ? "dark" : "light";
      applyTheme(cur === "dark" ? "light" : "dark");
    });

    $("#menuBtn").addEventListener("click", openSidebar);
    overlay.addEventListener("click", closeSidebar);

    $("#focusQuickBtn").addEventListener("click", () => navigate("focus"));

    $("#quizQuickBtn").addEventListener("click", () => {
      state.quizFilter = { chapter: "all", type: "all" };
      startSession("random");
    });

    document.addEventListener("click", (e) => {
      const scrollBtn = e.target.closest("[data-scroll]");
      if (scrollBtn) {
        const target = document.getElementById(scrollBtn.dataset.scroll);
        if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
        return;
      }

      const routeEl = e.target.closest("[data-route]");
      if (routeEl) {
        const route = routeEl.dataset.route;
        state.session = null;
        navigate(route);
        return;
      }

      const actionEl = e.target.closest("[data-action]");
      if (actionEl) {
        handleAction(actionEl);
        return;
      }

      const optEl = e.target.closest(".option");
      if (optEl && state.session && !state.session.submitted && !optEl.disabled) {
        const idx = parseInt(optEl.dataset.opt, 10);
        if (!isNaN(idx)) {
          state.session.selected = idx;
          renderSession();
        }
        return;
      }

      if (!e.target.closest(".search-wrap")) {
        hideSearch();
      }
    });

    document.addEventListener("change", (e) => {
      if (e.target.id === "filterChapter") {
        state.quizFilter.chapter = e.target.value;
        renderQuizHome();
      } else if (e.target.id === "filterType") {
        state.quizFilter.type = e.target.value;
        renderQuizHome();
      }
    });

    searchInput.addEventListener("input", renderSearch);
    searchInput.addEventListener("focus", () => {
      if (searchInput.value.trim()) renderSearch();
    });

    searchResults.addEventListener("click", (e) => {
      const item = e.target.closest(".search-item");
      if (!item) return;
      const kind = item.dataset.kind;
      searchInput.value = "";
      hideSearch();
      if (kind === "section") {
        state.pendingScroll = item.dataset.id;
        navigate(item.dataset.chapter);
      } else {
        startSession("single", item.dataset.qid, { chapter: item.dataset.chapter, type: "all" });
      }
    });

    window.addEventListener("hashchange", routePage);

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        hideSearch();
        closeSidebar();
        return;
      }
      const s = state.session;
      if (!s || state.route !== "quiz" || s.done) return;
      const active = document.activeElement;
      if (active && ["INPUT", "SELECT", "TEXTAREA"].includes(active.tagName)) return;

      const q = questionById(s.ids[s.index]);
      if (!q) return;
      const maxOpts = optionList(q).length;

      if (e.key === "Enter") {
        e.preventDefault();
        if (s.submitted) nextQuestion();
        else submitAnswer();
        return;
      }

      if (!s.submitted && /^[1-9]$/.test(e.key)) {
        const idx = parseInt(e.key, 10) - 1;
        if (idx >= 0 && idx < maxOpts) {
          s.selected = idx;
          renderSession();
        }
        return;
      }

      if (s.submitted && e.key === "ArrowRight") {
        e.preventDefault();
        nextQuestion();
      }
    });
  }

  /* ---------------- Init ---------------- */
  function init() {
    initTheme();
    bindEvents();
    renderNav();
    if (!location.hash) {
      try {
        history.replaceState(null, "", "#home");
      } catch (e) {
        /* file:// may restrict history API */
      }
    }
    routePage();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
