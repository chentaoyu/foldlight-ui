// Synthetic examples. The external reference sources are kept as text snapshots.
const chartPatterns=(()=>{
 const integer=value=>value.toLocaleString('en-US')
 const signed=value=>value>0?'+'+value:value<0?'−'+Math.abs(value):'0'
 const optional=value=>value===null?'—':integer(value)
 const pair=['打开','搜索','筛选','同步','分享','导出'].map((name,index)=>{
   const before=[59,41,62,88,73,48][index],after=[74,65,69,83,73,58][index]
   return [name,before,after,after-before]
 })
 const scores=[
   ['搜索',78,85],['上传',96,90],['分享',64,75],['导出',85,85],['归档',62,70]
 ].map(([name,actual,target])=>[name,actual,target,actual-target])
 const changes=[['期初',null,120]]
 for(const [name,delta] of [['新增',36],['退回',-18],['恢复',28],['取消',-12]]){
   changes.push([name,delta,changes.at(-1)[2]+delta])
 }
 changes.push(['期末',null,changes.at(-1)[2]])
 const week=['一','二','三','四','五','六','日']
 const activity=[4,13,6,11,9,3,0,7,17,12,18,null,5,2,8,12,20,18,13,7,4,10,19,15,21,16,8,6]
 const calendar=activity.map((value,index)=>[
   new Date(Date.UTC(2026,7,3+index)).toISOString().slice(0,10),week[index%7],value
 ])
 const parts=[
   ['编辑','制作',336],['发布','制作',144],['预览','发现',200],
   ['搜索','发现',120],['分享','协作',120],['评论','协作',80]
 ]
 const partTotal=parts.reduce((sum,row)=>sum+row[2],0)
 const tree=parts.map(row=>[...row,row[2]/partTotal*100])
 const flows=[
   ['站内','完成',42],['站内','退出',18],['分享','完成',28],
   ['分享','退出',12],['外部','完成',16],['外部','退出',24]
 ].map(([source,target,value])=>[source+' → '+target,source,target,value])
 const data={
   哑铃:['改版前后','%',pair,['任务','改版前 %','改版后 %','差值（百分点）'],[String,String,String,signed],
     '空心点为改版前，实心点为改版后。横轴是完成率，差值按百分点计算。重合时保留外圈。'],
   子弹:['实际与目标','%',scores,['任务','实际 %','目标 %','差值（百分点）'],[String,String,String,signed],
     '实条表示实际值，竖标表示目标。轨道共用 0–100% 刻度，浅色带示意 60%、80% 两个区间界限。'],
   瀑布:['从期初到期末','项',changes,['阶段','增减量','阶段累计'],[String,value=>value===null?'—':signed(value),integer],
     '期初与期末从零起。中间浮柱连接上期累计和本期累计，正负号标明增加或减少。'],
   日历热力:['四周使用频次','次',calendar,['日期','星期','次数'],[String,String,optional],
     '周一到周日，颜色深浅表示每日次数。斜杠格为缺数据，0 表示当天确有零次记录。'],
   矩形树:['完成量构成','次',tree,['功能','父级分组','次数','占比 %'],[String,String,integer,value=>value.toFixed(1)],
     '横向分列表示父级总量，列内按子项数值分配面积。分母为 '+integer(partTotal)+' 次，边框仅分隔组和子项。'],
   桑基:['入口与结果','次',flows,['路径','入口','结果','次数'],[String,String,String,integer],
     '从左侧入口流到右侧结果。带宽对应次数，同一节点内的流量可加总，图中包含全部入口与结果。']
 }
 const guidance={
   哑铃:'每行匹配同一对象，两个端点同尺度。空心表示基线，实心表示当前期，细线仅连接该行。右侧显示有符号的百分点差，重合点用双圈保留两个状态。',
   子弹:'用水平轨道统一单位和零起点。实际值用实条，目标用带轮廓的刻线。先确定目标阈值含义。越小越好的指标另标规则，别直接套用正向颜色。',
   瀑布:'以期初加带符号的逐项变化计算期末。每根浮柱的两端是变化前后累计值，连接线落在上一项累计。分别标识小计、总计和普通增减。',
   日历热力:'固定时区与一周起点。预留所有日期格，各组共用顺序色域。零值显示 0，缺报显示斜杠和缺数据提示。上下键跨一周，左右键跨一天。',
   矩形树:'只用可加且非负的叶子量值编码面积，父级标题单独标识。父级合计由叶子推导，避免重复计入。面积相近时配数值标签与可读明细。',
   桑基:'节点以名称和阶段识别，连线字段为入口、结果、非负数量。等宽单位用于所有连线，验证输入等于已展示流出。颜色区分来源，文字和明细同时提供。'
 }
 function values(kind,cells){
   const [,one,two,three]=cells
   switch(kind){
   case '哑铃':return ['改版前 '+one+'%','改版后 '+two+'%',three+' 个百分点']
   case '子弹':return ['实际 '+one+'%','目标 '+two+'%',three+' 个百分点']
   case '瀑布':return one==='—'?['总量 '+two+' 项']:['增减 '+one+' 项','累计 '+two+' 项']
   case '日历热力':return ['周'+one,two==='—'?'缺数据':two+' 次']
   case '矩形树':return [one,two+' 次','占 '+three+'%']
   case '桑基':return [three+' 次']
   }
 }
 return {data,guidance,values}
})()

function renderChartPattern(kind,frame){
 const {W,H,mini,c,rows,txt,ln,rect,circle}=frame
 const {A,B,ink,base}=c
 const count=rows.length
 const clamp=(value,low,high)=>Math.min(high,Math.max(low,value))
 const bound=index=>clamp(index,0,count-1)
 const compactWidth=W<350
 let back='',marks='',notes='',pick,focus

 if(kind==='哑铃'||kind==='子弹'){
   const isPair=kind==='哑铃'
   const left=mini?8:49,right=W-(mini?8:compactWidth?40:58)
   const start=mini?7:32,end=H-(mini?7:21)
   const band=(end-start)/count,x=value=>left+(right-left)*value/100
   const cy=index=>start+(index+.5)*band
   const barHeight=clamp(band*.37,6,19)*c.bar
   const radius=mini?3.4:5.3
   for(const tick of [0,25,50,75,100]){
     back+=ln(x(tick),start,x(tick),end,ink,1,'',.16)
     if(!mini)notes+=txt(x(tick),H-5,tick+'%','middle','num',11.5)
   }
   if(!mini){
     if(isPair){
       notes+=circle(left+4,13,4,base,A,1.7)+txt(left+14,17,'改版前')
       notes+=circle(left+75,13,4,B)+txt(left+85,17,'改版后')
     }else{
       notes+=rect(left,10,12,6,A,2)+txt(left+18,17,'实际')
       notes+=ln(left+69,7,left+69,19,B,2)+txt(left+77,17,'目标')
     }
   }
   rows.forEach(([name,first,second,difference],index)=>{
     const y=cy(index)
     const x1=x(first),x2=x(second)
     if(isPair){
       marks+=ln(x1,y,x2,y,ink,c.line,'',.6)
       marks+=circle(x1,y,radius,base,A,1.8)
       marks+=circle(x2,y,first===second?radius*.46:radius*.79,B)
     }else{
       for(const [a,b,opacity] of [[0,60,.055],[60,80,.09],[80,100,.14]]){
         marks+=rect(x(a),y-barHeight,x(b)-x(a),barHeight*2,ink,0,'none',opacity)
       }
       marks+=rect(left,y-barHeight*.53,x1-left,barHeight*1.06,A,2)
       marks+=ln(x2,y-barHeight*1.07,x2,y+barHeight*1.07,base,5)
       marks+=ln(x2,y-barHeight*1.07,x2,y+barHeight*1.07,B,2.4)
     }
     if(!mini){
       const delta=isPair?(difference>0?'+':'')+difference:' '+first+'%'
       notes+=txt(4,y+4,name)+txt(W-4,y+4,delta,'end','num',12)
     }
   })
   pick=(_,y)=>bound(Math.floor((y-start)/band))
   focus=index=>rect(2,start+index*band+1,W-4,band-2,'none',4,ink)
 }else if(kind==='瀑布'){
   const top=mini?9:24,bottom=H-(mini?7:24),left=mini?6:36,right=W-8
   const totals=rows.map(row=>row[2])
   const low=Math.floor(Math.min(...totals,0)/60)*60,high=Math.ceil(Math.max(...totals,60)/60)*60
   const y=value=>bottom-(value-low)*(bottom-top)/(high-low)
   const unit=(right-left)/count,x=index=>left+(index+.5)*unit
   const width=unit*clamp(c.bar,.46,.79)
   for(let tick=low;tick<=high;tick+=60){
     back+=ln(left,y(tick),right,y(tick),ink,tick===0?1.4:1,'',tick===0?.68:.16)
     if(!mini)notes+=txt(left-4,y(tick)+4,tick,'end','num',11)
   }
   rows.forEach(([name,delta,total],index)=>{
     const previous=delta===null?0:totals[index-1]
     const barTop=Math.min(y(previous),y(total))
     const barHeight=Math.max(1,Math.abs(y(previous)-y(total)))
     const color=delta===null?ink:delta<0?B:A
     if(index>0)back+=ln(x(index-1)+width/2,y(totals[index-1]),x(index)-width/2,y(totals[index-1]),ink,1,'3 2',.65)
     marks+=rect(x(index)-width/2,barTop,width,barHeight,color,0)
     if(!mini){
       const value=delta===null?total:(delta>0?'+'+delta:'−'+Math.abs(delta))
       notes+=txt(x(index),Math.max(12,barTop-6),value,'middle','num',11.5,ink,620)
       notes+=txt(x(index),H-6,name,'middle','ui',11)
     }
   })
   pick=x=>bound(Math.floor((x-left)/unit))
   focus=index=>rect(x(index)-unit/2+2,2,unit-4,H-4,'none',4,ink)
 }else if(kind==='日历热力'){
   const left=mini?3:26,top=mini?3:28,bottom=H-(mini?3:30)
   const cols=7,width=(W-left-6)/cols,height=(bottom-top)/4,gap=mini?1:2
   const x=index=>left+(index%cols)*width,y=index=>top+Math.floor(index/cols)*height
   const maximum=24
   rows.forEach(([date,weekday,value],index)=>{
     const L=x(index),U=y(index)
     const [surface,fg]=value===null?[base,ink]:chartModel.thermal(c,value/maximum*5)
     marks+=rect(L+gap,U+gap,width-2*gap,height-2*gap,surface,mini?1.5:4)
     if(value===null)marks+=ln(L+width*.24,U+height*.72,L+width*.76,U+height*.28,ink,1.4,'3 2',.72)
     else if(!mini)notes+=txt(L+width/2,U+height/2+4,value,'middle','num',compactWidth?11.5:13,fg,600)
     if(!mini&&index<cols)notes+=txt(L+width/2,17,weekday,'middle','ui',12)
     if(!mini&&index%cols===0)notes+=txt(left-6,U+height/2+4,date.slice(-2),'end','num',10.5)
   })
   if(!mini){
     notes+=txt(2,17,Number(rows[0][0].slice(5,7))+' 月','start','ui',10)
     notes+=txt(left,H-8,'0','start','num',11)+txt(left+117,H-8,maximum,'end','num',11)
     for(let j=0;j<5;j++)notes+=rect(left+12+j*17,H-17,15,11,chartModel.thermal(c,j*1.25)[0],2)
     notes+=txt(W-7,H-8,'╱ 缺数据','end','ui',11)
   }
   pick=(X,Y)=>clamp(Math.floor((X-left)/width),0,6)+7*clamp(Math.floor((Y-top)/height),0,3)
   focus=index=>rect(x(index)+gap+1,y(index)+gap+1,width-2*gap-2,height-2*gap-2,'none',3,ink)
 }else if(kind==='矩形树'){
   const top=mini?4:33,bottom=H-5,total=rows.reduce((sum,row)=>sum+row[2],0)
   const groups=Array.from(new Set(rows.map(row=>row[1])))
   const boxes=new Array(count)
   const colors=[A,B,ink]
   let offset=4
   for(const [g,group] of groups.entries()){
     const groupTotal=rows.filter(row=>row[1]===group).reduce((sum,row)=>sum+row[2],0)
     const width=(W-8)*groupTotal/total
     let y=top
     if(!mini){
       const label=width>95?group+'  '+groupTotal:group
       notes+=txt(offset+width/2,19,label,'middle','ui',12,ink,650)
     }
     for(const [index,[name,parent,value]] of rows.entries()){
       if(parent!==group)continue
       const height=(bottom-top)*value/groupTotal
       boxes[index]={left:offset,top:y,right:offset+width,bottom:y+height}
       marks+=rect(offset,y,width,height,colors[g],0,base,.11+.22*value/groupTotal)
       marks+=ln(offset,y+1,offset+width,y+1,colors[g],2,'',.72)
       if(!mini&&width>=36){
         notes+=txt(offset+width/2,y+height/2-3,name,'middle','ui',width<54?11:13,ink,650)
         notes+=txt(offset+width/2,y+height/2+16,value,'middle','num',width<54?11:13)
       }
       y+=height
     }
     offset+=width
   }
   pick=(X,Y)=>{
     const px=clamp(X,4,W-4),py=clamp(Y,top,bottom)
     const index=boxes.findIndex(box=>px>=box.left&&px<=box.right&&py>=box.top&&py<=box.bottom)
     return index<0?0:index
   }
   focus=index=>{
     const box=boxes[index]
     return rect(box.left+1.5,box.top+1.5,box.right-box.left-3,box.bottom-box.top-3,'none',2,ink)
   }
 }else if(kind==='桑基'){
   const sources=Array.from(new Set(rows.map(row=>row[1])))
   const targets=Array.from(new Set(rows.map(row=>row[2])))
   const colors=[A,B,ink]
   const left=mini?9:compactWidth?39:67,right=W-left
   const top=mini?9:36,bottom=H-(mini?10:14),gap=mini?6:11
   const total=rows.reduce((sum,row)=>sum+row[3],0)
   const scale=(bottom-top-gap*(Math.max(sources.length,targets.length)-1))/total
   function nodes(keys,field,x){
     let y=top+(Math.max(sources.length,targets.length)-keys.length)*gap/2
     return keys.map((name,index)=>{
       const quantity=rows.reduce((sum,row)=>row[field]===name?sum+row[3]:sum,0)
       const size=quantity*scale,node={name,x,y,used:0,height:size,color:field===1?colors[index]:ink}
       marks+=rect(x-4,y,8,size,node.color,2)
       if(!mini){
         const labelX=field===1?x-9:x+9,align=field===1?'end':'start'
         notes+=txt(labelX,y+size/2-1,name,align,'ui',12)
         notes+=txt(labelX,y+size/2+14,quantity,align,'num',11,ink,650)
       }
       y+=size+gap
       return node
     })
   }
   const starts=nodes(sources,1,left),ends=nodes(targets,2,right)
   const gapX=right-left-8,half=left+4+gapX*.5
   if(!mini)notes+=txt(left,15,'入口','middle','ui',11.5)+txt(right,15,'结果','middle','ui',11.5)
   const links=rows.map(([,from,to,value])=>{
     const a=starts.find(node=>node.name===from),b=ends.find(node=>node.name===to)
     const size=value*scale,y1=a.y+a.used+size/2,y2=b.y+b.used+size/2
     a.used+=size
     b.used+=size
     return {y1,y2,size,color:a.color,path:'M'+(left+4)+' '+y1+' C'+half+' '+y1+' '+half+' '+y2+' '+(right-4)+' '+y2}
   })
   const stroke=(link,color,width,opacity)=>'<path d="'+link.path+'" fill="none" stroke="'+color+'" stroke-width="'+width+'" opacity="'+opacity+'"/>'
   marks=links.map(link=>stroke(link,link.color,link.size,.40)).join('')+marks
   pick=(X,Y)=>{
     // Invert the monotone x-coordinate of the cubic to test the ribbons where they are drawn.
     const u=clamp((X-left-4)/gapX,0,1)
     let a=0,b=1
     for(let i=0;i<12;i++){
       const t=(a+b)/2,cubicX=t*(1.5+t*(-1.5+t))
       if(cubicX<u)a=t
       else b=t
     }
     const t=(a+b)/2,smooth=t*t*(3-2*t)
     const distance=link=>Math.abs(Y-(link.y1+(link.y2-link.y1)*smooth))/link.size
     return links.reduce((best,link,index)=>distance(link)<distance(links[best])?index:best,0)
   }
   focus=index=>{
     const link=links[index]
     return stroke(link,base,link.size+3,.8)+stroke(link,link.color,link.size,.83)
   }
 }
 return {back,marks,notes,focus,pick}
}
