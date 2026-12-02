<!-- AUTO-GENERATED from style.json by `npm run docs`. Edit style.json, not this file. -->
# Night Terminal — Design Language

> For people who live in the keyboard: amber on black, zero chrome, everything one keystroke away.

**Lineage:** Terminal / CLI tool  
**Mood:** technical · focused · nocturnal · efficient  
**Modes:** dark (default dark)

## Principles
- Keyboard first: every action reachable from the command palette; the mouse is optional.
- Monospace is the voice — use it for labels, data and headlines alike.
- Information density over decoration; one amber accent, everything else greyscale.
- System feedback lives in the status bar, never in pop-ups.

### Do
- Show shortcuts next to actions
- Use lowercase labels
- Group by state, triage-style

### Don't
- No illustrations or gradients
- No rounded pills
- No modal-heavy flows except destructive confirms

## 1 · Tokens

Use **semantic tokens only** (`bg`, `surface`, `fg-muted`, `primary`…). Never hard-code colors, radii, shadows or font names in components.

### Color

| token | dark | use |
|---|---|---|
| `bg` | `#0d0b09` | page background |
| `surface` | `#13120f` | cards, panels, inputs |
| `surface-2` | `#1a1916` | sidebars, subtle fills |
| `surface-3` | `#22211e` | hover fills, tracks |
| `border` | `#24221f` | hairlines, dividers |
| `border-strong` | `#42403d` | input borders, emphasis |
| `fg` | `#f2f0ee` | primary text |
| `fg-muted` | `#b1b0ae` | secondary text |
| `fg-subtle` | `#878684` | hints, placeholders |
| `primary` | `#ffb000` | primary actions, focus, links |
| `primary-fg` | `#0e0d0c` | text on primary |
| `primary-hover` | `#ffc772` | primary hover |
| `primary-soft` | `#2a1900` | tinted backgrounds |
| `primary-soft-fg` | `#f7c883` | text on soft primary |
| `accent` | `#3ddc84` | highlights, secondary emphasis |
| `accent-fg` | `#0e0d0c` | text on accent |
| `success` | `#68c183` | positive |
| `warning` | `#e19a3d` | caution |
| `danger` | `#ff7e77` | destructive / errors |
| `ring` | `#ffb000` | focus ring |

Seeds: primary `#ffb000`, accent `#3ddc84`, neutral hue 80 / chroma 0.006, contrast 0.85.
All WCAG contrast checks pass.

### Typography

| role | family | weights |
|---|---|---|
| display | JetBrains Mono | 700 |
| body | IBM Plex Sans | 400, 500, 600 |
| mono | JetBrains Mono | 400, 500 |
| CJK | Noto Sans SC | fallback after Latin face |

Display: tracking -0.03em, leading 1.05, case none. Body leading 1.55. Scale: 14px × 1.2.

| step | px | line-height |
|---|---|---|
| xs | 9.72 | 1.55 |
| sm | 11.67 | 1.55 |
| base | 14 | 1.55 |
| lg | 16.8 | 1.55 |
| xl | 20.16 | 1.45 |
| 2xl | 24.19 | 1.35 |
| 3xl | 29.03 | 1.25 |
| 4xl | 34.84 | 1.15 |
| 5xl | 41.8 | 1.05 |
| 6xl | 50.16 | 1.05 |
| 7xl | 60.2 | 1.05 |
| 8xl | 72.24 | 1.05 |

### Shape, elevation, density, motion

- Radius: controls 3px, cards 4px; border width 1px.
- Elevation: **border** — sm `0 0 0 1px var(--color-border)`, md `0 0 0 1px var(--color-border-strong)`, lg `0 0 0 1px var(--color-border-strong), 0 0 0 4px var(--color-surface-2)`.
- Density: **compact** — spacing unit 0.2rem, control height 32px, section padding 64px.
- Motion: **subtle**, content enters with "fade", durations 120ms / 180ms / 280ms, easing `steps(6, end)`.
- Content width: standard (1180px), alignment left.

## 2 · Component anatomy

- **button: outline** — Outline: hairline borders everywhere; primary inverts on hover. Quiet, technical.
- **card: outlined** — Outlined: flat surface + border, hover darkens the border.
- **input: boxed** — —
- **surface: grid** — Grid: graph-paper lines — blueprint / technical.
- **icons:** Phosphor, weight "bold".

## 3 · Layout grammar

- **nav: minimal** (Minimal + overlay menu) — Only the brand and a menu toggle; navigation opens as a full-screen typographic overlay. Portfolio / gallery restraint.
- **hero: minimal** (Quiet minimal) — Small, calm headline with enormous whitespace and a text-link CTA. No visual, no badges. Confidence through restraint.
- **features: grid** (Card grid) — Section heading + 3-column grid of equal feature cards with icon tiles.
- **shell: command** (Command-centric) — Almost no chrome: a breadcrumb bar with a section switcher menu and the command/search trigger; a keyboard-hint footer. Navigation by keyboard and palette. Pair with ux.primaryAction=command.
- **collection: grouped-list** (Grouped list) — Rows grouped under status headings with counts — triage-oriented, like an inbox. One line per item, metadata right-aligned, chevron to open.

## 4 · Interaction model

- **detail: modal** (Centered modal) — Details open in a focused, centered dialog; everything else is dimmed. Good for quick look-ups that return to the list.
- **form: conversational** (Conversational) — One question at a time as a chat transcript; answers become bubbles you can revisit. Feels guided and human — good for onboarding and AI-native products.
- **feedback: statusbar** (Status bar) — A fixed, mono status line at the bottom edge (IDE / terminal style). The latest notice shows inline with a count; nothing pops up.
- **primary action: command** — Actions live in a ⌘K command palette; the header shows a search/command trigger instead of buttons. Keyboard-first.
- **destructive: modal** — Destructive actions ask for confirmation in a modal dialog before anything happens.
- **loading: spinner** — Loading shows a single centered spinner with a short label.
- **empty: instructional** — Empty states teach: title, one sentence, then numbered steps to get content here.

## Voice

Terse, lowercase, command-like; verbs first. UI labels use lower case. Main CTA: “$ kestrel init” / “$ kestrel init”.

## Implementation

- Tokens: `tokens.css` (plain CSS variables) or `theme.css` (Tailwind v4 `@theme`), `tokens.ts` for React Native. Produced by `npm run export -- night-terminal <project>` in design-lab.
- Reference implementations of every pattern above are exported to `reference/`. Adapt them to real data; keep the structure and behavior.
- Preview: design-lab `/s/night-terminal/landing`, `/app`, `/form`, `/components`, `/mobile`.
