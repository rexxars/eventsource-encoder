// @env node
import {defineConfig} from 'tsdown'

export default defineConfig({
  entry: ['src/index.ts'],
  format: 'esm',
  platform: 'neutral',
  target: 'es2018',
  dts: true,
  sourcemap: true,
  publint: true,
})
