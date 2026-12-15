const {test}=require('node:test')
const assert=require('node:assert/strict')
const {spawnSync}=require('node:child_process')
const sim=require('../scenario')
const before=require('../examples/harbor.json')
const after=require('../examples/harbor-fixed.json')
test('candidate cannot suppress original tests',()=>{
  const misleading=structuredClone(before)
  misleading.checks=[{metric:'completion',min:0}]
  assert.equal(sim.run(misleading).pass,true)
  const diff=sim.compare(after,misleading)
  assert.equal(diff.regressions.length,2)
  assert.equal(diff.pass,false)
  assert.equal(diff.candidate.pass,false)
  assert.equal(sim.compare(before,before).pass,true)
  assert.equal(sim.compare(before,before).candidate.pass,false)
  assert.deepEqual(sim.optimize(before,{node:'ferry',field:'cost',min:600,max:1150,steps:12}).config,after)
})
test('reject unmatched player counts, seeds or removed nodes',()=>{
  assert.throws(()=>sim.compare(before,{...after,players:1}),/identical/)
  assert.throws(()=>sim.compare(before,{...after,seed:1}),/identical/)
  const removed=structuredClone(after)
  removed.nodes.splice(4,1)
  removed.nodes[3].next=removed.nodes[2].fail='beacon'
  removed.checks=[removed.checks[0]]
  assert.throws(()=>sim.compare(before,removed),/Missing test node/)
})
test('CLI detects introduced failures in both directions',()=>{
  const invoke=(...args)=>spawnSync(process.execPath,['cli.js','compare',...args],{cwd:require('node:path').join(__dirname,'..'),encoding:'utf8'})
  const a='examples/harbor.json',b='examples/harbor-fixed.json'
  assert.equal(invoke(a,b).status,0)
  assert.equal(invoke(b,a).status,1)
  assert.equal(invoke(b).status,2)
})
