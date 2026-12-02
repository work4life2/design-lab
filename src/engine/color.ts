import { converter, formatHex, clampChroma, wcagContrast, parse } from 'culori'
import type { Mode, Style } from './schema'

/**
 * Color engine. The AI only picks *seeds* (a primary, optional accent, a neutral tint)
 * plus a contrast knob; full scales and semantic tokens are computed in OKLCH here.
 * That keeps palettes perceptually even and guarantees AA contrast is at least attempted
 * mechanically instead of trusting hand-written hex values.
 */

const toOklch = converter('oklch')
type Oklch = { mode: 'oklch'; l: number; c: number; h: number }

export function oklch(input: string): Oklch {
  const p = parse(input)
  if (!p) throw new Error(`Unparseable color: ${input}`)
  const o = toOklch(p) as Oklch
  return { mode: 'oklch', l: o.l, c: o.c ?? 0, h: o.h ?? 0 }
}

export function hex(l: number, c: number, h: number): string {
  return formatHex(clampChroma({ mode: 'oklch', l: clamp(l, 0, 1), c: Math.max(0, c), h }, 'oklch'))!
}

const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v))
const lerp = (a: number, b: number, t: number) => a + (b - a) * t

export const contrast = (a: string, b: string) => wcagContrast(a, b)

const STEPS = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950] as const
const STEP_L = [0.975, 0.935, 0.87, 0.78, 0.68, 0.585, 0.5, 0.42, 0.345, 0.27, 0.2]
const STEP_C = [0.12, 0.28, 0.52, 0.78, 0.94, 1, 0.98, 0.9, 0.78, 0.64, 0.5]

export function scale(seed: string): Record<string, string> {
  const s = oklch(seed)
  const out: Record<string, string> = {}
  STEPS.forEach((step, i) => (out[step] = hex(STEP_L[i], s.c * STEP_C[i], s.h)))
  return out
}

export function neutralScale(hue: number, chroma: number): Record<string, string> {
  const out: Record<string, string> = {}
  STEPS.forEach((step, i) => (out[step] = hex(STEP_L[i], chroma * (0.6 + 0.4 * STEP_C[i]), hue)))
  return out
}

/** Pick whichever of the two candidates contrasts more with bg. */
function bestOn(bg: string, light: string, dark: string) {
  return contrast(bg, light) >= contrast(bg, dark) ? light : dark
}

/** Nudge a color's lightness until `on` text reaches `min` contrast (or give up after 20 steps). */
function ensureContrast(color: Oklch, on: string, min: number, dir: 1 | -1): string {
  let l = color.l
  let out = hex(l, color.c, color.h)
  for (let i = 0; i < 20 && contrast(out, on) < min; i++) {
    l += 0.02 * dir
    out = hex(l, color.c, color.h)
  }
  return out
}

export type SemanticColors = Record<string, string>

export function semanticColors(style: Style, mode: Mode): SemanticColors {
  const { seeds, contrast: k, overrides } = style.color
  const n = seeds.neutral
  const p = oklch(seeds.primary)
  const a = seeds.accent ? oklch(seeds.accent) : { ...p, h: (p.h + 150) % 360 }
  const N = (l: number, cMul = 1) => hex(l, n.chroma * cMul, n.hue)

  const c: SemanticColors = {}
  if (mode === 'light') {
    const bgL = lerp(0.955, 0.99, k)
    c.bg = N(bgL)
    c.surface = N(Math.min(1, lerp(0.975, 1, k)), 0.5)
    c['surface-2'] = N(bgL - 0.03)
    c['surface-3'] = N(bgL - 0.065)
    c.border = N(bgL - 0.1)
    c['border-strong'] = N(bgL - 0.24)
    c.fg = N(lerp(0.3, 0.14, k), 0.8)
    c['fg-muted'] = N(lerp(0.48, 0.42, k), 0.8)
    c['fg-subtle'] = N(0.58, 0.7)
  } else {
    const bgL = lerp(0.25, 0.135, k)
    c.bg = N(bgL)
    c.surface = N(bgL + 0.03)
    c['surface-2'] = N(bgL + 0.06)
    c['surface-3'] = N(bgL + 0.095)
    c.border = N(bgL + 0.1)
    c['border-strong'] = N(bgL + 0.22)
    c.fg = N(lerp(0.88, 0.97, k), 0.5)
    c['fg-muted'] = N(lerp(0.74, 0.76, k), 0.6)
    c['fg-subtle'] = N(0.62, 0.6)
  }

  const white = N(0.995, 0.3)
  const ink = N(0.16, 0.6)

  // primary: keep the seed if it works, otherwise nudge just enough
  let primary = hex(p.l, p.c, p.h)
  if (mode === 'dark' && contrast(primary, c.bg) < 3) primary = ensureContrast(p, c.bg, 3, 1)
  if (mode === 'light' && contrast(primary, c.bg) < 3) primary = ensureContrast(p, c.bg, 3, -1)
  let primaryFg = bestOn(primary, white, ink)
  if (contrast(primary, primaryFg) < 4.5) {
    primary = ensureContrast(oklch(primary), primaryFg, 4.5, primaryFg === white ? -1 : 1)
  }
  const po = oklch(primary)
  c.primary = primary
  c['primary-fg'] = primaryFg
  c['primary-hover'] = hex(po.l + (primaryFg === white ? -0.05 : 0.05), po.c, po.h)
  c['primary-soft'] = mode === 'light' ? hex(0.95, Math.min(p.c * 0.3, 0.05), p.h) : hex(oklch(c.bg).l + 0.08, p.c * 0.35, p.h)
  c['primary-soft-fg'] = mode === 'light' ? hex(0.4, p.c * 0.9, p.h) : hex(0.86, p.c * 0.6, p.h)

  let accent = hex(a.l, a.c, a.h)
  if (contrast(accent, c.bg) < 1.8) accent = ensureContrast(a, c.bg, 1.8, mode === 'light' ? -1 : 1)
  c.accent = accent
  c['accent-fg'] = bestOn(accent, white, ink)

  const status = (h: number, chroma: number) =>
    mode === 'light'
      ? { s: hex(0.52, chroma, h), soft: hex(0.95, chroma * 0.25, h) }
      : { s: hex(0.74, chroma * 0.9, h), soft: hex(oklch(c.bg).l + 0.07, chroma * 0.35, h) }
  for (const [name, h, ch] of [
    ['success', 152, 0.14],
    ['warning', 70, 0.15],
    ['danger', 25, 0.19],
  ] as const) {
    const s = status(h, ch)
    c[name] = s.s
    c[`${name}-soft`] = s.soft
  }
  c.ring = mode === 'light' ? hex(po.l, Math.max(po.c, 0.1), po.h) : hex(Math.max(po.l, 0.72), Math.max(po.c, 0.1), po.h)

  Object.assign(c, overrides?.[mode] ?? {})
  return c
}

/** Contrast pairs that must hold. Used by the validator and shown in the style overview. */
export const CONTRAST_RULES: { fg: string; bg: string; min: number; label: string }[] = [
  { fg: 'fg', bg: 'bg', min: 7, label: 'body text on page' },
  { fg: 'fg', bg: 'surface', min: 7, label: 'body text on card' },
  { fg: 'fg-muted', bg: 'surface', min: 4.5, label: 'secondary text on card' },
  { fg: 'fg-muted', bg: 'bg', min: 4.5, label: 'secondary text on page' },
  { fg: 'fg-subtle', bg: 'surface', min: 3, label: 'hint text on card' },
  { fg: 'primary-fg', bg: 'primary', min: 4.5, label: 'label on primary button' },
  { fg: 'primary-soft-fg', bg: 'primary-soft', min: 4.5, label: 'label on soft primary' },
  { fg: 'accent-fg', bg: 'accent', min: 4.5, label: 'label on accent' },
  { fg: 'primary', bg: 'bg', min: 3, label: 'primary as UI color on page' },
  { fg: 'danger', bg: 'surface', min: 3, label: 'danger on card' },
  { fg: 'border-strong', bg: 'surface', min: 1.6, label: 'strong border visible' },
]

export function contrastReport(colors: SemanticColors) {
  return CONTRAST_RULES.map((r) => {
    const ratio = contrast(colors[r.fg], colors[r.bg])
    return { ...r, ratio: Math.round(ratio * 100) / 100, pass: ratio >= r.min }
  })
}
