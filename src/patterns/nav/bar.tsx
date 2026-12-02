import { useState } from 'react'
import { useCopy, useStyle } from '../../engine/StyleProvider'
import { BrandMark, Button, Icon } from '../../ui'
import type { PatternMeta } from '../types'

export const meta: PatternMeta = {
  label: 'Classic bar',
  description: 'Sticky full-width bar: brand left, links center-left, sign in + CTA right. Collapses to a menu sheet on mobile.',
}

export default function NavBar() {
  const copy = useCopy()
  const { style, lang } = useStyle()
  const [open, setOpen] = useState(false)
  const n = copy.landing.nav
  return (
    <header className="sticky top-0 z-30 border-b border-border bg-bg/80 backdrop-blur-md" style={{ background: 'color-mix(in oklab, var(--color-bg) 82%, transparent)' }}>
      <div className="container-x flex h-16 items-center gap-8">
        <BrandMark />
        <nav className="hidden items-center gap-6 text-sm text-fg-muted md:flex">
          {n.links.map((l) => (
            <a key={l} href="#" className="ui-label transition-colors hover:text-fg">
              {l}
            </a>
          ))}
        </nav>
        <div className="ml-auto hidden items-center gap-2 md:flex">
          <Button variant="ghost">{n.signIn}</Button>
          <Button variant="primary">{style.voice.cta?.[lang] ?? n.cta}</Button>
        </div>
        <Button className="ml-auto md:hidden" variant="ghost" iconOnly icon={open ? 'x' : 'menu'} aria-label="Menu" onClick={() => setOpen(!open)} />
      </div>
      {open && (
        <div className="container-x flex flex-col gap-1 border-t border-border py-4 md:hidden">
          {n.links.map((l) => (
            <a key={l} href="#" className="py-2 text-base">
              {l}
            </a>
          ))}
          <Button variant="primary" className="mt-3 w-full">
            {style.voice.cta?.[lang] ?? n.cta} <Icon name="right" />
          </Button>
        </div>
      )}
    </header>
  )
}
