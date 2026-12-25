import type { Theme } from '@unocss/preset-wind4'
import { defineConfig, presetIcons, presetTypography, presetWind4 } from 'unocss'
import { breakpoints } from './src/breakpoints.ts'

export default defineConfig<Theme>({
  configDeps: ['./src/breakpoints.ts'],
  cli: {
    entry: {
      patterns: [
        'site/{snippets,templates}/**/*',
        // TS only: the CLI inlines scanned CSS into `uno.css`,
        // where `main.css`'s `@import './uno.css'` would import itself.
        'src/**/*.ts',
      ],
      outFile: 'src/styles/uno.css',
    },
  },
  theme: {
    breakpoint: Object.fromEntries(
      Object.entries(breakpoints).map(([name, width]) => [name, `${width}px`]),
    ),
  },
  shortcuts: [{ box: 'max-w-7xl mx-auto bg-gray-100 rounded-md shadow-sm p-4' }],
  outputToCssLayers: true,
  presets: [
    presetWind4({
      preflights: {
        reset: true,
      },
    }),
    presetIcons({
      extraProperties: {
        // Forced colors would paint the icon's background in the page color.
        'forced-color-adjust': 'preserve-parent-color',
      },
    }),
    presetTypography(),
  ],
})
