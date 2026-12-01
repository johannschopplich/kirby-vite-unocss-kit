import type { Theme } from '@unocss/preset-wind4'
import { defineConfig, presetIcons, presetTypography, presetWind4 } from 'unocss'

export default defineConfig<Theme>({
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
  shortcuts: [{ box: 'max-w-7xl mx-auto bg-gray-100 rounded-md shadow-sm p-4' }],
  outputToCssLayers: true,
  presets: [
    presetWind4({
      preflights: {
        reset: true,
      },
    }),
    presetIcons(),
    presetTypography(),
  ],
})
