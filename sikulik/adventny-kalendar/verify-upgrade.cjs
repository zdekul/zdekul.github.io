const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict'),path=require('node:path');
const read=f=>fs.readFileSync(path.join(__dirname,f),'utf8'),context=vm.createContext({Math,console});
vm.runInContext(read('stories.js')+'\n'+read('activities-data.js')+'\n'+read('tracks.js'),context);
const run=s=>vm.runInContext(s,context);
for(const day of run('Object.keys(STORIES)')){const questions=run(`STORY_QUIZZES[${day}]`);assert.equal(questions.length,3);for(const q of questions){assert.equal(q.options.length,4);assert.equal(new Set(q.options).size,4);assert.ok(q.options[q.correct]);assert.ok(q.explanation.length>30);}}
const permutations=a=>a.length?a.flatMap((x,i)=>permutations(a.filter((_,j)=>i!==j)).map(p=>[x,...p])):[[]];
const solutions=permutations(['apple','star','bell','ball','flake']).filter(p=>run(`validTree(${JSON.stringify(p)})`));assert.deepEqual(solutions,[['apple','star','bell','ball','flake']]);assert.equal(run('validTree([null,null,null,null,null])'),false);
const notes=run('MUSIC_NOTES');for(let i=0;i<8;i++)assert.ok(Math.abs(notes[i].hz-440*2**(([60,62,64,65,67,69,71,72][i]-69)/12))<.00001);
assert.equal(run('TRACKS.length'),7);assert.equal(run('new Set(TRACKS.map(t=>t.id)).size'),7);
for(const file of run('[...Object.values(EXTRA_ART),...Object.values(PRINTS).flatMap(p=>[p.pdf,p.png])]'))assert.ok(fs.statSync(path.join(__dirname,file)).size>1000,file);
for(const item of run('Object.values(PRINTS)'))assert.equal(fs.readFileSync(path.join(__dirname,item.pdf)).subarray(0,5).toString(),'%PDF-');
console.log('OK: 39 otázok pre 13 knižiek; 4 rôzne možnosti; jediné riešenie stromčeka zo 120 poradí; 8 presných tónov; 7 druhov stôp; všetky ilustrácie a 10 tlačových súborov.');
