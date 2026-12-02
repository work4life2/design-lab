import type { ComponentType } from 'react'
import { StyleSchema, type PatternSlot, type Style } from './schema'

/* ───────────────────────── styles ───────────────────────── */

const rawStyles = import.meta.glob('/styles/*/style.json', { eager: true, import: 'default' }) as Record<string, unknown>
const shotUrls = import.meta.glob('/styles/*/shots/*.png', { eager: true, import: 'default', query: '?url' }) as Record<string, string>
const styleCss = import.meta.glob('/styles/*/style.css', { query: '?inline', import: 'default' }) as Record<string, () => Promise<string>>

export interface LoadedStyle {
  id: string
  style: Style | null
  error: string | null
  /** e.g. { 'landing-desktop': url, 'app-mobile': url } */
  shots: Record<string, string>
}

const idFromPath = (p: string) => p.split('/')[2]

export const styles: LoadedStyle[] = Object.entries(rawStyles)
  .map(([path, raw]) => {
    const id = idFromPath(path)
    const parsed = StyleSchema.safeParse(raw)
    const shots: Record<string, string> = {}
    for (const [sp, url] of Object.entries(shotUrls)) {
      if (idFromPath(sp) === id) shots[sp.split('/').pop()!.replace('.png', '')] = url
    }
    return {
      id,
      style: parsed.success ? parsed.data : null,
      error: parsed.success ? null : parsed.error.issues.map((i) => `${i.path.join('.')}: ${i.message}`).join('\n'),
      shots,
    }
  })
  .sort((a, b) => (b.style?.meta.createdAt ?? '').localeCompare(a.style?.meta.createdAt ?? '') || a.id.localeCompare(b.id))

export const getStyle = (id: string) => styles.find((s) => s.id === id)

export async function loadStyleCss(id: string): Promise<string | null> {
  const loader = styleCss[`/styles/${id}/style.css`]
  return loader ? loader() : null
}

/* ───────────────────────── pattern catalog ───────────────────────── */

export interface PatternMeta {
  label: string
  description: string
  /** detail containers: how they sit relative to the collection */
  mode?: 'overlay' | 'inline' | 'replace'
  /** feedback renderers: fixed overlay, or inline at the top of content */
  placement?: 'overlay' | 'inline'
}
export interface PatternModule {
  meta: PatternMeta
  default: ComponentType<any>
}

const globalPatterns = import.meta.glob('../patterns/*/*.tsx', { eager: true }) as Record<string, PatternModule>
const localPatterns = import.meta.glob('/styles/*/patterns/*/*.tsx', { eager: true }) as Record<string, PatternModule>

function parsePatternPath(p: string) {
  const parts = p.split('/')
  const file = parts.pop()!
  const slot = parts.pop()!
  return { slot, id: file.replace(/\.tsx$/, ''), styleId: p.startsWith('/styles/') ? parts[2] : null }
}

export interface CatalogEntry { slot: string; id: string; styleId: string | null; module: PatternModule }

export const catalog: CatalogEntry[] = [...Object.entries(globalPatterns), ...Object.entries(localPatterns)]
  .map(([path, module]) => ({ ...parsePatternPath(path), module }))
  .filter((e) => !e.id.startsWith('_') && e.module.meta && e.module.default)

/** Style-local patterns win over global ones with the same id. */
export function resolvePattern(slot: PatternSlot, id: string, styleId?: string): PatternModule | undefined {
  return (
    catalog.find((e) => e.slot === slot && e.id === id && e.styleId === styleId)?.module ??
    catalog.find((e) => e.slot === slot && e.id === id && e.styleId === null)?.module
  )
}

export const listPatterns = (slot: string) => catalog.filter((e) => e.slot === slot && e.styleId === null)
