import {spawn} from 'node:child_process'
import {createInterface} from 'node:readline'
import {chromium} from 'playwright'
import assert from 'node:assert/strict'
import {WebSocket} from 'ws'
const proc=spawn(process.execPath,[process.env.STUDIO_CLI||'cli/foldlight.mjs','studio','--mcp'],{stdio:['pipe','pipe','inherit']})
const replies=createInterface({input:proc.stdout})[Symbol.asyncIterator]()
const browser=await chromium.launch({channel:'chrome'})
let id=0
async function rpc(method,params={}){
 proc.stdin.write(JSON.stringify({jsonrpc:'2.0',id:++id,method,params})+'\n')
 const reply=JSON.parse((await replies.next()).value)
 assert.equal(reply.id,id)
 return reply.result
}
async function tool(name,args={},fail=false){
 const result=await rpc('tools/call',{name,arguments:args})
 const text=result.content[0].text
 assert.equal(!!result.isError,fail,text.slice(0,120))
 return fail?text:JSON.parse(text)
}
try{
 await rpc('initialize')
 assert((await rpc('tools/list')).tools.find(t=>t.name==='apply_batch'&&!t.annotations.readOnlyHint))
 const {url}=await tool('open_studio')
 const origin=new URL(url).origin
 const bad=new WebSocket(origin.replace('http','ws')+'/canvas','not-paired',{origin})
 await new Promise((ok,fail)=>{bad.once('error',ok);bad.once('open',()=>fail(Error('unauthorized client')))})
 const p=await browser.newPage({viewport:{width:1400,height:900}})
 p.setDefaultTimeout(5000)
 await p.goto(url)
 await tool('get_canvas',{},true)
 const btn=name=>p.getByRole('button',{name,exact:true})
 await btn('允许连接').click()
 await p.getByText('本机 Agent · 已连接').waitFor()
 const first=await tool('get_canvas')
 assert.equal(first.selection,'feed')
 const operations=[{action:'update',id:'feed',patch:{title:'今日公告',motion:'fade',width:400}}]
 await tool('apply_batch',{baseRevision:first.revision,operations})
 const target=p.locator('[data-layer="feed"] strong')
 await target.getByText('今日公告').waitFor()
 const measured=await tool('inspect_canvas')
 assert.equal(measured.boxes.find(v=>v.id==='feed').width,400)
 await btn('撤销').click()
 assert.equal(await target.innerText(),'新闻时间轴')
 await btn('属性').click()
 await btn('锁定').click()
 const state=await tool('get_canvas')
 assert.match(await tool('apply_batch',{baseRevision:state.revision,operations},true),/锁定/)
 assert.match(await tool('apply_batch',{baseRevision:first.revision,operations},true),/过期/)
 await btn('断开 Agent').click()
 await btn('断开 Agent').waitFor({state:'hidden'})
 await tool('get_canvas',{},true)
 console.log('MCP consent, pairing, selection, patch, undo, lock, stale revision, disconnect passed')
}finally{proc.stdin.end();await browser.close();proc.kill()}