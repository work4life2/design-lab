import { useEffect, useState } from 'react'
import { useCopy } from '../../engine/StyleProvider'
import { Button, Card, Icon, Sheet } from '../../ui'
import type { DetailProps, PatternMeta } from '../types'

export const meta: PatternMeta = {
  label: 'Split pane',
  description: 'Master–detail: a persistent pane beside the list shows the selection (with an empty hint when none). Mail-client style. Falls back to a full-height sheet below 1024px.',
  mode: 'inline',
}

function useWide() {
  const q = '(min-width: 1024px)'
  const [wide, setWide] = useState(() => matchMedia(q).matches)
  useEffect(() => {
    const m = matchMedia(q)
    const h = () => setWide(m.matches)
    m.addEventListener('change', h)
    return () => m.removeEventListener('change', h)
  }, [])
  return wide
}

export default function DetailSplit({ item, onClose, children }: DetailProps) {
  const copy = useCopy()
  const wide = useWide()
  if (!wide) {
    return (
      <Sheet open={!!item} onClose={onClose} width={9999}>
        <div className="p-5">
          <Button variant="ghost" icon="left" onClick={onClose}>
            {copy.ui.back}
          </Button>
          <div className="mt-4">{children}</div>
        </div>
      </Sheet>
    )
  }
  return (
    <Card className="sticky top-24 max-h-[calc(100dvh-120px)] overflow-auto border border-border p-6">
      {item ? (
        <div key={item.id} className="enter">
          <div className="-mt-2 -mr-2 flex justify-end">
            <Button variant="ghost" size="sm" iconOnly icon="x" aria-label={copy.ui.close} onClick={onClose} />
          </div>
          {children}
        </div>
      ) : (
        <div className="flex flex-col items-center gap-3 py-24 text-center text-sm text-fg-subtle">
          <Icon name="sidebar" className="text-3xl" />
          {copy.ui.selectHint}
        </div>
      )}
    </Card>
  )
}
