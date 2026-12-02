import { Dialog } from '../../ui'
import type { DetailProps, PatternMeta } from '../types'

export const meta: PatternMeta = {
  label: 'Centered modal',
  description: 'Details open in a focused, centered dialog; everything else is dimmed. Good for quick look-ups that return to the list.',
  mode: 'overlay',
}

export default function DetailModal({ item, onClose, children }: DetailProps) {
  return (
    <Dialog open={!!item} onClose={onClose} width={620}>
      <div className="py-2">{children}</div>
    </Dialog>
  )
}
