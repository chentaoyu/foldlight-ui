'use strict'
const model = JSON.parse($('data').textContent)
const {cases, themes, elements, groups} = model
const params = new URLSearchParams(location.search)
const references = new Set((params.get('refs')||'').split(',').filter(id => Object.hasOwn(model.visuals,id)))
const isDemo = name => Boolean(cases[name].demo)
let current = Object.hasOwn(cases, params.get('case')) ? params.get('case') : '经营看板'
let cleanup = () => {}
const toggle = id => $(id).getAttribute('aria-pressed') === 'true'
const variant = () => (toggle('dark') ? 'dark' : 'light') + (toggle('compact') ? '-compact' : '-regular')
const tokens = () => themes[$('theme').value].variants[variant()]
const css = () => ':root {\n' + Object.entries(tokens()).map(([key,value]) => `  --vc-${key}: ${value};`).join('\n') + '\n}'
function plan(){
  const flow = cases[current]
  return {version:model.version, name:current, ...flow,
    checks:Object.fromEntries(flow.checks.map(id => [id,elements[id]])),
    references:Object.fromEntries([...references].map(id => [id,model.visuals[id]])),
    theme:$('theme').value, variant:variant(), tokens:tokens()}
}
function applyTheme(){
  for(const node of [$('stage'),dialog]){
    for(const [key,value] of Object.entries(tokens())) node.style.setProperty('--vc-'+key,value)
  }
  $('stage').style.colorScheme = toggle('dark') ? 'dark' : 'light'
  if($('trend')) drawTrend()
  const query = new URLSearchParams({case:current,theme:$('theme').value,variant:variant()})
  $('selected').textContent = references.size
  if(references.size) query.set('refs',[...references].join(','))
  try{ history.replaceState(null,'','?'+query) } catch { /* file viewers can restrict history */ }
}
function checkItem(key){
  const [,name,states,outcome] = elements[key]
  return `<div class="line"><strong>${key} · ${name}</strong><small>${states}</small><p>${outcome}</p></div>`
}
function openCase(name, keepTheme=false){
  cleanup()
  cleanup = () => {}
  current = name
  const flow = cases[name]
  if(!keepTheme) $('theme').value = flow.themes[0]
  for(const button of $('examples').children) button.setAttribute('aria-current',button.dataset.name === current)
  $('heading').textContent = name
  $('path').textContent = flow.project + (flow.demo ? '  /  交互样例 · 模拟数据' : '  /  流程清单')
  $('steps').innerHTML = flow.steps.join('<b>→</b>')
  $('recovery').textContent = flow.recovery
  $('checks').textContent = flow.checks.length
  $('simulate').hidden = $('reset').hidden = !flow.demo
  $('fault').checked = false
  report('')
  $('app').replaceChildren()
  applyTheme()
  if(flow.demo){
    cleanup = demos[flow.demo]() || (() => {})
  }else{
    $('app').innerHTML = `<article class="box"><h2>操作与验收</h2><p>${flow.guard}</p>
      ${flow.focus.map(checkItem).join('')}</article>`
  }
}
function browse(){
  show('全部场景','<input type="search" id="query" placeholder="搜索场景、操作或元素编号" aria-label="搜索场景" data-start><div id="matches"></div>')
  const filter = () => {
    const text = $('query').value.trim().toLowerCase()
    const found = Object.entries(cases).filter(([name,c]) =>
      [name,c.project,...c.steps,...c.focus.flatMap(key => [key,elements[key][1]])].join(' ').toLowerCase().includes(text))
    $('matches').innerHTML = found.length ? `<div class="tiles">${found.map(([name,c]) =>
      `<button data-name="${name}">${name}<small>${c.project} · ${c.demo?'可操作':'流程清单'}</small></button>`).join('')}</div>` : '<p>没有匹配的场景，请更换关键词。</p>'
    for(const b of $('matches').querySelectorAll('button')) b.onclick = () => {
      dialog.close()
      openCase(b.dataset.name)
    }
  }
  $('query').oninput = filter
  filter()
}
$('browse').onclick = browse
$('visuals').onclick = () => {
  show('视觉参考',`<p>选中的编号随提示词和 JSON 导出，供实施时参考。样例由主题组合控制。</p>
    <input id="lookup" type="search" placeholder="搜索编号或名称" aria-label="搜索视觉参考" data-start>
    <div class="row"><button id="import">读取选型册组合</button><button id="clearRefs">清空</button><small id="refStatus" role="status"></small></div>
    <div id="options"></div>`)
  function refresh(){
    const term = $('lookup').value.trim().toLowerCase()
    const matches = Object.entries(model.visuals).filter(pair => pair.join(' ').toLowerCase().includes(term))
    $('options').innerHTML = matches.map(([id,name]) =>
      `<label class="line" style="display:block"><input type="checkbox" value="${id}" ${references.has(id)?'checked':''}> ${id}　${name}</label>`).join('') || '没有匹配项'
    $('refStatus').textContent = '已选 '+references.size+' 项'
    applyTheme()
  }
  $('options').onchange = ({target}) => {
    if(target.checked) references.add(target.value)
    else references.delete(target.value)
    $('refStatus').textContent = '已选 '+references.size+' 项'
    applyTheme()
  }
  $('lookup').oninput = refresh
  $('clearRefs').onclick = () => {references.clear();refresh()}
  $('import').onclick = () => {
    let stored
    try{stored = JSON.parse(localStorage.getItem('visual-atlas-01'))}catch{}
    const ids = Array.isArray(stored) ? stored.filter(id => typeof id==='string' && Object.hasOwn(model.visuals,id)) : []
    if(!ids.length){$('refStatus').textContent='当前浏览器未读到组合，可直接按编号勾选。';return}
    ids.forEach(id=>references.add(id))
    refresh()
  }
  refresh()
}
$('library').onclick = () => {
  show('组件分类',`<input type="search" id="componentQuery" placeholder="在全部 ${Object.keys(elements).length} 项中搜索编号或关键词" aria-label="搜索全部元素" data-start>
    <div id="elementMatches"></div><div id="families">`+Object.entries(groups).map(([name,ids]) =>
    `<details><summary>${name} · ${ids.length}</summary>${ids.map(id => {
      const linked = Object.keys(cases).filter(n => cases[n].focus.includes(id))
      const examples = linked.length ? linked : Object.keys(cases).filter(n => cases[n].checks.includes(id)).slice(0,3)
      return checkItem(id) + examples.map(n => `<button data-case="${n}">${n}</button>`).join(' ')
    }).join('')}</details>`).join('')+'</div>')
  $('componentQuery').oninput = () => {
    const term = $('componentQuery').value.trim().toLowerCase()
    $('families').hidden = Boolean(term)
    const ids = Object.keys(elements).filter(key => [key,...elements[key]].join(' ').toLowerCase().includes(term))
    $('elementMatches').innerHTML = term ? ids.map(checkItem).join('') || '没有匹配项' : ''
  }
  for(const b of $('panel').querySelectorAll('[data-case]')) b.onclick = () => {
    dialog.close()
    openCase(b.dataset.case)
  }
}
$('inspect').onclick = () => {
  const flow = cases[current]
  show(current+' · 验收清单',`<p>${flow.guard}</p><h3>关键控件</h3>${flow.focus.map(checkItem).join('')}
    <details><summary>其余检查项</summary>${flow.checks.filter(id=>!flow.focus.includes(id)).map(checkItem).join('')}</details>
    <p>可选动效 · ${Object.entries(flow.motion).map(pair=>pair.join(' ')).join('、')}</p>`)
}
function standalone(p){
  // Build a fresh example from the registered scenario, never serialize user inputs.
  return `<!doctype html><html lang="zh-CN"><head><meta charset="utf-8">
    <meta name="viewport" content="width=device-width,initial-scale=1">
    <title>${p.name} · 模拟数据</title>
    <style>${document.querySelector('style').textContent}\n${css()}
    main{display:block;max-width:1200px}.stage{color-scheme:${toggle('dark')?'dark':'light'}}</style>
    </head><body><main><div class="bar"><h1>${p.name}</h1>
    <small>模拟数据</small></div><div id="steps">${p.steps.join(' → ')}</div>
    <input type="checkbox" hidden id="fault">
    <div id="stage" class="stage" style="color-scheme:${toggle('dark')?'dark':'light'}">
    <div id="app"></div><div id="status" role="status"></div></div></main>
    <dialog aria-labelledby="panel-title"><div class="panel-head">
    <h2 id="panel-title"></h2><button id="close" aria-label="关闭">×</button></div><div id="panel"></div></dialog>
    <script>${$('demo-code').textContent}
    const tokens = () => (${JSON.stringify(p.tokens)})
    demos[${JSON.stringify(p.demo)}]()
    <\/script></body></html>`
}
$('export').onclick = () => {
  const p = plan()
  const brief = [`用 $visual-choice 适配「${current}」，先核对现有组件和真实数据入口。`,
    p.steps.join(' → '),p.guard,p.recovery,
    '关键控件：'+p.focus.map(key => key+' '+elements[key][1]).join('、'),
    ...p.focus.map(key => elements[key][3]),'建议动效：'+Object.entries(p.motion).map(pair=>pair.join(' ')).join('、'),
    `主题 ${p.theme} ${themes[p.theme].name} · ${p.variant}，映射到项目语义变量。`,
    ...Object.entries(p.references).map(([id,name]) => '视觉参考 '+id+' '+name),
    css(),'按本次选型轮次执行。用键盘和窄屏检查主路径、取消、失败和返回，记录实际结果。'].join('\n')
  const files = {txt:brief,json:JSON.stringify(p,null,2),css:css()}
  if(p.demo) files.html = standalone(p)
  show('导出方案',`<label>交付内容<select id="format"><option value="txt">实施提示词</option><option value="json">场景与验收 JSON</option><option value="css">主题变量 CSS</option>${p.demo?'<option value="html">可运行的 HTML 样例</option>':''}</select></label>
    <textarea id="payload" rows="12" readonly aria-label="方案内容"></textarea>
    <div class="row"><button id="copy" class="primary">复制</button><button id="save">下载</button><small id="notice" role="status"></small></div>`)
  const format = $('format'), payload = $('payload'), notice = $('notice')
  format.onchange = () => {payload.value = files[format.value]; notice.textContent = ''}
  format.onchange()
  $('copy').onclick = async () => {
    const value = payload.value
    try{
      await navigator.clipboard.writeText(value)
      if(payload.value === value) notice.textContent = '已复制'
    }catch{
      if(payload.value === value){payload.select();notice.textContent = '内容已选中，请手动复制'}
    }
  }
  $('save').onclick = () => {
    const a = document.createElement('a')
    const mime = {txt:'text/plain',json:'application/json',css:'text/css',html:'text/html'}
    a.href = URL.createObjectURL(new Blob([payload.value],{type:mime[format.value]+';charset=utf-8'}))
    a.download = current+'-'+p.theme+'-'+p.variant+'.'+format.value
    a.click()
    setTimeout(() => URL.revokeObjectURL(a.href),1000)
  }
}
$('reset').onclick = () => openCase(current,true)
$('theme').innerHTML = Object.entries(themes).sort(([a],[b]) => a.localeCompare(b)).map(([id,t]) =>
  `<option value="${id}">${id}　${t.name}</option>`).join('')
$('theme').value = Object.hasOwn(themes,params.get('theme')) ? params.get('theme') : cases[current].themes[0]
$('theme').onchange = applyTheme
for(const id of ['dark','compact']){
  $(id).setAttribute('aria-pressed',(params.get('variant')||'').split('-').includes(id))
  $(id).onclick = () => {$(id).setAttribute('aria-pressed',!toggle(id));applyTheme()}
}
$('groups').textContent = Object.keys(groups).length
$('count').textContent = Object.keys(cases).length
const symbols = {analytics:'◫',customers:'◉',permissions:'◇'}
for(const name of Object.keys(cases).filter(isDemo)){
  const b = document.createElement('button')
  b.innerHTML = `<b aria-hidden="true">${symbols[cases[name].demo]}</b>${name}`
  b.dataset.name = name
  b.onclick = () => openCase(name)
  $('examples').append(b)
}
openCase(current,true)
