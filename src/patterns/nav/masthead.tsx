import { useCopy, useStyle } from '../../engine/StyleProvider'
import { Button } from '../../ui'
import type { PatternMeta } from '../types'

export const meta: PatternMeta = {
  label: 'Editorial masthead',
  description: 'Newspaper-style masthead: thin utility row, huge centered wordmark between heavy rules, section links underneath. Not sticky.',
}

export default function NavMasthead() {
  const copy = useCopy()
  const { style, lang } = useStyle()
  const n = copy.landing.nav
  return (
    <header className="container-x pt-4">
      <div className="flex items-center justify-between text-xs text-fg-muted">
        <span className="font-mono">{copy.brand.descriptor}</span>
        <span className="flex items-center gap-4">
          <a href="#" className="hover:text-fg">
            {n.signIn}
          </a>
          <Button variant="primary" size="sm">
            {style.voice.cta?.[lang] ?? n.cta}
          </Button>
        </span>
      </div>
      <div className="mt-4 border-y-4 border-double border-fg py-3 text-center" style={{ borderColor: 'var(--color-fg)' }}>
        <div className="display text-6xl" style={{ fontSize: 'clamp(48px, 9vw, 120px)', lineHeight: 0.9 }}>
          {copy.brand.name}
        </div>
      </div>
      <nav className="flex justify-center gap-8 border-b border-fg py-2.5 text-sm" style={{ borderColor: 'var(--color-fg)' }}>
        {n.links.map((l) => (
          <a key={l} href="#" className="ui-label hover:text-primary">
            {l}
          </a>
        ))}
      </nav>
    </header>
  )
}
