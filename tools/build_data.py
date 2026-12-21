# -*- coding: utf-8 -*-
"""合并 data/parts/part-*.json -> data/recipes.json + js/data-recipes.js + js/data-ingredients.js
并做全库校验与统计。用法：python tools/build_data.py
"""
import json
import os
import sys

if hasattr(sys.stdout, "reconfigure"):
    sys.stdout.reconfigure(encoding="utf-8", errors="replace")

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA = os.path.join(ROOT, "data")
PARTS_DIR = os.path.join(DATA, "parts")
JS_DIR = os.path.join(ROOT, "js")

PARTS = [
    "part-A.json", "part-B.json", "part-C.json", "part-D.json", "part-E.json", "part-F.json",
    "part-G.json", "part-H.json", "part-I.json", "part-J.json", "part-K.json", "part-L.json",
    "part-M.json", "part-N.json", "part-O.json", "part-P.json", "part-Q.json", "part-R.json"
]

CATS = {
    "陕味主食", "陕味小吃", "陕味家常菜",
    "家常热菜", "家常凉菜", "家常主食", "汤羹", "家常小吃",
    "腊味腌菜", "川湘家常", "南北风味", "干锅砂锅", "粥品甜水", "烘焙简餐"
}
TYPES = {"荤菜", "素菜", "主食", "汤羹", "小吃"}
CW = {"stove", "pan", "ricecooker", "steamer", "pressure", "microwave", "oven", "airfryer"}
UNITS = {"g", "ml", "个", "根", "瓣", "片", "张", "块", "只", "把", "勺", "碗", "杯", "颗", "朵", "段", "节", "粒", "罐", "盒", "袋", "卷", "枚"}
KEYS = ["id", "name", "emoji", "desc", "category", "type", "spicy", "difficulty", "time", "cookware", "main", "aux", "steps", "tips"]

# 归属陕西/西北但 category 不是"陕味*"的菜（统计用）
SHAANXI_IN_OTHER = {"陕西酸辣汤", "羊肉萝卜汤", "西红柿鸡蛋拌汤", "新疆拉条子（拌面）", "新疆大盘鸡",
                     "清炖手抓羊肉（高压锅版）", "孜然烤羊肉串（烤箱）", "土豆炖羊肉", "葱爆羊肉", "孜然羊肉"}


def load_json(path):
    with open(path, "r", encoding="utf-8") as f:
        return json.load(f)


def main():
    ing = load_json(os.path.join(DATA, "ingredients.json"))
    ing_names = {i["name"] for i in ing["ingredients"]}
    pantry_names = {p.strip().lower() for p in ing.get("pantry", [])}

    errors = []
    recipes = []
    per_part = {}

    for pf in PARTS:
        p = os.path.join(PARTS_DIR, pf)
        if not os.path.exists(p):
            errors.append(f"缺少分片文件: {pf}")
            continue
        try:
            data = load_json(p)
        except Exception as e:
            errors.append(f"{pf}: JSON 解析失败: {e}")
            continue
        if not isinstance(data, list):
            errors.append(f"{pf}: 顶层不是数组")
            continue
        per_part[pf] = len(data)
        for i, r in enumerate(data):
            n = r.get("name", f"{pf}#{i}")
            for k in KEYS:
                if k not in r:
                    errors.append(f"[{pf}] {n}: 缺少字段 {k}")
            if any(k not in r for k in KEYS):
                continue
            if not r["id"] or not isinstance(r["id"], str):
                errors.append(f"[{pf}] {n}: id 非法")
            if r["category"] not in CATS:
                errors.append(f"[{pf}] {n}: category 非法 {r['category']}")
            if r["type"] not in TYPES:
                errors.append(f"[{pf}] {n}: type 非法 {r['type']}")
            if r["spicy"] not in (0, 1, 2):
                errors.append(f"[{pf}] {n}: spicy 非法 {r['spicy']}")
            if r["difficulty"] not in ("简单", "中等"):
                errors.append(f"[{pf}] {n}: difficulty 非法 {r['difficulty']}")
            if not isinstance(r["time"], int) or not (3 <= r["time"] <= 240):
                errors.append(f"[{pf}] {n}: time 异常 {r['time']}")
            if not r["cookware"] or not set(r["cookware"]) <= CW:
                errors.append(f"[{pf}] {n}: cookware 非法 {r['cookware']}")
            if not isinstance(r["main"], list) or not (1 <= len(r["main"]) <= 4):
                errors.append(f"[{pf}] {n}: main 数量 {len(r['main']) if isinstance(r['main'], list) else '?'}")
            else:
                for m in r["main"]:
                    if m.get("name") not in ing_names:
                        errors.append(f"[{pf}] {n}: 主料不在食材表: {m.get('name')}")
                    elif str(m.get("name", "")).strip().lower() in pantry_names:
                        errors.append(f"[{pf}] {n}: 基础调料不应放在 main: {m.get('name')}")
                    if not isinstance(m.get("qty"), (int, float)) or m.get("qty") <= 0:
                        errors.append(f"[{pf}] {n}: 主料 qty 非法 {m}")
                    if m.get("unit") not in UNITS:
                        errors.append(f"[{pf}] {n}: 主料 unit 非法 {m.get('unit')}")
                    if m.get("unit") == "g" and isinstance(m.get("qty"), (int, float)) and m["qty"] % 5 != 0:
                        errors.append(f"[{pf}] {n}: 主料克数不是 5 的倍数 {m}")
            if not isinstance(r["aux"], list) or not r["aux"]:
                errors.append(f"[{pf}] {n}: aux 为空")
            else:
                for m in r["aux"]:
                    if not isinstance(m.get("qty"), (int, float)) or m.get("qty") <= 0:
                        errors.append(f"[{pf}] {n}: 辅料 qty 非法 {m}")
                    if m.get("unit") not in UNITS:
                        errors.append(f"[{pf}] {n}: 辅料 unit 非法 {m.get('unit')}")
            if not isinstance(r["steps"], list) or not (3 <= len(r["steps"]) <= 8):
                errors.append(f"[{pf}] {n}: steps 数量 {len(r['steps']) if isinstance(r['steps'], list) else '?'}")
            else:
                if any(not isinstance(s.get("min"), int) or s.get("min") <= 0 for s in r["steps"]):
                    errors.append(f"[{pf}] {n}: 步骤 min 非法")
                if sum(s["min"] for s in r["steps"]) != r["time"]:
                    errors.append(f"[{pf}] {n}: time {r['time']} != 步骤之和 {sum(s['min'] for s in r['steps'])}")
                if any(not str(s.get("text", "")).strip() for s in r["steps"]):
                    errors.append(f"[{pf}] {n}: 有空步骤")
            if not isinstance(r["tips"], list) or not (1 <= len(r["tips"]) <= 2):
                errors.append(f"[{pf}] {n}: tips 数量非法")
            if not r.get("emoji"):
                errors.append(f"[{pf}] {n}: 缺 emoji")
            if len(r["desc"]) > 40:
                errors.append(f"[{pf}] {n}: desc 过长 ({len(r['desc'])} 字)")
            recipes.append(r)

    ids = {}
    names = {}
    for r in recipes:
        if r["id"] in ids:
            errors.append(f"id 重复: {r['id']} ({ids[r['id']]} / {r['name']})")
        ids[r["id"]] = r["name"]
        if r["name"] in names:
            errors.append(f"菜名重复: {r['name']}")
        names[r["name"]] = True

    if errors:
        print(f"❌ 校验失败，共 {len(errors)} 个问题：")
        for e in errors[:200]:
            print("  -", e)
        sys.exit(1)

    # 写 data/recipes.json
    with open(os.path.join(DATA, "recipes.json"), "w", encoding="utf-8") as f:
        json.dump(recipes, f, ensure_ascii=False, indent=1)

    compact = json.dumps(recipes, ensure_ascii=False, separators=(",", ":"))
    with open(os.path.join(JS_DIR, "data-recipes.js"), "w", encoding="utf-8") as f:
        f.write("/* 自动生成：tools/build_data.py，请勿手改 */\nwindow.JZC_RECIPES = " + compact + ";\n")
    compact_ing = json.dumps(ing, ensure_ascii=False, separators=(",", ":"))
    with open(os.path.join(JS_DIR, "data-ingredients.js"), "w", encoding="utf-8") as f:
        f.write("/* 自动生成：tools/build_data.py，请勿手改 */\nwindow.JZC_INGREDIENTS = " + compact_ing + ";\n")

    # 统计
    from collections import Counter
    cat_c = Counter(r["category"] for r in recipes)
    type_c = Counter(r["type"] for r in recipes)
    cw_c = Counter(c for r in recipes for c in r["cookware"])
    used_main = Counter(m["name"] for r in recipes for m in r["main"])
    unused_ing = [i["name"] for i in ing["ingredients"] if i["name"] not in used_main]
    shaanxi = sum(1 for r in recipes if r["category"].startswith("陕味") or r["name"] in SHAANXI_IN_OTHER)
    spicy_c = Counter(r["spicy"] for r in recipes)

    print("✅ 校验通过")
    print("分片数量:", per_part, "总计:", len(recipes))
    print("类别:", dict(cat_c))
    print("类型:", dict(type_c))
    print(f"陕味/西北: {shaanxi} ({shaanxi / len(recipes) * 100:.1f}%)")
    print("辣度分布:", dict(spicy_c))
    print("厨具覆盖:", {k: cw_c.get(k, 0) for k in sorted(CW)})
    print("未被用作主料的食材:", unused_ing if unused_ing else "无")
    print("最常用主料 Top15:", used_main.most_common(15))
    print("输出的 JS 大小: data-recipes.js", len(compact) + 80, "bytes")


if __name__ == "__main__":
    main()
