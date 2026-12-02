import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react'
import { styles, getStyle, catalog, type LoadedStyle } from '../engine/registry'
import { PATTERN_SLOTS, slotValue, type Style } from '../engine/schema'
import { Link, navigate, useLocation, withQuery } from '../router'
import './lab.css'

/* Lab chrome: gallery, compare, overview, mobile. Uses lab.css only — never the style tokens. */

export const PAGES = ['landing', 'app', 'form', 'components'] as const
export type PageName = (typeof PAGES)[number]

function useLabChrome() {
  useLayoutEffect(() => {
    document.documentElement.classList.add('lab-chrome')
    return () => document.documentElement.classList.remove('lab-chrome')
  }, [])
}

async function sendFeedback(id: string, patch: { status?: string; rating?: number; note?: string }) {
  const r = await fetch('/__lab/feedback', { method: 'POST', body: JSON.stringify({ id, ...patch }) })
  if (!r.ok) alert('Saving feedback needs the dev server (npm run dev).')
}

/** An iframe rendered at a virtual viewport size and scaled to fit its container width. */
export function ScaledFrame({ src, vw = 1440, vh = 900, interactive = false, height }: { src: string; vw?: number; vh?: number; interactive?: boolean; height?: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const [scale, setScale] = useState(0.25)
  useLayoutEffect(() => {
    const el = ref.current!
    const ro = new ResizeObserver(() => setScale(el.clientWidth / vw))
    ro.observe(el)
    return () => ro.disconnect()
  }, [vw])
  const frameH = height ? height / scale : vh
  return (
    <div ref={ref} style={{ position: 'relative', width: '100%', height: height ?? vh * scale, overflow: 'hidden' }}>
      <iframe src={src} loading="lazy" title={src} style={{ width: vw, height: frameH, transform: `scale(${scale})`, pointerEvents: interactive ? 'auto' : 'none' }} />
    </div>
  )
}

const qs = (o: Record<string, string>) => '?' + new URLSearchParams(o).toString()

function LayerTags({ style }: { style: Style }) {
  return (
    <div className="lab-tags">
      {(['shell', 'collection', 'detail', 'form', 'feedback'] as const).map((s) => (
        <span key={s} className="lab-tag is-layer" title={s}>
          {s}:{slotValue(style, s)}
        </span>
      ))}
      <span className="lab-tag is-layer">btn:{style.components.button}</span>
      <span className="lab-tag is-layer">{style.density}</span>
    </div>
  )
}

function Stars({ id, value }: { id: string; value?: number }) {
  return (
    <span className="lab-stars">
      {[1, 2, 3, 4, 5].map((n) => (
        <button key={n} type="button" className={n <= (value ?? 0) ? 'on' : ''} onClick={() => sendFeedback(id, { rating: n === value ? 0 : n })} aria-label={`${n} stars`}>
          ★
        </button>
      ))}
    </span>
  )
}

function NoteBox({ id }: { id: string }) {
  const [v, setV] = useState('')
  const [saved, setSaved] = useState(false)
  return (
    <form
      onSubmit={async (e) => {
        e.preventDefault()
        if (!v.trim()) return
        await sendFeedback(id, { note: v })
        setV('')
        setSaved(true)
        setTimeout(() => setSaved(false), 1500)
      }}
    >
      <input className="lab-input" value={v} onChange={(e) => setV(e.target.value)} placeholder={saved ? 'Saved ✓ → feedback.md' : 'Feedback for the AI… (Enter to save)'} />
    </form>
  )
}

/* ═════════════ Gallery ═════════════ */

export function Gallery() {
  useLabChrome()
  const { query } = useLocation()
  const [status, setStatus] = useState(query.get('status') ?? 'active')
  const [lang, setLang] = useState('en')
  const [picked, setPicked] = useState<string[]>([])
  const shown = styles.filter((s) => {
    const st = s.style?.meta.status
    if (status === 'all') return true
    if (status === 'active') return st !== 'archived'
    return st === status
  })

  return (
    <div className="lab">
      <header className="lab-header">
        <div className="lab-title">
          <i /> Design Lab
        </div>
        <span className="lab-muted">
          {styles.length} styles · {catalog.filter((c) => !c.styleId).length} patterns
        </span>
        <div className="lab-spacer" />
        <div className="lab-seg">
          {['active', 'shortlist', 'adopted', 'draft', 'archived', 'all'].map((s) => (
            <button key={s} type="button" aria-pressed={status === s} onClick={() => setStatus(s)}>
              {s}
            </button>
          ))}
        </div>
        <div className="lab-seg">
          {['en', 'zh'].map((l) => (
            <button key={l} type="button" aria-pressed={lang === l} onClick={() => setLang(l)}>
              {l}
            </button>
          ))}
        </div>
        <Link className="lab-btn" to="/catalog">
          Catalog
        </Link>
        <button type="button" className="lab-btn is-primary" disabled={picked.length < 2} onClick={() => navigate(`/compare${qs({ ids: picked.join(','), page: 'landing', lang })}`)}>
          Compare {picked.length > 0 && `(${picked.length})`}
        </button>
      </header>

      {shown.length === 0 && (
        <div className="lab-empty">
          No styles here yet. Ask Claude Code: <code>/lab-new-styles 4</code> — or copy one with <code>npm run new -- my-style</code>.
        </div>
      )}

      <div className="lab-grid">
        {shown.map((s) => (
          <StyleCard key={s.id} s={s} lang={lang} picked={picked.includes(s.id)} onPick={() => setPicked((p) => (p.includes(s.id) ? p.filter((x) => x !== s.id) : [...p, s.id]))} />
        ))}
      </div>
    </div>
  )
}

function StyleCard({ s, lang, picked, onPick }: { s: LoadedStyle; lang: string; picked: boolean; onPick: () => void }) {
  if (!s.style) {
    return (
      <div className="lab-card">
        <div className="lab-card-body">
          <div className="lab-card-name">{s.id}</div>
          <div className="lab-error">{s.error}</div>
        </div>
      </div>
    )
  }
  const st = s.style
  const shot = lang === 'en' ? s.shots['landing-desktop'] : undefined
  const base = `/s/${s.id}`
  return (
    <div className={`lab-card ${picked ? 'is-selected' : ''}`}>
      <Link to={`${base}/landing${qs({ lang })}`} className="lab-thumb">
        {shot ? <img src={shot} alt="" loading="lazy" /> : <ScaledFrame src={`${base}/landing${qs({ embed: '1', lang })}`} />}
      </Link>
      <div className="lab-card-body">
        <div className="lab-card-name">
          <input type="checkbox" checked={picked} onChange={onPick} title="Select for compare" />
          <Link to={base}>{st.meta.name}</Link>
          <span className={`lab-status ${st.meta.status}`}>{st.meta.status}</span>
          <span className="lab-spacer" />
          <Stars id={s.id} value={st.meta.rating} />
        </div>
        <div className="lab-muted" style={{ fontSize: 13 }}>
          {st.meta.tagline}
        </div>
        <div className="lab-tags">
          {st.meta.anchor && <span className="lab-tag">{st.meta.anchor}</span>}
          {st.meta.mood.map((m) => (
            <span key={m} className="lab-tag">
              {m}
            </span>
          ))}
        </div>
        <LayerTags style={st} />
        <div className="lab-links">
          {PAGES.map((p) => (
            <Link key={p} to={`${base}/${p}${qs({ lang })}`}>
              {p}
            </Link>
          ))}
          <Link to={`${base}/mobile${qs({ lang })}`}>mobile</Link>
          <span className="lab-spacer" />
          <select
            className="lab-input"
            style={{ width: 'auto', height: 26, fontSize: 12 }}
            value={st.meta.status}
            onChange={(e) => sendFeedback(s.id, { status: e.target.value })}
          >
            {['draft', 'shortlist', 'adopted', 'archived'].map((x) => (
              <option key={x}>{x}</option>
            ))}
          </select>
        </div>
        <NoteBox id={s.id} />
      </div>
    </div>
  )
}

/* ═════════════ Compare ═════════════ */

export function Compare() {
  useLabChrome()
  const { query } = useLocation()
  const ids = (query.get('ids') ?? '').split(',').filter(Boolean)
  const page = query.get('page') ?? 'landing'
  const device = query.get('device') ?? 'desktop'
  const lang = query.get('lang') ?? 'en'
  const mode = query.get('mode') ?? ''
  const set = (k: string, v: string) => navigate(withQuery('/compare', { [k]: v }), true)
  const frameQ = (id: string) => `/s/${id}/${page}${qs({ embed: '1', lang, ...(mode ? { mode } : {}) })}`
  return (
    <div className="lab">
      <header className="lab-header">
        <Link className="lab-title" to="/">
          <i /> Design Lab
        </Link>
        <span className="lab-muted">Compare {ids.length}</span>
        <div className="lab-spacer" />
        <div className="lab-seg">
          {PAGES.map((p) => (
            <button key={p} type="button" aria-pressed={page === p} onClick={() => set('page', p)}>
              {p}
            </button>
          ))}
        </div>
        <div className="lab-seg">
          {['desktop', 'mobile'].map((d) => (
            <button key={d} type="button" aria-pressed={device === d} onClick={() => set('device', d)}>
              {d}
            </button>
          ))}
        </div>
        <div className="lab-seg">
          {['', 'light', 'dark'].map((m) => (
            <button key={m} type="button" aria-pressed={mode === m} onClick={() => set('mode', m)}>
              {m || 'default'}
            </button>
          ))}
        </div>
        <div className="lab-seg">
          {['en', 'zh'].map((l) => (
            <button key={l} type="button" aria-pressed={lang === l} onClick={() => set('lang', l)}>
              {l}
            </button>
          ))}
        </div>
      </header>
      <div className="lab-compare" style={{ gridTemplateColumns: device === 'mobile' ? `repeat(${ids.length}, 390px)` : `repeat(${ids.length}, minmax(0, 1fr))`, justifyContent: 'center' }}>
        {ids.map((id) => {
          const s = getStyle(id)
          return (
            <div key={id} className="lab-frame">
              <div className="lab-frame-head">
                <Link to={`/s/${id}`}>
                  <b>{s?.style?.meta.name ?? id}</b>
                </Link>
                <span className="lab-spacer" />
                {s?.style && <Stars id={id} value={s.style.meta.rating} />}
              </div>
              <div className="lab-frame-body">
                {device === 'mobile' ? (
                  <iframe src={frameQ(id)} title={id} style={{ width: 390, height: 'calc(100dvh - 120px)', transform: 'none' }} />
                ) : (
                  <ScaledFrame src={frameQ(id)} interactive height={window.innerHeight - 120} />
                )}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

/* ═════════════ Style overview ═════════════ */

export function Overview({ id }: { id: string }) {
  useLabChrome()
  const s = getStyle(id)
  const [lang, setLang] = useState('en')
  if (!s) return <div className="lab lab-empty">Unknown style “{id}”.</div>
  if (!s.style)
    return (
      <div className="lab">
        <div className="lab-error">{s.error}</div>
      </div>
    )
  const st = s.style
  const base = `/s/${id}`
  const kv = (rows: [string, ReactNode][]) => (
    <dl className="lab-kv">
      {rows.map(([k, v]) => (
        <FragmentRow key={k} k={k} v={v} />
      ))}
    </dl>
  )
  return (
    <div className="lab">
      <header className="lab-header">
        <Link className="lab-title" to="/">
          <i /> Design Lab
        </Link>
        <span>/</span>
        <b>{st.meta.name}</b>
        <span className={`lab-status ${st.meta.status}`}>{st.meta.status}</span>
        <Stars id={id} value={st.meta.rating} />
        <div className="lab-spacer" />
        <div className="lab-seg">
          {['en', 'zh'].map((l) => (
            <button key={l} type="button" aria-pressed={lang === l} onClick={() => setLang(l)}>
              {l}
            </button>
          ))}
        </div>
        {PAGES.map((p) => (
          <Link key={p} className="lab-btn" to={`${base}/${p}${qs({ lang })}`}>
            {p}
          </Link>
        ))}
        <Link className="lab-btn" to={`${base}/mobile${qs({ lang })}`}>
          mobile
        </Link>
      </header>
      <div className="lab-overview">
        <div className="lab-panel">
          <div style={{ fontSize: 22, fontWeight: 700, letterSpacing: '-0.02em' }}>{st.meta.name}</div>
          <p className="lab-muted" style={{ marginTop: 4 }}>
            {st.meta.tagline}
          </p>
          <div className="lab-tags" style={{ marginTop: 10 }}>
            {st.meta.anchor && <span className="lab-tag">{st.meta.anchor}</span>}
            {st.meta.mood.map((m) => (
              <span key={m} className="lab-tag">
                {m}
              </span>
            ))}
          </div>
          <h3>Principles</h3>
          <ul className="lab-list">
            {st.principles.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
          {st.dont.length > 0 && (
            <>
              <h3>Don’t</h3>
              <ul className="lab-list">
                {st.dont.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </>
          )}
          <h3>1 · Tokens</h3>
          {kv([
            ['modes', st.color.modes.join(' + ')],
            ['primary', st.color.seeds.primary],
            ['accent', st.color.seeds.accent ?? 'auto'],
            ['neutral', `h${st.color.seeds.neutral.hue} c${st.color.seeds.neutral.chroma}`],
            ['type', `${st.type.display.family} / ${st.type.body.family}`],
            ['scale', `${st.type.baseSize}px × ${st.type.ratio}`],
            ['radius', `${st.shape.radiusControl} / ${st.shape.radiusCard}`],
            ['elevation', st.elevation],
            ['density', st.density],
            ['motion', `${st.motion.level} · ${st.motion.enter}`],
          ])}
          <h3>2 · Components</h3>
          {kv(Object.entries(st.components) as [string, string][])}
          <h3>3 · Layout</h3>
          {kv(Object.entries(st.layout) as [string, string][])}
          <h3>4 · UX</h3>
          {kv(Object.entries(st.ux) as [string, string][])}
          <h3>Voice</h3>
          <p style={{ fontSize: 13 }}>
            {st.voice.tone} <span className="lab-muted">({st.voice.casing})</span>
          </p>
          <h3>Feedback</h3>
          <NoteBox id={id} />
        </div>
        <div style={{ display: 'grid', gap: 16 }}>
          <div className="lab-frame">
            <div className="lab-frame-head">landing</div>
            <ScaledFrame src={`${base}/landing${qs({ embed: '1', lang })}`} height={560} interactive />
          </div>
          <div className="lab-frame">
            <div className="lab-frame-head">app</div>
            <ScaledFrame src={`${base}/app${qs({ embed: '1', lang, open: 'kst' })}`} height={560} interactive />
          </div>
        </div>
      </div>
    </div>
  )
}
function FragmentRow({ k, v }: { k: string; v: ReactNode }) {
  return (
    <>
      <dt>{k}</dt>
      <dd>{v}</dd>
    </>
  )
}

/* ═════════════ Mobile ═════════════ */

export function MobilePreview({ id }: { id: string }) {
  useLabChrome()
  const { query } = useLocation()
  const lang = query.get('lang') ?? 'en'
  const mode = query.get('mode')
  const s = getStyle(id)
  const q = (extra: Record<string, string> = {}) => qs({ embed: '1', lang, ...(mode ? { mode } : {}), ...extra })
  return (
    <div className="lab">
      <header className="lab-header">
        <Link className="lab-title" to="/">
          <i /> Design Lab
        </Link>
        <span>/</span>
        <Link to={`/s/${id}`}>
          <b>{s?.style?.meta.name ?? id}</b>
        </Link>
        <span className="lab-muted">mobile</span>
      </header>
      <div className="lab-phones">
        {[
          ['landing', q()],
          ['app', q()],
          ['app · detail', q({ open: 'mob' })],
          ['form', q()],
        ].map(([label, query]) => (
          <div key={label}>
            <div className="lab-phone">
              <iframe src={`/s/${id}/${label.split(' ')[0]}${query}`} title={label} />
            </div>
            <div className="lab-phone-label">{label}</div>
          </div>
        ))}
      </div>
    </div>
  )
}

/* ═════════════ Catalog ═════════════ */

export function Catalog() {
  useLabChrome()
  return (
    <div className="lab">
      <header className="lab-header">
        <Link className="lab-title" to="/">
          <i /> Design Lab
        </Link>
        <span className="lab-muted">Pattern catalog — the structural vocabulary styles can choose from</span>
      </header>
      <div style={{ padding: 24, display: 'grid', gap: 16, gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))' }}>
        {PATTERN_SLOTS.map((slot) => (
          <div key={slot} className="lab-panel">
            <h3>{slot}</h3>
            <ul style={{ display: 'grid', gap: 10 }}>
              {catalog
                .filter((c) => c.slot === slot)
                .map((c) => {
                  const users = styles.filter((s) => s.style && slotValue(s.style, slot) === c.id).map((s) => s.id)
                  return (
                    <li key={`${c.styleId}-${c.id}`}>
                      <div>
                        <b className="lab-mono">{c.id}</b> <span className="lab-muted">— {c.module.meta.label}</span>
                        {c.styleId && <span className="lab-tag" style={{ marginLeft: 6 }}>local: {c.styleId}</span>}
                      </div>
                      <div className="lab-muted" style={{ fontSize: 12.5 }}>
                        {c.module.meta.description}
                      </div>
                      {users.length > 0 && <div className="lab-mono lab-muted">used by: {users.join(', ')}</div>}
                    </li>
                  )
                })}
            </ul>
          </div>
        ))}
      </div>
    </div>
  )
}

/* ═════════════ Floating toolbar on specimen pages ═════════════ */

export function LabToolbar({ id, page, mode, lang, modes }: { id: string; page: string; mode: string; lang: string; modes: string[] }) {
  const [hidden, setHidden] = useState(false)
  useEffect(() => {
    const h = (e: KeyboardEvent) => {
      if (e.key === '.' && (e.metaKey || e.ctrlKey)) setHidden((x) => !x)
    }
    window.addEventListener('keydown', h)
    return () => window.removeEventListener('keydown', h)
  }, [])
  if (hidden) return null
  const valid = styles.filter((s) => s.style)
  const idx = valid.findIndex((s) => s.id === id)
  const go = (sid: string) => navigate(withQuery(`/s/${sid}/${page}`, { open: null, notice: null }))
  return (
    <div className="lab-toolbar" data-lab-toolbar>
      <Link to="/">◧ Lab</Link>
      <span className="sep" />
      <button type="button" onClick={() => go(valid[(idx - 1 + valid.length) % valid.length].id)} title="Previous style">
        ‹
      </button>
      <select value={id} onChange={(e) => go(e.target.value)}>
        {valid.map((s) => (
          <option key={s.id} value={s.id}>
            {s.style!.meta.name}
          </option>
        ))}
      </select>
      <button type="button" onClick={() => go(valid[(idx + 1) % valid.length].id)} title="Next style">
        ›
      </button>
      <span className="sep" />
      {PAGES.map((p) => (
        <Link key={p} to={withQuery(`/s/${id}/${p}`, { open: null, notice: null })} className={p === page ? 'on' : ''}>
          {p}
        </Link>
      ))}
      <Link to={withQuery(`/s/${id}/mobile`)}>mobile</Link>
      <span className="sep" />
      {modes.length > 1 && (
        <button type="button" onClick={() => navigate(withQuery(location.pathname, { mode: mode === 'dark' ? 'light' : 'dark' }), true)}>
          {mode === 'dark' ? '☾' : '☀'}
        </button>
      )}
      <button type="button" onClick={() => navigate(withQuery(location.pathname, { lang: lang === 'zh' ? 'en' : 'zh' }), true)}>
        {lang === 'zh' ? '中' : 'EN'}
      </button>
      <Link to={`/s/${id}`}>ⓘ</Link>
      <button type="button" onClick={() => setHidden(true)} title="Hide (⌘. to toggle)">
        ✕
      </button>
    </div>
  )
}
