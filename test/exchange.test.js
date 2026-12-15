const test=require('node:test')
const assert=require('node:assert/strict')
const {encode}=require('../exchange')
const summit=require('../examples/summit.json')
const harbor=require('../examples/harbor.json')
test('runtime project strips layout and does not leak player behavior settings',()=>{
  const input=structuredClone(summit)
  input.nodes[0].x=100
  const data=encode(input)
  assert.equal(data.format,'balancekit/v1')
  assert.equal(data.nodes[0].x,undefined)
  assert.equal(data.profiles,undefined)
  assert.deepEqual(data.nodes[0].costs,[16,24,36])
  assert.equal(data.nodes[1].fail,'trail')
  data.currencies[0].name='changed'
  assert.equal(input.currencies[0].name,'Tickets')
})
test('cumulative table and route links match input',()=>{
  const data=encode(harbor)
  assert.deepEqual(data.nodes[3].thresholds,[.75,.97,1])
  assert.equal(data.nodes[2].fail,'ferry')
  assert.throws(()=>encode(data))
})
