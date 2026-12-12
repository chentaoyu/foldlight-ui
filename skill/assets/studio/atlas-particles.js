// Standalone Canvas 2D studies. Coordinates are in a 480 x 256 scene.
const particleDemo=(()=>{
 const W=480,H=256,{sin,cos,sqrt,abs,PI,pow,floor,min,max,hypot}=Math, TAU=2*PI
 const thumbnails={}, marks={}, durations=[0,32,12,10,16,18,5,1.55,.65,1.55,1.45]
 const sample=[0,.12,.18,.26,.33,.3,.26,.32,.42,.80,.35]
 let seed=813
 const rand=()=> (seed=(1664525*seed+1013904223)>>>0)/4294967296
 const seeds=Array.from({length:1800},()=>[rand(),rand(),rand(),rand(),rand()])
 const norm=x=>max(0,min(1,x)), smooth=x=>norm(x)**2*(3-2*norm(x))
 function pixels(n){
  if(marks[n])return marks[n]
  const d=document.createElement('canvas');d.width=W;d.height=H
  const g=d.getContext('2d',{willReadFrequently:true})
  if(n===9){
   g.fillStyle='#fff';g.font='900 106px system-ui';g.textAlign='center'
   g.textBaseline='middle';g.fillText('星 河',240,136)
  }else{
   g.beginPath();g.arc(251,128,110,0,TAU);g.clip()
   g.fillStyle='#ffdf9d';g.fillRect(0,0,W,H)
   g.beginPath();g.fillStyle='#f9684a';g.arc(272,83,42,0,TAU);g.fill()
   for(const [y,h,c] of [[126,78,'#f0a25e'],[140,100,'#4e9185'],[160,36,'#174f5b'],[191,65,'#092b46']]){
     g.fillStyle=c;g.beginPath();g.moveTo(100,y)
     g.bezierCurveTo(190,y+h,300,y-h,372,y)
     g.lineTo(372,256);g.lineTo(100,256);g.fill()
   }
  }
  const image=g.getImageData(0,0,W,H).data, arr=[]
  const step=n===9?3:5
  for(let y=5;y<H;y+=step)for(let x=5;x<W;x+=step){
   const pos=4*(y*W+x)
   if(image[pos+3]>115)arr.push([x,y,'rgb('+image.slice(pos,pos+3).join(',')+')'])
  }
  return marks[n]=arr
 }
 const flight=q=>[235+151*sin(q*TAU),121-64*sin(2*q*TAU+.3)]
 function paint(canvas,n,t,low=false,cursor=null,track=[]){
  const g=canvas.getContext('2d')
  if(!g)return
  const a=t*TAU,inc=low?2:1
  const box=(x,y,w,h,c,alpha=1)=>{g.globalAlpha=norm(alpha);g.fillStyle=c;g.fillRect(x,y,w,h)}
  const dot=(x,y,r,c,alpha=1)=>{
   if(r<.15||alpha<=0)return
   g.globalAlpha=norm(alpha);g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,TAU);g.fill()
  }
  const mist=(x,y,r,c,alpha)=>{
   const grad=g.createRadialGradient(x,y,0,x,y,r)
   grad.addColorStop(0,c);grad.addColorStop(1,c+'00')
   box(x-r,y-r,r*2,r*2,grad,alpha)
  }
  const line=(x,y,X,Y,c,alpha,w=.65)=>{
   g.strokeStyle=c;g.globalAlpha=norm(alpha);g.lineWidth=w
   g.beginPath();g.moveTo(x,y);g.lineTo(X,Y);g.stroke()
  }
  const spark=(x,y,r,c,alpha=1)=>{
   line(x-r,y,x+r,y,c,alpha*.78,1)
   line(x,y-r*1.65,x,y+r*1.65,c,alpha,1)
   dot(x,y,r*.26,'#fff',alpha)
  }
  const each=(N,fn)=>{for(let i=0;i<N;i+=inc)fn(...seeds[i],i)}
  const white='#fff7e2',gold='#ffd289',mint='#69fddf'
  g.save();g.scale(canvas.width/W,canvas.height/H)
  box(0,0,W,H,['','#100d2c','#03191e','#1b1032','#061b21','#051939','#1e0c2f','#21112c','#fff0eb','#100e25','#f3e9d6'][n])
  if(n===1||n===7||n===9){
    mist(149,137,226,'#693599',.39)
    mist(289,83,183,'#3050a9',.42)
    each(148,(x,y,z,h)=>dot(x*W,y*H,.35+z,white,.35+h*.6))
  }
  switch(n){
   case 1:{
    g.translate(240,125);g.rotate(-.3)
    mist(0,0,100,'#f985c9',.42)
    each(1800,(x,y,z,h,k,i)=>{
     const r=250*pow(x,1.36),q=y>.76?z*TAU+a:floor(z*3)*TAU/3+5.2*x+1.15*(h+k-1)+a
     const X=r*cos(q), Y=.43*r*sin(q)+8*(z-y)
     const c=r<35?white:r<85?gold:i%3?'#cab3fe':'#7ad8ff'
     dot(X,Y,.4+k*k*1.2,c,.95-.34*x)
     if(i%119===0)spark(X,Y,4,c)
    })
    mist(0,0,32,'#ffc48c',.85);mist(0,0,18,white,.95);spark(0,0,8,white)
    break
   }
   case 2:{
    mist(138,145,133,'#048478',.64)
    mist(353,104,138,'#96551c',.36)
    each(1500,(x,y,z,h,k)=>{
     const X=540*((x+t*(k>.5?1:2))%1)-30
     const curve=v=>119+47*sin(v/86+.4*cos(a))+55*sin(5.2*y+v/98+.48*sin(a))+(z-h)*y*31
     const Y=curve(X),c=y>.66?gold:y>.26?mint:'#569dea'
     line(X-5,curve(X-5),X,Y,c,.34+k*.45,.55+h)
     if(z>.8)dot(X,Y,k*1.4,white)
    })
    break
   }
   case 3:{
    mist(352,129,215,'#6f367f',.57)
    for(let z=0;z<=28;z+=inc)for(let i=-42;i<=42;i++){
     const X=240+i*(6+.25*z)
     if(X<0||X>W)continue
     const Y=72+4.25*z+31*sin(i*.13+.13*z+a)+14*cos(z*.28-.26*i-2*a)
     dot(X,Y,.8+z*.039,['#fb837b','#ff9cd7','#af8eff','#85baff'][floor(z/8)],.51+.016*z)
    }
    break
   }
   case 4:{
    mist(289,133,199,'#168962',.48)
    mist(70,204,168,'#4e7b2a',.34)
    each(132,(x,y,z,h,k)=>{
     const X=x*500-10+13*sin(a+8*z),Y=y*280-12+18*cos(a+7*k),c=k>.38?'#dbff7c':'#8aeeff'
     const alpha=.68+.29*cos(a+7*h)
     if(h>.9)dot(X,Y,8+10*z,c,.09)
     else{
      if(z>.48)mist(X,Y,8+z*14,c,alpha*.54)
      dot(X,Y,1+2*z,c,alpha)
      if(z>.83)dot(X,Y,1.35,white,alpha)
     }
    })
    break
   }
   case 5:{
    const [X,Y]=cursor||flight(t),points=[]
    mist(X,Y,175,'#197cda',.6)
    each(90,(x,y,z,h,k)=>{
     let dx=x*500+20*sin(a+k*9)-X,dy=y*250+16*cos(a+z*9)-Y
     const pull=1-.46*norm(1-hypot(dx,dy)/172)
     points.push([X+dx*pull,Y+dy*pull,z])
    })
    points.forEach(([x,y,z],i)=>{
      const near=norm(1-hypot(x-X,y-Y)/84)
      for(let j=0;j<i;j++){
       const [u,v]=points[j],f=norm(1-hypot(x-u,y-v)/(low?112:84))
       if(f)line(x,y,u,v,'#97dcff',f*.82,1)
      }
      if(near)line(x,y,X,Y,mint,near,.9)
      dot(x,y,.88+2*z,near?mint:'#95bbff')
    })
    spark(X,Y,7,white);break
   }
   case 6:{
    const point=p=>track.length?track[min(track.length-1,floor((1-p)*(track.length-1)))]:flight(t-p*.29)
    const [X,Y]=point(0)
    mist(X,Y,111,'#fe3a91',.45)
    each(600,(x,y,z,h,k)=>{
     const [u,v]=point(x),width=x*35+7,c=x>.5?'#bb68e7':x>.13?'#ff828c':gold
     dot(u+(y-h)*width,v+(z-k)*width,(.62+2.1*h)*(1-.45*x),c,1-x*x)
     if(k>.974)spark(u+(y-h)*width,v+(z-k)*width,4,white,1-x)
    })
    mist(X,Y,24,gold,.86);spark(X,Y,10,white);break
   }
   case 7:{
    const [X,Y]=cursor||[240,108]
    const f=1-(1-t)**3,prev=1-(1-max(0,t-.085))**3
    mist(X,Y,159,'#ff652e',.36*(1-t))
    each(230,(x,y,z,h,k)=>{
     const r=55+119*y,q=TAU*x,dx=r*cos(q),dy=r*sin(q),c=k>.65?'#f792db':k>.3?gold:'#92cbff'
     const u=X+dx*f,v=Y+dy*f+80*t*t,alpha=norm((1-t)*1.54)
     line(X+dx*prev,Y+dy*prev+80*max(0,t-.085)**2,u,v,c,alpha*.77,.8+z)
     dot(u,v,1.1+z,c,alpha)
     if(h>.9)spark(u,v,4,white,alpha)
    })
    if(t===0||t===1)spark(X,Y,7,gold)
    break
   }
   case 8:{
    const f=smooth(min(t*3,1)),radius=42+sin(f*PI)*8
    dot(240,128,radius,'#ffffff')
    g.beginPath();g.moveTo(240,148)
    g.bezierCurveTo(192,117,226,99,240,118)
    g.bezierCurveTo(254,99,288,117,240,148)
    g.fillStyle=t?'#e84568':'#b8b1b2';g.fill()
    if(t>0&&t<1)each(44,(x,y,z,h,k,i)=>{
     const r=35+(32+48*y)*(1-(1-t)**3),q=x*TAU
     const u=240+cos(q)*r,v=128+sin(q)*r,c=k>.5?'#e44b63':'#dc8616'
     if(i%3===0)spark(u,v,5,c,norm((1-t)*2))
     else dot(u,v,1+2*h,c,norm((1-t)*2))
    })
    break
   }
   case 9:case 10:{
    const arr=pixels(n)
    arr.forEach(([x,y,c],i)=>{
     const [u,v,h,j]=seeds[i%seeds.length]
     if(n===9){
      const free=1-smooth(t*1.8-(x-115)/360-h*.12)
      if(low&&i%2&&free>.05)return
      dot(x+free*(u-.35)*336,y+free*(v-.5)*227,1.48-.55*free,
        j>.75?gold:j>.65?'#d5b5ff':white,.99-.44*free)
     }else{
      const free=smooth(2*t-(x-140)/270-h*.14)
      if(low&&i%2&&free>.05)return
      const size=5.3-3.9*free
      box(x-free*(38+130*u),y+free*(v-.5)*150,size,size,c,1-free*free)
     }
    })
    if(n===10&&t>.84){
     g.globalAlpha=smooth((t-.84)/.16);g.fillStyle='#163445'
     g.textAlign='center';g.font='24px serif';g.fillText('远　山',240,139)
    }
    break
   }
  }
  g.restore()
 }
 function card(id){
   if(!thumbnails[id]){
     const canvas=document.createElement('canvas'),n=+id.slice(1)
     canvas.width=660;canvas.height=352
     paint(canvas,n,sample[n])
     thumbnails[id]=canvas.toDataURL()
   }
   return '<img class="art" alt="" src="'+thumbnails[id]+'">'
 }
 const markup='<button id="pStage" aria-label="从头试播此特效"><canvas width="900" height="480" class="art">请用支持 Canvas 的浏览器查看。</canvas></button>'+
   '<div class="transport"><input type="range" id="pFrame" step="1" min="0" max="1000" aria-label="粒子演示进度">'+
   '<button id="pPlay">播放</button><button id="pReset">重播</button><button id="pHalf" aria-pressed="false">半速</button>'+
   '<button id="pLow" aria-pressed="false">稀疏</button></div>'
 let teardown=()=>{}
 function mount(id){
  teardown()
  const n=+id.slice(1),stage=$('#pStage'),canvas=stage.querySelector('canvas'),range=$('#pFrame')
  const play=$('#pPlay'),reset=$('#pReset'),half=$('#pHalf'),sparse=$('#pLow')
  let t=sample[n],cursor=null,trail=[],low=false,rate=1,run=false,visible=false,done=false,stamp=null,raf=null
  const draw=()=>{paint(canvas,n,t,low,cursor,trail);range.value=Math.round(t*1000);range.setAttribute('aria-valuetext',Math.round(100*t)+'%')}
  const clear=()=>{trail=[];cursor=null}
  const cancel=()=>{cancelAnimationFrame(raf);raf=null;stamp=null}
  function queue(){
   if(raf===null&&run&&visible&&!document.hidden&&!done)raf=requestAnimationFrame(update)
  }
  function setRun(r){
   run=r&&!reduced.matches
   play.textContent=reduced.matches?'静态':run?'暂停':t===1?'再播':'播放'
   if(!run)cancel()
   else queue()
  }
  function update(time){
   raf=null
   if(!run||done||!visible||document.hidden)return
   if(stamp!==null&&time-stamp<30){queue();return}
   const delta=stamp===null?0:min(70,time-stamp)
   stamp=time
   if(enter?.playState==='running'){queue();return}
   t+=delta/1000*rate/durations[n]
   if(t>=1){
     if(n<=6)t%=1
     else{t=1;setRun(false)}
   }
   if(n===6&&cursor){
     trail.push(cursor)
     if(trail.length>19)trail.shift()
   }
   draw();queue()
  }
  function replay(){
    t=reduced.matches?sample[n]:0
    draw();setRun(true)
  }
  const loc=e=>{
    const r=stage.getBoundingClientRect()
    return [W*norm((e.clientX-r.left)/r.width),H*norm((e.clientY-r.top)/r.height)]
  }
  if(n===5||n===6){
    stage.classList.add('track')
    stage.onpointermove=e=>{if(!reduced.matches&&run)cursor=loc(e)}
    stage.onpointercancel=stage.onpointerleave=clear
  }
  stage.onclick=e=>{
    if(n===7)cursor=e.detail?loc(e):null
    else if(n!==5&&n!==6||!e.detail)clear()
    replay()
  }
  play.onclick=()=>{if(!run&&t>=1)t=0;setRun(!run)}
  reset.onclick=()=>{clear();replay()}
  range.oninput=()=>{t=+range.value/1000;setRun(false);if(n!==7)clear();draw()}
  half.onclick=()=>{rate=rate===1?.5:1;half.setAttribute('aria-pressed',rate===.5)}
  sparse.onclick=()=>{low=!low;sparse.setAttribute('aria-pressed',low);draw()}
  function media(){
    play.disabled=half.disabled=reduced.matches
    reset.textContent=reduced.matches?'定格':'重播'
    if(reduced.matches){
      clear();t=sample[n];setRun(false);draw()
    }else setRun(run)
  }
  function visibility(){if(document.hidden||!visible)cancel();else queue()}
  const observer=new IntersectionObserver(([e])=>{visible=e.isIntersecting;visibility()})
  observer.observe(stage)
  reduced.addEventListener('change',media)
  document.addEventListener('visibilitychange',visibility)
  teardown=()=>{
    done=true;setRun(false);observer.disconnect()
    reduced.removeEventListener('change',media)
    document.removeEventListener('visibilitychange',visibility)
    teardown=()=>{}
  }
  media()
  if(!reduced.matches){
    if(n>6)t=0
    draw();setRun(true)
  }
 }
 return {card,markup,mount,period:id=>durations[+id.slice(1)],dispose:()=>teardown()}
})()
