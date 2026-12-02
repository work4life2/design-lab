---
name: lab-refine
description: Apply the user's feedback to an existing design-lab style, crossbreed two styles, or fork a variant; also distills durable preferences into taste-profile.md. Use for "改一下 X", "X 的按钮太…", "把 A 的颜色和 B 的布局混一下", "基于 X 再做一个更…的版本", or after the user leaves gallery feedback.
---

# Refine / mix styles

## Inputs
- Target style id(s) and feedback — from the message and/or `styles/<id>/feedback.md` (newest lines first) and `meta.rating`/`status`.

## Decide the layer before editing
Map each piece of feedback to a layer, so changes are surgical:
| feedback sounds like | edit |
|---|---|
| "too dark / too saturated / colors clash" | `color.seeds` / `contrast` / `overrides` |
| "headline feels weak / too big / font wrong" | `type.*` (family, ratio, displayWeight, tracking) |
| "too cramped / too empty" | `density`, `layout.contentWidth` |
| "buttons/cards look cheap/heavy" | `components.*`, `elevation`, `shape` |
| "navigation is annoying / list is hard to scan" | `layout.shell`, `layout.collection` |
| "opening items is clunky / forms feel long" | `ux.detail`, `ux.form`, `ux.confirm`, `ux.feedback` |
| "none of the options fit" | write a new pattern (`lab-new-pattern`), global or style-local |

## Modes
- **Edit in place** (default for small changes): modify `styles/<id>/style.json`.
- **Fork** (for big changes or when the original is shortlisted/adopted): `npm run new -- <new-id> --from <id>` then edit; `meta.parents` records lineage.
- **Mix** "A's X + B's Y": fork from A, copy the named layers from B's style.json wholesale, then reconcile (fonts vs. principles, contrast). Name it for the result, not "a-b-mix". `parents: [A, B]`.

## Verify
```bash
npm run fonts && npm run validate <id> && npm run docs <id> && npm run shoot -- <id>
```
Read the before/after screenshots (git stash or the previous PNGs) and confirm the feedback is actually addressed and nothing regressed.

## Learn
If feedback generalizes beyond this style ("I never want pill buttons", "dashboards should be tables"), add it to `taste-profile.md` under the right heading with date + source. Don't record one-off tweaks. When the user marks a style `adopted`, record what it's for.

Report what changed per layer, with the preview link `http://localhost:5180/s/<id>`. Do not commit unless asked.
