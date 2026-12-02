import { useCopy } from '../../engine/StyleProvider'
import { ProductVisual } from '../../specimen/visual'
import { Icon } from '../../ui'
import type { PatternMeta } from '../types'

export const meta: PatternMeta = {
  label: 'Alternating rows',
  description: 'Three big feature rows that zig-zag text/visual, each with its own product crop. Story-led, scroll-paced.',
}

export default function FeaturesAlternating() {
  const copy = useCopy()
  const f = copy.landing.features
  return (
    <section className="container-x section-y">
      <div className="align-auto max-w-2xl">
        <div className="eyebrow">{f.eyebrow}</div>
        <h2 className="display mt-4 text-5xl">{f.title}</h2>
      </div>
      <div className="mt-20 space-y-24">
        {f.items.slice(0, 3).map((it, i) => (
          <div key={it.title} className="grid items-center gap-10 lg:grid-cols-2">
            <div className={i % 2 ? 'lg:order-2' : ''}>
              <span className="font-mono text-sm text-primary">0{i + 1}</span>
              <h3 className="display mt-3 text-4xl">{it.title}</h3>
              <p className="prose-muted mt-4 max-w-md text-lg">{it.body}</p>
              <ul className="mt-6 space-y-2 text-sm">
                {f.items.slice(3 + i, 4 + i).map((x) => (
                  <li key={x.title} className="flex items-center gap-2">
                    <Icon name="check" className="text-primary" /> {x.title}
                  </li>
                ))}
              </ul>
            </div>
            <div className="enter">
              <ProductVisual compact />
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
