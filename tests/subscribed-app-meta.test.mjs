import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { build } from 'esbuild'
import ts from 'typescript'

const root = resolve(import.meta.dirname, '..')
const flatten = items => items.flatMap(item => [item, ...flatten(item.children || [])])

test('property-base baseMenu sets fixed appId property-base on all 6 owner=app nodes', async () => {
  const built = await build({
    entryPoints: [resolve(root, 'baseMenu.ts')],
    bundle: true,
    write: false,
    platform: 'node',
    format: 'cjs',
  })
  const mod = { exports: {} }
  new Function('require', 'module', 'exports', built.outputFiles[0].text)(() => ({}), mod, mod.exports)
  const rows = flatten(mod.exports.default())
  assert.equal(rows.length, 6)
  for (const row of rows) {
    assert.equal(row.owner, 'app')
    assert.equal(row.appId, 'property-base', `missing fixed appId on ${row.code}`)
  }
})

test('property-base entry declares static metadata without custom shell and provides trilingual locales', () => {
  const source = readFileSync(resolve(root, 'index.ts'), 'utf8').replace(/import\.meta\.glob\([^\n]+\)/g, '{}')
  const code = ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022, esModuleInterop: true },
  }).outputText
  const mod = { exports: {} }
  new Function('require', 'module', 'exports', code)(id => {
    if (id === './package.json') return JSON.parse(readFileSync(resolve(root, 'package.json'), 'utf8'))
    return {
      default: {},
      getModuleRoutesMap: () => ({}),
      moduleRegistry: { register() {} },
    }
  }, mod, mod.exports)

  const entry = mod.exports.default
  assert.equal(entry.getApplicationShell, undefined)
  const meta = entry.getSubscribedAppMeta()
  assert.equal(meta.appId, 'property-base')
  assert.equal(meta.nameKey, 'PropertyBaseSubscribedApp.name')
  assert.equal(meta.descKey, 'PropertyBaseSubscribedApp.desc')

  for (const lang of ['zh', 'en', 'ja']) {
    const locale = JSON.parse(readFileSync(resolve(root, 'locales/lang', `${lang}.json`), 'utf8'))
    assert.ok(locale.PropertyBaseSubscribedApp?.name, `${lang} missing name`)
    assert.ok(locale.PropertyBaseSubscribedApp?.desc, `${lang} missing desc`)
  }
})
