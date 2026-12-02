import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import * as P from '@phosphor-icons/react'
import { Slot, useCopy, usePatternMeta, useStyle } from '../engine/StyleProvider'
import type { Notice } from '../patterns/types'
import type { FieldDef, FieldGroup, Project } from './fixture'
import { Avatar, AvatarStack, Badge, Button, Checkbox, Dialog, Icon, Input, Kbd, Progress, Segmented, Select, Skeleton, Spinner, StatusBadge, Switch, Textarea, cx, statusTone } from '../ui'

/**
 * Shared UX behaviors. Patterns call these instead of re-implementing interaction rules, so a
 * style's `ux` settings (confirm / loading / empty / primaryAction / feedback) apply everywhere.
 */

/* ───────────── feedback ───────────── */

type NotifyFn = (n: Omit<Notice, 'id'>) => void
const FeedbackCtx = createContext<{ items: Notice[]; notify: NotifyFn; dismiss: (id: number) => void } | null>(null)
export const useNotify = () => useContext(FeedbackCtx)!.notify

export function FeedbackProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<Notice[]>([])
  const seq = useRef(1)
  const dismiss = useCallback((id: number) => setItems((xs) => xs.filter((x) => x.id !== id)), [])
  const notify = useCallback<NotifyFn>(
    (n) => {
      const id = seq.current++
      setItems((xs) => [...xs.slice(-3), { ...n, id }])
      setTimeout(() => dismiss(id), n.action ? 6000 : 4200)
    },
    [dismiss],
  )
  const meta = usePatternMeta('feedback')
  return (
    <FeedbackCtx.Provider value={{ items, notify, dismiss }}>
      {children}
      {meta?.placement !== 'inline' && <Slot name="feedback" items={items} dismiss={dismiss} />}
    </FeedbackCtx.Provider>
  )
}

/** Place at the top of page content. Renders only when the active feedback pattern is inline. */
export function FeedbackOutlet() {
  const ctx = useContext(FeedbackCtx)!
  const meta = usePatternMeta('feedback')
  if (meta?.placement !== 'inline') return null
  return <Slot name="feedback" items={ctx.items} dismiss={ctx.dismiss} />
}

/* ───────────── destructive actions (style.ux.confirm) ───────────── */

export function DeleteButton({ onDelete, label, size = 'sm', iconOnly = true }: { onDelete: () => (() => void) | void; label?: string; size?: 'sm' | 'md'; iconOnly?: boolean }) {
  const { style } = useStyle()
  const copy = useCopy()
  const notify = useNotify()
  const [open, setOpen] = useState(false)
  const [armed, setArmed] = useState(false)
  useEffect(() => {
    if (!armed) return
    const t = setTimeout(() => setArmed(false), 3000)
    return () => clearTimeout(t)
  }, [armed])

  const run = () => {
    const undo = onDelete()
    if (style.ux.confirm === 'undo' && undo) notify({ kind: 'info', title: copy.ui.deleted, action: { label: copy.ui.undo, onClick: undo } })
    else notify({ kind: 'success', title: copy.ui.deleted })
  }
  const stop = (e: React.MouseEvent) => e.stopPropagation()

  if (style.ux.confirm === 'inline') {
    return (
      <span onClick={stop}>
        {armed ? (
          <Button variant="danger" size={size} icon="trash" onClick={run}>
            {copy.ui.reallyDelete}
          </Button>
        ) : (
          <Button variant="ghost" size={size} icon="trash" iconOnly={iconOnly} aria-label={copy.ui.delete} onClick={() => setArmed(true)}>
            {label ?? copy.ui.delete}
          </Button>
        )}
      </span>
    )
  }
  return (
    <span onClick={stop}>
      <Button variant="ghost" size={size} icon="trash" iconOnly={iconOnly} aria-label={copy.ui.delete} onClick={() => (style.ux.confirm === 'modal' ? setOpen(true) : run())}>
        {label ?? copy.ui.delete}
      </Button>
      <Dialog
        open={open}
        onClose={() => setOpen(false)}
        title={copy.ui.deleteConfirmTitle}
        footer={
          <>
            <Button variant="secondary" onClick={() => setOpen(false)}>
              {copy.ui.cancel}
            </Button>
            <Button
              variant="danger"
              onClick={() => {
                setOpen(false)
                run()
              }}
            >
              {copy.ui.confirm}
            </Button>
          </>
        }
      >
        <p className="prose-muted text-sm">{copy.ui.deleteConfirmBody}</p>
      </Dialog>
    </span>
  )
}

/* ───────────── empty states (style.ux.empty) ───────────── */

export function EmptyState({ action }: { action?: ReactNode }) {
  const { style } = useStyle()
  const copy = useCopy()
  const kind = style.ux.empty
  if (kind === 'minimal') {
    return (
      <div className="enter py-10 text-sm text-fg-muted">
        <span className="text-fg">{copy.ui.emptyTitle}.</span> {copy.ui.emptyBody}
      </div>
    )
  }
  if (kind === 'instructional') {
    return (
      <div className="enter mx-auto max-w-md py-12">
        <div className="heading text-xl">{copy.ui.emptyTitle}</div>
        <p className="prose-muted mt-2 text-sm">{copy.ui.emptyBody}</p>
        <ol className="mt-6 space-y-3">
          {copy.ui.emptySteps.map((s, i) => (
            <li key={s} className="flex items-center gap-3 text-sm">
              <span className="grid size-7 place-items-center rounded-full border border-border-strong font-mono text-xs">{i + 1}</span>
              {s}
            </li>
          ))}
        </ol>
        {action && <div className="mt-6">{action}</div>}
      </div>
    )
  }
  return (
    <div className="enter mx-auto flex max-w-sm flex-col items-center py-14 text-center">
      <svg viewBox="0 0 160 110" className="mb-6 w-40" aria-hidden>
        <rect x="18" y="26" width="124" height="74" rx="10" fill="var(--color-surface-2)" stroke="var(--color-border-strong)" strokeWidth="1.5" />
        <rect x="34" y="12" width="92" height="22" rx="6" fill="var(--color-surface)" stroke="var(--color-border-strong)" strokeWidth="1.5" />
        <rect x="40" y="48" width="56" height="7" rx="3.5" fill="var(--color-border)" />
        <rect x="40" y="62" width="80" height="7" rx="3.5" fill="var(--color-border)" />
        <circle cx="122" cy="78" r="16" fill="var(--color-primary-soft)" stroke="var(--color-primary)" strokeWidth="1.5" />
        <path d="M115 78 l5 5 l9 -10" stroke="var(--color-primary)" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <div className="heading text-xl">{copy.ui.emptyTitle}</div>
      <p className="prose-muted mt-2 text-sm">{copy.ui.emptyBody}</p>
      {action && <div className="mt-6">{action}</div>}
    </div>
  )
}

/* ───────────── loading (style.ux.loading) ───────────── */

export function LoadingState({ shape = 'rows', count = 4 }: { shape?: 'rows' | 'cards' | 'list'; count?: number }) {
  const { style } = useStyle()
  const copy = useCopy()
  if (style.ux.loading === 'spinner') {
    return (
      <div className="flex items-center justify-center gap-3 py-16 text-sm text-fg-muted">
        <Spinner /> {copy.ui.loading}
      </div>
    )
  }
  const progressive = style.ux.loading === 'progressive'
  const n = progressive ? 2 : count
  return (
    <div aria-busy>
      {progressive && (
        <div className="relative mb-4 h-0.5 overflow-hidden bg-surface-3">
          <div className="absolute inset-y-0 w-1/3 bg-primary" style={{ animation: 'lab-indeterminate 1.1s var(--ease) infinite' }} />
          <style>{'@keyframes lab-indeterminate{from{left:-33%}to{left:100%}}'}</style>
        </div>
      )}
      {shape === 'cards' ? (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {Array.from({ length: n }, (_, i) => (
            <div key={i} className="card space-y-3 p-5" style={{ opacity: progressive ? 0.5 : 1 }}>
              <Skeleton className="h-4 w-2/3" />
              <Skeleton className="h-3 w-full" />
              <Skeleton className="h-3 w-4/5" />
              <Skeleton className="mt-4 h-1.5 w-full" />
            </div>
          ))}
        </div>
      ) : (
        <div className="space-y-2">
          {Array.from({ length: n }, (_, i) => (
            <div key={i} className="flex items-center gap-4 py-2.5" style={{ opacity: progressive ? 0.5 : 1 }}>
              <Skeleton className="size-8 rounded-full" />
              <Skeleton className="h-3.5 flex-1" />
              <Skeleton className="h-3.5 w-20" />
              {shape === 'rows' && <Skeleton className="h-3.5 w-28" />}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

/* ───────────── primary action (style.ux.primaryAction) ───────────── */

export function CommandTrigger({ onOpen }: { onOpen: () => void }) {
  const copy = useCopy()
  return (
    <button type="button" onClick={onOpen} className="input flex w-56 items-center gap-2 text-left text-fg-subtle max-sm:w-auto" style={{ minHeight: 'calc(var(--control-h) * 0.85)' }}>
      <Icon name="search" />
      <span className="flex-1 truncate max-sm:hidden">{copy.ui.search}</span>
      <Kbd>⌘K</Kbd>
    </button>
  )
}

export function CommandPalette({ open, onClose, onRun }: { open: boolean; onClose: () => void; onRun: (i: number) => void }) {
  const copy = useCopy()
  const [q, setQ] = useState('')
  const [sel, setSel] = useState(0)
  const items = copy.ui.commands.map((c, i) => ({ c, i })).filter(({ c }) => c.toLowerCase().includes(q.toLowerCase()))
  useEffect(() => {
    setSel(0)
  }, [q, open])
  if (!open) return null
  return createPortal(
    <>
      <div className="overlay" onClick={onClose} />
      <div className="floating fixed top-[18vh] left-1/2 z-50 w-[calc(100vw-32px)] max-w-lg -translate-x-1/2 overflow-hidden" style={{ animation: 'lab-scale var(--dur-2) var(--ease)' }}>
        <div className="flex items-center gap-3 border-b border-border px-4">
          <Icon name="command" className="text-fg-muted" />
          <input
            autoFocus
            value={q}
            onChange={(e) => setQ(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Escape') onClose()
              if (e.key === 'ArrowDown') setSel((s) => Math.min(s + 1, items.length - 1))
              if (e.key === 'ArrowUp') setSel((s) => Math.max(s - 1, 0))
              if (e.key === 'Enter' && items[sel]) onRun(items[sel].i)
            }}
            placeholder={copy.ui.command}
            className="h-14 flex-1 bg-transparent text-base outline-none placeholder:text-fg-subtle"
          />
          <Kbd>esc</Kbd>
        </div>
        <ul className="p-2">
          {items.map(({ c, i }, idx) => (
            <li key={c}>
              <button
                type="button"
                onMouseEnter={() => setSel(idx)}
                onClick={() => onRun(i)}
                className={cx('flex w-full items-center gap-3 rounded-control px-3 py-2.5 text-left text-sm', idx === sel && 'bg-surface-2')}
              >
                <Icon name={i === 0 ? 'plus' : i === 1 ? 'tray' : i === 2 ? 'user' : 'moon'} className="text-fg-muted" />
                {c}
                {idx === sel && <Icon name="right" className="ml-auto text-fg-subtle" />}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </>,
    document.body,
  )
}

export function Fab({ onClick, label }: { onClick: () => void; label: string }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className="fixed right-5 bottom-6 z-40 grid size-14 place-items-center bg-primary text-2xl text-primary-fg shadow-lg transition-transform hover:scale-105 max-sm:bottom-[104px]"
      style={{ borderRadius: 'max(var(--radius-card), 16px)' }}
    >
      <P.Plus weight="bold" aria-hidden />
    </button>
  )
}

/**
 * Wires style.ux.primaryAction. Returns header actions to hand to the shell, plus floating UI
 * (FAB / command palette) to render once at page level.
 */
export function usePrimaryAction(onCreate: () => void, extra?: ReactNode) {
  const { style } = useStyle()
  const copy = useCopy()
  const notify = useNotify()
  const [palette, setPalette] = useState(false)
  const kind = style.ux.primaryAction
  useEffect(() => {
    if (kind !== 'command') return
    const h = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setPalette((p) => !p)
      }
    }
    window.addEventListener('keydown', h)
    return () => window.removeEventListener('keydown', h)
  }, [kind])

  const actions = (
    <>
      {extra}
      {kind === 'header' && (
        <Button variant="primary" icon="plus" onClick={onCreate}>
          {copy.ui.newProject}
        </Button>
      )}
      {kind === 'command' && <CommandTrigger onOpen={() => setPalette(true)} />}
    </>
  )
  const floating = (
    <>
      {kind === 'fab' && <Fab onClick={onCreate} label={copy.ui.newProject} />}
      {kind === 'command' && (
        <CommandPalette
          open={palette}
          onClose={() => setPalette(false)}
          onRun={(i) => {
            setPalette(false)
            if (i === 0) onCreate()
            else notify({ kind: 'info', title: copy.ui.commands[i] })
          }}
        />
      )}
    </>
  )
  return { actions, floating }
}

/* ───────────── project detail body (inside any detail container) ───────────── */

export function ProjectDetail({ item }: { item: Project }) {
  const copy = useCopy()
  return (
    <div className="space-y-6">
      <div>
        <div className="flex items-center gap-2">
          <span className="font-mono text-xs text-fg-muted">{item.key}</span>
          <StatusBadge status={item.status} />
        </div>
        <h2 className="heading mt-2 text-2xl">{item.name}</h2>
        <p className="prose-muted mt-2 text-sm">{item.description}</p>
      </div>
      <div>
        <div className="mb-2 flex justify-between text-sm">
          <span className="text-fg-muted">{copy.ui.progress}</span>
          <span className="font-mono">{item.progress}%</span>
        </div>
        <Progress value={item.progress} tone={statusTone(item.status) === 'primary' ? 'primary' : statusTone(item.status)} />
        <div className="mt-2 text-xs text-fg-muted">
          {item.tasks.done}/{item.tasks.total} {copy.ui.tasks}
        </div>
      </div>
      <dl className="grid grid-cols-2 gap-x-4 gap-y-4 text-sm">
        <div>
          <dt className="text-fg-muted">{copy.ui.owner}</dt>
          <dd className="mt-1.5 flex items-center gap-2">
            <Avatar person={item.owner} size={22} /> {item.owner.name}
          </dd>
        </div>
        <div>
          <dt className="text-fg-muted">{copy.ui.due}</dt>
          <dd className="mt-1.5">{item.due}</dd>
        </div>
        <div>
          <dt className="text-fg-muted">{copy.ui.members}</dt>
          <dd className="mt-1.5">
            <AvatarStack people={item.members} />
          </dd>
        </div>
        <div>
          <dt className="text-fg-muted">{copy.ui.updated}</dt>
          <dd className="mt-1.5">{item.updated}</dd>
        </div>
      </dl>
      <div className="flex flex-wrap gap-1.5">
        {item.tags.map((t) => (
          <Badge key={t}>{t}</Badge>
        ))}
      </div>
      <div>
        <div className="mb-3 text-sm font-semibold">{copy.ui.activity}</div>
        <ul className="space-y-3 text-sm">
          {copy.app.activity.slice(0, 3).map((a, i) => (
            <li key={i} className="flex gap-3">
              <Avatar person={copy.people[a.who]} size={22} />
              <span className="prose-muted">
                <span className="font-medium text-fg">{copy.people[a.who].name}</span> {a.what} <span className="text-fg">{a.target}</span> · {a.when}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

/* ───────────── form fields + model ───────────── */

export function Field({ field, value, onChange, error, hideLabel }: { field: FieldDef; value: unknown; onChange: (v: unknown) => void; error?: string; hideLabel?: boolean }) {
  const copy = useCopy()
  const id = `f-${field.id}`
  let control: ReactNode
  switch (field.type) {
    case 'textarea':
      control = <Textarea id={id} value={(value as string) ?? ''} placeholder={field.placeholder} onChange={(e) => onChange(e.target.value)} aria-invalid={!!error} />
      break
    case 'select':
      control = (
        <Select id={id} value={(value as string) ?? field.options?.[0]?.value} onChange={(e) => onChange(e.target.value)}>
          {field.options?.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </Select>
      )
      break
    case 'segmented':
      control = <Segmented options={field.options ?? []} value={(value as string) ?? ''} onChange={onChange} />
      break
    case 'date':
      control = <Input id={id} type="date" value={(value as string) ?? ''} onChange={(e) => onChange(e.target.value)} />
      break
    case 'toggle':
      return <Switch checked={!!value} onChange={onChange} label={field.label} />
    case 'members': {
      const sel = (value as string[]) ?? []
      control = (
        <div className="flex flex-wrap gap-2">
          {copy.people.map((p) => (
            <Checkbox
              key={p.name}
              checked={sel.includes(p.name)}
              onChange={(on) => onChange(on ? [...sel, p.name] : sel.filter((x) => x !== p.name))}
              label={
                <span className="flex items-center gap-1.5">
                  <Avatar person={p} size={20} />
                  {p.name}
                </span>
              }
            />
          ))}
        </div>
      )
      break
    }
    default:
      control = <Input id={id} value={(value as string) ?? ''} placeholder={field.placeholder} onChange={(e) => onChange(e.target.value)} aria-invalid={!!error} />
  }
  return (
    <div>
      {!hideLabel && (
        <label htmlFor={id} className="field-label">
          {field.label}
          {field.required && <span className="text-danger"> *</span>}
        </label>
      )}
      {control}
      {error ? <div className="field-error">{error}</div> : field.help && <div className="field-help">{field.help}</div>}
    </div>
  )
}

export function useFormModel(groups: FieldGroup[]) {
  const copy = useCopy()
  const [values, setValues] = useState<Record<string, unknown>>({ template: 'kanban', visibility: 'team', notify: true, members: [] })
  const [errors, setErrors] = useState<Record<string, string>>({})
  const setValue = (id: string, v: unknown) => {
    setValues((s) => ({ ...s, [id]: v }))
    setErrors((e) => {
      const { [id]: _, ...rest } = e
      return rest
    })
  }
  const validate = (groupIds?: string[]) => {
    const errs: Record<string, string> = {}
    for (const g of groups) {
      if (groupIds && !groupIds.includes(g.id)) continue
      for (const f of g.fields) {
        const v = values[f.id]
        if (f.required && (v === undefined || v === '' || (Array.isArray(v) && !v.length))) errs[f.id] = copy.ui.required
      }
    }
    setErrors((e) => ({ ...e, ...errs }))
    return Object.keys(errs).length === 0
  }
  const reset = () => {
    setValues({ template: 'kanban', visibility: 'team', notify: true, members: [] })
    setErrors({})
  }
  return { values, errors, setValue, validate, reset }
}
