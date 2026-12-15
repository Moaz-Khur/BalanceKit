const test=require('node:test')
const assert=require('node:assert/strict')
const {spawnSync}=require('node:child_process')
const bk=require('../core')
const base=require('../examples/quarry.json')
const tuned=require('../examples/tuned.json')
const invoke=(file,args=[],input='')=>spawnSync(process.execPath,[file,...args],{
  cwd:require('node:path').join(__dirname,'..'),encoding:'utf8',input
})
test('demo regression and paired run',()=>{
  const result=bk.run(base)
  assert.deepEqual(result,bk.run())
  assert.deepEqual(result.failed,[8])
  assert.equal(result.worst.p90.toFixed(2),'472.63')
  assert.equal(result.stalled,1000)
  assert.notDeepEqual(bk.run({seed:2}).finish,result.finish)
})
test('replay reproduces nearest-rank cohort statistics',()=>{
  const waits=Array.from({length:1000},(_,i)=>bk.inspect(base,i+1)[7].wait)
  waits.sort((a,b)=>a-b)
  assert.equal(waits[899],bk.run(base).worst.p90)
  const events=bk.inspect(base,1)
  assert.equal(events[0].cost,90)
  assert.equal(events.reduce((s,e)=>s+e.wait,0),events.at(-1).elapsed)
})
test('optimizer chooses last passing grid point without changing other levels',()=>{
  const {result,after}=bk.optimize(base)
  assert.deepEqual(result.config,tuned)
  assert.equal(after,2.15)
  assert.equal(result.pass,true)
  assert.equal(result.stalled,53)
  const {validation:v}=bk.optimize(base)
  const spikes=v.seeds.map(seed=>bk.run({...tuned,seed}))
  assert.ok(spikes.every(r=>r.pass&&r.levels[7].p90<=v.limit))
  assert.equal(Math.max(...spikes.map(r=>r.levels[7].p90)),v.worstSpike)
  assert.ok(v.seeds.some(seed=>bk.run({...tuned,seed,surcharge:2.16}).levels[7].p90>v.limit))
  assert.equal(bk.optimize(tuned).after,after)
  assert.deepEqual(bk.run().levels[8],result.levels[8])
})
test('impossible target stays failed',()=>{
  const {result,after}=bk.optimize({target:1})
  assert.equal(after,1)
  assert.equal(result.pass,false)
})
test('reject invalid inputs before simulation',()=>{
  for(const value of [null,[],{players:10001},{seed:-1},{income:0},{wall:13},{unknown:123},{stages:1.2}]){
    assert.throws(()=>bk.run(value))
  }
  assert.throws(()=>bk.inspect({},0))
})
test('CLI status distinguishes regressions and invalid input',()=>{
  assert.equal(invoke('cli.js',['check','examples/quarry.json']).status,1)
  assert.equal(invoke('cli.js',['check','examples/tuned.json']).status,0)
  assert.equal(invoke('cli.js',['check','package.json']).status,2)
})
test('MCP subprocess handshake, all five tools and recovery',()=>{
  const requests=[
    ['initialize',{protocolVersion:'2025-06-18'}],['notifications/initialized'],['tools/list'],
    ...[['run_simulation',{}],['inspect_player',{id:2}],['optimize_parameters',{}],
      ['compare_versions',{candidate:tuned}],['run_balance_tests',{config:tuned}],
      ['inspect_player',{id:-1}],['missing',{}]].map(([name,args])=>['tools/call',{name,arguments:args}]),
    ['ping']
  ]
  const input=requests.map(([method,params],id)=>JSON.stringify({jsonrpc:'2.0',id:id===1?undefined:id,method,params})).join('\n')+'\n'
  const proc=invoke('mcp.js',[],input)
  assert.equal(proc.status,0,proc.stderr)
  const rows=Object.fromEntries(proc.stdout.trim().split('\n').map(s=>{const r=JSON.parse(s);return [r.id,r]}))
  const output=id=>JSON.parse(rows[id].result.content[0].text)
  assert.equal(rows[0].result.protocolVersion,'2025-06-18')
  assert.equal(rows[1],undefined)
  assert.equal(rows[2].result.tools.length,13)
  assert.deepEqual(output(3),bk.run())
  assert.deepEqual(output(4),bk.inspect({},2))
  assert.equal(output(5).after,2.15)
  assert.equal(output(6).candidate.pass,true)
  assert.equal(output(7).pass,true)
  assert.ok(rows[8].result.isError)
  assert.equal(rows[9].error.code,-32602)
  assert.deepEqual(rows[10].result,{})
})
