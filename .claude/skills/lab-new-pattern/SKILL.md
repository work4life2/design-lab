---
name: lab-new-pattern
description: Add a new structural or interaction pattern (hero, shell, collection, detail container, form flow, feedback…) or a new component-anatomy variant (button/card/input/surface CSS) to the design lab catalog. Use when a style needs a layout/UX that doesn't exist yet, or the user asks for a new kind of navigation, list, form, etc.
---

# Add a pattern to the catalog

## Where it goes
- Global (reusable by any style): `src/patterns/<slot>/<kebab-id>.tsx`
- Style-local (experimental / signature): `styles/<style-id>/patterns/<slot>/<kebab-id>.tsx` — resolves before global; promote later by moving the file.
- Anatomy variant: `src/ui/variants/<button|card|input|surface>/<id>.css`, every selector prefixed with `[data-<group>='<id>']`; first comment = description.

Slots and their prop contracts: `src/patterns/types.ts`. Study 2 existing files in the same slot first.

## Contract
```tsx
import type { PatternMeta, CollectionProps } from '../types'
export const meta: PatternMeta = { label: 'Short name', description: 'One sentence: structure + when to use it.' /* detail: mode, feedback: placement */ }
export default function X(props: CollectionProps) { ... }
```
- Content from `useCopy()`; style decisions from `useStyle()` (e.g. `style.ux.*`). No hard-coded strings.
- Build from primitives in `src/ui` and helpers in `src/specimen/ux.tsx` (`DeleteButton`, `EmptyState`, `LoadingState`, `Field`, `useNotify`, `ProjectDetail`, `ProductVisual`).
- Semantic tokens only (`bg-surface`, `text-fg-muted`, `rounded-card`, `shadow-md`, `display`/`heading` classes, `container-x`, `section-y`). Literal Tailwind class names only.
- Responsive 360 → 1600px. Mark entering elements with `className="enter"` + `style={{ '--i': n }}` so motion settings apply.
- `detail` patterns declare `mode: 'overlay' | 'inline' | 'replace'`; `feedback` patterns declare `placement: 'overlay' | 'inline'`.

## Verify
1. `npx tsc --noEmit`
2. Point a style at it: fork a scratch style (`npm run new -- scratch-<id> --from <closest>`), set the slot, `npm run validate scratch-<id> && npm run shoot -- scratch-<id>`, Read the PNGs (desktop + mobile).
3. Check it under at least two very different styles (e.g. a dark compact one and a light airy one) — patterns must survive any token set.
4. Delete the scratch style when done (or keep it if the user wants it). `/catalog` lists the new pattern automatically; `npm run genes` will start sampling it.

## New slot (bigger change)
Adding a new swappable region (e.g. `pricing`): add it to `PATTERN_SLOTS` + `layout` in `src/engine/schema.ts` and `slotValue`, render `<Slot name="pricing" />` in `src/specimen/pages.tsx`, add a default pattern, set the field in every existing style, then `npm run check`.
