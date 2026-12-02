---
name: lab-export
description: Export a chosen design-lab style into a real web or app project (tokens.css, Tailwind v4 theme, components.css, React Native tokens.ts, DESIGN.md, reference pattern code). Use when the user says "把 X 用到 Y 项目", "export style", "adopt this style for…".
---

# Export a style to a project

1. Confirm the style id and the target project path. `npm run validate <id> && npm run docs <id>` must pass.
2. `npm run export -- <id> <target-dir>` → writes ONLY `<target>/design-system/<id>/` (tokens.css, theme.css, components.css, tokens.json, tokens.ts, fonts.md, DESIGN.md, style.json, reference/, README.md). Use `--out <dir>` for a different folder.
3. Show the user the wiring from the generated README.md for their stack:
   - Next.js / Vite + Tailwind v4 → `@import` theme.css + components.css; fonts per fonts.md (or `next/font/google`).
   - React Native / Expo → `import { theme, space } from '.../tokens'`.
4. **Ask before editing anything else in the target project** (its CSS entry, package.json, CLAUDE.md). If they agree, add to the target's CLAUDE.md: "UI must follow design-system/<id>/DESIGN.md; use only semantic tokens; layout/interaction patterns and reference implementations are specified there."
5. Set the style's `meta.status` to `adopted` and note the project in `taste-profile.md` → "已采用的风格".
Do not commit in either repo unless asked.
