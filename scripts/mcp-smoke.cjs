// Optional integration smoke test. Install the official MCP TypeScript SDK v1 in development.
const {Client}=require('@modelcontextprotocol/sdk/client/index.js')
const {StdioClientTransport}=require('@modelcontextprotocol/sdk/client/stdio.js')
const assert=require('node:assert/strict')
const {resolve}=require('node:path')
async function main(){
  const client=new Client({name:'balancekit-smoke',version:'1.0.0'})
  try {
    await client.connect(new StdioClientTransport({command:process.execPath,args:[resolve('mcp.js')]}))
    const {tools}=await client.listTools()
    const pending=new Set(tools.map(t=>t.name))
    assert.equal(pending.size,13)
    async function call(name,args={}) {
      const result=await client.callTool({name,arguments:args})
      assert.ok(!result.isError,name)
      pending.delete(name)
      return JSON.parse(result.content[0].text)
    }
    const run=await call('run_simulation')
    assert.deepEqual(run.failed,[8])
    assert.equal((await call('inspect_player',{id:47})).length,12)
    const config=(await call('optimize_parameters')).result.config
    assert.ok((await call('compare_versions',{candidate:config})).candidate.pass)
    assert.ok((await call('run_balance_tests',{config})).pass)
    const project=await call('get_example',{name:'harbor'})
    assert.equal((await call('run_scenario',{project})).pass,false)
    const {players}=await call('find_players',{project,filter:{node:'cache'}})
    const trace=await call('replay_scenario',{project,id:players[0].id})
    assert.ok(trace.events.some(e=>e.id==='cache'))
    assert.equal((await call('analyze_loot',{project,node:'cache'})).first.p90,5)
    const builds=await call('compare_builds',{project,node:'reef',builds:require('../examples/builds.json')})
    assert.equal(builds.builds.length,3)
    const candidate=(await call('tune_scenario',{project,node:'ferry',field:'cost',min:600,max:1150,steps:12})).config
    const result=await call('compare_scenarios',{project,candidate})
    assert.equal(result.candidate.pass,true)
    assert.deepEqual(result.regressions,[])
    assert.equal(pending.size,0)
    console.log('All 13 tools verified through the MCP SDK')
  } finally {await client.close()}
}
main().catch(e=>{console.error(e);process.exitCode=1})
