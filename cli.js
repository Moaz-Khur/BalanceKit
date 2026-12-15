#!/usr/bin/env node
const [action,file,...args]=process.argv.slice(2)
try {
  if(!['run','check','optimize','inspect','loot','combat'].includes(action)||!file)
    throw Error('Usage: balancekit run|check|optimize|inspect|loot|combat <config.json> [player ID | node ID [builds.json] | node field min max steps]')
  const read=path=>JSON.parse(require('node:fs').readFileSync(path,'utf8').replace(/^\uFEFF/,''))
  const input=read(file)
  const bk=input?.version===1?require('./scenario'):require('./core')
  const [node,field,min,max,steps]=args
  const grid={node,field,min:Number(min),max:Number(max),steps:Number(steps)}
  if(['loot','combat'].includes(action)&&!bk[action])throw Error(action+' requires a scenario project')
  const result=action==='combat'?bk.combat(input,node,field?read(field):[])
    :action==='loot'?bk.loot(input,node)
    :action==='inspect'?bk.inspect(input,Number(args[0]))
    :action==='optimize'?bk.optimize(input,grid):bk.run(input)
  console.log(JSON.stringify(result,null,2))
  if(action==='check'&&!result.pass) process.exitCode=1
} catch(e) { console.error(e.message); process.exitCode=2 }
