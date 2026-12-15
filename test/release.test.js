const test=require('node:test')
const assert=require('node:assert/strict')
const {spawnSync}=require('node:child_process')
const sim=require('../scenario')
const mill=require('../examples/mill.json')
const harbor=require('../examples/harbor.json')

function cli(status,...args){
  const result=spawnSync(process.execPath,['cli.js','--json',...args],{cwd:require('node:path').join(__dirname,'..'),encoding:'utf8'})
  assert.equal(result.status,status,result.stderr||result.stdout.slice(-450))
  return status===2?result.stderr:JSON.parse(result.stdout)
}
test('v1 CLI checks, replay, malformed search and reproducible fix',()=>{
  assert.deepEqual(cli(0,'check','examples/mill.json'),sim.run(mill))
  assert.deepEqual(cli(0,'inspect','examples/mill.json','9'),sim.inspect(mill,9))
  assert.equal(cli(1,'check','examples/harbor.json').pass,false)
  assert.match(cli(2,'optimize','examples/harbor.json'),/parameter/)
  const result=cli(0,'optimize','examples/harbor.json','ferry','cost','600','1150','12')
  assert.equal(result.value,700)
  assert.ok(result.report.pass)
})
test('ledger reconciles across randomized low and high activity cohorts',()=>{
  for(let seed=0;seed<12;seed++){
    const s=structuredClone(mill)
    s.seed=seed
    s.players=125
    s.nodes[0].cost=80+seed*31
    s.currencies[1].initial=seed*20
    const report=sim.run(s)
    for(const v of Object.values(report.ledger)){
      assert.ok(Math.abs(v.initial+v.earned-v.spent-v.reset-v.end)<1e-8)
    }
    assert.equal(report.nodes[0].visits,125)
    assert.ok(report.nodes.at(-1).visits<=125)
  }
})
test('unvisited nodes have no success or time samples and fail their wait tests',()=>{
  const s=structuredClone(mill)
  s.currencies[0].rate=0
  const result=sim.run(s)
  assert.equal(result.nodes[2].success,null)
  assert.equal(result.checks[2].value,null)
  assert.equal(result.checks[2].pass,false)
  assert.equal(result.checks[4].pass,false)
})
test('grid result matches exhaustive oracle on a non-monotonic graph',()=>{
  const s=structuredClone(harbor)
  s.players=250
  const grid=sim.optimize(s,{node:'ferry',field:'cost',min:400,max:1200,steps:17})
  for(const point of grid.results){
    const probe=structuredClone(s)
    probe.nodes[4].cost=point.value
    assert.equal(point.failures,sim.run(probe).checks.filter(c=>!c.pass).length)
  }
  const valid=grid.results.filter(p=>p.failures===0)
  assert.ok(valid.length)
  assert.equal(grid.distance,Math.min(...valid.map(p=>Math.abs(p.value-1150))))
})
test('concise check failures and infeasible searches exit 1',()=>{
  const out=spawnSync(process.execPath,['cli.js','check','examples/harbor.json'],{encoding:'utf8'})
  assert.equal(out.status,1)
  assert.equal(out.stdout.trim().split(/\r?\n/).length,2)
  assert.ok(out.stdout.startsWith('FAIL ferry P90 time is 4m 17.3s, above the limit of 2m 30s.'))
  assert.equal(cli(1,'optimize','examples/summit.json','summit','cost','340','350','3').report.pass,false)
})
