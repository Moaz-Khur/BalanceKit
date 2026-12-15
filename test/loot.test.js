const test=require('node:test')
const assert=require('node:assert/strict')
const sim=require('../scenario')
const project=require('../examples/harbor.json')
const table=project.nodes.find(n=>n.type==='loot')
function analyze(changes){
  const s=structuredClone(project)
  Object.assign(s.nodes[3],changes)
  return sim.loot(s,'cache')
}
function close(a,b){assert.ok(Math.abs(a-b)<1e-9,a+' vs '+b)}
test('independent pulls match the binomial solution',()=>{
  const r=analyze({pity:0,pulls:10})
  for(const [i,item] of r.items.entries()){
    const p=table.items[i].weight/100
    close(item.expected,10*p)
    close(item.atLeastOne,1-(1-p)**10)
    close(item.base,p)
  }
  assert.equal(r.first.p90,null)
  assert.equal(r.first.p50,null)
  assert.equal(r.forced,0)
})
test('two-pull guarantee and streak reset match exhaustive paths',()=>{
  const r=analyze({pity:2,pulls:3,items:table.items.slice(0,2).map(i=>({...i,weight:1}))})
  // TT T, TT C, TC T, CT T, CT C (T=target, C=common)
  close(r.items[1].expected,0.5+0.75+0.625)
  close(r.forced,0.75)
  close(r.items[0].atLeastOne,0.875)
  assert.equal(r.first.p50,1)
  assert.equal(r.first.p90,2)
  assert.equal(r.items[1].atLeastOne,1)
  close(r.expectedCurrency.Shells,r.items[0].expected*12)
})
test('deterministic edge cases, zero chance, guaranteed only, partial cycles',()=>{
  assert.equal(sim.loot(project,'cache').first.curve.at(-1),1)
  const items=table.items.map((item,i)=>({...item,weight:i===0?1:0}))
  const r=analyze({items,pulls:14,pity:5})
  assert.deepEqual(r.items.map(i=>i.expected),[12,0,2])
  assert.equal(r.first.p90,5)
  assert.equal(analyze({pity:1}).items[2].expected,5)
  assert.equal(analyze({items,pity:0}).items[2].atLeastOne,0)
  assert.throws(()=>sim.loot(project,'reef'),/loot/)
})
test('seeded experiment agrees with the analytical estimate',()=>{
  const s=structuredClone(project)
  s.players=8000
  s.nodes[3].pity=3
  const report=sim.run(s)
  const row=report.nodes[3]
  const r=sim.loot(s,'cache')
  assert.ok(row.visits>5000)
  for(const [i,item] of r.items.entries()){
    assert.ok(Math.abs(row.drops[i]/row.visits-item.expected)<0.06)
    assert.ok(Math.abs(row.hits[i]/row.visits-item.atLeastOne)<0.025)
  }
})
test('loot reach checks and parameter search use observed player hits',()=>{
  const s=structuredClone(project)
  s.nodes[3].pity=0
  s.checks=[{node:'cache',metric:'hit',item:'Opal',min:0.99}]
  assert.equal(sim.run(s).pass,false)
  const r=sim.optimize(s,{node:'cache',field:'pity',min:0,max:10,steps:11})
  assert.equal(r.value,1)
  assert.equal(r.report.checks[0].value,1)
  s.checks[0].item='missing'
  assert.throws(()=>sim.run(s))
})
