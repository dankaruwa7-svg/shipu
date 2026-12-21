/* 推荐引擎单元测试：node tests/engine.test.js */
'use strict';
const assert = require('assert');
const fs = require('fs');
const path = require('path');
const E = require(path.join(__dirname, '..', 'js', 'engine.js'));
const I = require(path.join(__dirname, '..', 'js', 'icons.js'));

const ROOT = path.join(__dirname, '..');
const ingData = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'ingredients.json'), 'utf8'));
const recipes = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'recipes.json'), 'utf8'));
const index = E.buildIndex(ingData);
const pantry = index.pantry;

let passed = 0;
let failed = 0;
function test(name, fn) {
  try { fn(); passed++; console.log('  ✓ ' + name); }
  catch (e) { failed++; console.error('  ✗ ' + name + '\n      ' + (e && e.message)); }
}
const fixedRng = () => 0.5;
function rec(selected, opts) {
  opts = opts || {};
  return E.recommend(recipes, Object.assign({
    selected: Array.isArray(selected) ? selected : Array.from(selected),
    pantry: pantry,
    rng: opts.rng || fixedRng
  }, opts));
}
function assertListShape(res, selected, opts) {
  opts = opts || {};
  const sel = new Set(Array.isArray(selected) ? selected : Array.from(selected));
  assert(res.list.length >= 1 && res.list.length <= 5, '结果数量应在 1–5: ' + res.list.length);
  res.list.forEach(x => {
    assert(x.miss.length <= 1, '差料不能超过 1 样: ' + x.r.name + ' ' + x.miss);
    x.r.cookware.forEach(c => { if (opts.cookware) assert(opts.cookware.includes(c), '厨具不符: ' + x.r.name); });
    if (opts.maxTime != null && opts.maxTime !== Infinity) assert(x.r.time <= opts.maxTime, '时间超限: ' + x.r.name);
    if (opts.maxSpicy != null) assert(x.r.spicy <= opts.maxSpicy, '辣度超限: ' + x.r.name);
    x.r.main.forEach(m => {
      if (!sel.has(m.name) && !pantry.has(E.normalize(m.name))) {
        assert(x.miss.includes(m.name), '未标出差料: ' + x.r.name + ' 缺 ' + m.name);
      }
    });
  });
  const ids = new Set(res.list.map(x => x.r.id));
  assert.strictEqual(ids.size, res.list.length, '结果不能重复');
}

console.log('食材索引与搜索');
test('别名解析：番茄→西红柿，洋芋/马铃薯→土豆', () => {
  assert.strictEqual(E.resolveIngredient(index, '番茄'), '西红柿');
  assert.strictEqual(E.resolveIngredient(index, '洋芋'), '土豆');
  assert.strictEqual(E.resolveIngredient(index, '马铃薯'), '土豆');
  assert.strictEqual(E.resolveIngredient(index, '卷心菜'), '包菜');
  assert.strictEqual(E.resolveIngredient(index, ' 松花蛋 '), '皮蛋');
  assert.strictEqual(E.resolveIngredient(index, '蒜薹'), '蒜苔');
});
test('搜"番茄"能找到西红柿；搜"猪肉"能找到五花肉/瘦肉/猪肉末', () => {
  assert(E.searchIngredients(index, '番茄').some(e => e.name === '西红柿'));
  const names = E.searchIngredients(index, '猪肉').map(e => e.name);
  ['五花肉', '瘦肉', '猪肉末', '排骨'].forEach(n => assert(names.includes(n), '缺少 ' + n));
});
test('每个主料名都在食材表中；每个食材都有独立 SVG 图标；共 728 道菜', () => {
  assert.strictEqual(recipes.length, 728, '菜谱总数应为 728: ' + recipes.length);
  assert.strictEqual(ingData.ingredients.length, 155, '食材总数应为 155: ' + ingData.ingredients.length);
  ingData.ingredients.forEach(it => {
    assert(I.ING[it.name], '缺少 SVG 图标: ' + it.name);
  });
  recipes.forEach(r => r.main.forEach(m => assert(index.byName.has(m.name), r.name + ' 主料不在表中: ' + m.name)));
  const top = E.topIngredients(recipes, 28);
  assert.strictEqual(top.length, 28);
  assert(top.includes('鸡蛋') && top.includes('土豆') && top.includes('西红柿') && top.includes('腊肉'));
});
test('新增川菜食材与菜库搜索：鸡胗/魔芋/豌豆尖/凉粉/面筋/黄豆/鱼香', () => {
  ['鸡胗', '魔芋', '豌豆尖', '凉粉', '面筋', '黄豆'].forEach(n => {
    assert(E.searchIngredients(index, n).some(e => e.name === n), '缺少新食材 ' + n);
    assert(E.searchRecipes(recipes, index, n, '全部').length >= 5, n + ' 相关菜不足 5 道');
  });
  assert(E.searchRecipes(recipes, index, '鱼香', '全部').length >= 7);
  assert(E.searchRecipes(recipes, index, '川北凉粉', '全部').some(r => r.name === '川北凉粉'));
});
test('关键词与别名：搜"腊肉"/"腊味"/"咸肉"能找到腊肉；基础调料识别', () => {
  assert.strictEqual(E.resolveIngredient(index, '咸肉'), '腊肉');
  assert(E.searchIngredients(index, '腊肉').some(e => e.name === '腊肉'));
  const cured = E.searchIngredients(index, '腊味').map(e => e.name);
  ['腊肉', '腊肠', '培根'].forEach(n => assert(cured.includes(n), '缺少 ' + n));
  assert.strictEqual(E.isPantry(index, '大蒜'), true);
  assert.strictEqual(E.isPantry(index, '腊肉'), false);
});
test('菜库搜索：支持菜名、别名（番茄/洋芋）、分类、厨具', () => {
  const cured = E.searchRecipes(recipes, index, '腊肉', '全部');
  assert(cured.length >= 15, '腊肉相关菜太少: ' + cured.length);
  const tomato = E.searchRecipes(recipes, index, '番茄', '全部');
  assert(tomato.some(r => r.name === '西红柿炒鸡蛋'));
  const af = E.searchRecipes(recipes, index, '空气炸锅', '全部');
  assert(af.length >= 8 && af.every(r => r.cookware.includes('airfryer') || r.name.includes('空气炸锅')));
  const onlyCured = E.searchRecipes(recipes, index, '', '腊味腌菜');
  assert(onlyCured.length >= 25 && onlyCured.every(r => r.category === '腊味腌菜'));
});

console.log('推荐规则');
test('西红柿 + 鸡蛋：给 3–5 道、主料齐全、类型有区分、包含西红柿炒鸡蛋', () => {
  const res = rec(['西红柿', '鸡蛋']);
  assert(res.list.length >= 3 && res.list.length <= 5, '数量 ' + res.list.length);
  assertListShape(res, ['西红柿', '鸡蛋']);
  res.list.forEach(x => assert.strictEqual(x.miss.length, 0, x.r.name + ' 应该主料齐全'));
  const names = res.list.map(x => x.r.name);
  assert(names.includes('西红柿炒鸡蛋'), '应包含 西红柿炒鸡蛋: ' + names.join(','));
  const types = new Set(res.list.map(x => x.r.type));
  assert(types.size >= 2, '类型太单一: ' + Array.from(types).join(','));
});
test('只选土豆：主料齐全已足 3 道以上（全部含土豆、无缺料菜）', () => {
  const res = rec(['土豆']);
  assertListShape(res, ['土豆']);
  assert(res.strictCount >= 5, '土豆齐全菜应 >= 5: ' + res.strictCount);
  assert(res.list.every(x => x.miss.length === 0 && x.r.main.some(m => m.name === '土豆')));
});
test('只选腊肉：结果含"差 1 样"的腊肉菜并被正确标注', () => {
  const res = rec(['腊肉']);
  assertListShape(res, ['腊肉']);
  assert(res.list.length >= 3, '数量 ' + res.list.length);
  assert(res.list.every(x => x.r.main.some(m => m.name === '腊肉')));
  assert(res.list.some(x => x.miss.length === 1), '应有差 1 样的菜');
});
test('相关性铁律：遍历全部 155 种单食材，绝不推荐不含该食材的无关菜', () => {
  ingData.ingredients.forEach(it => {
    const res = rec([it.name]);
    res.list.forEach(x => {
      assert(x.r.main.some(m => m.name === it.name),
        '选中「' + it.name + '」却推了无关菜: ' + x.r.name + ' (' + x.r.main.map(m => m.name).join('+') + ')');
      assert(x.miss.length <= 1, x.r.name + ' 差料超过 1');
    });
  });
});
test('多选食材优先覆盖且每类最多 2 道（类型足够丰富时）', () => {
  const sel = ['鸡蛋', '西红柿', '土豆', '五花肉', '青椒', '面条', '豆腐'];
  const res = rec(sel);
  const cnt = {};
  res.list.forEach(x => { cnt[x.r.type] = (cnt[x.r.type] || 0) + 1; });
  Object.keys(cnt).forEach(k => assert(cnt[k] <= 2, k + ' 出现 ' + cnt[k] + ' 次'));
});
test('腊肉+土豆：主料齐全结果包含 腊肉炒土豆片 / 陕南腊肉焖洋芋', () => {
  const res = rec(['腊肉', '土豆']);
  assert(res.strictCount >= 3);
  const names = res.list.map(x => x.r.name);
  assert(names.includes('腊肉炒土豆片') && names.includes('陕南腊肉焖洋芋'), '实际: ' + names.join(','));
});
test('换一批：不同 rng 产生不同组合（池子足够大时）', () => {
  const sel = ['鸡蛋', '西红柿', '土豆', '五花肉', '青椒', '面粉', '豆腐'];
  const a = new Set(rec(sel).list.map(x => x.r.id));
  let seed = 42;
  const rng = () => { seed = (seed * 1664525 + 1013904223) % 4294967296; return seed / 4294967296; };
  const b = new Set(rec(sel, { rng }).list.map(x => x.r.id));
  const diff = Array.from(b).filter(id => !a.has(id));
  assert(diff.length > 0, '换一批没有变化');
});
test('厨具过滤：只选烤箱 + 鸡翅 → 只有烤箱菜', () => {
  const res = rec(['鸡翅'], { cookware: ['oven'] });
  assertListShape(res, ['鸡翅'], { cookware: ['oven'] });
  res.list.forEach(x => assert(x.r.cookware.every(c => c === 'oven')));
  assert(res.list.some(x => x.r.name.indexOf('烤鸡翅') !== -1), '应包含烤鸡翅');
});
test('厨具过滤：只选空气炸锅 + 土豆 → 有薯条', () => {
  const res = rec(['土豆'], { cookware: ['airfryer'] });
  assertListShape(res, ['土豆'], { cookware: ['airfryer'] });
  assert(res.list.every(x => x.r.cookware.every(c => c === 'airfryer')));
  assert(res.list.some(x => x.r.name.indexOf('薯条') !== -1));
});
test('时间过滤：≤15 分钟的结果全部 ≤15 分钟', () => {
  const res = rec(['西红柿', '鸡蛋'], { maxTime: 15 });
  assert(res.list.length >= 1);
  assertListShape(res, ['西红柿', '鸡蛋'], { maxTime: 15 });
  res.list.forEach(x => assert(x.r.time <= 15));
});
test('辣度过滤：不辣 → 结果全部 spicy=0', () => {
  const res = rec(['豆腐', '猪肉末'], { maxSpicy: 0 });
  assertListShape(res, ['豆腐', '猪肉末'], { maxSpicy: 0 });
  res.list.forEach(x => assert.strictEqual(x.r.spicy, 0));
});
test('辣度不限时 豆腐+猪肉末 能找到麻婆豆腐（中辣）', () => {
  const res = rec(['豆腐', '猪肉末'], { maxSpicy: 2 });
  assert(res.list.some(x => x.r.name === '麻婆豆腐'));
  assert.strictEqual(res.list.find(x => x.r.name === '麻婆豆腐').r.spicy, 2);
});
test('差 2 样以上的菜绝不出现', () => {
  const res = rec(['鸡蛋']);
  res.list.forEach(x => assert(x.miss.length <= 1));
  // 鱼香肉丝需要 瘦肉/木耳/胡萝卜/青椒，仅选鸡蛋不应出现
  assert(!res.list.some(x => x.r.name === '鱼香肉丝'));
});

console.log('兜底与提示');
test('只选鸡翅：只返回真实含鸡翅的菜（不掺无关菜），并给出加料/厨具提示', () => {
  const res = rec(['鸡翅']);
  assert.strictEqual(res.strictCount, 2, '鸡翅齐全的应只有 2 道');
  assert.strictEqual(res.list.length, 2, '不应塞入无关菜: ' + res.list.map(x => x.r.name).join(','));
  res.list.forEach(x => assert(x.r.main.some(m => m.name === '鸡翅')));
});
test('川菜冷拌铁律：所有家常凉菜步骤/简介不含热油泼炒', () => {
  const cold = recipes.filter(r => r.category === '家常凉菜');
  assert(cold.length >= 50, '凉菜数量 ' + cold.length);
  cold.forEach(r => {
    const txt = r.steps.map(s => s.text).join(' ') + ' ' + r.desc;
    assert(!/泼|热油|油烧热|油烧至|冒烟|趁热|锅倒油|爆炒|翻炒|煎至/.test(txt),
      r.name + ' 不应出现热油/炒煎词');
  });
});
test('只选柿子：list 为空（不推无关菜），partial 含黄桂柿子饼，建议含面粉', () => {
  const res = rec(['柿子']);
  assert.strictEqual(res.strictCount, 0);
  assert.strictEqual(res.list.length, 0);
  assert(res.partial.some(x => x.r.name === '黄桂柿子饼'), 'partial 应含黄桂柿子饼');
  assert(res.suggestions.some(s => s.name === '面粉'), '建议应含面粉: ' + JSON.stringify(res.suggestions));
});
test('主食齐全的菜够 3 道时不塞缺料菜', () => {
  const res = rec(['西红柿', '鸡蛋']);
  assert(res.strictCount >= 3);
  res.list.forEach(x => assert.strictEqual(x.miss.length, 0, x.r.name + ' 不应该缺料'));
  assert.strictEqual(res.suggestions.length, 0);
});
test('时间太紧的结果为空时，hints.time 给出可多做数量', () => {
  const res = rec(['西红柿', '鸡蛋'], { maxTime: 5 });
  if (res.list.length === 0) {
    assert(res.hints.time > 0, '应提示放宽时间: ' + JSON.stringify(res.hints));
  }
});
test('只勾灶具 + 鸡翅：hints.cookware 提示漏掉的烤箱菜', () => {
  const res = rec(['鸡翅'], { cookware: ['stove'] });
  assert(res.hints.cookware > 0, 'JSON ' + JSON.stringify(res.hints));
});
test('没有匹配场景返回结构正常、不报错', () => {
  const res = rec(['柿子'], { cookware: ['pressure'] });
  assert(Array.isArray(res.list) && res.list.length <= 5);
  assert(Array.isArray(res.suggestions));
  res.list.forEach(x => assert(x.miss.length <= 1));
});

console.log('份量换算与格式化');
test('克数换算：400g × 3人份 = 600 g；150g × 3人份 = 225 g', () => {
  assert.strictEqual(E.formatQty(400, 'g', 3), '600 g');
  assert.strictEqual(E.formatQty(150, 'g', 3), '225 g');
  assert.strictEqual(E.formatQty(400, 'g', 2), '400 g');
});
test('个数换算：3 个 × 3人份 = 4.5 个', () => {
  assert.strictEqual(E.formatQty(3, '个', 3), '4.5 个');
  assert.strictEqual(E.formatQty(3, '个', 4), '6 个');
});
test('调料换算：2g × 3人份 = 3 g', () => {
  assert.strictEqual(E.formatQty(2, 'g', 3), '3 g');
});
test('时间格式化', () => {
  assert.strictEqual(E.formatTime(15), '15 分钟');
  assert.strictEqual(E.formatTime(60), '1 小时');
  assert.strictEqual(E.formatTime(75), '1 小时 15 分钟');
});
test('每个菜谱的用料换算都能正常输出', () => {
  recipes.forEach(r => {
    [2, 3, 4].forEach(s => {
      r.main.concat(r.aux).forEach(m => {
        const out = E.formatQty(m.qty, m.unit, s);
        assert(/^[\d.]+ /.test(out), r.name + ' 输出异常: ' + out);
        assert(!/NaN|undefined/.test(out), r.name + ' 输出异常: ' + out);
      });
    });
  });
});

console.log('\n合计: ' + passed + ' 通过, ' + failed + ' 失败');
process.exit(failed ? 1 : 0);
