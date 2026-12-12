'use strict'
let focusAfterClose
const dialog = document.querySelector('dialog')
const $ = id => document.getElementById(id)
function show(title, html, themed=false){
  $('panel-title').textContent = title
  $('panel').innerHTML = html
  dialog.classList.toggle('themed',themed)
  dialog.style.colorScheme = themed && $('stage').style.colorScheme === 'dark' ? 'dark' : 'light'
  dialog.showModal()
  dialog.scrollTop = 0
  dialog.querySelector('[data-start]')?.focus()
}
$('close').onclick = () => dialog.close()
dialog.onclose = () => {
  if(focusAfterClose) $(focusAfterClose)?.focus()
  focusAfterClose = null
}
function report(text, failed=false){
  $('status').classList.toggle('danger',failed)
  $('status').textContent = text
}
function shouldFail(){
  const fail = $('fault').checked
  $('fault').checked = false
  return fail
}

const money = n => '¥'+n.toLocaleString('zh-CN')
function drawTrend(){
  const canvas = $('trend')
  const values = JSON.parse(canvas.dataset.values)
  const width = canvas.clientWidth, height = canvas.clientHeight
  if(!width || !height) return
  const scale = window.devicePixelRatio || 1
  canvas.width = Math.round(width*scale)
  canvas.height = Math.round(height*scale)
  const ctx = canvas.getContext('2d')
  ctx.scale(scale,scale)
  const {accent,muted,rule} = tokens()
  const left = 40, right = width-17, top = 15, bottom = height-28
  const max = Math.ceil(Math.max(...values)/4000)*4000
  ctx.font='12px system-ui'
  ctx.textBaseline='middle'
  ctx.strokeStyle=rule
  ctx.fillStyle=muted
  for(let i=0;i<=4;i++){
    const y = bottom-(bottom-top)*i/4
    ctx.fillText((max*i/4000)+'k',2,y)
    ctx.beginPath()
    ctx.moveTo(left,y)
    ctx.lineTo(right,y)
    ctx.stroke()
  }
  const points = values.map((v,i) => [left+(right-left)*i/(values.length-1),bottom-v/max*(bottom-top)])
  ctx.textAlign='center'
  const ticks = width < 340 ? 4 : values.length === 7 ? 7 : 6
  for(let i=0;i<ticks;i++){
    const index = Math.round(i*(values.length-1)/(ticks-1))
    ctx.fillText((31-values.length+index)+'日',points[index][0],height-10)
  }
  ctx.beginPath()
  for(const [x,y] of points) ctx.lineTo(x,y)
  ctx.strokeStyle=accent
  ctx.lineJoin='round'
  ctx.lineWidth=2.6
  ctx.stroke()
  const fill=ctx.createLinearGradient(0,top,0,bottom)
  fill.addColorStop(0,accent+'45')
  fill.addColorStop(1,accent+'02')
  ctx.lineTo(right,bottom)
  ctx.lineTo(left,bottom)
  ctx.closePath()
  ctx.fillStyle=fill
  ctx.fill()
  ctx.fillStyle=accent
  ctx.beginPath()
  ctx.arc(...points.at(-1),4,0,Math.PI*2)
  ctx.fill()
}
function analytics(){
  const series = [6,9,8,13,11,16,13,15,8,11,9,14,16,12,17,18,14,12,18,21,14,16,19,14,17,21,18,19,23,26]
  const channels = ['线上商城','线下门店','渠道合作','其他来源']
  let days = 7, timer
  $('app').innerHTML = `<div class="between"><h2>销售概览</h2>
    <select id="range" aria-label="统计时段"><option value="7">近 7 天</option><option value="30">近 30 天</option></select></div>
    <div id="sales" class="stack"></div>`
  const observer = new ResizeObserver(() => {if($('trend')) drawTrend()})
  const render = () => {
    const values = series.slice(-days).map(v => v*1000)
    const total = values.reduce((a,b) => a+b)
    const parts = [44,28,18,10]
    const orders = total/250
    const summary = [['销售额',money(total),'含税 · 人民币'],['支付订单',orders.toLocaleString('zh-CN'),'笔 · 已支付'],['日均销售额',money(Math.round(total/days)),`按 ${days} 个自然日`]]
    $('sales').innerHTML = `<div class="stats">${summary.map(([name,value,note])=>
      `<div class="box"><small>${name}</small><strong>${value}</strong><small>${note}</small></div>`).join('')}</div>
      <div class="metrics"><section class="box"><div class="between"><h3>销售趋势</h3><span class="legend">千元</span></div>
      <canvas id="trend" role="img" aria-label="近 ${days} 天销售额，首日 ${money(values[0])}，末日 ${money(values.at(-1))}"></canvas>
      <button id="daily">查看每日明细 ↗</button></section>
      <section class="box sales"><h3>渠道贡献</h3>${channels.map((name,i)=>
        `<button data-channel="${i}"><span class="between"><span>${name}</span><strong>${parts[i]}%</strong></span>
        <span class="track"><i style="width:${parts[i]}%"></i></span></button>`).join('')}</section></div>`
    $('trend').dataset.values = JSON.stringify(values)
    observer.disconnect()
    observer.observe($('trend'))
    const drill = (label,percent) => {
      show(label+' · 近 '+days+' 天',`<div class="between"><span>销售合计</span><strong>${money(total*percent/100)}</strong></div>
        <table><thead><tr><th>日期</th><th>销售额（元）</th></tr></thead><tbody>${values.map((v,i) =>
          `<tr><td>11 月 ${31-days+i} 日</td><td>${money(v*percent/100)}</td></tr>`).join('')}</tbody></table>`,true)
    }
    $('daily').onclick = () => drill('全部渠道',100)
    for(const b of document.querySelectorAll('[data-channel]')){
      const i = Number(b.dataset.channel)
      b.onclick = () => drill(channels[i],parts[i])
    }
  }
  function load(){
    clearTimeout(timer)
    const fail = shouldFail()
    $('sales').innerHTML = '<div class="box" role="status">正在更新销售数据…</div>'
    timer = setTimeout(() => {
      if(fail){
        $('sales').innerHTML = '<div class="box"><p class="danger" role="alert">当前时段读取失败。</p><button id="retry">重试</button></div>'
        $('retry').onclick = load
        return
      }
      days = Number($('range').value)
      render()
      report(`11 月 ${31-days} 日至 30 日 · 已更新`)
    },400)
    report('')
  }
  $('range').onchange = load
  render()
  return () => {observer.disconnect();clearTimeout(timer)}
}
function customers(){
  const rows = ['青川商贸','栖木科技','越海设计','澄光数据','林间文化','明川制造'].map((name,i) =>
    ({name,area:i%2?'华东':'华南',owner:['陈澄','林夏','周凡'][i%3]}))
  let visible, previous
  $('app').innerHTML = `<section class="box stack"><div class="between"><h2>客户列表</h2><small id="total"></small></div>
    <div class="toolbar"><input type="search" aria-label="搜索客户" placeholder="搜索客户" id="filter">
    <select aria-label="地区" id="area"><option value="">全部地区</option><option>华东</option><option>华南</option></select>
    <button class="primary" id="assign" disabled>批量分派</button></div>
    <table><thead><tr><th><label><input type="checkbox" id="all"> 客户名称</label></th><th>地区</th><th>负责人</th></tr></thead><tbody id="rows"></tbody></table></section>`
  const selected = () => visible.filter((row,i) => $('pick'+i).checked)
  function sync(){
    const count = selected().length
    $('assign').disabled = !count
    $('assign').textContent = count ? '分派 '+count+' 家' : '批量分派'
    $('all').disabled = !visible.length
    $('all').checked = count > 0 && count === visible.length
    $('all').indeterminate = count > 0 && count < visible.length
  }
  function render(){
    visible = rows.filter(r => r.name.includes($('filter').value.trim()) && (!$('area').value || $('area').value === r.area))
    $('total').textContent = '筛选结果 '+visible.length+' 家'
    $('rows').innerHTML = visible.map((r,i) =>
      `<tr><td><label><input id="pick${i}" type="checkbox">${r.name}</label></td><td>${r.area}</td><td>${r.owner}</td></tr>`).join('') ||
      '<tr><td colspan="3">未找到客户　<button id="clear">清除筛选</button></td></tr>'
    if($('clear')) $('clear').onclick = () => {
      $('area').value = $('filter').value = ''
      render()
      $('filter').focus()
    }
    sync()
  }
  $('rows').onchange = sync
  $('all').onchange = () => {
    visible.forEach((_,i) => {$('pick'+i).checked = $('all').checked})
    sync()
  }
  $('filter').oninput = $('area').onchange = render
  $('assign').onclick = () => {
    const chosen = selected()
    show('批量分派',`<p>${chosen.map(r => r.name).join('、')}</p>
      <label>新负责人<select id="owner" data-start><option>苏遥</option><option>陈澄</option><option>林夏</option><option>周凡</option></select></label>
      <p id="issue" role="alert" class="danger"></p><button id="commit" class="primary">确认分派 ${chosen.length} 家</button>`,true)
    $('commit').onclick = () => {
      if(shouldFail()){
        $('issue').textContent='连接中断，已保留选择。请重试。'
        return
      }
      previous = chosen.map(row => [row,row.owner])
      for(const row of chosen) row.owner = $('owner').value
      report(`已将 ${chosen.length} 家客户分派给${$('owner').value}。`)
      $('status').insertAdjacentHTML('beforeend','<button id="undo">撤销</button>')
      $('undo').onclick = () => {
        for(const [row,owner] of previous) row.owner = owner
        report('已恢复分派前的负责人。')
        render()
        $('filter').focus()
      }
      focusAfterClose = 'undo'
      dialog.close()
      render()
    }
  }
  render()
}
function permissions(){
  const names=['导出财务数据','修改预算','管理共享链接']
  let saved=[true,false,false]
  $('app').innerHTML = `<section class="box permissions"><h2>研究组权限</h2><p>当前范围 · 研究组的 8 位成员</p>
    <details><summary>继承自组织的权限 · 2 项</summary>
    <label><input type="checkbox" checked disabled>查看公开资料</label><label><input type="checkbox" checked disabled>读取共享报告</label></details>
    ${names.map((name,i)=>`<label><input type="checkbox" id="right${i}">${name}</label>`).join('')}
    <div class="row"><button id="review" class="primary">检查变更</button><button id="cancel">取消修改</button><small id="diff"></small></div></section>`
  const values = () => names.map((_,i)=>$('right'+i).checked)
  const changes = () => values().flatMap((v,i)=>v===saved[i]?[]:[(v?'开启':'关闭')+'「'+names[i]+'」'])
  function update(){
    const count = changes().length
    $('review').disabled = $('cancel').disabled = count===0
    $('diff').textContent = count ? count+' 项待确认' : '已同步'
    report('')
  }
  function restore(){
    saved.forEach((v,i)=>{$('right'+i).checked=v})
    update()
  }
  for(let i=0;i<names.length;i++) $('right'+i).onchange = update
  $('cancel').onclick = () => {restore();$('right0').focus()}
  $('review').onclick = () => {
    show('核对权限变更',`<p>影响研究组 8 位成员</p><ul>${changes().map(c=>`<li>${c}</li>`).join('')}</ul>
      <p id="issue" class="danger" role="alert"></p><div class="row"><button id="back" data-start>返回修改</button><button id="commit" class="primary">确认保存</button></div>`,true)
    $('back').onclick = () => dialog.close()
    $('commit').onclick = () => {
      if(shouldFail()){
        $('issue').textContent = '保存失败，原权限仍然生效。可重试或返回修改。'
        return
      }
      saved = values()
      focusAfterClose = 'right0'
      dialog.close()
      update()
      report('已保存，研究组的 8 位成员已应用新权限。')
    }
  }
  restore()
}
const demos = {analytics,customers,permissions}
