#!/usr/bin/env node
const [action,file,...args]=process.argv.slice(2)
try {
  const usage='Usage: balancekit run|check|compare|optimize|inspect|loot|combat|find|export <config.json> [candidate.json | player ID | node ID [builds.json] | node field min max steps | outcome [profile] [node]]'
  if(action==='--help'||action==='-h'){console.log(usage);process.exit(0)}
  if(action==='--version'){console.log(require('./package.json').version);process.exit(0)}
  if(!['run','check','compare','optimize','inspect','loot','combat','find','export'].includes(action)||!file)
    throw Error(usage)
  const read=path=>JSON.parse(require('node:fs').readFileSync(path,'utf8').replace(/^\uFEFF/,''))
  const input=read(file)
  const bk=input?.version===1?require('./scenario'):require('./core')
  const [node,field,min,max,steps]=args
  const grid={node,field,min:Number(min),max:Number(max),steps:Number(steps)}
  if(['loot','combat','find','compare'].includes(action)&&!bk.loot)throw Error(action+' requires a scenario project')
  if(action==='compare'&&!node)throw Error('Supply both baseline and candidate scenarios')
  const result=action==='compare'?bk.compare(input,read(node))
    :action==='export'?require('./exchange').encode(input)
    :action==='find'?bk.findPlayers(input,{outcome:node,profile:field,node:min})
    :action==='combat'?bk.combat(input,node,field?read(field):[])
    :action==='loot'?bk.loot(input,node)
    :action==='inspect'?bk.inspect(input,Number(args[0]))
    :action==='optimize'?bk.optimize(input,grid):bk.run(input)
  console.log(JSON.stringify(result,null,2))
  if(['check','compare'].includes(action)&&!result.pass) process.exitCode=1
} catch(e) { console.error(e.message); process.exitCode=2 }
