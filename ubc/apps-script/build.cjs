/* Run with node from any directory. Writes generated Apps Script files to out/. */
const fs=require('node:fs'),path=require('node:path');
const root=path.resolve(__dirname,'..'),out=path.join(__dirname,'out');
fs.mkdirSync(out,{recursive:true});
const read=n=>fs.readFileSync(path.join(root,n),'utf8');
const catalog=read('catalog.js');
let html=read('index.html').replace('<link rel="stylesheet" href="store.css">','<style>'+read('store.css')+'</style>')
.replace('<script defer src="catalog.js"></script><script defer src="store.js"></script>','');
const assets={};
for(const name of fs.readdirSync(path.join(root,'assets')).filter(n=>n.startsWith('UBC-')&&n.endsWith('.webp')))assets[name]='data:image/webp;base64,'+fs.readFileSync(path.join(root,'assets',name)).toString('base64');
html=html.replace(/src="assets\/([^"]+)"/g,(_m,name)=>'src="'+assets[name]+'"');
const store=read('store.js').replace("const asset=name=>'assets/'+name;","const asset=name=>UBC_ASSETS[name];");
html=html.replace('</body>','<script>const UBC_ASSETS='+JSON.stringify(assets)+';</script><script>'+catalog+'</script><script>'+store+'</script></body>');
fs.writeFileSync(path.join(out,'Index.html'),html);
fs.writeFileSync(path.join(out,'Catalog.gs'),catalog);
fs.copyFileSync(path.join(__dirname,'Code.gs'),path.join(out,'Code.gs'));
fs.writeFileSync(path.join(out,'appsscript.json'),JSON.stringify({timeZone:'America/New_York',exceptionLogging:'STACKDRIVER',runtimeVersion:'V8'},null,2)+'\n');
console.log('Apps Script source prepared in '+out);
