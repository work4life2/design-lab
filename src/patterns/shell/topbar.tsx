import { useCopy } from '../../engine/StyleProvider'
import { Avatar, BrandMark, cx } from '../../ui'
import type { PatternMeta, ShellProps } from '../types'

export const meta: PatternMeta = {
  label: 'Top bar + tabs',
  description: 'No sidebar: brand, horizontal section tabs and actions in one top bar; page title sits in the content. Wide, airy, web-app feel. Tabs scroll on mobile.',
}

export default function ShellTopbar({ active, onNavigate, title, actions, children }: ShellProps) {
  const copy = useCopy()
  return (
    <div className="min-h-dvh">
      <header className="sticky top-0 z-20 border-b border-border bg-surface">
        <div className="container-x flex h-14 items-center gap-6">
          <BrandMark size={24} />
          <span className="hidden text-sm text-fg-subtle md:inline">/ {copy.app.workspace}</span>
          <div className="ml-auto flex items-center gap-2">
            {actions}
            <Avatar person={copy.app.user} size={30} />
          </div>
        </div>
        <nav className="container-x flex gap-1 overflow-x-auto">
          {copy.app.nav.map((n) => (
            <button
              key={n.id}
              type="button"
              onClick={() => onNavigate(n.id)}
              className={cx(
                'ui-label relative shrink-0 px-3 py-2.5 text-sm transition-colors',
                n.id === active ? 'text-fg after:absolute after:inset-x-2 after:-bottom-px after:h-0.5 after:bg-primary' : 'text-fg-muted hover:text-fg',
              )}
            >
              {n.label}
              {'badge' in n && n.badge ? <span className="ml-1.5 font-mono text-xs text-primary">{n.badge}</span> : null}
            </button>
          ))}
        </nav>
      </header>
      <main className="container-x py-10">
        <h1 className="heading mb-8 text-3xl">{title}</h1>
        {children}
      </main>
    </div>
  )
}
