import { useState } from 'react'
import { useCopy } from '../../engine/StyleProvider'
import { DeleteButton, EmptyState, LoadingState } from '../../specimen/ux'
import { Avatar, Icon, Progress, StatusBadge, cx, statusTone } from '../../ui'
import type { CollectionProps, PatternMeta } from '../types'
import type { Project } from '../../specimen/fixture'

export const meta: PatternMeta = {
  label: 'Data table',
  description: 'Dense, sortable table with tabular numbers, inline progress and hover-revealed row actions. Scan-and-compare first. Columns collapse on mobile.',
}

type Key = 'name' | 'status' | 'progress' | 'due'

export default function CollectionTable({ items, loading, selectedId, onOpen, onDelete }: CollectionProps) {
  const copy = useCopy()
  const [sort, setSort] = useState<{ k: Key; dir: 1 | -1 }>({ k: 'progress', dir: -1 })
  if (loading) return <LoadingState shape="rows" count={7} />
  if (!items.length) return <EmptyState />
  const sorted = [...items].sort((a: Project, b: Project) => {
    const va = a[sort.k]
    const vb = b[sort.k]
    return (va > vb ? 1 : va < vb ? -1 : 0) * sort.dir
  })
  const H = ({ k, children, className }: { k: Key; children: React.ReactNode; className?: string }) => (
    <th className={cx('px-3 py-2.5 text-left font-medium', className)}>
      <button type="button" className="ui-label inline-flex items-center gap-1 hover:text-fg" onClick={() => setSort((s) => ({ k, dir: s.k === k ? (-s.dir as 1 | -1) : 1 }))}>
        {children}
        {sort.k === k && <Icon name={sort.dir === 1 ? 'caretDown' : 'caretDown'} className={sort.dir === 1 ? '' : 'rotate-180'} />}
      </button>
    </th>
  )
  return (
    <div className="card overflow-x-auto border border-border">
      <table className="w-full border-collapse text-sm" style={{ fontVariantNumeric: 'tabular-nums' }}>
        <thead className="border-b border-border bg-surface-2 text-xs text-fg-muted">
          <tr>
            <th className="w-16 px-3 py-2.5 text-left font-medium max-md:hidden">ID</th>
            <H k="name">{copy.ui.overview}</H>
            <H k="status">Status</H>
            <th className="px-3 py-2.5 text-left font-medium max-lg:hidden">{copy.ui.owner}</th>
            <H k="progress" className="max-sm:hidden">
              {copy.ui.progress}
            </H>
            <H k="due" className="max-md:hidden">
              {copy.ui.due}
            </H>
            <th className="w-10" />
          </tr>
        </thead>
        <tbody>
          {sorted.map((p, i) => (
            <tr
              key={p.id}
              onClick={() => onOpen(p)}
              className={cx('group enter cursor-pointer border-b border-border last:border-0 hover:bg-surface-2', selectedId === p.id && 'bg-primary-soft hover:bg-primary-soft')}
              style={{ ['--i' as string]: i }}
            >
              <td className="px-3 py-2.5 font-mono text-xs text-fg-subtle max-md:hidden">{p.key}</td>
              <td className="max-w-[320px] px-3 py-2.5">
                <div className="flex items-center gap-1.5 font-medium">
                  {p.starred && <Icon name="star" className="shrink-0 text-warning" />}
                  <span className="truncate">{p.name}</span>
                </div>
                <div className="truncate text-xs text-fg-muted">{p.description}</div>
              </td>
              <td className="px-3 py-2.5">
                <StatusBadge status={p.status} />
              </td>
              <td className="px-3 py-2.5 max-lg:hidden">
                <span className="flex items-center gap-2 whitespace-nowrap">
                  <Avatar person={p.owner} size={22} /> {p.owner.name}
                </span>
              </td>
              <td className="px-3 py-2.5 max-sm:hidden">
                <div className="flex items-center gap-2.5">
                  <Progress value={p.progress} className="w-24" tone={statusTone(p.status) === 'primary' ? 'primary' : statusTone(p.status)} />
                  <span className="w-9 text-right font-mono text-xs">{p.progress}%</span>
                </div>
              </td>
              <td className="px-3 py-2.5 whitespace-nowrap text-fg-muted max-md:hidden">{p.due}</td>
              <td className="px-2 py-2.5 opacity-0 transition-opacity group-hover:opacity-100 max-sm:opacity-100">
                <DeleteButton onDelete={() => onDelete(p)} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
