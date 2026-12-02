import { useCopy } from '../../engine/StyleProvider'
import { Avatar, Icon, cx } from '../../ui'
import type { PatternMeta, ShellProps } from '../types'

export const meta: PatternMeta = {
  label: 'Mobile-first tab bar',
  description: 'Native-app model on every screen size: large collapsing title, content in a centered column, floating bottom tab bar. For consumer apps and PWAs.',
}

export default function ShellTabbar({ active, onNavigate, title, actions, children }: ShellProps) {
  const copy = useCopy()
  const items = copy.app.nav.slice(0, 5)
  return (
    <div className="mx-auto min-h-dvh max-w-3xl pb-28">
      <header className="sticky top-0 z-20 px-5 pt-5 pb-3" style={{ background: 'color-mix(in oklab, var(--color-bg) 88%, transparent)', backdropFilter: 'blur(14px)' }}>
        <div className="flex items-center gap-3">
          <Avatar person={copy.app.user} size={34} />
          <div className="min-w-0 text-xs text-fg-muted">
            <div>{copy.app.workspace}</div>
          </div>
          <div className="ml-auto flex items-center gap-2">{actions}</div>
        </div>
        <h1 className="display mt-4 text-4xl">{title}</h1>
      </header>
      <main className="px-5 pt-2">{children}</main>
      <nav
        className="fixed bottom-4 left-1/2 z-30 flex w-[min(440px,calc(100vw-24px))] -translate-x-1/2 items-center justify-around border border-border p-1.5 shadow-lg"
        style={{ borderRadius: 'max(var(--radius-card), 20px)', background: 'color-mix(in oklab, var(--color-surface) 85%, transparent)', backdropFilter: 'blur(16px)' }}
      >
        {items.map((n) => {
          const on = n.id === active
          return (
            <button
              key={n.id}
              type="button"
              onClick={() => onNavigate(n.id)}
              className={cx('relative flex flex-1 flex-col items-center gap-0.5 py-1.5 text-[11px] transition-colors', on ? 'text-primary' : 'text-fg-muted')}
              style={on ? { background: 'var(--color-primary-soft)', borderRadius: 'max(var(--radius-control), 14px)' } : undefined}
            >
              <Icon name={n.icon} className="text-[22px]" />
              <span className="ui-label">{n.label}</span>
              {'badge' in n && n.badge ? <span className="absolute top-1 right-[30%] grid size-4 place-items-center rounded-full bg-danger text-[9px] text-white">{n.badge}</span> : null}
            </button>
          )
        })}
      </nav>
    </div>
  )
}
