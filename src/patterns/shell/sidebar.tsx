import { useState } from 'react'
import { useCopy } from '../../engine/StyleProvider'
import { Avatar, BrandMark, Button, Icon, Sheet, cx } from '../../ui'
import type { PatternMeta, ShellProps } from '../types'

export const meta: PatternMeta = {
  label: 'Sidebar',
  description: 'Persistent left sidebar with workspace, nav and user; header with title + actions. Sidebar becomes a sheet on mobile.',
}

function NavList({ active, onNavigate }: Pick<ShellProps, 'active' | 'onNavigate'>) {
  const copy = useCopy()
  return (
    <nav className="flex flex-col gap-0.5">
      {copy.app.nav.map((n) => (
        <button
          key={n.id}
          type="button"
          onClick={() => onNavigate(n.id)}
          className={cx(
            'ui-label flex items-center gap-3 rounded-control px-3 py-2 text-left text-sm transition-colors',
            n.id === active ? 'bg-surface text-fg shadow-sm' : 'text-fg-muted hover:bg-surface-3 hover:text-fg',
          )}
        >
          <Icon name={n.icon} />
          <span className="flex-1">{n.label}</span>
          {'badge' in n && n.badge ? <span className="badge badge-primary">{n.badge}</span> : null}
        </button>
      ))}
    </nav>
  )
}

export default function ShellSidebar({ active, onNavigate, title, actions, children }: ShellProps) {
  const copy = useCopy()
  const [open, setOpen] = useState(false)
  const side = (
    <div className="flex h-full flex-col gap-6 p-4">
      <div className="flex items-center justify-between px-1">
        <BrandMark size={26} />
      </div>
      <div className="rounded-control border border-border bg-surface px-3 py-2 text-xs">
        <div className="text-fg-subtle">Workspace</div>
        <div className="font-semibold">{copy.app.workspace}</div>
      </div>
      <NavList
        active={active}
        onNavigate={(id) => {
          onNavigate(id)
          setOpen(false)
        }}
      />
      <div className="mt-auto flex items-center gap-3 px-1 text-sm">
        <Avatar person={copy.app.user} size={30} />
        <div className="min-w-0">
          <div className="truncate font-medium">{copy.app.user.name}</div>
          <div className="truncate text-xs text-fg-subtle">{copy.app.workspace}</div>
        </div>
      </div>
    </div>
  )
  return (
    <div className="flex min-h-dvh">
      <aside className="sticky top-0 hidden h-dvh w-64 shrink-0 border-r border-border bg-surface-2 lg:block">{side}</aside>
      <Sheet open={open} onClose={() => setOpen(false)} width={288}>
        {side}
      </Sheet>
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-20 flex h-16 items-center gap-3 border-b border-border px-4 sm:px-8" style={{ background: 'color-mix(in oklab, var(--color-bg) 85%, transparent)', backdropFilter: 'blur(10px)' }}>
          <Button className="lg:hidden" variant="ghost" iconOnly icon="menu" aria-label="Menu" onClick={() => setOpen(true)} />
          <h1 className="heading truncate text-xl">{title}</h1>
          <div className="ml-auto flex items-center gap-2">{actions}</div>
        </header>
        <main className="w-full max-w-[var(--content-w)] flex-1 px-4 py-8 sm:px-8">{children}</main>
      </div>
    </div>
  )
}
