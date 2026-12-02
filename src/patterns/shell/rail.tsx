import { useCopy } from '../../engine/StyleProvider'
import { Avatar, BrandMark, Icon, cx } from '../../ui'
import type { PatternMeta, ShellProps } from '../types'

export const meta: PatternMeta = {
  label: 'Icon rail',
  description: 'A slim 76px rail of icons with tiny labels; maximizes canvas for content. Becomes a bottom tab bar on mobile.',
}

export default function ShellRail({ active, onNavigate, title, actions, children }: ShellProps) {
  const copy = useCopy()
  const items = copy.app.nav
  return (
    <div className="min-h-dvh sm:pl-[76px]">
      <aside className="fixed inset-y-0 left-0 z-20 hidden w-[76px] flex-col items-center gap-2 border-r border-border bg-surface py-4 sm:flex">
        <BrandMark size={30} withName={false} />
        <nav className="mt-4 flex flex-col gap-1">
          {items.map((n) => (
            <button
              key={n.id}
              type="button"
              title={n.label}
              onClick={() => onNavigate(n.id)}
              className={cx('relative flex w-16 flex-col items-center gap-1 rounded-control py-2 text-[10px] transition-colors', n.id === active ? 'bg-primary-soft text-primary-soft-fg' : 'text-fg-muted hover:bg-surface-2 hover:text-fg')}
            >
              <Icon name={n.icon} className="text-xl" />
              <span className="ui-label max-w-full truncate px-1">{n.label}</span>
              {'badge' in n && n.badge ? <span className="absolute top-1 right-3 size-2 rounded-full bg-danger" /> : null}
            </button>
          ))}
        </nav>
        <div className="mt-auto">
          <Avatar person={copy.app.user} size={32} />
        </div>
      </aside>
      <header className="sticky top-0 z-10 flex h-16 items-center gap-3 border-b border-border px-4 sm:px-8" style={{ background: 'color-mix(in oklab, var(--color-bg) 85%, transparent)', backdropFilter: 'blur(10px)' }}>
        <span className="sm:hidden">
          <BrandMark size={24} withName={false} />
        </span>
        <h1 className="heading truncate text-xl">{title}</h1>
        <div className="ml-auto flex items-center gap-2">{actions}</div>
      </header>
      <main className="px-4 py-8 pb-24 sm:px-8 sm:pb-8">{children}</main>
      <nav className="fixed inset-x-0 bottom-0 z-20 flex border-t border-border bg-surface sm:hidden">
        {items.slice(0, 5).map((n) => (
          <button key={n.id} type="button" onClick={() => onNavigate(n.id)} className={cx('flex flex-1 flex-col items-center gap-0.5 py-2 text-[10px]', n.id === active ? 'text-primary' : 'text-fg-muted')}>
            <Icon name={n.icon} className="text-xl" />
            {n.label}
          </button>
        ))}
      </nav>
    </div>
  )
}
