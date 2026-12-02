import { useCopy } from '../../engine/StyleProvider'
import { Button } from '../../ui'
import type { DetailProps, PatternMeta } from '../types'

export const meta: PatternMeta = {
  label: 'Full page',
  description: 'Opening an item replaces the list with a dedicated page and a back control — classic drill-down navigation, best on mobile and for rich detail.',
  mode: 'replace',
}

export default function DetailPage({ item, onClose, children }: DetailProps) {
  const copy = useCopy()
  if (!item) return null
  return (
    <div className="enter mx-auto max-w-3xl">
      <Button variant="ghost" icon="left" onClick={onClose} className="-ml-3">
        {copy.ui.back}
      </Button>
      <div className="mt-6">{children}</div>
    </div>
  )
}
