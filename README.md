# 今天吃啥 · 陕西家常菜谱

给一家人用的家常菜推荐 PWA：选几样手头食材、厨具和时间 → 推荐 3–5 道能做/差 1 样的菜 → 点开看菜谱。

- 线上地址：https://dankaruwa7-svg.github.io/shipu/
- 纯前端静态站：**无后端、无账号、无 AI、离线可用**（Service Worker 缓存，可"添加到主屏幕"）
- 口味口径：陕西/西北家常、微辣、少盐

## 功能

| 页面 | 说明 |
| --- | --- |
| 找菜（首页） | ① 食材分类点选 + 搜索（支持别名：番茄=西红柿、洋芋=土豆、松花蛋=皮蛋…）、已选食材条 ② 厨具（8 类，默认全选可取消） ③ 时间档位（≤15/≤30/≤60 分钟/不限） ④ 辣度上限（不限/微辣及以下/不辣） ⑤ 「看看能做啥」 |
| 结果页 | 3–5 张菜卡片（emoji、耗时、厨具、辣度、难度、"还差：XX"），尽量荤素/主食/汤不重复；「🔄 换一批」；凑不够 3 道时给出"再加 xx 可多做 N 道"以及放宽时间/厨具/辣度的提示，点一下自动重算 |
| 详情页 | 2/3/4 人份切换（用料克数自动换算，默认 2 人份）、主料/辅料调料清单、分步做法（每步带分钟数）、小贴士、收藏 |
| 收藏 | 存在浏览器 localStorage（键 `jzc-fav-v1`），不上传 |

## 推荐规则

- 主料全部已有（"主料齐全"）优先；不够 3–5 道时允许"只差 1 样主料"并标红"还差：XX"；差 2 样以上不推荐
- 油盐酱醋糖、料酒、淀粉、葱姜蒜、花椒、干辣椒等基础调料默认家里有，不算缺料（清单见 `data/ingredients.json` 的 `pantry`）
- 只显示用所选厨具能做的菜（菜谱 `cookware` ⊆ 已勾选厨具）
- 时间按总耗时（含备菜）算，`time` ≤ 所选档位
- 每类（荤菜/素菜/主食/汤羹/小吃）最多 2 道，避免撞车
- 结果排序 = 主料齐全度 + 主料少更简单 + 耗时短 + 随机扰动（「换一批」就是换随机扰动重新抽 3–5 道）

## 本地预览

```bash
# 在项目目录下
python -m http.server 8765
# 浏览器打开 http://localhost:8765/
```
Windows 也可以直接双击 `本地预览.bat`。

## 目录结构

```
index.html              页面骨架
css/style.css           样式（移动端优先）
js/engine.js            推荐/换算/搜索 引擎（浏览器 + Node 通用）
js/app.js               页面交互与路由（hash 路由）
js/data-ingredients.js  食材表（自动生成）
js/data-recipes.js      菜谱库（自动生成）
data/ingredients.json   食材表源文件（规范名/别名/分类/默认调料）
data/parts/part-*.json  菜谱分片源文件（part-A 陕味主食 / B 陕味小吃 / C 陕味家常菜 / D 家常热菜 / E 凉菜主食汤羹 / F 快手小吃）
data/recipes.json       合并后的菜谱库（自动生成）
tools/build_data.py     校验 + 合并 + 生成 js 数据文件 + 统计
tools/make_icons.py     生成 PWA 图标
tests/engine.test.js    推荐引擎单元测试（node tests/engine.test.js）
sw.js                   Service Worker 离线缓存
manifest.webmanifest    PWA 清单
```

## 菜谱数据规范（摘要）

每条菜谱字段：`id, name, emoji, desc, category, type, spicy, difficulty, time, cookware, main, aux, steps, tips`

- `category`：陕味主食 / 陕味小吃 / 陕味家常菜 / 家常热菜 / 家常凉菜 / 家常主食 / 汤羹 / 家常小吃
- `type`：荤菜 / 素菜 / 主食 / 汤羹 / 小吃
- `spicy`：0 不辣 / 1 微辣 / 2 中辣
- `cookware`：`stove`(灶+炒锅/汤锅) `pan`(平底锅) `ricecooker`(电饭煲) `steamer`(蒸锅) `pressure`(高压锅) `microwave`(微波炉) `oven`(烤箱) `airfryer`(空气炸锅)
- `main`：1–4 样主料，`name` 必须与 `data/ingredients.json` 的 `name` 一字不差；`{name, qty, unit}`，2 人份基准，qty 为数字，克数取 5 的倍数
- `aux`：辅料/调料（基础调料放这里，不放 main）
- `time` 必须等于 `steps[].min` 之和（含备菜步）
- 详见 `SPEC.md`

## 改菜谱 / 发版流程

```bash
# 1. 修改 data/parts/part-*.json 或 data/ingredients.json
python tools/build_data.py        # 校验 + 合并 + 重新生成 js/data-recipes.js、js/data-ingredients.js
node tests/engine.test.js         # 单元测试必须全过
# 2. 更新 sw.js 第一行的 CACHE 版本号（如 jzc-recipes-v2），否则手机可能一直用旧缓存
# 3. git add/commit/push，GitHub Pages 自动更新
```

## 部署（GitHub Pages）

- 仓库：`dankaruwa7-svg/shipu`（公开）
- 分支 `main`，根目录发布：Settings → Pages → Build and deployment → Source: Deploy from a branch → `main` / `/ (root)`
- 所有资源使用相对路径（`./css/...`、`./sw.js`），部署在 `/shipu/` 子路径下可直接工作
- 手机打开 https://dankaruwa7-svg.github.io/shipu/ → 浏览器菜单"添加到主屏幕"，即可像 App 一样打开并离线使用

## 发布记录

- v1.0（2026-12-20）：首版，128 道菜谱（陕味/西北约 6 成 + 通用家常约 4 成），推荐/换一批/差 1 样标注/补料建议/份量换算/收藏/PWA 离线
