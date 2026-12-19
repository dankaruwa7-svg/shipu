/* 今天吃啥 · 推荐引擎（浏览器 / Node 通用） */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.JZC_ENGINE = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  var COOKWARE = [
    { id: 'stove', name: '燃气灶/电磁炉 + 炒锅/汤锅', short: '炒锅/汤锅', emoji: '🍳' },
    { id: 'pan', name: '平底锅/不粘锅', short: '平底锅', emoji: '🥘' },
    { id: 'ricecooker', name: '电饭煲', short: '电饭煲', emoji: '🍚' },
    { id: 'steamer', name: '蒸锅/蒸笼', short: '蒸锅', emoji: '♨️' },
    { id: 'pressure', name: '高压锅/电压力锅', short: '高压锅', emoji: '🍲' },
    { id: 'microwave', name: '微波炉', short: '微波炉', emoji: '📻' },
    { id: 'oven', name: '烤箱', short: '烤箱', emoji: '🔥' },
    { id: 'airfryer', name: '空气炸锅', short: '空气炸锅', emoji: '🍟' }
  ];
  var ALL_COOKWARE = COOKWARE.map(function (c) { return c.id; });
  var COOKWARE_BY_ID = {};
  COOKWARE.forEach(function (c) { COOKWARE_BY_ID[c.id] = c; });

  var SPICY_LABEL = ['不辣', '微辣', '中辣'];
  var SPICY_EMOJI = ['🟢', '🌶️', '🌶️🌶️'];

  var TIME_OPTIONS = [
    { value: 15, label: '≤15 分钟' },
    { value: 30, label: '≤30 分钟' },
    { value: 60, label: '≤60 分钟' },
    { value: Infinity, label: '不限' }
  ];

  var SPICY_OPTIONS = [
    { value: 2, label: '不限' },
    { value: 1, label: '微辣及以下' },
    { value: 0, label: '不辣' }
  ];

  var DEFAULT_PANTRY = [
    '盐', '食盐', '食用油', '菜籽油', '花生油', '玉米油', '调和油', '熟油',
    '生抽', '老抽', '酱油', '醋', '陈醋', '香醋', '米醋', '白醋',
    '白糖', '冰糖', '料酒', '黄酒', '淀粉', '玉米淀粉', '土豆淀粉', '红薯淀粉',
    '葱', '小葱', '香葱', '细香葱', '姜', '生姜', '姜片', '蒜', '大蒜', '蒜瓣', '蒜末',
    '花椒', '麻椒', '干辣椒', '八角', '桂皮', '香叶', '小茴香', '草果',
    '鸡精', '味精', '香油', '芝麻油', '蚝油', '白胡椒粉', '胡椒粉',
    '十三香', '五香粉', '辣椒面', '辣椒粉', '辣椒油', '熟芝麻', '白芝麻', '黑芝麻',
    '孜然', '孜然粉', '甜面酱', '黄豆酱', '豆瓣酱', '郫县豆瓣', '番茄酱',
    '水', '清水', '开水', '热水', '温水', '凉白开', '酵母', '泡打粉', '小苏打', '碱面', '白酒'
  ];

  function normalize(s) {
    return String(s == null ? '' : s).trim().toLowerCase().replace(/\s+/g, '');
  }

  /* 建立食材索引：别名/关键词 -> 规范名 */
  function buildIndex(ingData) {
    var aliasMap = new Map();
    var entries = [];
    var byName = new Map();
    var ingredients = (ingData && ingData.ingredients) || [];
    ingredients.forEach(function (it) {
      var entry = {
        name: it.name,
        cat: it.cat,
        emoji: it.emoji || '',
        aliases: (it.aliases || []).slice(),
        keywords: (it.keywords || []).slice()
      };
      entries.push(entry);
      byName.set(it.name, entry);
      var keys = [it.name].concat(entry.aliases, entry.keywords);
      keys.forEach(function (k) {
        var n = normalize(k);
        if (n && !aliasMap.has(n)) aliasMap.set(n, it.name);
      });
    });
    var pantryList = (ingData && ingData.pantry) || DEFAULT_PANTRY;
    var pantry = new Set(pantryList.map(normalize));
    return { entries: entries, byName: byName, aliasMap: aliasMap, pantry: pantry, categories: (ingData && ingData.categories) || [] };
  }

  /* 搜索：名字/别名/关键词 包含 query 的食材 */
  function searchIngredients(index, query) {
    var q = normalize(query);
    if (!q) return index.entries.slice();
    return index.entries.filter(function (e) {
      if (normalize(e.name).indexOf(q) !== -1) return true;
      var keys = e.aliases.concat(e.keywords);
      for (var i = 0; i < keys.length; i++) {
        if (normalize(keys[i]).indexOf(q) !== -1) return true;
      }
      return false;
    });
  }

  /* 把自由输入的文字解析为规范食材名（精确匹配名字/别名/关键词） */
  function resolveIngredient(index, text) {
    var n = normalize(text);
    if (!n) return null;
    return index.aliasMap.get(n) || null;
  }

  /* 出现频率最高的主料（用于首页"常用"分类） */
  function topIngredients(recipes, n) {
    var count = {};
    recipes.forEach(function (r) {
      (r.main || []).forEach(function (m) { count[m.name] = (count[m.name] || 0) + 1; });
    });
    return Object.keys(count).sort(function (a, b) {
      return count[b] - count[a] || a.localeCompare(b, 'zh');
    }).slice(0, n || 28);
  }

  function toSet(x) {
    if (x instanceof Set) return x;
    if (Array.isArray(x)) return new Set(x);
    return new Set();
  }

  function missingNames(recipe, selected, pantry) {
    return (recipe.main || []).filter(function (m) {
      return !selected.has(m.name) && !pantry.has(normalize(m.name));
    }).map(function (m) { return m.name; });
  }

  function countPool(recipes, selected, pantry, cookwareOk, timeOk, spicyOk) {
    var c = 0;
    for (var i = 0; i < recipes.length; i++) {
      var r = recipes[i];
      if (!cookwareOk(r) || !timeOk(r) || !spicyOk(r)) continue;
      if (missingNames(r, selected, pantry).length <= 1) c++;
    }
    return c;
  }

  /**
   * 推荐核心
   * opts: { selected:Set|Array, cookware:Set|Array, maxTime:number|Infinity, maxSpicy:0|1|2,
   *         pantry:Set(可选), rng:function(可选), limit:number(默认5) }
   */
  function recommend(recipes, opts) {
    opts = opts || {};
    var selected = toSet(opts.selected);
    var cookware = opts.cookware == null ? new Set(ALL_COOKWARE) : toSet(opts.cookware);
    var maxTime = opts.maxTime == null ? Infinity : opts.maxTime;
    var maxSpicy = opts.maxSpicy == null ? 2 : opts.maxSpicy;
    var pantry = opts.pantry || new Set(DEFAULT_PANTRY.map(normalize));
    var rng = typeof opts.rng === 'function' ? opts.rng : Math.random;
    var limit = opts.limit || 5;
    var target = 3;

    function cookOK(r) { return r.cookware.every(function (c) { return cookware.has(c); }); }
    function timeOK(r, mt) { return mt === Infinity || r.time <= mt; }
    function spicyOK(r) { return r.spicy <= maxSpicy; }

    var feasible = recipes.filter(function (r) {
      return cookOK(r) && timeOK(r, maxTime) && spicyOK(r);
    });

    var strict = [];
    var near = [];
    feasible.forEach(function (r) {
      var miss = missingNames(r, selected, pantry);
      if (miss.length === 0) strict.push({ r: r, miss: miss });
      else if (miss.length === 1) near.push({ r: r, miss: miss });
    });

    function score(item) {
      var r = item.r;
      var s = item.miss.length === 0 ? 100 : 30;
      s += (4 - Math.min(4, (r.main || []).length)) * 2;
      s += r.time <= 20 ? 4 : (r.time <= 40 ? 2 : 0);
      s += rng() * 30;
      return s;
    }
    strict.forEach(function (x) { x.score = score(x); });
    near.forEach(function (x) { x.score = score(x); });
    strict.sort(function (a, b) { return b.score - a.score; });
    near.sort(function (a, b) { return b.score - a.score; });

    /* 主料齐全的已有 3 道以上时只推齐全的；不足 3 道时才用"差 1 样"的补位 */
    var pool = strict.length >= target ? strict : strict.concat(near);
    var picked = [];
    var typeCount = {};
    function pick(item) {
      picked.push(item);
      var t = item.r.type || '其他';
      typeCount[t] = (typeCount[t] || 0) + 1;
    }
    var i;
    /* 第一轮：每种类型先来一道（荤素主食不撞车） */
    for (i = 0; i < pool.length && picked.length < limit; i++) {
      var t1 = pool[i].r.type || '其他';
      if (!typeCount[t1]) pick(pool[i]);
    }
    /* 第二轮：每种类型最多 2 道 */
    for (i = 0; i < pool.length && picked.length < limit; i++) {
      if (picked.indexOf(pool[i]) !== -1) continue;
      var t2 = pool[i].r.type || '其他';
      if ((typeCount[t2] || 0) < 2) pick(pool[i]);
    }
    /* 第三轮：剩余名额按分数补满 */
    for (i = 0; i < pool.length && picked.length < limit; i++) {
      if (picked.indexOf(pool[i]) === -1) pick(pool[i]);
    }

    var curCount = strict.length + near.length;

    /* 主料齐全的菜不够 3 道时：给出"加料建议"与"放宽条件"提示 */
    var suggestions = [];
    var hints = {};
    if (strict.length < target) {
      var cand = new Set();
      recipes.forEach(function (r) {
        (r.main || []).forEach(function (m) {
          if (!selected.has(m.name) && !pantry.has(normalize(m.name))) cand.add(m.name);
        });
      });
      var nearMissing = {};
      near.forEach(function (x) {
        var key = x.miss[0];
        nearMissing[key] = (nearMissing[key] || 0) + 1;
      });
      cand.forEach(function (g) {
        var sel2 = new Set(selected);
        sel2.add(g);
        var cnt = 0;
        feasible.forEach(function (r) {
          if (missingNames(r, sel2, pantry).length <= 1) cnt++;
        });
        /* 新增可做的菜 + 把"还差 1 样"的菜补齐 */
        var add = (cnt - curCount) + (nearMissing[g] || 0);
        if (add > 0) suggestions.push({ name: g, add: add });
      });
      suggestions.sort(function (a, b) { return b.add - a.add || a.name.localeCompare(b.name, 'zh'); });
      suggestions = suggestions.slice(0, 3);

      if (maxTime !== Infinity) {
        var altT = countPool(recipes, selected, pantry, cookOK, function () { return true; }, spicyOK);
        if (altT > curCount) hints.time = altT - curCount;
      }
      if (cookware.size < ALL_COOKWARE.length) {
        var allCw = new Set(ALL_COOKWARE);
        var altC = countPool(recipes, selected, pantry, function (r) {
          return r.cookware.every(function (c) { return allCw.has(c); });
        }, function (r) { return timeOK(r, maxTime); }, spicyOK);
        if (altC > curCount) hints.cookware = altC - curCount;
      }
      if (maxSpicy < 2) {
        var altS = countPool(recipes, selected, pantry, cookOK, function (r) { return timeOK(r, maxTime); }, function () { return true; });
        if (altS > curCount) hints.spicy = altS - curCount;
      }
    }

    return {
      list: picked,
      strictCount: strict.length,
      nearCount: near.length,
      totalFeasible: feasible.length,
      suggestions: suggestions,
      hints: hints
    };
  }

  /* ---------- 用量换算与显示 ---------- */
  function roundTo(x, step) { return Math.round(x / step) * step; }

  function scaledQty(qty, unit, servings) {
    var f = (servings || 2) / 2;
    var x = qty * f;
    if (unit === 'g' || unit === 'ml') {
      if (x >= 20) x = roundTo(x, 5);
      else if (x >= 5) x = Math.round(x);
      else x = Math.round(x * 10) / 10;
    } else {
      x = roundTo(x, 0.5);
    }
    if (x <= 0) x = Math.round(qty * f * 10) / 10;
    return x;
  }

  function formatQty(qty, unit, servings) {
    var x = servings ? scaledQty(qty, unit, servings) : qty;
    var num = Number.isInteger(x) ? String(x) : String(Math.round(x * 10) / 10);
    return num + ' ' + unit;
  }

  function formatTime(min) {
    if (min < 60) return min + ' 分钟';
    var h = Math.floor(min / 60);
    var m = min % 60;
    return m ? h + ' 小时 ' + m + ' 分钟' : h + ' 小时';
  }

  function cookwareShorts(ids) {
    return (ids || []).map(function (id) {
      return (COOKWARE_BY_ID[id] && COOKWARE_BY_ID[id].short) || id;
    });
  }

  return {
    COOKWARE: COOKWARE,
    ALL_COOKWARE: ALL_COOKWARE,
    COOKWARE_BY_ID: COOKWARE_BY_ID,
    SPICY_LABEL: SPICY_LABEL,
    SPICY_EMOJI: SPICY_EMOJI,
    TIME_OPTIONS: TIME_OPTIONS,
    SPICY_OPTIONS: SPICY_OPTIONS,
    DEFAULT_PANTRY: DEFAULT_PANTRY,
    normalize: normalize,
    buildIndex: buildIndex,
    searchIngredients: searchIngredients,
    resolveIngredient: resolveIngredient,
    topIngredients: topIngredients,
    missingNames: missingNames,
    recommend: recommend,
    scaledQty: scaledQty,
    formatQty: formatQty,
    formatTime: formatTime,
    cookwareShorts: cookwareShorts
  };
});
