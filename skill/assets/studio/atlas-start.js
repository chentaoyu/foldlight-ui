// The optional case is selected for this URL only. Never persist the dataset.
{
 const market=new URLSearchParams(location.search).get('case')==='market'
 const sample=market?['chart-data.js','chart-market.js']:
   ['chart-example.js','chart-patterns.js','chart-families.js','chart-family-render.js']
 for(const src of [...sample,'chart-model.js','chart-render.js','atlas-charts.js','atlas.js']){
   const script=document.createElement('script')
   script.async=false
   script.src=src
   script.onerror=()=>{document.querySelector('#hint').textContent='本地文件 '+src+' 无法读取，请检查选型册是否完整。'}
   document.head.append(script)
 }
}
