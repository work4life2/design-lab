import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import fs from 'node:fs'
import path from 'node:path'

/**
 * Dev-only endpoint so the gallery can write your picks back to disk:
 *   POST /__lab/feedback { id, status?, rating?, note? }
 * - status/rating are written into styles/<id>/style.json (meta.status / meta.rating)
 * - note is appended to styles/<id>/feedback.md with a timestamp
 * The AI reads these files (plus taste-profile.md) on the next generation round.
 */
function labFeedback(): Plugin {
  return {
    name: 'lab-feedback',
    configureServer(server) {
      server.middlewares.use('/__lab/feedback', (req, res) => {
        if (req.method !== 'POST') {
          res.statusCode = 405
          return res.end()
        }
        let body = ''
        req.on('data', (c) => (body += c))
        req.on('end', () => {
          try {
            const { id, status, rating, note } = JSON.parse(body || '{}')
            if (!/^[a-z0-9-]+$/.test(id ?? '')) throw new Error('bad id')
            const dir = path.join(server.config.root, 'styles', id)
            const file = path.join(dir, 'style.json')
            const style = JSON.parse(fs.readFileSync(file, 'utf8'))
            if (status) style.meta.status = status
            if (typeof rating === 'number') style.meta.rating = rating
            fs.writeFileSync(file, JSON.stringify(style, null, 2) + '\n')
            if (note && String(note).trim()) {
              const line = `- ${new Date().toISOString().slice(0, 16).replace('T', ' ')} ${String(note).trim()}\n`
              const fb = path.join(dir, 'feedback.md')
              if (!fs.existsSync(fb)) fs.writeFileSync(fb, `# Feedback — ${id}\n\n`)
              fs.appendFileSync(fb, line)
            }
            res.setHeader('content-type', 'application/json')
            res.end(JSON.stringify({ ok: true }))
          } catch (e) {
            res.statusCode = 400
            res.end(JSON.stringify({ ok: false, error: String(e) }))
          }
        })
      })
    },
  }
}

export default defineConfig({
  plugins: [react(), tailwindcss(), labFeedback()],
  resolve: { alias: { '@': path.resolve(__dirname, 'src') } },
  server: { port: 5180 },
})
