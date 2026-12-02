import { useEffect, useState } from 'react'
import { Slot, useCopy, usePatternMeta, useStyle } from '../engine/StyleProvider'
import { navigate, withQuery } from '../router'
import { Avatar, Badge, Button, Card, Checkbox, Dialog, Icon, Input, Kbd, Progress, Segmented, Select, Sheet, Skeleton, Spinner, StatusBadge, Switch, Tabs, Textarea, cx } from '../ui'
import { CtaBand, Footer, LogoStrip, Pricing, Stats, Testimonial } from './sections'
import { EmptyState, FeedbackOutlet, LoadingState, ProjectDetail, useFormModel, useNotify, usePrimaryAction } from './ux'
import type { Project } from './fixture'
import { semanticColors, contrastReport } from '../engine/color'
import { typeScale } from '../engine/tokens'

/* ═════════════════ Landing ═════════════════ */

export function LandingPage() {
  return (
    <div className="min-h-dvh">
      <Slot name="nav" />
      <main>
        <Slot name="hero" />
        <LogoStrip />
        <Slot name="features" />
        <Stats />
        <Testimonial />
        <Pricing />
        <CtaBand />
      </main>
      <Footer />
    </div>
  )
}

/* ═════════════════ App ═════════════════ */

export function AppPage() {
  const { style } = useStyle()
  const copy = useCopy()
  const notify = useNotify()
  const q = new URLSearchParams(location.search)
  const [nav, setNav] = useState('home')
  const [items, setItems] = useState<Project[]>(copy.projects)
  const [filter, setFilter] = useState<'all' | 'active' | 'archived'>('all')
  const [loading, setLoading] = useState(false)
  const [selected, setSelected] = useState<string | null>(q.get('open'))
  const detailMeta = usePatternMeta('detail')

  useEffect(() => {
    if (q.get('notice') !== '1') return
    const t = setTimeout(() => notify({ kind: 'success', title: copy.ui.saved, body: copy.ui.savedBody }), 50)
    return () => clearTimeout(t)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const refresh = () => {
    setLoading(true)
    setTimeout(() => setLoading(false), 1400)
  }
  const { actions, floating } = usePrimaryAction(
    () => navigate(withQuery(`/s/${style.meta.id}/form`)),
    <Button variant="ghost" iconOnly icon="refresh" aria-label={copy.ui.refresh} onClick={refresh} />,
  )

  const visible = filter === 'archived' ? [] : filter === 'active' ? items.filter((p) => p.status !== 'done') : items
  const onDelete = (p: Project) => {
    const idx = items.findIndex((x) => x.id === p.id)
    setItems((xs) => xs.filter((x) => x.id !== p.id))
    if (selected === p.id) setSelected(null)
    return () =>
      setItems((xs) => {
        const c = [...xs]
        c.splice(idx, 0, p)
        return c
      })
  }
  const item = items.find((x) => x.id === selected) ?? null
  const mode = detailMeta?.mode ?? 'overlay'

  const collection = <Slot name="collection" items={visible} loading={loading} selectedId={selected} onOpen={(p: Project) => setSelected(p.id)} onDelete={onDelete} />
  const detail = (
    <Slot name="detail" item={item} onClose={() => setSelected(null)}>
      {item && <ProjectDetail item={item} />}
    </Slot>
  )
  const navItem = copy.app.nav.find((n) => n.id === nav)!
  const isProjects = nav === 'home' || nav === 'projects'

  let body
  if (!isProjects) {
    body = <p className="prose-muted py-20 text-center text-sm">{copy.ui.comingSoon}</p>
  } else if (mode === 'replace' && item) {
    body = detail
  } else {
    body = (
      <>
        {nav === 'home' && (
          <div className="enter mb-8">
            <h2 className="display text-3xl">{copy.app.greeting}</h2>
            <p className="prose-muted mt-1.5 text-sm">{copy.app.summary}</p>
            <div className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
              {copy.app.metrics.map((m, i) => (
                <Card key={m.label} className="enter p-4" style={{ ['--i' as string]: i }}>
                  <div className="text-xs text-fg-muted">{m.label}</div>
                  <div className="mt-1 flex items-baseline gap-2">
                    <span className="display text-3xl">{m.value}</span>
                    <span className={cx('text-xs font-medium', m.trend === 'up' ? 'text-success' : 'text-danger')}>{m.delta}</span>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        )}
        <Tabs
          className="mb-5"
          value={filter}
          onChange={setFilter}
          items={[
            { value: 'all', label: copy.ui.filters.all },
            { value: 'active', label: copy.ui.filters.active },
            { value: 'archived', label: copy.ui.filters.archived },
          ]}
        />
        {mode === 'inline' ? (
          <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_400px]">
            <div className="min-w-0">{collection}</div>
            {detail}
          </div>
        ) : (
          <>
            {collection}
            {detail}
          </>
        )}
      </>
    )
  }

  return (
    <>
      <Slot
        name="shell"
        active={nav}
        onNavigate={(id: string) => {
          setNav(id)
          setSelected(null)
        }}
        title={navItem.label}
        actions={actions}
      >
        <FeedbackOutlet />
        {body}
      </Slot>
      {floating}
    </>
  )
}

/* ═════════════════ Form ═════════════════ */

export function FormPage() {
  const { style } = useStyle()
  const copy = useCopy()
  const notify = useNotify()
  const model = useFormModel(copy.form)
  const [submitting, setSubmitting] = useState(false)
  const back = () => navigate(withQuery(`/s/${style.meta.id}/app`))
  const { actions, floating } = usePrimaryAction(() => undefined)
  return (
    <>
      <Slot name="shell" active="projects" onNavigate={back} title={copy.ui.newProject} actions={style.ux.primaryAction === 'command' ? actions : null}>
        <FeedbackOutlet />
        <Slot
          name="form"
          groups={copy.form}
          values={model.values}
          errors={model.errors}
          setValue={model.setValue}
          validate={model.validate}
          submitting={submitting}
          onCancel={back}
          onSubmit={() => {
            if (!model.validate()) return
            setSubmitting(true)
            setTimeout(() => {
              setSubmitting(false)
              model.reset()
              notify({ kind: 'success', title: copy.ui.created, body: copy.ui.createdBody })
            }, 800)
          }}
        />
      </Slot>
      {style.ux.primaryAction === 'command' && floating}
    </>
  )
}

/* ═════════════════ Components inventory ═════════════════ */

function Section({ title, children, note }: { title: string; note?: string; children: React.ReactNode }) {
  return (
    <section className="border-t border-border py-10">
      <div className="mb-6 flex items-baseline justify-between gap-4">
        <h2 className="eyebrow">{title}</h2>
        {note && <span className="font-mono text-xs text-fg-subtle">{note}</span>}
      </div>
      {children}
    </section>
  )
}

export function ComponentsPage() {
  const { style, mode } = useStyle()
  const copy = useCopy()
  const notify = useNotify()
  const [sw, setSw] = useState(true)
  const [ck, setCk] = useState(true)
  const [seg, setSeg] = useState('timeline')
  const [tab, setTab] = useState('a')
  const [dlg, setDlg] = useState(false)
  const [sheet, setSheet] = useState(false)
  const colors = semanticColors(style, mode)
  const report = contrastReport(colors)
  const scale = typeScale(style)
  const swatchGroups = [
    ['bg', 'surface', 'surface-2', 'surface-3', 'border', 'border-strong'],
    ['fg', 'fg-muted', 'fg-subtle'],
    ['primary', 'primary-hover', 'primary-soft', 'accent'],
    ['success', 'warning', 'danger', 'ring'],
  ]

  return (
    <div className="container-x py-12">
      <header className="mb-4">
        <div className="eyebrow">{style.meta.anchor ?? 'Design language'}</div>
        <h1 className="display mt-3 text-6xl">{style.meta.name}</h1>
        <p className="prose-muted mt-4 max-w-2xl text-lg">{style.meta.tagline}</p>
        <div className="mt-4 flex flex-wrap gap-1.5">
          {style.meta.mood.map((m) => (
            <Badge key={m}>{m}</Badge>
          ))}
        </div>
      </header>

      <Section title="Color" note={`${mode} · contrast ${style.color.contrast}`}>
        <div className="space-y-4">
          {swatchGroups.map((g) => (
            <div key={g.join()} className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
              {g.map((k) => (
                <div key={k}>
                  <div className="h-16 rounded-control border border-border" style={{ background: `var(--color-${k})` }} />
                  <div className="mt-1.5 text-xs font-medium">{k}</div>
                  <div className="font-mono text-[11px] text-fg-subtle">{colors[k]}</div>
                </div>
              ))}
            </div>
          ))}
          <div className="flex h-10 overflow-hidden rounded-control">
            {[50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950].map((s) => (
              <div key={s} className="flex-1" style={{ background: `var(--color-primary-${s})` }} title={`primary-${s}`} />
            ))}
          </div>
          <div className="flex h-10 overflow-hidden rounded-control">
            {[50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950].map((s) => (
              <div key={s} className="flex-1" style={{ background: `var(--color-neutral-${s})` }} title={`neutral-${s}`} />
            ))}
          </div>
          <div className="grid gap-x-8 gap-y-1 pt-2 font-mono text-xs sm:grid-cols-2">
            {report.map((r) => (
              <div key={r.label} className="flex justify-between gap-4 py-0.5">
                <span className="text-fg-muted">{r.label}</span>
                <span className={r.pass ? 'text-success' : 'text-danger'}>
                  {r.ratio} {r.pass ? '✓' : `✗ <${r.min}`}
                </span>
              </div>
            ))}
          </div>
        </div>
      </Section>

      <Section title="Typography" note={`${style.type.display.family} / ${style.type.body.family} / ${style.type.mono.family} · ratio ${style.type.ratio}`}>
        <div className="space-y-4">
          {(['7xl', '5xl', '3xl', 'xl'] as const).map((s) => (
            <div key={s} className="flex items-baseline gap-6">
              <span className="w-12 shrink-0 font-mono text-xs text-fg-subtle">{s}</span>
              <span className="display min-w-0" style={{ fontSize: `var(--text-${s})` }}>
                {copy.landing.hero.title}
              </span>
            </div>
          ))}
          <div className="grid gap-8 pt-4 md:grid-cols-2">
            <p className="text-base">{copy.landing.hero.subtitle} {copy.landing.features.items[0].body}</p>
            <p className="text-base" lang="zh">Kestrel 把零散的任务变成全队都信得过的计划。中文排版：标点挤压、行高与字重都应和拉丁字体协调。</p>
          </div>
          <div className="font-mono text-sm text-fg-muted">KST-142 · const plan = autoplan(tasks, {'{ capacity: 0.8 }'})</div>
          <div className="font-mono text-xs text-fg-subtle">
            {Object.entries(scale)
              .map(([k, v]) => `${k} ${v.px}px`)
              .join(' · ')}
          </div>
        </div>
      </Section>

      <Section title="Buttons" note={`variant: ${style.components.button}`}>
        <div className="space-y-4">
          {(['primary', 'secondary', 'ghost', 'danger'] as const).map((v) => (
            <div key={v} className="flex flex-wrap items-center gap-3">
              <span className="w-20 font-mono text-xs text-fg-subtle">{v}</span>
              <Button variant={v} size="lg">
                {copy.ui.newProject}
              </Button>
              <Button variant={v} icon="plus">
                {copy.ui.newProject}
              </Button>
              <Button variant={v} size="sm">
                {copy.ui.open}
              </Button>
              <Button variant={v} iconOnly icon="star" aria-label="star" />
              <Button variant={v} disabled>
                Disabled
              </Button>
              <Button variant={v} loading>
                {copy.ui.loading}
              </Button>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Inputs & controls" note={`input: ${style.components.input}`}>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <div>
            <label className="field-label">{copy.form[0].fields[0].label}</label>
            <Input placeholder={copy.form[0].fields[0].placeholder} />
          </div>
          <div>
            <label className="field-label">{copy.form[0].fields[1].label}</label>
            <Input defaultValue="WEB" />
            <div className="field-help">{copy.form[0].fields[1].help}</div>
          </div>
          <div>
            <label className="field-label">Error</label>
            <Input aria-invalid defaultValue="w" />
            <div className="field-error">{copy.ui.required}</div>
          </div>
          <div>
            <label className="field-label">{copy.form[1].fields[1].label}</label>
            <Select>
              {copy.form[1].fields[1].options!.map((o) => (
                <option key={o.value}>{o.label}</option>
              ))}
            </Select>
          </div>
          <div>
            <label className="field-label">Disabled</label>
            <Input disabled defaultValue="Read only" />
          </div>
          <div>
            <label className="field-label">{copy.form[0].fields[2].label}</label>
            <Textarea placeholder={copy.form[0].fields[2].placeholder} />
          </div>
        </div>
        <div className="mt-8 flex flex-wrap items-center gap-8">
          <Segmented value={seg} onChange={setSeg} options={copy.form[1].fields[0].options!} />
          <Switch checked={sw} onChange={setSw} label={copy.form[2].fields[1].label} />
          <Checkbox checked={ck} onChange={setCk} label="Checkbox" />
          <span className="flex items-center gap-2 text-sm text-fg-muted">
            <Kbd>⌘</Kbd>
            <Kbd>K</Kbd>
          </span>
        </div>
        <Tabs
          className="mt-8"
          value={tab}
          onChange={setTab}
          items={[
            { value: 'a', label: copy.ui.overview },
            { value: 'b', label: copy.ui.activity },
            { value: 'c', label: copy.ui.members },
          ]}
        />
      </Section>

      <Section title="Badges, people, progress">
        <div className="flex flex-wrap items-center gap-3">
          {(['on-track', 'at-risk', 'off-track', 'done'] as const).map((s) => (
            <StatusBadge key={s} status={s} />
          ))}
          <Badge>Neutral</Badge>
          <Badge tone="primary">Primary</Badge>
          {copy.people.map((p) => (
            <Avatar key={p.name} person={p} size={32} />
          ))}
        </div>
        <div className="mt-6 grid max-w-xl gap-3">
          <Progress value={72} />
          <Progress value={41} tone="warning" />
          <Progress value={18} tone="danger" />
        </div>
      </Section>

      <Section title="Cards & elevation" note={`card: ${style.components.card} · elevation: ${style.elevation} · radius ${style.shape.radiusControl}/${style.shape.radiusCard}`}>
        <div className="grid gap-5 md:grid-cols-3">
          {copy.projects.slice(0, 3).map((p, i) => (
            <Card key={p.id} interactive={i > 0} className="p-5">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs text-fg-muted">{p.key}</span>
                <StatusBadge status={p.status} />
              </div>
              <div className="heading mt-3 text-lg">{p.name}</div>
              <p className="prose-muted mt-1.5 line-clamp-2 text-sm">{p.description}</p>
              <Progress value={p.progress} className="mt-5" />
            </Card>
          ))}
        </div>
      </Section>

      <Section title="Feedback & overlays" note={`feedback: ${style.ux.feedback} · confirm: ${style.ux.confirm}`}>
        <FeedbackOutlet />
        <div className="flex flex-wrap gap-3">
          <Button onClick={() => notify({ kind: 'success', title: copy.ui.saved, body: copy.ui.savedBody })}>Success</Button>
          <Button onClick={() => notify({ kind: 'info', title: copy.ui.deleted, action: { label: copy.ui.undo, onClick: () => undefined } })}>Info + action</Button>
          <Button onClick={() => notify({ kind: 'warning', title: copy.ui.warning })}>Warning</Button>
          <Button onClick={() => notify({ kind: 'danger', title: copy.ui.error })}>Danger</Button>
          <Button variant="secondary" onClick={() => setDlg(true)}>
            Dialog
          </Button>
          <Button variant="secondary" onClick={() => setSheet(true)}>
            Sheet
          </Button>
        </div>
        <Dialog open={dlg} onClose={() => setDlg(false)} title={copy.ui.deleteConfirmTitle} footer={<><Button onClick={() => setDlg(false)}>{copy.ui.cancel}</Button><Button variant="danger" onClick={() => setDlg(false)}>{copy.ui.confirm}</Button></>}>
          <p className="prose-muted text-sm">{copy.ui.deleteConfirmBody}</p>
        </Dialog>
        <Sheet open={sheet} onClose={() => setSheet(false)}>
          <div className="p-6">
            <ProjectDetail item={copy.projects[0]} />
          </div>
        </Sheet>
      </Section>

      <Section title="Empty & loading" note={`empty: ${style.ux.empty} · loading: ${style.ux.loading}`}>
        <div className="grid gap-6 md:grid-cols-2">
          <Card className="p-6">
            <EmptyState />
          </Card>
          <Card className="p-6">
            <LoadingState shape="rows" count={3} />
          </Card>
        </div>
      </Section>

      <Section title="Icons" note={`weight: ${style.components.icons}`}>
        <div className="flex flex-wrap gap-5 text-2xl">
          {['house', 'folders', 'tray', 'calendar', 'chart', 'gear', 'sparkle', 'target', 'users', 'lightning', 'plugs', 'shield', 'bell', 'search', 'star', 'trash'].map((n) => (
            <Icon key={n} name={n} />
          ))}
        </div>
      </Section>

      <div className="hidden">
        <Spinner />
        <Skeleton />
      </div>
    </div>
  )
}
