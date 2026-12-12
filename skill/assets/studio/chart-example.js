// Synthetic sample for comparing styles. Each metric has its own unit and baseline.
function chartExample(rows,percent){
 const integer=x=>x.toLocaleString('en-US')
 const day=i=>'D'+String(i+1).padStart(2,'0')
 const series=['路径 A','路径 B']
 const a=[0,-.32,.16,.57,.28,.94,1.23,.67,.81,1.45,1.06,1.74,1.88,1.37,1.53,2.18]
 const b=[0,.42,.11,-.58,-.21,.23,-.44,-1.21,-1.46,-.82,-.43,.05,-.24,.39,.82,.63]
 const pairs=rows(16,i=>[day(i),a[i],b[i]])
 const count=[880,744,955,1085,1031,1224,1105,788,851,948,1198,1251,1140,1638,1355,1508]
 const total=count.reduce((sum,v)=>sum+v,0)
 const shares=rows(4,i=>{
   const n=count.slice(i*4,i*4+4).reduce((sum,v)=>sum+v,0)
   return [day(i*4)+'–'+day(i*4+3),n,n/total*100]
 })
 const median=[223,214,196,201,188,165,172,145,161,158,174,191,182,169,146,132]
 const intervals=rows(16,i=>[day(i),median[i]-40-i*17%36,median[i],median[i]+50+i*29%86])
 const names=['创建','编辑','搜索','同步','预览','分享','导出','归档']
 const features=names.map((name,i)=>[name,[4.25,2.71,1.64,.78,-.37,-1.12,-2.67,-4.18][i],[-1.82,.73,-.72,2.34,-.29,1.29,-2.34,-.88][i]])
 const short=names.slice(0,4)
 const heat=rows(8,i=>short.map((name,j)=>
   [day(2*i+1),name,i===7?features[j][1]:Math.round(460*Math.sin(i*.97+j*1.4))/100])).flat()
 const data={
  折线:['完成率变化','%',pairs,['天数','路径 A %','路径 B %'],[String,percent,percent],
     '两条路径的完成率相对各自第 1 天的变化率。实线为路径 A，虚线为路径 B。'],
  面积:['路径 A 完成率变化','%',pairs.map(r=>r.slice(0,2)),['天数','变化率 %'],[String,percent],
     '以第 1 天的完成率为基准计算相对变化率，填充到零线。'],
  柱状:['完成量','次',rows(16,i=>[day(i),count[i]]),['天数','完成次数'],[String,integer],
     '每根柱表示当天完成的操作次数，从零起。D01 为第 1 天。'],
  区间:['响应耗时','ms',intervals,['天数','P10 ms','P50 ms','P90 ms'],[String,integer,integer,integer],
     '线段两端为每天耗时的第 10 和第 90 百分位，点为中位数。耗时越短，响应越快。'],
  排名条:['功能使用变化','%',features.map(r=>r.slice(0,2)),['功能','次数变化 %'],[String,percent],
     '第 16 天各功能使用次数相对第 1 天的变化率，按变化率降序。左负右正。'],
  热力:['功能使用变化','%',heat,['天数','功能','次数变化 %'],[String,String,percent],
     '每隔两天取一次各功能使用次数，相对第 1 天计算变化率。统一色域为 ±5%，正负号表示方向。'],
  散点:['使用与耗时','%',features,['功能','次数变化 %','耗时变化 %'],[String,percent,percent],
     '每点是一项功能。横轴为使用次数，纵轴为中位耗时，均为第 16 天相对第 1 天的变化率。'],
  环形:['完成量分布','%',shares,['天数','完成次数','占比 %'],[String,integer,x=>x.toFixed(2)],
     '分母是 16 天共完成的 '+integer(total)+' 次操作。每 4 天一组，显示占比单独四舍五入。']
 }
 return {data,total,short,series,scatter:['次数','耗时'],bar:'柱状',range:'区间',
   badge:'模拟数据',docs:'charts.md',center:'总计',
   page:'<div class="v-edition"><b>使用概览</b><span>模拟数据　/　16 天</span></div>'+
        '<h3>操作完成情况</h3><p>这段时间共完成 <span class="v-num">'+integer(total)+
        '</span> 次操作。第 16 天，路径 A 的完成率比第 1 天提高了 <span class="v-num">2.18%</span>。</p>'}
}
