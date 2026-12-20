// Scans public/images, writes thumbnails to public/thumbs and sizes to src/data/manifest.json. Runs automatically on dev/build.
import sharp from 'sharp'
import { readdirSync, statSync, mkdirSync, writeFileSync, existsSync } from 'fs'
import { join, dirname } from 'path'
const ROOT = 'public/images', THUMBS = 'public/thumbs', ok = /\.(jpe?g|png|webp|avif)$/i
const walk = d => readdirSync(d).flatMap(f => { const p = join(d, f); return statSync(p).isDirectory() ? walk(p) : ok.test(f) ? [p] : [] })
const out = {}
for (const p of walk(ROOT)) {
  const key = p.slice(ROOT.length + 1).split('\\').join('/')
  const m = await sharp(p).metadata(); const sw = (m.orientation ?? 1) >= 5
  out[key] = { w: sw ? m.height : m.width, h: sw ? m.width : m.height }
  const t = join(THUMBS, key.replace(/\.\w+$/, '.webp'))
  if (!existsSync(t) || statSync(t).mtimeMs < statSync(p).mtimeMs) { mkdirSync(dirname(t), { recursive: true }); await sharp(p).rotate().resize(700, 700, { fit: 'inside', withoutEnlargement: true }).webp({ quality: 72 }).toFile(t) }
}
writeFileSync('src/data/manifest.json', JSON.stringify(out, null, 1)); console.log(`images: ${Object.keys(out).length}`)
