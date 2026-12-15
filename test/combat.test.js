const test=require('node:test')
const assert=require('node:assert/strict')
const sim=require('../scenario')
const harbor=require('../examples/harbor.json')
function fixture(changes={}){
  const c=structuredClone(harbor)
  c.profiles=[{name:'Base',weight:1,activity:1,skill:1,patience:100}]
  c.nodes=[{...c.nodes[2],health:10,enemyPower:5,enemyHealth:30,power:10,interval:3,critical:0.5,...changes}]
  delete c.nodes[0].next
  delete c.nodes[0].fail
  c.start='reef'
  c.checks=[{metric:'completion',min:0.5}]
  return c
}
test('two attempts, at least one critical needed',()=>{
  const a=sim.combat(fixture(),'reef')
  assert.equal(a.profiles[0].win,0.75)
  assert.equal(a.profiles[0].meanSeconds,6)
  assert.deepEqual(a.profiles[0].curve,[0,0.75])
  assert.equal(a.profiles[0].p90WinSeconds,6)
})
test('win-only quantiles, exact means, and unwinnable match',()=>{
  const a=sim.combat(fixture({enemyHealth:20}),'reef').profiles[0]
  assert.equal(a.win,1)
  assert.equal(a.meanSeconds,4.5)
  assert.equal(a.p50WinSeconds,3)
  assert.equal(a.p90WinSeconds,6)
  const b=sim.combat(fixture({enemyHealth:60}),'reef').profiles[0]
  assert.equal(b.win,0)
  assert.equal(b.p50WinSeconds,null)
  assert.equal(b.p90WinSeconds,null)
  assert.equal(b.meanSeconds,6)
})
test('profile matchup matrix and dominant build',()=>{
  const result=sim.combat(harbor,'reef',[{name:'Swift',power:24},{name:'Slow',power:1}])
  assert.equal(result.builds.length,2)
  assert.equal(result.builds[0].win,1)
  assert.equal(result.builds[1].win,0)
  assert.equal(result.builds[0].profiles[1].name,'Runner')
  assert.equal(harbor.nodes[2].power,12)
  assert.throws(()=>sim.combat(harbor,'reef',[{name:'Bad',enemyHealth:1}]))
  assert.throws(()=>sim.combat(harbor,'reef',[{name:'Bad',power:0}]))
})
test('probability matches seeded visitors with no earlier filter',()=>{
  const s=structuredClone(harbor)
  s.players=10000
  const a=sim.combat(s,'reef')
  const r=sim.run(s)
  assert.ok(Math.abs(a.win-r.nodes[2].success)<0.015)
  const player=sim.inspect(s,7).events[2]
  assert.equal(player.timeline.length,player.rounds)
  assert.ok(player.timeline.at(-1).health===0||player.timeline.at(-1).enemy===0)
})
test('each published build agrees with its observed duration and win rate',()=>{
  const builds=require('../examples/builds.json')
  const matrix=sim.combat(harbor,'reef',builds)
  builds.forEach(({name,...stats},i)=>{
    const s=structuredClone(harbor)
    s.players=8000
    s.nodes=[{...s.nodes[2],...stats}]
    delete s.nodes[0].next
    delete s.nodes[0].fail
    s.start='reef'
    s.checks=[{metric:'completion',min:0}]
    const row=matrix.builds[i]
    assert.equal(row.name,name)
    assert.ok(Math.abs(sim.run(s).completion-row.win)<0.02)
    const planTimes=Array.from({length:1000},(_,j)=>sim.inspect(s,j+1).elapsed)
    assert.ok(Math.abs(planTimes.reduce((a,b)=>a+b,0)/1000-row.meanSeconds)<.4)
  })
})
