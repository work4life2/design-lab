<!-- AUTO-GENERATED from style.json by `npm run docs`. Edit style.json, not this file. -->
# Halo Spatial — Design Language

> Depth without noise: frosted layers floating over soft light, like UI in a room.

**Lineage:** Glassmorphism spatial (visionOS-like depth)  
**Mood:** luminous · futuristic · airy · premium  
**Modes:** dark + light (default dark)

## Principles
- Layers communicate hierarchy: the closer a surface, the more opaque and brighter it is.
- Light, not lines: separate with translucency and glow before borders.
- Motion explains space — things scale in from depth rather than slide.
- Keep the color field soft so content stays readable on every layer.

### Do
- Use glass only on surfaces above the aurora background
- Let product visuals float with large shadows
- Use spatial kanban for workflow

### Don't
- No flat grey cards
- No heavy black text on glass — use fg tokens
- Do not stack more than two glass layers

## 1 · Tokens

Use **semantic tokens only** (`bg`, `surface`, `fg-muted`, `primary`…). Never hard-code colors, radii, shadows or font names in components.

### Color

| token | dark | light | use |
|---|---|---|---|
| `bg` | `#091018` | `#f3f9ff` | page background |
| `surface` | `#0f171f` | `#fbfdff` | cards, panels, inputs |
| `surface-2` | `#161e26` | `#e5f0fc` | sidebars, subtle fills |
| `surface-3` | `#1e262f` | `#d9e4f0` | hover fills, tracks |
| `border` | `#1f2730` | `#ced9e4` | hairlines, dividers |
| `border-strong` | `#3d464f` | `#a2acb7` | input borders, emphasis |
| `fg` | `#e7edf3` | `#0e141a` | primary text |
| `fg-muted` | `#aab0b7` | `#4c535b` | secondary text |
| `fg-subtle` | `#81878d` | `#747b83` | hints, placeholders |
| `primary` | `#5eead4` | `#00a18f` | primary actions, focus, links |
| `primary-fg` | `#090e12` | `#090e12` | text on primary |
| `primary-hover` | `#71fbe4` | `#29b19e` | primary hover |
| `primary-soft` | `#012823` | `#d4f7f0` | tinted backgrounds |
| `primary-soft-fg` | `#99e2d4` | `#00544a` | text on soft primary |
| `accent` | `#fb7185` | `#fb7185` | highlights, secondary emphasis |
| `accent-fg` | `#090e12` | `#090e12` | text on accent |
| `success` | `#68c183` | `#007e3f` | positive |
| `warning` | `#e19a3d` | `#915b00` | caution |
| `danger` | `#ff7e77` | `#be222a` | destructive / errors |
| `ring` | `#5eead4` | `#00a18f` | focus ring |

Seeds: primary `#5eead4`, accent `#fb7185`, neutral hue 250 / chroma 0.02, contrast 0.7.
All WCAG contrast checks pass.

### Typography

| role | family | weights |
|---|---|---|
| display | Sora | 600 |
| body | Inter | 400, 500, 600 |
| mono | Geist Mono | 400, 500 |
| CJK | Noto Sans SC | fallback after Latin face |

Display: tracking -0.035em, leading 1.02, case none. Body leading 1.6. Scale: 16px × 1.25.

| step | px | line-height |
|---|---|---|
| xs | 10.24 | 1.6 |
| sm | 12.8 | 1.6 |
| base | 16 | 1.6 |
| lg | 20 | 1.6 |
| xl | 25 | 1.48 |
| 2xl | 31.25 | 1.37 |
| 3xl | 39.06 | 1.25 |
| 4xl | 48.83 | 1.14 |
| 5xl | 61.04 | 1.02 |
| 6xl | 76.29 | 1.02 |
| 7xl | 95.37 | 1.02 |
| 8xl | 119.21 | 1.02 |

### Shape, elevation, density, motion

- Radius: controls 12px, cards 24px; border width 1px.
- Elevation: **glow** — sm `0 0 0 1px var(--color-border), 0 0 12px -4px color-mix(in oklab, var(--color-primary) 50%, transparent)`, md `0 0 0 1px var(--color-border), 0 0 28px -8px color-mix(in oklab, var(--color-primary) 60%, transparent)`, lg `0 0 0 1px var(--color-border-strong), 0 0 64px -12px color-mix(in oklab, var(--color-primary) 70%, transparent)`.
- Density: **comfortable** — spacing unit 0.25rem, control height 40px, section padding 104px.
- Motion: **expressive**, content enters with "scale", durations 180ms / 340ms / 560ms, easing `cubic-bezier(0.16, 1, 0.3, 1)`.
- Content width: wide (1400px), alignment left.

## 2 · Component anatomy

- **button: solid** — Solid: filled primary, tinted secondary. The conventional, safe choice.
- **card: glass** — Glass: translucent surface + blur + inner highlight. Needs a non-flat page surface to shine.
- **input: boxed** — —
- **surface: aurora** — Aurora: soft color fields from primary + accent behind everything. Pairs with glass cards.
- **icons:** Phosphor, weight "light".

## 3 · Layout grammar

- **nav: bar** (Classic bar) — Sticky full-width bar: brand left, links center-left, sign in + CTA right. Collapses to a menu sheet on mobile.
- **hero: split** (Split) — Copy on the left, live product visual on the right. The safe SaaS default; stacks on mobile.
- **features: alternating** (Alternating rows) — Three big feature rows that zig-zag text/visual, each with its own product crop. Story-led, scroll-paced.
- **shell: rail** (Icon rail) — A slim 76px rail of icons with tiny labels; maximizes canvas for content. Becomes a bottom tab bar on mobile.
- **collection: kanban** (Kanban board) — Columns by status with compact cards; spatial, workflow-oriented. Columns scroll horizontally on small screens.

## 4 · Interaction model

- **detail: drawer** (Side drawer) — Details slide in from the right over the list; list context stays visible behind a scrim. Full-screen on mobile.
- **form: single** (Single page, sectioned) — All fields on one page, grouped into sections with a description column. Sticky action bar. Best for experts.
- **feedback: toast** (Toast stack) — Floating cards bottom-right (top on mobile), auto-dismiss, optional action button.
- **primary action: header** — The primary action ("New project") is a primary button in the page header.
- **destructive: undo** — Destructive actions happen immediately and show a notice with an Undo action (optimistic). Never block with a modal.
- **loading: skeleton** — Loading shows skeleton placeholders shaped like the content.
- **empty: illustrative** — Empty states use a small token-colored illustration, a title, one sentence, and an optional action.

## Voice

Calm, confident, future-facing; short sentences. UI labels use sentence case.

## Implementation

- Tokens: `tokens.css` (plain CSS variables) or `theme.css` (Tailwind v4 `@theme`), `tokens.ts` for React Native. Produced by `npm run export -- halo-spatial <project>` in design-lab.
- Reference implementations of every pattern above are exported to `reference/`. Adapt them to real data; keep the structure and behavior.
- Preview: design-lab `/s/halo-spatial/landing`, `/app`, `/form`, `/components`, `/mobile`.
