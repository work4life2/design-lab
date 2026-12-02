import { useCopy, useStyle } from '../../engine/StyleProvider'
import { Button, Icon } from '../../ui'
import type { PatternMeta } from '../types'

export const meta: PatternMeta = {
  label: 'Giant type, no image',
  description: 'The headline IS the hero: set edge-to-edge at viewport scale, one word per line, with a tiny text block and CTA tucked in a corner. Poster energy.',
}

export default function HeroTypeGiant() {
  const copy = useCopy()
  const { style, lang } = useStyle()
  const h = copy.landing.hero
  // one sentence per line ("Plan less." / "Ship more."); fall back to words for single sentences
  const sentences = h.title.split(/(?<=[.。，,!?！？])\s*/).filter(Boolean)
  const words = sentences.length > 1 ? sentences : h.title.split(/\s+/)
  return (
    <section className="relative overflow-hidden px-[clamp(16px,3vw,40px)] pt-10 pb-16">
      <span className="eyebrow enter">{h.eyebrow}</span>
      <h1 className="display mt-4" style={{ fontSize: 'clamp(56px, 13.5vw, 230px)', lineHeight: 0.86 }}>
        {words.map((w, i) => (
          <span key={i} className="enter block" style={{ ['--i' as string]: i, color: i === words.length - 1 ? 'var(--color-primary)' : undefined }}>
            {w}
          </span>
        ))}
      </h1>
      <div className="mt-10 grid gap-6 border-t border-border pt-6 sm:grid-cols-[1fr_auto] sm:items-end">
        <p className="prose-muted enter max-w-md text-base" style={{ ['--i' as string]: 4 }}>
          {h.subtitle}
        </p>
        <Button variant="primary" size="lg" className="enter" style={{ ['--i' as string]: 5 }}>
          {style.voice.cta?.[lang] ?? h.primary} <Icon name="right" />
        </Button>
      </div>
    </section>
  )
}
