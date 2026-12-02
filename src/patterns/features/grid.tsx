import { useCopy } from '../../engine/StyleProvider'
import { Card, Icon } from '../../ui'
import type { PatternMeta } from '../types'

export const meta: PatternMeta = {
  label: 'Card grid',
  description: 'Section heading + 3-column grid of equal feature cards with icon tiles.',
}

export default function FeaturesGrid() {
  const copy = useCopy()
  const f = copy.landing.features
  return (
    <section className="container-x section-y">
      <div className="align-auto max-w-2xl">
        <div className="eyebrow">{f.eyebrow}</div>
        <h2 className="display mt-4 text-5xl">{f.title}</h2>
      </div>
      <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {f.items.map((it, i) => (
          <Card key={it.title} className="enter p-7" style={{ ['--i' as string]: i }}>
            <span className="grid size-11 place-items-center rounded-control bg-primary-soft text-xl text-primary-soft-fg">
              <Icon name={it.icon} />
            </span>
            <h3 className="heading mt-5 text-xl">{it.title}</h3>
            <p className="prose-muted mt-2 text-sm">{it.body}</p>
          </Card>
        ))}
      </div>
    </section>
  )
}
