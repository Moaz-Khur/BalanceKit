#!/usr/bin/env node
const bk=require('./core')
const [action,file,id]=process.argv.slice(2)
try {
  if(!['run','check','optimize','inspect'].includes(action)||!file)
    throw Error('Usage: balancekit run|check|optimize|inspect <config.json> [player ID]')
  const input=JSON.parse(require('node:fs').readFileSync(file,'utf8').replace(/^\uFEFF/,''))
  const result=action==='inspect'?bk.inspect(input,Number(id)):action==='optimize'?bk.optimize(input):bk.run(input)
  console.log(JSON.stringify(result,null,2))
  if(action==='check'&&!result.pass) process.exitCode=1
} catch(e) { console.error(e.message); process.exitCode=2 }
