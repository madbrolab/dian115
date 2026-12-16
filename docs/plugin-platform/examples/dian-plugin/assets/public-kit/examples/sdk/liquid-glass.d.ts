/** Optional page module, resolved from ctx.ui.styles.liquidGlass.v1. No background API. */
import type { PageMotion, PluginContext } from './index.js'
export type GlassComponent =
  | 'Alert'
  | 'AutoComplete'
  | 'Avatar'
  | 'BackTop'
  | 'Badge'
  | 'Breadcrumb'
  | 'BreadcrumbItem'
  | 'Button'
  | 'ButtonGroup'
  | 'Card'
  | 'Cascader'
  | 'Checkbox'
  | 'CheckboxGroup'
  | 'Code'
  | 'Collapse'
  | 'CollapseItem'
  | 'ColorPicker'
  | 'DataTable'
  | 'DatePicker'
  | 'Descriptions'
  | 'DescriptionsItem'
  | 'Dialog'
  | 'Divider'
  | 'Drawer'
  | 'DrawerContent'
  | 'Dropdown'
  | 'DynamicInput'
  | 'DynamicTags'
  | 'Ellipsis'
  | 'Empty'
  | 'Form'
  | 'FormItem'
  | 'Gi'
  | 'Grid'
  | 'GridItem'
  | 'Icon'
  | 'Image'
  | 'ImageGroup'
  | 'Input'
  | 'InputGroup'
  | 'InputGroupLabel'
  | 'InputNumber'
  | 'Layout'
  | 'LayoutContent'
  | 'LayoutFooter'
  | 'LayoutHeader'
  | 'LayoutSider'
  | 'List'
  | 'ListItem'
  | 'Log'
  | 'Menu'
  | 'Mention'
  | 'Modal'
  | 'NumberAnimation'
  | 'Pagination'
  | 'Popconfirm'
  | 'Popover'
  | 'Progress'
  | 'Radio'
  | 'RadioButton'
  | 'RadioGroup'
  | 'Rate'
  | 'Result'
  | 'Scrollbar'
  | 'Select'
  | 'Skeleton'
  | 'Slider'
  | 'Space'
  | 'Spin'
  | 'Statistic'
  | 'Step'
  | 'Steps'
  | 'Switch'
  | 'Tab'
  | 'TabPane'
  | 'Table'
  | 'Tabs'
  | 'Tag'
  | 'Text'
  | 'Thing'
  | 'TimePicker'
  | 'Timeline'
  | 'TimelineItem'
  | 'Tooltip'
  | 'Tree'
  | 'TreeSelect'
  | 'Upload'
  | 'UploadDragger'
  | 'VirtualList'
  | 'Watermark'
  | 'AppCardHeading'
  | 'AppDataTable'
  | 'AppDateTimePicker'
  | 'AppDrawer'
  | 'AppEmptyState'
  | 'AppFormField'
  | 'AppFormGrid'
  | 'AppIconButton'
  | 'AppMetricGroup'
  | 'AppMetricItem'
  | 'AppModal'
  | 'AppPageHeader'
  | 'AppPaginationBar'
  | 'AppSaveBar'
  | 'AppSectionNav'
  | 'AppSegmentControl'
  | 'AppSegmentTabs'
  | 'AppSettingRow'
  | 'AppSurface'
  | 'AppToolbar'
  | 'ActionButton'
  | 'Search'
  | 'CacheStatCard'
  | 'CacheStatGrid'
  | 'CacheTabShell'
  | 'CacheToolbar'
  | 'CalendarDateInput'
  | 'MediaLibrarySelect'
  | 'MediaPosterGrid'
  | 'ChatMarkdown'
  | 'ResourceBadgeIcon'
  | 'Transition'
  | 'TransitionGroup'
  | 'SlideConfirm'
  | 'DateReel'
  | 'Accordion'
  | 'AccordionItem'
  | 'DropdownMenu'
export type GlassEffect = 'sweep' | 'unfold' | 'reveal' | 'press' | 'slide' | 'pulse' | 'ripple' | 'toast' | 'dismiss'
export type GlassTone = 'info' | 'success' | 'warning' | 'error'
export type GlassProps = Record<string, unknown>
export type GlassRender = (h: GlassFactory) => unknown
/** Use lowercase names for native elements. Children can be text, nodes, arrays or named slot functions. */
export type GlassFactory = (name: GlassComponent | keyof HTMLElementTagNameMap, props?: GlassProps | null, children?: unknown) => unknown
export interface GlassOptions {
  /** 'host' follows the user's preference. Overrides can only reduce motion. */
  motion?: PageMotion | 'host'
  /** Skip the component renderer for an existing application or native markup. */
  components?: boolean
  /** Disable automatic WebGL, page entrances and popover effects. */
  effects?: boolean
}
export interface GlassSession {
  readonly mode: PageMotion
  readonly theme: 'light' | 'dark'
  setMotion(mode: PageMotion | 'host'): void
  animate(target: HTMLElement, effect: GlassEffect, origin?: HTMLElement): () => void
  dispose(): void
}
export interface GlassUI extends GlassSession {
  render(view: GlassRender): void
  toast(text: string, tone?: GlassTone): () => void
  notify(title: string, content: string, tone?: GlassTone): () => void
  confirm(text: string, options?: {title?: string; positive?: string; negative?: string; tone?: GlassTone}): Promise<boolean>
}
export interface LiquidGlassV1 {
  readonly version: 1
  readonly components: readonly GlassComponent[]
  readonly effects: readonly GlassEffect[]
  createStyles(): string
  mount(root: HTMLElement, ctx: PluginContext, options?: GlassOptions & {components?: true}): Promise<GlassUI>
  mount(root: HTMLElement, ctx: PluginContext, options: GlassOptions): Promise<GlassSession>
}
