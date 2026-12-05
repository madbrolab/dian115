/** Optional theme binding for an ESM plugin root or an HTML plugin's own html element. */
export function bindPorcelainTheme(root, ctx, { preference = 'host' } = {}) {
  const original = Object.fromEntries(['dianUi', 'dianTheme', 'dianFollowHost'].map(key => [key, root.dataset[key]]));
  let hostMode = ctx.theme?.mode === 'dark' ? 'dark' : 'light';
  let selected = preference;
  let disposed = false;
  function render() {
    root.dataset.dianUi = 'porcelain';
    root.dataset.dianTheme = selected === 'host' ? hostMode : selected === 'dark' ? 'dark' : 'light';
    root.dataset.dianFollowHost = String(selected === 'host');
  }
  render();
  const unsubscribe = ctx.theme?.subscribe?.(value => {
    hostMode = (typeof value === 'string' ? value : value?.mode) === 'dark' ? 'dark' : 'light';
    render();
  });
  function dispose() {
    if (disposed) return;
    disposed = true;
    unsubscribe?.();
    ctx.signal?.removeEventListener('abort', dispose);
    for (const [key, value] of Object.entries(original)) {
      if (value === undefined) delete root.dataset[key]; else root.dataset[key] = value;
    }
  }
  ctx.signal?.addEventListener('abort', dispose, { once: true });
  if (ctx.signal?.aborted) dispose();
  return { setPreference(value) { if (!disposed) { selected = value; render(); } }, dispose };
}
