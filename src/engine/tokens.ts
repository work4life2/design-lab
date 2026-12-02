import type { Mode, Style } from './schema'
import { neutralScale, scale, semanticColors } from './color'
import { fontRegistry } from '../generated/fonts.data'

/**
 * Compiles a Style into a flat map of CSS custom properties.
 * Names line up with Tailwind v4 theme namespaces (see src/theme.css), so utilities like
 * `bg-surface`, `text-fg-muted`, `rounded-card`, `shadow-md`, `font-display`, `p-4`, `text-3xl`
 * all follow the active style automatically.
 */

export const DEFAULT_CJK = { family: 'Noto Sans SC', weights: [400, 500, 700], fallback: 'sans-serif' }

export function cssFamily(family: string): string {
  return fontRegistry[family]?.cssFamily ?? family
}

function stack(font: { family: string; fallback: string }, cjk: { family: string }) {
  const fams = [cssFamily(font.family)]
  if (cjk.family !== font.family) fams.push(cssFamily(cjk.family))
  return [...fams.map((f) => `"${f}"`), font.fallback].join(', ')
}

const r = (n: number) => Math.round(n * 100) / 100

export function typeScale(style: Style) {
  const { baseSize: b, ratio, displayLeading, bodyLeading } = style.type
  const names = ['xs', 'sm', 'base', 'lg', 'xl', '2xl', '3xl', '4xl', '5xl', '6xl', '7xl', '8xl']
  const out: Record<string, { size: string; px: number; leading: number }> = {}
  // cap the top of the scale so steep ratios don't explode (e.g. 17px × 1.333^9 = 228px)
  const CAP: Record<string, number> = { '4xl': 76, '5xl': 96, '6xl': 120, '7xl': 144, '8xl': 184 }
  names.forEach((name, i) => {
    const px = Math.min(b * Math.pow(ratio, i - 2), CAP[name] ?? Infinity)
    // display sizes shrink fluidly on small screens
    const size = i >= 6 ? `clamp(${r(Math.max(px * 0.55, b * 1.6))}px, ${r((px / 1440) * 100)}vw, ${r(px)}px)` : `${r(px)}px`
    const t = Math.min(1, Math.max(0, (i - 3) / 5)) // 0 for body sizes → 1 for display
    out[name] = { size, px: r(px), leading: r(bodyLeading + (displayLeading - bodyLeading) * t) }
  })
  return out
}

const DENSITY = {
  compact: { spacing: 0.2, control: 32, section: 64, gap: 12 },
  comfortable: { spacing: 0.25, control: 40, section: 104, gap: 20 },
  airy: { spacing: 0.3, control: 48, section: 152, gap: 28 },
}

const MOTION = {
  none: [0, 0, 0],
  subtle: [120, 180, 280],
  expressive: [180, 340, 560],
}

const WIDTH = { narrow: 880, standard: 1180, wide: 1400, full: 100000 }

function shadows(style: Style, mode: Mode): Record<string, string> {
  const a = mode === 'dark' ? 2.4 : 1
  const k = (x: number) => r(Math.min(0.9, x * a))
  switch (style.elevation) {
    case 'none':
      return { sm: 'none', md: 'none', lg: 'none' }
    case 'soft':
      return {
        sm: `0 1px 2px rgb(0 0 0 / ${k(0.06)}), 0 1px 1px rgb(0 0 0 / ${k(0.04)})`,
        md: `0 6px 16px -4px rgb(0 0 0 / ${k(0.1)}), 0 2px 4px rgb(0 0 0 / ${k(0.04)})`,
        lg: `0 28px 56px -16px rgb(0 0 0 / ${k(0.22)}), 0 8px 16px -8px rgb(0 0 0 / ${k(0.08)})`,
      }
    case 'hard':
      return {
        sm: '2px 2px 0 0 var(--color-fg)',
        md: '4px 4px 0 0 var(--color-fg)',
        lg: '8px 8px 0 0 var(--color-fg)',
      }
    case 'glow':
      return {
        sm: '0 0 0 1px var(--color-border), 0 0 12px -4px color-mix(in oklab, var(--color-primary) 50%, transparent)',
        md: '0 0 0 1px var(--color-border), 0 0 28px -8px color-mix(in oklab, var(--color-primary) 60%, transparent)',
        lg: '0 0 0 1px var(--color-border-strong), 0 0 64px -12px color-mix(in oklab, var(--color-primary) 70%, transparent)',
      }
    case 'border':
      return {
        sm: '0 0 0 1px var(--color-border)',
        md: '0 0 0 1px var(--color-border-strong)',
        lg: '0 0 0 1px var(--color-border-strong), 0 0 0 4px var(--color-surface-2)',
      }
  }
}

export function compileTokens(style: Style, mode: Mode): Record<string, string> {
  const v: Record<string, string> = {}

  // ── color
  const sem = semanticColors(style, mode)
  for (const [k, val] of Object.entries(sem)) v[`--color-${k}`] = val
  const ps = scale(style.color.seeds.primary)
  const ns = neutralScale(style.color.seeds.neutral.hue, style.color.seeds.neutral.chroma)
  for (const [k, val] of Object.entries(ps)) v[`--color-primary-${k}`] = val
  for (const [k, val] of Object.entries(ns)) v[`--color-neutral-${k}`] = val
  v['--color-overlay'] = mode === 'dark' ? 'rgb(0 0 0 / 0.6)' : 'rgb(10 10 15 / 0.35)'

  // ── type
  const cjk = style.type.cjk ?? DEFAULT_CJK
  v['--font-display'] = stack(style.type.display, cjk)
  v['--font-body'] = stack(style.type.body, cjk)
  v['--font-mono'] = stack(style.type.mono, cjk)
  v['--font-sans'] = v['--font-body'] // Tailwind's default `font-sans` (used by preflight)
  for (const [name, t] of Object.entries(typeScale(style))) {
    v[`--text-${name}`] = t.size
    v[`--text-${name}--line-height`] = String(t.leading)
  }
  v['--display-weight'] = String(style.type.displayWeight)
  v['--display-tracking'] = `${style.type.displayTracking}em`
  v['--display-case'] = style.type.displayCase
  v['--display-leading'] = String(style.type.displayLeading)
  v['--body-leading'] = String(style.type.bodyLeading)
  v['--ui-case'] = { sentence: 'none', title: 'capitalize', upper: 'uppercase', lower: 'lowercase' }[style.voice.casing]
  v['--ui-tracking'] = style.voice.casing === 'upper' ? '0.06em' : '0'

  // ── shape
  v['--radius-control'] = `${style.shape.radiusControl}px`
  v['--radius-card'] = `${style.shape.radiusCard}px`
  v['--radius-pill'] = style.shape.radiusControl >= 999 ? '9999px' : `${Math.max(style.shape.radiusControl, 4)}px`
  v['--border-w'] = `${style.shape.borderWidth}px`

  // ── elevation
  for (const [k, val] of Object.entries(shadows(style, mode))) v[`--shadow-${k}`] = val

  // ── density / layout
  const d = DENSITY[style.density]
  v['--spacing'] = `${d.spacing}rem`
  v['--control-h'] = `${d.control}px`
  v['--section-y'] = `${d.section}px`
  v['--gap'] = `${d.gap}px`
  v['--content-w'] = `${WIDTH[style.layout.contentWidth]}px`

  // ── motion
  const [d1, d2, d3] = MOTION[style.motion.level]
  v['--dur-1'] = `${d1}ms`
  v['--dur-2'] = `${d2}ms`
  v['--dur-3'] = `${d3}ms`
  v['--ease'] = style.motion.easing

  return v
}

/** Data attributes that drive CSS-level variants (src/ui/variants/**) and behavior hooks. */
export function styleAttributes(style: Style, mode: Mode): Record<string, string> {
  return {
    'data-mode': mode,
    'data-button': style.components.button,
    'data-card': style.components.card,
    'data-input': style.components.input,
    'data-surface': style.components.surface,
    'data-elevation': style.elevation,
    'data-motion': style.motion.level,
    'data-enter': style.motion.enter,
    'data-density': style.density,
    'data-align': style.layout.align,
  }
}

export function tokensToCss(selector: string, vars: Record<string, string>) {
  return `${selector} {\n${Object.entries(vars)
    .map(([k, v]) => `  ${k}: ${v};`)
    .join('\n')}\n}\n`
}
