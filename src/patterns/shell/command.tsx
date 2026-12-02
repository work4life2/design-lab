import { useState } from 'react'
import { useCopy } from '../../engine/StyleProvider'
import { Avatar, BrandMark, Icon, Kbd, cx } from '../../ui'
import type { PatternMeta, ShellProps } from '../types'

export const meta: PatternMeta = {
  label: 'Command-centric',
  description: 'Almost no chrome: a breadcrumb bar with a section switcher menu and the command/search trigger; a keyboard-hint footer. Navigation by keyboard and palette. Pair with ux.primaryAction=command.',
}

export default function ShellCommand({ active, onNavigate, title, actions, children }: ShellProps) {
  const copy = useCopy()
  const [menu, setMenu] = useState(false)
  return (
    <div className="flex min-h-dvh flex-col">
      <header className="sticky top-0 z-20 border-b border-border bg-bg">
        <div className="mx-auto flex h-12 w-full max-w-[var(--content-w)] items-center gap-2 px-4 text-sm">
          <BrandMark size={20} withName={false} />
          <span className="text-fg-subtle">/</span>
          <span className="text-fg-muted max-sm:hidden">{copy.app.workspace}</span>
          <span className="text-fg-subtle max-sm:hidden">/</span>
          <div className="relative">
            <button type="button" onClick={() => setMenu(!menu)} className="flex items-center gap-1 rounded-control px-2 py-1 font-medium hover:bg-surface-2">
              {title} <Icon name="caretDown" className="text-fg-subtle" />
            </button>
            {menu && (
              <div className="floating absolute top-full left-0 z-30 mt-1 w-56 p-1" style={{ animation: 'lab-scale var(--dur-1) var(--ease)' }}>
                {copy.app.nav.map((n, i) => (
                  <button
                    key={n.id}
                    type="button"
                    onClick={() => {
                      onNavigate(n.id)
                      setMenu(false)
                    }}
                    className={cx('flex w-full items-center gap-2.5 rounded-control px-2.5 py-1.5 text-left text-sm', n.id === active ? 'bg-surface-2' : 'hover:bg-surface-2')}
                  >
                    <Icon name={n.icon} className="text-fg-muted" />
                    <span className="flex-1">{n.label}</span>
                    <Kbd>{i + 1}</Kbd>
                  </button>
                ))}
              </div>
            )}
          </div>
          <div className="ml-auto flex items-center gap-2">
            {actions}
            <Avatar person={copy.app.user} size={26} />
          </div>
        </div>
      </header>
      <main className="mx-auto w-full max-w-[var(--content-w)] flex-1 px-4 py-8">{children}</main>
      <footer className="border-t border-border font-mono text-[11px] text-fg-subtle max-sm:hidden">
        <div className="mx-auto flex h-8 max-w-[var(--content-w)] items-center gap-5 px-4">
          <span>
            <Kbd>⌘K</Kbd> command
          </span>
          <span>
            <Kbd>C</Kbd> create
          </span>
          <span>
            <Kbd>/</Kbd> search
          </span>
          <span>
            <Kbd>?</Kbd> shortcuts
          </span>
          <span className="ml-auto">synced · just now</span>
        </div>
      </footer>
    </div>
  )
}
