#!/usr/bin/env node
// Minimal local MCP stdio endpoint. No project filesystem or network access.
const bk=require('./core')
const registry=require('./scenario-tools')
const protocols=['2025-11-25','2025-06-18','2025-03-26','2024-11-05']
const fields=Object.fromEntries(Object.entries(bk.bounds).map(([k,[minimum,maximum]])=>
  [k,{type:bk.integers.includes(k)?'integer':'number',minimum,maximum,default:bk.defaults[k]}]))
const actions={
  run_simulation:['Compute seconds per upgrade, finish times, and levels exceeding the P90 wait target.',bk.run],
  inspect_player:['Replay a player ID from 1 through players. Wait and elapsed are seconds.',bk.inspect],
  optimize_parameters:['Reduce only the spike surcharge to meet the P90 wait target. Validate 32 seeds with 5% spike headroom. Check top-level pass.',bk.optimize],
  compare_versions:['Run two independent configs. Use identical seeds and player counts for paired comparisons.',
    (c,id,candidate)=>({baseline:bk.run(c),candidate:bk.run(candidate)})],
  run_balance_tests:['Check P90 wait in seconds at every level.',c=>{const {pass,failed,worst}=bk.run(c);return {pass,failed,worst}}]
}
const schema={type:'object',description:'Partial config over quarry defaults. income = coins/sec, price = first cost, growth and boost = per-level cost and income factors, wall = spike level, surcharge = spike price multiplier, target = seconds.',properties:fields,additionalProperties:false}
const tools=Object.entries(actions).map(([name,[description]])=>{
  const properties={config:schema},required=[]
  if(name==='inspect_player'){ properties.id={type:'integer',minimum:1}; required.push('id') }
  if(name==='compare_versions'){ properties.candidate=schema; required.push('candidate') }
  return {name,description,inputSchema:{type:'object',properties,required,additionalProperties:false},annotations:{readOnlyHint:true}}
})
for(const {invoke,...tool} of registry)tools.push({...tool,annotations:{readOnlyHint:true,destructiveHint:false,openWorldHint:false}})
function send(msg){process.stdout.write(JSON.stringify({jsonrpc:'2.0',...msg})+'\n')}
function handle(msg){
  if(!msg||msg.jsonrpc!=='2.0'||typeof msg.method!=='string') return send({id:null,error:{code:-32600,message:'Invalid request'}})
  const {id,method,params={}}=msg
  if(id===undefined)return
  if(method==='initialize')return send({id,result:{
    protocolVersion:protocols.includes(params?.protocolVersion)?params.protocolVersion:protocols[0],
    capabilities:{tools:{}},serverInfo:{name:'balancekit',version:require('./package.json').version}}})
  if(method==='ping')return send({id,result:{}})
  if(method==='tools/list')return send({id,result:{tools}})
  if(method!=='tools/call')return send({id,error:{code:-32601,message:'Method not found'}})
  const tool=tools.find(t=>t.name===params?.name)
  const args=params?.arguments===undefined?{}:params.arguments
  if(!tool||!args||typeof args!=='object'||Array.isArray(args)||
     tool.inputSchema.required.some(k=>!Object.hasOwn(args,k))||
     Object.keys(args).some(k=>!Object.hasOwn(tool.inputSchema.properties,k)))
    return send({id,error:{code:-32602,message:'Invalid tool or arguments'}})
  try{
    const scenarioTool=registry.find(t=>t.name===tool.name)
    const output=scenarioTool?scenarioTool.invoke(args):actions[tool.name][1](args.config,args.id,args.candidate)
    send({id,result:{content:[{type:'text',text:JSON.stringify(output)}]}})
  }catch(e){send({id,result:{isError:true,content:[{type:'text',text:e.message}]}})}
}
require('node:readline').createInterface({input:process.stdin}).on('line',line=>{
  let msg
  try{msg=JSON.parse(line)}catch{return send({id:null,error:{code:-32700,message:'Parse error'}})}
  handle(msg)
})
