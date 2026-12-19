/* 今天吃啥 · 页面交互 */
(function () {
  'use strict';

  var E = window.JZC_ENGINE;
  var DATA_ING = window.JZC_INGREDIENTS || { categories: [], ingredients: [] };
  var RECIPES = window.JZC_RECIPES || [];
  var INDEX = E.buildIndex(DATA_ING);
  var PANTRY = INDEX.pantry;
  var CATS = DATA_ING.categories || [];
  var TOP_ING = E.topIngredients(RECIPES, 28);
  var BY_ID = {};
  RECIPES.forEach(function (r) { BY_ID[r.id] = r; });

  var FAV_KEY = 'jzc-fav-v1';
  var SERV = [2, 3, 4];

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
    toastTimer = setTimeout(function () { toastEl.classList.remove('show'); }, 1800);
  }
  function spicyBadge(r) {
    return '<span class="mbadge spicy s' + r.spicy + '">' + E.SPICY_EMOJI[r.spicy] + ' ' + E.SPICY_LABEL[r.spicy] + '</span>';
  }
  function bottomNav(active) {
    return '<nav class="tabbar" aria-label="底部导航">' +
      '<a class="nav-item' + (active === 'home' ? ' on' : '') + '" href="#/"><span class="ico">🍳</span><span>找菜</span></a>' +
      '<a class="nav-item' + (active === 'fav' ? ' on' : '') + '" href="#/fav"><span class="ico">❤️</span><span>收藏</span></a>' +
      '</nav>';
  }
  function cardHtml(r, miss) {
    miss = miss || [];
    var cw = E.cookwareShorts(r.cookware).join(' + ');
    return '<article class="rcard" data-id="' + esc(r.id) + '" role="button" tabindex="0">' +
      '<div class="rcard-emoji">' + esc(r.emoji) + '</div>' +
      '<div class="rcard-body">' +
        '<div class="rcard-top"><h3>' + esc(r.name) + '</h3><span class="badge cat">' + esc(r.category) + '</span></div>' +
        '<p class="rcard-desc">' + esc(r.desc) + '</p>' +
        '<div class="meta">' +
          '<span class="mbadge">⏱ ' + E.formatTime(r.time) + '</span>' +
          '<span class="mbadge">' + esc(cw) + '</span>' +
          spicyBadge(r) +
          '<span class="mbadge">' + esc(r.difficulty) + '</span>' +
        '</div>' +
        (miss.length ? '<div class="miss">还差：' + miss.map(esc).join('、') + '</div>' : '') +
      '</div>' +
    '</article>';
  }
  function openDetail(id, fromHash) {
    state.detailFrom = fromHash || '#/';
    state.servings = 2;
    state.detailMissing = [];
    if (fromHash === '#/result' && state.result) {
      var hit = state.result.list.filter(function (x) { return x.r.id === id; })[0];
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
          '<h1>今天吃啥 <span class="hero-emoji">🍜</span></h1>' +
          '<p class="sub">陕西家常 · 冰箱里有啥做啥</p>' +
        '</div>' +
      '</header>' +
      '<main class="page">' +
        '<section class="panel">' +
          '<div class="panel-head"><h2><span class="step">1</span>选食材</h2><span class="muted" id="selHint"></span></div>' +
          '<div id="selectedBar" class="selected-bar"></div>' +
          '<div class="search-wrap">' +
            '<span class="search-ico">🔍</span>' +
            '<input id="ingSearch" type="search" placeholder="搜食材：番茄、土豆、五花肉…" autocomplete="off" enterkeyhint="done" aria-label="搜索食材">' +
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
        '<button class="cta" id="goBtn" type="button">看看能做啥 🍳</button>' +
        '<p class="footnote">💡 在浏览器菜单里选「添加到主屏幕」，以后就像 App 一样打开</p>' +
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
    var tabs = [{ id: '常用', emoji: '⭐' }].concat(CATS);
    el.innerHTML = tabs.map(function (c) {
      return '<button type="button" class="cat-tab' + (state.cat === c.id ? ' on' : '') + '" data-cat="' + esc(c.id) + '">' +
        esc(c.emoji || '') + ' ' + esc(c.id) + '</button>';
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
      el.innerHTML = '<div class="empty-tip">没找到「' + esc(state.search) + '」，换个叫法试试（比如 番茄 → 西红柿）</div>';
      return;
    }
    el.innerHTML = list.map(function (e) {
      var on = state.selected.has(e.name);
      return '<button type="button" class="chip ing-chip' + (on ? ' on' : '') + '" data-name="' + esc(e.name) + '" aria-pressed="' + on + '">' +
        (e.emoji ? '<span class="chip-emo">' + esc(e.emoji) + '</span>' : '') + esc(e.name) +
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
      var e = INDEX.byName.get(n);
      return '<span class="sel-chip">' + (e && e.emoji ? '<span>' + esc(e.emoji) + '</span>' : '') + esc(n) +
        '<button type="button" data-remove="' + esc(n) + '" aria-label="移除' + esc(n) + '">✕</button></span>';
    }).join('') + '<button type="button" class="sel-clear" id="selClear">清空</button>';
  }

  function renderCwChips() {
    var el = document.getElementById('cwChips');
    if (!el) return;
    el.innerHTML = E.COOKWARE.map(function (c) {
      var on = state.cookware.has(c.id);
      return '<button type="button" class="chip cw-chip' + (on ? ' on' : '') + '" data-cw="' + c.id + '" title="' + esc(c.name) + '" aria-pressed="' + on + '">' +
        '<span class="chip-emo">' + c.emoji + '</span>' + esc(c.short) + (on ? '<span class="tick">✓</span>' : '') + '</button>';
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
  function showSearchMsg(msg) {
    var el = document.getElementById('searchMsg');
    if (!el) return;
    el.textContent = msg;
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
      var name = E.resolveIngredient(INDEX, q);
      if (!name) {
        var hits = E.searchIngredients(INDEX, q);
        if (hits.length === 1) name = hits[0].name;
      }
      if (name) {
        state.selected.add(name);
        state.search = '';
        search.value = '';
        refreshIngredientUI();
        updateSearchClear();
        showSearchMsg('已加入：' + name);
        toast('已加入：' + name);
      } else {
        showSearchMsg('没找到「' + q + '」，换个叫法试试（比如 番茄 → 西红柿）');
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
      if (!state.selected.size) {
        toast('先选几样食材吧 🥬');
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
    return cardHtml(x.r, x.miss);
  }

  function fallbackHtml(res) {
    var h = res.hints || {};
    var sug = res.suggestions || [];
    var html = '<section class="fallback">';
    var title = res.strictCount > 0 ? '主料齐全的菜不够 3 道，再加点料'
      : (res.list.length ? '还没凑出主料齐全的菜，再加点料' : '暂时没找到能做的菜');
    html += '<h3>' + title + '</h3>';
    if (sug.length) {
      html += '<p>再加这些就能多做几道：</p><div class="chips fb-chips">' + sug.map(function (s) {
        return '<button type="button" class="chip fb-chip" data-add="' + esc(s.name) + '"><span class="plus">＋</span>' + esc(s.name) +
          ' <small>可多做 ' + s.add + ' 道</small></button>';
      }).join('') + '</div>';
    }
    var hintBtns = [];
    if (h.time) hintBtns.push('<button type="button" class="hint-btn" data-relax="time">把时间放宽到「不限」→ 还能多做 ' + h.time + ' 道</button>');
    if (h.cookware) hintBtns.push('<button type="button" class="hint-btn" data-relax="cookware">把厨具全勾上 → 还能多做 ' + h.cookware + ' 道</button>');
    if (h.spicy) hintBtns.push('<button type="button" class="hint-btn" data-relax="spicy">辣度放宽到「不限」→ 还能多做 ' + h.spicy + ' 道</button>');
    if (hintBtns.length) html += '<div class="hint-list">' + hintBtns.join('') + '</div>';
    if (!sug.length && !hintBtns.length) html += '<p class="muted">回首页调整一下食材或条件再试试吧。</p>';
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
    var cards = res.list.map(resultCardHtml).join('');
    var fb = res.strictCount < 3 ? fallbackHtml(res) : '';
    app.innerHTML =
      '<header class="topbar"><button class="back" id="backBtn" type="button" aria-label="返回首页">‹</button><h1>能做这些</h1><span class="topbar-side"></span></header>' +
      '<main class="page">' +
        '<div class="ctx">' +
          '<div class="ctx-line"><b>食材</b>' + (names.length ? names.map(esc).join('、') : '无') + '</div>' +
          '<div class="ctx-line"><b>条件</b>' + esc(timeLabel) + ' · ' + esc(spicyLabel) + ' · ' + esc(cwLabel) + '</div>' +
        '</div>' +
        cards +
        (res.list.length ? '<button class="shuffle-btn" id="shuffleBtn" type="button">🔄 换一批</button>' : '') +
        fb +
      '</main>' + bottomNav('home');

    document.getElementById('backBtn').addEventListener('click', function () { location.hash = '#/'; });
    bindCards(app, '#/result');
    var sh = document.getElementById('shuffleBtn');
    if (sh) sh.addEventListener('click', function () {
      var before = res.list.map(function (x) { return x.r.id; }).join(',');
      runRecommend();
      var after = state.result.list.map(function (x) { return x.r.id; }).join(',');
      if (before === after) toast('能推的就这几道啦，加点食材试试');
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

  /* ---------------- 菜谱详情 ---------------- */
  function detailNavActive() {
    return state.detailFrom === '#/fav' ? 'fav' : 'home';
  }

  function renderDetail(id) {
    var r = BY_ID[id];
    if (!r) { location.hash = '#/'; return; }
    var miss = state.detailMissing || [];
    var serv = state.servings;
    var isFav = state.fav.has(r.id);
    var cw = E.cookwareShorts(r.cookware).map(esc).join(' + ');

    function rowHtml(m) {
      return '<li><span class="iname">' + esc(m.name) + '</span>' +
        '<span class="iqty" data-q="' + m.qty + '" data-u="' + esc(m.unit) + '">' + E.formatQty(m.qty, m.unit, serv) + '</span></li>';
    }

    app.innerHTML =
      '<header class="topbar"><button class="back" id="backBtn" type="button" aria-label="返回">‹</button><h1>' + esc(r.name) + '</h1><span class="topbar-side"></span></header>' +
      '<main class="page detail">' +
        '<section class="dhero">' +
          '<div class="dhero-emoji">' + esc(r.emoji) + '</div>' +
          '<h2>' + esc(r.name) + '</h2>' +
          '<p>' + esc(r.desc) + '</p>' +
          '<div class="meta center">' +
            '<span class="badge cat">' + esc(r.category) + '</span>' +
            '<span class="mbadge">⏱ ' + E.formatTime(r.time) + '</span>' +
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
          '<ul class="ing-list">' + r.main.map(rowHtml).join('') + '</ul>' +
          '<h3 class="sub-h">辅料 / 调料</h3>' +
          '<ul class="ing-list aux">' + r.aux.map(rowHtml).join('') + '</ul>' +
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
          r.tips.map(function (t) { return '<p>💡 ' + esc(t) + '</p>'; }).join('') +
        '</section>' +
        '<button type="button" class="fav-btn' + (isFav ? ' on' : '') + '" id="favBtn">' + (isFav ? '❤️ 已收藏' : '🤍 收藏这道菜') + '</button>' +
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
      else { state.fav.add(r.id); toast('已收藏 ❤️'); }
      saveFav();
      var on = state.fav.has(r.id);
      this.classList.toggle('on', on);
      this.textContent = on ? '❤️ 已收藏' : '🤍 收藏这道菜';
    });
  }

  /* ---------------- 收藏 ---------------- */
  function renderFav() {
    var list = RECIPES.filter(function (r) { return state.fav.has(r.id); });
    app.innerHTML =
      '<header class="hero hero-sm"><div class="hero-inner"><h1>我的收藏 <span class="hero-emoji">❤️</span></h1>' +
        '<p class="sub">' + (list.length ? '一共 ' + list.length + ' 道爱吃的菜' : '收藏的菜会出现在这里') + '</p></div></header>' +
      '<main class="page">' +
        (list.length ? list.map(function (r) { return cardHtml(r, []); }).join('') :
          '<div class="empty-fav"><div class="empty-emoji">🍽️</div><p>还没有收藏的菜</p><a class="empty-link" href="#/">去「找菜」逛逛 →</a></div>') +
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
    } else if (h === '/fav') {
      renderFav();
    } else {
      renderHome();
    }
    window.scrollTo(0, 0);
  }

  window.addEventListener('hashchange', route);
  route();

  if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) {
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('./sw.js').catch(function () {});
    });
  }
})();
