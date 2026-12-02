import fs from 'node:fs'
import path from 'node:path'
import { StyleSchema, PATTERN_SLOTS, VARIANT_GROUPS, slotValue, type Style, type PatternSlot, type VariantGroup } from '../src/engine/schema'

export const ROOT = path.resolve(import.meta.dirname, '..')
export const STYLES_DIR = path.join(ROOT, 'styles')

export const c = {
  red: (s: string) => `\x1b[31m${s}\x1b[0m`,
  green: (s: string) => `\x1b[32m${s}\x1b[0m`,
  yellow: (s: string) => `\x1b[33m${s}\x1b[0m`,
  dim: (s: string) => `\x1b[2m${s}\x1b[0m`,
  bold: (s: string) => `\x1b[1m${s}\x1b[0m`,
}

export function listStyleIds(): string[] {
  if (!fs.existsSync(STYLES_DIR)) return []
  return fs
    .readdirSync(STYLES_DIR)
    .filter((d) => fs.existsSync(path.join(STYLES_DIR, d, 'style.json')))
    .sort()
}

export function loadStyle(id: string): { style: Style | null; error: string | null; raw: unknown } {
  const file = path.join(STYLES_DIR, id, 'style.json')
  let raw: unknown
  try {
    raw = JSON.parse(fs.readFileSync(file, 'utf8'))
  } catch (e) {
    return { style: null, error: `invalid JSON: ${(e as Error).message}`, raw: null }
  }
  const r = StyleSchema.safeParse(raw)
  if (!r.success) return { style: null, error: r.error.issues.map((i) => `  ${i.path.join('.')}: ${i.message}`).join('\n'), raw }
  return { style: r.data, error: null, raw }
}

const listFiles = (dir: string, ext: string) =>
  fs.existsSync(dir)
    ? fs
        .readdirSync(dir)
        .filter((f) => f.endsWith(ext) && !f.startsWith('_'))
        .map((f) => f.slice(0, -ext.length))
        .sort()
    : []

/** Pattern ids available for a slot (global catalog, plus a style's local patterns if given). */
export function patternIds(slot: PatternSlot, styleId?: string): string[] {
  const global = listFiles(path.join(ROOT, 'src/patterns', slot), '.tsx')
  const local = styleId ? listFiles(path.join(STYLES_DIR, styleId, 'patterns', slot), '.tsx') : []
  return [...new Set([...global, ...local])]
}

export function patternFile(slot: PatternSlot, id: string, styleId?: string): string | null {
  const local = styleId && path.join(STYLES_DIR, styleId, 'patterns', slot, `${id}.tsx`)
  if (local && fs.existsSync(local)) return local
  const global = path.join(ROOT, 'src/patterns', slot, `${id}.tsx`)
  return fs.existsSync(global) ? global : null
}

/** Pull `label` / `description` out of a pattern file without executing it. */
export function patternMeta(file: string): { label: string; description: string } {
  const src = fs.readFileSync(file, 'utf8')
  const pick = (k: string) => src.match(new RegExp(`${k}:\\s*(['"\`])([\\s\\S]*?)\\1`))?.[2] ?? ''
  return { label: pick('label'), description: pick('description') }
}

export function variantIds(group: VariantGroup): string[] {
  return listFiles(path.join(ROOT, 'src/ui/variants', group), '.css')
}

/** First comment line of a variant CSS file = its description. */
export function variantDescription(group: VariantGroup, id: string): string {
  const file = path.join(ROOT, 'src/ui/variants', group, `${id}.css`)
  if (!fs.existsSync(file)) return ''
  return fs.readFileSync(file, 'utf8').match(/\/\*\s*([\s\S]*?)\s*\*\//)?.[1].replace(/\s+/g, ' ') ?? ''
}

export function fontFamilies(style: Style) {
  return [style.type.display, style.type.body, style.type.mono, style.type.cjk ?? { family: 'Noto Sans SC', weights: [400, 500, 700], fallback: 'sans-serif' }]
}

export { PATTERN_SLOTS, VARIANT_GROUPS, slotValue }

export function arg(name: string): string | undefined {
  const i = process.argv.indexOf(`--${name}`)
  return i >= 0 ? process.argv[i + 1] : undefined
}
export const flag = (name: string) => process.argv.includes(`--${name}`)
export const positionals = () => {
  const out: string[] = []
  const a = process.argv.slice(2)
  for (let i = 0; i < a.length; i++) {
    if (a[i].startsWith('--')) {
      if (a[i + 1] && !a[i + 1].startsWith('--') && !['--all', '--zh', '--dry'].includes(a[i])) i++
      continue
    }
    out.push(a[i])
  }
  return out
}
