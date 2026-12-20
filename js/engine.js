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

  function isPantry(index, text) {
    var n = normalize(text);
    return !!(n && index && index.pantry && index.pantry.has(n));
  }

  /* 搜索菜谱：按菜名、简介、分类、类型、厨具或主料名/别名/关键词匹配 */
  function searchRecipes(recipes, index, query, category) {
    var q = normalize(query);
    var cat = category && category !== '全部' ? category : '';
    var resolved = q && index ? resolveIngredient(index, q) : null;
    // 同时找出别名/关键词命中 query 的规范食材名集合
    var ingHits = new Set();
    if (q && index) {
      searchIngredients(index, q).forEach(function (e) { ingHits.add(e.name); });
    }
    var out = [];
    for (var i = 0; i < recipes.length; i++) {
      var r = recipes[i];
      if (cat && r.category !== cat) continue;
      if (!q) { out.push({ r: r, rank: 0 }); continue; }
      var rn = normalize(r.name);
      var rd = normalize(r.desc);
      var rc = normalize(r.category);
      var rt = normalize(r.type);
      var cwNames = (r.cookware || []).map(function (id) {
        return COOKWARE_BY_ID[id] ? COOKWARE_BY_ID[id].short : id;
      }).join(' ');
      var rank = 0;
      if (rn === q) rank = 100;
      else if (rn.indexOf(q) !== -1) rank = 80;
      else if (resolved && (r.main || []).some(function (m) { return m.name === resolved; })) rank = 70;
      else if ((r.main || []).some(function (m) { return normalize(m.name).indexOf(q) !== -1 || ingHits.has(m.name); })) rank = 60;
      else if (rc.indexOf(q) !== -1 || rt.indexOf(q) !== -1) rank = 40;
      else if (normalize(cwNames).indexOf(q) !== -1) rank = 35;
      else if (rd.indexOf(q) !== -1) rank = 20;
      if (rank > 0) out.push({ r: r, rank: rank });
    }
    if (q) out.sort(function (a, b) { return b.rank - a.rank || a.r.time - b.r.time; });
    return out.map(function (x) { return x.r; });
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

  function matchedNames(recipe, selected) {
    return (recipe.main || []).filter(function (m) {
      return selected.has(m.name);
    }).map(function (m) { return m.name; });
  }

  function missingNames(recipe, selected, pantry) {
    return (recipe.main || []).filter(function (m) {
      return !selected.has(m.name) && !pantry.has(normalize(m.name));
    }).map(function (m) { return m.name; });
  }

  function countPool(recipes, selected, pantry, cookwareOk, timeOk, spicyOk) {
    var c = 0;
    var needMatch = selected.size > 0;
    for (var i = 0; i < recipes.length; i++) {
      var r = recipes[i];
      if (!cookwareOk(r) || !timeOk(r) || !spicyOk(r)) continue;
      if (needMatch && matchedNames(r, selected).length === 0) continue;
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
    var needMatch = selected.size > 0;

    function cookOK(r) { return r.cookware.every(function (c) { return cookware.has(c); }); }
    function timeOK(r, mt) { return mt === Infinity || r.time <= mt; }
    function spicyOK(r) { return r.spicy <= maxSpicy; }

    var feasible = recipes.filter(function (r) {
      return cookOK(r) && timeOK(r, maxTime) && spicyOK(r);
    });

    var strict = [];
    var near = [];
    var partial = [];
    feasible.forEach(function (r) {
      var matched = matchedNames(r, selected);
      if (needMatch && matched.length === 0) return; // 关键修复：必须至少命中 1 样已选食材，绝不推荐无关菜
      var miss = missingNames(r, selected, pantry);
      if (miss.length === 0) strict.push({ r: r, miss: miss, matched: matched });
      else if (miss.length === 1) near.push({ r: r, miss: miss, matched: matched });
      else if (miss.length === 2) partial.push({ r: r, miss: miss, matched: matched });
    });

    function score(item) {
      var r = item.r;
      var mainLen = Math.max(1, (r.main || []).length);
      var matchCnt = item.matched.length;
      var s = item.miss.length === 0 ? 100 : (item.miss.length === 1 ? 35 : 0);
      // 命中已选食材越多、占比越高，排序越靠前
      s += matchCnt * 10;
      s += (matchCnt / mainLen) * 12;
      s += r.time <= 20 ? 4 : (r.time <= 40 ? 2 : 0);
      s += rng() * 16;
      return s;
    }
    strict.forEach(function (x) { x.score = score(x); });
    near.forEach(function (x) { x.score = score(x); });
    partial.forEach(function (x) { x.score = score(x); });
    strict.sort(function (a, b) { return b.score - a.score; });
    near.sort(function (a, b) { return b.score - a.score; });
    partial.sort(function (a, b) { return b.score - a.score; });

    /* 主料齐全的已有 3 道以上时只推齐全的；不足 3 道时才用"差 1 样但至少命中 1 样已选食材"的补位 */
    var pool = strict.length >= target ? strict : strict.concat(near);
    var picked = [];
    var pickedSet = new Set();
    var typeCount = {};
    var coveredIng = new Set();
    function pick(item) {
      picked.push(item);
      pickedSet.add(item);
      var t = item.r.type || '其他';
      typeCount[t] = (typeCount[t] || 0) + 1;
      item.matched.forEach(function (n) { coveredIng.add(n); });
    }
    var i;
    /* 第一轮：尽量先覆盖多种已选食材（选了腊肉+土豆，就尽量既推腊肉菜也推土豆菜），同时兼顾类型不撞车 */
    if (selected.size >= 2) {
      for (i = 0; i < pool.length && picked.length < limit; i++) {
        if (pickedSet.has(pool[i])) continue;
        var hasNewIng = pool[i].matched.some(function (n) { return !coveredIng.has(n); });
        var t0 = pool[i].r.type || '其他';
        if (hasNewIng && (typeCount[t0] || 0) < 2) pick(pool[i]);
      }
    }
    /* 第二轮：每种类型先来一道（荤素主食不撞车） */
    for (i = 0; i < pool.length && picked.length < limit; i++) {
      if (pickedSet.has(pool[i])) continue;
      var t1 = pool[i].r.type || '其他';
      if (!typeCount[t1]) pick(pool[i]);
    }
    /* 第三轮：每种类型最多 2 道 */
    for (i = 0; i < pool.length && picked.length < limit; i++) {
      if (pickedSet.has(pool[i])) continue;
      var t2 = pool[i].r.type || '其他';
      if ((typeCount[t2] || 0) < 2) pick(pool[i]);
    }
    /* 第四轮：剩余名额按分数补满 */
    for (i = 0; i < pool.length && picked.length < limit; i++) {
      if (!pickedSet.has(pool[i])) pick(pool[i]);
    }

    var curCount = strict.length + near.length;

    /* 主料齐全的菜不够 3 道时：给出仅针对已选食材相关的"加料建议"与"放宽条件"提示 */
    var suggestions = [];
    var hints = {};
    if (strict.length < target) {
      var sugScore = {};
      var sugDirect = {};
      // 补齐"还差 1 样"且命中已选食材的菜（最立竿见影）
      near.forEach(function (x) {
        var g = x.miss[0];
        if (!selected.has(g) && !pantry.has(normalize(g))) {
          sugScore[g] = (sugScore[g] || 0) + 1;
          sugDirect[g] = (sugDirect[g] || 0) + 1;
        }
      });
      // 把"还差 2 样"且命中已选食材的菜拉进"只差 1 样"候选
      partial.forEach(function (x) {
        x.miss.forEach(function (g) {
          if (!selected.has(g) && !pantry.has(normalize(g))) {
            sugScore[g] = (sugScore[g] || 0) + 1;
          }
        });
      });
      Object.keys(sugScore).forEach(function (g) {
        suggestions.push({ name: g, add: sugScore[g], direct: sugDirect[g] || 0 });
      });
      suggestions.sort(function (a, b) {
        return b.direct - a.direct || b.add - a.add || a.name.localeCompare(b.name, 'zh');
      });
      suggestions = suggestions.slice(0, 4);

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
      partial: strict.length + near.length === 0 ? partial.slice(0, 5) : [],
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
    isPantry: isPantry,
    searchRecipes: searchRecipes,
    topIngredients: topIngredients,
    matchedNames: matchedNames,
    missingNames: missingNames,
    recommend: recommend,
    scaledQty: scaledQty,
    formatQty: formatQty,
    formatTime: formatTime,
    cookwareShorts: cookwareShorts
  };
});
