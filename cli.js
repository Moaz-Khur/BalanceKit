#!/usr/bin/env node
const [action,file,...args]=process.argv.slice(2)
try {
  if(!['run','check','optimize','inspect'].includes(action)||!file)
    throw Error('Usage: balancekit run|check|optimize|inspect <config.json> [player ID | node field min max steps]')
  const input=JSON.parse(require('node:fs').readFileSync(file,'utf8').replace(/^\uFEFF/,''))
  const bk=input?.version===1?require('./scenario'):require('./core')
  const [node,field,min,max,steps]=args
  const grid={node,field,min:Number(min),max:Number(max),steps:Number(steps)}
  const result=action==='inspect'?bk.inspect(input,Number(args[0])):action==='optimize'?bk.optimize(input,grid):bk.run(input)
  console.log(JSON.stringify(result,null,2))
  if(action==='check'&&!result.pass) process.exitCode=1
} catch(e) { console.error(e.message); process.exitCode=2 }
