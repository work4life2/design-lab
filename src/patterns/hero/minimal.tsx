import { useCopy, useStyle } from '../../engine/StyleProvider'
import { Icon } from '../../ui'
import type { PatternMeta } from '../types'

export const meta: PatternMeta = {
  label: 'Quiet minimal',
  description: 'Small, calm headline with enormous whitespace and a text-link CTA. No visual, no badges. Confidence through restraint.',
}

export default function HeroMinimal() {
  const copy = useCopy()
  const { style, lang } = useStyle()
  const h = copy.landing.hero
  return (
    <section className="container-x flex min-h-[78vh] flex-col justify-center py-24">
      <div className="max-w-2xl">
        <h1 className="display enter text-5xl">{h.title}</h1>
        <p className="prose-muted enter mt-6 text-lg" style={{ ['--i' as string]: 1 }}>
          {h.subtitle}
        </p>
        <div className="enter mt-10 flex flex-wrap items-center gap-8 text-sm" style={{ ['--i' as string]: 2 }}>
          <a href="#" className="ui-label inline-flex items-center gap-2 border-b border-fg pb-0.5 font-medium" style={{ borderColor: 'var(--color-fg)' }}>
            {style.voice.cta?.[lang] ?? h.primary} <Icon name="right" />
          </a>
          <a href="#" className="ui-label text-fg-muted hover:text-fg">
            {h.secondary}
          </a>
        </div>
      </div>
      <div className="mt-24 flex gap-10 font-mono text-xs text-fg-subtle">
        {copy.landing.stats.map((s) => (
          <span key={s.label}>
            <span className="text-fg">{s.value}</span> {s.label}
          </span>
        ))}
      </div>
    </section>
  )
}
