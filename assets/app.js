(function () {
  'use strict';

  const D = window.REVIEW_DATA;
  if (!D) return;

  const CHAPTERS = D.chapters || [];
  const FORMULAS = D.formulas || [];
  const EXAMPLES = D.examples || [];
  const PLAN = D.plan || [];
  const CH_BY_ID = new Map(CHAPTERS.map((c) => [c.id, c]));
  const F_BY_ID = new Map(FORMULAS.map((f) => [f.id, f]));
  const EX_BY_ID = new Map(EXAMPLES.map((e) => [e.id, e]));
  const ROUTES = ['today', 'chapters', 'formulas', 'cards', 'examples', 'plan'];
  const STORE_KEY = 'ed-review-progress-v1';

  const state = {
    formula: { q: '', ch: 'all', includeOut: false, known: 'all', focus: '' },
    example: { q: '', ch: 'all', includeOut: false, focus: '' },
    card: { includeOut: false, idx: 0, back: false },
    currentRoute: 'today',
  };

  let store = loadStore();
  let toastTimer = 0;

  function loadStore() {
    try {
      const raw = localStorage.getItem(STORE_KEY);
      const parsed = raw ? JSON.parse(raw) : {};
      return {
        formulas: parsed.formulas && typeof parsed.formulas === 'object' ? parsed.formulas : {},
        examples: parsed.examples && typeof parsed.examples === 'object' ? parsed.examples : {},
        tasks: parsed.tasks && typeof parsed.tasks === 'object' ? parsed.tasks : {},
      };
    } catch (err) {
      return { formulas: {}, examples: {}, tasks: {} };
    }
  }

  function saveStore() {
    try {
      localStorage.setItem(STORE_KEY, JSON.stringify(store));
    } catch (err) {
      toast('浏览器禁止了本地存储，进度不会保存');
    }
  }

  function esc(value) {
    return String(value == null ? '' : value).replace(/[&<>"']/g, (ch) => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
    }[ch]));
  }

  function $(selector, root) {
    return (root || document).querySelector(selector);
  }

  function $$(selector, root) {
    return Array.from((root || document).querySelectorAll(selector));
  }

  function parseHash() {
    const raw = location.hash.replace(/^#\/?/, '') || 'today';
    const [routePart, query = ''] = raw.split('?');
    return {
      route: routePart || 'today',
      params: Object.fromEntries(new URLSearchParams(query)),
    };
  }

  function startOfDay(date) {
    const d = new Date(date);
    d.setHours(0, 0, 0, 0);
    return d;
  }

  function dateFromISO(text) {
    const parts = String(text || '').split('-').map(Number);
    if (parts.length !== 3 || parts.some((n) => !Number.isFinite(n))) return null;
    return new Date(parts[0], parts[1] - 1, parts[2]);
  }

  function studyDayNumber() {
    const start = dateFromISO(D.meta.startDate);
    if (!start) return 1;
    const since = Math.floor((startOfDay(new Date()) - startOfDay(start)) / 86400000);
    return since + 1;
  }

  function daysToExam() {
    const exam = dateFromISO(D.meta.examDate);
    if (!exam) return null;
    return Math.ceil((startOfDay(exam) - startOfDay(new Date())) / 86400000);
  }

  function inScopeFormulas() {
    return FORMULAS.filter((f) => f.scope);
  }

  function inScopeExamples() {
    return EXAMPLES.filter((e) => e.scope);
  }

  function formulaStats() {
    const all = inScopeFormulas();
    return {
      total: all.length,
      known: all.filter((f) => !!store.formulas[f.id]).length,
    };
  }

  function exampleStats() {
    const all = inScopeExamples();
    return {
      total: all.length,
      done: all.filter((e) => !!store.examples[e.id]).length,
    };
  }

  function taskStats() {
    let total = 0;
    let done = 0;
    PLAN.forEach((p) => {
      (p.tasks || []).forEach((_, i) => {
        total += 1;
        if (store.tasks[p.day + '-' + i]) done += 1;
      });
    });
    return { total, done };
  }

  function toast(message) {
    const el = document.getElementById('toast');
    if (!el) return;
    el.textContent = message;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 1800);
  }

  function setActiveNav(route) {
    $$('.nav a').forEach((a) => {
      const active = a.getAttribute('data-route') === route;
      a.classList.toggle('active', active);
      if (active) a.setAttribute('aria-current', 'page');
      else a.removeAttribute('aria-current');
    });
  }

  function renderCountdown() {
    const el = document.getElementById('countdown');
    if (!el) return;
    const n = daysToExam();
    if (n == null) {
      el.textContent = '';
    } else if (n > 1) {
      el.innerHTML = '距考试<br><strong>' + n + '</strong> 天';
    } else if (n === 1) {
      el.innerHTML = '距考试<br><strong>1</strong> 天';
    } else if (n === 0) {
      el.innerHTML = '今天<br><strong>考试</strong>';
    } else {
      el.innerHTML = '考试<br><strong>已结束</strong>';
    }
  }

  function updateStatsUI() {
    const fs = formulaStats();
    const es = exampleStats();
    const ts = taskStats();
    $$('[data-stat="known"]').forEach((el) => { el.textContent = fs.known + ' / ' + fs.total; });
    $$('[data-stat="examples"]').forEach((el) => { el.textContent = es.done + ' / ' + es.total; });
    $$('[data-stat="tasks"]').forEach((el) => { el.textContent = ts.done + ' / ' + ts.total; });
    $$('[data-progress-text="tasks"]').forEach((el) => { el.textContent = ts.done + ' / ' + ts.total; });
    $$('[data-progress-fill="tasks"]').forEach((el) => { el.style.width = (ts.total ? (ts.done / ts.total) * 100 : 0) + '%'; });
  }

  function taskDone(day, index) {
    return !!store.tasks[day + '-' + index];
  }

  function taskList(plan, compact) {
    return '<div class="task-list' + (compact ? ' compact' : '') + '">' + (plan.tasks || []).map((task, i) => {
      const key = plan.day + '-' + i;
      const done = taskDone(plan.day, i);
      return '<label class="task ' + (done ? 'done' : '') + '">' +
        '<input type="checkbox" data-task="' + key + '"' + (done ? ' checked' : '') + '>' +
        '<span>' + esc(task) + '</span>' +
        '</label>';
    }).join('') + '</div>';
  }

  function scopeBanner() {
    return '<section class="scope-banner">' +
      '<div>' +
        '<div class="scope-kicker">最新考纲 · 只学这些</div>' +
        '<p>' + esc(D.meta.scope) + '</p>' +
        '<div class="scope-meta">' +
          '<span>作业 <strong>50%</strong>（可能变化）</span>' +
          '<span>复杂公式可能给出</span>' +
          '<span>先保作业，再保基础题</span>' +
        '</div>' +
      '</div>' +
      '<div class="scope-badge">' +
        '<span>目标总分</span><b>' + esc(D.meta.target) + '</b>' +
        '<span>平时 45/50 → 期末 60 即可</span>' +
      '</div>' +
    '</section>';
  }

  function progressBar(value, total, className) {
    const pct = total ? Math.round((value / total) * 100) : 0;
    return '<div class="progress ' + (className || '') + '"><span style="width:' + pct + '%"></span></div>';
  }

  function todayView() {
    const rawDay = studyDayNumber();
    const plan = PLAN.find((p) => p.day === rawDay);
    const days = daysToExam();
    const fs = formulaStats();
    const es = exampleStats();
    const ts = taskStats();
    const dayLabel = plan ? '第 ' + plan.day + ' 天 · ' + plan.date + ' ' + plan.weekday : '自由复习';
    const heroDays = days == null ? '—' : (days > 0 ? days : (days === 0 ? 0 : '—'));

    const todayCard = plan ? (
      '<div class="card">' +
        '<div class="card-head">' +
          '<div><div class="section-kicker">今天先做这些</div><h2>' + esc(plan.title) + '</h2></div>' +
          '<span class="pill gold">' + esc(plan.focus || '') + '</span>' +
        '</div>' +
        taskList(plan, false) +
        '<div class="notice-line"><strong>过关标准：</strong>' + esc(plan.pass) + '</div>' +
        '<div class="card-actions"><a class="btn btn-primary" href="#/formulas">打开公式库</a><a class="btn" href="#/examples">看例题</a><a class="btn btn-ghost" href="#/plan">10 天计划</a></div>' +
      '</div>'
    ) : (
      '<div class="card">' +
        '<div class="section-kicker">' + (rawDay > PLAN.length ? '计划走完了' : '还没到开始日') + '</div>' +
        '<h2>' + (rawDay > PLAN.length ? '进入自由复习：错题 + 模拟' : '先预习考纲，再开始') + '</h2>' +
        '<p class="muted">' + (rawDay > PLAN.length ? '不要开新知识点；把作业错题、Fresnel、波导、相对论速度变换各重做一遍。' : '先看本章范围和公式卡，再按计划走。') + '</p>' +
        '<div class="card-actions"><a class="btn btn-primary" href="#/plan">打开 10 天计划</a><a class="btn" href="#/chapters">看章节地图</a></div>' +
      '</div>'
    );

    return '' +
      '<section class="hero">' +
        '<div>' +
          '<div class="eyebrow">' + esc(dayLabel) + ' · 目标 ' + esc(D.meta.target) + ' 分</div>' +
          '<h1>今天，只拿<span>能拿的分</span></h1>' +
          '<p class="hero-lead">作业占一半，先把作业题变成会做的题；公式不是背整页，是看到题眼能写出第一笔。范围外的先放下。</p>' +
          '<div class="hero-actions">' +
            '<a class="btn btn-primary" href="#/today">看今天任务</a>' +
            '<a class="btn btn-ghost" href="#/formulas">开始背公式</a>' +
            '<a class="btn btn-ghost" href="#/examples">遮答案做例题</a>' +
          '</div>' +
        '</div>' +
        '<div class="hero-side">' +
          '<div><div class="hero-big">' + esc(heroDays) + '</div><div class="hero-side-label">天后考试</div></div>' +
          '<div class="hero-mini">' +
            '<span>公式掌握 <b>' + fs.known + '/' + fs.total + '</b></span>' +
            '<span>例题完成 <b>' + es.done + '/' + es.total + '</b></span>' +
            '<span>计划任务 <b>' + ts.done + '/' + ts.total + '</b></span>' +
          '</div>' +
        '</div>' +
      '</section>' +
      scopeBanner() +
      '<div class="stats-grid">' +
        '<div class="stat-card"><div class="stat-label">公式掌握</div><div class="stat-value" data-stat="known">' + fs.known + ' / ' + fs.total + '</div><div class="stat-sub">只看考纲内，已标记“我会了”</div>' + progressBar(fs.known, fs.total, '') + '</div>' +
        '<div class="stat-card"><div class="stat-label">例题完成</div><div class="stat-value" data-stat="examples">' + es.done + ' / ' + es.total + '</div><div class="stat-sub">先遮住步骤，再打开对照</div>' + progressBar(es.done, es.total, 'gold') + '</div>' +
        '<div class="stat-card"><div class="stat-label">计划任务</div><div class="stat-value" data-stat="tasks">' + ts.done + ' / ' + ts.total + '</div><div class="stat-sub">做完打勾，没做完不补新题</div>' + progressBar(ts.done, ts.total, 'green') + '</div>' +
        '<div class="stat-card"><div class="stat-label">作业占比</div><div class="stat-value">50%</div><div class="stat-sub">可能变化；先确认平时分</div><div class="note-mini">45/50 → 期末 60</div></div>' +
      '</div>' +
      '<div class="layout-2">' +
        todayCard +
        '<div class="card">' +
          '<div class="section-kicker">怎么用这个站</div>' +
          '<h2>四步，不要从头看</h2>' +
          '<ol class="steps">' +
            '<li><strong>先看范围：</strong>首页考纲 + 章节页的“考什么”。范围外默认隐藏，不要补。</li>' +
            '<li><strong>再做公式卡：</strong>看题眼 → 自己在纸上写 → 翻面核对 → 点“我会了”。</li>' +
            '<li><strong>用例题检验：</strong>只看题目和“第一笔”，遮住步骤自己做；卡住再展开。</li>' +
            '<li><strong>回到计划：</strong>做完打勾；错题在四行本记“错因/下次第一笔”。</li>' +
          '</ol>' +
          '<div class="note-box gold mt-2"><strong>复杂公式可能给：</strong>重点变成认符号、看条件、会代入；种子公式和第一笔仍要闭卷写得出。</div>' +
        '</div>' +
      '</div>' +
      '<div class="card mt-2">' +
        '<div class="card-head"><div><div class="section-kicker">范围提醒</div><h3>这些先放下</h3></div><span class="badge badge-out">范围外</span></div>' +
        '<div class="out-scope-list">' +
          '<span>2.5 格林函数</span><span>2.6 电多极矩计算</span><span>3.3 磁多极</span><span>3.4 A–B 效应</span><span>3.5 超导</span>' +
          '<span>4.6*—4.9*</span><span>5.2—5.7 推迟势/偶极辐射/天线/衍射/动量</span><span>6.4—6.7 四维/场变换/质能关系/拉格朗日</span>' +
        '</div>' +
      '</div>';
  }

  function chapterCard(ch) {
    const formulas = FORMULAS.filter((f) => f.ch === ch.id && f.scope).length;
    const examples = EXAMPLES.filter((e) => e.ch === ch.id && e.scope).length;
    return '<article class="chapter-card">' +
      '<div class="chapter-top">' +
        '<div><span class="pill">第 ' + ch.id + ' 章</span><h2>' + esc(ch.title) + '</h2></div>' +
        '<div class="chapter-num">' + String(ch.id).padStart(2, '0') + '</div>' +
      '</div>' +
      '<div class="chapter-tagline">' + esc(ch.tagline) + '</div>' +
      '<div class="chapter-scope"><strong>范围：</strong>' + esc(ch.scope) + '</div>' +
      '<div class="chapter-exam"><strong>考什么：</strong>' + esc(ch.exam) + '</div>' +
      '<div class="chapter-points">' +
        '<div><h4>重点</h4><ul>' + (ch.keyPoints || []).map((x) => '<li>' + esc(x) + '</li>').join('') + '</ul></div>' +
        '<div><h4>难点</h4><ul>' + (ch.hardPoints || []).map((x) => '<li>' + esc(x) + '</li>').join('') + '</ul></div>' +
      '</div>' +
      '<div class="chapter-pitfall"><b>易错：</b>' + esc((ch.pitfalls || []).join('；')) + '</div>' +
      '<div class="chapter-foot">' +
        '<a class="btn btn-primary btn-small" href="#/formulas?ch=' + ch.id + '">公式 ' + formulas + '</a>' +
        '<a class="btn btn-small" href="#/examples?ch=' + ch.id + '">例题 ' + examples + '</a>' +
        '<span class="chapter-must">必做：' + esc((ch.mustDo || []).join('、')) + '</span>' +
      '</div>' +
    '</article>';
  }

  function chaptersView() {
    return '<div class="page-head">' +
      '<div><div class="eyebrow">Chapter Map</div><h1>六章，按考纲砍过一遍</h1><p>每章只列：范围、考什么、重点、难点、易错、必做。先把这张图看懂，再进公式库。</p></div>' +
      '<a class="btn" href="#/plan">回到计划</a>' +
    '</div>' +
    '<div class="chapter-grid">' + CHAPTERS.map(chapterCard).join('') + '</div>';
  }

  function formulaFiltered() {
    let list = FORMULAS.filter((f) => state.formula.includeOut || f.scope);
    if (state.formula.ch !== 'all') list = list.filter((f) => String(f.ch) === String(state.formula.ch));
    if (state.formula.known === 'known') list = list.filter((f) => !!store.formulas[f.id]);
    if (state.formula.known === 'unknown') list = list.filter((f) => !store.formulas[f.id]);
    const q = state.formula.q.trim().toLowerCase();
    if (q) {
      list = list.filter((f) => [f.id, f.title, f.formula, f.trigger, f.derive, f.pitfall].join(' ').toLowerCase().includes(q));
    }
    return list;
  }

  function formulaCard(f) {
    const known = !!store.formulas[f.id];
    const chapter = CH_BY_ID.get(f.ch);
    const example = f.example ? EX_BY_ID.get(f.example) : null;
    return '<article class="formula-card ' + (known ? 'is-known ' : '') + (f.scope ? '' : 'is-out ') + (state.formula.focus === f.id ? 'is-focus' : '') + '" id="f-' + esc(f.id) + '" data-formula="' + esc(f.id) + '">' +
      '<div class="formula-head">' +
        '<div class="formula-tags">' +
          '<span class="formula-id">' + esc(f.id) + '</span>' +
          '<span class="badge">' + esc(chapter ? chapter.short : ('第' + f.ch + '章')) + '</span>' +
          (f.scope ? '<span class="badge badge-known">考纲内</span>' : '<span class="badge badge-out">范围外</span>') +
        '</div>' +
        '<button class="mark-btn ' + (known ? 'on' : '') + '" type="button" data-mark-formula="' + esc(f.id) + '" aria-pressed="' + known + '">' + (known ? '✓ 已掌握' : '我会了') + '</button>' +
      '</div>' +
      '<h3>' + esc(f.title) + '</h3>' +
      '<pre class="formula-pre">' + esc(f.formula) + '</pre>' +
      '<dl class="formula-notes">' +
        '<div><dt>题眼</dt><dd>' + esc(f.trigger) + '</dd></div>' +
        '<div><dt>怎么来</dt><dd>' + esc(f.derive) + '</dd></div>' +
        '<div><dt>易错</dt><dd>' + esc(f.pitfall) + '</dd></div>' +
      '</dl>' +
      '<div class="formula-foot">' +
        '<div class="links">' +
          (example ? '<a class="btn btn-small" href="#/examples?focus=' + esc(f.example) + '">看例题 ' + esc(f.example) + '</a>' : '') +
          (chapter ? '<a class="btn btn-small btn-ghost" href="#/chapters">回到章节</a>' : '') +
        '</div>' +
        '<span class="tiny muted">' + esc(chapter ? chapter.scope : '') + '</span>' +
      '</div>' +
    '</article>';
  }

  function formulaListHtml() {
    const list = formulaFiltered();
    if (!list.length) {
      return '<div class="empty"><strong>没有匹配的公式</strong>换个关键词，或打开“显示范围外”。</div>';
    }
    return list.map(formulaCard).join('');
  }

  function updateFormulaMeta() {
    const list = formulaFiltered();
    const total = state.formula.includeOut ? FORMULAS.length : inScopeFormulas().length;
    const el = document.getElementById('formulaCount');
    if (el) el.innerHTML = '显示 <strong>' + list.length + '</strong> / ' + total + ' 条';
    const chipEls = $$('#formulaChapters [data-ch]');
    chipEls.forEach((chip) => {
      const ch = chip.getAttribute('data-ch');
      chip.classList.toggle('active', ch === state.formula.ch);
    });
    $$('#formulaKnown [data-known]').forEach((btn) => {
      btn.classList.toggle('active', btn.getAttribute('data-known') === state.formula.known);
    });
  }

  function renderFormulaList() {
    const list = document.getElementById('formulaList');
    if (!list) return;
    list.innerHTML = formulaListHtml();
    updateFormulaMeta();
  }

  function formulasView(params) {
    if (params.ch && CH_BY_ID.has(Number(params.ch))) state.formula.ch = String(Number(params.ch));
    if (params.ch === 'all') state.formula.ch = 'all';
    if (params.focus && F_BY_ID.has(params.focus)) {
      const f = F_BY_ID.get(params.focus);
      state.formula.focus = f.id;
      state.formula.ch = String(f.ch);
      state.formula.includeOut = !f.scope;
    } else {
      state.formula.focus = '';
    }

    const scopeCount = inScopeFormulas().length;
    return '<div class="page-head">' +
      '<div><div class="eyebrow">Formula Library</div><h1>公式库：先看题眼，再背公式</h1><p>共 ' + FORMULAS.length + ' 条，考纲内 ' + scopeCount + ' 条。默认只显示考纲内；长公式可能给，但种子公式和第一笔要闭卷写得出。</p></div>' +
      '<a class="btn" href="#/cards">进入背诵模式</a>' +
    '</div>' +
    '<div class="toolbar">' +
      '<div class="toolbar-row">' +
        '<label class="search"><span aria-hidden="true">⌕</span><input id="formulaSearch" type="search" value="' + esc(state.formula.q) + '" placeholder="搜公式、题眼、易错点…" autocomplete="off"></label>' +
        '<label class="check"><input id="includeOutFormulas" type="checkbox"' + (state.formula.includeOut ? ' checked' : '') + '> 显示范围外</label>' +
      '</div>' +
      '<div class="toolbar-row">' +
        '<div class="chips" id="formulaChapters">' +
          '<button class="chip" type="button" data-ch="all">全部</button>' +
          CHAPTERS.map((c) => '<button class="chip" type="button" data-ch="' + c.id + '">第' + c.id + '章<span class="num">' + c.short + '</span></button>').join('') +
        '</div>' +
        '<span class="count-label" id="formulaCount"></span>' +
      '</div>' +
      '<div class="toolbar-row">' +
        '<div class="segmented" id="formulaKnown">' +
          '<button type="button" data-known="all">全部</button>' +
          '<button type="button" data-known="unknown">未掌握</button>' +
          '<button type="button" data-known="known">已掌握</button>' +
        '</div>' +
        '<span class="tiny muted">点“我会了”只代表能闭卷写出；不是看过。</span>' +
      '</div>' +
    '</div>' +
    '<div class="formula-list" id="formulaList">' + formulaListHtml() + '</div>';
  }

  function bindFormulaControls(params) {
    const search = document.getElementById('formulaSearch');
    if (search) {
      search.addEventListener('input', (e) => {
        state.formula.q = e.target.value;
        renderFormulaList();
      });
    }
    const includeOut = document.getElementById('includeOutFormulas');
    if (includeOut) {
      includeOut.addEventListener('change', (e) => {
        state.formula.includeOut = e.target.checked;
        renderFormulaList();
      });
    }
    const chips = document.getElementById('formulaChapters');
    if (chips) {
      chips.addEventListener('click', (e) => {
        const chip = e.target.closest('[data-ch]');
        if (!chip) return;
        state.formula.ch = chip.getAttribute('data-ch');
        state.formula.focus = '';
        renderFormulaList();
      });
    }
    const known = document.getElementById('formulaKnown');
    if (known) {
      known.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-known]');
        if (!btn) return;
        state.formula.known = btn.getAttribute('data-known');
        renderFormulaList();
      });
    }
    updateFormulaMeta();
    if (params.focus) {
      requestAnimationFrame(() => {
        const el = document.getElementById('f-' + params.focus);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      });
    }
  }

  function exampleFiltered() {
    let list = EXAMPLES.filter((e) => state.example.includeOut || e.scope);
    if (state.example.ch !== 'all') list = list.filter((e) => String(e.ch) === String(state.example.ch));
    const q = state.example.q.trim().toLowerCase();
    if (q) {
      list = list.filter((e) => [e.id, e.title, e.problem, e.trigger, e.first, e.answer, e.pitfall].join(' ').toLowerCase().includes(q));
    }
    return list;
  }

  function exampleCard(e) {
    const chapter = CH_BY_ID.get(e.ch);
    const done = !!store.examples[e.id];
    const open = state.example.focus === e.id;
    return '<article class="example-card ' + (e.scope ? '' : 'is-out ') + (open ? 'is-focus' : '') + '" id="ex-' + esc(e.id) + '" data-example="' + esc(e.id) + '">' +
      '<div class="example-head">' +
        '<div class="formula-tags">' +
          '<span class="formula-id">' + esc(e.id) + '</span>' +
          '<span class="badge">' + esc(chapter ? '第' + e.ch + '章 · ' + chapter.short : '第' + e.ch + '章') + '</span>' +
          (e.scope ? '<span class="badge badge-known">考纲内</span>' : '<span class="badge badge-out">范围外</span>') +
        '</div>' +
        '<button class="mark-btn ' + (done ? 'on' : '') + '" type="button" data-mark-example="' + esc(e.id) + '" aria-pressed="' + done + '">' + (done ? '✓ 已看' : '标记已看') + '</button>' +
      '</div>' +
      '<h3>' + esc(e.title) + '</h3>' +
      '<div class="example-problem"><b>题目</b>' + esc(e.problem) + '</div>' +
      '<div class="example-hint"><b>题眼</b>' + esc(e.trigger) + '</div>' +
      '<div class="example-first"><b>第一笔</b>' + esc(e.first) + '</div>' +
      '<details class="example-details"' + (open ? ' open' : '') + '>' +
        '<summary>先自己做，再展开步骤与答案</summary>' +
        '<div class="details-body">' +
          '<ol class="steps">' + (e.steps || []).map((s) => '<li>' + esc(s) + '</li>').join('') + '</ol>' +
          '<div class="answer"><b>答案</b>' + esc(e.answer) + '</div>' +
        '</div>' +
      '</details>' +
      '<div class="example-pitfall"><b>易错：</b>' + esc(e.pitfall) + '</div>' +
      '<div class="example-foot">' +
        '<a class="btn btn-small" href="#/formulas?ch=' + e.ch + '">看本章公式</a>' +
        '<span class="tiny muted">先写第一笔，再展开；卡住只看到下一步。</span>' +
      '</div>' +
    '</article>';
  }

  function exampleListHtml() {
    const list = exampleFiltered();
    if (!list.length) return '<div class="empty"><strong>没有匹配的例题</strong>换个关键词，或打开“显示范围外”。</div>';
    return list.map(exampleCard).join('');
  }

  function updateExampleMeta() {
    const list = exampleFiltered();
    const total = state.example.includeOut ? EXAMPLES.length : inScopeExamples().length;
    const el = document.getElementById('exampleCount');
    if (el) el.innerHTML = '显示 <strong>' + list.length + '</strong> / ' + total + ' 个';
    $$('#exampleChapters [data-ch]').forEach((chip) => {
      chip.classList.toggle('active', chip.getAttribute('data-ch') === state.example.ch);
    });
  }

  function renderExampleList() {
    const list = document.getElementById('exampleList');
    if (!list) return;
    list.innerHTML = exampleListHtml();
    updateExampleMeta();
  }

  function examplesView(params) {
    if (params.ch && CH_BY_ID.has(Number(params.ch))) state.example.ch = String(Number(params.ch));
    if (params.ch === 'all') state.example.ch = 'all';
    if (params.focus && EX_BY_ID.has(params.focus)) {
      const e = EX_BY_ID.get(params.focus);
      state.example.focus = e.id;
      state.example.ch = String(e.ch);
      state.example.includeOut = !e.scope;
    } else {
      state.example.focus = '';
    }

    return '<div class="page-head">' +
      '<div><div class="eyebrow">Worked Examples</div><h1>例题：先遮答案，再对步骤</h1><p>一共 ' + EXAMPLES.length + ' 个，考纲内 ' + inScopeExamples().length + ' 个。只给你题眼和第一笔，剩下的先自己写。</p></div>' +
      '<a class="btn" href="#/formulas">回到公式库</a>' +
    '</div>' +
    '<div class="toolbar">' +
      '<div class="toolbar-row">' +
        '<label class="search"><span aria-hidden="true">⌕</span><input id="exampleSearch" type="search" value="' + esc(state.example.q) + '" placeholder="搜题目、题眼、答案…" autocomplete="off"></label>' +
        '<label class="check"><input id="includeOutExamples" type="checkbox"' + (state.example.includeOut ? ' checked' : '') + '> 显示范围外</label>' +
      '</div>' +
      '<div class="toolbar-row">' +
        '<div class="chips" id="exampleChapters">' +
          '<button class="chip" type="button" data-ch="all">全部</button>' +
          CHAPTERS.map((c) => '<button class="chip" type="button" data-ch="' + c.id + '">第' + c.id + '章</button>').join('') +
        '</div>' +
        '<span class="count-label" id="exampleCount"></span>' +
      '</div>' +
    '</div>' +
    '<div class="example-list" id="exampleList">' + exampleListHtml() + '</div>';
  }

  function bindExampleControls(params) {
    const search = document.getElementById('exampleSearch');
    if (search) {
      search.addEventListener('input', (e) => {
        state.example.q = e.target.value;
        renderExampleList();
      });
    }
    const includeOut = document.getElementById('includeOutExamples');
    if (includeOut) {
      includeOut.addEventListener('change', (e) => {
        state.example.includeOut = e.target.checked;
        renderExampleList();
      });
    }
    const chips = document.getElementById('exampleChapters');
    if (chips) {
      chips.addEventListener('click', (e) => {
        const chip = e.target.closest('[data-ch]');
        if (!chip) return;
        state.example.ch = chip.getAttribute('data-ch');
        state.example.focus = '';
        renderExampleList();
      });
    }
    updateExampleMeta();
    if (params.focus) {
      requestAnimationFrame(() => {
        const el = document.getElementById('ex-' + params.focus);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      });
    }
  }

  function currentDeck() {
    return state.card.includeOut ? FORMULAS : inScopeFormulas();
  }

  function cardsView() {
    const deck = currentDeck();
    if (!deck.length) {
      return '<div class="empty"><strong>没有可背诵的公式</strong>打开“包含范围外”，或回到公式库。</div>';
    }
    if (state.card.idx >= deck.length) state.card.idx = 0;
    if (state.card.idx < 0) state.card.idx = deck.length - 1;
    const f = deck[state.card.idx];
    const chapter = CH_BY_ID.get(f.ch);
    const known = !!store.formulas[f.id];
    const back = state.card.back;
    const example = f.example ? EX_BY_ID.get(f.example) : null;
    const fs = formulaStats();
    return '<div class="flash-wrap">' +
      '<div class="page-head">' +
        '<div><div class="eyebrow">Active Recall</div><h1>背诵模式：先写，再翻</h1><p>遮住公式，只看标题和题眼；在纸上写出第一笔，再翻面。点“我会了”只算能闭卷写对。</p></div>' +
        '<a class="btn" href="#/formulas">回到公式库</a>' +
      '</div>' +
      '<div class="toolbar">' +
        '<div class="toolbar-row">' +
          '<div class="flash-top" style="margin:0"><span class="badge">考纲内 ' + fs.known + '/' + fs.total + '</span><span class="badge">当前 ' + (f.scope ? '考纲内' : '范围外') + '</span></div>' +
          '<label class="check"><input id="cardIncludeOut" type="checkbox"' + (state.card.includeOut ? ' checked' : '') + '> 包含范围外</label>' +
        '</div>' +
      '</div>' +
      '<div class="flash-meta"><span>' + (chapter ? '第' + chapter.id + '章 · ' + esc(chapter.short) : '') + '</span><span class="flash-card-num">' + (state.card.idx + 1) + ' / ' + deck.length + '</span></div>' +
      '<article class="flashcard">' +
        '<div class="flash-top">' +
          '<span class="formula-id">' + esc(f.id) + '</span>' +
          '<span class="badge">' + esc(chapter ? chapter.short : '') + '</span>' +
          (f.scope ? '' : '<span class="badge badge-out">范围外</span>') +
          (known ? '<span class="badge badge-known">已掌握</span>' : '<span class="badge badge-unknown">未掌握</span>') +
        '</div>' +
        '<h2>' + esc(f.title) + '</h2>' +
        '<div class="flash-trigger"><strong>题眼：</strong>' + esc(f.trigger) + '</div>' +
        (back ? (
          '<div class="flash-formula">' + esc(f.formula) + '</div>' +
          '<div class="flash-note"><strong>怎么来</strong><br>' + esc(f.derive) + '</div>' +
          '<div class="flash-note"><strong>易错</strong><br>' + esc(f.pitfall) + '</div>' +
          (example ? '<div class="flash-note"><strong>对应例题</strong><br><a href="#/examples?focus=' + esc(f.example) + '">' + esc(example.title) + '（' + esc(f.example) + '）</a></div>' : '') +
          '<div class="flash-prompt">翻面后先别走：闭眼复述“题眼 → 公式 → 易错”，再点下一张。</div>'
        ) : (
          '<div class="flash-prompt">先在纸上写出公式和第一笔；想不起来就看一眼“题眼”，再写。</div>'
        )) +
      '</article>' +
      '<div class="flash-controls">' +
        '<div class="group">' +
          '<button class="btn btn-small" type="button" data-action="prev">← 上一张</button>' +
          '<button class="btn btn-small" type="button" data-action="next">下一张 →</button>' +
        '</div>' +
        '<div class="group">' +
          '<button class="btn btn-primary" type="button" data-action="flip">' + (back ? '看题眼' : '翻面看公式') + '</button>' +
          '<button class="btn ' + (known ? 'btn-ghost' : '') + '" type="button" data-action="known">' + (known ? '取消已会' : '我会了') + '</button>' +
        '</div>' +
      '</div>' +
      '<div class="flash-controls">' +
        '<button class="btn btn-small btn-ghost" type="button" data-action="next-unknown">跳到下一张未掌握</button>' +
        '<span class="tiny muted">键盘：<span class="kbd">空格</span> 翻面 · <span class="kbd">←</span><span class="kbd">→</span> 切换</span>' +
      '</div>' +
    '</div>';
  }

  function bindCardControls() {
    const includeOut = document.getElementById('cardIncludeOut');
    if (includeOut) {
      includeOut.addEventListener('change', (e) => {
        state.card.includeOut = e.target.checked;
        state.card.idx = 0;
        state.card.back = false;
        render({ scroll: false });
      });
    }
    const wrap = document.querySelector('.flash-wrap');
    if (!wrap) return;
    wrap.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-action]');
      if (!btn) return;
      const action = btn.getAttribute('data-action');
      const deck = currentDeck();
      if (!deck.length) return;
      if (action === 'flip') {
        state.card.back = !state.card.back;
        render({ scroll: false });
      } else if (action === 'next') {
        state.card.idx = (state.card.idx + 1) % deck.length;
        state.card.back = false;
        render({ scroll: false });
      } else if (action === 'prev') {
        state.card.idx = (state.card.idx - 1 + deck.length) % deck.length;
        state.card.back = false;
        render({ scroll: false });
      } else if (action === 'known') {
        const f = deck[state.card.idx];
        if (store.formulas[f.id]) delete store.formulas[f.id];
        else store.formulas[f.id] = true;
        saveStore();
        toast(store.formulas[f.id] ? '已标记：能闭卷写出' : '已取消掌握');
        render({ scroll: false });
      } else if (action === 'next-unknown') {
        const start = state.card.idx;
        let found = -1;
        for (let i = 1; i <= deck.length; i += 1) {
          const idx = (start + i) % deck.length;
          if (!store.formulas[deck[idx].id]) {
            found = idx;
            break;
          }
        }
        if (found === -1) {
          toast('这一组都标记已掌握了，换范围外或去公式库看未掌握');
        } else {
          state.card.idx = found;
          state.card.back = false;
          render({ scroll: false });
        }
      }
    });
  }

  function formulaChip(id) {
    const f = F_BY_ID.get(id);
    if (!f) return '';
    return '<a class="day-chip formula" href="#/formulas?focus=' + esc(id) + '" title="' + esc(f.title) + '">公式 ' + esc(id) + '</a>';
  }

  function exampleChip(id) {
    const e = EX_BY_ID.get(id);
    if (!e) return '';
    return '<a class="day-chip example" href="#/examples?focus=' + esc(id) + '" title="' + esc(e.title) + '">例题 ' + esc(id) + '</a>';
  }

  function planDayCard(plan) {
    const isToday = studyDayNumber() === plan.day;
    const isPast = studyDayNumber() > plan.day;
    const formulas = (plan.formulas || []).map(formulaChip).join('');
    const examples = (plan.examples || []).map(exampleChip).join('');
    return '<article class="day-card ' + (isToday ? 'is-today ' : '') + (isPast ? 'is-past ' : '') + '" id="day-' + plan.day + '">' +
      '<div class="day-head">' +
        '<div class="day-title"><span class="day-badge">D' + plan.day + '</span><div><div class="day-date">' + esc(plan.date) + ' · ' + esc(plan.weekday) + '</div><h3>' + esc(plan.title) + '</h3></div></div>' +
        '<span class="pill">' + esc(plan.focus || '') + '</span>' +
      '</div>' +
      taskList(plan, true) +
      '<div class="day-pass"><strong>过关：</strong>' + esc(plan.pass) + '</div>' +
      ((formulas || examples) ? '<div class="day-chips">' + formulas + examples + '</div>' : '') +
    '</article>';
  }

  function planView() {
    const ts = taskStats();
    return '<div class="page-head">' +
      '<div><div class="eyebrow">10 Day Plan</div><h1>10 天：作业优先，范围减半</h1><p>每天 1.5—2.5 小时。作业占 50%，先做作业，再补公式；范围外的内容不再往前塞。</p></div>' +
      '<div class="page-actions"><a class="btn" href="#/today">回到今日</a><button class="btn btn-danger" type="button" data-action="reset-progress">重置进度</button></div>' +
    '</div>' +
    '<div class="plan-summary">' +
      '<div><div class="section-kicker">总进度</div><strong><span data-progress-text="tasks">' + ts.done + ' / ' + ts.total + '</span></strong> <span class="tiny muted">个任务</span></div>' +
      '<div class="progress green"><span data-progress-fill="tasks" style="width:' + (ts.total ? (ts.done / ts.total) * 100 : 0) + '%"></span></div>' +
    '</div>' +
    '<div class="legend mb-2"><span><i class="dot"></i> 当前 / 高优先</span><span><i class="dot gold"></i> 过关标准</span><span><i class="dot red"></i> 易错</span></div>' +
    '<div class="timeline">' + PLAN.map(planDayCard).join('') + '</div>';
  }

  function render(options) {
    const opts = options || {};
    const { route: rawRoute, params } = parseHash();
    const route = ROUTES.includes(rawRoute) ? rawRoute : 'today';
    state.currentRoute = route;
    setActiveNav(route);
    renderCountdown();

    let html = '';
    if (route === 'today') html = todayView();
    else if (route === 'chapters') html = chaptersView();
    else if (route === 'formulas') html = formulasView(params);
    else if (route === 'cards') html = cardsView();
    else if (route === 'examples') html = examplesView(params);
    else if (route === 'plan') html = planView();

    const app = document.getElementById('app');
    if (app) app.innerHTML = html;
    updateStatsUI();

    if (route === 'formulas') bindFormulaControls(params);
    if (route === 'examples') bindExampleControls(params);
    if (route === 'cards') bindCardControls();

    if (route === 'formulas' && params.focus) {
      requestAnimationFrame(() => {
        const el = document.getElementById('f-' + params.focus);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      });
    }
    if (route === 'examples' && params.focus) {
      requestAnimationFrame(() => {
        const el = document.getElementById('ex-' + params.focus);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      });
    }

    if (opts.scroll !== false) {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }

  function bindGlobalEvents() {
    document.addEventListener('click', (e) => {
      const reset = e.target.closest('[data-action="reset-progress"]');
      if (reset) {
        if (!window.confirm('确定清空所有“我会了/已看/任务”进度？公式和例题内容不会删除。')) return;
        store = { formulas: {}, examples: {}, tasks: {} };
        saveStore();
        state.card.idx = 0;
        state.card.back = false;
        render({ scroll: false });
        toast('进度已重置');
        return;
      }

      const markFormula = e.target.closest('[data-mark-formula]');
      if (markFormula) {
        const id = markFormula.getAttribute('data-mark-formula');
        if (store.formulas[id]) delete store.formulas[id];
        else store.formulas[id] = true;
        saveStore();
        const known = !!store.formulas[id];
        document.querySelectorAll('[data-mark-formula="' + id + '"]').forEach((btn) => {
          btn.classList.toggle('on', known);
          btn.setAttribute('aria-pressed', String(known));
          btn.textContent = known ? '✓ 已掌握' : '我会了';
        });
        document.querySelectorAll('[data-formula="' + id + '"]').forEach((card) => {
          card.classList.toggle('is-known', known);
        });
        if (state.currentRoute === 'formulas') renderFormulaList();
        updateStatsUI();
        toast(known ? '已标记：能闭卷写出' : '已取消掌握');
        return;
      }

      const markExample = e.target.closest('[data-mark-example]');
      if (markExample) {
        const id = markExample.getAttribute('data-mark-example');
        if (store.examples[id]) delete store.examples[id];
        else store.examples[id] = true;
        saveStore();
        const done = !!store.examples[id];
        document.querySelectorAll('[data-mark-example="' + id + '"]').forEach((btn) => {
          btn.classList.toggle('on', done);
          btn.setAttribute('aria-pressed', String(done));
          btn.textContent = done ? '✓ 已看' : '标记已看';
        });
        updateStatsUI();
        toast(done ? '已标记：这题看过了' : '已取消已看');
      }
    });

    document.addEventListener('change', (e) => {
      const task = e.target.closest('[data-task]');
      if (task) {
        const key = task.getAttribute('data-task');
        if (task.checked) store.tasks[key] = true;
        else delete store.tasks[key];
        saveStore();
        const label = task.closest('.task');
        if (label) label.classList.toggle('done', task.checked);
        updateStatsUI();
        return;
      }
    });

    document.addEventListener('keydown', (e) => {
      if (state.currentRoute !== 'cards') return;
      if (e.target && e.target.closest && e.target.closest('input, textarea, select, button, a')) return;
      const deck = currentDeck();
      if (!deck.length) return;
      if (e.code === 'Space') {
        e.preventDefault();
        state.card.back = !state.card.back;
        render({ scroll: false });
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        state.card.idx = (state.card.idx + 1) % deck.length;
        state.card.back = false;
        render({ scroll: false });
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        state.card.idx = (state.card.idx - 1 + deck.length) % deck.length;
        state.card.back = false;
        render({ scroll: false });
      }
    });
  }

  if (!location.hash) location.hash = '#/today';
  bindGlobalEvents();
  window.addEventListener('hashchange', () => render());
  render();
})();
