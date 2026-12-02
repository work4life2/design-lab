import { useState } from 'react'
import { useCopy, useStyle } from '../../engine/StyleProvider'
import { BrandMark, Icon } from '../../ui'
import type { PatternMeta } from '../types'

export const meta: PatternMeta = {
  label: 'Minimal + overlay menu',
  description: 'Only the brand and a menu toggle; navigation opens as a full-screen typographic overlay. Portfolio / gallery restraint.',
}

export default function NavMinimal() {
  const copy = useCopy()
  const { style, lang } = useStyle()
  const [open, setOpen] = useState(false)
  const n = copy.landing.nav
  return (
    <>
      <header className="container-x relative z-40 flex h-20 items-center justify-between">
        <BrandMark />
        <button type="button" onClick={() => setOpen(!open)} className="ui-label flex items-center gap-2 text-sm font-medium">
          {open ? <Icon name="x" /> : <Icon name="menu" />} Menu
        </button>
      </header>
      {open && (
        <div className="fixed inset-0 z-30 flex flex-col justify-center bg-bg" style={{ animation: 'lab-fade var(--dur-2) var(--ease)' }}>
          <nav className="container-x flex flex-col gap-2">
            {[...n.links, n.signIn].map((l, i) => (
              <a key={l} href="#" className="display enter text-6xl hover:text-primary" style={{ ['--i' as string]: i }} onClick={() => setOpen(false)}>
                {l}
              </a>
            ))}
            <a href="#" className="enter mt-8 inline-flex items-center gap-2 text-lg text-primary" style={{ ['--i' as string]: 6 }}>
              {style.voice.cta?.[lang] ?? n.cta} <Icon name="right" />
            </a>
          </nav>
        </div>
      )}
    </>
  )
}
