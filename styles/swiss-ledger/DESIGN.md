<!-- AUTO-GENERATED from style.json by `npm run docs`. Edit style.json, not this file. -->
# Swiss Ledger — Design Language

> Information first: a strict grid, one red, and type doing all the work.

**Lineage:** Swiss International Typographic Style  
**Mood:** precise · objective · dense · confident  
**Modes:** light + dark (default light)

## Principles
- Hierarchy comes from type size and weight, never from boxes or color fills.
- One accent color (signal red) is reserved for the single most important action or alert on screen.
- Align everything to a visible grid; hairline rules separate, whitespace groups.
- Numbers are first-class: tabular figures, right-aligned, mono for IDs.

### Do
- Use flush-left, ragged-right text
- Prefer tables and lists over cards for data
- Let headlines run large and tight

### Don't
- No gradients, no drop shadows, no rounded pills
- Never use red for decoration
- No centered body copy

## 1 · Tokens

Use **semantic tokens only** (`bg`, `surface`, `fg-muted`, `primary`…). Never hard-code colors, radii, shadows or font names in components.

### Color

| token | light | dark | use |
|---|---|---|---|
| `bg` | `#fcfaf8` | `#0b0a09` | page background |
| `surface` | `#fffefd` | `#11110f` | cards, panels, inputs |
| `surface-2` | `#f2f0ee` | `#181715` | sidebars, subtle fills |
| `surface-3` | `#e6e5e2` | `#20201d` | hover fills, tracks |
| `border` | `#dad9d7` | `#21211f` | hairlines, dividers |
| `border-strong` | `#aeadaa` | `#403f3c` | input borders, emphasis |
| `fg` | `#0d0c0b` | `#f2f2f1` | primary text |
| `fg-muted` | `#4f4f4d` | `#b1b0af` | secondary text |
| `fg-subtle` | `#7b7a78` | `#878684` | hints, placeholders |
| `primary` | `#e3120b` | `#e3120b` | primary actions, focus, links |
| `primary-fg` | `#fefdfc` | `#fefdfc` | text on primary |
| `primary-hover` | `#cb0000` | `#cb0000` | primary hover |
| `primary-soft` | `#ffe9e5` | `#390603` | tinted backgrounds |
| `primary-soft-fg` | `#8b0000` | `#ffbfb4` | text on soft primary |
| `accent` | `#111111` | `#424242` | highlights, secondary emphasis |
| `accent-fg` | `#fefdfc` | `#fefdfc` | text on accent |
| `success` | `#007e3f` | `#68c183` | positive |
| `warning` | `#915b00` | `#e19a3d` | caution |
| `danger` | `#be222a` | `#ff7e77` | destructive / errors |
| `ring` | `#e3120b` | `#ff7361` | focus ring |

Seeds: primary `#e3120b`, accent `#111111`, neutral hue 90 / chroma 0.004, contrast 0.9.
All WCAG contrast checks pass.

### Typography

| role | family | weights |
|---|---|---|
| display | Inter Tight | 700 |
| body | Inter | 400, 500, 600 |
| mono | IBM Plex Mono | 400, 500 |
| CJK | Noto Sans SC | fallback after Latin face |

Display: tracking -0.04em, leading 0.95, case none. Body leading 1.5. Scale: 15px × 1.333.

| step | px | line-height |
|---|---|---|
| xs | 8.44 | 1.5 |
| sm | 11.25 | 1.5 |
| base | 15 | 1.5 |
| lg | 20 | 1.5 |
| xl | 26.65 | 1.39 |
| 2xl | 35.53 | 1.28 |
| 3xl | 47.36 | 1.17 |
| 4xl | 63.13 | 1.06 |
| 5xl | 84.15 | 0.95 |
| 6xl | 112.18 | 0.95 |
| 7xl | 144 | 0.95 |
| 8xl | 184 | 0.95 |

### Shape, elevation, density, motion

- Radius: controls 0px, cards 0px; border width 1px.
- Elevation: **border** — sm `0 0 0 1px var(--color-border)`, md `0 0 0 1px var(--color-border-strong)`, lg `0 0 0 1px var(--color-border-strong), 0 0 0 4px var(--color-surface-2)`.
- Density: **compact** — spacing unit 0.2rem, control height 32px, section padding 64px.
- Motion: **subtle**, content enters with "fade", durations 120ms / 180ms / 280ms, easing `cubic-bezier(0.2, 0, 0, 1)`.
- Content width: wide (1400px), alignment left.

## 2 · Component anatomy

- **button: outline** — Outline: hairline borders everywhere; primary inverts on hover. Quiet, technical.
- **card: ruled** — Ruled: editorial — no box at all, just a strong rule on top. Content sits on the page.
- **input: underline** — —
- **surface: flat** — Flat: plain page background.
- **icons:** Phosphor, weight "regular".

## 3 · Layout grammar

- **nav: bar** (Classic bar) — Sticky full-width bar: brand left, links center-left, sign in + CTA right. Collapses to a menu sheet on mobile.
- **hero: type-giant** (Giant type, no image) — The headline IS the hero: set edge-to-edge at viewport scale, one word per line, with a tiny text block and CTA tucked in a corner. Poster energy.
- **features: grid** (Card grid) — Section heading + 3-column grid of equal feature cards with icon tiles.
- **shell: sidebar** (Sidebar) — Persistent left sidebar with workspace, nav and user; header with title + actions. Sidebar becomes a sheet on mobile.
- **collection: table** (Data table) — Dense, sortable table with tabular numbers, inline progress and hover-revealed row actions. Scan-and-compare first. Columns collapse on mobile.

## 4 · Interaction model

- **detail: split** (Split pane) — Master–detail: a persistent pane beside the list shows the selection (with an empty hint when none). Mail-client style. Falls back to a full-height sheet below 1024px.
- **form: single** (Single page, sectioned) — All fields on one page, grouped into sections with a description column. Sticky action bar. Best for experts.
- **feedback: inline** (Inline banners) — Notices appear as banners at the top of the content, in the reading flow — calm, nothing floats over the UI.
- **primary action: header** — The primary action ("New project") is a primary button in the page header.
- **destructive: inline** — Destructive actions are two-step in place: first click arms the button ("Click again to delete"), second confirms; disarms after 3s.
- **loading: progressive** — Loading shows a thin indeterminate bar on top plus faded placeholders; content streams in as it arrives.
- **empty: minimal** — Empty states are a single quiet line of text. No illustration.

## Voice

Terse, factual, no exclamation marks; numbers over adjectives. UI labels use sentence case.

## Implementation

- Tokens: `tokens.css` (plain CSS variables) or `theme.css` (Tailwind v4 `@theme`), `tokens.ts` for React Native. Produced by `npm run export -- swiss-ledger <project>` in design-lab.
- Reference implementations of every pattern above are exported to `reference/`. Adapt them to real data; keep the structure and behavior.
- Preview: design-lab `/s/swiss-ledger/landing`, `/app`, `/form`, `/components`, `/mobile`.
