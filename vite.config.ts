import { createHash } from 'node:crypto'
import { readdirSync, readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import { optimize, type CustomPlugin, type PluginConfig } from 'svgo'

const IMG_DIR = fileURLToPath(new URL('./src/assets/img', import.meta.url)).replace(/\\/g, '/')
// One sprite per folder in src/assets/img/, so each section only downloads its own images.
const SPRITES = ['skills', 'experience', 'certifications', 'education']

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

// Extra clean-up for logos. Every <style> rule is moved onto its elements, because Firefox applies the
// CSP below to a sprite's <style> blocks and would paint those logos black. <title> is dropped because
// it would show as a tooltip, which an <img> never does.
const logoPlugins: PluginConfig[] = [{ name: 'inlineStyles', params: { onlyMatchedOnce: false } }, 'removeTitle']

// One <symbol> per file in src/assets/img/<name>/, id = path inside it without ".svg"
// (e.g. "languages/python" in the skills sprite).
function buildSprite(name: string): string {
  const dir = `${IMG_DIR}/${name}`
  const symbols = (readdirSync(dir, { recursive: true }) as string[])
    .map((file) => file.replace(/\\/g, '/'))
    .filter((file) => file.endsWith('.svg'))
    .sort()
    .map((file) => {
      const id = file.replace(/\.svg$/, '')
      return optimize(readFileSync(`${dir}/${file}`, 'utf8'), {
        plugins: [
          ...(name === 'skills' ? [] : logoPlugins),
          'preset-default',
          { name: 'prefixIds', params: { prefix: id.replace(/[^\w-]/g, '-') } },
          toSymbol(id),
        ],
      }).data
    })
  return `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">${symbols.join('')}</svg>`
}

// Combines each folder's SVGs into a single sprite at build time (served from memory in dev).
// `import spriteUrl from 'virtual:<name>-sprite'` gives its URL, base path included.
function svgSprites(): Plugin {
  let base = '/'
  let isBuild = false
  const fileNames: Record<string, string> = {}
  const spriteName = (id: string) => SPRITES.find((name) => id === `virtual:${name}-sprite`)
  return {
    name: 'svg-sprites',
    configResolved(config) {
      base = config.base
      isBuild = config.command === 'build'
    },
    buildStart() {
      if (!isBuild) return
      for (const name of SPRITES) {
        const source = buildSprite(name)
        fileNames[name] = `assets/${name}-sprite-${createHash('sha1').update(source).digest('hex').slice(0, 8)}.svg`
        this.emitFile({ type: 'asset', fileName: fileNames[name], source })
      }
    },
    resolveId: (id) => (spriteName(id) ? `\0${id}` : null),
    load(id) {
      const name = spriteName(id.slice(1))
      if (!id.startsWith('\0') || !name) return
      return `export default ${JSON.stringify(`${base}${isBuild ? fileNames[name] : `${name}-sprite.svg`}`)}`
    },
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const name = SPRITES.find((sprite) => req.url?.split('?')[0] === `${base}${sprite}-sprite.svg`)
        if (!name) return next()
        res.setHeader('Content-Type', 'image/svg+xml')
        res.end(buildSprite(name))
      })
    },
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
  plugins: [react(), svgSprites(), contentSecurityPolicy()],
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
