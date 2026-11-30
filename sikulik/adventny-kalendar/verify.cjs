const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict'),path=require('node:path');
const read=f=>fs.readFileSync(path.join(__dirname,f),'utf8');
const store=new Map();let clockJobs=new Map(),id=0;
const context=vm.createContext({console,Date,Math,localStorage:{getItem:k=>store.get(k)||null,setItem:(k,v)=>store.set(k,v)},setTimeout:fn=>{clockJobs.set(++id,fn);return id;},clearTimeout:i=>clockJobs.delete(i)});
vm.runInContext(read('stories.js')+'\n'+read('art.js')+'\n'+read('activities-data.js')+'\n'+read('tracks.js')+'\n'+read('activities.js')+'\n'+read('app.js').split("$('#hero-art').innerHTML=")[0],context);
const run=s=>vm.runInContext(s,context);
assert.equal(run('Object.keys(STORIES).length'),13);
assert.equal(run('Object.keys(TASKS).length'),6);
assert.equal(run('Object.keys(GAMES).length'),6);
for(const day of run('Object.keys(STORIES)')){assert.equal(run(`STORIES[${day}].pages.length`),6,`Príbeh ${day} musí mať 6 strán`);for(let page=0;page<6;page++)assert.equal(run(`STORIES[${day}].pages[${page}].split('|').length`),5,`Deň ${day}, strana ${page+1}: 5 viet`);}
assert.equal(run("Array.from({length:24},(_,i)=>typeFor(i+1)).filter(t=>t==='story').length"),12);
assert.equal(run("Array.from({length:24},(_,i)=>typeFor(i+1)).filter(t=>t==='task').length"),6);
assert.equal(run("Array.from({length:24},(_,i)=>typeFor(i+1)).filter(t=>t==='game').length"),6);
for(let day=1;day<=24;day++)assert.ok(run(`Boolean(entryFor(${day}).title)`));
for(let a=0;a<12;a++){assert.equal(run(`animalOrder.filter(n=>n===${a}).length`),2);assert.ok(run(`animalSVG(${a}).includes('<img')`));}
// Všetky akvarelové obrázky musia existovať aj v prenosnom projekte.
for(const asset of run('Object.values(ART)'))assert.ok(fs.existsSync(path.join(__dirname,asset)),`Chýbajúca ilustrácia: ${asset}`);
run("state.mode='date'");
assert.equal(run('available(1,new Date(2026,10,29))'),false);
assert.equal(run('available(1,new Date(2026,11,1))'),true);
assert.equal(run('available(2,new Date(2026,11,1))'),false);
assert.equal(run('available(24,new Date(2026,11,24))'),true);
assert.equal(run('available(24,new Date(2026,11,31))'),true);
assert.equal(run('available(1,new Date(2027,0,1))'),false);
run("state.mode='all'");assert.equal(run('available(24,new Date(2026,10,29))'),true);
run('complete(2);complete(2)');assert.equal(run('state.done.length'),1);
assert.equal(run('state.memoryUnlocked'),false);run('complete(24)');assert.equal(run('state.memoryUnlocked'),true);
assert.ok(JSON.parse(store.get('lesna-posta-v1')).memoryUnlocked);
for(let count of [6,12]){const deck=run(`shuffle(Array.from({length:${count}},(_,i)=>[i,i]).flat())`);assert.equal(deck.length,count*2);for(let i=0;i<count;i++)assert.equal(deck.filter(n=>n===i).length,2);}
run('later(()=>{state.mode="date";},1000);cleanup()');for(const fn of clockJobs.values())fn();assert.equal(run('state.mode'),'all','Odchod zo scény musí zrušiť čakajúce udalosti');
console.log('OK: 24 dní; 12 + 6 + 6 okienok; 13 knižiek / 78 strán / 390 viet; 12 presných dvojíc; dátumové hranice; uloženie; odomknutie pexesa; balíčky 6 a 12 dvojíc; zrušenie časovačov.');
// Regresia: listovanie nesmie znovu vytvárať scénu ani meniť ilustráciu.
const paragraphs=Array.from({length:5},()=>({textContent:''}));
const nodes={'.sentences':{querySelectorAll:()=>paragraphs,setAttribute(){},focus(){}},'#page-counter':{},'#prev-page':{},'#next-page':{},'#story-question':{hidden:true}};
const dots=Array.from({length:6},()=>({classList:{toggle(){}}}));
context.document={querySelector:s=>{assert.ok(nodes[s],`Listovanie sa pokúsilo meniť stabilnú časť: ${s}`);return nodes[s];},querySelectorAll:s=>{assert.equal(s,'.page-dot');return dots;}};
run('setContent=()=>{throw new Error("Celá scéna sa nesmie prekresliť pri listovaní")};currentDay=6;page=0;changePage(1)');
assert.equal(nodes['#page-counter'].textContent,'STRANA 2 / 6');
assert.equal(paragraphs[0].textContent,run("STORIES[6].pages[1].split('|')[0]"));
assert.equal(nodes['#story-question'].hidden,true);
run('changePage(4)');assert.equal(nodes['#story-question'].hidden,false);assert.equal(nodes['#next-page'].textContent,'Otázky k príbehu');
run('changePage(-5)');assert.equal(nodes['#prev-page'].disabled,true);assert.equal(nodes['#story-question'].hidden,true);
assert.equal(run('state.pages[6]'),0);
console.log('OK: listovanie mení iba text a navigáciu; návrat, posledná strana a uloženie fungujú bez prekreslenia scény.');
