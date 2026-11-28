import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import { fileURLToPath, URL } from 'node:url'

/** Preload the three Latin font files used above the fold to avoid a font-swap layout shift. */
function preloadFonts(): Plugin {
  const wanted = [/fraunces-latin-opsz-normal/, /fraunces-latin-opsz-italic/, /manrope-latin-wght-normal/]
  return {
    name: 'preload-fonts',
    apply: 'build',
    transformIndexHtml: {
      order: 'post',
      handler(_html, ctx) {
        const files = Object.keys(ctx.bundle ?? {}).filter((f) => f.endsWith('.woff2') && wanted.some((w) => w.test(f)))
        return files.map((f) => ({ tag: 'link', attrs: { rel: 'preload', href: `${process.env.VITE_PREVIEW ? './' : '/'}${f}`, as: 'font', type: 'font/woff2', crossorigin: '' }, injectTo: 'head-prepend' as const }))
      },
    },
  }
}

// On Vercel, without an explicit VITE_SITE_URL, point canonical/OG URLs at the project's own production domain
// so link previews (WhatsApp, social) resolve. Set VITE_SITE_URL once the real domain is connected.
if (!process.env.VITE_SITE_URL && process.env.VERCEL_PROJECT_PRODUCTION_URL) {
  process.env.VITE_SITE_URL = `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
}

export default defineConfig({
  base: process.env.VITE_PREVIEW ? './' : '/',
  plugins: [react(), preloadFonts()],
  resolve: { alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) } },
  build: {
    target: 'es2020',
    cssCodeSplit: true,
    chunkSizeWarningLimit: 900,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('preload-helper') || id.includes('commonjsHelpers')) return 'react'
          if (id.includes('node_modules')) {
            if (/three|@react-three|maath|troika|meshline|stats|camera-controls/.test(id)) return 'three'
            if (/gsap|lenis/.test(id)) return 'motion'
            if (/framer-motion/.test(id)) return 'framer'
            if (/react-dom|react-router|scheduler|react-helmet|\/react\//.test(id)) return 'react'
          }
        },
      },
    },
  },
})
