import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { checkProject } from './project-check.mjs'

const sample = new URL('../examples/ui-liquid-glass/', import.meta.url)
const read = path => readFileSync(new URL(path, sample), 'utf8')
const js = source => 'data:text/javascript;charset=utf-8,' + encodeURIComponent(source)
const { mount } = await import(js(read('ui/page.js')))

test('the page-only example has ESM and HTML entries with no extra permissions', () => {
  const result = checkProject(fileURLToPath(sample))
  assert.deepEqual(result.errors, [])
  assert.equal(result.manifest.ui.entry, 'ui/page.js')
  assert.equal(result.manifest.permissions, undefined)
  assert.match(read('ui/index.html'), /import \{ mount \} from '\.\/page\.js'/)
  assert.match(read('ui/index.html'), /window\.DIAN115Plugin/)
})

test('the public guide covers all typed component and effect names', () => {
  const types = read('../sdk/liquid-glass.d.ts')
  const guide = read('../../reference/ui-liquid-glass.md')
  const list = types.slice(types.indexOf('export type GlassComponent'), types.indexOf('export type GlassTone'))
  const names = Array.from(list.matchAll(/'([A-Za-z]+)'/g), m => m[1])
  assert.equal(new Set(names).size, names.length)
  assert.ok(names.includes('AppDrawer') && names.includes('sweep'))
  for (const name of names) assert.ok(guide.includes('`' + name + '`'), name)
})

function createElement() {
  return {
    style: {},
    append(node) { this.node = node },
    replaceChildren(button, text) { this.back = button; this.lastChild = text },
    remove() { this.removed = true },
  }
}

test('older hosts and failed dynamic imports keep a working return button', async t => {
  const previous = globalThis.document
  globalThis.document = { createElement }
  t.after(() => { if (previous) globalThis.document = previous; else delete globalThis.document })
  for (const styles of [null, { porcelain: { v1: 'unchanged' } }, { liquidGlass: { v1: js('throw Error("unavailable")') } }]) {
    let closed = 0
    const target = createElement()
    const stop = await mount(target, {
      navigation: { close() { closed++ } },
      ui: styles ? { styles } : undefined,
    })
    assert.ok(target.node.lastChild.textContent)
    target.node.back.onclick()
    assert.equal(closed, 1)
    stop()
    assert.ok(target.node.removed)
  }
})
