/** Porcelain v1: pure selector adaptation for existing plugin components. */
export function compileStyles(tokens, components, options = {}) {
  const scope = '[data-dian-ui="porcelain"]';
  const root = options.root || scope;
  const dark = options.dark || `${root}[data-dian-theme="dark"]`;
  const follow = options.followHost || `${root}[data-dian-follow-host="true"]`;
  const followDark = options.followHostDark || `${follow}[data-dian-theme="dark"]`;
  const themed = tokens
    .replaceAll(scope + '[data-dian-follow-host="true"][data-dian-theme="dark"]', followDark)
    .replaceAll(scope + '[data-dian-follow-host="true"]', follow)
    .replaceAll(scope + '[data-dian-theme="dark"]', dark)
    .replaceAll(scope, root);
  const roles = options.roles
    ? components.replace(/\.dp-([a-z-]+)/g, (_, role) => options.roles[role] ? `:is(${options.roles[role]})` : ':not(*)')
    : components;
  return themed + '\n' + roles.replaceAll(scope, root);
}
