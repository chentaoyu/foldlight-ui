// Generate only on demand. Allow-list demo settings, never serialize user content or storage.
const itemPrompts=(()=>{
 const pressed=s=>$(s)?.getAttribute('aria-pressed')==='true'
 const join=(...lines)=>lines.filter(Boolean).join('\n')
 const fence=(language,code)=>'\x60\x60\x60'+language+'\n'+code+'\n\x60\x60\x60'
 const fonts={
   "vc-sans": "notosanssc/NotoSansSC-VF.ttf",
   "vc-serif": "notoserifsc/NotoSerifSC-VF.ttf",
   "vc-kai": "wenkai/LXGWWenKai-Regular.ttf",
   "vc-brush": "mashanzheng/MaShanZheng-Regular.ttf",
   "vc-wei": "zcoolxiaowei/ZCOOLXiaoWei-Regular.ttf",
   "vc-happy": "zcoolkuaile/ZCOOLKuaiLe-Regular.ttf",
   "vc-pixel": "pixel/fusion-pixel-12px-monospaced-zh_hans.ttf.woff2",
   "vc-latin": "../offline/continuity-craft/monasans.ttf",
   "vc-mono": "../offline/continuity-craft/jetbrainsmono.ttf"
}
 function fontPrompt(r){
   const {caption,tab,dark,narrow,system,faces}=typeDemo.snapshot(r[0])
   const sheet=$('.typeSheet'),cs=getComputedStyle(sheet)
   const width=sheet.clientWidth-parseFloat(cs.paddingLeft)-parseFloat(cs.paddingRight)
   const files=Object.entries(fonts).filter(([alias])=>faces.includes(alias+' =')).map(([alias,file])=>alias+' → '+file)
   const vars=Array.from(sheet.style).filter(k=>k.startsWith('--t-')).map(k=>'  '+k+': '+sheet.style.getPropertyValue(k)+';')
   return join('本次调好的字体角色和数值优先。'+r[9]+'。',caption,
     '样张按 16px 根字号计算 rem。先核对项目根字号再换算，保留用户缩放。数字继承所在角色的字号，表格为 1rem。',
     '字库别名与可用字重　'+faces+'。按 assets/fonts/faces.css 注册用到的 @font-face，保留许可与变体范围。以下路径相对 assets/fonts/。',
     files.join('\n'),
     '将下面的角色选择器映射到指定区域已有的元素。只取需要的规则，.target 代表局部容器。原生端用同字库及等效行高、字距。',
     fence('css',join('.target {',...vars,
       '  font: 400 1rem/1.55 var(--t-ui); font-synthesis: none;',
       '  letter-spacing: normal; overflow-wrap: anywhere; line-break: strict;',
       '}',
       '.target .title { font: var(--t-weight) var(--t-size)/1.3 var(--t-title); letter-spacing: var(--t-track); margin: 11px 0 12px; text-wrap: pretty;'+($('#ftUnderline').checked?' text-decoration: underline;':'')+' }',
       '.target .body { font: 400 var(--t-bodySize)/var(--t-lead) var(--t-body); margin-block: 1em 0; }',
       '.target .meta, .target thead { font-size: .875rem; }',
       '.target .meta:not([hidden]) { display: inline-block; }',
       '.target :is(.title, .meta) { transform: translateZ(0); }',
       '.target .caption { font-size: .875rem; font-weight: 600; }',
       '.target .number { font-family: var(--t-num); font-variant-numeric: tabular-nums lining-nums; letter-spacing: normal; }',
       '.target code { font-family: vc-mono, monospace; }',
       '.target :is(input, button, textarea, select) { font: 400 1rem/1.55 var(--t-ui); }')),
     '评审用「'+tab+'」'+(dark?'深色':'浅色')+(narrow?'窄屏':'')+'样张，正文可用宽度约 '+Math.round(width)+'px。保留项目明暗和容器布局。translateZ(0) 用于稳定调节中的文字基线，仅用于局部文字层，保留现有 transform 动效。',
     system?'当前模拟字库缺失。另测 system-ui 和等宽 monospace 回退。字库正常时仍用以上角色。':'',
     '等 document.fonts.ready 后核实实际渲染字体、缺字回退、逐行换行、标点、基线和小数对齐，再测 200% 缩放。原规则见 assets/studio/atlas-type.css，许可见 references/typography.md。')
 }
 function studyRef(id){return 'assets/studio/study-engine.js 中 studyEngine.patterns["'+id.slice(1)+'"] 与 studyEngine.demos["'+id.slice(1)+'"]'}
 function studyPrompt([id,,,desc,alternative]){
   const spec=typeof studyEngine==='undefined'?null:studyEngine.patterns[id.slice(1)]
   const mode=$('#cStage').dataset.view
   const base=mode==='before'
   const state=base?'基础版（before）':mode==='compare'?'对照模式，以效果版（after）为准':'效果版（after）'
   return join(desc+'。参照 '+studyRef(id)+'。',
     !spec||$('#cRetry')?'本次演示未能完整加载，请先核对本地实现并报告无法验证之处。':'评审选了'+state+'。定位到 '+$('#cTime').value+'s / 6s，'+(pressed('#cSlow')?'¼× 慢放':'原速')+'。此时间轴只用于对照关键帧，正式界面由真实操作触发。',
     base?'复现 before 的基础状态与反馈，省去增强版的补间。对照 studyEngine.time 的 before 分支，操作始终即时可用。':
       !spec?'':join('单次交互节奏　'+spec.duration+'。曲线　'+spec.curve+'。',
         id==='C1.1'?join(
           '列表进入详情时，用同一内容 ID 配对行标题和缩略图。标题移入详情题头，缩略图展开为头图，旧页标题收为返回入口。桌面 350ms，手机 520ms。',
           '布局前后分别测 from / to。预留头图比例和滚动条宽度，等待目标尺寸稳定。用 FLIP，transform-origin: 0 0，起点 translate(from.left-to.left, from.top-to.top) scale(from.width/to.width, from.height/to.height)，终点 none。文字等比缩放，图片裁切保持比例，避免双份标题重影。',
           'p 为缓动后的 0～1 位移进度。旧列表透明度 clamp(1−2.2p)，新背景 clamp(1.8p)，返回入口 clamp((p−0.35)/0.45)。正文约过半程才显现，q=clamp((p−0.48)/0.42)，opacity=q，translateY=8(1−q)px。clamp 均限于 0～1。样张封面圆角 10→0px、标题放大到 1.42 倍。真实项目终点对齐实测布局。',
           '中途返回从当前帧反向。保留列表筛选、滚动位置和触发项焦点，覆盖快速连点、加载失败、浏览器返回及目标不在视口的情况。'):
           join(spec.promptZh,'Continuity Craft 的实现片段仅供核对参数。若示例写死的时长与上面的节奏不一致，采用上面的节奏。',fence('',spec.code))),
     '简化方案　'+alternative+'。保留键盘、触控和焦点反馈，中断时从当前状态接续。')
 }
 function palette(r){
   const [base,ink,accent]=r[4].split(' ')
   return r[3]+'。背景 '+base+'，正文 '+ink+'，强调 '+accent+'。映射到项目的背景、前景和主操作变量，检查悬停、焦点、选中和禁用时的对比度，保留错误和警告语义。'
 }
 function stylePrompt(r){
   const colors=[...new Set(styleArt(r[0]).match(/#[a-f\d]{3,8}\b/gi))].slice(0,16)
   return join('构图　'+r[3]+'。控件　'+r[5]+'。',
     '按 assets/studio/atlas-art.js 的 styleArt("'+r[0]+'") 核对 360×192 原图的对齐线、占比、留白与层级。用真实布局实现并按窄屏重排。'+(colors.length?'样张色值包括 '+colors.join(' ')+'。':''),
     '将相同的字阶、间距、圆角与选中反馈延续到范围内的菜单、表单和弹层。')
 }
 function materialPrompt([id,,,desc,where,motion,fallback,ref]){
   const surface=body.querySelector('.surface'),finish=surface.querySelector('.finish')
   const props=['background-color','background-image','background-size','background-position','background-blend-mode','border-radius','box-shadow','backdrop-filter','clip-path']
   const cs=getComputedStyle(finish),layer=getComputedStyle(finish,'::before')
   const angle=(+$('#angle').value-50)/2
   const decl=props.filter(key=>cs.getPropertyValue(key)&&cs.getPropertyValue(key)!=='none').map(key=>'  '+key+': '+cs.getPropertyValue(key)+';')
   const noise=layer.content==='""'
   return join(desc+'。适用 '+where+'。动态 '+motion+'。降级 '+fallback+'。',
     '取 assets/studio/atlas-materials.css 的 .finish 与 .m'+Number(id.slice(1))+'。保留内容和布局，只做表面层。参考角度 '+angle+'°，透视 700px，背景横向位置 '+$('#angle').value+'%。将角度应用于质感层，文字和控件保持可读。',
     fence('css',join('.finish {',...decl,'  transform: rotateY('+angle+'deg);',noise?'  position: relative;':'','}',
       noise?'.finish::before { content: ""; position: absolute; inset: 0; pointer-events: none; opacity: '+layer.opacity+'; filter: url(#noise); clip-path: '+layer.clipPath+'; }':'')),
     noise?'噪声叠层用内联 SVG defs，确保 filter ID 与引用一致。'+$('#noise').outerHTML:'',
     id==='M02'?'样张以放大背景模拟折射。真实光学折射参照 '+studyRef(ref)+'。':'',
     '透明材质须在相同底景上比较边缘、反光和阴影。核对不支持滤镜与减少透明度的实色替代。')
 }

 // Distances in the drawing are examples. Preserve the progression as the target resizes.
 const motion=[
  '线从左端向右铺开至文字宽度，厚 3','高光半径 40，模糊 17，裁切在卡面内，透明度 0→1',
  '按钮本体下移 6，底座不动。松开、指针离开或取消时复位','从点击点扩散至覆盖按钮，透明度 .48→0，裁切到圆角内',
  '边框即时突出，外围焦点环与光标渐显','标签上移 19，字级 17→11，值在 60% 后渐显',
  '勾线 pathLength=1，stroke-dashoffset 1→0','中心点半径 0→9，外圈半径 14',
  '以触发点为锚，菜单向下 6，scale .9→1 且淡入','旧层左移 65 并淡出，新层从右侧 65 移回并淡入',
  '遮罩 0→.48，弹窗自下 12 上移，scale .92→1 同时淡入','遮罩 0→.48，底部面板从下方 110 滑入',
  '导航固定，新内容叠在旧内容上淡入，保持容器尺寸','旧层左移 43 并淡出，新层自右侧 335 移入',
  '圆形裁切从主题开关扩展到最远角','下面的内容下移 36，展开内容后半段淡入',
  '进度条按已滚过距离占可滚距离的比例填满，零距离时不除零','头部高度 89→47，标题字号 28→16，上移 31',
  '远中近三层上移 8、14、40','从下方 22 上移到位并淡入',
  '预留骨架和内容共用的空间，新内容原位淡入','第 i 行 q=clamp((t−.14i)/.72,0,1)，从下方 10 到位并渐显',
  'pathLength=1，stroke-dashoffset 从 1 到 0','12×8 网格，19t 大于列号与行号之和时揭开该格，从 0 编号',
  '导航、标题和操作先显示。预留主视觉位置，视觉层自下方 10 移至原位，透明度 0→1。首次进入播一次，历史返回恢复画面位置',
  '等待指示延后出现。约 4px 的短条在页顶轨道上循环移动，无百分比。保留可用原页，目标就绪、取消或失败时清理等待条，失败时从原页可重试',
  '直径约 20 的圆环以约四分之一段作为转动高亮。旁边保留状态文字和固定空间，适配到实际按钮、区块或分页控制，结束后显示真实结果',
  '三个点以三分之一周期错相改变透明度，保留准备状态文字，首段内容到达即收起等待并显示内容',
  '骨架与真实卡片共用外框和行高。占位层低幅度改变透明度，数据就绪后原位淡换，已有数据时优先保留原内容',
  '填充比例取已完成量除以总量，文字同步显示该比例。总量未知时展示不定进度，完成由任务结果确认。测试长时间停滞、失败与重试',
  '同一行的题字错峰上移约 7 并显现，约在样张后 1/3 淡退开场幕，正文由下方 10 进入。把真实内容就绪作为退场条件，装饰线条按实际任务语义处理',
  '三张封面间隔约全程 18% 入场，交替从上、下方进入，使用约 .76→1→1.13 的缩放。末段让出可读主视觉。封面用本项目的素材',
  '问候依次淡显，保持首屏框架就绪。约 62% 后让带弧形底边的幕布上移，在揭开后显示正文。支持跳过与历史返回',
  '各块占位的亮带宽约各自宽度的 48%，按块错峰向右扫过。骨架、图片和文字共享区域尺寸，数据就绪后原位淡换',
  '在整个加载区域的同一坐标系移动一束亮带，宽约画布的 35%。连续扫过卡片和文字占位，间隙仍为空，区域调整尺寸后重新对齐',
  '每个区块按自己的数据就绪事件替换。骨架向下 12 淡出，正文从下方约 12 上移显现，可读内容和外框保持原位',
  '详情从右进场，原列表最多左移画布宽度的 25% 并减弱明度。返回时从当前位置反向，恢复原条目、滚动与焦点',
  '以两条曲线边缘形成整页遮罩，在全覆盖的短区间换页，再沿同方向揭开。只在目标就绪后换页，退出或切换中断时清理遮罩',
  '圆形裁切以触点为中心，最大半径取到最远角的距离。淡出的同心波环示意边缘，原演示还包含 WebGL 位移和色散。正文保持可用，高强度效果优先用于主视觉'
 ]
 function motionPrompt([id,,,trigger,ms,fallback],live=true){
   const n=+id.slice(1)
   const preview=live?'评审帧 '+$('#progress').value+'%，'+(pressed('#slow')?'¼× 慢放':'原速')+'，只用于检查过程。':''
   const source=motionSources[id]
   if(source){
     const origin=id==='A39'&&live?'样张起点 '+$('#rippleX').value+', '+$('#rippleY').value+'（360×192 坐标）。':''
     return join(trigger+'。',motion[n-1]+'。',origin,
       '参照 assets/studio/atlas-motion-refs.js 中的 '+id+'。样张 '+parseInt(ms,10)+'ms，用同一内容检查动作与节奏。静态替代用'+fallback+'。',
       '参考 '+source.author+'。'+[source.demo,source.repo,source.alternate].filter(Boolean).map(([label,url])=>label+' '+url).join('　'),
       preview)
   }
   if(isLoadingPreview(ms))return join(trigger+'。'+motion[n-1]+'。',
     '参照 assets/studio/atlas-samples.js 的 motionArt("'+id+'", t)。样张 '+parseInt(ms,10)+'ms 用于演示。按当前路由或请求的实际状态开始和清理反馈，忽略过期的结果。静态替代用'+fallback+'。',preview)
   const curve=ms==='跟随'?'随真实滚动位置线性变化，保留原生滚动':ms+'ms，'+([22,24].includes(n)?'t 为线性时间进度':'进度 p=1−(1−t)³，t 为归一化时间')
   return join(trigger+'。'+curve+'。'+motion[n-1]+'。',
     '参照 assets/studio/atlas-samples.js 的 motionArt("'+id+'", t)。按 360×192 样张比例映射位移，以真实控件为锚，支持取消与反向。静态替代用'+fallback+'。',
     preview)
 }
 const particle=[
   '1800 颗旋臂粒子加 148 颗背景星。三条旋臂，半径 250x^1.36，纵向压到 .43，倾角 −.3 rad',
   '1500 道流线以一倍或两倍速度沿正弦曲线移动，尾迹长 5',
   '29 层点阵，水平步长 6 + .25z，双波振幅 31 与 14',
   '132 点，水平振幅 13、垂直振幅 18，叠柔光并错开闪烁相位',
   '90 点，指针吸引半径 172，最大牵引 .46，连线半径 84（稀疏时 112）',
   '600 点，拖尾保留最近 19 个指针位置，宽 7→42，透明度 1−x²',
   '230 点从触发点放射，半径 55～174，三次减速扩散，纵向加 80t²',
   '心形底盘在前 1/3 时间半径 42→50→42，44 点放射淡出',
   '目标字形按 3px 间隔采样，依横向位置错峰聚拢，保留完整终帧',
   '目标图像按 5px 网格采色，由左向右错峰解体，84% 后渐显终态'
 ]
 function particlePrompt([id,,,desc,,where,fallback]){
   const n=+id.slice(1)
   return join(desc+'。'+where+'。'+particle[n-1]+'。',
     '参照 assets/studio/atlas-particles.js 的 paint，分支 '+n+'。Canvas 2D，480×256 逻辑坐标。种子 813，按原顺序生成随机数。'+(pressed('#pLow')?'采用稀疏密度，按原分支隔点或隔层采样':'采用标准密度')+'。',
     (n<=6?'循环周期 ':'单次触发 ')+particleDemo.period(id)+'s。核对 '+(+$('#pFrame').value/10)+'% 帧，'+(pressed('#pHalf')?'半速':'原速')+'仅用于预览。',
     '按设备像素比绘制，限制像素量，离屏或页面隐藏时停帧，卸载时释放资源。保持文字清晰，装饰层不遮挡点击。静态替代用'+fallback+'。')
 }
 function chartPrompt(r){
   const board=$('.v-board'),plot=board.dataset.plot,follow=pressed('#vFollow'),c=chartModel.profile(r,follow)
   const pattern=chartModel.patternInfo(plot)
   const grid={h:'水平',dot:'点线 1.5 4',grid:'纵横',off:'隐藏普通网格',white:'白线'}[c.grid]
   const dot={o:'圆',s:'方',d:'菱'}[c.dot]
   const shown=['A','B'].filter((_,i)=>pressed('#vLegend [data-series="'+i+'"]')).join('、')
   return join('图形选「'+plot+'」，'+(follow?'沿用我的搭配':'使用推荐搭配')+' '+nameList([board.dataset.page,c.F,c.T,c.M])+'。只改图表区域。原风格为'+r[3]+'，实际参数以下面为准。',
     '底色 '+c.base+'，文字 '+c.ink+'，系列 A '+c.A+'、B '+c.B+'。网格 '+grid+'，线宽 '+c.line+'，主标记 '+dot+'形，柱宽系数 '+c.bar+'。'+(plot==='折线'?'B 用 5 3 虚线与空心菱形，当前显示 '+shown+'。':''),
     chartModel.sample.market?'此示例上升色 '+c.up+'，下降色 '+c.down+'。项目语义色优先。':'',
     typeDemo.caption(c.F),
     '图表标题在此基础上取 '+(pressed('#vContext')?'1.18rem':'clamp(1.2rem, 标题字号 × 0.7, 2rem)')+'，行高 1.35。当前核对'+(pressed('#vTab')?'明细表':'图形')+(pressed('#vPin')?'和固定读数':'')+'。',
     '用真实数据计算范围，保留缺口、单位和精度。图例、取值提示、明细表同主题。支持指针、触控、方向键取值，点击或空格固定及解锁。',
     pattern?pattern.instructions+'本地样张在 '+pattern.code+'。':'',
     pattern?.source?'上游示例 '+pattern.source+'。':'',
     '核对 assets/studio/chart-model.js 的 profile 与 chart-render.js、atlas-charts.css，同目录下按 '+r[0]+' 和图形取对应规则。风格卡的参考文件 assets/'+$('.v-foot a').getAttribute('href').slice(3)+'。')
 }
 function recipe(r){
   const ids=r[3].split(' ')
   return join('采用 '+nameList(ids)+'。'+r[4]+'。保留现有字体与图表。主风格决定结构与密度，配色决定明暗，其他项只用于对应组件。',
     ...ids.map(id=>{
       const v=list[id]
       switch(id[0]){
       case 'S':return id+'　'+stylePrompt(v)
       case 'T':return id+'　'+palette(v)
       case 'A':return id+'　'+motionPrompt(v,false)
       case 'M':return id+'　'+v[3]+'。'+v[5]+'。降级用'+v[6]+'。见 assets/studio/atlas-materials.css 的 .m'+Number(id.slice(1))+' .finish。'
       case 'C':return id+'　'+v[3]+'。节奏与分层按 '+studyRef(id)+'。简化为'+v[4]+'。'
       default:return name(id)+'　'+v[3]
       }
     }))
 }
 const format={F:fontPrompt,C:studyPrompt,V:chartPrompt,M:materialPrompt,A:motionPrompt,P:particlePrompt,T:palette,S:stylePrompt,R:recipe}
 // Versioned, numeric-only links. Only replay allow-listed UI controls, never a save or arbitrary selector.
 const controls={
   F:['#f0','#f1','#f2','#f3','#f4','[data-role="5"]','[data-role="6"]','[data-tab]','#fDark','#fNarrow','#fSys','#ftUnderline','#ftShow'],
   C:['#cMode button','#cSlow','#cTime'],
   A:['#slow','#progress'],A39:['#slow','#rippleX','#rippleY','#progress'],
   P:['#pLow','#pHalf','#pFrame'],M:['#angle'],
   V:['.vTypes [data-kind]','#vFollow','#vContext','#vTab']
 }
 const fieldsFor=id=>controls[id]||controls[id[0]]
 const nodes=s=>Array.from(body.querySelectorAll(s))
 function controlValue(s){
   const elements=nodes(s),el=elements[0]
   if(elements.length>1)return elements.findIndex(e=>e.getAttribute('aria-pressed')==='true')
   if(el.type==='range')return +el.value
   return Number(el.type==='checkbox'?el.checked:pressed(s))
 }
 function settings(id){
   const fields=fieldsFor(id)
   if(!fields||$('#cRetry'))return ''
   return '&tune1='+fields.map(controlValue).join('_')
 }
 let pending=null
 function restore(){
   if(!pending||button.disabled||!dlg.open||$('#cRetry'))return
   const values=pending
   pending=null
   fieldsFor(active).forEach((s,i)=>{
     const elements=nodes(s),el=elements[0],v=values[i]
     if(elements.length>1){
       if(Number.isInteger(v)&&elements[v]&&v!==controlValue(s))elements[v].click()
     }else if(el.type==='range'){
       if(el.disabled||v<Number(el.min||0)||v>Number(el.max||100))return
       el.value=v
       el.dispatchEvent(new Event('input',{bubbles:true}))
     }else if((v===0||v===1)&&v!==controlValue(s)){
       if(el.type==='checkbox'){
         el.checked=!!v
         el.dispatchEvent(new Event('change',{bubbles:true}))
       }else el.click()
     }
   })
 }
 function fromURL(id){
   const params=new URLSearchParams(location.search),tune=params.get('tune1')
   if(params.get('view')!==id||!tune||tune.length>120)return
   const parts=tune.split('_')
   if(parts.length!==fieldsFor(id)?.length||parts.some(x=>!/^\d+(\.\d+)?$/.test(x)))return
   pending=parts.map(Number)
   restore()
 }
 function build(id){
   const k=id[0],scope=$('#promptScope').value.trim()
   const query='?view='+id+(k==='V'&&chartModel.sample.market?'&case=market':'')+settings(id)
   const link='assets/studio/atlas.html'+query
   const local=/^https?:$/.test(location.protocol)?'当前服务 '+new URL('atlas.html'+query,location.origin+location.pathname).href:''
   return [
     join('我已选定 visual-choice「'+types[k]+' · '+name(id)+'」。请直接做这处局部适配，跳过多轮选型。',
       scope?'应用位置　'+scope:'应用位置以本次指定的页面或组件为准。若不能唯一定位，只问我改哪一处。',
       '先定位现有组件和样式变量，复用项目实现。保留范围外的布局、功能、文案和数据。'),
     join('还原依据',format[k](list[id])),
     join('查看原样', '装有 visual-choice 时，从技能根目录打开 '+link,local,
       k==='V'?'链接保留图形和预览方式。自选搭配依赖本机记录，按上面的颜色、字体和图例核对。':'',
       '打开链接后按上述参数核对样张。无法访问技能或本机服务时用上文实施，标出缺少的资源。上游代码仅供参考，使用素材前核对许可。'),
     join('验收', '在相同内容、容器宽度、浏览器、缩放与设备像素比下叠合样张和实现截图，核对目标区域并修正可见偏差。再检查窄屏及相关控件状态。',
       'ACPR'.includes(k)?'核对起点、中间帧、终点和连续触发。开启 prefers-reduced-motion 时保留操作结果与静态反馈。':'',
       '交付改动位置、对照结果和未验证项。缺字库、素材或运行环境时说明差异。')
   ].join('\n\n')
 }

 const panel=document.getElementById('promptPanel'),button=document.getElementById('copyPrompt')
 const preview=document.getElementById('promptText'),help=document.getElementById('copyHelp')
 let revision=0,timer
 function reset(){
   revision++
   clearTimeout(timer)
   button.classList.remove('done')
   if(button.lastElementChild.textContent!=='复制提示词')button.lastElementChild.textContent='复制提示词'
   help.textContent=''
 }
 function refresh(){
   if(!panel.open||panel.hidden||!list[active])return
   const value=button.disabled?'正在读取交互参数…':build(active)
   if(preview.value!==value)preview.value=value
 }
 function open(id){
   reset()
   pending=null
   panel.hidden=button.hidden=!id
   panel.open=false
   button.disabled=false
   preview.value=$('#promptScope').value=''
 }
 function studyReady(ready){
   button.disabled=!ready
   // Allow mount / render to set the active before/after mode first.
   queueMicrotask(()=>{restore();refresh()})
 }
 async function copy(){
   if(!dlg.open||dlg.classList.contains('closing')||!list[active])return
   reset()
   const token=revision,id=active,value=build(id)
   const current=()=>token===revision&&dlg.open&&!dlg.classList.contains('closing')&&id===active
   if(panel.open)preview.value=value
   try{
     await navigator.clipboard.writeText(value)
     if(!current())return
     button.classList.add('done')
     button.lastElementChild.textContent='已复制'
     timer=setTimeout(reset,2000)
   }catch{
     if(!current())return
     panel.open=true
     preview.value=value
     help.textContent='无法自动写入剪贴板。请按 ⌘C / Ctrl+C 或长按复制所选文字。'
     preview.focus({preventScroll:true})
     preview.select()
     preview.scrollTop=0
     preview.scrollIntoView({block:'center'})
   }
 }
 function wire(){
   button.onclick=copy
   panel.ontoggle=()=>{
     if(!panel.open){help.textContent='';return}
     if(help.textContent)return
     refresh()
     $('#promptScope').scrollIntoView({block:'nearest'})
   }
   const change=()=>{reset();refresh()}
   $('#promptScope').oninput=change
   body.addEventListener('input',change)
   body.addEventListener('change',change)
   body.addEventListener('click',change)
   // Material dragging can change the angle without a range input event.
   body.addEventListener('pointerup',e=>{if(e.target.closest('.surface'))change()})
   body.addEventListener('wheel',e=>{if(e.deltaX&&e.target.closest('.surface,#angle'))change()},{passive:true})
   dlg.addEventListener('close',()=>{if(!dlg.open)open(null)})
 }
 return {open,wire,studyReady,fromURL}
})()
