import { useCopy } from '../../engine/StyleProvider'
import { Avatar, Card, Icon, Progress } from '../../ui'
import type { PatternMeta } from '../types'

export const meta: PatternMeta = {
  label: 'Bento',
  description: 'Mixed-size tiles in a tight grid: one hero tile with a live mini-visual, tall and wide tiles, small stat tiles. Dense, playful, product-y.',
}

export default function FeaturesBento() {
  const copy = useCopy()
  const f = copy.landing.features
  const [a, b, c, d, e, g] = f.items
  return (
    <section className="container-x section-y">
      <div className="align-auto max-w-2xl">
        <div className="eyebrow">{f.eyebrow}</div>
        <h2 className="display mt-4 text-5xl">{f.title}</h2>
      </div>
      <div className="mt-14 grid auto-rows-[minmax(180px,auto)] gap-4 md:grid-cols-6">
        <Card className="enter flex flex-col justify-between overflow-hidden p-7 md:col-span-4 md:row-span-2">
          <div>
            <Icon name={a.icon} className="text-2xl text-primary" />
            <h3 className="display mt-4 text-4xl">{a.title}</h3>
            <p className="prose-muted mt-2 max-w-md">{a.body}</p>
          </div>
          <div className="mt-8 space-y-3">
            {copy.projects.slice(0, 4).map((p, i) => (
              <div key={p.id} className="flex items-center gap-3" style={{ marginLeft: `${i * 8}%` }}>
                <Avatar person={p.owner} size={22} />
                <div className="h-7 flex-1 rounded-control bg-primary-soft px-3 text-xs leading-7 text-primary-soft-fg" style={{ maxWidth: `${40 + p.progress / 2}%` }}>
                  {p.name}
                </div>
              </div>
            ))}
          </div>
        </Card>
        <Card className="enter flex flex-col justify-end p-6 md:col-span-2" style={{ ['--i' as string]: 1, background: 'var(--color-primary)', color: 'var(--color-primary-fg)' }}>
          <div className="display text-6xl">38%</div>
          <div className="mt-1 text-sm opacity-80">{copy.landing.stats[1].label}</div>
        </Card>
        <Card className="enter p-6 md:col-span-2" style={{ ['--i' as string]: 2 }}>
          <Icon name={b.icon} className="text-2xl text-primary" />
          <h3 className="heading mt-3 text-lg">{b.title}</h3>
          <p className="prose-muted mt-1 text-sm">{b.body}</p>
          <Progress value={63} tone="warning" className="mt-4" />
        </Card>
        {[c, d, e].map((it, i) => (
          <Card key={it.title} className="enter p-6 md:col-span-2" style={{ ['--i' as string]: 3 + i }}>
            <Icon name={it.icon} className="text-2xl text-primary" />
            <h3 className="heading mt-3 text-lg">{it.title}</h3>
            <p className="prose-muted mt-1 text-sm">{it.body}</p>
          </Card>
        ))}
        <Card className="enter flex items-center gap-6 p-6 md:col-span-6" style={{ ['--i' as string]: 6 }}>
          <Icon name={g.icon} className="text-4xl text-primary" />
          <div>
            <h3 className="heading text-lg">{g.title}</h3>
            <p className="prose-muted text-sm">{g.body}</p>
          </div>
        </Card>
      </div>
    </section>
  )
}
