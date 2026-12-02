import { useCopy } from '../engine/StyleProvider'
import { Avatar, Icon, Progress, StatusBadge, cx, statusTone } from '../ui'

/** A live, token-driven "product screenshot" for heroes. Always matches the active style. */
export function ProductVisual({ className, compact }: { className?: string; compact?: boolean }) {
  const copy = useCopy()
  const rows = copy.projects.slice(0, compact ? 3 : 5)
  return (
    <div className={cx('card overflow-hidden text-left', className)} style={{ boxShadow: 'var(--shadow-lg)' }} aria-hidden>
      <div className="flex items-center gap-1.5 border-b border-border bg-surface-2 px-4 py-2.5">
        <span className="size-2.5 rounded-full bg-border-strong" />
        <span className="size-2.5 rounded-full bg-border-strong" />
        <span className="size-2.5 rounded-full bg-border-strong" />
        <span className="ml-3 font-mono text-[11px] text-fg-subtle">kestrel.app/{copy.app.workspace.toLowerCase().replace(/\s/g, '-')}</span>
      </div>
      <div className="flex">
        {!compact && (
          <div className="hidden w-40 shrink-0 space-y-1 border-r border-border bg-surface-2 p-3 sm:block">
            {copy.app.nav.slice(0, 5).map((n, i) => (
              <div key={n.id} className={cx('flex items-center gap-2 rounded-control px-2 py-1.5 text-xs', i === 1 ? 'bg-surface text-fg shadow-sm' : 'text-fg-muted')}>
                <Icon name={n.icon} /> {n.label}
              </div>
            ))}
          </div>
        )}
        <div className="min-w-0 flex-1 p-4">
          <div className="mb-3 grid grid-cols-3 gap-2">
            {copy.app.metrics.slice(0, 3).map((m) => (
              <div key={m.label} className="rounded-control border border-border bg-surface p-2.5">
                <div className="truncate text-[10px] text-fg-muted">{m.label}</div>
                <div className="heading mt-0.5 text-lg">{m.value}</div>
              </div>
            ))}
          </div>
          <div className="divide-y divide-border">
            {rows.map((p) => (
              <div key={p.id} className="flex items-center gap-3 py-2">
                <Avatar person={p.owner} size={20} />
                <span className="min-w-0 flex-1 truncate text-xs font-medium">{p.name}</span>
                <span className="hidden sm:inline">
                  <StatusBadge status={p.status} />
                </span>
                <Progress value={p.progress} className="w-16" tone={statusTone(p.status) === 'primary' ? 'primary' : statusTone(p.status)} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
