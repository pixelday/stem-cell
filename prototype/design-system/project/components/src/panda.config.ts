import { defineConfig } from '@pandacss/dev'
import { stemCell } from './src/theme/preset'

export default defineConfig({
  presets: ['@pandacss/preset-base', stemCell],
  preflight: true,
  jsxFramework: 'react',
  strictTokens: true,
  include: ['./src/**/*.{ts,tsx,astro}'],
  exclude: [],
  outdir: 'styled-system',
})
