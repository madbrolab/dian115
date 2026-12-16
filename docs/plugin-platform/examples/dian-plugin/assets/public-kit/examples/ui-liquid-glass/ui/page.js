// This example works with both page.js and index.html. It never writes to the server.
export async function mount(element, ctx) {
  const root = document.createElement('section')
  root.style.cssText = 'max-width:1080px;margin:auto;padding:clamp(12px,3vw,32px);box-sizing:border-box'
  element.append(root)
  let ui
  const close = () => ctx.navigation.close()
  const sidebar = () => ctx.navigation.openSidebar()
  const cleanup = () => { ui?.dispose(); root.remove() }
  const url = ctx.ui?.styles?.liquidGlass?.v1
  try {
    if (!url) throw new Error('此宿主未提供液态玻璃 v1。可以继续使用原插件界面。')
    const glass = await import(url)
    if (ctx.signal?.aborted) { cleanup(); return }
    ui = await glass.mount(root, ctx)
    if (ctx.signal?.aborted) { cleanup(); return }
    const state = {
      tab: 'list', menu: 'all', category: '全部', query: '', selected: '山海之间',
      show: false, drawer: false, notify: true, watched: false, progress: 36, date: Date.now(),
    }
    const items = [
      { title: '山海之间', type: '纪录片' },
      { title: '星河来信', type: '电影' },
      { title: '海岸以北', type: '纪录片' },
    ]
    const update = patch => { Object.assign(state, patch); ui.render(view) }
    const field = key => ({ value: state[key], 'onUpdate:value': value => update({ [key]: value }) })
    function view(h) {
      const button = (title, onClick) => h('Button', { onClick }, title)
      const row = (...children) => h('div', { class: 'dg-row' }, children)
      const action = (item) => update({ selected: item.title, show: true })
      const visible = items.filter(item => item.title.includes(state.query)
        && (state.category === '全部' || state.category === item.type)
        && (state.menu === 'all' || item.title === state.selected))
      const filters = row(
        h('Search', { ...field('query'), placeholder: '按片名搜索', style: 'flex:1 1 180px', inputProps: { 'aria-label': '按片名搜索' } }),
        h('Select', { ...field('category'), style: 'width:120px', options: ['全部','电影','纪录片'].map(label => ({ label, value: label })) }),
        h('DropdownMenu', {
          trigger: 'click', options: [{ key: 'clear', label: '清除筛选' }, { key: 'sweep', label: '播放扫光' }],
          onSelect: key => key === 'clear' ? update({ query: '', category: '全部', menu: 'all' }) : ui.animate(root, 'sweep'),
        }, () => button('更多'))
      )
      const library = h('div', { style: 'display:grid;gap:16px' }, [
        filters,
        h('Menu', { mode: 'horizontal', ...field('menu'), options: [{ key:'all', label:'全部影片' },{ key:'current', label:'当前选择' }] }),
        h('div', { class: 'dg-grid' }, visible.map(item => h('Card', { title: item.title, key: item.title }, {
          default: () => h('Tag', { round:true }, item.type),
          footer: () => h('ActionButton', { onClick: () => action(item) }, '查看详情'),
        }))),
        visible.length ? null : h('Empty', { description: '没有匹配的影片' }),
      ])
      const preferences = h('Accordion', { defaultExpandedNames: ['play'] }, [
        h('AccordionItem', { title: '观看偏好', name: 'play' }, [
          row(h('Switch', { ...field('notify'), 'aria-label':'提醒' }), '提醒',
            h('Checkbox', { checked: state.watched, 'onUpdate:checked': watched => update({ watched }) }, '已看完')),
          h('p', null, '播放进度 ' + state.progress + '%'),
          h('Slider', { ...field('progress'), 'aria-label':'播放进度' }),
          row('计划日期', new Date(state.date).toLocaleDateString(),
            h('DateReel', { mode:'date', value:state.date, onPick: date => update({date}) })),
          h('ButtonGroup', null, [
            button('重置进度', () => update({progress:0})),
            button('保存偏好', () => ui.toast('已在当前页面保存', 'success')),
          ]),
        ]),
      ])
      return [
        row(button('返回插件中心', close), ctx.navigation.openSidebar && button('主菜单', sidebar),
          h('Popover', { trigger: 'click' }, { trigger: () => button('说明'), default: () => '示例数据仅在本页保留。' })),
        h('AppPageHeader', { title: '我的片单', description: '本地演示' }, {
          actions: () => h('Badge', { value: items.length }, () => button('片单摘要', () => update({drawer:true}))),
        }),
        h('Tabs', { type:'segment', ...field('tab') }, [
          h('TabPane', { name:'list', tab:'精选' }, () => library),
          h('TabPane', { name:'prefs', tab:'偏好' }, () => preferences),
        ]),
        h('Modal', { preset:'card', title:state.selected, style:'width:420px', show:state.show,
          'onUpdate:show': show => update({show}) }, () => [
          h('p', null, '将这部影片标记为已看完？'),
          h('SlideConfirm', {
            onCancel: () => update({show:false}),
            onConfirm: () => { update({show:false, watched:true, progress:100}); ui.toast('已标记为看完', 'success') },
          }),
        ]),
        h('AppDrawer', { title:'片单摘要', show:state.drawer, width:400, 'onUpdate:show': drawer => update({drawer}) },
          () => h('AppMetricItem', { label:'影片总数', value:items.length })),
      ]
    }
    ui.render(view)
  } catch (error) {
    ui?.dispose()
    if (ctx.signal?.aborted) { cleanup(); return }
    const back = document.createElement('button')
    back.textContent = '返回插件中心'
    back.style.minHeight = '44px'
    back.onclick = close
    root.replaceChildren(back, document.createElement('p'))
    root.lastChild.textContent = error.message || '未能加载界面'
  }
  return cleanup
}
