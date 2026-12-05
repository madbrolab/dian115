export const version: 1;
export interface StyleOptions {
  /** The plugin's own root selector; never select the host html/body. */
  root?: string;
  dark?: string;
  followHost?: string;
  followHostDark?: string;
  /** Optional aliases for existing components; omitted roles remain unstyled. */
  roles?: Partial<Record<'heading' | 'page-header' | 'surface' | 'toolbar' | 'button' | 'primary' | 'danger' | 'icon-button' | 'segments' | 'segment' | 'field' | 'search' | 'metrics' | 'metric' | 'metric-value' | 'dialog' | 'dialog-header' | 'dialog-footer' | 'table' | 'table-wrap', string>>;
}
export function createStyles(options?: StyleOptions): Promise<string>;
export function bindPorcelainTheme(root: HTMLElement, ctx: {
  theme?: { readonly mode: 'light' | 'dark'; subscribe(fn: (mode: 'light' | 'dark' | { mode: 'light' | 'dark' }) => void): () => void };
  signal?: AbortSignal;
}, options?: { preference?: 'host' | 'light' | 'dark' }): { setPreference(value: 'host' | 'light' | 'dark'): void; dispose(): void };
