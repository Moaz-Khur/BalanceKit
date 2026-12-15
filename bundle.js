// Generate a single offline file without dependencies or a dev server.
const fs=require('node:fs')
const read=p=>fs.readFileSync(require('node:path').join(__dirname,p),'utf8')
const html=read('index.html')
  .replace('<link rel="stylesheet" href="style.css">',()=>'<style>'+read('style.css')+'</style>')
  .replace(/<script src="(core|app).js"><\/script>/g,(_,file)=>'<script>'+read(file+'.js')+'</script>')
fs.writeFileSync(process.argv[2]||'BalanceKit.html',html)
