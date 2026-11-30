// Vytvorí prenosný HTML súbor bez externých závislostí.
const fs=require('node:fs'),path=require('node:path');
const read=name=>fs.readFileSync(path.join(__dirname,name),'utf8');
let html=read('index.html').replace('<link rel="stylesheet" href="styles.css">',()=>'<style>'+read('styles.css')+'</style>');
html=html.replace('<link rel="stylesheet" href="watercolor.css">',()=>'<style>'+read('watercolor.css')+'</style>');
html=html.replace('<link rel="stylesheet" href="activities.css">',()=>'<style>'+read('activities.css')+'</style>');
for(const file of ['stories.js','art.js','activities-data.js','tracks.js','activities.js','app.js'])html=html.replace(`<script defer src="${file}"></script>`,'');
const scripts=['stories.js','art.js','activities-data.js','tracks.js','activities.js','app.js'].map(file=>'<script>\n'+read(file).replace(/<\/script/gi,'<\\/script')+'\n</script>').join('\n');
html=html.replace('</body>',()=>scripts+'\n</body>');
// Obrázky vložíme do súboru, aby sa dal celý kalendár preniesť samostatne.
html=html.replace(/assets\/[a-z-]+\.webp/g,filename=>'data:image/webp;base64,'+fs.readFileSync(path.join(__dirname,filename)).toString('base64'));
html=html.replace(/printables\/[a-z-]+\.(pdf|png)/g,(filename,ext)=>'data:'+(ext==='pdf'?'application/pdf':'image/png')+';base64,'+fs.readFileSync(path.join(__dirname,filename)).toString('base64'));
fs.writeFileSync(path.join(__dirname,'Vianocna-posta.html'),html);
console.log('Vianocna-posta.html: '+Buffer.byteLength(html)+' bajtov, samostatný offline súbor.');
