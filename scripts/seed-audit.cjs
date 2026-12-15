const sim=require('../scenario')
const q=require('../core')
for(const [name,run,config] of [['Quarry',q.run,require('../examples/tuned.json')],['Harbor',sim.run,require('../examples/harbor-fixed.json')]]){
  const failed=[]
  for(let seed=0;seed<200;seed++)if(!run({...config,seed}).pass)failed.push(seed)
  console.log(name,200-failed.length+'/200 passed',failed)
  if(failed.length)process.exitCode=1
}
