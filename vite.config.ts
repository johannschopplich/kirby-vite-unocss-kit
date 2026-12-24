import type { Plugin as PostCSSPlugin } from 'postcss'
import postcssCustomMedia from 'postcss-custom-media'
import postcssNesting from 'postcss-nesting'
import { defineConfig } from 'vite'
import FullReload from 'vite-plugin-full-reload'
import { breakpoints } from './src/breakpoints.ts'

export default defineConfig(({ command }) => ({
  root: 'src',
  base: command === 'build' ? '/dist/' : '/',

  build: {
    outDir: '../public/dist',
    emptyOutDir: true,
    manifest: true,
    rolldownOptions: {
      input: ['/main.ts', '/styles/main.css'],
    },
  },

  css: {
    postcss: {
      plugins: [prependCustomMedia(), postcssCustomMedia(), postcssNesting()],
    },
  },

  plugins: [FullReload('site/{snippets,templates}/**/*')],

  server: {
    strictPort: true,
    cors: true,
  },
}))

function prependCustomMedia(): PostCSSPlugin {
  const rules = Object.entries(breakpoints).flatMap(([name, width]) => [
    `@custom-media --${name} (min-width: ${width}px);`,
    // Matches UnoCSS's `max-*` variants.
    `@custom-media --below-${name} (max-width: ${width - 0.1}px);`,
  ])

  return {
    postcssPlugin: 'postcss-prepend-custom-media',
    Once(root) {
      root.prepend(rules.join('\n'))
    },
  }
}
