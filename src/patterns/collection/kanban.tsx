import { useCopy } from '../../engine/StyleProvider'
import { DeleteButton, EmptyState, LoadingState } from '../../specimen/ux'
import { Avatar, Card, Progress, cx, statusTone } from '../../ui'
import type { CollectionProps, PatternMeta } from '../types'
import type { Status } from '../../specimen/fixture'

export const meta: PatternMeta = {
  label: 'Kanban board',
  description: 'Columns by status with compact cards; spatial, workflow-oriented. Columns scroll horizontally on small screens.',
}

const ORDER: Status[] = ['on-track', 'at-risk', 'off-track', 'done']

export default function CollectionKanban({ items, loading, selectedId, onOpen, onDelete }: CollectionProps) {
  const copy = useCopy()
  if (loading) return <LoadingState shape="cards" count={4} />
  if (!items.length) return <EmptyState />
  return (
    <div className="-mx-4 flex snap-x gap-4 overflow-x-auto px-4 pb-4">
      {ORDER.map((st) => {
        const col = items.filter((p) => p.status === st)
        return (
          <div key={st} className="flex w-72 shrink-0 snap-start flex-col rounded-card bg-surface-2 p-2.5">
            <div className="flex items-center justify-between px-1.5 pt-1 pb-3 text-sm font-semibold">
              <span className="ui-label">{copy.status[st]}</span>
              <span className="font-mono text-xs text-fg-subtle">{col.length}</span>
            </div>
            <div className="flex flex-col gap-2.5">
              {col.map((p, i) => (
                <Card key={p.id} interactive onClick={() => onOpen(p)} className={cx('enter p-3.5', selectedId === p.id && 'ring-2 ring-primary')} style={{ ['--i' as string]: i }}>
                  <div className="flex items-start justify-between gap-2">
                    <span className="text-sm font-medium">{p.name}</span>
                    <DeleteButton onDelete={() => onDelete(p)} />
                  </div>
                  <Progress value={p.progress} className="mt-3" tone={statusTone(p.status) === 'primary' ? 'primary' : statusTone(p.status)} />
                  <div className="mt-3 flex items-center gap-2 text-xs text-fg-muted">
                    <span className="font-mono">{p.key}</span>
                    <span>· {p.due}</span>
                    <span className="ml-auto">
                      <Avatar person={p.owner} size={20} />
                    </span>
                  </div>
                </Card>
              ))}
              {!col.length && <div className="rounded-control border border-dashed border-border-strong p-4 text-center text-xs text-fg-subtle">—</div>}
            </div>
          </div>
        )
      })}
    </div>
  )
}
