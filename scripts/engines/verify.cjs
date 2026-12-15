// Desktop integration checks with isolated generated fixtures.
const fs=require('node:fs')
const path=require('node:path')
const {execFileSync}=require('node:child_process')
const {encode}=require('../../exchange')
const temp=fs.mkdtempSync(path.join(require('node:os').tmpdir(),'balancekit-engine-'))
const write=(file,data)=>fs.writeFileSync(path.join(temp,file),data)
const read=file=>fs.readFileSync(path.resolve(__dirname,file),'utf8')
const run=(command,...args)=>execFileSync(command,args,{cwd:temp,stdio:'inherit',timeout:60000})
function literal(value){
  if(Array.isArray(value))return '{'+value.map(literal).join(',')+'}'
  if(typeof value==='object')return '{'+Object.entries(value).map(([k,v])=>'['+JSON.stringify(k)+']='+literal(v)).join(',')+'}'
  return JSON.stringify(value)
}
for(const name of ['harbor','summit','foundry']){
  const data=encode(require('../../examples/'+name+'.json'))
  write(name+'.balancekit',JSON.stringify(data))
  write(name+'.luau','return '+literal(data))
}
const env=process.env
console.log('Fixture directory',temp)
const targets=process.argv.slice(2)
if(!targets.length)throw Error('Select one or more of godot, luau, unity')
for(const target of targets){
  if(target==='godot'){
    write('project.godot','config_version=5\n[application]\nconfig/name="BalanceKitHarness"\n')
    write('balance_kit.gd',read('../../integrations/godot/addons/balancekit/balance_kit.gd'))
    write('check.gd',read('godot.gd'))
    run(env.GODOT_BIN||'godot','--headless','--editor','--quit')
    run(env.GODOT_BIN||'godot','--headless','--script','check.gd')
  }else if(target==='luau'){
    write('BalanceKit.luau',read('../../integrations/roblox/BalanceKit.luau'))
    write('check.luau',read('roblox.luau'))
    write('plugin.luau',read('studio-harness.luau').replace('-- INSERT_PLUGIN',()=>read('../../integrations/roblox/ImportBalanceKit.plugin.luau')))
    run(env.LUAU_BIN||'luau','check.luau')
    run(env.LUAU_BIN||'luau','plugin.luau')
  }else if(target==='unity'){
    write('Test.cs',read('UnityHarness.cs'))
    write('BalanceProject.cs',read('../../integrations/unity/Runtime/BalanceProject.cs'))
    write('BalanceImporter.cs',read('../../integrations/unity/Editor/BalanceImporter.cs'))
    run(env.CSC_BIN||'csc','/nologo','/r:System.Web.Extensions.dll','/out:check.exe','Test.cs','BalanceProject.cs','BalanceImporter.cs')
    run(path.join(temp,'check.exe'))
  }else throw Error('Unknown target '+target)
}
