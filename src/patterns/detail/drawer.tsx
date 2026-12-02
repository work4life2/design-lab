import { useCopy } from '../../engine/StyleProvider'
import { Button, Sheet } from '../../ui'
import type { DetailProps, PatternMeta } from '../types'

export const meta: PatternMeta = {
  label: 'Side drawer',
  description: 'Details slide in from the right over the list; list context stays visible behind a scrim. Full-screen on mobile.',
  mode: 'overlay',
}

export default function DetailDrawer({ item, onClose, children }: DetailProps) {
  const copy = useCopy()
  return (
    <Sheet open={!!item} onClose={onClose} width={480}>
      <div className="sticky top-0 z-10 flex items-center justify-between border-b border-border bg-surface px-6 py-3">
        <span className="font-mono text-xs text-fg-muted">{item?.key}</span>
        <Button variant="ghost" size="sm" iconOnly icon="x" aria-label={copy.ui.close} onClick={onClose} />
      </div>
      <div className="p-6">{children}</div>
    </Sheet>
  )
}
