// SVG renderers for the additional chart families. Each exposes pixel hit testing and focus.
const renderChartFamily=(()=>{
 const clamp=(value,low,high)=>Math.max(low,Math.min(value,high))
 const bounded=(index,rows)=>clamp(index,0,rows.length-1)
 const TAU=2*Math.PI
 const point=(x,y,r,angle)=>[x+Math.cos(angle)*r,y+Math.sin(angle)*r]
 const path=(d,{fill='none',stroke='none',width=1,opacity=1,dash='none'}={})=>
   '<path d="'+d+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="'+width+'" opacity="'+opacity+'" stroke-dasharray="'+dash+'" stroke-linejoin="round"/>'
 const polygon=points=>'M'+points.map(p=>p.join(' ')).join('L')+'Z'
 const arc=(r,span,end,sweep=1)=>'A'+r+' '+r+' 0 '+(span>Math.PI?1:0)+' '+sweep+' '+end.join(' ')
 const output=(marks,pick,focus,back='',notes='')=>({marks,pick,focus,back,notes})
 function segmentDistance(x,y,[ax,ay],[bx,by]){
   const dx=bx-ax,dy=by-ay,len=dx*dx+dy*dy
   const t=len?clamp(((x-ax)*dx+(y-ay)*dy)/len,0,1):0
   return Math.hypot(x-ax-dx*t,y-ay-dy*t)
 }
 function nearest(items,score){
   let best=0,minimum=Infinity
   items.forEach((value,index)=>{
     const distance=score(value)
     if(distance<minimum){best=index;minimum=distance}
   })
   return best
 }
 function axes(f,maximum,ticks){
   const {W,H,mini,c,rows,txt,ln}=f
   const l=mini?6:38,r=W-(mini?6:11),top=mini?8:17,bottom=H-(mini?7:27)
   const y=value=>bottom-(bottom-top)*value/maximum
   const band=(r-l)/rows.length
   const x=index=>l+band*(index+.5)
   let back='',notes=''
   for(const tick of ticks){
     back+=ln(l,y(tick),r,y(tick),c.ink,tick?1:1.35,'',tick?.16:.7)
     if(!mini)notes+=txt(l-6,y(tick)+4,tick,'end','num',11)
   }
   return {l,r,top,bottom,y,band,x,back,notes,pick:X=>bounded(Math.floor((X-l)/band),rows)}
 }
 function boxplot(f){
   const {H,mini,c,rows,txt,ln,rect,circle}=f,a=axes(f,360,[0,90,180,270,360])
   const half=Math.min(mini?11:19,a.band*.22)
   let marks='',notes=a.notes
   rows.forEach(([name,lo,q1,med,q3,hi,outliers],index)=>{
     const x=a.x(index),y=a.y
     marks+=ln(x,y(lo),x,y(hi),c.ink,1.6)
     for(const v of [lo,hi])marks+=ln(x-half*.65,y(v),x+half*.65,y(v),c.ink,1.5)
     marks+=rect(x-half,y(q3),half*2,y(q1)-y(q3),c.base,2,c.A)
     marks+=rect(x-half,y(q3),half*2,y(q1)-y(q3),c.A,2,'none',.17)
     marks+=ln(x-half,y(med),x+half,y(med),c.B,c.line)
     for(const v of outliers)marks+=circle(x,y(v),mini?2.6:4,c.base,c.A,1.6)
     if(!mini)notes+=txt(x,H-6,name,'middle','ui',11)
   })
   return output(marks,a.pick,index=>rect(a.x(index)-a.band/2+2,a.top,a.band-4,H-a.top-3,'none',4,c.ink),a.back,notes)
 }
 function histogram(f){
   const {H,mini,W,c,rows,txt,rect}=f
   const maximum=Math.ceil(Math.max(...rows.map(row=>row[3]))/4)*4
   const ticks=Array.from({length:maximum/4+1},(_,i)=>i*4)
   const a=axes(f,maximum,ticks)
   let marks='',notes=a.notes
   rows.forEach(([,left,right,count],i)=>{
     marks+=rect(a.x(i)-a.band/2,a.y(count),a.band,a.bottom-a.y(count),c.A,0,c.base)
     if(!mini){
       if(count)notes+=txt(a.x(i),a.y(count)-5,count,'middle','num',11,c.ink,650)
       if(W>=440||i%2===0)notes+=txt(a.l+i*a.band,H-6,left,'middle','num',11)
       if(i===rows.length-1)notes+=txt(a.r,H-6,right,'end','num',11)
     }
   })
   return output(marks,a.pick,index=>rect(a.x(index)-a.band/2+1,a.top,a.band-2,a.bottom-a.top,'none',3,c.ink),a.back,notes)
 }
 function radar(f){
   const {W,H,mini,c,rows,txt,ln,circle}=f
   const center=[W/2,H*.55],r=Math.min(W/2-(mini?13:55),H/2-(mini?10:50))
   const theta=index=>-Math.PI/2+index*TAU/rows.length
   const p=(index,value)=>point(...center,r*value/100,theta(index))
   let back='',marks='',notes=''
   for(const ring of [25,50,75,100]){
     back+=path(polygon(rows.map((_,index)=>p(index,ring))),{stroke:c.ink,opacity:ring===100?.5:.2})
   }
   rows.forEach(([name],index)=>{
     back+=ln(...center,...p(index,100),c.ink,1,'',.24)
     if(!mini){
       const [x,y]=p(index,114)
       notes+=txt(x,y+4,name,'middle','ui',11.5)
     }
   })
   for(const [index,color] of [c.A,c.B].entries()){
     const outline=polygon(rows.map((row,i)=>p(i,row[index+1])))
     marks+=path(outline,{fill:color,opacity:.095})
     marks+=path(outline,{stroke:color,width:c.line,dash:index?'5 4':'none'})
     rows.forEach((row,i)=>{marks+=circle(...p(i,row[index+1]),mini?2.3:3.8,index?c.base:color,color,1.5)})
   }
   if(!mini){
     notes+=ln(8,14,22,14,c.A,2)+txt(27,17,'方案 A')
     notes+=ln(82,14,96,14,c.B,2,'4 2')+txt(101,17,'方案 B')
     notes+=txt(W-6,17,'满分 100','end','num',11)
   }
   function pick(x,y){
     const angle=(Math.atan2(y-center[1],x-center[0])+Math.PI/2+TAU)%TAU
     return Math.round(angle*rows.length/TAU)%rows.length
   }
   function focus(i){
     return ln(...center,...p(i,100),c.ink,1.6,'3 3')
       +circle(...p(i,rows[i][1]),6,c.base,c.A,2)+circle(...p(i,rows[i][2]),4,c.B,c.base,1.4)
   }
   return output(marks,pick,focus,back,notes)
 }
 function funnel(f){
   const {W,H,mini,c,rows,txt,ln}=f
   const middle=mini?W/2:W*.51,space=mini?W-14:(W<375?W-134:W-203)
   const maximum=rows[0][1],top=mini?4:16,band=(H-top-9)/rows.length,gap=mini?3:5
   const shape=(i,pad=0)=>{
     const v=space*rows[i][1]/maximum/2
     const y=top+i*band
     return polygon([[middle-v-pad,y-pad],[middle+v+pad,y-pad],[middle+.85*v+pad,y+band-gap+pad],[middle-.85*v-pad,y+band-gap+pad]])
   }
   let marks='',notes=''
   rows.forEach(([name,count,,total],i)=>{
     const a=top+(i+.5)*band-1
     const color=i===rows.length-1?c.B:c.A
     marks+=path(shape(i),{fill:color,opacity:1-i*.10})
     if(!mini){
       notes+=txt(3,a,name,'start','ui',12,c.ink,630)+txt(W-3,a-2,count.toLocaleString('en-US'),'end','num',12.5)
       notes+=txt(W-3,a+13,total.toFixed(1)+'%','end','num',10.5)
       notes+=ln(44,a-3,middle-space/2-3,a-3,c.ink,1,'2 2',.26)
     }
   })
   return output(marks,(_,y)=>bounded(Math.floor((y-top)/band),rows),i=>path(shape(i,1),{stroke:c.ink,width:1.6}),'',notes)
 }
 function gauge(f){
   const {W,H,mini,c,rows,txt,ln,circle,rect}=f
   const band=(W-12)/rows.length,y=H*.59
   const radius=Math.min(band*.38,mini?49:83),width=Math.max(5,radius*.16)
   const x=i=>6+band*(i+.5)
   const p=(i,val,r=radius)=>point(x(i),y,r,Math.PI+Math.PI*val/100)
   const curve=(i,value)=>'M'+p(i,0).join(' ')+arc(radius,value*Math.PI/100,p(i,value))
   let marks='',notes=''
   rows.forEach(([name,value,target],i)=>{
     marks+=path(curve(i,100),{stroke:c.ink,width,opacity:.12})
     marks+=path(curve(i,value),{stroke:value>=target?c.A:c.B,width})
     marks+=ln(...p(i,target,radius-width*.8),...p(i,target,radius+width*.72),c.base,4)
     marks+=ln(...p(i,target,radius-width*.8),...p(i,target,radius+width*.72),c.ink,1.7)
     if(!mini){
       notes+=txt(x(i),y+9,value+'%','middle','num',radius<40?16:22,c.ink,650)
       notes+=txt(x(i),y+31,name,'middle','ui',12,c.ink,650)
       notes+=txt(x(i),y+48,'目标 '+target+'%','middle','num',10)
     }else notes+=txt(x(i),y+15,value+'%','middle','num',12)
   })
   return output(marks,X=>bounded(Math.floor((X-6)/band),rows),
     i=>rect(7+i*band,Math.max(2,y-radius-width-12),band-2,Math.min(H-4-y+radius+width,H*.69+10),'none',5,c.ink),'',notes)
 }
 function sunburst(f){
   const {W,H,mini,c,rows,txt,rect}=f
   const wide=!mini&&W>=545
   const center=[W*(wide?.34:.5),H*(wide?.51:.45)]
   const r=Math.min(center[0]-10,H*(wide?.42:.37))
   const names=[...new Set(rows.map(row=>row[1]))]
   const colors=[c.A,c.B,c.ink],total=rows.reduce((sum,row)=>sum+row[2],0)
   let marks='',notes='',angle=-Math.PI/2
   const starts=[]
   function sector(s,t,inner,outer){
     const on=point(...center,outer,s),off=point(...center,outer,t)
     return 'M'+on.join(' ')+arc(outer,t-s,off)+'L'+point(...center,inner,t).join(' ')+arc(inner,t-s,point(...center,inner,s),0)+'Z'
   }
   names.forEach((name,g)=>{
     const start=angle, color=colors[g]
     rows.forEach(([leaf,parent,count],i)=>{
       if(parent!==name)return
       const next=angle+TAU*count/total
       starts[i]=[angle,next]
       marks+=path(sector(angle,next,r*.60,r),{fill:color,stroke:c.base,width:1.6,opacity:i%2?.66:.92})
       if(!mini&&!wide&&next-angle>.42){
         const [x,y]=point(...center,r*1.19,(angle+next)/2)
         notes+=txt(x,y+4,leaf,'middle','ui',10.5)
       }
       if(wide){
         const yy=38+i*(H-48)/rows.length
         notes+=rect(W*.61,yy-9,8,10,color,2)+txt(W*.61+14,yy,leaf)+txt(W-9,yy,count,'end','num',12)
       }
       angle=next
     })
     marks+=path(sector(start,angle,r*.34,r*.59),{fill:color,opacity:.42,stroke:c.base,width:1.4})
     if(!mini){
       const y=wide?H-7:H-18
       const x=wide?W*.10+g*W*.16:W*(.18+.30*g)
       notes+=rect(x-21,y-9,8,9,color,2)+txt(x-9,y,name)
     }
   })
   notes+=txt(...center.map((value,i)=>i?value+4:value),total.toLocaleString('en-US'),'middle','num',mini?12:15,c.ink,650)
   function pick(x,y){
     if(wide&&x>W*.60)return bounded(Math.round((y-37)/((H-48)/rows.length)),rows)
     const theta=((Math.atan2(y-center[1],x-center[0])+Math.PI/2+TAU)%TAU)-Math.PI/2
     return Math.max(0,starts.findIndex(([,end])=>theta<end))
   }
   return output(marks,pick,i=>path(sector(...starts[i],r*.60,r),{stroke:c.ink,width:2.3}),'',notes)
 }
 function parallel(f){
   const {W,H,mini,c,rows,txt,ln,circle}=f
   const x=[1,2,3,4].map(n=>(mini?10:32)+(n-1)*(W-(mini?20:64))/3)
   const top=mini?9:47,bottom=H-(mini?9:23)
   const max=[250,10,100,5],names=['响应','请求','完成','重试']
   const units=['ms','千','%','%']
   const colors=[c.A,c.B,c.ink,c.A],dashes=['none','6 3','2 3','9 3 2 3']
   const series=rows.map(row=>row.slice(1).map((value,j)=>[x[j],bottom-(bottom-top)*value/max[j]]))
   const line=points=>'M'+points.map(p=>p.join(' ')).join('L')
   let back='',marks='',notes=''
   x.forEach((left,i)=>{
     back+=ln(left,top,left,bottom,c.ink,1.1,'',.5)
     back+=ln(left-5,(top+bottom)/2,left+5,(top+bottom)/2,c.ink,1,'',.45)
     if(!mini){
       notes+=txt(left,16,names[i],'middle','ui',12,c.ink,650)
       notes+=txt(left,33,max[i]+units[i],'middle','num',11)
       notes+=txt(left,H-6,'0','middle','num',11)
     }
   })
   series.forEach((points,i)=>{
     marks+=path(line(points),{stroke:colors[i],width:c.line,opacity:i===3?.62:.8,dash:dashes[i]})
     if(!mini&&W>440)notes+=txt(points[0][0]-6,points[0][1]+4,'ABCD'[i],'end','num',11,colors[i],650)
   })
   const pick=(X,Y)=>nearest(series,points=>Math.min(...points.slice(1).map((p,j)=>segmentDistance(X,Y,points[j],p))))
   const focus=i=>path(line(series[i]),{stroke:c.base,width:c.line+3})
     +path(line(series[i]),{stroke:colors[i],width:c.line+1,dash:dashes[i]})
     +series[i].map(p=>circle(...p,4,colors[i],c.base,1.2)).join('')
   return output(marks,pick,focus,back,notes)
 }
 function tree(f){
   const {W,H,mini,c,rows,txt,rect,circle}=f
   const groups=[...new Set(rows.map(row=>row[1]))]
   const band=(H-(mini?9:24))/rows.length,top=mini?4:12
   const leafYs=rows.map((_,i)=>top+(i+.5)*band)
   const root={x:mini?10:42,y:H/2},trunk=W*(mini?.43:.41),leaf=W*(mini?.86:.73)
   const groupY=Object.fromEntries(groups.map(name=>{
     const yy=leafYs.filter((_,i)=>rows[i][1]===name)
     return [name,(yy[0]+yy.at(-1))/2]
   }))
   const branch=(x1,y1,x2,y2)=>'M'+x1+' '+y1+' C'+(x1+x2)/2+' '+y1+' '+(x1+x2)/2+' '+y2+' '+x2+' '+y2
   let marks='',notes=''
   const color=(i)=>[c.A,c.B,c.ink][i]
   groups.forEach((name,i)=>{
     const y=groupY[name]
     marks+=path(branch(root.x,root.y,trunk,y),{stroke:color(i),width:c.line,opacity:.7})
     if(!mini)notes+=txt(trunk,y-(band*.24+4),name,'middle','ui',11.5,c.ink,650)
   })
   rows.forEach(([name,group],i)=>{
     const tone=color(groups.indexOf(group))
     marks+=path(branch(trunk,groupY[group],leaf,leafYs[i]),{stroke:tone,width:c.line,opacity:.7})
     marks+=circle(leaf,leafYs[i],mini?3:4.6,c.base,tone,1.8)
     if(!mini)notes+=txt(leaf+10,leafYs[i]+4,name)
   })
   groups.forEach((name,i)=>{marks+=circle(trunk,groupY[name],mini?3.5:5,color(i),c.base,1.5)})
   marks+=circle(root.x,root.y,mini?4:6,c.ink,c.base,1.5)
   if(!mini)notes+=txt(root.x,root.y-15,'工作区','middle','ui',12,c.ink,680)
   const pick=(_,y)=>nearest(leafYs,pos=>Math.abs(pos-y))
   function focus(i){
     const group=rows[i][1],y=groupY[group]
     return path(branch(root.x,root.y,trunk,y),{stroke:c.ink,width:c.line+1})
       +path(branch(trunk,y,leaf,leafYs[i]),{stroke:c.ink,width:c.line+1})
       +rect(leaf-9,leafYs[i]-12,Math.min(W-leaf+5,63),24,'none',4,c.ink)
   }
   return output(marks,pick,focus,'',notes)
 }
 function graph(f){
   const {W,H,mini,c,rows,txt,circle}=f
   const positions={搜索:[.12,.22],索引:[.40,.18],资料:[.54,.45],权限:[.14,.73],预览:[.84,.34],审阅:[.80,.76]}
   const scale=mini?5:9
   const nodes=Object.fromEntries(Object.entries(positions).map(([id,[x,y]])=>[id,[x*W,y*H]]))
   const edges=rows.map(([,from,to,relation])=>({a:nodes[from],b:nodes[to],tone:relation==='授权'?c.B:c.A,dash:relation==='授权'?'4 3':'none'}))
   function edge(e,color,w,opacity){
     const [ax,ay]=e.a,[bx,by]=e.b,l=Math.hypot(bx-ax,by-ay),dx=(bx-ax)/l,dy=(by-ay)/l
     const start=[ax+dx*scale,ay+dy*scale],end=[bx-dx*scale,by-dy*scale]
     const rx=end[0]-dx*7,ry=end[1]-dy*7
     return path('M'+start.join(' ')+'L'+end.join(' '),{stroke:color,width:w,opacity,dash:e.dash})
      +path(polygon([end,[rx+dy*3.7,ry-dx*3.7],[rx-dy*3.7,ry+dx*3.7]]),{fill:color,opacity})
   }
   let marks=edges.map(e=>edge(e,e.tone,c.line,.72)).join(''),notes=''
   for(const [name,[x,y]] of Object.entries(nodes)){
     marks+=circle(x,y,scale,c.base,name==='权限'?c.B:c.A,2.4)
     if(!mini)notes+=txt(x,y+scale+17,name,'middle','ui',11.5,c.ink,630)
   }
   const pick=(x,y)=>nearest(edges,e=>segmentDistance(x,y,e.a,e.b))
   const focus=i=>edge(edges[i],c.ink,c.line+1.5,1)+circle(...edges[i].a,scale+3,'none',c.ink,1.2)+circle(...edges[i].b,scale+3,'none',c.ink,1.2)
   return output(marks,pick,focus,'',notes)
 }
 function river(f){
   const {W,H,mini,c,rows,txt,ln,rect}=f
   const totals=rows.map(row=>row.slice(1).reduce((a,b)=>a+b,0))
   const maximum=Math.max(...totals)
   const top=mini?7:32,bottom=H-(mini?8:28),center=(top+bottom)/2
   const scale=(bottom-top)/maximum
   const left=mini?6:15,right=W-(mini?6:15)
   const step=(right-left)/(rows.length-1)
   const x=i=>left+step*i
   const colors=[c.A,c.B,c.ink],names=['制作','复核','协作']
   const ribbons=names.map((_,layer)=>{
     const lower=rows.map((row,i)=>center+(row.slice(1,layer+1).reduce((sum,v)=>sum+v,0)-totals[i]/2)*scale)
     return [lower,lower.map((v,i)=>v+rows[i][layer+1]*scale)]
   })
   let marks='',notes=''
   ribbons.forEach(([lo,hi],j)=>{
     const points=lo.map((v,i)=>[x(i),v]).concat(hi.map((v,i)=>[x(i),v]).reverse())
     marks+=path(polygon(points),{fill:colors[j],opacity:j===2?.39:.76,stroke:c.base,width:1})
     if(!mini){
       notes+=rect(left+j*63,4,13,8,colors[j],2)+txt(left+18+j*63,12,names[j])
     }
   })
   if(!mini){
     for(const i of W<450?[0,3,6]:[0,1,2,3,4,5,6]){
       notes+=txt(x(i),H-5,rows[i][0],i===0?'start':i===6?'end':'middle','ui',11)
     }
   }
   const pick=X=>bounded(Math.round((X-left)/step),rows)
   return output(marks,pick,i=>ln(x(i),top,x(i),bottom,c.ink,1.4,'4 2'),'',
     notes)
 }
 function pictorial(f){
   const {W,H,mini,c,rows,txt,rect}=f
   const left=mini?7:43,right=W-(mini?7:34),top=mini?7:25
   const maximum=8
   const band=(H-top-(mini?7:12))/rows.length,symbol=(right-left)/maximum
   const size=Math.min(mini?16:33,band*.57,symbol*.78)
   let marks='',notes=''
   if(!mini)notes+=txt(left,15,'每格 5 项')
   rows.forEach(([name,count],i)=>{
     const y=top+band*(i+.5)
     const color=i%2?c.B:c.A
     for(let j=0;j<maximum;j++){
       const x=left+symbol*j
       marks+=rect(x,y-size/2,size,size,c.ink,3,'none',.10)
       const fraction=clamp(count/5-j,0,1)
       if(fraction)marks+=rect(x,y-size/2,size*fraction,size,color,Math.min(3,size*fraction/2))
     }
     if(!mini)notes+=txt(3,y+4,name)+txt(W-3,y+4,count,'end','num',12)
   })
   return output(marks,(_,y)=>bounded(Math.floor((y-top)/band),rows),
     i=>rect(1,top+i*band+1,W-2,band-2,'none',5,c.ink),'',notes)
 }
 function chord(f){
   const {W,H,mini,c,rows,txt}=f
   const center=[W/2,H*.52],radius=Math.min(W/2-(mini?10:42),H/2-(mini?9:33))
   const inner=radius-(mini?6:11)
   const colors=[c.A,c.B,c.ink,c.A]
   const order=[...new Set(rows.flatMap(row=>row.slice(1,3)))]
   const total=rows.reduce((sum,row)=>sum+row[3]*2,0)
   const gap=.075,step=(TAU-order.length*gap)/total
   let angle=-Math.PI*.80,marks='',notes=''
   const coordinates=Object.fromEntries(order.map((name,index)=>{
     const count=rows.reduce((sum,row)=>row.slice(1,3).includes(name)?sum+row[3]:sum,0)
     const start=angle,end=start+step*count,color=colors[index]
     const contour='M'+point(...center,radius,start).join(' ')+arc(radius,end-start,point(...center,radius,end))
       +'L'+point(...center,inner,end).join(' ')+arc(inner,end-start,point(...center,inner,start),0)+'Z'
     marks+=path(contour,{fill:color,opacity:index===3?.62:1})
     if(!mini){
       const [x,y]=point(...center,radius+16,(start+end)/2)
       notes+=txt(x,y+4,W>=490?name+' '+count:name,'middle','ui',11.5,c.ink,650)
     }
     angle=end+gap
     return [name,{next:start,color}]
   }))
   const bends=rows.map(([,from,to,count])=>{
     const start=coordinates[from],finish=coordinates[to],span=step*count
     const a=start.next,b=finish.next
     start.next+=span
     finish.next+=span
     const a0=point(...center,inner,a),a1=point(...center,inner,a+span)
     const b0=point(...center,inner,b),b1=point(...center,inner,b+span)
     const midA=point(...center,inner,a+span/2),midB=point(...center,inner,b+span/2)
     const d='M'+a0.join(' ')+arc(inner,span,a1)+'Q'+center.join(' ')+' '+b0.join(' ')
       +arc(inner,span,b1)+'Q'+center.join(' ')+' '+a0.join(' ')+'Z'
     const curve=Array.from({length:11},(_,i)=>{
       const t=i/10
       return midA.map((v,j)=>(1-t)**2*v+2*t*(1-t)*center[j]+t*t*midB[j])
     })
     return {d,color:start.color,curve}
   })
   marks=bends.map(edge=>path(edge.d,{fill:edge.color,opacity:.29})).join('')+marks
   const pick=(x,y)=>nearest(bends,edge=>Math.min(...edge.curve.slice(1).map((p,j)=>segmentDistance(x,y,edge.curve[j],p))))
   return output(marks,pick,i=>path(bends[i].d,{fill:bends[i].color,stroke:c.ink,width:1.25,opacity:.74}),'',notes)
 }
 const renderers={箱线:boxplot,雷达:radar,漏斗:funnel,仪表:gauge,旭日:sunburst,平行坐标:parallel,
   树图:tree,关系图:graph,主题河流:river,象形柱:pictorial,和弦:chord,直方图:histogram}
 return (kind,frame)=>renderers[kind](frame)
})()
