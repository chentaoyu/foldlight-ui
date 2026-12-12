// Original SVG renderer. Data domains are shared by themes and legend states.
function chartRender(k,c,W,H,mini,vis=[true,true]){
 const {data,percent,sample}=chartModel, rows=data[k][2], N=rows.length
 const {base,ink,A,B,up,down,i,grid}=c
 const txt=(x,y,v,anchor='start',font='ui',size=12,color=ink,wt=450)=>
   '<text text-anchor="'+anchor+'" x="'+x+'" y="'+y+'" font-weight="'+wt+'" fill="'+color+'" font-size="'+size+'" class="v-'+font+'">'+v+'</text>'
 const ln=(x,y,u,v,color=ink,width=1,dash='',alpha=1)=>'<path stroke="'+color+'" fill="none" opacity="'+alpha+'" stroke-dasharray="'+(dash||'none')+'" stroke-width="'+width+'" d="M'+x+' '+y+'L'+u+' '+v+'"/>'
 const rect=(x,y,w,h,color,rx=0,stroke='none',alpha=1)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+rx+'" fill="'+color+'" stroke="'+stroke+'" stroke-width="1.6" opacity="'+alpha+'"/>'
 const circle=(x,y,r,color,stroke='none',width=1.5,alpha=1)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+color+'" stroke="'+stroke+'" stroke-width="'+width+'" opacity="'+alpha+'"/>'
 function dot(x,y,r,color,shape=c.dot,hollow=false){
   const fg=hollow?base:color,halo=i===12?circle(x,y,r*2.15,color,'none',1,.21):''
   return halo+(shape==='o'?circle(x,y,r,fg,color):shape==='s'?rect(x-r,y-r,2*r,2*r,fg,0,color):
      '<g transform="rotate(45 '+x+' '+y+')">'+rect(x-r,y-r,2*r,2*r,fg,0,color)+'</g>')
 }
 const {market}=sample,side=[sample.bar,sample.range].includes(k)
 const left=mini?8:side?48:34,right=W-(mini?8:9),top=mini?9:16,bottom=H-(mini?9:29)
 const span=right-left,height=bottom-top
 let back='',marks='',notes='',focus=()=>'',pick=()=>0
 const bnd=j=>Math.min(N-1,Math.max(0,j))
 const norm=(z,low,high)=>(z-low)/(high-low)
 const axis=(x,y,X,Y,zero=false)=>{
   if(!zero&&grid==='off')return
   back+=ln(x,y,X,Y,!zero&&grid==='white'?'white':ink,zero?(i===16?2:1.15):1,zero?'':grid==='dot'?'1.5 4':'',zero?.55:grid==='white'?1:.16)
 }
 function scaleY(low,high,ticks){
   const y=n=>bottom-height*norm(n,low,high)
   for(const v of ticks){
     axis(left,y(v),right,y(v),v===0)
     if(!mini)notes+=txt(left-6,y(v)+4,v,'end','num')
   }
   return y
 }
 const vline=x=>ln(x,top,x,bottom,ink,1.2,'3 3',.76)
 const marker=(x,y,color,shape)=>circle(x,y,8,base)+dot(x,y,4.4,color,shape)
 function timeScale(step){
   if(!market){
     const unit=span/(step?N:N-1),x=j=>left+unit*(step?j+.5:j)
     const tick=mini||W<380?[0,7,N-1]:[0,3,7,11,N-1]
     for(const j of tick){
       if(['grid','white','dot'].includes(grid))axis(x(j),top,x(j),bottom)
       if(!mini)notes+=txt(x(j),H-4,rows[j][0],j===0?'start':j===N-1?'end':'middle','num')
     }
     pick=X=>bnd(Math.round((X-left)/unit-(step?.5:0)))
     return {x,unit}
   }
   const half=step?8:121,gap=mini?10:16
   const unit=(span-gap)/(step?16:239)
   const x=j=>left+unit*(step?j+.5:j-(j>=half?1:0))+(j>=half?gap:0)
   const a=x(half-1)+(step?unit/2:0),mid=a+gap/2
   if(['grid','white','dot'].includes(grid))for(let f=.25;f<1;f+=.25)axis(left+span*f,top,left+span*f,bottom)
   back+=rect(a,top,gap,height,base)
   if(!mini){
     notes+=txt(left,H-4,rows[0][0],'start','num')+txt(mid,H-4,W<380?sample.gap:rows[half-1][0]+'  /  '+rows[half][0],'middle','num')+txt(right,H-4,rows.at(-1)[0],'end','num')
     if(grid==='grid'&&W>520)for(const j of step?[3,11]:[60,180])notes+=txt(x(j),H-4,rows[j][0],'middle','num')
   }
   pick=X=>{
    if(X>a&&X<a+gap)return -1
    const d=X>=a+gap
    return bnd(step?Math.floor((X-left-(d?gap:0))/unit):Math.round((X-left-(d?gap:0))/unit)+(d?1:0))
   }
   return {x,unit}
 }
 if(k==='折线'||k==='面积'){
   const trend=k==='折线'
   const y=scaleY(-2,trend||!market?2.5:1,trend||!market?[-2,-1,0,1,2]:[-2,-1,0,1])
   const {x}=timeScale(false)
   const series=trend?[2,1].filter(n=>vis[n-1]):[1]
   for(let n of series){
     const color=n===2?B:A
     for(const [s,e] of (market?[[0,120],[121,240]]:[[0,N-1]])){
       const path='M'+rows.slice(s,e+1).map((r,j)=>x(j+s).toFixed(2)+' '+y(r[n]).toFixed(2)).join('L')
       if(!trend)marks+='<path fill="'+A+'" opacity="'+([4,11].includes(i)?.34:.18)+'" d="'+path+'L'+x(e)+' '+y(0)+'H'+x(s)+'Z"/>'
       marks+='<path data-series="'+n+'" stroke="'+color+'" stroke-width="'+((mini?.76:1)*c.line)+'" fill="none" stroke-linejoin="round" stroke-dasharray="'+(n===2?'5 3':'none')+'" d="'+path+'"/>'
     }
     marks+=dot(x(N-1),y(rows[N-1][n]),mini?2.5:3,color,n===2?'d':c.dot,n===2||i===8)
   }
   focus=j=>vline(x(j))+series.map(n=>marker(x(j),y(rows[j][n]),n===2?B:A,n===2?'d':c.dot)).join('')
 }else if(k==='区间'){
   const y=scaleY(0,360,[0,120,240,360]),{x,unit}=timeScale(true)
   const cap=Math.min(7,.5*unit*c.bar)
   rows.forEach(([,lo,med,hi],j)=>{
     marks+=ln(x(j),y(lo),x(j),y(hi),A,c.line)
     for(const v of [lo,hi])marks+=ln(x(j)-cap,y(v),x(j)+cap,y(v),A,1.6)
     marks+=dot(x(j),y(med),Math.min(3,cap),ink)
   })
   focus=j=>vline(x(j))+marker(x(j),y(rows[j][2]),ink,c.dot)
 }else if(side){
   const candles=k==='蜡烛'
   const y=candles?scaleY(3600,3690,[3600,3630,3660,3690]):scaleY(0,1800,[0,600,1200,1800])
   const {x,unit}=timeScale(true),w=unit*c.bar
   rows.forEach(([label,o,h,l,e],j)=>{
     if(candles){
       const color=e>o?up:e<o?down:ink
       marks+=ln(x(j),y(l),x(j),y(h),color,1.55)
       marks+=o===e?ln(x(j)-w/2,y(o),x(j)+w/2,y(o),ink,1.5):rect(x(j)-w/2,y(Math.max(o,e)),w,Math.abs(y(o)-y(e)),e>o?base:color,0,color)
     }else marks+=rect(x(j)-w/2,y(o),w,bottom-y(o),A,[14,15].includes(i)?Math.min(w/2,7):0)
   })
   focus=j=>vline(x(j))+circle(x(j),y(rows[j].at(-1)),4,base,ink)
 }else if(k==='排名条'){
   const a=mini?8:65,b=mini?right:W-54,x=v=>a+norm(v,-5,market?2:5)*(b-a)
   const row=(H-4)/N,bar=c.bar*.86*row
   axis(x(0),0,x(0),H,true)
   rows.forEach(([nm,v],j)=>{
     const cy=2+(j+.5)*row
     const color=!market?(v>=0?up:down):i===16?(v>=0?B:A):i===3?(v>=0?A:ink):v>=0?up:down
     marks+=rect(x(Math.min(0,v)),cy-bar/2,Math.abs(x(v)-x(0)),bar,color,i===14?4:0)
     if(!mini)notes+=txt(1,cy+4,nm)+txt(W-2,cy+4,percent(v),'end','num',13)
   })
   pick=(_,Y)=>bnd(Math.floor((Y-2)/row))
   focus=j=>rect(.9,2+j*row,W-1.8,row,'none',3,ink)
 }else if(k==='热力'){
   const wide=mini||W>555,C=wide?8:4,R=wide?4:8,L=mini?3:wide?65:41,U=mini?2:26
   const w=(W-L-2)/C,h=(H-U-2)/R
   const xy=j=>wide?[j>>2,j%4]:[j%4,j>>2]
   function cell(j,f){
    const [x,y]=xy(j),[time,name,v]=rows[j]
    const l=L+w*x,u=U+h*y,cx=l+w/2,cy=u+h/2
    const round=[7,14].includes(i)?4:0,[surface,fg]=chartModel.thermal(c,v)
    if(f)return rect(l+1,u+1,w-2,h-2,'none',round,ink)
    if(!mini){
     if(!y)notes+=txt(cx,U-10,wide?time:sample.short[x],'middle',wide?'num':'ui')
     if(!x)notes+=txt(L-4,cy+4,wide?name:time,'end',wide?'ui':'num',12)
     notes+=txt(cx,cy+4,percent(v),'middle','num',w<50?11.5:w<65?13:15,fg,600)
    }
    return rect(l+1.35,u+1.35,w-2.7,h-2.7,surface,round)
   }
   rows.forEach((_,j)=>marks+=cell(j,false))
   pick=(X,Y)=>{
    const x=Math.min(C-1,Math.max(0,Math.floor((X-L)/w))),y=Math.min(R-1,Math.max(0,Math.floor((Y-U)/h)))
    return wide?x*4+y:y*4+x
   }
   focus=j=>cell(j,true)
 }else if(k==='散点'){
   const x=u=>left+span*norm(u,-5,market?2:5),y=market?scaleY(-3.5,1,[-3,-2,-1,0,1]):scaleY(-3,3,[-3,-2,-1,0,1,2,3])
   for(const v of (market?[-5,-4,-3,-2,-1,0,1,2]:[-5,-3,-1,0,1,3,5])){
     if(!v||grid==='white'||grid==='grid')axis(x(v),top,x(v),bottom,!v)
     if(!mini)notes+=txt(x(v),H-7,v,'middle','num')
   }
   rows.forEach(([,u,v])=>marks+=dot(x(u),y(v),mini?3.75:5.5,u>0?B:A,c.dot,i===8||u>0))
   pick=(X,Y)=>{const ds=rows.map(([,u,v])=>Math.hypot(x(u)-X,y(v)-Y));return ds.indexOf(Math.min(...ds))}
   focus=j=>{const X=x(rows[j][1]),Y=y(rows[j][2]);return vline(X)+ln(left,Y,right,Y,ink,1,'3 3')+circle(X,Y,10,'none',ink,2)}
 }else if(k==='环形'){
   const stack=!mini&&W<400
   const x=mini?W*.27:stack?W/2:W*.27,y=stack?H*.289:H/2
   const radius=Math.min(y-9,x-9),w=radius*(i===2?.165:i===14?.46:.32),r=radius-w/2
   const colors=i===8?(c.dark?['#fff','#aaa','#ddd','#949494']:['#101010','#606060','#393939','#777777']):[A,B,c.dark?'#f2a982':'#9c472a',c.dark?'#aba6fe':'#574a86']
   const height=stack?H*.42:mini?H:H*.8,L=stack?4:W*.55,T=stack?H*.58:(H-height)/2,step=height/4
   const stops=[0]
   const point=(v,r)=>[x+Math.sin(v*Math.PI/50)*r,y-Math.cos(v*Math.PI/50)*r]
   function arc(j,d,color,width){
    return '<path d="M'+point(stops[j],d)+' A'+d+' '+d+' 0 '+(rows[j][2]>50?1:0)+' 1 '+point(stops[j+1],d)+'" fill="none" stroke="'+color+'" stroke-width="'+width+'"/>'
   }
   rows.forEach(([time,a,v],j)=>{
     stops.push(stops[j]+v)
     marks+=arc(j,r,colors[j],w)
     const yy=T+step*(j+.5)
     notes+=ln(...point(stops[j],radius-w),...point(stops[j],radius),base,2)
     notes+=txt(L+5,yy+4,mini&&market?time.slice(0,5):time,'start','num',mini?14:13)
     notes+=txt(W-6,yy+4,v.toFixed(2)+'%','end','num',mini?15:13,ink,680)+ln(L,yy-8,L,yy+8,colors[j],3)
   })
   notes+=txt(x,y+4,sample.center,'middle','ui',mini?15:14)
   pick=(X,Y)=>{
     if(stack?Y>=T:X>=L-4)return bnd(Math.floor((Y-T)/step))
     const angle=(Math.atan2(X-x,y-Y)*50/Math.PI+100)%100
     return bnd(stops.findIndex(t=>t>angle)-1)
   }
   focus=j=>arc(j,radius+4,ink,2.2)+ln(L,T+(j+1)*step-2,W-6,T+(j+1)*step-2,ink)
 }else{
   const render=chartModel.isFamily(k)?renderChartFamily:renderChartPattern
   ;({back,marks,notes,focus,pick}=render(k,{W,H,mini,c,rows,txt,ln,rect,circle}))
 }
 const svg='<svg class="v-svg" viewBox="0 0 '+W+' '+H+'" aria-hidden="true">'+back+'<g class="v-marks">'+marks+'</g>'+notes+'<g class="v-focus"></g></svg>'
 return {svg,pick,focus}
}
