function paletteArt(row){
 const [b,f,a]=row[4].split(' ')
 return svg(bg(b)+text(22,31,'时光手记',12,f)+text(18,105,'04.26',55,f,'Georgia, serif',430)+text(24,150,'星期日　　 查看日程  →',14,a)+dot(265,81,51,a)+dot(296,112,51,f)+dot(270,108,19,b))
}
function materialArt(id){
 const n=+id.slice(1)
 return '<div class="art surface '+(n<=6?'scene':'shelf')+' m'+n+'"><span class="finish"><svg aria-hidden="true" viewBox="-40 -40 80 80">'+repeat(8,i=>'<rect x="-6" y="-33" width="12" height="31" transform="rotate('+45*i+')" rx="1.5"/>')+'</svg></span></div>'
}
const clamp=x=>Math.max(0,Math.min(1,x))
const isLoadingPreview=ms=>ms.endsWith('（预览）')
function motionArt(id,t,point){
 if(Object.hasOwn(motionReferenceFrames,id))return motionReferenceArt(id,t,point)
 point??=[100,33]
 const n=+id.slice(1),p=n>=17&&n<=19?t:1-(1-t)**3
 const ink='#242330',blue='#484ed9',tint='#c6c5ef',base='#e5e6f2',paper='#fafaff'
 const group=(s,o=1,tx=0,ty=0,scale=1)=>'<g opacity="'+clamp(o)+'" transform="translate('+tx+' '+ty+') scale('+scale+')">'+s+'</g>'
 const label=(x,y,t,z=15,c=ink)=>text(x,y,t,z,c)
 const box=(x,y,w,h,b=paper,r=12)=>rect(x,y,w,h,b,r)
 const line=(x,y,w)=>box(x,y,w,5,tint,2)
 const selected=(title)=>box(107,65,146,57,blue,14)+label(180-title.length*8,99,title,16,white)
 const menu=box(0,0,144,100)+label(15,28,'全部项目',13)+label(15,55,'仅看收藏',13,blue)+label(15,82,'按日期浏览',13)
 const sheet=box(-108,-56,216,112)+label(-82,-17,'保存更改？',18)+box(28,6,65,34,blue,9)+label(46,28,'保存',13,white)+label(-23,28,'取消',13)
 const page=i=>box(32,50,296,120,i?ink:paper)+label(53,93,i?'项目详情':'项目概览',21,i?white:ink)+line(53,115,217)+line(53,133,156)
 const nav=label(36,32,'项目　/　概览',13)
 const pending=t<.84
 let a='',still=box(66,64,228,62)
 switch(n){
 case 1:a=label(122,104,'查看详情  ↗',21,blue)+box(122,112,113*p,3,blue,1);break
 case 2:a=box(66,44,228,104,ink)+group('<svg x="66" y="44" width="228" height="104" style="border-radius:12px;overflow:hidden"><g style="filter:blur(17px)">'+dot(192,10,40,'#939bfd')+'</g></svg>',p)+label(87,106,'本周精选',21,white)+label(238,106,'↗',24,white);break
 case 3:a=box(107,72,146,57,'#272a7e')+group(selected('按住'),1,0,p*6);break
 case 4:a=selected('确认选择')+'<svg x="107" y="65" width="146" height="57" style="border-radius:14px;overflow:hidden">'+group(dot(point[0],point[1],170*p,white),.48*(1-p))+'</svg>';break
 case 5:a=group(box(59,57,242,76,tint,18),p)+(t>0?box(63,61,234,68,blue,15):'')+still+label(84,102,'搜索文档',17)+group(box(164,82,2,25,blue),p);break
 case 6:a=still+label(84,102-19*p,'电子邮箱',17-6*p,blue)+group(label(84,112,'name@example.org',15),clamp((p-.6)*2.5));break
 case 7:a=still+box(91,81,28,28,blue,7)+label(137,102,'收藏到清单',16)+path('M96 94l7 7 11 -13','none',white,3,'pathLength="1" stroke-dasharray="1" stroke-dashoffset="'+(1-p)+'"');break
 case 8:a=still+dot(105,95,14,white,blue,2)+dot(105,95,p*9,blue)+label(137,102,'按日期排序',16);break
 case 9:a=box(99,24,106,34,ink)+label(119,46,'筛选　⌄',14,white)+group(menu,p,99,58+p*6,.9+.1*p);break
 case 10:a=group(box(0,0,144,100)+label(17,38,'筛选项目　 ›')+line(18,60,82),1-p,108-65*p,46)+group(menu,p,108+65*(1-p),46);break
 case 11:case 12:a=nav+page(0)+group(bg(ink),p*.48)+group(sheet,n===11?p:1,180,n===11?108-p*12:248-p*110,n===11?.92+.08*p:1);break
 case 13:a=nav+page(0)+group(page(1),p);break
 case 14:a=nav+group(page(0),1-p,-43*p)+group(page(1),1,335*(1-p));break
 case 15:a=nav+page(0)+'<g style="clip-path:circle('+(390*p)+'px at 320px 32px)">'+bg(ink)+label(38,96,'深色模式',26,paper)+line(38,117,230)+'</g>'+dot(320,32,13,blue);break
 case 16:a=box(53,29,254,134)+label(75,69,'高级设置　 '+(p>.5?'−':'+'))+group(line(75,83,164)+line(75,99,129),clamp((p-.5)*2))+group(label(75,105,'自定义选项'),1,0,p*36);break
 case 17:a=box(50,35,260,123)+label(72,82,'阅读进度　'+Math.round(100*p)+'%')+repeat(3,i=>line(72,100+i*13,205-15*i))+rect(50,35,260*p,5,blue);break
 case 18:a=group(repeat(17,i=>line(65,105+i*13,222-i%4*16)),1,0,-p*107)+rect(42,0,276,89-42*p,ink)+label(64,61-31*p,'项目概览',28-12*p,paper);break
 case 19:a=bg('#ffe1b4')+dot(264,64-8*p,26,'#f59044')+group(path('M0 135Q96 39 206 118T360 82V220H0','#888dc0'),1,0,-14*p)+group(path('M0 126Q132 194 360 91V261H0','#353957'),1,0,-40*p);break
 case 20:a=nav+group(page(0),p,0,22*(1-p));break
 case 21:a=nav+box(32,50,296,120)+box(53,75,108,21,tint)+line(53,115,217)+line(53,133,156)+group(page(0),p);break
 case 22:a=repeat(3,i=>{const q=clamp((t-i*.14)/.72);return group(box(59,0,242,40)+dot(84,19,8,blue)+line(113,17,143-i*17),q,0,27+49*i+10*(1-q))});break
 case 23:a=repeat(4,i=>rect(52,45+i*35,256,1,tint))+path('M52 142l27 -38 30 23 34 -50 13 7 20 -12 33 26 43 -43 26 8 28 -26','none',blue,4,'pathLength="1" stroke-dasharray="1" stroke-dashoffset="'+(1-p)+'"');break
 case 24:a=bg(blue)+label(117,103,'LEVEL 02',27,white)+repeat(96,i=>t*19>i%12+Math.floor(i/12)?'':rect(i%12*30,Math.floor(i/12)*24,30.4,24.4,ink));break
 case 25:{
  const illustration=box(206,69,101,80,blue)+box(216,81,38,54,'#fff4',6)
    +box(262,81,34,22,tint,5)+box(262,110,34,25,'#fff9',5)
  a=nav+box(32,50,296,120)+label(53,93,'项目空间',21)
    +box(53,112,102,31,blue,7)+label(67,132,'最近项目  ↗',12,white)
    +group(illustration,p,0,10*(1-p))
  break
 }
 case 26:{
  const sweep=362*((t*2)%1)-66
  const waiting=box(32,9,296,4,tint,2)
    +'<svg x="32" y="9" width="296" height="4" style="overflow:hidden">'+box(sweep,0,66,4,blue,2)+'</svg>'
    +label(246,32,'正在打开详情',12,blue)
  a=label(36,32,'项目',13)+(pending?page(0)+waiting:page(1))
  break
 }
 case 27:{
  const ring=dot(76,110,10,'none',tint,3)
    +'<g transform="rotate('+(900*t)+' 76 110)">'+path('M76 100a10 10 0 0 1 10 10','none',blue,3,'stroke-linecap="round"')+'</g>'
  const check=path('M70 110l4 4 8 -9','none',blue,3,'stroke-linecap="round" stroke-linejoin="round"')
  const status=pending?ring+label(96,115,'正在同步…',14):check+label(96,115,'已同步',14)
  a=box(44,48,272,96)+label(65,80,'文件同步',17)+status
  break
 }
 case 28:{
  const dots=repeat(3,i=>{
   const opacity=.4+.6*(1+Math.sin(2*Math.PI*(2*t-i/3)))/2
   return group(dot(64+15*i,126,4,blue),opacity)
  })
  const reply=pending?dots+label(115,131,'正在准备',13):label(59,131,'已找到 3 条草稿',15)
  a=box(158,30,160,39,tint,10)+label(176,55,'查找我的草稿',15)
    +box(43,100,212,50)+reply
  break
 }
 case 29:{
  const ready=clamp((t-.82)/.18)
  const pulse=.75+.2*Math.sin(4*Math.PI*t)
  const skeleton=box(53,74,120,23,tint,4)+line(53,115,217)+line(53,133,156)
  a=nav+box(32,50,296,120)+group(skeleton,(1-ready)*pulse)+group(page(0),ready)
  break
 }
 case 30:{
  const progress=t===1?100:Math.min(99,Math.round(t*100))
  a=box(44,47,272,100)+label(65,85,progress===100?'上传完成':'正在上传',17)
    +text(293,85,progress+'%',15,blue,'sans-serif',600,'text-anchor="end"')
    +box(65,106,230,8,tint,4)+box(65,106,230*t,8,blue,4)
  break
 }
 }
 return svg(bg(base)+a,'data-demo="'+id+'"')
}
