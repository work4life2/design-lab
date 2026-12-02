import { useCopy } from '../../engine/StyleProvider'
import type { PatternMeta } from '../types'

export const meta: PatternMeta = {
  label: 'Numbered index',
  description: 'Editorial table of contents: big numbers, title and body in columns, separated by full-width rules. No cards, no icons.',
}

export default function FeaturesIndexList() {
  const copy = useCopy()
  const f = copy.landing.features
  return (
    <section className="container-x section-y">
      <div className="grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <div className="eyebrow">{f.eyebrow}</div>
          <h2 className="display mt-4 text-5xl lg:sticky lg:top-24">{f.title}</h2>
        </div>
        <ol className="lg:col-span-8">
          {f.items.map((it, i) => (
            <li key={it.title} className="enter grid grid-cols-[56px_1fr] gap-4 border-t border-fg py-7 sm:grid-cols-[80px_1fr_1.2fr]" style={{ ['--i' as string]: i, borderColor: 'var(--color-fg)' }}>
              <span className="display text-3xl text-fg-subtle">{String(i + 1).padStart(2, '0')}</span>
              <h3 className="heading text-2xl">{it.title}</h3>
              <p className="prose-muted col-start-2 text-base sm:col-start-3">{it.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
