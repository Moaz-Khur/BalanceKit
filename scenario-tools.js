// Pure, stateless MCP operations. Projects are explicit, never loaded by user-supplied path.
const sim=require('./scenario')
const project={type:'object',description:'Complete BalanceKit scenario v1 object, as exported by Save JSON or returned by get_example. Pass the object itself.'}
const node={type:'string',description:'Exact node ID from this project.'}
const number={type:'number'}
const object=(properties,required=Object.keys(properties))=>({type:'object',properties,required,additionalProperties:false})
const registry=[]
function register(name,description,properties,invoke,required){
  registry.push({name,description,inputSchema:object(properties,required),invoke})
}
const samples={harbor:require('./examples/harbor.json'),mill:require('./examples/mill.json'),summit:require('./examples/summit.json')}
register('get_example','Return a complete Harbor, Mill or Summit scenario for the other scenario tools.',
  {name:{type:'string',enum:Object.keys(samples)}},args=>{
    if(typeof args.name!=='string'||!Object.hasOwn(samples,args.name))throw Error('Choose harbor, mill or summit')
    return samples[args.name]
  })
register('run_scenario','Evaluate a scenario, including its checks, mean currency ledger, outcome counts and profile breakdown.',
  {project},a=>sim.run(a.project))
register('find_players','Find matching IDs for replay. Optional filters are combined.',
  {project,filter:object({profile:{type:'string'},node,outcome:{type:'string',enum:['finished','abandoned','blocked','defeated']},limit:{type:'integer',minimum:1,maximum:200}},[])},
  a=>sim.findPlayers(a.project,a.filter),['project'])
register('replay_scenario','Trace one player through decisions, wallet changes, level costs, rounds and drops.',
  {project,id:{type:'integer',minimum:1}},a=>sim.inspect(a.project,a.id))
register('analyze_loot','Compute expected drops, item probability and the guarantee curve for a loot node.',
  {project,node},a=>sim.loot(a.project,a.node))
register('compare_builds','Calculate win probability and duration for one encounter. Optional builds override player stats.',
  {project,node,builds:{type:'array',maxItems:16,items:object({name:{type:'string'},health:number,power:number,critical:number,interval:number},['name'])}},
  a=>sim.combat(a.project,a.node,a.builds),['project','node'])
register('tune_scenario','Search a numeric node parameter on an inclusive grid. Returns a proposed config and its verification report. Check report.pass before recommending it.',
  {project,node,field:{type:'string'},min:number,max:number,steps:{type:'integer',minimum:2,maximum:101}},
  ({project,...grid})=>sim.optimize(project,grid))
register('compare_scenarios','Evaluate both projects against the ORIGINAL checks. Reject a changed seed or cohort size to preserve paired runs.',
  {project,candidate:project},({project,candidate})=>{
    sim.compile(candidate)
    const baseline=sim.run(project)
    if(project.seed!==candidate.seed||project.players!==candidate.players)throw Error('Use identical seeds and player counts')
    const result=sim.run({...candidate,checks:project.checks})
    return {baseline,candidate:result,completionChange:result.completion-baseline.completion,
      regressions:baseline.checks.flatMap((c,i)=>c.pass&&!result.checks[i].pass?[result.checks[i]]:[])}
  })
module.exports=registry
