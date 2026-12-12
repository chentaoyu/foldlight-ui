// Original, deterministic sample data. The source index points to the official examples.
const chartFamilies=(()=>{
 const integer=value=>value.toLocaleString('en-US')
 const percent=value=>value.toFixed(1)
 const samples=[
   ['打开',[64,72,79,88,93,100,112,125,193]],
   ['搜索',[86,99,107,112,127,143,154,162,272]],
   ['预览',[71,78,101,114,135,149,174,184,203]],
   ['同步',[113,124,138,147,183,204,228,244,318]],
   ['导出',[146,158,176,194,210,224,249,271,355]]
 ]
 const box=samples.map(([name,values])=>{
   const q1=values[2],median=values[4],q3=values[6]
   const width=q3-q1,low=q1-1.5*width,high=q3+1.5*width
   const normal=values.filter(value=>value>=low&&value<=high)
   return [name,normal[0],q1,median,q3,normal.at(-1),values.filter(value=>value<low||value>high)]
 })
 const counts=Array.from({length:8},(_,index)=>{
   const left=40+index*40,right=left+40
   const count=samples.flatMap(row=>row[1]).filter(value=>value>=left&&(index===7?value<=right:value<right)).length
   return [left+'–'+right+' ms',left,right,count]
 })
 const radar=[
   ['查找',63,78],['识读',55,84],['反馈',82,68],['导航',68,83],['确认',68,74]
 ]
 const funnelCounts=[1200,860,617,490,376]
 const funnel=['到达','注册','激活','试用','完成'].map((name,index)=>[
   name,funnelCounts[index],index?funnelCounts[index]/funnelCounts[index-1]*100:null,funnelCounts[index]/funnelCounts[0]*100
 ])
 const scores=[['可用',92,90],['准时',73,85],['覆盖',61,75]]
 const hierarchy=chartPatterns.data.矩形树[2]
 const network=[
   ['搜索 → 索引','搜索','索引','检索'],['索引 → 资料','索引','资料','载入'],
   ['权限 → 资料','权限','资料','授权'],['资料 → 预览','资料','预览','渲染'],
   ['权限 → 审阅','权限','审阅','授权'],['预览 → 审阅','预览','审阅','提交']
 ]
 const parallel=[
   ['版本 A',82,5.4,96,2.2],['版本 B',176,3.8,75,4.5],
   ['版本 C',136,7.5,86,1.9],['版本 D',202,5.9,69,3.8]
 ]
 const river=[
   ['第 1 周',15,8,6],['第 2 周',25,10,11],['第 3 周',22,17,6],
   ['第 4 周',17,25,18],['第 5 周',13,21,27],['第 6 周',11,16,21],['第 7 周',14,23,22]
 ]
 const symbols=[['备料',18],['剪辑',36],['审核',25],['归档',32],['发布',40],['复用',12]]
 const chord=[
   ['产品','设计',18],['产品','研发',22],['产品','运营',12],
   ['设计','研发',26],['设计','运营',10],['研发','运营',15]
 ].map(([from,to,value])=>[from+' ↔ '+to,from,to,value])
 const outlier=value=>value.length?value.map(integer).join('、'):'—'
 const repeated=(count,format)=>Array.from({length:count},()=>format)
 const data={
   箱线:['响应耗时分布','ms',box,['操作','下须 ms','Q1 ms','中位数 ms','Q3 ms','上须 ms','离群值 ms'],
     [String,...repeated(5,integer),outlier],'每组 9 个耗时。箱体为 Q1–Q3，中线为中位数，须延至 1.5 倍四分位距范围内的实际端点。空圆表示离群点。'],
   雷达:['两套可用性评分','分',radar,['维度','方案 A','方案 B'],[String,integer,integer],
     '两个方案共用 0–100 分与固定维度顺序。实线为方案 A，虚线为方案 B。逐轴比较分数。'],
   漏斗:['新用户转化','人',funnel,['阶段','人数','较上步 %','较首步 %'],[String,integer,value=>value===null?'—':percent(value),percent],
     '以同一批新用户为分母。每段宽度按该阶段人数计算，明细分别列出上一步与初始人数的转化率。'],
   仪表:['服务达成率','%',scores,['指标','当前 %','目标 %'],[String,integer,integer],
     '圆弧共用 0–100% 尺度，彩色部分表示当前值，细刻线表示各指标目标。精确数值可直接查阅。'],
   旭日:['完成量的两级构成','次',hierarchy,['功能','父级','次数','占总量 %'],[String,String,integer,percent],
     '从内向外读父级与子项。角度由可加数量决定，每组子项角度合成其父级。三组共 1,000 次。'],
   平行坐标:['版本性能组合','多单位',parallel,['版本','响应 ms','请求量/千','完成率 %','重试 %'],[String,integer,percent,integer,percent],
     '每条线代表一个版本。每轴有自己的单位与量程，交点仅表示指标排名发生变化。耗时与重试率越小越好。'],
   树图:['工作区结构','节点',hierarchy.map(([name,group,value])=>[name,group,2,value]),
     ['叶节点','父节点','深度','完成次数'],[String,String,integer,integer],
     '从根节点向外看父子关系。节点位置和连线长度用于组织结构，精确次数见明细。'],
   关系图:['模块调用关系','连接',network,['连接','起点','终点','关系'],[String,String,String,String],
     '箭头表示调用方向。节点布局用于安排连线，标明权限、渲染、提交等关系类型。'],
   主题河流:['七周工作分布','次',river,['周期','制作','复核','协作'],[String,integer,integer,integer],
     '各色层的厚度表示相应工作次数。图形绕中心排布，用厚度比较变化，精确值从明细读取。'],
   象形柱:['任务完成数量','项',symbols,['任务','完成量'],[String,integer],
     '每个完整符号代表 5 项。尾部不足 5 项按比例填色，未达部分保留淡色轮廓。'],
   和弦:['团队协作分布','次',chord,['团队对','团队 A','团队 B','协作次数'],[String,String,String,integer],
     '同一次双向合作只计一次。圆周每组弧长由该团队参与的次数决定，连带两端宽度使用同一比例。'],
   直方图:['耗时频数分布','个样本',counts,['时间段 ms','下界 ms','上界 ms','样本数'],[String,integer,integer,integer],
     '汇总与箱线样张相同的 45 个耗时，按 40 ms 等宽分箱。每箱含左端，最后一箱也含右端。']
 }
 const guidance={
   箱线:'记录样本、分位数算法、IQR 规则与离群点。须取围栏范围内实际观测端点。为每组提供中位数、两个四分位数和样本数，不从图形推出分布对称。',
   雷达:'所有轴先统一可比量纲、方向和尺度再绘制。固定指标顺序，曲线用实线与虚线区分。逐轴验收，不把多边形面积当作总分。',
   漏斗:'用同一队列、按顺序去重计数。分开记录步骤转化率和累积转化率；若允许回流或跳步，用流向或明确的分组说明。',
   仪表:'写明量程、单位、目标与阈值。刻线和文本同时给目标，初始与末态使用同一量程。保留精确数值和可键盘访问的明细。',
   旭日:'环层表示深度，扇区角度表示可加的非负值。用叶节点推导父级，保留父级路径和总分母。窄屏留图例或查阅区，防止长标签重叠。',
   平行坐标:'每轴明确名称、原单位、范围和指标方向。锁定轴顺序与维度范围。靠线型、直接标签或焦点区分版本，始终保留完整表格。',
   树图:'输入分层节点与显式父子关系，先检查孤立节点、环与重复 ID。折叠时保留父级状态与焦点回程。若用大小表示数量，另说明计算口径。',
   关系图:'节点有稳定 ID，边记录起点、终点、关系类型与方向。箭头体现方向，用详情解释重叠和多重边。只有带权布局才允许从尺寸读量。',
   主题河流:'同一时间轴上的系列组成厚度，统一正值单位与采样频率。采用对称或明确说明的基线，避免把顶部边界误读为任一系列。',
   象形柱:'使用等大小的符号和固定单位刻度。最后一个符号按数量部分填充。颜色和形状用于辨识系列，图例与明细始终给精确数量。',
   和弦:'明确统计的是无向关系还是有向迁移。分开标出各组弧段和连接宽度，核对同一条连接的两端，避免重复计入总量。',
   直方图:'固定分箱边界、边界包含规则和样本总数。宽度不等时用频数密度。保留零频区间，注明自定义系列或转换计算方法。'
 }
 function values(kind,cells){
   const [,a,b,c,d,e,f]=cells
   switch(kind){
   case '箱线':return ['下须 '+a+' ms','Q1 '+b+' ms','中位 '+c+' ms','Q3 '+d+' ms','上须 '+e+' ms','离群 '+(f==='—'?f:f+' ms')]
   case '雷达':return ['方案 A '+a+' 分','方案 B '+b+' 分']
   case '漏斗':return [a+' 人','较上步 '+(b==='—'?b:b+'%'),'较首步 '+c+'%']
   case '仪表':return ['当前 '+a+'%','目标 '+b+'%']
   case '旭日':return ['父级 '+a,b+' 次','占 '+c+'%']
   case '平行坐标':return [a+' ms',b+' 千次','完成 '+c+'%','重试 '+d+'%']
   case '树图':return ['父节点 '+a,'深度 '+b,c+' 次']
   case '关系图':return [c]
   case '主题河流':return ['制作 '+a+' 次','复核 '+b+' 次','协作 '+c+' 次']
   case '象形柱':return [a+' 项']
   case '和弦':return [c+' 次']
   case '直方图':return [c+' 个样本']
   }
 }
 return {data,guidance,values}
})()
