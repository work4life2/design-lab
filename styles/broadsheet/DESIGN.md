<!-- AUTO-GENERATED from style.json by `npm run docs`. Edit style.json, not this file. -->
# Broadsheet — Design Language

> A product that reads like a well-edited newspaper: columns, rules, and serif authority.

**Lineage:** Newspaper broadsheet  
**Mood:** editorial · authoritative · literate · timeless  
**Modes:** light + dark (default light)

## Principles
- Typography is the interface: serif headlines, generous measure, real hierarchy.
- Rules, not boxes — horizontal lines structure the page like a printed column.
- Ink-blue is the only color; it marks links and the primary action.
- Content flows in reading order; nothing floats over it.

### Do
- Use the masthead and section rules
- Write headlines as statements
- Keep body text at 60–75 characters per line

### Don't
- No rounded cards or shadows
- No icons where a word works
- No toasts — notices go inline at the top of the article

## 1 · Tokens

Use **semantic tokens only** (`bg`, `surface`, `fg-muted`, `primary`…). Never hard-code colors, radii, shadows or font names in components.

### Color

| token | light | dark | use |
|---|---|---|---|
| `bg` | `#f6f1e7` | `#0f0c07` | page background |
| `surface` | `#fbf8f1` | `#16130d` | cards, panels, inputs |
| `surface-2` | `#f3efe7` | `#1d1a14` | sidebars, subtle fills |
| `surface-3` | `#e7e3db` | `#25221c` | hover fills, tracks |
| `border` | `#dcd8d0` | `#26231d` | hairlines, dividers |
| `border-strong` | `#afaba3` | `#45413b` | input borders, emphasis |
| `fg` | `#12100b` | `#f1efeb` | primary text |
| `fg-muted` | `#53504a` | `#b2afab` | secondary text |
| `fg-subtle` | `#7d7a75` | `#888681` | hints, placeholders |
| `primary` | `#1f3a8a` | `#3d5db1` | primary actions, focus, links |
| `primary-fg` | `#fefdfb` | `#fefdfb` | text on primary |
| `primary-hover` | `#132b7a` | `#304ea1` | primary hover |
| `primary-soft` | `#e7efff` | `#131d35` | tinted backgrounds |
| `primary-soft-fg` | `#284289` | `#bcd1ff` | text on soft primary |
| `accent` | `#663200` | `#663200` | highlights, secondary emphasis |
| `accent-fg` | `#fefdfb` | `#fefdfb` | text on accent |
| `success` | `#007e3f` | `#68c183` | positive |
| `warning` | `#915b00` | `#e19a3d` | caution |
| `danger` | `#be222a` | `#ff7e77` | destructive / errors |
| `ring` | `#1f3a8a` | `#7ba1fb` | focus ring |

Seeds: primary `#1f3a8a`, neutral hue 85 / chroma 0.012, contrast 0.8.
All WCAG contrast checks pass.

### Typography

| role | family | weights |
|---|---|---|
| display | Newsreader | 600 |
| body | Source Serif 4 | 400, 600 |
| mono | IBM Plex Mono | 400, 500 |
| CJK | Noto Serif SC | fallback after Latin face |

Display: tracking -0.02em, leading 1, case none. Body leading 1.6. Scale: 17px × 1.333.

| step | px | line-height |
|---|---|---|
| xs | 9.57 | 1.6 |
| sm | 12.75 | 1.6 |
| base | 17 | 1.6 |
| lg | 22.66 | 1.6 |
| xl | 30.21 | 1.48 |
| 2xl | 40.27 | 1.36 |
| 3xl | 53.67 | 1.24 |
| 4xl | 71.55 | 1.12 |
| 5xl | 95.37 | 1 |
| 6xl | 120 | 1 |
| 7xl | 144 | 1 |
| 8xl | 184 | 1 |

### Shape, elevation, density, motion

- Radius: controls 0px, cards 0px; border width 1px.
- Elevation: **none** — sm `none`, md `none`, lg `none`.
- Density: **comfortable** — spacing unit 0.25rem, control height 40px, section padding 104px.
- Motion: **subtle**, content enters with "fade", durations 120ms / 180ms / 280ms, easing `ease-out`.
- Content width: standard (1180px), alignment left.

## 2 · Component anatomy

- **button: underline** — Underline: editorial — text links with a rule; only the primary has a box.
- **card: ruled** — Ruled: editorial — no box at all, just a strong rule on top. Content sits on the page.
- **input: underline** — —
- **surface: paper** — Paper: subtle grain over the page background.
- **icons:** Phosphor, weight "thin".

## 3 · Layout grammar

- **nav: masthead** (Editorial masthead) — Newspaper-style masthead: thin utility row, huge centered wordmark between heavy rules, section links underneath. Not sticky.
- **hero: editorial** (Editorial asymmetric) — Magazine spread: oversized headline across 8 of 12 columns, a narrow side column with standfirst + CTA, small cropped visual. Rules and figure captions.
- **features: index-list** (Numbered index) — Editorial table of contents: big numbers, title and body in columns, separated by full-width rules. No cards, no icons.
- **shell: topbar** (Top bar + tabs) — No sidebar: brand, horizontal section tabs and actions in one top bar; page title sits in the content. Wide, airy, web-app feel. Tabs scroll on mobile.
- **collection: cards** (Card grid) — Responsive grid of project cards: status, description, progress, members. Browse-first, visual.

## 4 · Interaction model

- **detail: page** (Full page) — Opening an item replaces the list with a dedicated page and a back control — classic drill-down navigation, best on mobile and for rich detail.
- **form: single** (Single page, sectioned) — All fields on one page, grouped into sections with a description column. Sticky action bar. Best for experts.
- **feedback: inline** (Inline banners) — Notices appear as banners at the top of the content, in the reading flow — calm, nothing floats over the UI.
- **primary action: header** — The primary action ("New project") is a primary button in the page header.
- **destructive: modal** — Destructive actions ask for confirmation in a modal dialog before anything happens.
- **loading: progressive** — Loading shows a thin indeterminate bar on top plus faded placeholders; content streams in as it arrives.
- **empty: instructional** — Empty states teach: title, one sentence, then numbered steps to get content here.

## Voice

Measured, literate, declarative; headlines as statements. UI labels use sentence case. Main CTA: “Start reading your plan” / “开始阅读你的计划”.

## Implementation

- Tokens: `tokens.css` (plain CSS variables) or `theme.css` (Tailwind v4 `@theme`), `tokens.ts` for React Native. Produced by `npm run export -- broadsheet <project>` in design-lab.
- Reference implementations of every pattern above are exported to `reference/`. Adapt them to real data; keep the structure and behavior.
- Preview: design-lab `/s/broadsheet/landing`, `/app`, `/form`, `/components`, `/mobile`.
