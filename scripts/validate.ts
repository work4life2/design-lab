/**
 * npm run validate [id ...]
 * Schema + catalog + fonts + WCAG contrast checks. Exit 1 on errors (warnings don't fail).
 */
import fs from 'node:fs'
import path from 'node:path'
import { contrastReport, semanticColors } from '../src/engine/color'
import { fontRegistry } from '../src/generated/fonts.data'
import { PATTERN_SLOTS, STYLES_DIR, VARIANT_GROUPS, c, fontFamilies, listStyleIds, loadStyle, patternIds, positionals, slotValue, variantIds } from './lib'

const ids = positionals().length ? positionals() : listStyleIds()
let failed = 0

for (const id of ids) {
  const errors: string[] = []
  const warns: string[] = []
  if (!fs.existsSync(path.join(STYLES_DIR, id, 'style.json'))) {
    console.log(c.red(`✗ ${id}: styles/${id}/style.json not found`))
    failed++
    continue
  }
  const { style, error } = loadStyle(id)
  if (!style) {
    console.log(c.red(`✗ ${id}: schema\n${error}`))
    failed++
    continue
  }
  if (style.meta.id !== id) errors.push(`meta.id "${style.meta.id}" ≠ folder "${id}"`)
  if (!style.color.modes.includes(style.color.defaultMode)) errors.push(`defaultMode ${style.color.defaultMode} not in modes`)

  for (const slot of PATTERN_SLOTS) {
    const v = slotValue(style, slot)
    const avail = patternIds(slot, id)
    if (!avail.includes(v)) errors.push(`${slot}: "${v}" not in catalog [${avail.join(', ')}]`)
  }
  for (const g of VARIANT_GROUPS) {
    const v = style.components[g]
    const avail = variantIds(g)
    if (!avail.includes(v)) errors.push(`components.${g}: "${v}" not in [${avail.join(', ')}]`)
  }
  for (const f of fontFamilies(style)) {
    if (!fontRegistry[f.family]) errors.push(`font "${f.family}" not installed — run \`npm run fonts\``)
  }

  for (const mode of style.color.modes) {
    const rep = contrastReport(semanticColors(style, mode))
    for (const r of rep.filter((r) => !r.pass)) {
      const hard = r.min >= 4.5 && r.ratio < 3
      ;(hard ? errors : warns).push(`[${mode}] ${r.label}: ${r.ratio} < ${r.min} (${r.fg} on ${r.bg})`)
    }
  }

  // taste guards against the usual AI-generic look
  const fams = [style.type.display.family, style.type.body.family]
  if (fams.every((f) => /^(Inter|Roboto|Open Sans|Arial)$/i.test(f))) warns.push('display AND body are generic sans (Inter/Roboto…) — consider a more characterful display face')
  if (style.elevation === 'glow' && style.color.defaultMode === 'light') warns.push('glow elevation reads best on dark backgrounds')
  if (style.components.card === 'glass' && ['flat'].includes(style.components.surface)) warns.push('glass cards on a flat surface look like plain cards — use aurora/dots/grid')

  const tag = errors.length ? c.red('✗') : warns.length ? c.yellow('!') : c.green('✓')
  console.log(`${tag} ${c.bold(id)} ${c.dim(style.meta.name)}`)
  errors.forEach((e) => console.log(c.red(`    error  ${e}`)))
  warns.forEach((w) => console.log(c.yellow(`    warn   ${w}`)))
  if (errors.length) failed++
}

if (!ids.length) console.log(c.dim('No styles yet.'))
process.exit(failed ? 1 : 0)
