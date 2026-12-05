/** Optional host-owned UI styles. No framework, DOM changes or business APIs. */
import { compileStyles } from './compiler.js';
export { bindPorcelainTheme } from './theme.js';
export const version = 1;
let resources;
async function readStyles(name) {
  const response = await fetch(new URL(name, import.meta.url), { credentials: 'same-origin', cache: 'no-cache' });
  if (!response.ok || !response.headers.get('content-type')?.includes('text/css')) {
    throw new Error('宿主公共样式 v1 不可用，请更新宿主后重试');
  }
  return response.text();
}
/** Returns scoped CSS; put it after base styles and before plugin overrides. */
export async function createStyles(options = {}) {
  // A failed download can be retried; one page's abort must not cancel another's shared resources.
  resources ||= Promise.all([readStyles('tokens.css'), readStyles('components.css')]).catch(error => {
    resources = undefined;
    throw error;
  });
  const [tokens, components] = await resources;
  return compileStyles(tokens, components, options);
}
