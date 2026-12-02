/**
 * npm run shoot [id ...] [--zh]
 * Boots Vite, opens each specimen page in headless Chrome and writes PNGs to styles/<id>/shots/.
 * The AI looks at these to self-critique; the gallery uses landing-desktop as the thumbnail.
 */
import fs from 'node:fs'
import path from 'node:path'
import { createServer } from 'vite'
import { chromium } from 'playwright-core'
import { STYLES_DIR, c, flag, listStyleIds, loadStyle, positionals, ROOT } from './lib'

const ids = positionals().length ? positionals() : listStyleIds()
const withZh = flag('zh')

const DESKTOP = { width: 1440, height: 900 }
const MOBILE = { width: 390, height: 844 }

type Shot = { name: string; page: string; vp: { width: number; height: number }; q?: Record<string, string>; full?: boolean; maxH?: number }
function plan(alt: string | null): Shot[] {
  const s: Shot[] = [
    { name: 'landing-desktop', page: 'landing', vp: DESKTOP },
    { name: 'landing-full', page: 'landing', vp: DESKTOP, full: true, maxH: 6000 },
    { name: 'app-desktop', page: 'app', vp: DESKTOP, q: { open: 'kst', notice: '1' } },
    { name: 'app-list', page: 'app', vp: DESKTOP },
    { name: 'form-desktop', page: 'form', vp: DESKTOP },
    { name: 'components-full', page: 'components', vp: DESKTOP, full: true, maxH: 7000 },
    { name: 'landing-mobile', page: 'landing', vp: MOBILE },
    { name: 'app-mobile', page: 'app', vp: MOBILE },
  ]
  if (alt) s.push({ name: `landing-desktop-${alt}`, page: 'landing', vp: DESKTOP, q: { mode: alt } }, { name: `app-desktop-${alt}`, page: 'app', vp: DESKTOP, q: { mode: alt, open: 'kst' } })
  if (withZh) s.push({ name: 'landing-desktop-zh', page: 'landing', vp: DESKTOP, q: { lang: 'zh' } }, { name: 'app-desktop-zh', page: 'app', vp: DESKTOP, q: { lang: 'zh' } })
  return s
}

const server = await createServer({ root: ROOT, server: { port: 5199, strictPort: false }, logLevel: 'error' })
await server.listen()
const base = server.resolvedUrls!.local[0].replace(/\/$/, '')
const browser = await chromium.launch({ channel: 'chrome', headless: true })

let failed = 0
try {
  for (const id of ids) {
    const { style, error } = loadStyle(id)
    if (!style) {
      console.log(c.red(`✗ ${id}: ${error}`))
      failed++
      continue
    }
    const dir = path.join(STYLES_DIR, id, 'shots')
    fs.mkdirSync(dir, { recursive: true })
    const alt = style.color.modes.length > 1 ? style.color.modes.find((m) => m !== style.color.defaultMode)! : null
    const errors: string[] = []
    for (const s of plan(alt)) {
      const ctx = await browser.newContext({ viewport: s.vp, deviceScaleFactor: 1, reducedMotion: 'reduce' })
      const page = await ctx.newPage()
      page.on('pageerror', (e) => errors.push(`${s.name}: ${e.message}`))
      page.on('console', (m) => m.type() === 'error' && !m.text().includes('favicon') && errors.push(`${s.name}: ${m.text()}`))
      const q = new URLSearchParams({ shot: '1', ...(s.q ?? {}) })
      await page.goto(`${base}/s/${id}/${s.page}?${q}`, { waitUntil: 'networkidle' })
      await page.waitForSelector('html[data-ready]', { timeout: 20000 }).catch(() => errors.push(`${s.name}: fonts/style never became ready`))
      await page.waitForTimeout(700)
      const file = path.join(dir, `${s.name}.png`)
      if (s.full) {
        const h = await page.evaluate(() => document.documentElement.scrollHeight)
        await page.screenshot({ path: file, clip: { x: 0, y: 0, width: s.vp.width, height: Math.min(h, s.maxH ?? h) }, fullPage: true })
      } else {
        await page.screenshot({ path: file })
      }
      await ctx.close()
    }
    if (errors.length) {
      failed++
      console.log(c.yellow(`! ${id}: shots written, but the page reported errors:`))
      ;[...new Set(errors)].slice(0, 8).forEach((e) => console.log(c.yellow(`    ${e}`)))
    } else console.log(c.green(`✓ ${id}`) + c.dim(` → styles/${id}/shots/`))
  }
} finally {
  await browser.close()
  await server.close()
}
process.exit(failed ? 1 : 0)
