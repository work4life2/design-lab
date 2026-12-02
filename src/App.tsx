import { StyleProvider } from './engine/StyleProvider'
import { getStyle } from './engine/registry'
import type { Mode } from './engine/schema'
import { Catalog, Compare, Gallery, LabToolbar, MobilePreview, Overview } from './lab/Lab'
import { useLocation } from './router'
import { AppPage, ComponentsPage, FormPage, LandingPage } from './specimen/pages'
import { FeedbackProvider } from './specimen/ux'
import type { Lang } from './specimen/fixture'

/**
 * Routes
 *   /                         gallery
 *   /catalog                  pattern catalog
 *   /compare?ids=a,b&page=…   side-by-side
 *   /s/:id                    style overview
 *   /s/:id/mobile             phone frames
 *   /s/:id/landing|app|form|components   specimen pages
 * Query: mode=light|dark  lang=en|zh  embed=1 (no toolbar)  open=<projectId>  notice=1
 */
export default function App() {
  const { path, query } = useLocation()
  if (path === '/' || path === '') return <Gallery />
  if (path === '/catalog') return <Catalog />
  if (path === '/compare') return <Compare />

  const m = path.match(/^\/s\/([a-z0-9-]+)(?:\/([a-z]+))?\/?$/)
  if (!m) return <div style={{ padding: 40 }}>Not found</div>
  const [, id, page] = m
  if (!page) return <Overview id={id} />
  if (page === 'mobile') return <MobilePreview id={id} />

  const loaded = getStyle(id)
  if (!loaded?.style) return <Overview id={id} />
  const style = loaded.style
  const qMode = query.get('mode') as Mode | null
  const mode: Mode = qMode && style.color.modes.includes(qMode) ? qMode : style.color.defaultMode
  const lang: Lang = query.get('lang') === 'zh' ? 'zh' : 'en'
  const embed = query.get('embed') === '1' || query.get('shot') === '1'

  const Page = { landing: LandingPage, app: AppPage, form: FormPage, components: ComponentsPage }[page]
  if (!Page) return <div style={{ padding: 40 }}>Unknown page</div>

  return (
    <StyleProvider style={style} mode={mode} lang={lang}>
      <FeedbackProvider key={`${id}-${lang}-${page}`}>
        <Page key={`${id}-${lang}`} />
      </FeedbackProvider>
      {!embed && <LabToolbar id={id} page={page} mode={mode} lang={lang} modes={style.color.modes} />}
    </StyleProvider>
  )
}
