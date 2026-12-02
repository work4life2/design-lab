import { useCopy } from '../../engine/StyleProvider'
import { DeleteButton, EmptyState, LoadingState } from '../../specimen/ux'
import { AvatarStack, Icon, cx } from '../../ui'
import type { CollectionProps, PatternMeta } from '../types'
import type { Status } from '../../specimen/fixture'

export const meta: PatternMeta = {
  label: 'Grouped list',
  description: 'Rows grouped under status headings with counts — triage-oriented, like an inbox. One line per item, metadata right-aligned, chevron to open.',
}

const ORDER: Status[] = ['off-track', 'at-risk', 'on-track', 'done']
const DOT: Record<Status, string> = { 'off-track': 'bg-danger', 'at-risk': 'bg-warning', 'on-track': 'bg-success', done: 'bg-primary' }

export default function CollectionGroupedList({ items, loading, selectedId, onOpen, onDelete }: CollectionProps) {
  const copy = useCopy()
  if (loading) return <LoadingState shape="list" count={6} />
  if (!items.length) return <EmptyState />
  let i = 0
  return (
    <div className="space-y-8">
      {ORDER.map((st) => {
        const group = items.filter((p) => p.status === st)
        if (!group.length) return null
        return (
          <section key={st}>
            <h3 className="mb-2 flex items-center gap-2 text-xs font-semibold text-fg-muted">
              <span className={cx('size-2 rounded-full', DOT[st])} />
              <span className="ui-label">{copy.status[st]}</span>
              <span className="font-mono font-normal text-fg-subtle">{group.length}</span>
            </h3>
            <ul className="divide-y divide-border border-y border-border">
              {group.map((p) => (
                <li
                  key={p.id}
                  onClick={() => onOpen(p)}
                  className={cx('group enter flex cursor-pointer items-center gap-4 px-2 py-3 hover:bg-surface-2', selectedId === p.id && 'bg-surface-2')}
                  style={{ ['--i' as string]: i++ }}
                >
                  <span className="w-10 shrink-0 font-mono text-xs text-fg-subtle">{p.key}</span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate font-medium">{p.name}</span>
                    <span className="block truncate text-xs text-fg-muted sm:hidden">
                      {p.due} · {p.progress}%
                    </span>
                  </span>
                  <span className="hidden font-mono text-xs text-fg-muted sm:inline">{p.progress}%</span>
                  <span className="hidden w-16 text-right text-xs text-fg-muted md:inline">{p.due}</span>
                  <span className="hidden md:inline">
                    <AvatarStack people={p.members} size={22} />
                  </span>
                  <span className="opacity-0 group-hover:opacity-100 max-sm:hidden">
                    <DeleteButton onDelete={() => onDelete(p)} />
                  </span>
                  <Icon name="caretRight" className="text-fg-subtle" />
                </li>
              ))}
            </ul>
          </section>
        )
      })}
    </div>
  )
}
