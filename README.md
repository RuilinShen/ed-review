# 电动力学 · 10天复习站

一个纯静态的考前复习站：按最新考纲只保留考纲内的公式、例题和 10 天计划，支持遮答案、背诵、勾选进度。直接打开 `index.html` 或部署到 GitHub Pages 都能用。

> 说明：内容是学习笔记，不含教材原文、课件、作业答案原文或视频。公式以郭硕鸿《电动力学》第 3 版作业范围整理；作业页码对应第 3 版，若你手边是第 4 版，请按章节名找。

## 最新考纲（已写入站内）

- 第 1 章：1.1—1.6 全考
- 第 2 章：2.1—2.4；2.5 格林函数、2.6 电多极矩不考计算（2.6 至多概念）
- 第 3 章：仅 3.1—3.2
- 第 4 章：仅 4.1—4.5
- 第 5 章：仅 5.1
- 第 6 章：仅 6.1—6.3
- 作业占比 50%（可能变化）；复杂公式可能给出

站内默认隐藏 23 条范围外公式和 2 个范围外例题；可在公式库/例题页/背诵页打开“显示范围外”查看，但建议先不碰。

## 功能

- `今日`：倒计时、今日任务、总体进度、考纲提醒
- `章节`：每章范围、考什么、重点、难点、易错、必做
- `公式库`：搜索、章节筛选、考纲内/外、已掌握/未掌握、遮答案、标记掌握
- `背诵`：逐张翻面，空格翻面、方向键切换，跳到下一张未掌握
- `例题`：先看题眼和第一笔，遮住步骤自己做，再展开答案
- `计划`：10 天任务勾选，公式/例题直达，进度保存在浏览器本地

## 本地预览

不要直接双击 `index.html` 来测试（部分浏览器对 `file://` 的本地存储/脚本行为不同）。在项目目录运行：

```powershell
cd D:\dsh工作区\复习\ed-review
python -m http.server 8000
```

然后打开 <http://localhost:8000>。也可以用 VS Code 的 Live Server。

## 上传到 GitHub Pages

先确认本机有 Git：

```powershell
cd D:\dsh工作区\复习\ed-review
git init
git add .
git commit -m "feat: 电动力学 10 天复习站"
git branch -M main
git remote add origin https://github.com/<你的用户名>/<仓库名>.git
git push -u origin main
```

然后在 GitHub 仓库页面：

1. `Settings` → `Pages`
2. `Build and deployment` → `Source` 选 `Deploy from a branch`
3. `Branch` 选 `main`，目录选 `/ (root)`，保存
4. 等 1—3 分钟，页面会给出 `https://<你的用户名>.github.io/<仓库名>/`

如果没配过 Git 凭据，可以用 **GitHub 网页端上传**：新建 public 仓库 → `Add file` → `Upload files` → 把本目录所有文件（保持 `assets/`、`data/` 的相对位置）拖进去 → `Commit changes`，再按上面的 Pages 设置操作。

> 本机当前没有可用的 GitHub 登录凭据，所以我不能代你 push；但仓库已经可以本地运行。

## 文件结构

```
ed-review/
├─ index.html
├─ assets/
│  ├─ app.js          # 路由、渲染、筛选、背诵、进度
│  ├─ styles.css      # 全部样式
│  └─ favicon.svg
├─ data/
│  └─ content.js      # window.REVIEW_DATA：章节/公式/例题/计划
├─ README.md
└─ .gitignore
```

## 改内容

所有内容在 `data/content.js` 的 `window.REVIEW_DATA`：

- `meta`：标题、开始日、考试日、目标分、考纲、作业占比
- `chapters`：`scope` / `exam` / `keyPoints` / `hardPoints` / `pitfalls` / `mustDo`
- `formulas`：`id`、`ch`、`title`、`formula`、`trigger`、`derive`、`pitfall`、`example`、`scope`
- `examples`：`id`、`ch`、`title`、`problem`、`trigger`、`first`、`steps`、`answer`、`pitfall`、`scope`
- `plan`：`day`、`date`、`weekday`、`title`、`focus`、`tasks`、`pass`、`formulas`、`examples`

改完后刷新页面即可，无需构建。`scope: false` 表示考纲外；把公式标记为考纲内时，记得同步检查它的 `example` 字段。

## 进度保存

进度（公式“我会了”、例题“已看”、计划任务）保存在浏览器 `localStorage`，键名 `ed-review-progress-v1`。换浏览器/清缓存会丢，不会同步到 GitHub。计划页有“重置进度”。

## 自定义

- 改目标分、考试日、考纲：`data/content.js` 的 `meta`
- 改主题色：`assets/styles.css` 顶部 `--teal` / `--gold` 等变量
- 改 10 天安排：`data/content.js` 的 `plan`
