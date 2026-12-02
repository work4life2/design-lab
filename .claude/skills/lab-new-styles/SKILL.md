---
name: lab-new-styles
description: Generate a batch of new, genuinely different design languages in the design lab — sampled genes → style.json → validate → screenshots → self-critique. Use when the user asks for new styles/风格/设计语言, "给我 N 个新风格", "再来几套", or a themed batch like "4 dark dashboard styles".
---

# Generate new styles

Arguments (free text): how many (default 4) and any constraints ("dark", "for a mobile habit app", "editorial", "use the command shell"…).

## 1 · Load context
- Read `taste-profile.md`. Hard-avoid everything under "不喜欢"; lean toward "喜欢" but keep exploring.
- `ls styles/` and skim each `style.json` → `meta` (name, anchor, status, rating). Read `feedback.md` of any style rated ≥4 or `shortlist`/`adopted` — what worked?
- `ls src/patterns/*/ src/ui/variants/*/` to know the current structural vocabulary.

## 2 · Sample genes (real randomness, not your defaults)
```bash
npm run genes -- <N> [--fix key=value,...]
```
Translate user constraints into `--fix` (e.g. `mode=dark`, `shell=tabbar`, `anchor="Newspaper broadsheet"`). Existing styles are auto-avoided. Use the genes as the brief; you may override at most 2 dimensions per gene if they clash with the anchor — say which and why.

## 3 · Write one `styles/<id>/style.json` per gene
Schema: `src/engine/schema.ts`. Copy the shape of an existing style. Rules:
- `id`: kebab, evocative (not "style-1"). `meta.createdAt`: today. `status: "draft"`.
- **Color = seeds only.** Pick `primary` (+ optional `accent`) as hex, neutral `hue`/`chroma`, `contrast`. The engine builds scales and semantic tokens in OKLCH. Use `overrides` only for a deliberate signature color (e.g. a paper `bg`).
- **Fonts**: real Fontsource families (fontsource.org). Pair by the gene's `type`. Display ≠ body unless the anchor calls for it. Set `cjk` to "Noto Serif SC" for serif-led styles.
- **Layers 2–4 must come from the catalog** (gene values already do). If the anchor needs a structure that doesn't exist (e.g. a "magazine cover" hero), either write a style-local pattern in `styles/<id>/patterns/<slot>/<name>.tsx` following `lab-new-pattern`, or note it as a follow-up.
- `principles` (3–5): specific, testable, about THIS style ("Hierarchy from type size only, never boxes"), not generic ("be clean").
- `dont`: include the 2–3 most tempting mistakes for this anchor.
- `voice`: tone + casing; optional bilingual `cta`.
- Never recreate a specific brand's look. Lineages are fine; trademarks/signature palettes are not.

## 4 · Build and check
```bash
npm run fonts && npm run validate && npm run docs
```
Fix every error. Treat contrast warnings as real unless intentional (then say so).

## 5 · Look, critique, iterate (max 2 rounds per style)
```bash
npm run shoot -- <id1> <id2> ...
```
Read `landing-desktop.png`, `app-desktop.png`, `app-mobile.png`, `form-desktop.png` for each. Check:
- Does it read as its anchor within 2 seconds? Would someone confuse it with another style in the lab?
- Do the principles hold (look for violations)? Any "AI-generic" tells (purple gradient, Inter-everything, centered-everything, rounded-card soup)?
- Broken layout, clipped text, unreadable contrast, CJK falling back badly (`npm run shoot -- <id> --zh` when relevant).
Adjust `style.json` (or the local pattern) and re-shoot.

## 6 · Report
A table: id · name · anchor · shell / collection / detail / form · one line on what makes it distinct. Then the compare link:
`http://localhost:5180/compare?ids=<id1>,<id2>,...&page=landing` (and `page=app`). Remind the user they can star, set status and leave feedback directly in the gallery (writes `feedback.md`), then ask for `lab-refine`.
Do not commit unless asked.
