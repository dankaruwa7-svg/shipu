# 今天吃啥 · 家常菜谱

给一家人用的家常菜推荐 PWA：选几样手头食材、厨具和时间 → 推荐 3–5 道真正相关的菜 → 点开看菜谱。

- 线上地址：https://dankaruwa7-svg.github.io/shipu/
- 纯前端静态站：**无后端、无账号、无 AI、离线可用**（Service Worker 缓存，可"添加到主屏幕"）
- 菜谱规模：**428 道**（陕西/西北 + 腊味腌菜 + 川湘家常 + 南北风味 + 干锅砂锅 + 粥品甜水 + 烘焙简餐）
- 口味口径：少盐家常，微辣到中辣可选，涵盖不辣清淡与下饭重口

## 功能

| 页面 | 说明 |
| --- | --- |
| 找菜（首页） | ① 食材分类点选 + 搜索（支持别名/关键词：番茄=西红柿、洋芋=土豆、咸肉=腊肉、松花蛋=皮蛋、腊味…）② 厨具（8 类，默认全选可取消）③ 时间档位（≤15/≤30/≤60 分钟/不限）④ 辣度上限 ⑤ 「看看能做啥」 |
| 结果页 | 3–5 张相关菜卡片（统一矢量主料配图、耗时、厨具、辣度、难度、「含：XX」与「还差：XX」）；「换一批」；凑不够 3 道时给出仅针对已选食材的补料建议与放宽条件提示，点一下自动重算 |
| 菜库 | 浏览与搜索全部 428 道菜（按菜名、主料名/别名、分类、厨具实时筛选，14 大分类标签，分页加载） |
| 详情页 | 2/3/4 人份切换（用料克数自动换算，默认 2 人份）、带同源配图的主料清单、辅料调料、分步做法、小贴士、收藏 |
| 收藏 | 存在浏览器 localStorage（键 `jzc-fav-v1`），不上传 |

## 推荐规则

- **相关度铁律**：选了食材后，只推荐**至少包含 1 样已选食材**的菜，绝不拿无关的 1 样主料菜凑数
- 主料全部已有（"主料齐全"）优先；不足 3 道时允许"只差 1 样但含已选食材"并标红"还差：XX"；若只有差 2 样的菜，仅在兜底区单独提示并给出补料建议
- 油盐酱醋糖、料酒、淀粉、葱姜蒜、花椒、干辣椒等基础调料默认家里有，不算缺料（清单见 `data/ingredients.json` 的 `pantry`）
- 只显示用所选厨具能做的菜（菜谱 `cookware` ⊆ 已勾选厨具）
- 时间按总耗时（含备菜）算，`time` ≤ 所选档位
- 排序优先命中更多已选食材、占比更高、耗时更短，并兼顾覆盖不同已选食材与菜品类型（荤素主食汤尽量不撞车）
- 统一离线 SVG 插画图标系统（`js/icons.js`）：149 种食材独立配图，菜卡片与详情页器皿内嵌同源主料图标，零缺字方块、零撞图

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
js/icons.js             统一扁平矢量插画图标系统（149 食材 + 8 厨具 + 分类 + 菜品器皿）
js/engine.js            推荐 / 菜库搜索 / 换算 引擎（浏览器 + Node 通用）
js/app.js               页面交互与路由（hash 路由：找菜 / 结果 / 菜库 / 详情 / 收藏）
js/data-ingredients.js  食材表（自动生成）
js/data-recipes.js      菜谱库（自动生成）
data/ingredients.json   食材表源文件（149 食材，规范名/别名/关键词/分类/默认调料）
data/parts/part-*.json  菜谱分片源文件（A–F 原有 128 道 + G–L 新增 300 道）
data/recipes.json       合并后的菜谱库（自动生成）
tools/build_data.py     校验 + 合并 + 生成 js 数据文件 + 统计
tools/make_icons.py     生成 PWA 图标
tests/engine.test.js    推荐引擎与数据完整性单元测试（node tests/engine.test.js）
sw.js                   Service Worker 离线缓存
manifest.webmanifest    PWA 清单
```

## 改菜谱 / 发版流程

```bash
# 1. 修改 data/parts/part-*.json 或 data/ingredients.json
python tools/build_data.py        # 校验 + 合并 + 重新生成 js/data-recipes.js、js/data-ingredients.js
node tests/engine.test.js         # 单元测试必须全过
# 2. 更新 sw.js 第一行的 CACHE 版本号（如 jzc-recipes-v3），否则手机可能一直用旧缓存
# 3. git add/commit/push，GitHub Pages 自动更新
```

## 部署（GitHub Pages）

- 仓库：`dankaruwa7-svg/shipu`（公开）
- 分支 `main`，根目录发布：Settings → Pages → Build and deployment → Source: Deploy from a branch → `main` / `/ (root)`
- 所有资源使用相对路径（`./css/...`、`./sw.js`），部署在 `/shipu/` 子路径下可直接工作
- 手机打开 https://dankaruwa7-svg.github.io/shipu/ → 浏览器菜单"添加到主屏幕"，即可像 App 一样打开并离线使用

## 发布记录

- v2.0（2026-12-21）：扩充至 **428 道菜谱**（新增 300 道：腊味腌菜、川湘家常、南北风味、干锅砂锅、粥品甜水、烘焙简餐，新增腊肉等 73 种食材至 149 种）；上线统一离线 SVG 插画图标系统与同源菜品配图（彻底消除缺字方块与配图不一致）；修复推荐引擎差 1 样误推无关菜的 Bug；新增「菜库」标签页支持菜名/食材/分类/厨具搜索；更新 Service Worker 缓存至 `jzc-recipes-v2`
- v1.0（2026-12-20）：首版，128 道菜谱（陕味/西北约 6 成 + 通用家常约 4 成），推荐/换一批/差 1 样标注/补料建议/份量换算/收藏/PWA 离线
