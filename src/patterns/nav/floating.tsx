import { useCopy, useStyle } from '../../engine/StyleProvider'
import { BrandMark, Button } from '../../ui'
import type { PatternMeta } from '../types'

export const meta: PatternMeta = {
  label: 'Floating capsule',
  description: 'A detached, centered capsule that floats over the hero with blur; links inside, CTA at the end. Consumer / product-launch feel.',
}

export default function NavFloating() {
  const copy = useCopy()
  const { style, lang } = useStyle()
  const n = copy.landing.nav
  return (
    <div className="sticky top-4 z-30 flex justify-center px-4">
      <header
        className="flex h-14 w-full max-w-3xl items-center gap-6 border border-border px-3 pl-5 shadow-md"
        style={{ borderRadius: 'max(var(--radius-card), 14px)', background: 'color-mix(in oklab, var(--color-surface) 75%, transparent)', backdropFilter: 'blur(16px) saturate(1.4)' }}
      >
        <BrandMark size={24} />
        <nav className="mx-auto hidden items-center gap-5 text-sm text-fg-muted sm:flex">
          {n.links.map((l) => (
            <a key={l} href="#" className="ui-label hover:text-fg">
              {l}
            </a>
          ))}
        </nav>
        <Button variant="primary" size="sm" className="ml-auto sm:ml-0">
          {style.voice.cta?.[lang] ?? n.cta}
        </Button>
      </header>
    </div>
  )
}
