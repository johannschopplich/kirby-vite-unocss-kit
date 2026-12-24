import type { Plugin } from 'vite'
import { defineConfig } from 'vite'
import FullReload from 'vite-plugin-full-reload'
import { breakpoints } from './src/breakpoints.ts'

export default defineConfig(({ command }) => ({
  root: 'src',
  base: command === 'build' ? '/dist/' : '/',
  // The linked dev stylesheet resolves its root-absolute URLs against this server.
  // A build would prefix them with `base` instead.
  publicDir: command === 'serve' ? '../public' : false,

  build: {
    outDir: '../public/dist',
    emptyOutDir: true,
    manifest: true,
    rolldownOptions: {
      input: ['/main.ts', '/styles/main.css'],
    },
  },

  css: {
    transformer: 'lightningcss',
    lightningcss: {
      drafts: { customMedia: true },
    },
  },

  plugins: [appendCustomMedia(), FullReload('site/{snippets,templates}/**/*')],

  server: {
    strictPort: true,
    cors: true,
  },
}))

/**
 * Appends the breakpoint custom media to a stylesheet entry, which covers the
 * files it imports, so CSS and UnoCSS read the same px widths.
 */
function appendCustomMedia(): Plugin {
  const rules = Object.entries(breakpoints).flatMap(([name, width]) => [
    `@custom-media --${name} (min-width: ${width}px);`,
    // 0.1px under the min-width, like UnoCSS's `max-*` variants.
    `@custom-media --below-${name} (max-width: ${width - 0.1}px);`,
  ])

  return {
    name: 'append-custom-media',
    enforce: 'pre',
    transform: {
      // A `?raw` or `?url` import arrives as JavaScript.
      filter: { id: { include: /\.css(?:\?|$)/, exclude: /[?&](?:raw|url)(?:&|$)/ } },
      // Appended, since only `@charset` and `@layer` may precede an `@import`.
      handler: (code) => `${code}\n${rules.join('\n')}`,
    },
  }
}
