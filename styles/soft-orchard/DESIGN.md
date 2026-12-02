<!-- AUTO-GENERATED from style.json by `npm run docs`. Edit style.json, not this file. -->
# Soft Orchard — Design Language

> A warm, tactile companion app — rounded, generous, and a little bit joyful.

**Lineage:** Botanical apothecary × consumer mobile app  
**Mood:** warm · friendly · calm · tactile  
**Modes:** light (default light)

## Principles
- Every screen should feel like it was designed for a thumb first.
- Softness carries meaning: round shapes for things you touch, serif headlines for things you read.
- Celebrate progress — completion states get color and motion, errors stay gentle.
- One primary action per screen, always reachable.

### Do
- Use the serif only for headlines and big numbers
- Give cards room to breathe; airy spacing
- Prefer undo over confirmation dialogs

### Don't
- No sharp corners on interactive elements
- No dense tables
- Never use pure black text

## 1 · Tokens

Use **semantic tokens only** (`bg`, `surface`, `fg-muted`, `primary`…). Never hard-code colors, radii, shadows or font names in components.

### Color

| token | light | use |
|---|---|---|
| `bg` | `#fdf5ed` | page background |
| `surface` | `#fffbf6` | cards, panels, inputs |
| `surface-2` | `#f3ebe3` | sidebars, subtle fills |
| `surface-3` | `#e7e0d7` | hover fills, tracks |
| `border` | `#dcd4cc` | hairlines, dividers |
| `border-strong` | `#afa8a0` | input borders, emphasis |
| `fg` | `#1c1813` | primary text |
| `fg-muted` | `#59534e` | secondary text |
| `fg-subtle` | `#7e7974` | hints, placeholders |
| `primary` | `#2f6b4f` | primary actions, focus, links |
| `primary-fg` | `#fffdfb` | text on primary |
| `primary-hover` | `#1f5d41` | primary hover |
| `primary-soft` | `#e2f4e9` | tinted backgrounds |
| `primary-soft-fg` | `#1e533b` | text on soft primary |
| `accent` | `#f2a541` | highlights, secondary emphasis |
| `accent-fg` | `#100d09` | text on accent |
| `success` | `#007e3f` | positive |
| `warning` | `#915b00` | caution |
| `danger` | `#be222a` | destructive / errors |
| `ring` | `#136e4b` | focus ring |

Seeds: primary `#2f6b4f`, accent `#f2a541`, neutral hue 70 / chroma 0.014, contrast 0.55.
All WCAG contrast checks pass.

### Typography

| role | family | weights |
|---|---|---|
| display | Fraunces | 600 |
| body | DM Sans | 400, 500, 600, 700 |
| mono | DM Mono | 400, 500 |
| CJK | Noto Sans SC | fallback after Latin face |

Display: tracking -0.025em, leading 1.05, case none. Body leading 1.6. Scale: 16px × 1.25.

| step | px | line-height |
|---|---|---|
| xs | 10.24 | 1.6 |
| sm | 12.8 | 1.6 |
| base | 16 | 1.6 |
| lg | 20 | 1.6 |
| xl | 25 | 1.49 |
| 2xl | 31.25 | 1.38 |
| 3xl | 39.06 | 1.27 |
| 4xl | 48.83 | 1.16 |
| 5xl | 61.04 | 1.05 |
| 6xl | 76.29 | 1.05 |
| 7xl | 95.37 | 1.05 |
| 8xl | 119.21 | 1.05 |

### Shape, elevation, density, motion

- Radius: controls 999px, cards 24px; border width 1px.
- Elevation: **soft** — sm `0 1px 2px rgb(0 0 0 / 0.06), 0 1px 1px rgb(0 0 0 / 0.04)`, md `0 6px 16px -4px rgb(0 0 0 / 0.1), 0 2px 4px rgb(0 0 0 / 0.04)`, lg `0 28px 56px -16px rgb(0 0 0 / 0.22), 0 8px 16px -8px rgb(0 0 0 / 0.08)`.
- Density: **airy** — spacing unit 0.3rem, control height 48px, section padding 152px.
- Motion: **expressive**, content enters with "stagger", durations 180ms / 340ms / 560ms, easing `cubic-bezier(0.34, 1.4, 0.64, 1)`.
- Content width: standard (1180px), alignment center.

## 2 · Component anatomy

- **button: pill** — Pill: fully rounded, soft fills, gentle lift. Friendly consumer feel (ignores radiusControl).
- **card: elevated** — Elevated: surface lifted by the elevation tokens (soft/hard/glow all work).
- **input: filled** — —
- **surface: paper** — Paper: subtle grain over the page background.
- **icons:** Phosphor, weight "duotone".

## 3 · Layout grammar

- **nav: floating** (Floating capsule) — A detached, centered capsule that floats over the hero with blur; links inside, CTA at the end. Consumer / product-launch feel.
- **hero: centered** (Centered + product below) — Symmetric: eyebrow, big centered headline, two CTAs, then a wide product visual rising from below the fold.
- **features: bento** (Bento) — Mixed-size tiles in a tight grid: one hero tile with a live mini-visual, tall and wide tiles, small stat tiles. Dense, playful, product-y.
- **shell: tabbar** (Mobile-first tab bar) — Native-app model on every screen size: large collapsing title, content in a centered column, floating bottom tab bar. For consumer apps and PWAs.
- **collection: cards** (Card grid) — Responsive grid of project cards: status, description, progress, members. Browse-first, visual.

## 4 · Interaction model

- **detail: page** (Full page) — Opening an item replaces the list with a dedicated page and a back control — classic drill-down navigation, best on mobile and for rich detail.
- **form: wizard** (Stepped wizard) — One group per step with a numbered stepper, per-step validation, and a final review step. Guides newcomers; lowers perceived effort.
- **feedback: toast** (Toast stack) — Floating cards bottom-right (top on mobile), auto-dismiss, optional action button.
- **primary action: fab** — The primary action is a floating action button, bottom-right (above the tab bar on mobile). Headers carry no primary button.
- **destructive: undo** — Destructive actions happen immediately and show a notice with an Undo action (optimistic). Never block with a modal.
- **loading: skeleton** — Loading shows skeleton placeholders shaped like the content.
- **empty: illustrative** — Empty states use a small token-colored illustration, a title, one sentence, and an optional action.

## Voice

Warm, encouraging, plain words; a light touch of delight, never cutesy. UI labels use sentence case. Main CTA: “Plant your first plan” / “种下第一份计划”.

## Implementation

- Tokens: `tokens.css` (plain CSS variables) or `theme.css` (Tailwind v4 `@theme`), `tokens.ts` for React Native. Produced by `npm run export -- soft-orchard <project>` in design-lab.
- Reference implementations of every pattern above are exported to `reference/`. Adapt them to real data; keep the structure and behavior.
- Preview: design-lab `/s/soft-orchard/landing`, `/app`, `/form`, `/components`, `/mobile`.
