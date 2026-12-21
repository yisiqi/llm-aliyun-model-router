/**
 * Build client.js from src/client/router.tsx using esbuild.
 *
 * The repository ships the built client.js so the plugin loads with no install
 * step. Run: node build.mjs   (requires esbuild on the machine; see `resolve`).
 *
 * The wrapper mirrors a stock DSH client module: a CommonJS factory evaluated by
 * window.__ModuleLoader__, with the stock modules provided by the host require
 * and local CSS installed through `meta().stylesheets`.
 */
import fs from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
// esbuild is a dev-time tool; point ESBUILD_MODULE at an installed lib/main.js
// when it is not resolvable from this package.
const esbuild = await import(process.env.ESBUILD_MODULE ?? 'esbuild')

const here = path.dirname(fileURLToPath(import.meta.url))
const entry = path.join(here, 'src/client/router.tsx')
const outFile = path.join(here, 'client.js')
// One stylesheet entry holds esbuild's combined CSS (the native module and ours).
const stylesheetKey = 'src/client/aliyun-models.module.css'

const result = await esbuild.build({
  absWorkingDir: here,
  entryPoints: [entry],
  bundle: true,
  write: false,
  format: 'cjs',
  platform: 'browser',
  target: 'es2022',
  jsx: 'automatic',
  loader: { '.module.css': 'local-css' },
  outdir: 'out',
  external: ['react', 'react/jsx-runtime', '@deepseek-ai/dsh-client-ui-primitives/client'],
  define: { 'process.env.NODE_ENV': '"production"' },
  logLevel: 'warning',
  metafile: true,
})
const js = result.outputFiles.find(f => f.path.endsWith('.js')).text
const css = result.outputFiles.filter(f => f.path.endsWith('.css')).map(f => f.text.trim()).join('\n')
for (const spec of ['react', 'react/jsx-runtime', '@deepseek-ai/dsh-client-ui-primitives/client']) {
  if (!js.includes(`require(${JSON.stringify(spec)})`)) console.warn(`warning: bundle does not reference host module ${spec}`)
}
const wrapper = [
  '/**',
  ' * Browser half: the Aliyun Model Router provider card for Settings → Models.',
  ' *',
  ' * Built by build.mjs from src/client/router.tsx. The model list, API key',
  ' * field, fold, footer and CSS module are copied from DSH’s own Models page;',
  ' * only the API protocol/URL and OSS fields are specific to this provider.',
  ' */',
  'window.__ModuleLoader__.load({',
  "  id: '@local/llm-aliyun-model-router',",
  '  factory(require) {',
  '    var module = { exports: {} };',
  '    (function (module, exports) {',
  js,
  '    })(module, module.exports);',
  '    return module.exports;',
  '  },',
  '  meta: () => ({ stylesheets: { ' + JSON.stringify(stylesheetKey) + ': { text: () => ' + JSON.stringify(css) + ' } } }),',
  '})',
  '',
].join('\n')
await fs.writeFile(outFile, wrapper)
console.log(`built ${path.relative(here, outFile)} (${wrapper.length} bytes); css ${css.length} bytes`)
