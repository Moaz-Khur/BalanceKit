const {test}=require('node:test')
const assert=require('node:assert/strict')
const {spawnSync}=require('node:child_process')
const s=require('../examples/harbor.json')
const sim=require('../scenario')
const candidate=structuredClone(s)
candidate.nodes[4].cost=700
test('scenario MCP tools agree with native runs and reject invalid data',()=>{
  const requests=[
    ['get_example',{name:'harbor'}],
    ['run_scenario',{project:s}],
    ['find_players',{project:s,filter:{node:'reef',limit:2}}],
    ['replay_scenario',{project:s,id:1}],
    ['analyze_loot',{project:s,node:'cache'}],
    ['compare_builds',{project:s,node:'reef'}],
    ['tune_scenario',{project:s,node:'ferry',field:'cost',min:600,max:1150,steps:12}],
    ['compare_scenarios',{project:s,candidate}],
    ['get_example',{name:'constructor'}],
    ['run_scenario',{project:null}],
    ['compare_scenarios',{project:s,candidate:{...candidate,seed:0}}],
    ['run_scenario',{}],
    ['compare_scenarios',{project:candidate,candidate:{...s,checks:[s.checks[0]]}}]
  ]
  const input=requests.map(([name,args],id)=>JSON.stringify({jsonrpc:'2.0',method:'tools/call',id,params:{name,arguments:args}})).join('\n')+'\n'
  const proc=spawnSync(process.execPath,['mcp.js'],{cwd:require('node:path').join(__dirname,'..'),input,encoding:'utf8'})
  assert.equal(proc.status,0,proc.stderr)
  const rows=proc.stdout.trim().split('\n').map(s=>JSON.parse(s))
  const value=i=>JSON.parse(rows[i].result.content[0].text)
  assert.deepEqual(value(0),s)
  assert.deepEqual(value(1),sim.run(s))
  assert.equal(value(2).players.length,2)
  assert.deepEqual(value(3),sim.inspect(s,1))
  assert.deepEqual(value(4),sim.loot(s,'cache'))
  assert.deepEqual(value(5),sim.combat(s,'reef'))
  assert.deepEqual(value(6).config,candidate)
  assert.equal(value(7).candidate.pass,true)
  for(const idx of [8,9,10])assert.equal(rows[idx].result.isError,true)
  assert.equal(rows[11].error.code,-32602)
  assert.equal(value(12).regressions.length,2)
})
