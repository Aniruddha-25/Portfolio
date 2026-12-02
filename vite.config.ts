import { createHash } from 'node:crypto'
import { readdirSync, readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import { optimize, type CustomPlugin } from 'svgo'

const SKILLS_DIR = fileURLToPath(new URL('./src/assets/img/skills', import.meta.url)).replace(/\\/g, '/')
const VIRTUAL_ID = 'virtual:skills-sprite'

// SVGO plugin: turn the file's root <svg> into a <symbol> (keeping its root attributes, e.g. fill).
const toSymbol = (id: string): CustomPlugin => ({
  name: 'toSymbol',
  fn: () => ({
    element: {
      enter(node, parent) {
        if (node.name !== 'svg' || parent.type !== 'root') return
        const { width, height } = node.attributes
        node.name = 'symbol'
        node.attributes.id = id
        if (!node.attributes.viewBox && parseFloat(width) && parseFloat(height)) {
          node.attributes.viewBox = `0 0 ${parseFloat(width)} ${parseFloat(height)}`
        }
        for (const attr of ['xmlns', 'xmlns:xlink', 'width', 'height', 'version', 'x', 'y']) delete node.attributes[attr]
      },
    },
  }),
})

// One <symbol> per file in src/assets/img/skills/, id = "<folder>/<file name>" (e.g. "languages/python").
function buildSprite(): string {
  const symbols = (readdirSync(SKILLS_DIR, { recursive: true }) as string[])
    .map((file) => file.replace(/\\/g, '/'))
    .filter((file) => file.endsWith('.svg'))
    .sort()
    .map((file) => {
      const id = file.replace(/\.svg$/, '')
      return optimize(readFileSync(`${SKILLS_DIR}/${file}`, 'utf8'), {
        plugins: ['preset-default', { name: 'prefixIds', params: { prefix: id.replace(/[^\w-]/g, '-') } }, toSymbol(id)],
      }).data
    })
  return `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">${symbols.join('')}</svg>`
}

// Combines all skill icons into a single sprite at build time (served from memory in dev) and preloads it.
// `import spriteUrl from 'virtual:skills-sprite'` gives its URL, base path included.
function skillsSprite(): Plugin {
  let base = '/'
  let isBuild = false
  let fileName = ''
  const url = () => `${base}${isBuild ? fileName : 'skills-sprite.svg'}`

  return {
    name: 'skills-sprite',
    enforce: 'pre',
    configResolved(config) {
      base = config.base
      isBuild = config.command === 'build'
    },
    buildStart() {
      if (!isBuild) return
      const source = buildSprite()
      fileName = `assets/skills-sprite-${createHash('sha1').update(source).digest('hex').slice(0, 8)}.svg`
      this.emitFile({ type: 'asset', fileName, source })
    },
    resolveId: (id) => (id === VIRTUAL_ID ? `\0${id}` : null),
    load(id) {
      if (id === `\0${VIRTUAL_ID}`) return `export default ${JSON.stringify(url())}`
      // Other sections glob all of assets/img/**; keep the skill SVGs out of their bundles (they live in the sprite).
      const file = id.split('?')[0]
      if (file.startsWith(SKILLS_DIR) && file.endsWith('.svg')) return 'export default ""'
    },
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        if (req.url?.split('?')[0] !== `${base}skills-sprite.svg`) return next()
        res.setHeader('Content-Type', 'image/svg+xml')
        res.end(buildSprite())
      })
    },
    transformIndexHtml: () => [
      { tag: 'link', attrs: { rel: 'preload', as: 'image', type: 'image/svg+xml', href: url() }, injectTo: 'head' },
    ],
  }
}

// GitHub Pages cannot send headers, so the CSP ships as a <meta> tag. Build only: the dev server's
// hot reload relies on inline scripts and styles.
const CSP = [
  "default-src 'none'",
  "script-src 'self'",
  "style-src 'self'",
  "img-src 'self' data:", // Vite inlines small images as data: URIs
  "connect-src 'self' https://api.emailjs.com", // certificate PDFs and the feedback form
  "object-src 'self' blob:", // certificate viewer <embed>
  "frame-src 'self' blob:", // Chrome renders that embedded PDF in a frame
  "base-uri 'none'",
  "form-action 'none'",
].join('; ')

const contentSecurityPolicy = (): Plugin => ({
  name: 'content-security-policy',
  apply: 'build',
  transformIndexHtml: () => [
    { tag: 'meta', attrs: { 'http-equiv': 'Content-Security-Policy', content: CSP }, injectTo: 'head-prepend' },
  ],
})

// https://vite.dev/config/
// Use '/Portfolio/' base for GitHub Pages builds (set GH_PAGES=1).
// Otherwise serve from root, which works for the Replit dev server and
// the Replit static deployment.
export default defineConfig(() => ({
  base: process.env.GH_PAGES === '1' ? '/Portfolio/' : '/',
  plugins: [react(), skillsSprite(), contentSecurityPolicy()],
  server: {
    host: '0.0.0.0',
    port: 5000,
    allowedHosts: true as const,
  },
  preview: {
    host: '0.0.0.0',
    port: 5000,
    allowedHosts: true as const,
  },
}))
