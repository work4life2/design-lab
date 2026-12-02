/**
 * npm run new -- <id> [--from <existing-id>] [--name "Display Name"]
 * Scaffolds styles/<id>/style.json by copying another style (default: the template).
 * Usually the AI writes style.json directly; this is for manual starts.
 */
import fs from 'node:fs'
import path from 'node:path'
import { ROOT, STYLES_DIR, arg, c, positionals } from './lib'

const [id] = positionals()
if (!id || !/^[a-z0-9-]+$/.test(id)) {
  console.log('usage: npm run new -- <kebab-id> [--from <id>] [--name "Name"]')
  process.exit(1)
}
const dir = path.join(STYLES_DIR, id)
if (fs.existsSync(dir)) {
  console.log(c.red(`styles/${id} already exists`))
  process.exit(1)
}
const from = arg('from')
const src = from ? path.join(STYLES_DIR, from, 'style.json') : path.join(ROOT, 'scripts/template.style.json')
const style = JSON.parse(fs.readFileSync(src, 'utf8'))
style.meta = {
  ...style.meta,
  id,
  name: arg('name') ?? id.replace(/-/g, ' ').replace(/\b\w/g, (m: string) => m.toUpperCase()),
  status: 'draft',
  rating: undefined,
  parents: from ? [from] : undefined,
  createdAt: new Date().toISOString().slice(0, 10),
}
fs.mkdirSync(dir, { recursive: true })
fs.writeFileSync(path.join(dir, 'style.json'), JSON.stringify(style, null, 2) + '\n')
console.log(c.green(`✓ styles/${id}/style.json`) + c.dim(` (from ${from ?? 'template'}) — open /s/${id}/landing`))
