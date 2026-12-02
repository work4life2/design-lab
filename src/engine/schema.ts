import { z } from 'zod'

/**
 * A Style is the single source of truth for one design language.
 * It lives in styles/<id>/style.json. DESIGN.md is generated from it.
 *
 * Four layers, from skin to structure:
 *   1. tokens      → color / type / shape / elevation / density / motion
 *   2. components  → the "anatomy" of primitives (button/card/input/surface variants, icon weight)
 *   3. layout      → structural patterns (app shell, hero, features, collection…)
 *   4. ux          → interaction patterns (detail container, form flow, feedback, confirm…)
 *
 * Layers 2–4 reference ids from an open catalog (src/patterns/**, src/ui/variants/**,
 * or the style's own styles/<id>/patterns/**). Adding a new pattern file = a new legal value.
 * That's why those fields are plain strings here; `npm run validate` checks them against the catalog.
 */

const colorString = z.string().min(3) // hex, oklch(...), rgb(...) — anything culori parses

export const FontSchema = z.object({
  family: z.string(), // Google/Fontsource family name, e.g. "Inter Tight", "Fraunces", "Noto Sans SC"
  weights: z.array(z.number()).default([400, 500, 700]),
  fallback: z.string().default('system-ui, sans-serif'),
})

export const StyleSchema = z.object({
  meta: z.object({
    id: z.string().regex(/^[a-z0-9-]+$/),
    name: z.string(),
    tagline: z.string(), // one sentence that sells the idea
    anchor: z.string().optional(), // the art-direction lineage, e.g. "Swiss International Style"
    mood: z.array(z.string()).min(2).max(6), // 气质词
    tags: z.array(z.string()).default([]),
    status: z.enum(['draft', 'shortlist', 'adopted', 'archived']).default('draft'),
    rating: z.number().min(0).max(5).optional(),
    parents: z.array(z.string()).optional(), // ids this style was mixed/refined from
    createdAt: z.string().optional(),
  }),

  /** Prose rules that tokens can't express. Rendered into DESIGN.md for coding agents. */
  principles: z.array(z.string()).min(2),
  do: z.array(z.string()).default([]),
  dont: z.array(z.string()).default([]),

  color: z.object({
    modes: z.array(z.enum(['light', 'dark'])).min(1),
    defaultMode: z.enum(['light', 'dark']),
    seeds: z.object({
      primary: colorString,
      accent: colorString.optional(),
      neutral: z.object({
        hue: z.number().min(0).max(360), // tint of greys
        chroma: z.number().min(0).max(0.05), // 0 = pure grey, 0.02 = clearly tinted
      }),
    }),
    /** 0 = soft, 1 = maximum contrast between text and background */
    contrast: z.number().min(0).max(1).default(0.6),
    /** Optional per-mode overrides of any semantic token, e.g. { "bg": "#f4efe6" } */
    overrides: z
      .object({
        light: z.record(z.string(), colorString).optional(),
        dark: z.record(z.string(), colorString).optional(),
      })
      .default({}),
  }),

  type: z.object({
    display: FontSchema,
    body: FontSchema,
    mono: FontSchema,
    /** Used for zh content. Defaults to Noto Sans SC if omitted. */
    cjk: FontSchema.optional(),
    baseSize: z.number().min(12).max(20).default(16),
    ratio: z.number().min(1.067).max(1.618).default(1.25), // modular scale
    displayWeight: z.number().default(700),
    displayTracking: z.number().min(-0.08).max(0.3).default(-0.02), // em
    displayCase: z.enum(['none', 'uppercase']).default('none'),
    displayLeading: z.number().min(0.8).max(1.5).default(1.05),
    bodyLeading: z.number().min(1.2).max(2).default(1.55),
  }),

  shape: z.object({
    radiusControl: z.number().min(0).max(999), // px; buttons, inputs
    radiusCard: z.number().min(0).max(64),
    borderWidth: z.number().min(0).max(4).default(1),
  }),

  /** none | soft | hard (offset, no blur) | glow | border (no shadow, stronger borders) */
  elevation: z.enum(['none', 'soft', 'hard', 'glow', 'border']),

  /** airy | comfortable | compact — drives the whole spacing scale + control height */
  density: z.enum(['airy', 'comfortable', 'compact']),

  motion: z.object({
    level: z.enum(['none', 'subtle', 'expressive']),
    /** how content enters: fade | rise | scale | stagger */
    enter: z.enum(['fade', 'rise', 'scale', 'stagger']).default('rise'),
    easing: z.string().default('cubic-bezier(0.2, 0.8, 0.2, 1)'),
  }),

  /** Layer 2 — component anatomy. Values = file names in src/ui/variants/<group>/ */
  components: z.object({
    button: z.string(),
    card: z.string(),
    input: z.string(),
    surface: z.string(), // page background treatment: flat | paper | grid | glass | tinted ...
    icons: z.enum(['thin', 'light', 'regular', 'bold', 'fill', 'duotone']).default('regular'),
  }),

  /** Layer 3 — layout grammar. Values = file names in src/patterns/<slot>/ (or styles/<id>/patterns/<slot>/) */
  layout: z.object({
    nav: z.string(), // marketing site navigation
    hero: z.string(),
    features: z.string(),
    shell: z.string(), // app chrome / navigation model
    collection: z.string(), // how a list of things is presented
    contentWidth: z.enum(['narrow', 'standard', 'wide', 'full']).default('standard'),
    align: z.enum(['left', 'center']).default('left'),
  }),

  /** Layer 4 — interaction model */
  ux: z.object({
    detail: z.string(), // drawer | modal | split | page ... (src/patterns/detail/)
    form: z.string(), // single | wizard | conversational ... (src/patterns/form/)
    feedback: z.string(), // toast | inline | statusbar ... (src/patterns/feedback/)
    primaryAction: z.enum(['header', 'fab', 'command']),
    confirm: z.enum(['modal', 'undo', 'inline']),
    loading: z.enum(['skeleton', 'spinner', 'progressive']),
    empty: z.enum(['illustrative', 'instructional', 'minimal']),
  }),

  voice: z.object({
    tone: z.string(), // e.g. "terse, technical, no exclamation marks"
    casing: z.enum(['sentence', 'title', 'upper', 'lower']).default('sentence'),
    cta: z.object({ en: z.string(), zh: z.string() }).optional(), // main call-to-action label
  }),
})

export type Style = z.infer<typeof StyleSchema>
export type StyleInput = z.input<typeof StyleSchema>
export type Mode = 'light' | 'dark'

export const PATTERN_SLOTS = ['nav', 'hero', 'features', 'shell', 'collection', 'detail', 'form', 'feedback'] as const
export type PatternSlot = (typeof PATTERN_SLOTS)[number]
export const VARIANT_GROUPS = ['button', 'card', 'input', 'surface'] as const
export type VariantGroup = (typeof VARIANT_GROUPS)[number]

/** Where each slot's value lives inside a Style. */
export function slotValue(style: Style, slot: PatternSlot): string {
  switch (slot) {
    case 'detail':
    case 'form':
    case 'feedback':
      return style.ux[slot]
    default:
      return style.layout[slot]
  }
}
