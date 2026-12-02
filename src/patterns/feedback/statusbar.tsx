import { cx } from '../../ui'
import type { FeedbackProps, PatternMeta } from '../types'

export const meta: PatternMeta = {
  label: 'Status bar',
  description: 'A fixed, mono status line at the bottom edge (IDE / terminal style). The latest notice shows inline with a count; nothing pops up.',
  placement: 'overlay',
}

const DOT = { success: 'bg-success', info: 'bg-primary', warning: 'bg-warning', danger: 'bg-danger' } as const

export default function FeedbackStatusbar({ items, dismiss }: FeedbackProps) {
  const last = items[items.length - 1]
  return (
    <div className="fixed inset-x-0 bottom-0 z-[60] flex h-7 items-center gap-3 border-t border-border bg-surface-2 px-3 font-mono text-[11px] text-fg-muted">
      <span className={cx('size-2 rounded-full', last ? DOT[last.kind] : 'bg-success')} />
      {last ? (
        <span key={last.id} className="flex min-w-0 items-center gap-2 text-fg" style={{ animation: 'lab-fade var(--dur-1) var(--ease)' }}>
          <span className="truncate">{last.title}</span>
          {last.body && <span className="truncate text-fg-muted max-sm:hidden">— {last.body}</span>}
          {last.action && (
            <button
              type="button"
              className="text-primary underline"
              onClick={() => {
                last.action!.onClick()
                dismiss(last.id)
              }}
            >
              [{last.action.label}]
            </button>
          )}
        </span>
      ) : (
        <span>ready</span>
      )}
      <span className="ml-auto">{items.length ? `${items.length} event${items.length > 1 ? 's' : ''}` : ''}</span>
      <span>UTF-8</span>
      <span>main</span>
    </div>
  )
}
