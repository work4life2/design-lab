import { useEffect, type ButtonHTMLAttributes, type HTMLAttributes, type InputHTMLAttributes, type ReactNode, type SelectHTMLAttributes, type TextareaHTMLAttributes } from 'react'
import { createPortal } from 'react-dom'
import * as P from '@phosphor-icons/react'
import type { Person, Status } from '../specimen/fixture'
import { useCopy } from '../engine/StyleProvider'

/**
 * Primitives. Structure only — the look comes from tokens + variant CSS selected by the style.
 * Patterns should build from these (and Tailwind utilities on semantic tokens), never raw colors.
 */

export const cx = (...c: (string | false | null | undefined)[]) => c.filter(Boolean).join(' ')

/* ── icons: one curated set; weight comes from style.components.icons via IconContext */
const ICONS = {
  house: P.House, folders: P.Folders, tray: P.Tray, calendar: P.CalendarBlank, chart: P.ChartBar, gear: P.Gear,
  sparkle: P.Sparkle, target: P.Target, users: P.Users, lightning: P.Lightning, plugs: P.Plugs, shield: P.ShieldCheck,
  plus: P.Plus, search: P.MagnifyingGlass, x: P.X, left: P.ArrowLeft, right: P.ArrowRight, check: P.Check,
  caretDown: P.CaretDown, caretRight: P.CaretRight, caretLeft: P.CaretLeft, trash: P.Trash, star: P.Star, dots: P.DotsThree,
  refresh: P.ArrowClockwise, bell: P.Bell, info: P.Info, warning: P.Warning, error: P.WarningCircle, success: P.CheckCircle,
  menu: P.List, sidebar: P.SidebarSimple, command: P.Command, external: P.ArrowUpRight, play: P.Play, quote: P.Quotes,
  send: P.PaperPlaneRight, signout: P.SignOut, clock: P.Clock, flag: P.Flag, chat: P.ChatCircle, kanban: P.Kanban,
  trendUp: P.TrendUp, trendDown: P.TrendDown, archive: P.Archive, user: P.User, sun: P.Sun, moon: P.Moon,
} satisfies Record<string, P.Icon>
export type IconName = keyof typeof ICONS

export function Icon({ name, className, size }: { name: IconName | string; className?: string; size?: number | string }) {
  const C = (ICONS as Record<string, P.Icon>)[name] ?? P.Circle
  return <C className={className} size={size} aria-hidden />
}

/* ── button */
type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger'
  size?: 'sm' | 'md' | 'lg'
  icon?: IconName
  iconRight?: IconName
  iconOnly?: boolean
  loading?: boolean
}
export function Button({ variant = 'secondary', size = 'md', icon, iconRight, iconOnly, loading, className, children, ...rest }: ButtonProps) {
  return (
    <button
      type="button"
      className={cx('btn', `btn-${variant}`, size !== 'md' && `btn-${size}`, iconOnly && 'btn-icon', className)}
      aria-busy={loading || undefined}
      {...rest}
    >
      {loading ? <span className="spinner" style={{ width: '1em', height: '1em' }} /> : icon && <Icon name={icon} />}
      {!iconOnly && children}
      {iconRight && <Icon name={iconRight} />}
    </button>
  )
}

/* ── card */
export function Card({ interactive, className, children, ...rest }: HTMLAttributes<HTMLDivElement> & { interactive?: boolean }) {
  return (
    <div className={cx('card', interactive && 'card-interactive lift', className)} {...rest}>
      {children}
    </div>
  )
}

/* ── badges */
export function Badge({ tone = 'neutral', dot, className, children }: { tone?: 'neutral' | 'primary' | 'success' | 'warning' | 'danger'; dot?: boolean; className?: string; children: ReactNode }) {
  return <span className={cx('badge', tone !== 'neutral' && `badge-${tone}`, dot && 'badge-dot', className)}>{children}</span>
}
const STATUS_TONE = { 'on-track': 'success', 'at-risk': 'warning', 'off-track': 'danger', done: 'primary' } as const
export function StatusBadge({ status }: { status: Status }) {
  const copy = useCopy()
  return (
    <Badge tone={STATUS_TONE[status]} dot>
      {copy.status[status]}
    </Badge>
  )
}
export const statusTone = (s: Status) => STATUS_TONE[s]

/* ── people */
export function Avatar({ person, size = 28, className }: { person: Person; size?: number; className?: string }) {
  return (
    <span
      className={cx('inline-grid shrink-0 place-items-center rounded-full font-semibold text-white', className)}
      style={{ width: size, height: size, fontSize: size * 0.38, background: `oklch(0.62 0.13 ${person.hue})` }}
      title={person.name}
    >
      {person.initials}
    </span>
  )
}
export function AvatarStack({ people, size = 24 }: { people: Person[]; size?: number }) {
  return (
    <span className="inline-flex">
      {people.map((p, i) => (
        <Avatar key={p.name} person={p} size={size} className={cx(i > 0 && '-ml-2', 'ring-2 ring-surface')} />
      ))}
    </span>
  )
}

/* ── progress */
export function Progress({ value, className, tone = 'primary' }: { value: number; className?: string; tone?: 'primary' | 'success' | 'warning' | 'danger' }) {
  return (
    <div className={cx('h-1.5 w-full overflow-hidden rounded-pill bg-surface-3', className)} role="progressbar" aria-valuenow={value}>
      <div className="h-full rounded-pill transition-all" style={{ width: `${value}%`, background: `var(--color-${tone})` }} />
    </div>
  )
}

/* ── controls */
export function Switch({ checked, onChange, label }: { checked: boolean; onChange: (v: boolean) => void; label?: ReactNode }) {
  return (
    <label className="inline-flex cursor-pointer items-center gap-3 text-sm">
      <button type="button" role="switch" aria-checked={checked} className="switch" onClick={() => onChange(!checked)} />
      {label}
    </label>
  )
}
export function Checkbox({ checked, onChange, label }: { checked: boolean; onChange: (v: boolean) => void; label?: ReactNode }) {
  return (
    <label className="inline-flex cursor-pointer items-center gap-2.5 text-sm">
      <button type="button" role="checkbox" aria-checked={checked} className="check" onClick={() => onChange(!checked)}>
        {checked && <Icon name="check" size={12} />}
      </button>
      {label}
    </label>
  )
}
export function Segmented<T extends string>({ options, value, onChange }: { options: { value: T; label: ReactNode }[]; value: T; onChange: (v: T) => void }) {
  return (
    <div className="segmented" role="group">
      {options.map((o) => (
        <button key={o.value} type="button" aria-pressed={o.value === value} onClick={() => onChange(o.value)}>
          {o.label}
        </button>
      ))}
    </div>
  )
}
export function Tabs<T extends string>({ items, value, onChange, className }: { items: { value: T; label: ReactNode }[]; value: T; onChange: (v: T) => void; className?: string }) {
  return (
    <div className={cx('tabs', className)} role="tablist">
      {items.map((i) => (
        <button key={i.value} type="button" role="tab" aria-selected={i.value === value} onClick={() => onChange(i.value)}>
          {i.label}
        </button>
      ))}
    </div>
  )
}
export const Input = ({ className, ...p }: InputHTMLAttributes<HTMLInputElement>) => <input className={cx('input', className)} {...p} />
export const Textarea = ({ className, ...p }: TextareaHTMLAttributes<HTMLTextAreaElement>) => <textarea className={cx('input', className)} {...p} />
export const Select = ({ className, children, ...p }: SelectHTMLAttributes<HTMLSelectElement>) => (
  <select className={cx('input cursor-pointer', className)} {...p}>
    {children}
  </select>
)
export const Kbd = ({ children }: { children: ReactNode }) => <kbd className="kbd">{children}</kbd>
export const Spinner = ({ className }: { className?: string }) => <span className={cx('spinner inline-block', className)} />
export const Skeleton = ({ className, style }: { className?: string; style?: React.CSSProperties }) => <div className={cx('skeleton', className)} style={style} />

/* ── overlays */
function useEscape(open: boolean, onClose: () => void) {
  useEffect(() => {
    if (!open) return
    const h = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', h)
    return () => window.removeEventListener('keydown', h)
  }, [open, onClose])
}

export function Dialog({ open, onClose, title, children, footer, width = 460 }: { open: boolean; onClose: () => void; title?: ReactNode; children: ReactNode; footer?: ReactNode; width?: number }) {
  useEscape(open, onClose)
  if (!open) return null
  return createPortal(
    <>
      <div className="overlay" onClick={onClose} />
      <div
        role="dialog"
        aria-modal
        className="floating fixed top-1/2 left-1/2 z-50 max-h-[85vh] w-[calc(100vw-32px)] -translate-x-1/2 -translate-y-1/2 overflow-auto"
        style={{ maxWidth: width, animation: 'lab-scale var(--dur-2) var(--ease)' }}
      >
        {title && <div className="heading px-6 pt-6 text-lg">{title}</div>}
        <div className="px-6 py-4">{children}</div>
        {footer && <div className="flex justify-end gap-2 border-t border-border bg-surface-2 px-6 py-3">{footer}</div>}
      </div>
    </>,
    document.body,
  )
}

export function Sheet({ open, onClose, side = 'right', children, width = 440 }: { open: boolean; onClose: () => void; side?: 'right' | 'bottom'; children: ReactNode; width?: number }) {
  useEscape(open, onClose)
  if (!open) return null
  const pos =
    side === 'right'
      ? { className: 'top-0 right-0 h-full border-l', style: { width: `min(${width}px, 100vw)`, animation: 'lab-slide-in-right var(--dur-3) var(--ease)' } }
      : { className: 'bottom-0 left-0 w-full max-h-[85vh] border-t rounded-t-card', style: { animation: 'lab-slide-up var(--dur-3) var(--ease)' } }
  return createPortal(
    <>
      <div className="overlay" onClick={onClose} />
      <div role="dialog" aria-modal className={cx('fixed z-50 overflow-auto border-border bg-surface shadow-lg', pos.className)} style={pos.style}>
        {children}
      </div>
    </>,
    document.body,
  )
}

/* ── brand mark: shape follows the style's radius */
export function BrandMark({ size = 28, withName = true }: { size?: number; withName?: boolean }) {
  const copy = useCopy()
  return (
    <span className="inline-flex items-center gap-2.5">
      <span className="grid place-items-center bg-primary text-primary-fg" style={{ width: size, height: size, borderRadius: 'min(var(--radius-control), 30%)' }}>
        <svg viewBox="0 0 24 24" width={size * 0.6} height={size * 0.6} fill="currentColor" aria-hidden>
          <path d="M4 20 L12 4 L14.5 9 L9.5 20 Z M13 20 L17 12 L20 20 Z" />
        </svg>
      </span>
      {withName && <span className="heading text-lg" style={{ letterSpacing: 'var(--display-tracking)' }}>{copy.brand.name}</span>}
    </span>
  )
}
