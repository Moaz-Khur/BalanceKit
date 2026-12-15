const test=require('node:test')
const assert=require('node:assert/strict')
const sim=require('../scenario')
for(const name of ['harbor','summit','mill'])test('distribution preserves all results for '+name,()=>{
  const project=require('../examples/'+name+'.json')
  const chart=sim.distribute(project)
  for(const row of chart.nodes){
    const {bins,max}=row.distribution
    assert.equal(bins.length,36)
    assert.equal(bins.reduce((a,b)=>a+b,0),row.visits)
    assert.ok(max>=row.p90)
    delete row.distribution
  }
  assert.deepEqual(chart,sim.run(project))
})
test('missing distribution when no players arrive',()=>{
  const input=structuredClone(require('../examples/mill.json'))
  input.currencies[0].rate=0
  const {nodes}=sim.distribute(input)
  assert.equal(nodes[0].distribution.bins[0],input.players)
  assert.equal(nodes[1].distribution,undefined)
})
