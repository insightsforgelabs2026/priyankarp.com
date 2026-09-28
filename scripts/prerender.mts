/**
 * Static prerender — runs after `vite build`.
 * Builds the server bundle into a temp dir, renders every public route to
 * static HTML (per-route title/description/canonical/OG), and writes
 * dist/<route>/index.html files. The client then hydrates the identical
 * markup, so the visual design and interactions are unchanged.
 */
import { build } from 'vite'
import { transformSync } from 'esbuild'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const tmpOut = path.resolve(root, 'node_modules', '.prerender-ssr')
const dist = path.resolve(root, 'dist')

await build({
  root,
  logLevel: 'silent',
  mode: 'production',
  define: { 'process.env.NODE_ENV': '"production"' },
  build: {
    ssr: 'src/entry-server.tsx',
    outDir: tmpOut,
    emptyOutDir: true,
  },
})

// The SSR bundle above is emitted with dev-mode JSX (jsxDEV + dev call
// signature). Rewrite it to the production runtime so it runs under plain node.
{
  const file = path.join(tmpOut, 'entry-server.js')
  const out = path.join(tmpOut, 'entry-server.prod.js')
  let src = fs.readFileSync(file, 'utf-8')
  src = src
    .replace(/jsxDEV/g, 'jsx')
    .replace(/"react\/jsx-dev-runtime"/g, '"react/jsx-runtime"')
    // dev call shape: jsx(type, props, key, isStatic, source, self) -> prod: jsx(type, props, key?)
    .replace(/\}, void 0, (?:true|false), \{\s*fileName[\s\S]{0,300}?\}, this \}\)/g, '})')
    .replace(/\}, void 0, (?:true|false), \{\}, \{\}, this \}\)/g, '})')
  const r = transformSync(src, { loader: 'js' })
  fs.writeFileSync(out, r.code)
}

const { render, allRoutes, routeMeta, SITE } = (await import(
  `${pathToFileURL(path.join(tmpOut, 'entry-server.prod.js')).href}?t=${Date.now()}`
)) as {
  render: (url: string) => string
  allRoutes: string[]
  routeMeta: (p: string) => { title: string; description: string }
  SITE: string
}

const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf-8')
const assetRefs = template.match(/<script type="module"[^>]*><\/script>|<link rel="stylesheet"[^>]*>/g) ?? []

function head(templateHtml: string, title: string, description: string, url: string): string {
  let h = templateHtml
  // title
  h = h.replace(/<title>[^<]*<\/title>/, `<title>${title}</title>`)
  // description
  h = h.replace(
    /<meta name="description" content="[^"]*" \/>/,
    `<meta name="description" content="${description}" />`,
  )
  // canonical
  h = h.replace(/<link rel="canonical" href="[^"]*" \/>/, `<link rel="canonical" href="${url}" />`)
  // OG
  h = h.replace(/<meta property="og:title" content="[^"]*" \/>/, `<meta property="og:title" content="${title}" />`)
  h = h.replace(
    /<meta property="og:description" content="[^"]*" \/>/,
    `<meta property="og:description" content="${description}" />`,
  )
  h = h.replace(/<meta property="og:url" content="[^"]*" \/>/, `<meta property="og:url" content="${url}" />`)
  // Twitter
  h = h.replace(/<meta name="twitter:title" content="[^"]*" \/>/, `<meta name="twitter:title" content="${title}" />`)
  h = h.replace(
    /<meta name="twitter:description" content="[^"]*" \/>/,
    `<meta name="twitter:description" content="${description}" />`,
  )
  return h
}

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

let count = 0
for (const route of allRoutes) {
  const appHtml = render(route)
  const m = routeMeta(route)
  const url = `${SITE}${route === '/' ? '/' : route}`
  let html = head(template, esc(m.title), esc(m.description), url)
  // root page keeps its template assets; the placeholder <div id="root"></div> gets the rendered markup
  html = html.replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`)

  const dir = route === '/' ? dist : path.join(dist, route)
  fs.mkdirSync(dir, { recursive: true })
  fs.writeFileSync(path.join(dir, 'index.html'), html)
  count++
}

// 404 fallback page (also used by static hosts) — rendered NotFound route
{
  const m = routeMeta('/__404__')
  let html = head(template, esc(m.title), esc(m.description), `${SITE}/`)
  html = html.replace('<div id="root"></div>', `<div id="root">${render('/__404__')}</div>`)
  fs.writeFileSync(path.join(dist, '404.html'), html)
}

console.log(`prerendered ${count} routes (+404)`)
console.log(`assets: ${assetRefs.length} refs preserved`)
