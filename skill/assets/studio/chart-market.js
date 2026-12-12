// Optional fixed 2026-12-04 snapshot, loaded only for the case URL.
function chartExample(rows,percent,amount){
 const {times,sectors}=chartData
 const cents=Math.round
 const diff=(a,b)=>(cents(a*100)-cents(b*100))/100
 const candles=rows(16,i=>{
   const values=times.slice(i?15*i+1:0,(i+1)*15+1).map(r=>r[5])
   return [times[15*(i+1)][0],values[0],Math.max(...values),Math.min(...values),values.at(-1)]
 })
 const volume=rows(16,i=>[candles[i][0],diff(times[15*(i+1)][6],i?times[i*15][6]:0)])
 const total=times.at(-1)[6]
 const shares=rows(4,i=>{
   const a=diff(times[60*(i+1)][6],i?times[i*60][6]:0)
   return [['09:30–10:30','10:30–11:30','13:00–14:00','14:00–15:00'][i],a,a/total*100]
 })
 const names=['上证指数','深证成指','创业板指','科创50']
 const cells=rows(8,i=>names.map((nm,j)=>[times[(i+1)*30][0],nm,times[(i+1)*30][j+1]])).flat()
 const pair=times.map(r=>[r[0],r[1],r[4]])
 const data={
  折线:['两指走势','%',pair,['北京时间','上证指数 %','科创50 %'],[String,percent,percent],
      '相对前收盘。实线为上证指数，虚线为科创50。午休留空。'],
  面积:['上证涨跌','%',times.map(r=>r.slice(0,2)),['北京时间','上证指数 %'],[String,percent],
      '相对前收盘着色至零线。午休压缩并留空，正负两侧保持同一比例。'],
  成交柱:['沪市成交额','亿元',volume,['区间结束','成交额 亿元'],[String,amount],
      '上证指数对应累计成交额每 15 分钟作差。首段含 09:30 已成交金额。'],
  蜡烛:['上证采样蜡烛','点',candles,['区间结束','首值','最高','最低','末值'],[String,amount,amount,amount,amount],
      '每 15 分钟取样本首、高、低、末。空心升、实心降、横线持平。分钟样本可能漏掉盘中极值。'],
  排名条:['行业涨跌','%',sectors.map(r=>r.slice(0,2)),['一级行业','全天 %'],[String,percent],
      '按 11 个一级行业的全天涨跌幅降序。条形从零起，左负右正。'],
  热力:['指数涨跌','%',cells,['北京时间','指数','相对前收盘 %'],[String,String,percent],
      '每半小时取最后一个时点的涨跌幅，参照前收盘。以 0 为中心，同一深浅对应同一绝对幅度，范围 ±5%。'],
  散点:['行业分布','%',sectors,['一级行业','全天 %','午后 %'],[String,percent,percent],
      '横轴为全天涨跌幅，纵轴为相对午收的变化。每点一个行业，全天已包含午后。相近点可用方向键逐项查看。'],
  环形:['成交时段占比','%',shares,['时段','成交额 亿元','占比 %'],[String,amount,x=>x.toFixed(2)],
      '分母为上证指数对应全天累计成交额 '+amount(total)+' 亿元。共四个交易小时，首段含开盘金额。占比单独四舍五入。']
 }
 return {data,total,market:true,bar:'成交柱',range:'蜡烛',center:'全天',
   short:['上证','深成','创业','科创'],series:[names[0],names[3]],scatter:['全天','午后'],
   gap:'午休',badge:'2026.12.04　收盘快照',docs:'case-market.md',
   page:'<div class="v-edition"><b>市场日报</b><span>2026 年 12 月 4 日　收盘</span></div>'+
        '<h3>沪指午后续跌</h3>'+
        '<p>上证指数午收 <span class="v-num">3,641.17</span> 点，收于 <span class="v-num">3,618.69</span> 点，较前收盘下跌 <span class="v-num">1.24%</span>。在这份日报收录的 11 个一级行业中，主要消费涨幅居首。</p>'}
}
