import { useCopy } from '../../engine/StyleProvider'
import { Icon } from '../../ui'
import type { FeedbackProps, PatternMeta } from '../types'

export const meta: PatternMeta = {
  label: 'Inline banners',
  description: 'Notices appear as banners at the top of the content, in the reading flow — calm, nothing floats over the UI.',
  placement: 'inline',
}

const S = {
  success: { icon: 'success', bg: 'var(--color-success-soft)', fg: 'var(--color-success)' },
  info: { icon: 'info', bg: 'var(--color-primary-soft)', fg: 'var(--color-primary-soft-fg)' },
  warning: { icon: 'warning', bg: 'var(--color-warning-soft)', fg: 'var(--color-warning)' },
  danger: { icon: 'error', bg: 'var(--color-danger-soft)', fg: 'var(--color-danger)' },
} as const

export default function FeedbackInline({ items, dismiss }: FeedbackProps) {
  const copy = useCopy()
  if (!items.length) return null
  return (
    <div className="mb-6 space-y-2">
      {items.map((n) => (
        <div key={n.id} role="status" className="flex items-center gap-3 rounded-control px-4 py-3 text-sm" style={{ background: S[n.kind].bg, borderLeft: `3px solid ${S[n.kind].fg}`, animation: 'lab-fade var(--dur-2) var(--ease)' }}>
          <Icon name={S[n.kind].icon} className="text-lg" />
          <span className="font-semibold">{n.title}</span>
          {n.body && <span className="prose-muted max-sm:hidden">{n.body}</span>}
          <span className="ml-auto flex items-center gap-3">
            {n.action && (
              <button
                type="button"
                className="font-semibold underline underline-offset-2"
                onClick={() => {
                  n.action!.onClick()
                  dismiss(n.id)
                }}
              >
                {n.action.label}
              </button>
            )}
            <button type="button" aria-label={copy.ui.close} onClick={() => dismiss(n.id)} className="opacity-60 hover:opacity-100">
              <Icon name="x" />
            </button>
          </span>
        </div>
      ))}
    </div>
  )
}
