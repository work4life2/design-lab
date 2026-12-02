import { useCopy, useStyle } from '../../engine/StyleProvider'
import { ProductVisual } from '../../specimen/visual'
import { Button } from '../../ui'
import type { PatternMeta } from '../types'

export const meta: PatternMeta = {
  label: 'Split',
  description: 'Copy on the left, live product visual on the right. The safe SaaS default; stacks on mobile.',
}

export default function HeroSplit() {
  const copy = useCopy()
  const { style, lang } = useStyle()
  const h = copy.landing.hero
  return (
    <section className="container-x section-y grid items-center gap-12 lg:grid-cols-[1fr_1.15fr]">
      <div>
        <span className="badge badge-primary enter">{h.eyebrow}</span>
        <h1 className="display enter mt-6 text-6xl" style={{ ['--i' as string]: 1 }}>
          {h.title}
        </h1>
        <p className="prose-muted enter mt-6 max-w-xl text-lg" style={{ ['--i' as string]: 2 }}>
          {h.subtitle}
        </p>
        <div className="enter mt-9 flex flex-wrap items-center gap-3" style={{ ['--i' as string]: 3 }}>
          <Button variant="primary" size="lg" iconRight="right">
            {style.voice.cta?.[lang] ?? h.primary}
          </Button>
          <Button variant="secondary" size="lg" icon="play">
            {h.secondary}
          </Button>
        </div>
        <p className="enter mt-4 text-xs text-fg-subtle" style={{ ['--i' as string]: 4 }}>
          {h.note}
        </p>
      </div>
      <div className="enter" style={{ ['--i' as string]: 2 }}>
        <ProductVisual />
      </div>
    </section>
  )
}
