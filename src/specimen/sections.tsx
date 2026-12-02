import { useCopy, useStyle } from '../engine/StyleProvider'
import { BrandMark, Button, Card, Icon, cx } from '../ui'

/**
 * Landing sections that are not (yet) swappable slots. They still follow tokens + variants.
 * To make one structural, move it into src/patterns/<new-slot>/ and add the slot to the schema.
 */

export function LogoStrip() {
  const copy = useCopy()
  return (
    <section className="container-x py-12">
      <div className="flex flex-wrap items-center justify-between gap-x-10 gap-y-4 opacity-70">
        {copy.landing.logos.map((l, i) => (
          <span key={l} className="heading text-xl text-fg-muted" style={{ fontStyle: i % 2 ? 'italic' : undefined, letterSpacing: i % 3 === 0 ? '0.12em' : undefined }}>
            {i % 3 === 0 ? l.toUpperCase() : l}
          </span>
        ))}
      </div>
    </section>
  )
}

export function Stats() {
  const copy = useCopy()
  return (
    <section className="container-x section-y">
      <div className="grid gap-8 sm:grid-cols-3">
        {copy.landing.stats.map((s, i) => (
          <div key={s.label} className="enter align-auto border-t border-border pt-6" style={{ ['--i' as string]: i }}>
            <div className="display text-5xl">{s.value}</div>
            <div className="prose-muted mt-2 text-sm">{s.label}</div>
          </div>
        ))}
      </div>
    </section>
  )
}

export function Testimonial() {
  const copy = useCopy()
  const t = copy.landing.testimonial
  return (
    <section className="container-x section-y">
      <figure className="mx-auto max-w-3xl text-center">
        <Icon name="quote" className="mx-auto mb-6 text-4xl text-primary" />
        <blockquote className="display text-3xl">“{t.quote}”</blockquote>
        <figcaption className="mt-8 text-sm">
          <div className="font-semibold">{t.name}</div>
          <div className="text-fg-muted">{t.role}</div>
        </figcaption>
      </figure>
    </section>
  )
}

export function Pricing() {
  const copy = useCopy()
  const p = copy.landing.pricing
  return (
    <section className="container-x section-y">
      <h2 className="display align-auto mb-12 max-w-2xl text-4xl">{p.title}</h2>
      <div className="grid gap-5 lg:grid-cols-3">
        {p.tiers.map((t, i) => (
          <Card key={t.name} className={cx('enter flex flex-col p-7', t.featured && 'ring-2 ring-primary')} style={{ ['--i' as string]: i }}>
            <div className="flex items-center justify-between">
              <div className="heading text-lg">{t.name}</div>
              {t.featured && <span className="badge badge-primary">★</span>}
            </div>
            <div className="mt-4 flex items-baseline gap-2">
              <span className="display text-4xl">{t.price}</span>
              <span className="text-sm text-fg-muted">{t.period}</span>
            </div>
            <p className="prose-muted mt-3 text-sm">{t.blurb}</p>
            <ul className="mt-6 flex-1 space-y-2.5 text-sm">
              {t.features.map((f) => (
                <li key={f} className="flex items-center gap-2.5">
                  <Icon name="check" className="text-primary" /> {f}
                </li>
              ))}
            </ul>
            <Button variant={t.featured ? 'primary' : 'secondary'} className="mt-8 w-full">
              {t.cta}
            </Button>
          </Card>
        ))}
      </div>
    </section>
  )
}

export function CtaBand() {
  const copy = useCopy()
  const { style, lang } = useStyle()
  const c = copy.landing.ctaBand
  return (
    <section className="container-x section-y">
      <div className="card relative overflow-hidden bg-primary p-10 text-primary-fg sm:p-16" style={{ background: 'var(--color-primary)' }}>
        <div className="relative max-w-2xl">
          <h2 className="display text-4xl">{c.title}</h2>
          <p className="mt-4 text-lg opacity-85">{c.body}</p>
          <button type="button" className="btn btn-lg mt-8 bg-primary-fg text-primary" style={{ background: 'var(--color-primary-fg)', color: 'var(--color-primary)' }}>
            {style.voice.cta?.[lang] ?? c.cta}
            <Icon name="right" />
          </button>
        </div>
        <svg className="absolute -right-10 -bottom-16 w-80 opacity-15" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
          <path d="M4 20 L12 4 L14.5 9 L9.5 20 Z M13 20 L17 12 L20 20 Z" />
        </svg>
      </div>
    </section>
  )
}

export function Footer() {
  const copy = useCopy()
  const f = copy.landing.footer
  return (
    <footer className="border-t border-border">
      <div className="container-x grid gap-10 py-16 sm:grid-cols-[2fr_1fr_1fr_1fr]">
        <div>
          <BrandMark />
          <p className="prose-muted mt-4 max-w-xs text-sm">{copy.brand.descriptor}</p>
        </div>
        {f.columns.map((col) => (
          <div key={col.title}>
            <div className="mb-4 text-sm font-semibold">{col.title}</div>
            <ul className="space-y-2.5 text-sm text-fg-muted">
              {col.links.map((l) => (
                <li key={l}>
                  <a className="hover:text-fg" href="#">
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="container-x border-t border-border py-6 text-xs text-fg-subtle">{f.legal}</div>
    </footer>
  )
}
