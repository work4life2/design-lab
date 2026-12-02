import { useCopy, useStyle } from '../../engine/StyleProvider'
import { ProductVisual } from '../../specimen/visual'
import { Button } from '../../ui'
import type { PatternMeta } from '../types'

export const meta: PatternMeta = {
  label: 'Centered + product below',
  description: 'Symmetric: eyebrow, big centered headline, two CTAs, then a wide product visual rising from below the fold.',
}

export default function HeroCentered() {
  const copy = useCopy()
  const { style, lang } = useStyle()
  const h = copy.landing.hero
  return (
    <section className="container-x pt-20 pb-10 text-center sm:pt-28">
      <span className="badge badge-primary enter">{h.eyebrow}</span>
      <h1 className="display enter mx-auto mt-6 max-w-4xl text-7xl" style={{ ['--i' as string]: 1 }}>
        {h.title}
      </h1>
      <p className="prose-muted enter mx-auto mt-6 max-w-2xl text-lg" style={{ ['--i' as string]: 2 }}>
        {h.subtitle}
      </p>
      <div className="enter mt-9 flex flex-wrap justify-center gap-3" style={{ ['--i' as string]: 3 }}>
        <Button variant="primary" size="lg">
          {style.voice.cta?.[lang] ?? h.primary}
        </Button>
        <Button variant="secondary" size="lg" icon="play">
          {h.secondary}
        </Button>
      </div>
      <div className="enter relative mx-auto mt-16 max-w-5xl" style={{ ['--i' as string]: 4 }}>
        <div className="absolute -inset-x-10 -top-10 bottom-1/3 -z-10 rounded-[50%] opacity-40 blur-3xl" style={{ background: 'var(--color-primary-soft)' }} />
        <ProductVisual />
      </div>
    </section>
  )
}
