# 「今天吃啥」菜谱数据生成规范（给生成菜谱的子代理）

产品：给陕西咸阳一家人用的家常菜推荐 PWA「今天吃啥」。用户输入手头食材 + 厨具 + 时间，程序从内置菜库匹配 3–5 道菜。
口味口径：**陕西/西北家常、微辣、少盐**。菜谱必须**家常可操作**、用量准确、步骤可信。

## 输出要求
- 把分到的菜写成**一个 JSON 数组**，UTF-8（无 BOM），写入指定文件；文件里不要有任何注释或解释文字。
- 文件必须能被 `python -c "import json;json.load(open(r'文件路径',encoding='utf-8'))"` 正常解析。
- 写完后**必须运行校验脚本**（见文末），全部通过再把结果写回文件。
- 只写你负责的那个 part 文件，不要改其它文件。

## 每条菜谱的字段（严格按此结构，字段名一字不差，不要增减字段）
```json
{
  "id": "example-cai",
  "name": "菜名",
  "emoji": "🍜",
  "desc": "一句话简介，不超过30个字",
  "category": "陕味主食",
  "type": "主食",
  "spicy": 0,
  "difficulty": "简单",
  "time": 15,
  "cookware": ["stove"],
  "main": [{"name": "土豆", "qty": 300, "unit": "g"}],
  "aux":  [{"name": "盐", "qty": 2, "unit": "g"}, {"name": "生抽", "qty": 10, "unit": "ml"}],
  "steps": [{"text": "土豆去皮切细丝，清水冲洗两遍去淀粉。", "min": 5}],
  "tips": ["土豆丝冲掉淀粉，炒出来更脆爽。"]
}
```

## 强制规则

1. **份量基准 = 2 人份**。前端会按 2/3/4 人份等比换算，所以 `qty` 必须是**数字**（不能写字符串、范围、"约"）。
2. **`main` 只能用 `data/ingredients.json` 里 `name` 的原名，一字不差**；列 1–4 样需要用户去买的"主料"（尽量 2–4 样，不超过 4 样）。
   - 盐、油、生抽、老抽、酱油、醋、糖（白糖/冰糖）、料酒、淀粉、葱、小葱、姜、蒜、花椒、干辣椒、八角、桂皮、香叶、鸡精、味精、香油、蚝油、十三香、五香粉、白胡椒粉、孜然、辣椒面、辣椒粉、熟芝麻、白芝麻、豆瓣酱、甜面酱、黄豆酱、番茄酱、酵母等**基础调料全部放 `aux`，绝不能放 `main`**。
   - `红糖` 在食材表里，按主料处理（放 `main`，如油糕、柿子饼用得到时）；不用也可以。
   - 豆腐统一写 `豆腐`；面条统一写 `面条`；馒头/馍/白吉馍统一写 `馍`；整鸡/鸡块统一写 `鸡肉`；猪里脊/瘦肉写 `瘦肉`；鱼块/草鱼写 `草鱼`。
   - `大葱` 是食材表里的主料（如葱爆羊肉、葱花饼、牛肉饼）；其他菜拿它当香料时放 `aux` 即可。
3. **`aux`** 列辅料和调料，`name` 可自由写（如"盐""生抽""淀粉""干辣椒""葱""姜""蒜""食用油""蒸肉米粉"），同样要有 `qty` + `unit`，不能为空数组。
   - **少盐口径**：大多数 2 人份菜的"盐"写 `2` g（炖菜/汤/面可 `2`–`3` g），并在 `tips` 可加一句"按少盐口径，口重可自行加盐"。
   - **微辣口径**：`spicy` 以 `0`（不辣）和 `1`（微辣）为主；只有真正辣的菜（麻婆豆腐、老碗鱼、水煮类）才写 `2`（中辣）。不吃辣的菜不要写辣椒面/干辣椒（或注明"不吃辣可不放"）。
4. `qty` 与 `unit`：
   - `unit` 只能从这些里选：`g`、`ml`、`个`、`根`、`瓣`、`片`、`张`、`块`、`只`、`把`、`勺`、`碗`、`杯`、`颗`、`朵`、`段`、`节`、`粒`、`罐`、`盒`、`袋`、`卷`、`枚`
   - 能用克数就用 `g`（鱼、虾、肉、菜都尽量用 `g`）；克数取 5 的倍数（尽量 10 的倍数；调料 2g、3g、5g 可以例外）。
   - 鸡蛋用 `个`（2 人份 2–4 个）；馍用 `个`；饺子皮用 `张`（2 人份 24–30 张）或 `g`；整鱼用 `g`（鲈鱼约 600g，草鱼约 600g，鲫鱼 2 条约 500g）；不要用"适量""少许"当 qty。
   - `ml` 用于液体调料（生抽 15ml、醋 20ml、食用油 20ml 等）。
5. **`time` = `steps` 里所有 `min` 之和**，`min` 是正整数。步骤 3–8 步，第一步通常是备料（如"土豆去皮切丝…"），最后一步是出锅；每步 `text` 具体可操作（火候、顺序、时间、判断标准，如"中火炖 15 分钟至筷子能轻松扎透"），不要写"按用料表"这种空话；步骤正文里不要写与用料表冲突的克数（可写"加少许盐""加生抽调味"）。
6. **`cookware`** 只能从这 8 个 id 里选，列出这道菜**实际用到的全部**厨具：
   - `stove` 燃气灶/电磁炉 + 炒锅/汤锅（炒、煮、炖、炸）
   - `pan` 平底锅/不粘锅（烙饼、煎制）
   - `ricecooker` 电饭煲
   - `steamer` 蒸锅/蒸笼
   - `pressure` 高压锅/电压力锅
   - `microwave` 微波炉
   - `oven` 烤箱
   - `airfryer` 空气炸锅
   - 例：韭菜盒子、葱花饼、锅盔、牛肉饼、油糕、柿子饼用 `["pan"]`；粉蒸肉、条子肉、黄焖鸡块、洋芋擦擦用 `["steamer","stove"]`；清蒸鲈鱼用 `["steamer","stove"]`；凉皮用 `["stove","steamer"]`；肉夹馍用 `["pressure","stove"]`。
7. **`category`** 只能是：`陕味主食`、`陕味小吃`、`陕味家常菜`、`家常热菜`、`家常凉菜`、`家常主食`、`汤羹`、`家常小吃`。
   **`type`** 只能是：`荤菜`、`素菜`、`主食`、`汤羹`、`小吃`。
   - 带肉/蛋的炒菜炖菜 → `荤菜`；纯素 → `素菜`；面条/饺子/馍/饼/饭/粥 → `主食`；汤 → `汤羹`；地方小吃 → `小吃`（带汤的羊肉泡馍/水盆羊肉/胡辣汤也可以用 `汤羹`）。
8. **`difficulty`**：`简单`（≤15 分钟，或步骤 ≤5 步、新手友好）；`中等`（炖/发面/多步骤/火候技巧）。
9. `desc` ≤ 30 个汉字，像菜谱 App 的一句话，不夸大（不用"最""第一""绝了"之类）。
10. `tips` 写 1–2 条实用小贴士。
11. `id` 用小写拼音 + 连字符，如 `youpo-mian`、`xihongshi-chao-jidan`；同一文件内不能重复，全库也不要同名重复（不同 part 的菜名不要重复）。
12. 每道菜按**陕西/西北家常做法**写（油泼、酸汤、臊子、蒸碗等风味要对），不要写外地做法冒充；通用家常菜按大众做法写。

## 示例（照这个质量写；这道菜不在任何 part 的清单里）
```json
[
  {
    "id": "suanrong-kongxincai",
    "name": "蒜蓉空心菜",
    "emoji": "🥬",
    "desc": "大火快炒，蒜香脆嫩，五分钟上桌",
    "category": "家常热菜",
    "type": "素菜",
    "spicy": 0,
    "difficulty": "简单",
    "time": 8,
    "cookware": ["stove"],
    "main": [{"name": "空心菜", "qty": 400, "unit": "g"}],
    "aux": [{"name": "大蒜", "qty": 4, "unit": "瓣"}, {"name": "盐", "qty": 2, "unit": "g"}, {"name": "食用油", "qty": 20, "unit": "ml"}],
    "steps": [
      {"text": "空心菜择去老梗，洗净沥干，大蒜剁成蒜末。", "min": 3},
      {"text": "热锅倒油，下蒜末小火煸出香味，转大火倒入空心菜快速翻炒。", "min": 3},
      {"text": "炒至菜叶变软，加盐翻匀，立刻出锅。", "min": 2}
    ],
    "tips": ["全程大火快炒，时间长了容易出水发蔫。"]
  }
]
```

## 校验脚本（写完后必须运行，路径替换成你的文件名）
```python
import json, sys
base = r"C:\Users\Administrator.DESKTOP-Q31RS7S\Desktop\VS CODE\recipes"
ing = json.load(open(base + r"\data\ingredients.json", encoding="utf-8"))
names = {i["name"] for i in ing["ingredients"]}
CATS = {"陕味主食","陕味小吃","陕味家常菜","家常热菜","家常凉菜","家常主食","汤羹","家常小吃"}
TYPES = {"荤菜","素菜","主食","汤羹","小吃"}
CW = {"stove","pan","ricecooker","steamer","pressure","microwave","oven","airfryer"}
UNITS = {"g","ml","个","根","瓣","片","张","块","只","把","勺","碗","杯","颗","朵","段","节","粒","罐","盒","袋","卷","枚"}
path = sys.argv[1]
data = json.load(open(path, encoding="utf-8"))
ids = set(); errs = []
for i, r in enumerate(data):
    n = r.get("name", f"#{i}")
    for k in ["id","name","emoji","desc","category","type","spicy","difficulty","time","cookware","main","aux","steps","tips"]:
        if k not in r: errs.append(f"{n}: missing {k}")
    if r["category"] not in CATS: errs.append(f"{n}: bad category {r['category']}")
    if r["type"] not in TYPES: errs.append(f"{n}: bad type {r['type']}")
    if r["spicy"] not in (0,1,2): errs.append(f"{n}: bad spicy")
    if r["difficulty"] not in ("简单","中等"): errs.append(f"{n}: bad difficulty")
    if not r["cookware"] or not set(r["cookware"]) <= CW: errs.append(f"{n}: bad cookware {r['cookware']}")
    if not r["main"] or len(r["main"]) > 4: errs.append(f"{n}: main count {len(r['main'])}")
    for m in r["main"]:
        if m["name"] not in names: errs.append(f"{n}: main not in ingredients: {m['name']}")
        if not isinstance(m["qty"], (int,float)) or m["qty"] <= 0: errs.append(f"{n}: bad qty {m}")
        if m["unit"] not in UNITS: errs.append(f"{n}: bad unit {m['unit']}")
        if m["unit"] == "g" and (m["qty"] % 5 != 0): errs.append(f"{n}: g not multiple of 5: {m}")
    if not r["aux"]: errs.append(f"{n}: empty aux")
    for m in r["aux"]:
        if not isinstance(m["qty"], (int,float)) or m["qty"] <= 0: errs.append(f"{n}: bad aux qty {m}")
        if m["unit"] not in UNITS: errs.append(f"{n}: bad aux unit {m['unit']}")
    if not (3 <= len(r["steps"]) <= 8): errs.append(f"{n}: steps count {len(r['steps'])}")
    if any(not isinstance(s.get("min"), int) or s["min"] <= 0 for s in r["steps"]): errs.append(f"{n}: bad step min")
    if sum(s["min"] for s in r["steps"]) != r["time"]: errs.append(f"{n}: time {r['time']} != sum {sum(s['min'] for s in r['steps'])}")
    if not (1 <= len(r["tips"]) <= 2): errs.append(f"{n}: tips count")
    if r["id"] in ids: errs.append(f"{n}: duplicate id {r['id']}")
    ids.add(r["id"])
print("COUNT", len(data))
print("\n".join(errs) if errs else "ALL OK")
```
