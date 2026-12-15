const test=require('node:test')
const assert=require('node:assert/strict')
const sim=require('../scenario')
const sample=require('../examples/foundry.json')
test('policies trade repeated miners for saving toward a factory',()=>{
  for(const policy of ['cheapest','payback','save','greedy']){
    const s=structuredClone(sample)
    s.profiles=[{...s.profiles[0],policy,variation:0}]
    const e=sim.inspect(s,1).events[0]
    assert.equal(e.purchases[0].name,policy==='cheapest'?'Miner':'Factory')
    assert.ok(e.units.some(n=>n>1))
    assert.ok(e.units.every((v,i)=>v<=s.nodes[0].buildings[i].cap))
    assert.deepEqual(sim.run(s).nodes[0].units,e.units.map(v=>v*s.players))
    const l=sim.run(s).ledger.Gold
    assert.ok(Math.abs(l.initial+l.earned-l.spent-l.reset-l.end)<1e-7)
  }
})
test('no income, caps, time limits and invalid prices',()=>{
  const s=structuredClone(sample)
  s.currencies[0].rate=0
  assert.deepEqual(sim.inspect(s,1).events[0].units,[0,0])
  s.currencies[0].initial=500
  s.nodes[0].limit=1
  assert.equal(sim.inspect(s,1).events[0].purchases.length,1)
  s.nodes[0].buildings[0].cost=-1
  assert.throws(()=>sim.run(s),/cost/)
})
test('variation is seeded, optional and independent within profiles',()=>{
  const h=structuredClone(require('../examples/harbor.json'))
  function waits(){return new Set(Array.from({length:100},(_,i)=>sim.inspect(h,i+1).events[0].seconds))}
  assert.equal(waits().size,100)
  assert.deepEqual(waits(),waits())
  h.profiles.forEach(p=>delete p.variation)
  assert.equal(waits().size,2)
})
