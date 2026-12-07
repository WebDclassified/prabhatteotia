// Writes public/sitemap.xml from src/lib/routes.ts, so the sitemap can never
// drift from the pages the Worker actually serves. Runs before every build.
import { writeFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'

import { build } from 'esbuild'

const entry = fileURLToPath(new URL('../src/lib/routes.ts', import.meta.url))
const out = fileURLToPath(new URL('../public/sitemap.xml', import.meta.url))

// routes.ts is TypeScript; bundle it so this plain Node script can read it.
const bundle = await build({ entryPoints: [entry], bundle: true, format: 'esm', platform: 'node', write: false })
const { pageRoutes, siteUrl } = await import(
  `data:text/javascript;base64,${Buffer.from(bundle.outputFiles[0].text).toString('base64')}`
)

const urls = pageRoutes.map((path) => `  <url><loc>${siteUrl}${path === '/' ? '/' : path}</loc></url>`)
const xml = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...urls,
  '</urlset>',
  '',
].join('\n')

await writeFile(out, xml)
console.log(`sitemap: ${pageRoutes.length} pages`)
