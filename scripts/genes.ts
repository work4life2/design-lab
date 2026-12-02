/**
 * npm run genes -- [n=4] [--seed 42] [--fix key=value,key=value] [--no-avoid]
 *
 * Samples N maximally different "style genes" — the brief the AI expands into style.json files.
 * LLMs left alone converge on the same look; real randomness + farthest-point sampling forces
 * spread across lineage, color, type, shape AND structure (shell, collection, detail, form…).
 * Existing styles count as already-taken points, so each round explores new territory.
 *
 * --fix pins dimensions, e.g.  --fix mode=dark,shell=command   or   --fix anchor="Swiss International"
 */
import { PATTERN_SLOTS, VARIANT_GROUPS, arg, flag, listStyleIds, loadStyle, patternIds, positionals, slotValue, variantIds } from './lib'

const ANCHORS = [
  'Swiss International Typographic Style', 'Bauhaus primary geometry', 'Japanese editorial minimalism (ma, generous whitespace)', 'Scandinavian calm utility',
  'Brutalist web (raw HTML energy)', 'Neo-brutalism (ink borders, offset shadows, flat color)', 'Risograph zine (spot colors, misregistration)', 'Newspaper broadsheet',
  'Luxury fashion editorial', 'Art Deco geometry', 'Mid-century modern', 'Memphis playful', 'Y2K chrome & bubble', 'Vaporwave dusk',
  'Terminal / CLI tool', 'Blueprint technical drawing', 'Aviation & instrument panels', 'Swiss railway signage & wayfinding', 'Clinical / medical precision',
  'Fintech trust (calm, dense numbers)', 'Solarpunk optimism (organic, warm greens)', 'Botanical apothecary', 'Kids-app playful (chunky, rounded)',
  'Museum / gallery label', 'Architecture portfolio (grid, concrete)', 'Retro Macintosh System 7', 'Dark cinematic product launch', 'Glassmorphism spatial (visionOS-like depth)',
  'Material tactile (layered surfaces)', 'Hand-drawn notebook', 'Industrial safety (signal orange, stencil)', 'Sports broadcast (bold condensed, high energy)',
  'Music-app nocturnal (album-art color)', 'Developer docs (calm, readable, mono accents)', 'Wabi-sabi ceramics (earthy, imperfect)', 'Space agency mission control',
  'Chinese ink & seal (水墨, 朱红印章)', 'Korean webtoon pop', 'Nordic noir (desaturated, moody)', 'Desert modernism (terracotta, sand)',
]

const TYPE = [
  'neo-grotesk display + grotesk body', 'high-contrast serif display + grotesk body', 'serif display + serif body (bookish)', 'mono display + grotesk body',
  'all-mono', 'geometric sans throughout', 'humanist sans throughout', 'condensed display + neutral body', 'rounded sans throughout', 'slab serif display + sans body',
  'wide/extended display + neutral body', 'didone display + humanist body',
]

const DIMS: Record<string, string[]> = {
  anchor: ANCHORS,
  mode: ['light', 'light', 'light', 'dark', 'dark', 'light+dark'],
  hueFamily: ['red', 'vermilion', 'orange', 'amber', 'yellow', 'lime', 'green', 'teal', 'cyan', 'azure', 'blue', 'indigo', 'violet', 'magenta', 'pink', 'near-monochrome'],
  chroma: ['muted', 'medium', 'vivid'],
  neutral: ['warm', 'cool', 'pure grey', 'tinted by primary'],
  contrast: ['soft', 'balanced', 'stark'],
  type: TYPE,
  radius: ['0 (sharp)', '2–4 (crisp)', '6–10 (standard)', '12–20 (soft)', 'pill controls'],
  elevation: ['none', 'soft', 'hard', 'glow', 'border'],
  density: ['airy', 'comfortable', 'compact'],
  motion: ['none', 'subtle', 'expressive'],
  contentWidth: ['narrow', 'standard', 'wide', 'full'],
  align: ['left', 'center'],
  primaryAction: ['header', 'fab', 'command'],
  confirm: ['modal', 'undo', 'inline'],
  loading: ['skeleton', 'spinner', 'progressive'],
  empty: ['illustrative', 'instructional', 'minimal'],
}
for (const s of PATTERN_SLOTS) DIMS[s] = patternIds(s)
for (const g of VARIANT_GROUPS) DIMS[g] = variantIds(g)

// ── seeded RNG
let seed = Number(arg('seed') ?? Date.now() % 2 ** 31)
const rand = () => ((seed = (seed * 1103515245 + 12345) % 2 ** 31) / 2 ** 31)
const pick = <T,>(xs: T[]) => xs[Math.floor(rand() * xs.length)]

const fixed: Record<string, string> = {}
for (const kv of (arg('fix') ?? '').split(',').filter(Boolean)) {
  const [k, ...v] = kv.split('=')
  fixed[k.trim()] = v.join('=').trim().replace(/^"|"$/g, '')
}

type Genes = Record<string, string>
const sample = (): Genes => Object.fromEntries(Object.entries(DIMS).map(([k, xs]) => [k, fixed[k] ?? pick(xs)]))

// existing styles become "taken" points so new genes move away from them
const taken: Genes[] = []
if (!flag('no-avoid')) {
  for (const id of listStyleIds()) {
    const { style: s } = loadStyle(id)
    if (!s) continue
    const g: Genes = {
      anchor: s.meta.anchor ?? '',
      mode: s.color.modes.length > 1 ? 'light+dark' : s.color.defaultMode,
      elevation: s.elevation,
      density: s.density,
      motion: s.motion.level,
      contentWidth: s.layout.contentWidth,
      align: s.layout.align,
      primaryAction: s.ux.primaryAction,
      confirm: s.ux.confirm,
      loading: s.ux.loading,
      empty: s.ux.empty,
    }
    for (const sl of PATTERN_SLOTS) g[sl] = slotValue(s, sl)
    for (const gr of VARIANT_GROUPS) g[gr] = s.components[gr]
    taken.push(g)
  }
}

// structure matters more than skin for "not just a reskin" — weight it
const WEIGHT: Record<string, number> = { anchor: 3, mode: 2, hueFamily: 2, type: 2, shell: 2.5, collection: 2, detail: 2, form: 2, hero: 1.5, button: 1.5, elevation: 1.5 }
const dist = (a: Genes, b: Genes) => Object.keys(a).reduce((d, k) => d + (b[k] !== undefined && a[k] !== b[k] ? (WEIGHT[k] ?? 1) : 0), 0)

const n = Number(positionals()[0] ?? 4)
const out: Genes[] = []
for (let i = 0; i < n; i++) {
  let best: Genes | null = null
  let bestD = -1
  for (let j = 0; j < 400; j++) {
    const cand = sample()
    const ref = [...taken, ...out]
    const d = ref.length ? Math.min(...ref.map((r) => dist(cand, r))) : rand()
    if (d > bestD) [best, bestD] = [cand, d]
  }
  out.push(best!)
}

console.log(JSON.stringify({ seed: Number(arg('seed') ?? 'NaN') || 'random', avoidedExisting: taken.length, genes: out }, null, 2))
