import { useCopy } from '../../engine/StyleProvider'
import { Icon, cx } from '../../ui'
import type { FeedbackProps, PatternMeta } from '../types'

export const meta: PatternMeta = {
  label: 'Toast stack',
  description: 'Floating cards bottom-right (top on mobile), auto-dismiss, optional action button.',
  placement: 'overlay',
}

const ICON = { success: 'success', info: 'info', warning: 'warning', danger: 'error' } as const
// full class names so Tailwind can see them
const TONE = { success: 'text-success', info: 'text-primary', warning: 'text-warning', danger: 'text-danger' } as const

export default function FeedbackToast({ items, dismiss }: FeedbackProps) {
  const copy = useCopy()
  return (
    <div className="pointer-events-none fixed right-4 bottom-4 z-[60] flex w-[min(380px,calc(100vw-32px))] flex-col gap-2 max-sm:top-4 max-sm:bottom-auto">
      {items.map((n) => (
        <div key={n.id} role="status" className="floating pointer-events-auto flex items-start gap-3 p-4" style={{ animation: 'lab-slide-up var(--dur-2) var(--ease)' }}>
          <Icon name={ICON[n.kind]} className={cx('mt-0.5 text-lg', TONE[n.kind])} />
          <div className="min-w-0 flex-1">
            <div className="text-sm font-semibold">{n.title}</div>
            {n.body && <div className="prose-muted mt-0.5 text-sm">{n.body}</div>}
          </div>
          {n.action && (
            <button
              type="button"
              className="text-sm font-semibold text-primary"
              onClick={() => {
                n.action!.onClick()
                dismiss(n.id)
              }}
            >
              {n.action.label}
            </button>
          )}
          <button type="button" aria-label={copy.ui.close} className="text-fg-subtle hover:text-fg" onClick={() => dismiss(n.id)}>
            <Icon name="x" />
          </button>
        </div>
      ))}
    </div>
  )
}
