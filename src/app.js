(() => {
  "use strict";

  const LESSONS = window.LESSONS || [];
  const HERO_IMG = window.HERO_IMG || "";
  const COURSE_IMAGES = window.COURSE_IMAGES || {};
  const UI_ICONS = window.UI_ICONS || {};
  const STORAGE_KEY = "cpp-academy-progress-v1";
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const icon = (name, cls = "") => `<svg class="ic${cls ? " " + cls : ""}" aria-hidden="true"><use href="#i-${name}"/></svg>`;

  const ACHIEVEMENTS = [
    { id: "first_day", icon: "启", name: "启程", desc: "第一次打开学习工作台", xp: 10 },
    { id: "first_run", icon: "跑", name: "第一次运行", desc: "成功运行第一段 C++ 代码", xp: 20 },
    { id: "exercise_master", icon: "练", name: "练习达人", desc: "第一次通过课后练习", xp: 30 },
    { id: "quiz_pass", icon: "测", name: "测验通关", desc: "第一次通过课程测验", xp: 30 },
    { id: "ai_chat", icon: "问", name: "对话助教", desc: "第一次向助教提问", xp: 10 },
    { id: "lesson_complete", icon: "课", name: "完成一课", desc: "完成第一门课程", xp: 50 },
    { id: "streak3", icon: "三", name: "连续三天", desc: "连续学习 3 天", xp: 30 },
    { id: "xp100", icon: "百", name: "百分成就", desc: "累计获得 100 XP", xp: 0 },
    { id: "all_lessons", icon: "通", name: "完成当前 6 课", desc: "完成全部课程", xp: 100 }
  ];

  const EDITOR_STYLES = [
    { id: "default", name: "默认" },
    { id: "vscode-dark", name: "VS Code Dark+" },
    { id: "one-dark", name: "One Dark" },
    { id: "monokai", name: "Monokai" },
    { id: "dracula", name: "Dracula" },
    { id: "solarized-light", name: "Solarized Light" },
    { id: "github-light", name: "GitHub Light" }
  ];

  const EXERCISE_TESTS = {
    l0: { stdin: "2026 17\n", includes: ["出生年份: 2009"] },
    l1: { stdin: "3661\n", includes: ["1 小时", "1 分", "1 秒"] },
    l2: { stdin: "", includes: ["FizzBuzz", "Fizz", "Buzz", "29"] },
    l3: { stdin: "", includes: ["2", "3", "5", "7", "11", "13", "17", "19", "23", "29"] },
    l4: { stdin: "", includes: ["5 4 3 2 1"] },
    l5: { stdin: "5\n88 92 75 100 60\n", includes: ["及格人数: 5", "90+"] }
  };

  const GREETING = "你好，这里是助教。\n\n可以解释当前代码、给实验提示、排查报错、安排复习。\n\n默认使用本地规则问答。"

  function todayStr(d = new Date()) {
    const x = new Date(d.getFullYear(), d.getMonth(), d.getDate());
    return `${x.getFullYear()}-${String(x.getMonth() + 1).padStart(2, "0")}-${String(x.getDate()).padStart(2, "0")}`;
  }
  function yesterdayStr() {
    const d = new Date();
    d.setDate(d.getDate() - 1);
    return todayStr(d);
  }
  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }
  function applyUiIcons() {
    const brand = $("#brandLogo");
    if (brand && UI_ICONS.brand) {
      brand.classList.add("has-img");
      brand.innerHTML = `<img src="${esc(UI_ICONS.brand)}" alt="C++ 随处学标志">`;
    }
    const avatar = $("#aiAvatar");
    if (avatar && UI_ICONS["ai-avatar"]) {
      avatar.classList.add("has-img");
      avatar.innerHTML = `<img src="${esc(UI_ICONS["ai-avatar"])}" alt="助教头像">`;
    }
  }
  function domId(prefix, name) { return prefix === "main" ? name : prefix + name[0].toUpperCase() + name.slice(1); }
  function stripAnsi(s) {
    return String(s || "").replace(/\x1b\[[0-9;]*[A-Za-z]/g, "").replace(/\r/g, "");
  }
  function defaultLessonProgress() {
    return {
      code: null, stdin: null, read: false, readXp: false, runs: 0, lastRunOk: false, runXp: false,
      exercisePassed: false, quiz: { answers: {}, best: 0, passed: false, attempts: 0, submitted: false },
      notes: "", questions: "", timeSpent: 0, lastVisited: null, completed: false, lectureScroll: 0
    };
  }
  function defaultState() {
    return {
      version: 1, xp: 0, streak: { count: 0, last: null }, achievements: [], activeDays: [],
      totalRuns: 0, totalCorrect: 0, totalQuestions: 0, weakTopics: [],
      activeLesson: (LESSONS[0] && LESSONS[0].id) || "l0", tab: "lecture",
      settings: { theme: "light", style: "default", sidebarClosed: false, dockClosed: false, ai: { enabled: false, baseUrl: "", apiKey: "", model: "gpt-4o-mini" } },
      dockTab: "assistant",
      lessons: {}, chat: []
    };
  }
  function mergeState(raw) {
    const base = defaultState();
    if (!raw || typeof raw !== "object") return base;
    const s = Object.assign({}, base, raw);
    s.settings = Object.assign({}, base.settings, raw.settings || {});
    s.settings.ai = Object.assign({}, base.settings.ai, (raw.settings && raw.settings.ai) || {});
    delete s.settings.image;
    s.streak = Object.assign({}, base.streak, raw.streak || {});
    s.achievements = (Array.isArray(raw.achievements) ? raw.achievements : []).filter(id => ACHIEVEMENTS.some(a => a.id === id));
    s.activeDays = Array.isArray(raw.activeDays) ? raw.activeDays : [];
    s.weakTopics = Array.isArray(raw.weakTopics) ? raw.weakTopics : [];
    s.chat = Array.isArray(raw.chat) ? raw.chat : [];
    s.lessons = raw.lessons && typeof raw.lessons === "object" ? raw.lessons : {};
    LESSONS.forEach(l => {
      const rawLesson = s.lessons[l.id] || {};
      const p = Object.assign(defaultLessonProgress(), rawLesson);
      const rawQuiz = rawLesson.quiz || {};
      p.quiz = Object.assign({ answers: {}, best: 0, passed: false, attempts: 0, submitted: false }, rawQuiz);
      p.quiz.answers = p.quiz.answers && typeof p.quiz.answers === "object" ? p.quiz.answers : {};
      if (typeof rawQuiz.submitted !== "boolean") p.quiz.submitted = Object.keys(p.quiz.answers).length > 0;
      p.lectureScroll = Number.isFinite(Number(p.lectureScroll)) && Number(p.lectureScroll) > 0 ? Math.round(Number(p.lectureScroll)) : 0;
      s.lessons[l.id] = p;
    });
    if (!s.lessons[s.activeLesson]) s.activeLesson = (LESSONS[0] && LESSONS[0].id) || "l0";
    if (!["lecture", "lab", "quiz", "notes"].includes(s.tab)) s.tab = "lecture";
    if (!["assistant", "lab", "notes"].includes(s.dockTab)) s.dockTab = "assistant";
    if (!EDITOR_STYLES.some(x => x.id === s.settings.style)) s.settings.style = "default";
    return s;
  }
  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return mergeState(raw ? JSON.parse(raw) : null);
    } catch (e) {
      return defaultState();
    }
  }
  let state = loadState();
  let aiBusy = false;
  let aiAbort = null;
  let quizReviewOnlyWrong = false;
  let aiNoteBusy = false;
  let saveTimer = null;

  function saveState() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (e) {}
  }
  function getP(id) {
    if (!state.lessons[id]) state.lessons[id] = defaultLessonProgress();
    return state.lessons[id];
  }
  function lessonById(id) { return LESSONS.find(l => l.id === id) || LESSONS[0]; }
  function quizPassNeed(l) { return Math.max(1, Math.ceil(l.quiz.length * 0.6)); }
  function currentLesson() { return lessonById(state.activeLesson); }
  function currentProgress() { return getP(state.activeLesson); }

  function toast(msg, type = "") {
    const wrap = $("#toastWrap");
    if (!wrap) return;
    const el = document.createElement("div");
    el.className = "toast " + type;
    el.textContent = msg;
    wrap.appendChild(el);
    setTimeout(() => { el.style.opacity = "0"; el.style.transform = "translateY(6px)"; el.style.transition = ".25s"; }, 2800);
    setTimeout(() => el.remove(), 3200);
  }

  function unlock(id) {
    if (state.achievements.includes(id)) return false;
    const a = ACHIEVEMENTS.find(x => x.id === id);
    if (!a) return false;
    state.achievements.push(id);
    toast(`成就：${a.name}`, "ok");
    if (a.xp) awardXp(a.xp, "成就奖励 · " + a.name, true);
    saveState();
    return true;
  }
  function awardXp(n, reason, silent = false) {
    if (!n) return;
    state.xp += n;
    if (!silent) toast(`+${n} XP · ${reason}`, "ok");
    if (state.xp >= 100) unlock("xp100");
    updateStatsUI();
    saveState();
  }
  function removeWeak(topic) {
    state.weakTopics = (state.weakTopics || []).filter(t => t !== topic);
  }
  function addWeak(topic) {
    if (!state.weakTopics) state.weakTopics = [];
    if (topic && !state.weakTopics.includes(topic)) state.weakTopics.push(topic);
  }

  function touchStreak() {
    const today = todayStr();
    if (!state.activeDays.includes(today)) state.activeDays.push(today);
    if (state.streak.last === today) {
      if (!state.streak.count) state.streak.count = 1;
    } else if (state.streak.last === yesterdayStr()) {
      state.streak.count = (state.streak.count || 0) + 1;
    } else {
      state.streak.count = 1;
    }
    state.streak.last = today;
    if (state.streak.count >= 3) unlock("streak3");
    saveState();
  }

  function calcLessonPct(l) {
    const p = getP(l.id);
    if (p.completed) return 100;
    let n = 0;
    if (p.read) n++;
    if (p.runs > 0) n++;
    if (p.exercisePassed) n++;
    if (p.quiz.passed) n++;
    return Math.round((n / 4) * 100);
  }
  function isComplete(l) {
    const p = getP(l.id);
    return p.read && p.runs > 0 && p.quiz.passed;
  }
  function checkCompletion(l) {
    const p = getP(l.id);
    if (p.completed) return;
    if (!isComplete(l)) return;
    p.completed = true;
    awardXp(50, "完成《" + l.title + "》");
    unlock("lesson_complete");
    if (LESSONS.every(x => getP(x.id).completed)) unlock("all_lessons");
    toast(`已完成《${l.title}》`, "ok");
    saveState();
    renderLessonNav();
  }
  function recommend() {
    const weak = state.weakTopics || [];
    if (weak.length) {
      const lesson = LESSONS.find(l => l.quiz.some(q => q.topic === weak[0])) || currentLesson();
      return `根据你的测验记录，建议先巩固「${weak.join("、")}」。回到《${lesson.num} ${lesson.title}》重读对应章节，再重做一次测验。`;
    }
    const incomplete = LESSONS.filter(l => !getP(l.id).completed);
    if (incomplete.length) {
      const l = incomplete[0];
      return `下一课：《${l.num} ${l.title}》—— ${l.subtitle}`;
    }
    return "六课都学完了。可以选一个熟悉的小程序，比如成绩统计器，自己补上平均分和排序。";
  }

  /* ===================== 运行器 ===================== */
  function runOffline(code, stdin) {
    const t0 = performance.now();
    if (!window.JSCPP || typeof window.JSCPP.run !== "function") {
      return { ok: false, output: "", error: "内置 JSCPP 引擎未加载。", code: -1, ms: 0, engine: "JSCPP" };
    }
    let out = "";
    let input = String(stdin == null ? "" : stdin);
    let drained = false;
    try {
      const rc = window.JSCPP.run(code, input, {
        stdio: {
          write(s) { out += String(s); },
          drain() { if (drained) return ""; drained = true; return input; }
        },
        maxTimeout: 3500
      });
      return { ok: Number(rc) === 0, output: out, error: "", code: Number(rc) || 0, ms: Math.round(performance.now() - t0), engine: "JSCPP 内置" };
    } catch (e) {
      let msg = String(e && e.message ? e.message : e);
      msg = stripAnsi(msg);
      if (/std::string|string|vector|struct|class|new|delete|reference|overload|Parsing Failure/i.test(msg)) {
        msg += "\n\n提示：JSCPP 只支持 C++ 子集。若代码使用了 string / vector / struct / class / new / 引用等完整 C++ 特性，请点「在线编译运行」运行。";
      }
      return { ok: false, output: out, error: msg, code: -1, ms: Math.round(performance.now() - t0), engine: "JSCPP 内置" };
    }
  }

  async function runOnline(code, stdin) {
    const t0 = performance.now();
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 30000);
    try {
      const body = {
        source: code,
        options: {
          userArguments: "-std=c++17 -O2",
          executeParameters: { args: "", stdin: String(stdin == null ? "" : stdin) },
          filters: { execute: true, binary: false, labels: false, directives: false, commentOnly: false, trim: false }
        }
      };
      const r = await fetch("https://godbolt.org/api/compiler/g122/compile", {
        method: "POST",
        headers: { "Content-Type": "application/json", "Accept": "application/json" },
        body: JSON.stringify(body),
        signal: ctrl.signal
      });
      const text = await r.text();
      let j;
      try { j = JSON.parse(text); } catch (e) { throw new Error("在线编译器返回了非 JSON 内容（HTTP " + r.status + "）"); }
      const build = j.buildResult || j;
      if (j.code !== 0 || !j.execResult) {
        const errs = []
          .concat(j.stderr || [])
          .concat(build.stderr || [])
          .concat(j.stdout || [])
          .map(x => (x && (x.text || x)) || "")
          .join("\n");
        return {
          ok: false, output: "", error: stripAnsi(errs || "编译失败（未返回详细错误）").slice(0, 3000),
          code: j.code, ms: Math.round(performance.now() - t0), engine: "g++ 12.2 (Godbolt)"
        };
      }
      const er = j.execResult;
      const stdout = (er.stdout || []).map(x => x.text || "").join("\n");
      const stderr = (er.stderr || []).map(x => x.text || "").join("\n");
      return {
        ok: er.code === 0 && !er.timedOut, output: stripAnsi(stdout),
        error: stripAnsi(stderr) || (er.timedOut ? "执行超时" : ""),
        code: er.code, ms: Math.round(er.execTime || (performance.now() - t0)), engine: "g++ 12.2 (Godbolt)"
      };
    } catch (e) {
      const msg = e && e.name === "AbortError" ? "在线编译超时（30 秒），请稍后重试或改用内置 JSCPP。" : "在线 g++ 调用失败：" + String(e && e.message ? e.message : e);
      return { ok: false, output: "", error: msg, code: -1, ms: Math.round(performance.now() - t0), engine: "g++ 12.2 (Godbolt)" };
    } finally {
      clearTimeout(timer);
    }
  }

  /* ===================== 渲染：导航与统计 ===================== */
  function updateStatsUI() {
    const xp = $("#xpChip");
    if (!xp) return;
    xp.innerHTML = `${icon("star")}<span>${state.xp} XP</span>`;
    const st = $("#streakChip");
    if (st) {
      st.title = `连续学习 ${state.streak.count || 0} 天`;
      st.innerHTML = `${icon("flame")}<span>${state.streak.count || 0} 天</span>`;
    }
    const done = LESSONS.filter(l => getP(l.id).completed).length;
    const pct = LESSONS.length ? Math.round((done / LESSONS.length) * 100) : 0;
    const ring = $("#sideRing");
    if (ring) { ring.style.setProperty("--p", pct); const s = $("#sideRingPct"); if (s) s.textContent = pct + "%"; }
    const sd = $("#sideDone"); if (sd) sd.textContent = done + "/" + LESSONS.length;
    const ss2 = $("#sideSummary"); if (ss2) ss2.textContent = `完成 ${done}/${LESSONS.length} 课`;
    const sx = $("#sideXp"); if (sx) sx.textContent = state.xp;
    const ss = $("#sideStreak"); if (ss) ss.textContent = (state.streak.count || 0) + " 天";
    renderLessonNav();
    renderProgressIndicators();
    renderTabStatuses();
  }

  function tabProgressFor(l, p) {
    return {
      lecture: p.read ? 100 : 0,
      lab: (p.runs > 0 ? 50 : 0) + (p.exercisePassed ? 50 : 0),
      quiz: l.quiz.length ? Math.round((p.quiz.best / l.quiz.length) * 100) : 0
    };
  }
  function tabStatusHtml(pct, title = "") {
    const v = Math.max(0, Math.min(100, Math.round(pct)));
    if (v >= 100) return `<span class="tab-status done" title="${title ? title + " · " : ""}已完成"><svg class="ic" aria-hidden="true"><use href="#i-check-circle"/></svg></span>`;
    if (v <= 0) return `<span class="tab-status todo" title="${title ? title + " · " : ""}未完成"><svg class="ic" aria-hidden="true"><use href="#i-circle"/></svg></span>`;
    return `<span class="tab-status ring" style="--p:${v}" title="${title ? title + " · " : ""}完成进度 ${v}%"><i>${v}%</i></span>`;
  }
  function renderTabStatuses() {
    const l = currentLesson();
    const p = currentProgress();
    const progress = tabProgressFor(l, p);
    $$(".tab-btn[data-tab]").forEach(btn => {
      const id = btn.dataset.tab;
      if (!(id in progress)) {
        const stale = btn.querySelector(".tab-status");
        if (stale) stale.remove();
        return;
      }
      const status = tabStatusHtml(progress[id], id === "quiz" && p.quiz.best ? `最好成绩 ${p.quiz.best}/${l.quiz.length}` : "");
      const existing = btn.querySelector(".tab-status");
      if (existing) existing.outerHTML = status;
      else btn.insertAdjacentHTML("beforeend", status);
    });
  }

  function renderProgressIndicators() {
    const l = currentLesson(), p = currentProgress();
    const strip = $(".hero-progress-strip");
    if (strip) {
      const checks = (ok, text) => `<span class="${ok ? "ok" : ""}">${ok ? "✓" : "○"} ${text}</span>`;
      strip.innerHTML = `${checks(p.read, "已读")}${checks(p.runs > 0, "已运行")}${checks(p.exercisePassed, "练习")}${checks(p.quiz.passed, "测验")}`;
    }
    const list = $("#lessonChecklist");
    if (list) {
      const check = (ok, text) => `<div class="check-row"><span style="color:${ok ? "var(--green)" : "var(--faint)"}">${ok ? "✓" : "○"}</span><span>${text}</span></div>`;
      list.innerHTML = `${check(p.read, "已读讲义")}${check(p.runs > 0, "成功运行一次代码")}${check(p.exercisePassed, "通过课后练习（可选，但推荐）")}${check(p.quiz.passed, `通过测验（${p.quiz.best}/${l.quiz.length}，至少答对 ${quizPassNeed(l)} 题）`)}`;
    }
  }

  function renderLessonNav() {
    const nav = $("#lessonNav");
    if (!nav) return;
    const groups = [
      { title: "基础", ids: ["l0", "l1", "l2", "l3"] },
      { title: "进阶", ids: ["l4", "l5"] }
    ];
    nav.innerHTML = groups.map(g => {
      const items = g.ids.map(id => {
        const l = LESSONS.find(x => x.id === id);
        if (!l) return "";
        const p = getP(l.id);
        const pct = calcLessonPct(l);
        const status = p.completed ? "已完成" : p.quiz.passed ? "测验已过" : p.read ? "已读讲义" : p.runs ? "已开始实验" : "未开始";
        return `<button class="lesson-item ${l.id === state.activeLesson ? "active" : ""} ${p.completed ? "done" : ""}" data-lesson="${esc(l.id)}">
          <span class="lesson-num">${esc(l.num)}</span>
          <span class="lesson-meta"><b>${esc(l.title)}</b><span>${pct}% · ${status}</span></span>
          <span class="lesson-check">${p.completed ? "✓" : ""}</span>
        </button>`;
      }).join("");
      return `<div class="side-group-title">${g.title}</div>${items}`;
    }).join("");
  }

  function renderTopStats() {
    const l = currentLesson();
    const crumb = $("#crumbTitle");
    if (crumb) crumb.textContent = `${l.num} · ${l.title}`;
    updateStatsUI();
  }

  /* ===================== 渲染：课程内容 ===================== */
  function renderAll() {
    applyTheme();
    renderTopStats();
    renderContent();
    renderAIMessages();
  }

  function blocksHtml(blocks) {
    return (blocks || []).map(b => {
      if (b.type === "p") return `<div class="prose"><p>${b.html || ""}</p></div>`;
      if (b.type === "tip") return `<div class="callout tip">${b.html || ""}</div>`;
      if (b.type === "list") {
        return `<ul class="lecture-list">${(b.items || []).map(li => `<li>${li}</li>`).join("")}</ul>`;
      }
      if (b.type === "code") {
        const isPy = b.lang === "python";
        return `<div class="code-block ${isPy ? "python" : ""}">
          <div class="code-head"><span class="lang">${esc(b.lang || "cpp")}</span>
          <div class="code-head-actions">
            <button class="mini-btn" data-action="copy-code" data-code="${esc(b.code)}" title="复制代码" aria-label="复制代码">${icon("copy")}</button>
            <button class="mini-btn" data-action="open-code" data-code="${esc(b.code)}" title="在实验室运行" aria-label="在实验室运行">${icon("play")}</button>
          </div></div>
          <pre>${esc(b.code)}</pre>
        </div>`;
      }
      return "";
    }).join("");
  }

  function lectureHtml(l, p) {
    const compare = (l.pythonCompare || []).map(row => `<tr>
      <td>${esc(row.concept)}</td>
      <td><code>${esc(row.python)}</code></td>
      <td class="cpp-col"><code>${esc(row.cpp)}</code></td>
      <td>${esc(row.note)}</td>
    </tr>`).join("");
    const sections = (l.sections || []).map(sec => `<div class="section-block card">
      <h3>${esc(sec.title)}</h3>${blocksHtml(sec.blocks)}
    </div>`).join("");
    const sheetList = l.cheatsheet || [];
    const sheet = sheetList.length ? `<div class="card soft cheatsheet">
        <h3>本课速查卡</h3>
        ${l.takeaway ? `<p class="cheat-takeaway"><b>一句话记住：</b>${esc(l.takeaway)}</p>` : ""}
        <div class="cheat-grid">${sheetList.map(c => `<div class="code-block cheat-item"><div class="code-head"><span class="lang">${esc(c.title)}</span><div class="code-head-actions"><button class="mini-btn" data-action="copy-code" data-code="${esc(c.code)}" title="复制代码" aria-label="复制代码">${icon("copy")}</button></div></div><pre>${esc(c.code)}</pre></div>`).join("")}</div>
      </div>` : "";
    const selfCheck = l.selfCheck || [];
    const selfCheckHtml = selfCheck.length ? `<div class="card soft selfcheck">
        <h3>自测：能答出这 ${selfCheck.length} 题吗？</h3>
        <ol class="selfcheck-list">${selfCheck.map(item => `<li><div class="selfcheck-q">${esc(item.q)}</div><details class="selfcheck-a"><summary>查看答案</summary><p>${esc(item.a)}</p></details></li>`).join("")}</ol>
      </div>` : "";
    const check = (ok, text) => `<div class="check-row"><span style="color:${ok ? "var(--green)" : "var(--faint)"}">${ok ? "✓" : "○"}</span><span>${text}</span></div>`;
    return `<div class="card soft">
        <h3>概念示意图</h3><div style="max-width:720px;margin:auto">${l.heroSvg || ""}</div></div><div class="card soft"><h3>本课目标</h3>
        <ul class="obj-list">${(l.objectives || []).map(o => `<li>${esc(o)}</li>`).join("")}</ul>
      </div>
      <div class="card">
        <h3>Python 与 C++ 对照</h3>
        <table class="compare-table">
          <thead><tr><th>概念</th><th>Python</th><th class="cpp-col">C++<span class="cpp-tag">重点</span></th><th>说明</th></tr></thead>
          <tbody>${compare}</tbody>
        </table>
      </div>
      ${sections}
      ${sheet}
      ${selfCheckHtml}
      <div class="card soft">
        <h3>本课进度</h3>
        <div id="lessonChecklist" style="display:grid;gap:7px;margin-bottom:12px">
          ${check(p.read, "已读讲义")}
          ${check(p.runs > 0, "成功运行一次代码")}
          ${check(p.exercisePassed, "通过课后练习（可选，但推荐）")}
          ${check(p.quiz.passed, `通过测验（${p.quiz.best}/${l.quiz.length}，至少答对 ${quizPassNeed(l)} 题）`)}
        </div>
        <div class="lesson-actions">
          <button class="btn ${p.read ? "green" : "primary"}" data-action="mark-read" title="${p.read ? "已读讲义" : "标记讲义已读 (+5 XP)"}">${icon(p.read ? "check" : "book")}${p.read ? "已读" : "标记已读"}</button>
          <button class="btn" data-action="goto-lab" title="去实验室运行">${icon("terminal")}实验室</button>
          <button class="btn" data-action="goto-quiz" title="去做测验">${icon("help")}测验</button>
          ${l.next ? `<button class="btn accent" data-action="next-lesson" title="下一课">下一课${icon("arrow-right")}</button>` : `<button class="btn accent" data-action="open-dashboard" title="查看学习报告">${icon("chart")}报告</button>`}
        </div>
      </div>`;
  }

  function labHtml(l, p, prefix = "main") {
    const code = p.code != null ? p.code : l.lab.starter;
    const stdin = p.stdin != null ? p.stdin : l.lab.stdin;
    const test = EXERCISE_TESTS[l.id];
    const id = n => domId(prefix, n);
    const hints = (l.lab.hints || []).map((h, i) => `<div class="hint-item"><b>提示 ${i + 1}</b>${esc(h)}</div>`).join("");
    const steps = (l.exercise.steps || []).map(s => `<li>${esc(s)}</li>`).join("");
    return `<div class="card lab-card">
      <div class="lab-head">
        <div>
          <h3>${esc(l.lab.title)}</h3>
          <p>${esc(l.lab.desc)}</p>
        </div>
        <span class="engine-badge" id="${id("engineBadge")}">JSCPP · 离线</span>
      </div>
      <div class="hint-item" style="margin-top:10px"><b>期望输出</b>${esc(l.lab.expected || "").replace(/\n/g, "<br>")}</div>
      <div class="editor-shell" style="margin-top:12px">
        <div class="editor-toolbar">
          <span class="editor-tab">main.cpp</span>
          <span class="spacer"></span>
          <button class="tool-btn run" data-action="run-offline" title="离线运行">${icon("play")}运行</button>
          <button class="tool-btn online" data-action="run-online" title="在线编译运行">${icon("globe")}在线</button>
          ${l.lab.onlineCode ? `<button class="tool-btn" data-action="load-online" title="加载完整版">${icon("sparkles")}完整版</button>` : ""}
          <button class="tool-btn" data-action="reset-code" title="重置代码" aria-label="重置代码">${icon("rotate")}</button>
          <button class="tool-btn" data-action="copy-editor" title="复制代码" aria-label="复制代码">${icon("copy")}</button>
        </div>
        <div class="editor-area">
          <pre class="line-numbers" id="${id("lineNumbers")}">1</pre>
          <textarea id="${id("codeEditor")}" spellcheck="false" autocomplete="off" autocapitalize="off">${esc(code)}</textarea>
        </div>
      </div>
      <div class="io-grid" style="margin-top:12px">
        <div class="io-card">
          <label>标准输入 stdin <span>每行一个输入 / 空格分隔</span></label>
          <textarea id="${id("stdinInput")}" spellcheck="false" placeholder="输入">${esc(stdin)}</textarea>
        </div>
        <div class="output-card">
          <div class="output-head"><span>运行输出</span><span class="out-status" id="${id("outStatus")}">等待运行</span></div>
          <div class="output-terminal" id="${id("outputTerminal")}"><span class="dim">点击运行查看输出。</span></div>
          <div class="output-meta" id="${id("outputMeta")}"></div>
        </div>
      </div>
      <div class="card exercise-card" style="margin:14px 0 0;background:var(--panel-2)">
        <h3>${esc(l.exercise.title)}</h3>
        <p class="exercise-prompt">${esc(l.exercise.prompt)}</p>
        <ol class="steps">${steps}</ol>
        <div class="hints-box">${hints}</div>
        ${test ? `<div class="notes-tip">自动检查仅覆盖当前样例，不代表所有输入均正确。测试输入 <code>${esc(test.stdin || "（无）")}</code></div>` : ""}
        <div class="exercise-actions">
          <button class="btn primary small" data-action="check-exercise" title="检查练习">${icon("check")}检查</button>
          <button class="btn small" data-action="show-solution" title="显示 / 隐藏答案">${icon("eye")}答案</button>
          <button class="btn small" data-action="load-solution" title="加载参考答案">${icon("download")}参考</button>
        </div>
        <div class="pass-banner ${p.exercisePassed ? "show" : ""}" id="${id("passBanner")}">本次样例检查已通过</div>
        <div class="solution-box" id="${id("solutionBox")}">
          <div class="code-block"><div class="code-head"><span class="lang">cpp · 参考答案</span><div class="code-head-actions"><button class="mini-btn" data-action="copy-code" data-code="${esc(l.exercise.solution)}" title="复制代码" aria-label="复制代码">${icon("copy")}</button></div></div><pre>${esc(l.exercise.solution)}</pre></div>
        </div>
      </div>
    </div>`;
  }

  function quizHtml(l, p) {
    const answers = p.quiz.answers || {};
    const passNeed = quizPassNeed(l);
    const total = l.quiz.length;
    const answered = l.quiz.filter((q, i) => answers[i] !== undefined).length;
    const allAnswered = answered === total;
    const submitted = !!p.quiz.submitted;
    const correct = l.quiz.reduce((n, q, i) => n + (answers[i] === q.answer ? 1 : 0), 0);
    const pass = correct >= passNeed;
    let result = "";
    if (submitted) {
      result = `<div class="quiz-result show ${pass ? "pass" : "fail"}">
        <b>${pass ? "测验通过" : "还差一点"}</b>
        <span>答对 ${correct} / ${total} 题（通过线 ${passNeed} 题）。${pass ? (l.next ? "可以进入下一课。" : "这是最后一课。") : "点击「纠错」查看错题解析，复习后再点「再测」。"}</span>
      </div>`;
    }
    const qs = l.quiz.map((q, i) => {
      const chosen = answers[i];
      const opts = q.options.map((opt, oi) => {
        let cls = "";
        if (submitted) {
          if (oi === q.answer) cls = "correct";
          else if (oi === chosen) cls = "wrong";
        }
        if (oi === chosen) cls += " selected";
        return `<button class="option ${cls}" data-action="answer" data-q="${i}" data-opt="${oi}" ${submitted ? "disabled" : ""}>
          <span class="letter">${String.fromCharCode(65 + oi)}</span><span>${esc(opt)}</span>
        </button>`;
      }).join("");
      const explain = submitted ? `<b>${chosen === q.answer ? "✓ 回答正确" : "✗ 回答错误"}</b> 正确答案是 ${String.fromCharCode(65 + q.answer)}。${esc(q.explain)}` : "";
      return `<div class="quiz-q">
        <div class="q-title"><span class="q-num">${i + 1}</span>${esc(q.q)}<span class="q-topic">${esc(q.topic)}</span></div>
        <div class="options">${opts}</div>
        <div class="explain ${submitted ? "show" : ""}">${explain}</div>
      </div>`;
    }).join("");
    const weak = submitted ? [...new Set(l.quiz.filter((q, i) => answers[i] !== q.answer).map(q => q.topic))] : [];
    const actions = submitted
      ? `<button class="btn small" data-action="quiz-result" title="查看测验结果">${icon("chart")}结果</button>
         <button class="btn small" data-action="quiz-review" title="查看纠错解析">${icon("eye")}纠错</button>
         <button class="btn small" data-action="reset-quiz" title="再测一次">${icon("rotate")}再测</button>`
      : `<button class="btn primary small" data-action="submit-quiz" ${allAnswered ? "" : "disabled"} title="${allAnswered ? "交卷并一次性检查结果" : "答完全部题目后才能交卷"}">${icon("check")}交卷检查</button>
         <button class="btn small" data-action="reset-quiz" title="清空已选答案">${icon("rotate")}清空</button>`;
    return `<div class="quiz-head">
        <div><h3>本课测验</h3><div class="quiz-score">最好成绩：<b>${p.quiz.best}/${total}</b> · 答对 ${passNeed} 题即可通过 · ${submitted ? "已交卷" : `已答 ${answered}/${total}`}</div></div>
        <div class="quiz-head-actions">${actions}</div>
      </div>
      ${submitted ? result : `<div class="quiz-mode-tip">${icon("bulb")}<span>一次性测验：全部选完后统一交卷检查，交卷前可修改，交卷后锁定答案。</span></div>`}
      ${qs}
      <div class="card soft">
        <h3>测验诊断</h3>
        ${submitted ? (weak.length ? `<div class="notes-tip">还需要巩固的知识点：</div><div class="weak-tags">${weak.map(t => `<span class="weak-tag">${esc(t)}</span>`).join("")}</div>` : `<div class="notes-tip">全部答对。</div>`) : `<div class="notes-tip">交卷后这里会显示需要复习的知识点。</div>`}
        <div class="lesson-actions"><button class="btn" data-action="goto-lecture" title="回讲义复习">${icon("arrow-left")}复习</button>${l.next ? `<button class="btn accent" data-action="next-lesson" title="下一课">下一课${icon("arrow-right")}</button>` : ""}</div>
      </div>`;
  }

  function notesHtml(l, p, prefix = "main") {
    const id = n => domId(prefix, n);
    const wrongTopics = p.quiz.submitted ? [...new Set(l.quiz.filter((q, i) => p.quiz.answers[i] !== q.answer).map(q => q.topic))] : [];
    return `<div class="card">
      <h3>学习笔记</h3>
      <p class="notes-tip">自动保存在本机浏览器。</p>
      <div class="notes-ai-bar">
        <button class="btn small primary" data-action="ai-note-summary" title="让 AI 总结当前课程并追加到笔记">${icon("sparkles")}AI 总结到笔记</button>
        <button class="btn small" data-action="ai-note-rewrite" title="让 AI 整理并改写现有笔记">${icon("pencil")}AI 整理笔记</button>
        <span class="notes-ai-status" id="${id("noteAiStatus")}"></span>
      </div>
      <div class="notes-grid">
        <div>
          <label class="small muted">我的笔记</label>
          <textarea class="note-area" id="${id("noteInput")}" placeholder="知识点、代码模板、易错点">${esc(p.notes || "")}</textarea>
        </div>
        <div>
          <label class="small muted">疑问</label>
          <textarea class="note-area" id="${id("questionInput")}" placeholder="记下不懂的问题">${esc(p.questions || "")}</textarea>
          <p class="notes-tip">可以到右侧助教提问。</p>
        </div>
      </div>
    </div>
    <div class="card soft">
      <h3>本课薄弱点</h3>
      ${wrongTopics.length ? `<div class="weak-tags">${wrongTopics.map(t => `<span class="weak-tag">${esc(t)}</span>`).join("")}</div>` : `<p class="notes-tip">暂无错题。</p>`}
      <div class="lesson-actions"><button class="btn" data-action="goto-quiz" title="去做测验">${icon("help")}测验</button><button class="btn" data-action="open-dashboard" title="查看学习报告">${icon("chart")}报告</button></div>
    </div>`;
  }

  function renderTab(l, p) {
    if (state.tab === "lab") return labHtml(l, p);
    if (state.tab === "quiz") return quizHtml(l, p);
    if (state.tab === "notes") return notesHtml(l, p);
    return lectureHtml(l, p);
  }

  function renderContent() {
    const host = $("#content");
    if (!host) return;
    const l = currentLesson();
    const p = currentProgress();
    const art = `<img src="${COURSE_IMAGES[l.id] || HERO_IMG}" alt="${esc(l.title)}课程插图">`;
    const checks = (ok, text) => `<span class="${ok ? "ok" : ""}">${ok ? "✓" : "○"} ${text}</span>`;
    const tabProgress = tabProgressFor(l, p);
    const tabs = [
      ["lecture", "讲义", "book"], ["lab", "实验", "terminal"], ["quiz", "测验", "help"], ["notes", "笔记", "pencil"]
    ].map(([id, label, ic]) => `<button class="tab-btn ${state.tab === id ? "active" : ""}" data-action="tab" data-tab="${id}">${icon(ic)}${label}${id in tabProgress ? tabStatusHtml(tabProgress[id], id === "quiz" && p.quiz.best ? `最好成绩 ${p.quiz.best}/${l.quiz.length}` : "") : ""}</button>`).join("");

    host.innerHTML = `
      <section class="lesson-hero" style="--accent:${l.accent || "#5b8cff"}">
        <div class="hero-copy">
          <div class="hero-kicker">
            <span class="tag accent">第 ${esc(l.num)} 课</span>
            <span class="tag">${esc(l.level || "基础")}</span>
            ${(l.tags || []).map(t => `<span class="tag">${esc(t)}</span>`).join("")}
          </div>
          <h2>${esc(l.title)}</h2>
          <p class="sub">${esc(l.subtitle)}</p>
          <div class="hero-meta">
            <span>${esc(l.day || "第 1 天")} · ${esc(l.duration || "45 分钟")}</span>
            <span>${l.sections.length} 个章节</span>
            <span>1 个实验</span>
            <span>${l.quiz.length} 道测验</span>
            <span>先修：${esc(l.prereq || "无")}</span>
          </div>
          <ul class="hero-objectives">${(l.objectives || []).map(o => `<li>${esc(o)}</li>`).join("")}</ul>
          <div class="hero-progress-strip">
            ${checks(p.read, "已读")}
            ${checks(p.runs > 0, "已运行")}
            ${checks(p.exercisePassed, "练习")}
            ${checks(p.quiz.passed, "测验")}
          </div>
        </div>
        <div class="hero-art">
          <div class="hero-art-inner" id="heroArt">${art}</div>
        </div>
      </section>
      <div class="tabs">${tabs}</div>
      <div id="tabBody">${renderTab(l, p)}</div>
    `;
    renderDock();
    attachTabListeners("main");
    if (p.lastRunResult) setOutput(p.lastRunResult);
    updateBackTopButton();
  }

  function attachTabListeners(prefix = "main") {
    const id = n => domId(prefix,n), opposite = prefix === "main" ? "dock" : "main";
    function bind(name, field, lines=false) {
      const el = $("#"+id(name)); if (!el) return;
      const number = node => { const ln=$("#"+domId(node.id.startsWith("dock")?"dock":"main","lineNumbers")); if(ln) { ln.textContent=Array.from({length:node.value.split("\n").length},(_,i)=>i+1).join("\n"); ln.scrollTop=node.scrollTop; } };
      const sync = () => { currentProgress()[field]=el.value; const other=$("#"+domId(opposite,name)); if(other) {other.value=el.value;if(lines)number(other);} if(lines)number(el); saveState(); };
      el.addEventListener("input",sync);
      if(lines) {
        number(el); el.addEventListener("scroll",()=>number(el));
        el.addEventListener("keydown",e=>{ if(e.key==="Tab"){e.preventDefault();const a=el.selectionStart,b=el.selectionEnd;el.value=el.value.slice(0,a)+"    "+el.value.slice(b);el.selectionStart=el.selectionEnd=a+4;sync();} if((e.ctrlKey||e.metaKey)&&e.key==="Enter"){e.preventDefault();doRun(false);} });
      }
    }
    bind("codeEditor","code",true); bind("stdinInput","stdin"); bind("noteInput","notes"); bind("questionInput","questions");
  }

  function saveEditorSoon() {
    clearTimeout(saveTimer);
    saveTimer = setTimeout(saveEditor, 250);
  }
  function activeEditor() {
    const dock = $("#dockCodeEditor");
    const main = $("#codeEditor");
    const dockOpen = state.dockTab === "lab" && !!dock && !document.body.classList.contains("dock-closed") && !(isDockOverlay() && !document.body.classList.contains("ai-open"));
    if (dockOpen) return dock;
    return main || null;
  }
  function editorPrefix(ta) { return ta && ta.id === "dockCodeEditor" ? "dock" : "main"; }
  function editorStdin(ta) { return $("#" + domId(editorPrefix(ta), "stdinInput")); }
  function saveEditor() {
    const ta = activeEditor();
    if (!ta) return;
    const p = currentProgress();
    p.code = ta.value;
    const st = editorStdin(ta);
    if (st) p.stdin = st.value;
    saveState();
  }
  function saveEditorIfNeeded() {
    if (activeEditor()) saveEditor();
    clearTimeout(saveTimer);
  }

  function renderDock() {
    const l = currentLesson(), p = currentProgress();
    const dockTab = ["assistant", "lab", "notes"].includes(state.dockTab) ? state.dockTab : "assistant";
    $$(".dock-tab").forEach(btn => {
      const active = btn.dataset.dock === dockTab;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-selected", active ? "true" : "false");
    });
    const a = $("#dockAssistant"), lab = $("#dockLab"), notes = $("#dockNotes");
    if (!a || !lab || !notes) return;
    a.hidden = dockTab !== "assistant";
    lab.hidden = dockTab !== "lab";
    notes.hidden = dockTab !== "notes";
    if (dockTab === "lab") { lab.innerHTML = labHtml(l, p, "dock"); attachTabListeners("dock"); }
    else if (dockTab === "notes") { notes.innerHTML = notesHtml(l, p, "dock"); attachTabListeners("dock"); }
  }

  /* ===================== 实验室操作 ===================== */
  function setOutput(res) {
    const setStatus = (id) => { const el = $("#" + id); if (!el) return; el.textContent = res.ok ? "运行成功" : "运行失败"; el.className = "out-status " + (res.ok ? "ok" : "err"); };
    setStatus("outStatus"); setStatus("dockOutStatus");
    const setTerm = (id) => {
      const term = $("#" + id); if (!term) return;
      let html = "";
      if (res.output) html += esc(res.output);
      if (res.error) html += (html ? "\n" : "") + `<span class="err-text">${esc(res.error)}</span>`;
      if (!html) html = `<span class="dim">（程序没有输出）</span>`;
      term.innerHTML = html; term.scrollTop = term.scrollHeight;
    };
    setTerm("outputTerminal"); setTerm("dockOutputTerminal");
    const setMeta = (id) => { const el = $("#" + id); if (el) el.textContent = `${res.engine || ""} · 返回码 ${res.code} · 耗时 ${res.ms} ms`; };
    setMeta("outputMeta"); setMeta("dockOutputMeta");
    const setBadge = (id) => { const el = $("#" + id); if (el) el.textContent = res.ok ? (res.engine || "运行完成") : (res.engine || "运行失败"); };
    setBadge("engineBadge"); setBadge("dockEngineBadge");
  }
  function recordRunSuccess(l, p) {
    p.runs++;
    p.lastRunOk = true;
    state.totalRuns++;
    if (!p.runXp) { p.runXp = true; awardXp(10, "首次成功运行"); }
    unlock("first_run");
    checkCompletion(l);
    saveState();
    updateStatsUI();
  }

  function doRun(online) {
    const ta = activeEditor();
    if (!ta) return;
    saveEditor();
    const l = currentLesson();
    const p = currentProgress();
    const code = ta.value;
    const stdin = (editorStdin(ta) && editorStdin(ta).value) || "";
    $$("#outStatus, #dockOutStatus").forEach(el => { el.textContent = online ? "在线编译运行中…" : "运行中…"; el.className = "out-status"; });
    $$("#outputTerminal, #dockOutputTerminal").forEach(el => { el.innerHTML = `<span class="dim">${online ? "正在请求在线编译运行…" : "JSCPP 执行中…"}</span>`; });
    const finish = res => {
      p.lastRunResult = res;
      saveState();
      if (currentLesson().id === l.id) setOutput(res);
      if (res.ok) {
        recordRunSuccess(l, p);
        toast(`运行成功 · ${res.ms} ms`, "ok");
      } else {
        p.lastRunOk = false;
        saveState();
        toast(online ? "在线编译失败，请查看输出" : "运行失败，请查看输出", "err");
      }
    };
    if (online) {
      runOnline(code, stdin).then(finish);
    } else {
      setTimeout(() => finish(runOffline(code, stdin)), 20);
    }
  }

  function checkExercise() {
    const ta = activeEditor();
    const l = currentLesson();
    const p = currentProgress();
    if (!ta) return;
    saveEditor();
    const test = EXERCISE_TESTS[l.id];
    if (!test) { toast("本课暂无自动检查规则", "warn"); return; }
    const res = runOffline(ta.value, test.stdin);
    if (!res.ok) {
      setOutput(res);
      toast("代码没有成功运行，先看输出里的错误信息", "err");
      return;
    }
    const missing = test.includes.filter(k => !res.output.includes(k));
    if (!missing.length) {
      $$("#passBanner, #dockPassBanner").forEach(banner => banner.classList.add("show"));
      if (!p.exercisePassed) {
        p.exercisePassed = true;
        awardXp(20, "通过课后练习");
        unlock("exercise_master");
        checkCompletion(l);
      }
      saveState(); updateStatsUI();
      toast("本次样例检查通过，请再测边界输入", "ok");
      setOutput(res);
    } else {
      toast("输出还不完整，缺少：" + missing.join("、"), "warn");
      setOutput({ ok: false, output: res.output, error: "检查未通过：输出中缺少 " + missing.join("、") + "\n请对照题目要求修改代码。", code: res.code, ms: res.ms, engine: res.engine });
    }
  }

  /* ===================== 测验操作 ===================== */
  function quizSummary(l, p) {
    const answers = p.quiz.answers || {};
    const correct = l.quiz.reduce((n, q, i) => n + (answers[i] === q.answer ? 1 : 0), 0);
    const pass = correct >= quizPassNeed(l);
    const wrong = l.quiz.map((q, i) => ({ q, i, chosen: answers[i] })).filter(x => x.chosen !== x.q.answer);
    return { answers, correct, pass, wrong };
  }
  function answerQuiz(qi, oi) {
    const l = currentLesson();
    const p = currentProgress();
    if (p.quiz.submitted) return;
    if (!l.quiz[qi] || oi < 0 || oi >= l.quiz[qi].options.length) return;
    p.quiz.answers[qi] = oi;
    saveState();
    renderContent();
  }
  function submitQuiz() {
    const l = currentLesson();
    const p = currentProgress();
    if (p.quiz.submitted) return;
    const total = l.quiz.length;
    const answered = l.quiz.filter((q, i) => p.quiz.answers[i] !== undefined).length;
    if (answered < total) {
      toast(`还有 ${total - answered} 题未作答`, "warn");
      return;
    }
    const sum = quizSummary(l, p);
    const wrongTopics = [...new Set(sum.wrong.map(x => x.q.topic))];
    const correctTopics = [...new Set(l.quiz.filter((q, i) => p.quiz.answers[i] === q.answer).map(q => q.topic))];
    state.totalQuestions += total;
    state.totalCorrect += sum.correct;
    wrongTopics.forEach(addWeak);
    correctTopics.filter(t => !wrongTopics.includes(t)).forEach(removeWeak);
    p.quiz.attempts++;
    if (sum.correct > p.quiz.best) p.quiz.best = sum.correct;
    p.quiz.submitted = true;
    const firstPass = sum.pass && !p.quiz.passed;
    if (firstPass) {
      p.quiz.passed = true;
      awardXp(30, "通过《" + l.title + "》测验");
      unlock("quiz_pass");
      checkCompletion(l);
    }
    saveState();
    updateStatsUI();
    renderContent();
    openQuizResultModal(l, p, { firstPass });
  }
  function openQuizResultModal(l = currentLesson(), p = currentProgress(), extra = {}) {
    if (!p.quiz.submitted) return;
    const total = l.quiz.length;
    const sum = quizSummary(l, p);
    const pct = Math.round((sum.correct / total) * 100);
    const passNeed = quizPassNeed(l);
    const weak = [...new Set(sum.wrong.map(x => x.q.topic))];
    const html = `<div class="quiz-result-hero ${sum.pass ? "pass" : "fail"}">
        <div class="quiz-ring" style="--p:${pct}"><b>${pct}%</b><span>${sum.correct}/${total}</span></div>
        <div class="quiz-result-copy">
          <h3>${sum.pass ? "测验通过" : "还差一点"}</h3>
          <p>答对 ${sum.correct} / ${total} 题，通过线 ${passNeed} 题。${extra.firstPass ? "首次通过，获得 30 XP。" : ""}</p>
          ${weak.length ? `<div class="weak-tags">${weak.map(t => `<span class="weak-tag">${esc(t)}</span>`).join("")}</div>` : `<p class="quiz-result-perfect">全部答对，没有薄弱知识点。</p>`}
        </div>
      </div>
      ${sum.wrong.length ? `<div class="quiz-result-wrong"><b>错题 ${sum.wrong.length} 道</b><ol>${sum.wrong.map(x => `<li><span>第 ${x.i + 1} 题</span>${esc(x.q.q)}</li>`).join("")}</ol></div>` : ""}
      <div class="modal-actions">
        ${sum.wrong.length ? `<button class="btn primary small" data-action="quiz-review">${icon("eye")}查看纠错</button>` : ""}
        <button class="btn small" data-action="reset-quiz">${icon("rotate")}再测一次</button>
        <button class="btn small" data-action="close-modal">${icon("x")}关闭</button>
      </div>`;
    openModal("测验结果", html);
  }
  function openQuizReviewModal() {
    const l = currentLesson();
    const p = currentProgress();
    if (!p.quiz.submitted) return;
    const sum = quizSummary(l, p);
    const all = l.quiz.map((q, i) => ({ q, i, chosen: sum.answers[i] }));
    const items = quizReviewOnlyWrong && sum.wrong.length ? sum.wrong : all;
    const rows = items.map(({ q, i, chosen }) => {
      const ok = chosen === q.answer;
      return `<div class="review-item ${ok ? "ok" : "wrong"}">
        <div class="review-head"><span class="q-num">${i + 1}</span><b>${esc(q.q)}</b><span class="review-badge">${ok ? "✓ 正确" : "✗ 错误"}</span></div>
        <div class="review-answers">
          <span>你的答案：${chosen !== undefined ? `${String.fromCharCode(65 + chosen)}. ${esc(q.options[chosen])}` : "未作答"}</span>
          <span>正确答案：${String.fromCharCode(65 + q.answer)}. ${esc(q.options[q.answer])}</span>
        </div>
        <div class="review-explain">${esc(q.explain)}</div>
      </div>`;
    }).join("");
    const html = `<div class="review-top">
        <span>答对 ${sum.correct}/${l.quiz.length} · 错题 ${sum.wrong.length} 道</span>
        <label class="check-row review-filter"><input type="checkbox" id="quizReviewOnlyWrong" ${quizReviewOnlyWrong ? "checked" : ""} ${sum.wrong.length ? "" : "disabled"}> 只看错题</label>
      </div>
      <div class="review-list">${rows || `<p class="notes-tip">全部答对，没有错题。</p>`}</div>
      <div class="modal-actions">
        <button class="btn small" data-action="quiz-result">${icon("chart")}查看结果</button>
        <button class="btn primary small" data-action="reset-quiz">${icon("rotate")}再测一次</button>
        <button class="btn small" data-action="close-modal">${icon("x")}关闭</button>
      </div>`;
    openModal("纠错解析", html);
    const filter = $("#quizReviewOnlyWrong");
    if (filter) filter.addEventListener("change", () => { quizReviewOnlyWrong = filter.checked; openQuizReviewModal(); });
  }
  function resetQuiz() {
    const l = currentLesson();
    const p = currentProgress();
    p.quiz.answers = {};
    p.quiz.submitted = false;
    quizReviewOnlyWrong = false;
    saveState();
    closeModal();
    renderContent();
    toast("已重置本课测验，可以重新作答", "");
  }

  /* ===================== AI 笔记 ===================== */
  function syncNoteInputs() {
    const p = currentProgress();
    const note = $("#noteInput");
    if (note) note.value = p.notes || "";
    const dockNote = $("#dockNoteInput");
    if (dockNote) dockNote.value = p.notes || "";
  }
  function localLessonSummary(l, p) {
    const lines = [`## ${l.num} ${l.title} · 学习总结`, "", "### 本课要点"];
    (l.objectives || []).forEach(o => lines.push(`- ${o}`));
    if (l.takeaway) lines.push("", "### 一句话记住", l.takeaway);
    if (l.cheatsheet && l.cheatsheet.length) {
      lines.push("", "### 速查卡");
      l.cheatsheet.forEach(c => lines.push(`- **${c.title}**`, "", "```cpp", String(c.code || ""), "```", ""));
    }
    if (p.quiz.submitted) {
      const weak = [...new Set(l.quiz.filter((q, i) => p.quiz.answers[i] !== q.answer).map(q => q.topic))];
      if (weak.length) lines.push("### 需要巩固", weak.map(t => "- " + t).join("\n"), "");
    }
    lines.push(`> 由 AI 助教生成 · ${new Date().toLocaleString("zh-CN")}`);
    return lines.join("\n");
  }
  function applyNoteDirectives(text) {
    const p = currentProgress();
    let notes = String(p.notes || "");
    let changed = false;
    const cleaned = String(text || "").replace(/```note(-append)?[ \t]*\r?\n([\s\S]*?)```/g, (m, append, body) => {
      const block = String(body || "").trim();
      if (!block) return "";
      if (append) notes = notes.trim() ? notes.replace(/\s+$/, "") + "\n\n" + block : block;
      else notes = block;
      changed = true;
      return "";
    });
    if (changed) {
      p.notes = notes;
      saveState();
      syncNoteInputs();
    }
    return { content: cleaned.trim(), noteChanged: changed };
  }
  async function generateAiNote(mode) {
    const l = currentLesson();
    const p = currentProgress();
    const cfg = state.settings.ai;
    const existing = String(p.notes || "").trim();
    if (!(cfg.enabled && cfg.baseUrl)) return localLessonSummary(l, p);
    const ed = activeEditor();
    const code = (ed && ed.value) || p.code || l.lab.starter || "";
    const prompt = mode === "rewrite"
      ? `请把下面的现有笔记整理、补充并改写为一份结构清晰的中文 Markdown 学习笔记。只输出笔记正文，不要解释。\n\n现有笔记：\n${existing || "（暂无）"}`
      : `请根据当前课程内容输出一份简洁的中文 Markdown 学习总结，用于追加到学生笔记。只输出总结正文，不要解释。`;
    return callOnlineAI(prompt, l, code, cfg, null, { noHistory: true, systemExtra: "你现在在帮学生写学习笔记，输出可直接保存为 Markdown 的正文。" });
  }
  async function aiNoteWrite(mode) {
    if (aiNoteBusy) return;
    aiNoteBusy = true;
    const l = currentLesson();
    const p = currentProgress();
    const online = !!(state.settings.ai.enabled && state.settings.ai.baseUrl);
    const statuses = $$("#noteAiStatus, #dockNoteAiStatus");
    statuses.forEach(el => { el.textContent = mode === "rewrite" ? "AI 正在整理笔记…" : "AI 正在总结…"; });
    try {
      let text;
      let fallback = false;
      try {
        text = await generateAiNote(mode);
      } catch (e) {
        if (!online) throw e;
        text = localLessonSummary(l, p);
        fallback = true;
      }
      text = String(text || "").trim().replace(/^```(?:markdown|md)?\s*\n?/i, "").replace(/\n?```$/i, "").trim();
      if (!text) throw new Error("AI 返回了空内容");
      if (mode === "rewrite") p.notes = text;
      else p.notes = String(p.notes || "").trim() ? String(p.notes).replace(/\s+$/, "") + "\n\n" + text : text;
      saveState();
      syncNoteInputs();
      const done = fallback ? "在线模型失败，已用本地要点生成并写入笔记" : "已写入笔记";
      statuses.forEach(el => { el.textContent = done; });
      toast(fallback ? "在线模型失败，已用本地要点写入笔记" : (mode === "rewrite" ? "AI 已整理并更新笔记" : "AI 总结已写入笔记"), fallback ? "warn" : "ok");
    } catch (e) {
      const msg = "AI 生成失败：" + (e && e.message ? e.message : e);
      statuses.forEach(el => { el.textContent = msg; });
      toast(msg, "warn");
    } finally {
      aiNoteBusy = false;
    }
  }

  /* ===================== 助教 ===================== */
  function mdToHtml(src) {
    let s = esc(src || "");
    s = s.replace(/```(?:\w+)?\n?([\s\S]*?)```/g, (m, c) => `<pre style="margin:6px 0;padding:8px 10px;border-radius:8px;background:rgba(0,0,0,.25);overflow:auto;font-size:11px;line-height:1.55"><code>${c.replace(/\n$/, "")}</code></pre>`);
    s = s.replace(/`([^`\n]+)`/g, "<code>$1</code>");
    s = s.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
    const lines = s.split("\n");
    let html = "", inList = false;
    for (const line of lines) {
      if (/^\s*[-*] /.test(line)) {
        if (!inList) { html += "<ul>"; inList = true; }
        html += "<li>" + line.replace(/^\s*[-*] /, "") + "</li>";
      } else {
        if (inList) { html += "</ul>"; inList = false; }
        if (line.trim() !== "") html += "<p>" + line + "</p>";
      }
    }
    if (inList) html += "</ul>";
    return html || "<p></p>";
  }

  function renderAIMessages() {
    const box = $("#aiMessages");
    if (!box) return;
    if (!state.chat || !state.chat.length) state.chat = [{ role: "assistant", content: GREETING }];
    const assistantAvatar = UI_ICONS["ai-avatar"] ? `<img src="${esc(UI_ICONS["ai-avatar"])}" alt="">` : "助";
    const assistantAvatarClass = UI_ICONS["ai-avatar"] ? " has-img" : "";
    box.innerHTML = state.chat.map(m => {
      const isUser = m.role === "user";
      return `<div class="msg ${isUser ? "user" : ""}">
        <div class="msg-avatar${isUser ? "" : assistantAvatarClass}">${isUser ? "我" : assistantAvatar}</div>
        <div class="bubble">${mdToHtml(m.content)}</div>
      </div>`;
    }).join("") + (aiBusy ? `<div class="msg"><div class="msg-avatar${assistantAvatarClass}">${assistantAvatar}</div><div class="bubble"><span class="typing-text">正在处理…</span></div></div>` : "");
    box.scrollTop = box.scrollHeight;
    const send = $("#aiSend");
    if (send) {
      send.classList.toggle("stop", aiBusy);
      send.disabled = false;
      const label = aiBusy ? "中止当前回答" : "发送";
      send.title = label;
      send.setAttribute("aria-label", label);
    }
  }

  function localTutor(question, l, code) {
    const q = String(question || "").trim();
    const lower = q.toLowerCase();
    const p = currentProgress();
    if (/(总结|整理|写入|更新|记到).{0,8}笔记|笔记.{0,8}(总结|整理|写入|更新)/.test(q)) {
      const summary = localLessonSummary(l, p);
      return `已根据当前课程整理学习总结并写入笔记：\n\n${summary}\n\n\`\`\`note-append\n${summary}\n\`\`\``;
    }
    const features = [];
    if (/#include\s*<iostream>/.test(code)) features.push("引入输入输出流库 `<iostream>`，所以可以使用 `cin` / `cout`。");
    if (/using\s+namespace\s+std/.test(code)) features.push("使用 `using namespace std;`，省去每次写 `std::`。");
    if (/int\s+main\s*\(/.test(code)) features.push("`int main()` 是程序入口，操作系统从这里开始执行；`return 0;` 表示正常结束。");
    if (/\bcout\b/.test(code)) features.push("`cout << ...` 把内容输出到屏幕；`endl` 表示换行并刷新缓冲区。");
    if (/\bcin\b/.test(code)) features.push("`cin >> 变量` 从标准输入读取数据，注意 `>>` 的方向指向变量。");
    if (/\bfor\s*\(/.test(code)) features.push("`for (初始化; 条件; 更新)` 循环：先初始化，再判断条件，执行循环体，最后更新。");
    if (/\bwhile\s*\(/.test(code)) features.push("`while (条件)` 只要条件为真就重复执行循环体；要确保循环变量会变化，避免死循环。");
    if (/\bif\s*\(/.test(code)) features.push("`if / else if / else` 按条件分支执行；条件从严格到宽松排列，避免逻辑被前面的分支截走。");
    if (/\bswitch\s*\(/.test(code)) features.push("`switch` 适合整数/字符的等值判断，每个 `case` 末尾通常要写 `break;`，否则会穿透到下一个 case。");
    if (/\breturn\b/.test(code)) features.push("`return` 立即结束当前函数并把结果交还给调用处。");
    if (/int\s+\w+\s*\[/.test(code)) features.push("数组是一段连续内存，下标从 0 开始；循环边界用 `i < n` 防止越界。");
    if (/char\s+\w+\s*\[/.test(code)) features.push("C 风格字符串是字符数组，以 `\\0` 结尾；可用 `<cstring>` 里的 `strlen` / `strcpy` / `strcmp`。");
    if (/\b(?:int|double|char|bool|float|long)\s*\*\s*[A-Za-z_]\w*/.test(code)) features.push("指针保存的是地址：`&x` 取地址，`*p` 解引用访问 p 指向的值。");
    if (/\bstruct\b/.test(code)) features.push("`struct` 把多个相关数据打包成一个新类型（离线 JSCPP 不支持 struct，请用在线编译运行 运行）。");
    if (/\bclass\b/.test(code)) features.push("`class` 是带访问控制的类，支持成员函数、构造/析构函数和封装（离线 JSCPP 不支持 class，请用在线编译运行）。");
    if (/\bvector\s*</.test(code)) features.push("`vector` 是动态数组，可自动扩容；`sort(v.begin(), v.end())` 可以排序（需在线编译运行）。");
    if (/std::string|\bstring\s+\w+/.test(code)) features.push("`std::string` 是现代 C++ 的字符串类型，自动管理长度和内存（需在线编译运行）。");
    if (/\bnew\b|\bdelete\b/.test(code)) features.push("`new` / `delete` 手动管理堆内存，记得配对释放，避免内存泄漏（需在线编译运行）。");
    if (/\b(?:int|double|char|bool|float|long)\s*&\s*[A-Za-z_]\w*/.test(code)) features.push("声明中的 T& 表示引用；非 const 引用可用于修改调用者的对象。调用中的 &x 则是取地址（引用需在线编译运行）。");
    if (/\/\//.test(code)) features.push("`//` 是单行注释，`/* ... */` 是多行注释；Python 的 `#` 在 C++ 里是预处理指令开头。");

    if (/(解释|讲解|看懂|分析|这段代码|代码.*(什么|怎么)|看不懂|why|explain)/i.test(q)) {
      let out = `当前这段代码（《${l.title}》）的结构：\n\n`;
      out += features.length ? features.map(f => "- " + f).join("\n") : "- 这段代码比较短，建议先看 `main` 函数：程序从 `int main()` 开始，按顺序执行花括号里的语句。\n";
      out += "\n**整体流程**：\n- 程序从 `int main()` 进入，按从上到下的顺序执行。\n- 遇到 `cout` 输出内容，遇到 `cin` 等待输入，遇到循环/分支按条件跳转。\n- 最后 `return 0;` 告诉系统程序正常结束。\n\n如果愿意，可以告诉我具体哪一行不懂，或者点「给我一点提示」看本课实验提示。";
      return out;
    }
    if (/(提示|hint|不会|怎么写|卡住|思路)/i.test(q)) {
      return `《${l.title}》的实验提示：\n\n` + l.lab.hints.map((h, i) => `${i + 1}. ${h}`).join("\n") +
        `\n\n练习目标：${l.exercise.prompt}\n\n练习步骤：\n` + l.exercise.steps.map((s, i) => `${i + 1}. ${s}`).join("\n") +
        "\n\n如果还卡住，可以把代码贴出来，或者点「加载参考答案」对照。";
    }
    if (/(报错|错误|error|编译失败|运行不了|exception|fail)/i.test(q)) {
      return "排查 C++ 报错可以按这个顺序：\n\n- **先看第一条错误**：编译器通常第一条最关键，后面的可能是连锁反应。\n- **检查分号**：每条普通语句结尾要有 `;`，注意别写成中文分号。\n- **检查括号和引号**：`{ }`、`( )`、`\" \"` 要成对，字符串用英文双引号。\n- **检查头文件和命名空间**：用 `cout/cin` 需要 `#include <iostream>` 和 `using namespace std;`（或写 `std::`）。\n- **检查变量类型**：先声明 `int age;` 再用 `cin >> age;`；字符串不要直接塞进 `int`。\n- **JSCPP 限制**：如果用到 `string / vector / struct / class / new / 引用`，内置 JSCPP 不支持，请点「在线编译运行」。\n\n把具体报错文字发给我，我可以帮你逐条定位。";
    }
    if (/(下一课|学什么|推荐|学习计划|接下来|该学)/i.test(q)) {
      return `学习建议\n\n${recommend()}\n\n当前课程：《${l.num} ${l.title}》\n- 本课进度：${calcLessonPct(l)}%\n- 完成条件：讲义已读 + 至少成功运行一次 + 测验通过。\n\n你也可以问我「解释当前代码」或「给我一点提示」。`;
    }
    if (/(测验|quiz|题|考试)/i.test(q)) {
      const topics = [...new Set(l.quiz.map(x => x.topic))];
      return `本课测验共 ${l.quiz.length} 题，覆盖知识点：${topics.map(t => "`" + t + "`").join("、")}。\n\n通过标准：答对至少 ${quizPassNeed(l)} 题。\n最好成绩：${p.quiz.best}/${l.quiz.length}${p.quiz.passed ? "（已通过 ✓）" : "（未通过）"}\n\n建议先读完讲义、跑通实验，再去做测验；一次性全部答完后交卷，交卷后会自动记录薄弱知识点到学习报告里。`;
    }

    const concepts = [
      ["编译", "C++ 是编译型语言：源码 `.cpp` → 预处理 → 编译 → 链接 → 可执行文件。本页「离线运行」使用 JSCPP 在浏览器中解释执行 C++ 子集；「在线编译运行」提交给 GCC 编译并运行，两者支持范围不同。"],
      ["变量", "变量是带类型的内存盒子：`int age = 17;`。C++ 是静态类型，声明时必须写类型，之后不能把字符串塞进 int。"],
      ["整数除法", "两个 int 相除结果还是 int，小数部分截断：`7 / 2 == 3`。想要小数可以让一边变成 double：`7 * 1.0 / 2` 或 `(double)7 / 2`。"],
      ["取模", "`%` 求余数，例如 `7 % 2 == 1`；常用来判断奇偶、拆分时间、循环下标。"],
      ["const", "`const double PI = 3.14159;` 表示常量，初始化后不能修改，编译器会帮你检查。"],
      ["函数", "函数把一段逻辑封装起来：返回类型 + 名字 + 参数列表 + 函数体。本课的 int 值形参得到实参的副本；修改副本不会修改原变量。大型对象的只读输入常用 const 引用，后续再学。"],
      ["递归", "递归 = 终止条件 + 递推关系。例如阶乘 `n * fact(n-1)`，别忘了 `if (n <= 1) return 1;`，否则会栈溢出。"],
      ["数组", "数组是连续内存，下标从 0 开始：`int a[5] = {5,2,9,1,3};`。C++ 不检查越界，循环写 `i < n` 最安全。"],
      ["指针", "指针保存地址：`int* p = &x;`，`*p` 解引用访问 x。普通 int 值参数只能修改副本；本例通过指针修改原变量，引用和 std::swap 也能实现交换。"],
      ["字符串", "C 风格字符串是 `char s[20] = \"hello\";`，以 `\\0` 结尾，用 `<cstring>` 的 `strlen/strcpy/strcmp`。现代 C++ 用 `std::string`。"],
      ["排序", "冒泡排序：两层循环，相邻元素比较交换，时间复杂度 O(n²)。真实 C++ 直接用 `std::sort(v.begin(), v.end())`，复杂度 O(n log n)。"],
      ["复杂度", "O(1) 常数、O(log n) 二分、O(n) 线性、O(n log n) 排序、O(n²) 冒泡/选择排序。分析时看循环嵌套和每层执行次数。"],
      ["vector", "`std::vector<int> v = {1,2,3};` 是动态数组，可 `push_back`、`size()`、`sort(v.begin(), v.end())`。JSCPP 不支持，请用在线编译运行。"],
      ["struct", "`struct Student { string name; int score; };` 把多个数据打包成新类型，用 `s.name` 访问成员。JSCPP 不支持，请用在线编译运行。"],
      ["class", "`class` 是带访问控制的类（public/private），可以有构造函数和成员函数。JSCPP 不支持，请用在线编译运行。"],
      ["stl", "STL 是 C++ 标准模板库，包含 vector、string、sort、map 等。离线 JSCPP 只支持子集，完整 STL 请用在线编译运行。"],
      ["引用", "`int& r = x;` 是引用，相当于 x 的别名；函数参数用引用可以直接修改调用者的变量。JSCPP 不支持，请用在线编译运行。"],
      ["分号", "C++ 每条普通语句末尾要有英文分号 `;`，代码块用 `{ }` 包围。漏分号常见报错：`expected ';' before ...`。"],
      ["cin", "`cin >> age;` 从键盘读入数据到变量，`>>` 指向变量。需要 `#include <iostream>` 和 `using namespace std;`。"],
      ["cout", "`cout << \"Hello\" << endl;` 输出到屏幕，`<<` 指向输出流；`endl` 换行。需要 `<iostream>`。"],
      ["if", "`if (条件) { ... } else if (...) { ... } else { ... }`；条件用 `==` 比较，不要写成赋值 `=`。"],
      ["循环", "`for (int i=0; i<n; i++)` 适合已知次数；`while (条件)` 适合条件驱动。`break` 结束循环，`continue` 跳过本次。"]
    ];
    for (const [k, v] of concepts) {
      if (lower.includes(k.toLowerCase())) {
        return `**${k}**\n\n${v}\n\n想深入的话，可以看《${l.title}》讲义里的对应章节，或者在实验室里改一改代码观察输出。`;
      }
    }
    return `当前课程：《${l.num} ${l.title}》。\n\n${l.subtitle}\n\n本课目标：\n` + (l.objectives || []).map(o => "- " + o).join("\n") +
      "\n\n可以这样问：\n- 「解释当前代码」\n- 「给我一点提示」\n- 「这段代码为什么报错」\n- 「我该学什么？」\n\n默认使用本地规则问答；在设置中配置在线接口后，会优先请求在线模型。";
  }

  function normalizeAiBaseUrl(raw) {
    let value = String(raw || "").trim();
    if (!value) throw new Error("未配置 Base URL");
    if (!/^[a-z][a-z0-9+.-]*:\/\//i.test(value)) value = "https://" + value;
    let parsed;
    try { parsed = new URL(value); } catch (e) { throw new Error("Base URL 不是有效地址"); }
    if (parsed.protocol !== "http:" && parsed.protocol !== "https:") throw new Error("Base URL 只支持 http:// 或 https://");
    parsed.hash = "";
    parsed.search = "";
    parsed.pathname = parsed.pathname.replace(/\/+$/, "").replace(/\/(chat\/completions|models)$/i, "").replace(/\/+$/, "");
    return parsed.toString().replace(/\/+$/, "");
  }

  function describeAiNetworkError(error, timeoutMs) {
    const message = String((error && error.message) || error || "");
    if ((error && error.name === "AbortError") || /aborted|timeout/i.test(message)) {
      return `请求超时（${Math.round(timeoutMs / 1000)} 秒无响应）：请检查网络或 Base URL`;
    }
    if (/Failed to fetch|NetworkError|Load failed|fetch failed/i.test(message)) {
      return "无法连接服务（Failed to fetch）：请检查网络/代理和 Base URL，并确认该服务允许浏览器跨域（CORS）。api.openai.com 在部分网络不可用，可改用可访问的 OpenAI 兼容服务（如 DeepSeek: https://api.deepseek.com，SiliconFlow: https://api.siliconflow.cn/v1）。";
    }
    return message || "未知错误";
  }

  async function callOnlineAI(question, l, code, cfg = state.settings.ai, externalCtrl = null, opts = {}) {
    const url = normalizeAiBaseUrl(cfg.baseUrl) + "/chat/completions";
    const ctrl = externalCtrl || new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 30000);
    try {
      const noteRule = opts.noHistory ? "" : "\n当学生要求你总结、整理或修改笔记时，可在回答末尾输出 ```note 代码块（内容为替换后的完整笔记）或 ```note-append 代码块（追加内容），应用会自动写入学生笔记；普通回答不要输出这两个代码块。";
      const sys = `你是“助教”，一个耐心、简洁的中文 C++ 助教。当前课程：《${l.num} ${l.title}》。课程目标：${(l.objectives || []).join("；")}。\n当前编辑器代码：\n${code}\n\n请用中文回答，先给结论再给步骤；代码用 Markdown 代码块；不要编造不存在的 API。${opts.systemExtra ? "\n" + opts.systemExtra : ""}${noteRule}`;
      const history = opts.noHistory ? [] : (state.chat || []).slice(-8).map(m => ({ role: m.role === "user" ? "user" : "assistant", content: String(m.content || "").slice(0, 2000) }));
      const headers = { "Content-Type": "application/json" };
      if (cfg.apiKey) headers.Authorization = "Bearer " + cfg.apiKey;
      let r, text;
      try {
        r = await fetch(url, {
          method: "POST", headers, signal: ctrl.signal,
          body: JSON.stringify({ model: cfg.model || "gpt-4o-mini", temperature: 0.4, messages: [{ role: "system", content: sys }, ...history, { role: "user", content: question }] })
        });
        text = await r.text();
      } catch (e) {
        if (ctrl.userAborted) {
          const err = new Error("已中止本次回答");
          err.name = "AbortError";
          err.userAborted = true;
          throw err;
        }
        throw new Error(describeAiNetworkError(e, 30000));
      }
      let j;
      try { j = JSON.parse(text); } catch (e) { throw new Error("返回非 JSON（HTTP " + r.status + "）"); }
      if (!r.ok) throw new Error((j.error && (j.error.message || j.error)) || ("HTTP " + r.status));
      const content = j.choices && j.choices[0] && j.choices[0].message && j.choices[0].message.content;
      if (!content) throw new Error("响应中没有 choices[0].message.content");
      return String(content);
    } finally {
      clearTimeout(timer);
    }
  }

  async function sendAI(text) {
    const q = String(text || "").trim();
    if (!q || aiBusy) return;
    const input = $("#aiInput");
    if (input) input.value = "";
    state.chat.push({ role: "user", content: q });
    if (state.chat.length > 60) state.chat = state.chat.slice(-60);
    saveState();
    unlock("ai_chat");
    aiBusy = true;
    renderAIMessages();
    const l = currentLesson();
    const p = currentProgress();
    const ed = activeEditor();
    const code = (ed && ed.value) || p.code || l.lab.starter || "";
    let reply = null;
    let aborted = false;
    try {
      if (state.settings.ai.enabled && state.settings.ai.baseUrl) {
        const ctrl = new AbortController();
        ctrl.userAborted = false;
        aiAbort = ctrl;
        try {
          const ans = await callOnlineAI(q, l, code, state.settings.ai, ctrl);
          reply = { content: ans };
        } catch (e) {
          if (e && e.userAborted) aborted = true;
          else reply = { content: `在线模型调用失败：${e.message}\n\n已改用离线问答：\n\n` + localTutor(q, l, code) };
        }
      } else {
        reply = { content: localTutor(q, l, code) };
      }
    } catch (e) {
      reply = { content: "助教出了点小问题：" + (e && e.message ? e.message : e) };
    } finally {
      aiAbort = null;
      aiBusy = false;
    }
    if (aborted) {
      toast("已中止本次回答", "warn");
    } else if (reply) {
      const applied = applyNoteDirectives(reply.content);
      reply.content = applied.content || "（已更新笔记）";
      if (applied.noteChanged) toast("AI 已更新笔记", "ok");
      state.chat.push({ role: "assistant", content: reply.content });
      if (state.chat.length > 60) state.chat = state.chat.slice(-60);
    }
    saveState();
    renderAIMessages();
  }

  function abortAI() {
    if (!aiAbort) return;
    aiAbort.userAborted = true;
    aiAbort.abort();
  }

  /* ===================== 主题 / 侧栏 / 弹窗 ===================== */
  function isNarrow() { return window.matchMedia("(max-width: 980px)").matches; }
  function isDockOverlay() { return window.matchMedia("(max-width: 1320px)").matches; }
  function applyLayoutState() {
    const narrow = isNarrow(), overlay = isDockOverlay();
    if (!narrow) document.body.classList.remove("sidebar-open");
    if (!overlay) document.body.classList.remove("ai-open");
    const sideClosed = !!state.settings.sidebarClosed && !narrow;
    const dockClosed = !!state.settings.dockClosed && !overlay;
    document.body.classList.toggle("sidebar-closed", sideClosed);
    document.body.classList.toggle("dock-closed", dockClosed);
    const sideOpen = narrow ? document.body.classList.contains("sidebar-open") : !sideClosed;
    const dockOpen = overlay ? document.body.classList.contains("ai-open") : !dockClosed;
    const menu = $("#menuBtn");
    if (menu) {
      menu.setAttribute("aria-expanded", sideOpen ? "true" : "false");
      menu.title = sideOpen ? "收起目录" : "展开目录";
    }
    const aiOpenBtn = $("#aiOpenBtn");
    if (aiOpenBtn) {
      aiOpenBtn.setAttribute("aria-expanded", dockOpen ? "true" : "false");
      aiOpenBtn.title = dockOpen ? "收起侧栏" : "展开侧栏";
    }
    const sb = $("#sidebar");
    if (sb) { sb.setAttribute("aria-hidden", sideOpen ? "false" : "true"); sb.inert = !sideOpen; }
    const panel = $("#aiPanel");
    if (panel) { panel.setAttribute("aria-hidden", dockOpen ? "false" : "true"); panel.inert = !dockOpen; }
  }
  function toggleSidebar() {
    if (isNarrow()) { document.body.classList.toggle("sidebar-open"); applyLayoutState(); }
    else { state.settings.sidebarClosed = !state.settings.sidebarClosed; saveState(); applyLayoutState(); }
  }
  function closeSidebar() {
    if (isNarrow()) { document.body.classList.remove("sidebar-open"); applyLayoutState(); }
    else { state.settings.sidebarClosed = true; saveState(); applyLayoutState(); }
  }
  function toggleDock() {
    if (isDockOverlay()) { document.body.classList.toggle("ai-open"); applyLayoutState(); }
    else { state.settings.dockClosed = !state.settings.dockClosed; saveState(); applyLayoutState(); }
  }
  function closeDock() {
    if (isDockOverlay()) { document.body.classList.remove("ai-open"); applyLayoutState(); }
    else { state.settings.dockClosed = true; saveState(); applyLayoutState(); }
  }
  function rememberLectureScroll() {
    if (state.tab !== "lecture") return;
    const main = $("#main");
    if (!main) return;
    currentProgress().lectureScroll = Math.max(0, Math.round(main.scrollTop));
  }
  function updateBackTopButton() {
    const btn = $("#backTopBtn");
    if (!btn) return;
    const main = $("#main");
    btn.hidden = !(main && state.tab === "lecture" && main.scrollTop > 240);
  }
  function restoreLectureScroll() {
    const main = $("#main");
    if (!main) return;
    const y = Math.max(0, Number(currentProgress().lectureScroll) || 0);
    main.scrollTop = y;
    updateBackTopButton();
  }
  function setMainTab(tab) {
    saveEditorIfNeeded();
    if (state.tab === "lecture") rememberLectureScroll();
    state.tab = tab;
    if (tab === "lab" || tab === "notes") state.dockTab = tab;
    else if (state.dockTab === "lab" || state.dockTab === "notes") state.dockTab = "assistant";
    saveState();
    renderContent();
    if (tab === "lecture") restoreLectureScroll();
    else {
      const main = $("#main"); if (main) main.scrollTo({ top: 0, behavior: "smooth" });
      updateBackTopButton();
    }
  }
  function setDockTab(tab) {
    saveEditorIfNeeded();
    const enteringLabOrNotes = tab === "lab" || tab === "notes";
    if (state.tab === "lecture" && enteringLabOrNotes) rememberLectureScroll();
    state.dockTab = tab;
    if (enteringLabOrNotes) state.tab = tab;
    saveState();
    renderContent();
    if (enteringLabOrNotes) {
      const main = $("#main"); if (main) main.scrollTo({ top: 0, behavior: "smooth" });
    }
    updateBackTopButton();
  }
  function applyTheme() {
    const theme = state.settings.theme === "dark" ? "dark" : "light";
    const light = theme === "light";
    document.body.classList.toggle("light", light);
    document.documentElement.dataset.theme = theme;
    document.documentElement.style.colorScheme = theme;
    const style = EDITOR_STYLES.some(x => x.id === state.settings.style) ? state.settings.style : "default";
    document.documentElement.dataset.editorStyle = style;
    const btn = $("#themeBtn");
    if (btn) {
      btn.setAttribute("aria-checked", theme === "dark" ? "true" : "false");
      btn.setAttribute("aria-label", light ? "当前白天模式，切换到黑夜模式" : "当前黑夜模式，切换到白天模式");
      btn.title = light ? "切换到黑夜模式" : "切换到白天模式";
      btn.querySelectorAll("[data-theme-opt]").forEach(opt => {
        const active = opt.dataset.themeOpt === theme;
        opt.classList.toggle("active", active);
        opt.setAttribute("aria-current", active ? "true" : "false");
      });
    }
    const aiStatus = $("#aiStatus");
    if (aiStatus) {
      const cfg = state.settings.ai;
      aiStatus.textContent = cfg.enabled && cfg.baseUrl ? `在线模型：${cfg.model || "自定义模型"}` : "本地规则问答";
    }
    applyLayoutState();
  }
  function toggleTheme() {
    state.settings.theme = state.settings.theme === "light" ? "dark" : "light";
    saveState();
    applyTheme();
  }
  function closePanels() {
    document.body.classList.remove("sidebar-open", "ai-open");
    applyLayoutState();
  }
  function closeSidebarMobile() {
    document.body.classList.remove("sidebar-open");
    applyLayoutState();
  }
  function openModal(title, html) {
    const bd = $("#modalBackdrop");
    if (!bd) return;
    bd.innerHTML = `<div class="modal"><div class="modal-head"><h2>${esc(title)}</h2><button class="icon-btn" data-action="close-modal" title="关闭" aria-label="关闭">${icon("x")}</button></div><div class="modal-body">${html}</div></div>`;
    bd.classList.add("open");
  }
  function closeModal() {
    const bd = $("#modalBackdrop");
    if (bd) { bd.classList.remove("open"); bd.innerHTML = ""; }
  }
  function openDashboard() {
    const done = LESSONS.filter(l => getP(l.id).completed).length;
    const totalSec = LESSONS.reduce((n, l) => n + (getP(l.id).timeSpent || 0), 0);
    const minutes = Math.round(totalSec / 60);
    const nextL = LESSONS.find(l => !getP(l.id).completed) || null;
    const rows = LESSONS.map(l => {
      const p = getP(l.id), pct = calcLessonPct(l);
      return `<div class="progress-row">
        <span class="name">${esc(l.num)} ${esc(l.title)}</span>
        <span class="bar"><i style="width:${pct}%"></i></span>
        <span class="pct">${pct}%</span>
        <button class="btn small" data-action="goto-lesson" data-lesson="${esc(l.id)}" title="学习本课">${icon("play")}学习</button>
      </div>`;
    }).join("");
    const ach = ACHIEVEMENTS.map(a => {
      const hasIcon = Boolean(UI_ICONS[a.id]);
      const achIcon = hasIcon ? `<img src="${esc(UI_ICONS[a.id])}" alt="">` : a.icon;
      return `<div class="ach ${state.achievements.includes(a.id) ? "unlocked" : ""}"><span class="ach-icon${hasIcon ? " has-img" : ""}">${achIcon}</span><div><b>${esc(a.name)}</b><span>${esc(a.desc)}</span></div></div>`;
    }).join("");
    const weak = state.weakTopics || [];
    const dayGroups = [];
    for (const l of LESSONS) {
      const day = l.day || "其他";
      let g = dayGroups.find(x => x.day === day);
      if (!g) { g = { day, items: [] }; dayGroups.push(g); }
      g.items.push(l);
    }
    const roadmap = `<div class="roadmap">${dayGroups.map(g => `<div class="roadmap-day"><span class="roadmap-label">${esc(g.day)}</span><div class="roadmap-items">${g.items.map(l => {
      const p = getP(l.id);
      return `<button class="roadmap-item ${p.completed ? "done" : ""} ${l.id === state.activeLesson ? "current" : ""}" data-action="goto-lesson" data-lesson="${esc(l.id)}"><b>${esc(l.num)}</b><span>${esc(l.title)}</span>${p.completed ? "<i>✓</i>" : ""}</button>`;
    }).join("")}</div></div>`).join("")}</div><p class="roadmap-note">路线参考 changkun/modern-cpp-tutorial、AnthonyCalandra/modern-cpp-features 与 TheAlgorithms/C-Plus-Plus 的知识组织，正文与例题为原创。</p>`;
    const html = `<div class="dash-hero">${HERO_IMG ? `<img src="${HERO_IMG}" alt="学习工作台">` : ""}<div class="dash-hero-copy"><h3>学习报告</h3><p>课程进度、测验记录与学习时长</p></div></div>
      <div class="stat-grid">
        <div class="stat-card xp"><b>${state.xp}</b><span>累计 XP</span></div>
        <div class="stat-card streak"><b>${state.streak.count || 0} 天</b><span>连续学习</span></div>
        <div class="stat-card done"><b>${done}/${LESSONS.length}</b><span>完成课程</span></div>
        <div class="stat-card time"><b>${minutes} 分钟</b><span>学习时长</span></div>
      </div>
      ${nextL ? `<div class="dash-next"><div><b>下一步：${esc(nextL.num)} ${esc(nextL.title)}</b><span>${esc(nextL.subtitle)}</span></div><button class="btn accent small" data-action="goto-lesson" data-lesson="${esc(nextL.id)}" title="继续学习">继续学习${icon("arrow-right")}</button></div>` : ""}
      <div class="dash-section"><h4>课程进度</h4><div class="progress-list">${rows}</div></div>
      <div class="dash-section"><h4>学习路线 · 5 天安排</h4>${roadmap}</div>
      <div class="dash-section"><h4>复习建议</h4><div class="recommend-box"><b>建议：</b>${esc(recommend())}${weak.length ? `<div class="weak-tags">${weak.map(t => `<span class="weak-tag">${esc(t)}</span>`).join("")}</div>` : ""}</div></div>
      <div class="dash-section"><h4>成就徽章（${state.achievements.length}/${ACHIEVEMENTS.length}）</h4><div class="ach-grid">${ach}</div></div>
      <div class="modal-actions">
        <button class="btn small" data-action="export-json" title="导出学习记录">${icon("download")}导出</button>
        <button class="btn small" data-action="open-settings" title="设置">${icon("sliders")}设置</button>
        <button class="btn small" data-action="close-modal" title="关闭">${icon("x")}关闭</button>
      </div>`;
    openModal("学习报告", html);
  }
  function openSettings() {
    const cfg = state.settings.ai;
    const style = state.settings.style || "default";
    const styleOptions = EDITOR_STYLES.map(s => `<option value="${s.id}" ${style === s.id ? "selected" : ""}>${esc(s.name)}</option>`).join("");
    const html = `<div class="settings-group">
      <h3>外观</h3>
      <div class="form-row"><label>界面主题</label><select id="setTheme"><option value="light" ${state.settings.theme === "light" ? "selected" : ""}>白天</option><option value="dark" ${state.settings.theme !== "light" ? "selected" : ""}>黑夜</option></select></div>
      <div class="form-row"><label>编辑器风格</label><select id="setStyle">${styleOptions}</select></div>
    </div>
    <div class="settings-group">
      <h3>模型</h3>
      <div class="form-row"><label class="check-row"><input type="checkbox" id="setAiEnabled" ${cfg.enabled ? "checked" : ""}> 启用在线模型</label></div>
      <div class="form-row"><label>接口地址（Base URL）</label><input type="url" id="setBaseUrl" placeholder="https://api.openai.com/v1" value="${esc(cfg.baseUrl || "")}"></div>
      <div class="status-line">填 OpenAI 兼容接口的根地址（通常以 /v1 结尾）；需当前网络可访问且服务允许浏览器跨域（CORS）。api.openai.com 在部分网络会 Failed to fetch，可改用 DeepSeek（https://api.deepseek.com）或 SiliconFlow（https://api.siliconflow.cn/v1）等服务。</div>
      <div class="form-row"><label>密钥（API Key）</label><input type="password" id="setApiKey" placeholder="sk-..." value="${esc(cfg.apiKey || "")}"></div>
      <div class="form-row"><label>模型</label>
        <div class="inline-field"><input type="text" id="setModel" list="modelOptions" placeholder="gpt-4o-mini" value="${esc(cfg.model || "gpt-4o-mini")}"><button class="btn small" type="button" id="fetchModelsBtn" title="获取模型列表">${icon("rotate")}获取列表</button></div>
        <datalist id="modelOptions"></datalist>
        <select id="modelSelect" hidden></select>
        <div id="modelFetchStatus" class="status-line"></div>
      </div>
    </div>
    <div id="aiTestResult" class="status-line"></div>
    <div class="modal-actions">
      <button class="btn small" data-action="test-ai" title="测试连接">${icon("link")}测试</button>
      <button class="btn primary small" data-action="save-settings" title="保存">${icon("check")}保存</button>
      <button class="btn small" data-action="close-modal" title="取消">${icon("x")}取消</button>
    </div>`;
    openModal("设置", html);
    const fetchBtn = $("#fetchModelsBtn");
    if (fetchBtn) fetchBtn.addEventListener("click", fetchModelList);
    const sel = $("#modelSelect");
    if (sel) sel.addEventListener("change", () => { const inp = $("#setModel"); if (inp && sel.value) inp.value = sel.value; });
  }
  function saveSettingsFromModal() {
    const theme = $("#setTheme") && $("#setTheme").value;
    const style = $("#setStyle") && $("#setStyle").value;
    const enabled = $("#setAiEnabled") && $("#setAiEnabled").checked;
    const baseUrl = $("#setBaseUrl") && $("#setBaseUrl").value.trim();
    const model = $("#setModel") && $("#setModel").value.trim();
    const apiKey = $("#setApiKey") && $("#setApiKey").value.trim();
    state.settings.theme = theme === "light" ? "light" : "dark";
    state.settings.style = EDITOR_STYLES.some(x => x.id === style) ? style : "default";
    state.settings.ai = { enabled: !!enabled, baseUrl, model: model || "gpt-4o-mini", apiKey };
    saveState();
    applyTheme();
    closeModal();
    toast("设置已保存", "ok");
  }
  async function fetchModelList() {
    const box = $("#modelFetchStatus");
    const baseUrl = ($("#setBaseUrl") && $("#setBaseUrl").value.trim()) || "";
    const apiKey = ($("#setApiKey") && $("#setApiKey").value.trim()) || "";
    if (!baseUrl) { if (box) box.textContent = "请填写 Base URL"; return; }
    let url;
    try { url = normalizeAiBaseUrl(baseUrl) + "/models"; }
    catch (e) { if (box) box.textContent = "获取失败：" + e.message; return; }
    if (box) box.textContent = "正在获取…";
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 15000);
    try {
      const headers = { "Accept": "application/json" };
      if (apiKey) headers.Authorization = "Bearer " + apiKey;
      let r, text;
      try {
        r = await fetch(url, { headers, signal: ctrl.signal });
        text = await r.text();
      } catch (e) {
        throw new Error(describeAiNetworkError(e, 15000));
      }
      let j;
      try { j = JSON.parse(text); } catch (e) {
        if (r.status === 404) throw new Error("该服务没有 /models 接口（HTTP 404），请手动填写模型名");
        throw new Error("HTTP " + r.status);
      }
      if (!r.ok) throw new Error((j.error && (j.error.message || j.error)) || ("HTTP " + r.status));
      const list = Array.isArray(j.data) ? j.data.map(x => x.id).filter(Boolean) : (Array.isArray(j.models) ? j.models.map(x => typeof x === "string" ? x : x.id || x.name).filter(Boolean) : []);
      const dl = $("#modelOptions"), sel = $("#modelSelect");
      if (dl) dl.innerHTML = list.map(id => `<option value="${esc(id)}"></option>`).join("");
      if (sel) {
        sel.innerHTML = list.map(id => `<option value="${esc(id)}">${esc(id)}</option>`).join("");
        sel.hidden = !list.length;
      }
      if (box) box.textContent = list.length ? `已获取 ${list.length} 个模型` : "没有可用模型";
      const inp = $("#setModel");
      if (inp && !inp.value && list.length) inp.value = list[0];
    } catch (e) {
      if (box) box.textContent = "获取失败：" + (e && e.message ? e.message : e);
    } finally {
      clearTimeout(timer);
    }
  }
  async function testOnlineAI() {
    const box = $("#aiTestResult");
    const baseUrl = $("#setBaseUrl") && $("#setBaseUrl").value.trim();
    const model = $("#setModel") && $("#setModel").value.trim();
    const apiKey = $("#setApiKey") && $("#setApiKey").value.trim();
    if (!baseUrl) { if (box) box.textContent = "请填写 Base URL"; return; }
    if (box) box.textContent = "测试中…";
    const testCfg = { enabled: true, baseUrl, model: model || "gpt-4o-mini", apiKey };
    try {
      const ans = await callOnlineAI("请只回复：连接成功", currentLesson(), currentCodeText(), testCfg);
      if (box) box.textContent = "连接成功：" + String(ans).slice(0, 120);
    } catch (e) {
      if (box) box.textContent = "连接失败：" + (e && e.message ? e.message : e);
    }
  }
  function currentCodeText() {
    const ta = activeEditor();
    const l = currentLesson();
    const p = currentProgress();
    return (ta && ta.value) || p.code || (l.lab && l.lab.starter) || "";
  }
  function exportProgress() {
    saveEditorIfNeeded();
    const exported=JSON.parse(JSON.stringify(state));if(exported.settings.ai)exported.settings.ai.apiKey="";
    const blob = new Blob([JSON.stringify(exported, null, 2)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "cpp-academy-progress.json";
    document.body.appendChild(a);
    a.click();
    setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 500);
    toast("已导出学习记录 JSON", "ok");
  }
  function importProgress(file) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const raw = JSON.parse(String(reader.result || ""));
        state = mergeState(raw);
        saveState();
        renderAll();
        toast("学习记录导入成功", "ok");
      } catch (e) {
        toast("导入失败：文件不是有效的 JSON", "err");
      }
    };
    reader.readAsText(file);
  }
  function resetProgress() {
    if (!window.confirm("确定要清空所有学习进度吗？讲义状态、代码、笔记、XP 和成就都会被重置，且无法恢复。")) return;
    const settings = state.settings;
    state = defaultState();
    state.settings = settings;
    LESSONS.forEach(l => { state.lessons[l.id] = defaultLessonProgress(); });
    state.chat = [{ role: "assistant", content: GREETING }];
    saveState();
    touchStreak();
    renderAll();
    closeModal();
    toast("已重置学习进度", "ok");
  }

  /* ===================== 事件 ===================== */
  function handleContentClick(e) {
    const btn = e.target.closest("[data-action]");
    if (!btn) return;
    const action = btn.dataset.action;
    const l = currentLesson();
    const p = currentProgress();
    if (action === "tab") { setMainTab(btn.dataset.tab); return; }
    if (action === "copy-code") {
      const code = btn.dataset.code || "";
      if (navigator.clipboard) navigator.clipboard.writeText(code).then(() => toast("代码已复制", "ok"), () => toast("复制失败，请手动选择", "warn"));
      return;
    }
    if (action === "open-code") {
      rememberLectureScroll();
      p.code = btn.dataset.code || "";
      if (p.stdin == null) p.stdin = l.lab.stdin;
      state.tab = "lab";
      state.dockTab = "lab";
      saveState();
      renderContent();
      const main = $("#main"); if (main) main.scrollTo({ top: 0, behavior: "smooth" });
      updateBackTopButton();
      toast("代码已载入实验室，点击「运行」试试", "ok");
      return;
    }
    if (action === "mark-read") {
      if (!p.read) {
        p.read = true;
        if (!p.readXp) { p.readXp = true; awardXp(5, "读完讲义"); }
        checkCompletion(l);
        saveState();
        updateStatsUI();
        renderContent();
        toast("已标记讲义为已读", "ok");
      } else toast("讲义已经读过了，可以继续做实验或测验", "");
      return;
    }
    if (action === "goto-lab") { setMainTab("lab"); return; }
    if (action === "goto-quiz") { setMainTab("quiz"); return; }
    if (action === "goto-lecture") { setMainTab("lecture"); return; }
    if (action === "next-lesson") {
      saveEditorIfNeeded();
      rememberLectureScroll();
      const idx = LESSONS.findIndex(x => x.id === l.id);
      const next = LESSONS[idx + 1];
      if (next) {
        state.activeLesson = next.id;
        state.tab = "lecture";
        state.dockTab = "assistant";
        getP(next.id).lastVisited = Date.now();
        saveState();
        renderAll();
        const main = $("#main");
        if (main) main.scrollTo({ top: 0, behavior: "smooth" });
        toast("进入下一课：" + next.title, "ok");
      } else {
        openDashboard();
      }
      return;
    }
    if (action === "run-offline") { doRun(false); return; }
    if (action === "run-online") { doRun(true); return; }
    if (action === "load-online") {
      if (!l.lab.onlineCode) return;
      p.code = l.lab.onlineCode;
      p.stdin = "";
      saveState();
      renderContent();
      toast("已加载完整 C++17 版，点击「在线编译运行」运行", "ok");
      return;
    }
    if (action === "reset-code") {
      p.code = l.lab.starter;
      p.stdin = l.lab.stdin;
      saveState();
      renderContent();
      toast("代码已重置为初始版本", "");
      return;
    }
    if (action === "copy-editor") {
      const ta = activeEditor();
      if (ta && navigator.clipboard) navigator.clipboard.writeText(ta.value).then(() => toast("编辑器代码已复制", "ok"), () => toast("复制失败", "warn"));
      return;
    }
    if (action === "check-exercise") { checkExercise(); return; }
    if (action === "show-solution") {
      const box = $(btn.closest("#dockLab") ? "#dockSolutionBox" : "#solutionBox");
      if (box) box.classList.toggle("show");
      return;
    }
    if (action === "load-solution") {
      const test = EXERCISE_TESTS[l.id];
      p.code = l.exercise.solution;
      p.stdin = test ? test.stdin : l.lab.stdin;
      saveState();
      renderContent();
      toast("参考答案已加载到编辑器", "ok");
      return;
    }
    if (action === "answer") { answerQuiz(Number(btn.dataset.q), Number(btn.dataset.opt)); return; }
    if (action === "submit-quiz") { submitQuiz(); return; }
    if (action === "quiz-result") { openQuizResultModal(); return; }
    if (action === "quiz-review") { openQuizReviewModal(); return; }
    if (action === "reset-quiz") { resetQuiz(); return; }
    if (action === "ai-note-summary") { aiNoteWrite("append"); return; }
    if (action === "ai-note-rewrite") { aiNoteWrite("rewrite"); return; }
    if (action === "open-dashboard") { openDashboard(); return; }
    if (action === "open-settings") { openSettings(); return; }
    if (action === "close-modal") { closeModal(); return; }
    if (action === "save-settings") { saveSettingsFromModal(); return; }
    if (action === "test-ai") { testOnlineAI(); return; }
    if (action === "export-json") { exportProgress(); return; }
    if (action === "goto-lesson") {
      saveEditorIfNeeded();
      rememberLectureScroll();
      const id = btn.dataset.lesson;
      if (id && lessonById(id)) {
        state.activeLesson = id;
        state.tab = "lecture";
        state.dockTab = "assistant";
        getP(id).lastVisited = Date.now();
        saveState();
        closeModal();
        closePanels();
        renderAll();
        const main = $("#main");
        if (main) main.scrollTo({ top: 0, behavior: "smooth" });
      }
      return;
    }
  }


  function bindSelectionAndResize() {
    const ask = document.createElement("button");
    ask.id = "selectionAsk"; ask.className = "selection-ask"; ask.textContent = "问 AI"; ask.hidden = true;
    ask.type = "button"; document.body.appendChild(ask);
    let selected = "";
    function hide() { ask.hidden = true; }
    function capture(e) {
      if (e && e.target.closest && e.target.closest("#selectionAsk")) return;
      const el = document.activeElement;
      let text = "", rect;
      if (el && el.matches("#codeEditor,#dockCodeEditor,#noteInput,#dockNoteInput,#questionInput,#dockQuestionInput")) {
        text = el.value.slice(el.selectionStart, el.selectionEnd); rect = el.getBoundingClientRect();
      } else {
        const sel = window.getSelection();
        if (sel && sel.rangeCount && !sel.isCollapsed) {
          const range = sel.getRangeAt(0);
          const node = range.commonAncestorContainer.nodeType === 1 ? range.commonAncestorContainer : range.commonAncestorContainer.parentElement;
          if (node && node.closest("#content,#dockLab,#dockNotes")) { text = sel.toString(); rect = range.getBoundingClientRect(); }
        }
      }
      if (!text.trim() || !rect) { hide(); return; }
      selected = text.slice(0, 12000);
      ask.hidden = false;
      ask.style.left = Math.max(8, Math.min(window.innerWidth - 60, rect.right - 50)) + "px";
      ask.style.top = Math.max(8, Math.min(window.innerHeight - 34, rect.bottom + 6)) + "px";
    }
    ask.addEventListener("pointerdown", e => e.preventDefault());
    ask.addEventListener("click", () => {
      const text = selected; hide();
      saveEditorIfNeeded(); state.settings.dockClosed = false;
      if (isDockOverlay()) document.body.classList.add("ai-open");
      setDockTab("assistant"); applyLayoutState();
      const input = $("#aiInput");
      input.value += (input.value ? "\n\n" : "") + "请解释下面这段内容：\n\n" + text;
      input.focus(); input.selectionStart = input.selectionEnd = input.value.length;
      saveState();
    });
    document.addEventListener("pointerup", e => setTimeout(() => capture(e), 0));
    document.addEventListener("keyup", e => { if (e.key === "Escape") hide(); else if (e.shiftKey || e.key.startsWith("Arrow")) capture(e); });
    document.addEventListener("scroll", hide, true);
    window.addEventListener("resize", hide);

  }

  function bindGlobalEvents() {
    const content = $("#content");
    if (content) content.addEventListener("click", handleContentClick);
    const main = $("#main");
    if (main) main.addEventListener("scroll", updateBackTopButton, { passive: true });
    const backTop = $("#backTopBtn");
    if (backTop) backTop.addEventListener("click", () => {
      if (main) main.scrollTo({ top: 0, behavior: "smooth" });
    });
    const nav = $("#lessonNav");
    if (nav) nav.addEventListener("click", e => {
      const btn = e.target.closest("[data-lesson]");
      if (!btn) return;
      saveEditorIfNeeded();
      rememberLectureScroll();
      const id = btn.dataset.lesson;
      if (!lessonById(id)) return;
      state.activeLesson = id;
      getP(id).lastVisited = Date.now();
      saveState();
      closeSidebarMobile();
      renderAll();
      const main = $("#main");
      if (main) main.scrollTo({ top: 0, behavior: "smooth" });
    });
    const menu = $("#menuBtn");
    if (menu) menu.addEventListener("click", toggleSidebar);
    const sideClose = $("#sidebarCloseBtn");
    if (sideClose) sideClose.addEventListener("click", closeSidebar);
    const aiOpen = $("#aiOpenBtn");
    if (aiOpen) aiOpen.addEventListener("click", toggleDock);
    const dockClose = $("#dockCloseBtn");
    if (dockClose) dockClose.addEventListener("click", closeDock);
    const dockTabs = $("#dockTabs");
    if (dockTabs) dockTabs.addEventListener("click", e => {
      const tab = e.target.closest("[data-dock]");
      if (tab) setDockTab(tab.dataset.dock);
    });
    ["dockLab", "dockNotes"].forEach(id => {
      const el = $("#" + id);
      if (el) el.addEventListener("click", handleContentClick);
    });
    window.addEventListener("resize", applyLayoutState);
    const backdrop = $("#backdrop");
    if (backdrop) backdrop.addEventListener("click", closePanels);
    const themeBtn = $("#themeBtn");
    if (themeBtn) themeBtn.addEventListener("click", toggleTheme);
    const dashBtn = $("#dashBtn");
    if (dashBtn) dashBtn.addEventListener("click", openDashboard);
    const setBtn = $("#settingsBtn");
    if (setBtn) setBtn.addEventListener("click", openSettings);
    const aiSetBtn = $("#aiSettingsBtn");
    if (aiSetBtn) aiSetBtn.addEventListener("click", openSettings);
    const exportBtn = $("#exportBtn");
    if (exportBtn) exportBtn.addEventListener("click", exportProgress);
    const importInput = $("#importInput");
    if (importInput) importInput.addEventListener("change", () => { importProgress(importInput.files && importInput.files[0]); importInput.value = ""; });
    const resetBtn = $("#resetBtn");
    if (resetBtn) resetBtn.addEventListener("click", resetProgress);

    const modalBd = $("#modalBackdrop");
    if (modalBd) modalBd.addEventListener("click", e => {
      if (e.target === modalBd) { closeModal(); return; }
      const btn = e.target.closest("[data-action]");
      if (!btn) return;
      const action = btn.dataset.action;
      if (action === "close-modal") closeModal();
      else if (action === "save-settings") saveSettingsFromModal();
      else if (action === "test-ai") testOnlineAI();
      else if (action === "fetch-models") fetchModelList();
      else if (action === "export-json") exportProgress();
      else if (action === "open-settings") { closeModal(); openSettings(); }
      else if (action === "goto-lesson") handleContentClick(e);
      else if (action === "quiz-review") openQuizReviewModal();
      else if (action === "quiz-result") openQuizResultModal();
      else if (action === "reset-quiz") resetQuiz();
    });

    const aiSend = $("#aiSend");
    if (aiSend) aiSend.addEventListener("click", () => {
      if (aiBusy) { abortAI(); return; }
      const i = $("#aiInput"); if (i) sendAI(i.value);
    });
    const aiInput = $("#aiInput");
    if (aiInput) {
      aiInput.addEventListener("keydown", e => {
        if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); sendAI(aiInput.value); }
      });
    }
    const aiQuick = $("#aiQuick");
    if (aiQuick) aiQuick.addEventListener("click", e => {
      const chip = e.target.closest("[data-quick],[data-quick-note]");
      if (!chip) return;
      if (chip.dataset.quickNote) aiNoteWrite(chip.dataset.quickNote);
      else sendAI(chip.dataset.quick);
    });
    document.addEventListener("keydown", e => {
      if (e.key === "Escape") { closeModal(); closePanels(); }
    });
    document.addEventListener("visibilitychange", () => { if (document.visibilityState === "hidden") saveEditorIfNeeded(); });
    window.addEventListener("beforeunload", () => { rememberLectureScroll(); saveEditorIfNeeded(); saveState(); });
  }

  function init() {
    applyLayoutState();
    applyUiIcons();
    touchStreak();
    if (!state.achievements.includes("first_day")) unlock("first_day");
    if (!state.chat || !state.chat.length) state.chat = [{ role: "assistant", content: GREETING }];
    getP(state.activeLesson).lastVisited = Date.now();
    saveState();
    bindGlobalEvents();
    bindSelectionAndResize();
    renderAll();
    if (state.tab === "lecture") restoreLectureScroll();
    setInterval(() => {
      if (document.visibilityState === "visible") {
        const p = currentProgress();
        p.timeSpent = (p.timeSpent || 0) + 15;
        saveState();
      }
    }, 15000);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
