import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { compileStyles } from '../examples/ui-porcelain/compiler.js';

const root = new URL('../examples/ui-porcelain/', import.meta.url);
const tokens = readFileSync(new URL('tokens.css', root), 'utf8');
const components = readFileSync(new URL('components.css', root), 'utf8');

test('default roles stay opt-in and existing components can use an independent theme scope', () => {
  const defaults = compileStyles(tokens, components);
  assert.match(defaults, /\[data-dian-ui="porcelain"\] \.dp-button/);
  const css = compileStyles(tokens, components, {
    root: '.book-plugin', dark: '.book-plugin[data-mode=dark]',
    followHost: '.book-plugin[data-mode=system]', followHostDark: '.host-dark .book-plugin[data-mode=system]',
    roles: { button: '.save', primary: '.save.primary' },
  });
  assert.match(css, /\.book-plugin :is\(\.save\)/);
  assert.match(css, /\.host-dark \.book-plugin\[data-mode=system\]/);
  assert.doesNotMatch(css, /\[data-dian-ui|\.dp-button|:root|\bbody\s*\{/);
});

test('public loader shares resources across plugins and retries after a failed CSS response', async () => {
  const originalFetch = globalThis.fetch;
  let attempts = 0, broken = true;
  globalThis.fetch = async url => {
    attempts++;
    if (broken) return new Response('<html>old host fallback</html>', { headers: { 'content-type': 'text/html' } });
    return new Response(String(url).endsWith('tokens.css') ? tokens : components, { headers: { 'content-type': 'text/css' } });
  };
  try {
    const { createStyles, version } = await import(new URL('index.js?loader-test', root));
    assert.equal(version, 1);
    await assert.rejects(createStyles(), /公共样式 v1 不可用/);
    broken = false;
    const before = attempts;
    const [a, b] = await Promise.all([createStyles({ root: '.a' }), createStyles({ root: '.b' })]);
    assert.equal(attempts - before, 2);
    assert.match(a, /\.a \.dp-button/); assert.match(b, /\.b \.dp-button/);
    await createStyles(); assert.equal(attempts - before, 2);
  } finally { globalThis.fetch = originalFetch; }
});
