/* 今天吃啥 · 页面交互 */
(function () {
  'use strict';

  var E = window.JZC_ENGINE;
  var I = window.JZC_ICONS;
  var DATA_ING = window.JZC_INGREDIENTS || { categories: [], ingredients: [] };
  var RECIPES = window.JZC_RECIPES || [];
  var INDEX = E.buildIndex(DATA_ING);
  var PANTRY = INDEX.pantry;
  var CATS = DATA_ING.categories || [];
  var TOP_ING = E.topIngredients(RECIPES, 28);
  var BY_ID = {};
  RECIPES.forEach(function (r) { BY_ID[r.id] = r; });

  var RECIPE_CAT_ORDER = [
    '全部', '腊味腌菜', '陕味主食', '陕味小吃', '陕味家常菜',
    '川湘家常', '南北风味', '干锅砂锅', '家常热菜', '家常凉菜',
    '家常主食', '汤羹', '粥品甜水', '烘焙简餐', '家常小吃'
  ];
  var presentCats = new Set(RECIPES.map(function (r) { return r.category; }));
  var LIB_CATS = RECIPE_CAT_ORDER.filter(function (c) { return c === '全部' || presentCats.has(c); });
  presentCats.forEach(function (c) { if (LIB_CATS.indexOf(c) === -1) LIB_CATS.push(c); });

  var FAV_KEY = 'jzc-fav-v1';
  var SERV = [2, 3, 4];
  var LIB_PAGE = 24;

  var app = document.getElementById('app');
  var toastEl = document.getElementById('toast');
  var toastTimer = null;

  var state = {
    selected: new Set(),
    cookware: new Set(E.ALL_COOKWARE),
    maxTime: Infinity,
    maxSpicy: 2,
    cat: '常用',
    search: '',
    libQuery: '',
    libCat: '全部',
    libLimit: LIB_PAGE,
    result: null,
    detailMissing: [],
    detailFrom: '#/',
    servings: 2,
    fav: loadFav()
  };

  /* ---------------- 基础工具 ---------------- */
  function loadFav() {
    try {
      var arr = JSON.parse(localStorage.getItem(FAV_KEY) || '[]');
      return new Set(arr.filter(function (id) { return BY_ID[id]; }));
    } catch (e) { return new Set(); }
  }
  function saveFav() {
    try { localStorage.setItem(FAV_KEY, JSON.stringify(Array.from(state.fav))); } catch (e) {}
  }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function toast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove('show'); }, 2000);
  }
  function spicyBadge(r) {
    return '<span class="mbadge spicy s' + r.spicy + '">' + I.uiSvg('flame' + r.spicy, 'mi-ico') + ' ' + E.SPICY_LABEL[r.spicy] + '</span>';
  }
  function bottomNav(active) {
    return '<nav class="tabbar" aria-label="底部导航">' +
      '<a class="nav-item' + (active === 'home' ? ' on' : '') + '" href="#/"><span class="ico">' + I.uiSvg('home') + '</span><span>找菜</span></a>' +
      '<a class="nav-item' + (active === 'lib' ? ' on' : '') + '" href="#/library"><span class="ico">' + I.uiSvg('book') + '</span><span>菜库</span></a>' +
      '<a class="nav-item' + (active === 'fav' ? ' on' : '') + '" href="#/fav"><span class="ico">' + I.uiSvg(active === 'fav' ? 'heart-on' : 'heart') + '</span><span>收藏</span></a>' +
      '</nav>';
  }
  function cardHtml(r, miss, matched) {
    miss = miss || [];
    matched = matched || [];
    var cw = E.cookwareShorts(r.cookware).join(' + ');
    return '<article class="rcard" data-id="' + esc(r.id) + '" role="button" tabindex="0">' +
      '<div class="rcard-media">' + I.dishHtml(r) + '</div>' +
      '<div class="rcard-body">' +
        '<div class="rcard-top"><h3>' + esc(r.name) + '</h3><span class="badge cat">' + esc(r.category) + '</span></div>' +
        '<p class="rcard-desc">' + esc(r.desc) + '</p>' +
        '<div class="meta">' +
          '<span class="mbadge">' + I.uiSvg('clock', 'mi-ico') + ' ' + E.formatTime(r.time) + '</span>' +
          '<span class="mbadge">' + esc(cw) + '</span>' +
          spicyBadge(r) +
          '<span class="mbadge">' + esc(r.difficulty) + '</span>' +
        '</div>' +
        (matched.length || miss.length
          ? '<div class="tag-row">' +
              (matched.length ? '<span class="hit">含：' + matched.map(esc).join('、') + '</span>' : '') +
              (miss.length ? '<span class="miss">还差：' + miss.map(esc).join('、') + '</span>' : '') +
            '</div>'
          : '') +
      '</div>' +
    '</article>';
  }
  function openDetail(id, fromHash) {
    state.detailFrom = fromHash || '#/';
    state.servings = 2;
    state.detailMissing = [];
    if (fromHash === '#/result' && state.result) {
      var hit = state.result.list.concat(state.result.partial || []).filter(function (x) { return x.r.id === id; })[0];
      if (hit) state.detailMissing = hit.miss;
    }
    location.hash = '#/recipe/' + encodeURIComponent(id);
  }
  function bindCards(root, fromHash) {
    root.querySelectorAll('.rcard').forEach(function (el) {
      function go() { openDetail(el.getAttribute('data-id'), fromHash); }
      el.addEventListener('click', go);
      el.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(); }
      });
    });
  }

  /* ---------------- 首页 ---------------- */
  function renderHome() {
    app.innerHTML =
      '<header class="hero">' +
        '<div class="hero-inner">' +
          '<h1>今天吃啥 <span class="hero-icon">' + I.uiSvg('bowl') + '</span></h1>' +
          '<p class="sub">共 ' + RECIPES.length + ' 道家常菜 · 陕味 / 腊味 / 南北风味</p>' +
        '</div>' +
      '</header>' +
      '<main class="page">' +
        '<section class="panel">' +
          '<div class="panel-head"><h2><span class="step">1</span>选食材</h2><span class="muted" id="selHint"></span></div>' +
          '<div id="selectedBar" class="selected-bar"></div>' +
          '<div class="search-wrap">' +
            '<span class="search-ico">' + I.uiSvg('search') + '</span>' +
            '<input id="ingSearch" type="search" placeholder="搜食材或菜名：腊肉、番茄…" autocomplete="off" enterkeyhint="done" aria-label="搜索食材">' +
            '<button id="searchClear" class="search-clear" type="button" aria-label="清空搜索" hidden>✕</button>' +
          '</div>' +
          '<div id="searchMsg" class="search-msg" hidden></div>' +
          '<div class="cat-tabs" id="catTabs"></div>' +
          '<div class="chips ing-chips" id="ingChips"></div>' +
        '</section>' +
        '<section class="panel">' +
          '<div class="panel-head"><h2><span class="step">2</span>厨具</h2><span class="muted">默认全选，没有的取消</span></div>' +
          '<div class="chips cw-chips" id="cwChips"></div>' +
        '</section>' +
        '<section class="panel">' +
          '<div class="panel-head"><h2><span class="step">3</span>时间</h2></div>' +
          '<div class="seg" id="timeSeg"></div>' +
          '<div class="subrow"><span class="subrow-label">辣度</span><div class="seg small" id="spicySeg"></div></div>' +
        '</section>' +
        '<button class="cta" id="goBtn" type="button">看看能做啥</button>' +
        '<p class="footnote">想直接按菜名找？点击底部「菜库」搜索全部 ' + RECIPES.length + ' 道菜</p>' +
      '</main>' + bottomNav('home');

    renderCatTabs();
    renderIngChips();
    renderCwChips();
    renderSelectedBar();
    renderSegs();
    updateSelHint();
    bindHomeEvents();
  }

  function renderCatTabs() {
    var el = document.getElementById('catTabs');
    if (!el) return;
    var tabs = [{ id: '常用' }].concat(CATS);
    el.innerHTML = tabs.map(function (c) {
      return '<button type="button" class="cat-tab' + (state.cat === c.id ? ' on' : '') + '" data-cat="' + esc(c.id) + '">' +
        '<span class="tab-svg">' + I.catSvg(c.id) + '</span>' + esc(c.id) + '</button>';
    }).join('');
  }

  function renderIngChips() {
    var el = document.getElementById('ingChips');
    if (!el) return;
    var list;
    if (state.search) {
      list = E.searchIngredients(INDEX, state.search);
    } else if (state.cat === '常用') {
      list = TOP_ING.map(function (n) { return INDEX.byName.get(n); }).filter(Boolean);
    } else {
      list = INDEX.entries.filter(function (e) { return e.cat === state.cat; });
    }
    if (!list.length) {
      var q = state.search.trim();
      var dishHits = q ? E.searchRecipes(RECIPES, INDEX, q, '全部') : [];
      var tip = '';
      if (q && E.isPantry(INDEX, q)) {
        tip = '「' + esc(q) + '」是默认基础调料，家里常备，不用勾选也算有。';
      } else if (dishHits.length) {
        tip = '没找到叫「' + esc(q) + '」的食材，但菜库里有 ' + dishHits.length + ' 道相关菜：' +
          '<button type="button" class="inline-jump" data-jump-lib="' + esc(q) + '">去菜库查看 →</button>';
      } else {
        tip = '没找到「' + esc(q) + '」，换个叫法试试（比如 番茄→西红柿、洋芋→土豆、咸肉→腊肉）';
      }
      el.innerHTML = '<div class="empty-tip">' + tip + '</div>';
      return;
    }
    el.innerHTML = list.map(function (e) {
      var on = state.selected.has(e.name);
      return '<button type="button" class="chip ing-chip' + (on ? ' on' : '') + '" data-name="' + esc(e.name) + '" aria-pressed="' + on + '">' +
        '<span class="chip-svg">' + I.ingredientSvg(e.name) + '</span><span>' + esc(e.name) + '</span>' +
        (on ? '<span class="tick">✓</span>' : '') + '</button>';
    }).join('');
  }

  function renderSelectedBar() {
    var el = document.getElementById('selectedBar');
    if (!el) return;
    var names = Array.from(state.selected);
    if (!names.length) {
      el.innerHTML = '<span class="muted">还没选食材，点下面的食材加进来（至少选 1 样）</span>';
      return;
    }
    el.innerHTML = names.map(function (n) {
      return '<span class="sel-chip"><span class="chip-svg sm">' + I.ingredientSvg(n) + '</span>' + esc(n) +
        '<button type="button" data-remove="' + esc(n) + '" aria-label="移除' + esc(n) + '">✕</button></span>';
    }).join('') + '<button type="button" class="sel-clear" id="selClear">清空</button>';
  }

  function renderCwChips() {
    var el = document.getElementById('cwChips');
    if (!el) return;
    el.innerHTML = E.COOKWARE.map(function (c) {
      var on = state.cookware.has(c.id);
      return '<button type="button" class="chip cw-chip' + (on ? ' on' : '') + '" data-cw="' + c.id + '" title="' + esc(c.name) + '" aria-pressed="' + on + '">' +
        '<span class="chip-svg">' + I.cookwareSvg(c.id) + '</span><span>' + esc(c.short) + '</span>' + (on ? '<span class="tick">✓</span>' : '') + '</button>';
    }).join('');
  }

  function renderSegs() {
    var t = document.getElementById('timeSeg');
    var s = document.getElementById('spicySeg');
    if (t) {
      t.innerHTML = E.TIME_OPTIONS.map(function (o) {
        return '<button type="button" class="' + (state.maxTime === o.value ? 'on' : '') + '" data-time="' + (o.value === Infinity ? 'inf' : o.value) + '">' + o.label + '</button>';
      }).join('');
    }
    if (s) {
      s.innerHTML = E.SPICY_OPTIONS.map(function (o) {
        return '<button type="button" class="' + (state.maxSpicy === o.value ? 'on' : '') + '" data-spicy="' + o.value + '">' + o.label + '</button>';
      }).join('');
    }
  }

  function updateSelHint() {
    var el = document.getElementById('selHint');
    if (el) el.innerHTML = '已选 <b>' + state.selected.size + '</b> 样';
  }
  function updateSearchClear() {
    var btn = document.getElementById('searchClear');
    if (btn) btn.hidden = !state.search;
  }
  function showSearchMsg(htmlOrText, isHtml) {
    var el = document.getElementById('searchMsg');
    if (!el) return;
    if (isHtml) el.innerHTML = htmlOrText;
    else el.textContent = htmlOrText;
    el.hidden = false;
  }
  function refreshIngredientUI() {
    renderIngChips();
    renderSelectedBar();
    updateSelHint();
  }
  function toggleIngredient(name) {
    if (!name) return;
    if (state.selected.has(name)) state.selected.delete(name);
    else state.selected.add(name);
    refreshIngredientUI();
  }

  function tryCommitPendingSearch(searchInput) {
    var q = (searchInput && searchInput.value ? searchInput.value : state.search).trim();
    if (!q) return false;
    var name = E.resolveIngredient(INDEX, q);
    if (!name) {
      var hits = E.searchIngredients(INDEX, q);
      if (hits.length === 1) name = hits[0].name;
    }
    if (name) {
      state.selected.add(name);
      state.search = '';
      if (searchInput) searchInput.value = '';
      refreshIngredientUI();
      updateSearchClear();
      toast('已加入：' + name);
      return true;
    }
    return false;
  }

  function bindHomeEvents() {
    var search = document.getElementById('ingSearch');
    search.value = state.search;
    updateSearchClear();

    search.addEventListener('input', function () {
      state.search = search.value;
      var msg = document.getElementById('searchMsg');
      if (msg) msg.hidden = true;
      renderIngChips();
      updateSearchClear();
    });
    search.addEventListener('keydown', function (e) {
      if (e.key !== 'Enter') return;
      e.preventDefault();
      var q = search.value.trim();
      if (!q) return;
      if (tryCommitPendingSearch(search)) {
        showSearchMsg('已加入该食材，点击下方「看看能做啥」即可推荐');
        return;
      }
      var hits = E.searchIngredients(INDEX, q);
      if (hits.length > 1) {
        showSearchMsg('找到 ' + hits.length + ' 样含「' + q + '」的食材，请点选下方标签加入');
      } else if (E.isPantry(INDEX, q)) {
        showSearchMsg('「' + q + '」属于默认基础调料，不用勾选也算家里有');
      } else {
        var dishHits = E.searchRecipes(RECIPES, INDEX, q, '全部');
        if (dishHits.length) {
          showSearchMsg('没找到叫「' + esc(q) + '」的食材，但菜库有 ' + dishHits.length + ' 道相关菜：' +
            '<button type="button" class="inline-jump" data-jump-lib="' + esc(q) + '">去菜库查看 →</button>', true);
        } else {
          showSearchMsg('没找到「' + q + '」，换个叫法试试（比如 番茄→西红柿、洋芋→土豆、咸肉→腊肉）');
        }
      }
    });

    document.getElementById('searchClear').addEventListener('click', function () {
      state.search = '';
      search.value = '';
      renderIngChips();
      updateSearchClear();
      var msg = document.getElementById('searchMsg');
      if (msg) msg.hidden = true;
      search.focus();
    });

    document.getElementById('ingChips').addEventListener('click', function (e) {
      var btn = e.target.closest('.ing-chip');
      if (!btn) return;
      toggleIngredient(btn.getAttribute('data-name'));
    });

    document.getElementById('selectedBar').addEventListener('click', function (e) {
      var rm = e.target.closest('[data-remove]');
      if (rm) { toggleIngredient(rm.getAttribute('data-remove')); return; }
      if (e.target.closest('#selClear')) {
        state.selected.clear();
        refreshIngredientUI();
        toast('已清空食材');
      }
    });

    document.getElementById('catTabs').addEventListener('click', function (e) {
      var t = e.target.closest('.cat-tab');
      if (!t) return;
      state.cat = t.getAttribute('data-cat');
      if (state.search) {
        state.search = '';
        search.value = '';
        updateSearchClear();
      }
      var msg = document.getElementById('searchMsg');
      if (msg) msg.hidden = true;
      renderCatTabs();
      renderIngChips();
    });

    document.getElementById('cwChips').addEventListener('click', function (e) {
      var b = e.target.closest('.cw-chip');
      if (!b) return;
      var id = b.getAttribute('data-cw');
      if (state.cookware.has(id)) state.cookware.delete(id);
      else state.cookware.add(id);
      renderCwChips();
    });

    document.getElementById('timeSeg').addEventListener('click', function (e) {
      var b = e.target.closest('button');
      if (!b) return;
      var v = b.getAttribute('data-time');
      state.maxTime = v === 'inf' ? Infinity : Number(v);
      renderSegs();
    });

    document.getElementById('spicySeg').addEventListener('click', function (e) {
      var b = e.target.closest('button');
      if (!b) return;
      state.maxSpicy = Number(b.getAttribute('data-spicy'));
      renderSegs();
    });

    document.getElementById('goBtn').addEventListener('click', function () {
      // 如果搜索框里还残留未点选但唯一命中的食材（比如输入"腊肉"直接点按钮），自动加入！
      if (state.search && state.search.trim()) {
        tryCommitPendingSearch(search);
      }
      if (!state.selected.size) {
        var q = search.value.trim();
        if (q) {
          var hits = E.searchIngredients(INDEX, q);
          if (hits.length > 1) {
            toast('找到 ' + hits.length + ' 样食材，请先点选标签');
            return;
          }
          var dishHits = E.searchRecipes(RECIPES, INDEX, q, '全部');
          if (dishHits.length) {
            state.libQuery = q;
            state.libCat = '全部';
            state.libLimit = LIB_PAGE;
            location.hash = '#/library';
            return;
          }
        }
        toast('先选几样食材吧');
        var cta = document.getElementById('goBtn');
        cta.classList.remove('shake');
        void cta.offsetWidth;
        cta.classList.add('shake');
        return;
      }
      runRecommend();
      location.hash = '#/result';
    });
  }

  /* ---------------- 推荐结果 ---------------- */
  function runRecommend() {
    state.result = E.recommend(RECIPES, {
      selected: state.selected,
      cookware: state.cookware,
      maxTime: state.maxTime,
      maxSpicy: state.maxSpicy,
      pantry: PANTRY
    });
  }

  function resultCardHtml(x) {
    return cardHtml(x.r, x.miss, x.matched);
  }

  function fallbackHtml(res) {
    var h = res.hints || {};
    var sug = res.suggestions || [];
    var html = '<section class="fallback">';
    var title = res.strictCount > 0 ? '主料齐全的相关菜不够 3 道，再加点料'
      : (res.list.length ? '还没凑出主料齐全的相关菜，再加点料' : '只用这些主料暂时还差 2 样，再加点料就能做');
    html += '<h3>' + title + '</h3>';
    if (sug.length) {
      html += '<p>再加这些就能解锁/补齐含已选食材的菜：</p><div class="chips fb-chips">' + sug.map(function (s) {
        return '<button type="button" class="chip fb-chip" data-add="' + esc(s.name) + '"><span class="plus">＋</span>' +
          '<span class="chip-svg sm">' + I.ingredientSvg(s.name) + '</span>' + esc(s.name) +
          ' <small>相关 +' + s.add + ' 道</small></button>';
      }).join('') + '</div>';
    }
    var hintBtns = [];
    if (h.time) hintBtns.push('<button type="button" class="hint-btn" data-relax="time">把时间放宽到「不限」→ 还能多做 ' + h.time + ' 道</button>');
    if (h.cookware) hintBtns.push('<button type="button" class="hint-btn" data-relax="cookware">把厨具全勾上 → 还能多做 ' + h.cookware + ' 道</button>');
    if (h.spicy) hintBtns.push('<button type="button" class="hint-btn" data-relax="spicy">辣度放宽到「不限」→ 还能多做 ' + h.spicy + ' 道</button>');
    if (hintBtns.length) html += '<div class="hint-list">' + hintBtns.join('') + '</div>';
    if (!sug.length && !hintBtns.length) html += '<p class="muted">回首页调整一下食材或条件，或去「菜库」直接搜菜名。</p>';
    html += '</section>';
    return html;
  }

  function renderResult() {
    if (!state.result) { location.hash = '#/'; return; }
    var res = state.result;
    var names = Array.from(state.selected);
    var timeLabel = state.maxTime === Infinity ? '时间不限' : '≤' + state.maxTime + ' 分钟';
    var spicyLabel = state.maxSpicy === 2 ? '辣度不限' : (state.maxSpicy === 1 ? '微辣及以下' : '不辣');
    var cwLabel = state.cookware.size === E.ALL_COOKWARE.length ? '厨具全部' : '厨具 ' + state.cookware.size + ' 种';
    var totalRel = res.strictCount + res.nearCount;
    var summary = totalRel
      ? '共匹配 ' + totalRel + ' 道相关菜（主料齐全 ' + res.strictCount + ' 道' + (res.nearCount ? ' · 差 1 样 ' + res.nearCount + ' 道' : '') + '）'
      : '暂无主料齐全或只差 1 样的相关菜';
    var cards = res.list.map(resultCardHtml).join('');
    var partialHtml = '';
    if (!res.list.length && res.partial && res.partial.length) {
      partialHtml = '<div class="sub-sec-title">含你选食材，但还差 2 样的菜</div>' +
        res.partial.map(resultCardHtml).join('');
    }
    var fb = res.strictCount < 3 ? fallbackHtml(res) : '';
    app.innerHTML =
      '<header class="topbar"><button class="back" id="backBtn" type="button" aria-label="返回首页">‹</button><h1>能做这些</h1><span class="topbar-side"></span></header>' +
      '<main class="page">' +
        '<div class="ctx">' +
          '<div class="ctx-line"><b>食材</b>' + (names.length ? names.map(esc).join('、') : '无') + '</div>' +
          '<div class="ctx-line"><b>条件</b>' + esc(timeLabel) + ' · ' + esc(spicyLabel) + ' · ' + esc(cwLabel) + '</div>' +
          '<div class="ctx-line ctx-sum">' + esc(summary) + '</div>' +
        '</div>' +
        cards +
        (res.list.length ? '<button class="shuffle-btn" id="shuffleBtn" type="button">' + I.uiSvg('shuffle', 'mi-ico') + ' 换一批</button>' : '') +
        fb +
        partialHtml +
      '</main>' + bottomNav('home');

    document.getElementById('backBtn').addEventListener('click', function () { location.hash = '#/'; });
    bindCards(app, '#/result');
    var sh = document.getElementById('shuffleBtn');
    if (sh) sh.addEventListener('click', function () {
      var before = res.list.map(function (x) { return x.r.id; }).join(',');
      runRecommend();
      var after = state.result.list.map(function (x) { return x.r.id; }).join(',');
      if (before === after) toast('相关菜就这几道啦，加点食材试试');
      renderResult();
    });
    bindFallback();
  }

  function bindFallback() {
    app.querySelectorAll('.fb-chip').forEach(function (b) {
      b.addEventListener('click', function () {
        var name = b.getAttribute('data-add');
        state.selected.add(name);
        runRecommend();
        renderResult();
        toast('已加入：' + name);
      });
    });
    app.querySelectorAll('.hint-btn').forEach(function (b) {
      b.addEventListener('click', function () {
        var k = b.getAttribute('data-relax');
        if (k === 'time') { state.maxTime = Infinity; toast('时间已放宽为不限'); }
        if (k === 'cookware') { state.cookware = new Set(E.ALL_COOKWARE); toast('已勾选全部厨具'); }
        if (k === 'spicy') { state.maxSpicy = 2; toast('辣度已放宽为不限'); }
        runRecommend();
        renderResult();
      });
    });
  }

  /* ---------------- 菜库（浏览与搜索全部菜谱） ---------------- */
  function renderLibrary() {
    app.innerHTML =
      '<header class="hero hero-sm"><div class="hero-inner"><h1>全部菜库 <span class="hero-icon">' + I.uiSvg('book') + '</span></h1>' +
        '<p class="sub">共 ' + RECIPES.length + ' 道家常菜 · 搜菜名 / 食材 / 厨具</p></div></header>' +
      '<main class="page">' +
        '<section class="panel lib-panel">' +
          '<div class="search-wrap">' +
            '<span class="search-ico">' + I.uiSvg('search') + '</span>' +
            '<input id="libSearch" type="search" placeholder="搜腊肉、排骨、凉菜、空气炸锅…" autocomplete="off" enterkeyhint="search" aria-label="搜索菜谱">' +
            '<button id="libClear" class="search-clear" type="button" aria-label="清空搜索" hidden>✕</button>' +
          '</div>' +
          '<div class="cat-tabs" id="libCats"></div>' +
          '<div class="lib-count muted" id="libCount"></div>' +
        '</section>' +
        '<div id="libList"></div>' +
        '<button type="button" class="shuffle-btn" id="libMore" hidden>加载更多</button>' +
      '</main>' + bottomNav('lib');

    var search = document.getElementById('libSearch');
    var clearBtn = document.getElementById('libClear');
    search.value = state.libQuery;
    clearBtn.hidden = !state.libQuery;

    function updateLibCats() {
      var el = document.getElementById('libCats');
      if (!el) return;
      el.innerHTML = LIB_CATS.map(function (c) {
        return '<button type="button" class="cat-tab' + (state.libCat === c ? ' on' : '') + '" data-lcat="' + esc(c) + '">' + esc(c) + '</button>';
      }).join('');
    }
    function updateLibList() {
      var hits = E.searchRecipes(RECIPES, INDEX, state.libQuery, state.libCat);
      var shown = hits.slice(0, state.libLimit);
      var listEl = document.getElementById('libList');
      var cntEl = document.getElementById('libCount');
      var moreEl = document.getElementById('libMore');
      if (cntEl) cntEl.textContent = (state.libQuery || state.libCat !== '全部')
        ? '筛选出 ' + hits.length + ' 道菜' + (shown.length < hits.length ? '（当前显示 ' + shown.length + ' 道）' : '')
        : '共 ' + hits.length + ' 道菜，当前显示 ' + shown.length + ' 道';
      if (!hits.length) {
        listEl.innerHTML = '<div class="empty-fav"><p>没找到相关菜谱，换个关键词或分类试试</p></div>';
      } else {
        listEl.innerHTML = shown.map(function (r) { return cardHtml(r, [], []); }).join('');
        bindCards(listEl, '#/library');
      }
      if (moreEl) {
        moreEl.hidden = shown.length >= hits.length;
        if (!moreEl.hidden) moreEl.textContent = '加载更多（剩余 ' + (hits.length - shown.length) + ' 道）';
      }
    }

    updateLibCats();
    updateLibList();

    search.addEventListener('input', function () {
      state.libQuery = search.value;
      state.libLimit = LIB_PAGE;
      clearBtn.hidden = !state.libQuery;
      updateLibList();
    });
    clearBtn.addEventListener('click', function () {
      state.libQuery = '';
      state.libLimit = LIB_PAGE;
      search.value = '';
      clearBtn.hidden = true;
      updateLibList();
      search.focus();
    });
    document.getElementById('libCats').addEventListener('click', function (e) {
      var b = e.target.closest('[data-lcat]');
      if (!b) return;
      state.libCat = b.getAttribute('data-lcat');
      state.libLimit = LIB_PAGE;
      updateLibCats();
      updateLibList();
    });
    document.getElementById('libMore').addEventListener('click', function () {
      state.libLimit += LIB_PAGE;
      updateLibList();
    });
  }

  /* ---------------- 菜谱详情 ---------------- */
  function detailNavActive() {
    if (state.detailFrom === '#/fav') return 'fav';
    if (state.detailFrom === '#/library') return 'lib';
    return 'home';
  }

  function renderDetail(id) {
    var r = BY_ID[id];
    if (!r) { location.hash = '#/'; return; }
    var miss = state.detailMissing || [];
    var serv = state.servings;
    var isFav = state.fav.has(r.id);
    var cw = E.cookwareShorts(r.cookware).map(esc).join(' + ');

    function mainRowHtml(m) {
      return '<li><span class="iname"><span class="row-svg">' + I.ingredientSvg(m.name) + '</span>' + esc(m.name) + '</span>' +
        '<span class="iqty" data-q="' + m.qty + '" data-u="' + esc(m.unit) + '">' + E.formatQty(m.qty, m.unit, serv) + '</span></li>';
    }
    function auxRowHtml(m) {
      return '<li><span class="iname">' + esc(m.name) + '</span>' +
        '<span class="iqty" data-q="' + m.qty + '" data-u="' + esc(m.unit) + '">' + E.formatQty(m.qty, m.unit, serv) + '</span></li>';
    }

    app.innerHTML =
      '<header class="topbar"><button class="back" id="backBtn" type="button" aria-label="返回">‹</button><h1>' + esc(r.name) + '</h1><span class="topbar-side"></span></header>' +
      '<main class="page detail">' +
        '<section class="dhero">' +
          '<div class="dhero-media">' + I.dishHtml(r, 'lg') + '</div>' +
          '<h2>' + esc(r.name) + '</h2>' +
          '<p>' + esc(r.desc) + '</p>' +
          '<div class="meta center">' +
            '<span class="badge cat">' + esc(r.category) + '</span>' +
            '<span class="mbadge">' + I.uiSvg('clock', 'mi-ico') + ' ' + E.formatTime(r.time) + '</span>' +
            '<span class="mbadge">' + cw + '</span>' +
            spicyBadge(r) +
            '<span class="mbadge">' + esc(r.difficulty) + '</span>' +
          '</div>' +
          (miss.length ? '<div class="miss big">按你选的食材，还差：' + miss.map(esc).join('、') + '</div>' : '') +
        '</section>' +
        '<section class="panel">' +
          '<div class="panel-head"><h2>份量</h2><span class="muted">用料自动换算</span></div>' +
          '<div class="seg" id="servSeg">' + SERV.map(function (n) {
            return '<button type="button" data-serv="' + n + '" class="' + (n === serv ? 'on' : '') + '">' + n + ' 人份</button>';
          }).join('') + '</div>' +
        '</section>' +
        '<section class="panel">' +
          '<h2>用料</h2>' +
          '<h3 class="sub-h">主料</h3>' +
          '<ul class="ing-list">' + r.main.map(mainRowHtml).join('') + '</ul>' +
          '<h3 class="sub-h">辅料 / 调料</h3>' +
          '<ul class="ing-list aux">' + r.aux.map(auxRowHtml).join('') + '</ul>' +
          '<p class="muted small">油盐酱醋、葱姜蒜等基础调料默认家里有，不算缺料；盐量按少盐家常口径。</p>' +
        '</section>' +
        '<section class="panel">' +
          '<div class="panel-head"><h2>做法</h2><span class="muted">共 ' + r.time + ' 分钟（含备菜）</span></div>' +
          '<ol class="steps">' + r.steps.map(function (s, i) {
            return '<li><span class="snum">' + (i + 1) + '</span><div class="stext"><p>' + esc(s.text) + '</p>' +
              '<span class="smin">约 ' + s.min + ' 分钟</span></div></li>';
          }).join('') + '</ol>' +
        '</section>' +
        '<section class="panel tips">' +
          '<h2>小贴士</h2>' +
          r.tips.map(function (t) { return '<p>• ' + esc(t) + '</p>'; }).join('') +
        '</section>' +
        '<button type="button" class="fav-btn' + (isFav ? ' on' : '') + '" id="favBtn">' + I.uiSvg(isFav ? 'heart-on' : 'heart', 'mi-ico') + (isFav ? ' 已收藏' : ' 收藏这道菜') + '</button>' +
      '</main>' + bottomNav(detailNavActive());

    document.getElementById('backBtn').addEventListener('click', function () {
      location.hash = state.detailFrom || '#/';
    });
    document.getElementById('servSeg').addEventListener('click', function (e) {
      var b = e.target.closest('button[data-serv]');
      if (!b) return;
      state.servings = Number(b.getAttribute('data-serv'));
      document.querySelectorAll('#servSeg button').forEach(function (x) {
        x.classList.toggle('on', Number(x.getAttribute('data-serv')) === state.servings);
      });
      document.querySelectorAll('.iqty').forEach(function (el) {
        el.textContent = E.formatQty(Number(el.getAttribute('data-q')), el.getAttribute('data-u'), state.servings);
      });
    });
    document.getElementById('favBtn').addEventListener('click', function () {
      if (state.fav.has(r.id)) { state.fav.delete(r.id); toast('已取消收藏'); }
      else { state.fav.add(r.id); toast('已收藏'); }
      saveFav();
      var on = state.fav.has(r.id);
      this.classList.toggle('on', on);
      this.innerHTML = I.uiSvg(on ? 'heart-on' : 'heart', 'mi-ico') + (on ? ' 已收藏' : ' 收藏这道菜');
    });
  }

  /* ---------------- 收藏 ---------------- */
  function renderFav() {
    var list = RECIPES.filter(function (r) { return state.fav.has(r.id); });
    app.innerHTML =
      '<header class="hero hero-sm"><div class="hero-inner"><h1>我的收藏 <span class="hero-icon">' + I.uiSvg('heart-on') + '</span></h1>' +
        '<p class="sub">' + (list.length ? '一共 ' + list.length + ' 道爱吃的菜' : '收藏的菜会出现在这里') + '</p></div></header>' +
      '<main class="page">' +
        (list.length ? list.map(function (r) { return cardHtml(r, [], []); }).join('') :
          '<div class="empty-fav"><div class="empty-icon">' + I.uiSvg('bowl') + '</div><p>还没有收藏的菜</p><a class="empty-link" href="#/library">去「菜库」逛逛 →</a></div>') +
      '</main>' + bottomNav('fav');
    bindCards(app, '#/fav');
  }

  /* ---------------- 路由 ---------------- */
  function route() {
    var h = location.hash.replace(/^#/, '') || '/';
    if (h.indexOf('/recipe/') === 0) {
      renderDetail(decodeURIComponent(h.slice('/recipe/'.length)));
    } else if (h === '/result') {
      if (!state.result) { location.hash = '#/'; return; }
      renderResult();
    } else if (h === '/library') {
      renderLibrary();
    } else if (h === '/fav') {
      renderFav();
    } else {
      renderHome();
    }
    window.scrollTo(0, 0);
  }

  app.addEventListener('click', function (e) {
    var jb = e.target.closest('[data-jump-lib]');
    if (!jb) return;
    state.libQuery = jb.getAttribute('data-jump-lib') || '';
    state.libCat = '全部';
    state.libLimit = LIB_PAGE;
    location.hash = '#/library';
  });

  window.addEventListener('hashchange', route);
  route();

  if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) {
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('./sw.js', { updateViaCache: 'none' }).then(function (reg) {
        if (reg && reg.update) reg.update().catch(function () {});
      }).catch(function () {});
    });
  }
})();
