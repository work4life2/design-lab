import { useCopy, useStyle } from '../../engine/StyleProvider'
import { ProductVisual } from '../../specimen/visual'
import { Button } from '../../ui'
import type { PatternMeta } from '../types'

export const meta: PatternMeta = {
  label: 'Editorial asymmetric',
  description: 'Magazine spread: oversized headline across 8 of 12 columns, a narrow side column with standfirst + CTA, small cropped visual. Rules and figure captions.',
}

export default function HeroEditorial() {
  const copy = useCopy()
  const { style, lang } = useStyle()
  const h = copy.landing.hero
  return (
    <section className="container-x section-y">
      <div className="flex items-center justify-between border-b border-fg pb-2 font-mono text-xs uppercase" style={{ borderColor: 'var(--color-fg)' }}>
        <span>{h.eyebrow}</span>
        <span className="text-fg-muted">No. 03 — 2026</span>
      </div>
      <div className="mt-10 grid gap-10 lg:grid-cols-12">
        <h1 className="display enter text-7xl lg:col-span-8" style={{ fontSize: 'clamp(48px, 7.5vw, var(--text-7xl))' }}>{h.title}</h1>
        <div className="flex flex-col justify-end gap-6 lg:col-span-4">
          <p className="enter text-lg" style={{ ['--i' as string]: 1 }}>
            <span className="float-left mr-2 font-display text-5xl leading-[0.8]" style={{ fontWeight: 'var(--display-weight)' }}>
              {h.subtitle.charAt(0)}
            </span>
            {h.subtitle.slice(1)}
          </p>
          <div className="enter flex flex-wrap gap-4" style={{ ['--i' as string]: 2 }}>
            <Button variant="primary">{style.voice.cta?.[lang] ?? h.primary}</Button>
            <Button variant="secondary">{h.secondary}</Button>
          </div>
        </div>
      </div>
      <figure className="enter mt-14 grid gap-4 lg:grid-cols-12" style={{ ['--i' as string]: 3 }}>
        <div className="lg:col-span-9 lg:col-start-4">
          <ProductVisual />
        </div>
        <figcaption className="text-xs text-fg-muted lg:col-span-3 lg:row-start-1 lg:self-end">Fig. 1 — {h.note}</figcaption>
      </figure>
    </section>
  )
}
