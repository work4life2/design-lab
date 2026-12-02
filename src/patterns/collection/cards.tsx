import { useCopy } from '../../engine/StyleProvider'
import { DeleteButton, EmptyState, LoadingState } from '../../specimen/ux'
import { AvatarStack, Card, Icon, Progress, StatusBadge, cx, statusTone } from '../../ui'
import type { CollectionProps, PatternMeta } from '../types'

export const meta: PatternMeta = {
  label: 'Card grid',
  description: 'Responsive grid of project cards: status, description, progress, members. Browse-first, visual.',
}

export default function CollectionCards({ items, loading, selectedId, onOpen, onDelete }: CollectionProps) {
  const copy = useCopy()
  if (loading) return <LoadingState shape="cards" count={6} />
  if (!items.length) return <EmptyState />
  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
      {items.map((p, i) => (
        <Card key={p.id} interactive onClick={() => onOpen(p)} className={cx('enter flex flex-col p-5', selectedId === p.id && 'ring-2 ring-primary')} style={{ ['--i' as string]: i }}>
          <div className="flex items-center gap-2">
            <span className="font-mono text-xs text-fg-subtle">{p.key}</span>
            {p.starred && <Icon name="star" className="text-warning" />}
            <span className="ml-auto">
              <StatusBadge status={p.status} />
            </span>
          </div>
          <h3 className="heading mt-3 text-lg">{p.name}</h3>
          <p className="prose-muted mt-1.5 line-clamp-2 flex-1 text-sm">{p.description}</p>
          <Progress value={p.progress} className="mt-5" tone={statusTone(p.status) === 'primary' ? 'primary' : statusTone(p.status)} />
          <div className="mt-4 flex items-center gap-3 text-xs text-fg-muted">
            <AvatarStack people={p.members} size={22} />
            <span>
              {p.tasks.done}/{p.tasks.total} {copy.ui.tasks}
            </span>
            <span className="ml-auto flex items-center gap-1">
              <Icon name="clock" /> {p.due}
            </span>
            <DeleteButton onDelete={() => onDelete(p)} />
          </div>
        </Card>
      ))}
    </div>
  )
}
