import { createContext, useContext, useLayoutEffect, useMemo, useState, type ReactNode } from 'react'
import { IconContext } from '@phosphor-icons/react'
import type { Mode, PatternSlot, Style } from './schema'
import { slotValue } from './schema'
import { compileTokens, styleAttributes, DEFAULT_CJK } from './tokens'
import { fontLoaders } from '../generated/fonts.loaders'
import { loadStyleCss, resolvePattern } from './registry'
import { getCopy, type Copy, type Lang } from '../specimen/fixture'

interface Ctx {
  style: Style
  mode: Mode
  lang: Lang
  copy: Copy
}
const StyleCtx = createContext<Ctx | null>(null)

export function useStyle() {
  const c = useContext(StyleCtx)
  if (!c) throw new Error('useStyle outside <StyleProvider>')
  return c
}
export const useCopy = () => useStyle().copy

/**
 * Applies a style to the document: CSS variables + data-* attributes on <html>, fonts, and the
 * style's optional local CSS. Cleans up on unmount so lab pages are not affected.
 */
export function StyleProvider({ style, mode, lang, children }: { style: Style; mode: Mode; lang: Lang; children: ReactNode }) {
  const vars = useMemo(() => compileTokens(style, mode), [style, mode])
  const attrs = useMemo(() => styleAttributes(style, mode), [style, mode])
  const [, setReady] = useState(false)

  useLayoutEffect(() => {
    const el = document.documentElement
    for (const [k, v] of Object.entries(vars)) el.style.setProperty(k, v)
    for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v)
    el.lang = lang === 'zh' ? 'zh-CN' : 'en'
    return () => {
      for (const k of Object.keys(vars)) el.style.removeProperty(k)
      for (const k of Object.keys(attrs)) el.removeAttribute(k)
    }
  }, [vars, attrs, lang])

  useLayoutEffect(() => {
    let cancelled = false
    const el = document.documentElement
    el.removeAttribute('data-ready')
    const fams = [style.type.display, style.type.body, style.type.mono, style.type.cjk ?? DEFAULT_CJK].map((f) => f.family)
    const missing = fams.filter((f) => !fontLoaders[f])
    if (missing.length) console.warn(`[lab] fonts not installed: ${missing.join(', ')} — run \`npm run fonts\``)
    const styleEl = document.createElement('style')
    styleEl.dataset.labStyle = style.meta.id
    document.head.appendChild(styleEl)
    Promise.all([
      ...[...new Set(fams)].map((f) => fontLoaders[f]?.().catch(() => null)),
      loadStyleCss(style.meta.id).then((css) => {
        if (css) styleEl.textContent = css
      }),
    ])
      .then(() => document.fonts.ready)
      .then(() => {
        if (cancelled) return
        el.setAttribute('data-ready', '1')
        setReady(true)
      })
    return () => {
      cancelled = true
      styleEl.remove()
      el.removeAttribute('data-ready')
    }
  }, [style])

  const value = useMemo(() => ({ style, mode, lang, copy: getCopy(lang) }), [style, mode, lang])
  return (
    <StyleCtx.Provider value={value}>
      <IconContext.Provider value={{ weight: style.components.icons, size: '1.15em' }}>{children}</IconContext.Provider>
    </StyleCtx.Provider>
  )
}

/** Renders whichever pattern the active style selected for a slot. */
export function Slot({ name, ...props }: { name: PatternSlot } & Record<string, unknown>) {
  const { style } = useStyle()
  const id = slotValue(style, name)
  const mod = resolvePattern(name, id, style.meta.id)
  if (!mod) {
    return (
      <div className="m-4 rounded-card border border-danger p-4 text-sm text-danger">
        Pattern <code>{name}/{id}</code> not found in catalog.
      </div>
    )
  }
  const C = mod.default
  return <C {...props} />
}

export function usePatternMeta(name: PatternSlot) {
  const { style } = useStyle()
  return resolvePattern(name, slotValue(style, name), style.meta.id)?.meta
}
