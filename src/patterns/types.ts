import type { ReactNode } from 'react'
import type { FieldGroup, Project } from '../specimen/fixture'
import type { PatternMeta } from '../engine/registry'

/**
 * Prop contracts per slot. Every file in src/patterns/<slot>/<id>.tsx must:
 *   export const meta: PatternMeta = { label, description, ... }
 *   export default function X(props: <Slot>Props) { ... }
 * Content comes from useCopy(); style decisions from useStyle(). Use only semantic tokens.
 * Files starting with "_" are private helpers and are not registered.
 */
export type { PatternMeta }

/** Marketing navigation. No props: read copy.landing.nav + copy.brand. */
export type NavProps = Record<string, never>

/** Marketing hero. Render <ProductVisual/> (src/specimen/visual.tsx) if the composition wants a product shot. */
export type HeroProps = Record<string, never>

/** Feature section. Read copy.landing.features. */
export type FeaturesProps = Record<string, never>

/** App chrome + navigation model. Must work from 360px (mobile) to 1600px wide. */
export interface ShellProps {
  active: string // id from copy.app.nav
  onNavigate: (id: string) => void
  title: string
  /** Header actions — already contains the primary action / command trigger per style.ux.primaryAction */
  actions: ReactNode
  children: ReactNode
}

/** How a list of projects is presented. */
export interface CollectionProps {
  items: Project[]
  loading: boolean
  selectedId?: string | null
  onOpen: (p: Project) => void
  /** Wire to <DeleteButton onDelete={() => onDelete(p)} /> — it applies style.ux.confirm. Returns an undo fn. */
  onDelete: (p: Project) => () => void
  /** Render <EmptyState/> when items is empty and not loading; <LoadingState shape=.../> while loading. */
}

/** Container for a project's details. Body content is provided as children (<ProjectDetail/>). */
export interface DetailProps {
  item: Project | null
  onClose: () => void
  children: ReactNode
}

/** A multi-field creation flow. State is owned by the page; the pattern owns layout + pacing. */
export interface FormProps {
  groups: FieldGroup[]
  values: Record<string, unknown>
  errors: Record<string, string>
  setValue: (id: string, v: unknown) => void
  /** validate a subset of groups (wizard steps) or everything; returns true if valid */
  validate: (groupIds?: string[]) => boolean
  onSubmit: () => void
  onCancel: () => void
  submitting: boolean
}

export interface Notice {
  id: number
  kind: 'success' | 'info' | 'warning' | 'danger'
  title: string
  body?: string
  action?: { label: string; onClick: () => void }
}
/** Renders the notice queue. meta.placement decides where the host mounts it. */
export interface FeedbackProps {
  items: Notice[]
  dismiss: (id: number) => void
}
