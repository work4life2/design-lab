# Design Lab

用 AI 持续生成、比较、挑选**完整设计语言**的实验室。不只是换皮肤：每套风格同时定义 token、组件形态、布局语法和交互模型，同一个标本产品在所有风格下渲染，方便你并排挑选，再导出到真实的 Web / App 项目。

![layers](https://img.shields.io/badge/layers-tokens%20·%20anatomy%20·%20layout%20·%20ux-222)

## 快速开始

```bash
npm install
npm run fonts      # 安装风格用到的字体（Fontsource，本地加载）
npm run dev        # http://localhost:5180
```

在 Claude Code 里（本仓库目录下）：

```
/lab-new-styles 4                    # 生成 4 套差异最大的新风格
/lab-new-styles 3 暗色、移动端优先     # 带约束
/lab-refine soft-orchard 标题太软，按钮想要更硬朗
/lab-refine 把 swiss-ledger 的排版和 halo-spatial 的布局混一下
/lab-new-pattern 做一个"杂志封面"式的 hero
/lab-export swiss-ledger ~/code/ops-sentinel
```

## 四层模型

| 层 | 例子 | 换掉之后 |
|---|---|---|
| **1 · Token** | 种子色 → OKLCH 色阶与语义色、字体与字号比例、圆角、阴影类型、密度、动效 | 颜色、字体、气质 |
| **2 · 组件形态** | button: solid / outline / brutal / pill / underline；card: elevated / outlined / flat / ruled / glass；input；页面底纹 | 控件的"骨相" |
| **3 · 布局语法** | 导航：bar / floating / masthead / minimal；Hero ×5；Features ×4；App 外壳：sidebar / topbar / rail / tabbar / command；列表：cards / table / grouped-list / kanban | 页面结构、信息架构 |
| **4 · 交互模型** | 详情：drawer / modal / split / page；表单：single / wizard / conversational；反馈：toast / inline / statusbar；主操作：header / fab / command；删除：modal / undo / inline；加载、空状态 | 用起来的感觉 |

第 2–4 层都是**开放目录**：往 `src/patterns/<slot>/` 或 `src/ui/variants/<group>/` 加一个文件就多一个选项，AI 可以随时扩充（`/lab-new-pattern`）。某个风格独有的结构可以放在 `styles/<id>/patterns/` 里。

## 工作流

```
genes（随机 + 最远点采样，避开已有风格）
  → AI 写 styles/<id>/style.json
  → validate（schema / 目录 / 字体 / WCAG 对比度）
  → docs（生成 DESIGN.md）
  → shoot（无头 Chrome 截图，AI 看图自评、迭代）
  → 你在画廊里对比、打星、改状态、写反馈（写回 style.json / feedback.md）
  → /lab-refine 按反馈修改，可泛化的偏好记进 taste-profile.md
  → /lab-export 导出到项目
```

## 页面

- `/` 画廊：缩略图、状态筛选、打星、反馈框、多选对比
- `/compare?ids=a,b,c&page=app` 并排对比（桌面 / 手机、明 / 暗、中 / 英）
- `/catalog` 模式目录，以及每个模式被哪些风格用到
- `/s/<id>` 单个风格的四层总览
- `/s/<id>/landing|app|form|components|mobile` 标本页面（底部浮动工具栏可以切换风格和页面）

## 导出内容

`npm run export -- <id> <项目目录>` 只写入 `<项目>/design-system/<id>/`：

- `tokens.css` / `theme.css`（Tailwind v4）/ `components.css`
- `tokens.ts`（React Native）/ `tokens.json`（DTCG）
- `DESIGN.md`：给目标项目里的 AI 编码代理读的规范
- `reference/`：所选布局和交互模式的参考实现
- `fonts.md`

## 目录

```
styles/<id>/style.json      单一事实来源（DESIGN.md 由它生成）
styles/<id>/shots/          截图
styles/<id>/feedback.md     你在画廊写的反馈
src/engine/                 schema、OKLCH 色彩引擎、token 编译、StyleProvider
src/ui/                     基础组件 + 组件形态变体 CSS
src/patterns/<slot>/        布局 / 交互模式目录
src/specimen/               标本内容（中英双语）与页面
src/lab/                    实验室界面
scripts/                    genes / validate / fonts / docs / shoot / new / export
.claude/skills/             lab-new-styles / lab-refine / lab-new-pattern / lab-export
taste-profile.md            你的口味档案
```
