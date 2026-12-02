# Design Lab — AI 操作手册

这是一个**设计语言实验室**：每套风格（style）是一份 `styles/<id>/style.json`，同一套标本内容（虚构产品 Kestrel）在所有风格下渲染，供用户并排比较、打分、挑选，再导出到真实项目。

## 四层模型（不只是换皮肤）

| 层 | style.json 字段 | 实现位置 | 改它会变什么 |
|---|---|---|---|
| 1 Token | `color` `type` `shape` `elevation` `density` `motion` | `src/engine/{color,tokens}.ts` → CSS 变量 | 颜色、字体、圆角、阴影、间距、动效 |
| 2 组件形态 | `components.*` | `src/ui/variants/<group>/<id>.css` | 按钮/卡片/输入框/页面底纹的"长相结构" |
| 3 布局语法 | `layout.*` | `src/patterns/<slot>/<id>.tsx` | 导航模型、Hero 构图、列表呈现方式 |
| 4 交互模型 | `ux.*` | `src/patterns/{detail,form,feedback}/` + `src/specimen/ux.tsx` | 详情容器、表单节奏、反馈方式、删除确认、加载、空状态、主操作入口 |

第 2–4 层是**开放目录**：往对应文件夹加一个文件，就多一个合法取值（Vite glob 自动注册，`npm run validate` 用文件名校验）。风格私有的模式放 `styles/<id>/patterns/<slot>/<id>.tsx`，私有 CSS 放 `styles/<id>/style.css`。

## 命令

```bash
npm run dev                 # http://localhost:5180  画廊 / 对比 / 目录
npm run genes -- 4 [--fix mode=dark,shell=command] [--seed 7]   # 采样 N 组差异最大的风格基因
npm run fonts               # 安装所有风格用到的 Fontsource 字体（本机连不上 Google Fonts / jsdelivr）
npm run validate [id...]    # schema + 目录 + 字体 + WCAG 对比度
npm run docs [id...]        # 由 style.json 生成 DESIGN.md（不要手改 DESIGN.md）
npm run shoot [id...] [--zh]  # 无头 Chrome 截图到 styles/<id>/shots/
npm run export -- <id> <项目目录>   # 导出 tokens/theme/components/DESIGN.md/参考实现
npm run check               # fonts + validate + docs + typecheck
```

页面：`/` 画廊 · `/catalog` 模式目录 · `/compare?ids=a,b&page=app` · `/s/<id>` 总览 · `/s/<id>/{landing,app,form,components,mobile}`
查询参数：`mode=light|dark` `lang=en|zh` `embed=1` `open=kst`（打开详情）`notice=1`（触发一条反馈）

## Skills（在 `.claude/skills/`）

- `lab-new-styles` — 生成一批新风格（基因采样 → 写 style.json → 校验 → 截图 → 自评迭代）
- `lab-refine` — 按用户反馈改某个风格 / 杂交两个风格 / 更新 taste-profile.md
- `lab-new-pattern` — 给模式目录添加新的布局/交互实现（或新组件形态）
- `lab-export` — 把选中的风格导出到某个真实项目

## 硬规则

1. **模式代码只用语义 token**：`bg-surface` `text-fg-muted` `border-border` `rounded-card` `shadow-md` `font-display` `text-3xl` `p-4`。Tailwind 默认色板已移除，`bg-blue-500` 之类会直接不生效。
2. Tailwind 类名必须完整写出（不要 `` `text-${kind}` ``），否则扫描不到。
3. 每个模式必须 360px–1600px 都可用；用 `useCopy()` 取内容、`useStyle()` 取风格，不硬编码文案。
4. 破坏性操作用 `<DeleteButton>`、空状态用 `<EmptyState>`、加载用 `<LoadingState>`、通知用 `useNotify()`——这样 `ux.*` 设定自动生效。
5. 改完任何风格：`npm run validate && npm run docs && npm run shoot -- <id>`，然后**真的去看截图**（Read png），对照该风格的 principles 自评。
6. 防"AI 味"：不要默认紫蓝渐变 + Inter + 大圆角卡片 + 居中大标题。每个风格必须有明确的 `anchor`（设计谱系）和具体的 `principles`/`dont`。
7. 不复刻具体品牌/产品的视觉（名字、logo、标志性配色组合）；谱系（如"瑞士国际主义"）可以。
8. `taste-profile.md` 记录用户口味。每轮生成前读它；用户给出可泛化的偏好时更新它。`styles/<id>/feedback.md` 是用户在画廊写下的逐条反馈。
