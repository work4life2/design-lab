/**
 * npm run docs [id ...]
 * Generates styles/<id>/DESIGN.md from style.json — the hand-off document for coding agents
 * in whatever project adopts the style. Never edit DESIGN.md by hand; edit style.json.
 */
import fs from 'node:fs'
import path from 'node:path'
import { semanticColors, contrastReport } from '../src/engine/color'
import { compileTokens, typeScale } from '../src/engine/tokens'
import type { Style } from '../src/engine/schema'
import { PATTERN_SLOTS, STYLES_DIR, VARIANT_GROUPS, c, listStyleIds, loadStyle, patternFile, patternMeta, positionals, slotValue, variantDescription } from './lib'

const UX_TEXT = {
  primaryAction: {
    header: 'The primary action ("New project") is a primary button in the page header.',
    fab: 'The primary action is a floating action button, bottom-right (above the tab bar on mobile). Headers carry no primary button.',
    command: 'Actions live in a ⌘K command palette; the header shows a search/command trigger instead of buttons. Keyboard-first.',
  },
  confirm: {
    modal: 'Destructive actions ask for confirmation in a modal dialog before anything happens.',
    undo: 'Destructive actions happen immediately and show a notice with an Undo action (optimistic). Never block with a modal.',
    inline: 'Destructive actions are two-step in place: first click arms the button ("Click again to delete"), second confirms; disarms after 3s.',
  },
  loading: {
    skeleton: 'Loading shows skeleton placeholders shaped like the content.',
    spinner: 'Loading shows a single centered spinner with a short label.',
    progressive: 'Loading shows a thin indeterminate bar on top plus faded placeholders; content streams in as it arrives.',
  },
  empty: {
    illustrative: 'Empty states use a small token-colored illustration, a title, one sentence, and an optional action.',
    instructional: 'Empty states teach: title, one sentence, then numbered steps to get content here.',
    minimal: 'Empty states are a single quiet line of text. No illustration.',
  },
}

function md(style: Style, id: string): string {
  const L: string[] = []
  const p = (s = '') => L.push(s)
  const m = style.meta
  p(`<!-- AUTO-GENERATED from style.json by \`npm run docs\`. Edit style.json, not this file. -->`)
  p(`# ${m.name} — Design Language`)
  p()
  p(`> ${m.tagline}`)
  p()
  if (m.anchor) p(`**Lineage:** ${m.anchor}  `)
  p(`**Mood:** ${m.mood.join(' · ')}  `)
  p(`**Modes:** ${style.color.modes.join(' + ')} (default ${style.color.defaultMode})`)
  p()
  p(`## Principles`)
  style.principles.forEach((x) => p(`- ${x}`))
  if (style.do.length) {
    p()
    p(`### Do`)
    style.do.forEach((x) => p(`- ${x}`))
  }
  if (style.dont.length) {
    p()
    p(`### Don't`)
    style.dont.forEach((x) => p(`- ${x}`))
  }
  p()
  p(`## 1 · Tokens`)
  p()
  p(`Use **semantic tokens only** (\`bg\`, \`surface\`, \`fg-muted\`, \`primary\`…). Never hard-code colors, radii, shadows or font names in components.`)
  p()
  p(`### Color`)
  p()
  const modes = style.color.modes
  const cols = modes.map((mo) => semanticColors(style, mo))
  p(`| token | ${modes.join(' | ')} | use |`)
  p(`|---|${modes.map(() => '---').join('|')}|---|`)
  const USE: Record<string, string> = {
    bg: 'page background', surface: 'cards, panels, inputs', 'surface-2': 'sidebars, subtle fills', 'surface-3': 'hover fills, tracks',
    border: 'hairlines, dividers', 'border-strong': 'input borders, emphasis', fg: 'primary text', 'fg-muted': 'secondary text', 'fg-subtle': 'hints, placeholders',
    primary: 'primary actions, focus, links', 'primary-fg': 'text on primary', 'primary-hover': 'primary hover', 'primary-soft': 'tinted backgrounds', 'primary-soft-fg': 'text on soft primary',
    accent: 'highlights, secondary emphasis', 'accent-fg': 'text on accent', success: 'positive', warning: 'caution', danger: 'destructive / errors', ring: 'focus ring',
  }
  for (const k of Object.keys(USE)) p(`| \`${k}\` | ${cols.map((cc) => `\`${cc[k]}\``).join(' | ')} | ${USE[k]} |`)
  p()
  p(`Seeds: primary \`${style.color.seeds.primary}\`${style.color.seeds.accent ? `, accent \`${style.color.seeds.accent}\`` : ''}, neutral hue ${style.color.seeds.neutral.hue} / chroma ${style.color.seeds.neutral.chroma}, contrast ${style.color.contrast}.`)
  const fails = modes.flatMap((mo, i) => contrastReport(cols[i]).filter((r) => !r.pass).map((r) => `${mo}: ${r.label} ${r.ratio}`))
  p(fails.length ? `Contrast exceptions: ${fails.join('; ')}.` : `All WCAG contrast checks pass.`)
  p()
  p(`### Typography`)
  p()
  const t = style.type
  p(`| role | family | weights |`)
  p(`|---|---|---|`)
  p(`| display | ${t.display.family} | ${t.displayWeight} |`)
  p(`| body | ${t.body.family} | ${t.body.weights.join(', ')} |`)
  p(`| mono | ${t.mono.family} | ${t.mono.weights.join(', ')} |`)
  p(`| CJK | ${t.cjk?.family ?? 'Noto Sans SC'} | fallback after Latin face |`)
  p()
  p(`Display: tracking ${t.displayTracking}em, leading ${t.displayLeading}, case ${t.displayCase}. Body leading ${t.bodyLeading}. Scale: ${t.baseSize}px × ${t.ratio}.`)
  p()
  p(`| step | px | line-height |`)
  p(`|---|---|---|`)
  for (const [k, v] of Object.entries(typeScale(style))) p(`| ${k} | ${v.px} | ${v.leading} |`)
  p()
  const tok = compileTokens(style, style.color.defaultMode)
  p(`### Shape, elevation, density, motion`)
  p()
  p(`- Radius: controls ${style.shape.radiusControl}px, cards ${style.shape.radiusCard}px; border width ${style.shape.borderWidth}px.`)
  p(`- Elevation: **${style.elevation}** — sm \`${tok['--shadow-sm']}\`, md \`${tok['--shadow-md']}\`, lg \`${tok['--shadow-lg']}\`.`)
  p(`- Density: **${style.density}** — spacing unit ${tok['--spacing']}, control height ${tok['--control-h']}, section padding ${tok['--section-y']}.`)
  p(`- Motion: **${style.motion.level}**, content enters with "${style.motion.enter}", durations ${tok['--dur-1']} / ${tok['--dur-2']} / ${tok['--dur-3']}, easing \`${style.motion.easing}\`.`)
  p(`- Content width: ${style.layout.contentWidth} (${tok['--content-w']}), alignment ${style.layout.align}.`)
  p()
  p(`## 2 · Component anatomy`)
  p()
  for (const g of VARIANT_GROUPS) p(`- **${g}: ${style.components[g]}** — ${variantDescription(g, style.components[g]) || '—'}`)
  p(`- **icons:** Phosphor, weight "${style.components.icons}".`)
  p()
  p(`## 3 · Layout grammar`)
  p()
  for (const slot of ['nav', 'hero', 'features', 'shell', 'collection'] as const) {
    const v = slotValue(style, slot)
    const f = patternFile(slot, v, id)
    const meta = f ? patternMeta(f) : { label: v, description: '' }
    p(`- **${slot}: ${v}** (${meta.label}) — ${meta.description}`)
  }
  p()
  p(`## 4 · Interaction model`)
  p()
  for (const slot of ['detail', 'form', 'feedback'] as const) {
    const v = slotValue(style, slot)
    const f = patternFile(slot, v, id)
    const meta = f ? patternMeta(f) : { label: v, description: '' }
    p(`- **${slot}: ${v}** (${meta.label}) — ${meta.description}`)
  }
  p(`- **primary action: ${style.ux.primaryAction}** — ${UX_TEXT.primaryAction[style.ux.primaryAction]}`)
  p(`- **destructive: ${style.ux.confirm}** — ${UX_TEXT.confirm[style.ux.confirm]}`)
  p(`- **loading: ${style.ux.loading}** — ${UX_TEXT.loading[style.ux.loading]}`)
  p(`- **empty: ${style.ux.empty}** — ${UX_TEXT.empty[style.ux.empty]}`)
  p()
  p(`## Voice`)
  p()
  p(`${style.voice.tone}. UI labels use ${style.voice.casing} case.${style.voice.cta ? ` Main CTA: “${style.voice.cta.en}” / “${style.voice.cta.zh}”.` : ''}`)
  p()
  p(`## Implementation`)
  p()
  p(`- Tokens: \`tokens.css\` (plain CSS variables) or \`theme.css\` (Tailwind v4 \`@theme\`), \`tokens.ts\` for React Native. Produced by \`npm run export -- ${id} <project>\` in design-lab.`)
  p(`- Reference implementations of every pattern above are exported to \`reference/\`. Adapt them to real data; keep the structure and behavior.`)
  p(`- Preview: design-lab \`/s/${id}/landing\`, \`/app\`, \`/form\`, \`/components\`, \`/mobile\`.`)
  return L.join('\n') + '\n'
}

const ids = positionals().length ? positionals() : listStyleIds()
for (const id of ids) {
  const { style, error } = loadStyle(id)
  if (!style) {
    console.log(c.red(`✗ ${id}: ${error}`))
    continue
  }
  fs.writeFileSync(path.join(STYLES_DIR, id, 'DESIGN.md'), md(style, id))
  console.log(c.green(`✓ styles/${id}/DESIGN.md`))
}
