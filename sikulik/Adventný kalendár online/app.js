'use strict';
const $=s=>document.querySelector(s);
const KEY='lesna-posta-v1';
const defaultState=()=>({opened:[],done:[],pages:{},tree:{},mode:'all',sound:false,memoryUnlocked:false});
let state=defaultState(),storageAvailable=true;
try{const saved=JSON.parse(localStorage.getItem(KEY)||'null');if(saved&&typeof saved==='object'){state={...state,...saved};state.opened=Array.isArray(saved.opened)?saved.opened.filter(n=>Number.isInteger(n)&&n>=1&&n<=24):[];state.done=Array.isArray(saved.done)?saved.done.filter(n=>Number.isInteger(n)&&n>=1&&n<=24):[];state.pages=saved.pages&&typeof saved.pages==='object'?saved.pages:{};state.tree=saved.tree&&typeof saved.tree==='object'?saved.tree:{};state.mode=saved.mode==='date'?'date':'all';state.sound=saved.sound===true;state.memoryUnlocked=saved.memoryUnlocked===true;}}catch{storageAvailable=false;}
let currentDay=0,page=0,sceneToken=0,toastTimer,audioCtx,view='calendar',returnScroll=0;
let timers=[];
const animalOrder=[0,1,2,3,4,5,6,7,8,9,10,11,1,9,2,8,10,4,7,5,6,11,3,0];
const typeFor=d=>GAMES[d]?'game':TASKS[d]?'task':'story';
const entryFor=d=>GAMES[d]||TASKS[d]||STORIES[d];
const typeLabel={story:'PRÍBEH',task:'ÚLOHA',game:'PREKVAPENIE'};
function save(){try{localStorage.setItem(KEY,JSON.stringify(state));}catch{if(storageAvailable)toast('Prehliadač nepovolil uloženie. Po zatvorení sa postup nemusí zachovať.');storageAvailable=false;}}
function toast(msg){clearTimeout(toastTimer);$('#toast').textContent=msg;$('#toast').classList.add('visible');toastTimer=setTimeout(()=>$('#toast').classList.remove('visible'),4200);}
function later(fn,ms){const token=sceneToken;const id=setTimeout(()=>{if(token===sceneToken)fn();},ms);timers.push(id);return id;}
function cleanup(){sceneToken++;timers.forEach(clearTimeout);timers=[];}
function available(day,now=new Date()){return state.mode==='all'||(now.getMonth()===11&&day<=now.getDate());}
function complete(day){if(!state.done.includes(day)){state.done.push(day);save();}if(day===24){state.memoryUnlocked=true;save();}}
function tone(index=0,duration=.35){if(!state.sound)return;try{audioCtx??=new(window.AudioContext||window.webkitAudioContext)();if(audioCtx.state==='suspended')audioCtx.resume();const oscillator=audioCtx.createOscillator(),gain=audioCtx.createGain();oscillator.type='sine';oscillator.frequency.value=[261.63,293.66,329.63,392,440,523.25,587.33,659.25][index%8];gain.gain.setValueAtTime(.0001,audioCtx.currentTime);gain.gain.exponentialRampToValueAtTime(.12,audioCtx.currentTime+.015);gain.gain.exponentialRampToValueAtTime(.0001,audioCtx.currentTime+duration);oscillator.connect(gain);gain.connect(audioCtx.destination);oscillator.start();oscillator.stop(audioCtx.currentTime+duration+.02);}catch{toast('Zvuk nie je v tomto prehliadači dostupný.');}}
function renderSound(){$('#sound').textContent=state.sound?'♫ Zvuk zapnutý':'♫ Zvuk vypnutý';$('#sound').setAttribute('aria-pressed',String(state.sound));}
function renderCalendar(){
 $('#calendar').innerHTML=Array.from({length:24},(_,i)=>{let d=i+1,type=typeFor(d),opened=state.opened.includes(d),locked=!available(d);return `<button class="stamp ${opened?'opened':''} ${locked?'locked':''}" data-day="${d}" aria-label="${d}. december: ${entryFor(d).title}${opened?', otvorené':''}${locked?', zatiaľ zatvorené':''}" style="--stamp-bg:${ANIMALS[animalOrder[i]].bg}"><span class="picture"><span class="day-number">${d}</span>${animalSVG(animalOrder[i])}${opened?'<span class="opened-mark">DORUČENÉ</span>':''}${locked?'<span class="lock">'+d+'. 12.</span>':''}</span><span class="stamp-meta">ZÁZRAČNÝ LES <i class="dot ${type}" aria-label="${typeLabel[type]}"></i></span></button>`;}).join('');
 $('#calendar').querySelectorAll('[data-day]').forEach(b=>b.onclick=()=>openDay(Number(b.dataset.day)));
 $('#progress').value=state.opened.length;$('#progress-label').textContent=`Otvorených ${state.opened.length} z 24 zásielok`;
 $('#mode-label').textContent=state.mode==='all'?'Všetky okienka sú pripravené na objavovanie':'Otvárame deň po dni podľa decembrového dátumu';
 $('#memory-entry').hidden=!state.memoryUnlocked;
}
function showCalendar(){cleanup();view='calendar';$('#scene-view').hidden=true;$('#calendar-view').hidden=false;renderCalendar();document.title='Vianočná pošta • Adventný kalendár';window.scrollTo(0,returnScroll);const btn=$(`[data-day="${currentDay}"]`);if(btn)btn.focus({preventScroll:true});}
function header(title,kind='PRÍBEH'){return `<div class="scene-heading"><div class="eyebrow">${currentDay}. DECEMBER · ${kind}</div><h1>${title}</h1></div>`;}
function setContent(html){$('#scene-content').innerHTML=html;$('#scene-content').classList.remove('fade-in');void $('#scene-content').offsetWidth;$('#scene-content').classList.add('fade-in');}
function openDay(day){if(!available(day)){toast(`Táto zásielka sa otvorí ${day}. decembra. V nastaveniach môžeš sprístupniť všetky dni.`);return;}if(view==='calendar')returnScroll=window.scrollY;cleanup();currentDay=day;view='scene';if(!state.opened.includes(day))state.opened.push(day);save();$('#calendar-view').hidden=true;$('#scene-view').hidden=false;$('#scene-date').textContent=`ZÁSIELKA ${String(day).padStart(2,'0')} / 24`;$('#repeat').hidden=true;document.title=entryFor(day).title+' • Vianočná pošta';if(GAMES[day])renderGame(GAMES[day].game);else if(TASKS[day])renderTask();else{page=Math.max(0,Math.min(5,Number(state.pages[day])||0));renderStory();}window.scrollTo(0,0);$('#scene-view').focus({preventScroll:true});tone(4,.2);}
function renderStory(){
 view='story';const s=STORIES[currentDay];state.pages[currentDay]=page;save();
 setContent(header(s.title,currentDay===12?'PRÍBEH K PREKVAPENIU':'PRÍBEH')+`<article class="book"><div class="book-art">${sceneSVG(s.animal,s.setting,page)}<span class="chapter-label">ZÁZRAČNÝ LES · ${String(currentDay).padStart(2,'0')}</span></div><div class="book-page"><div class="page-top"><span>VIANOČNÁ KNIŽKA</span><span id="page-counter">STRANA ${page+1} / 6</span></div><div class="sentences" tabindex="-1" aria-label="Strana ${page+1}">${s.pages[page].split('|').map(sentence=>`<p>${sentence}</p>`).join('')}</div><nav class="page-nav" aria-label="Listovanie v príbehu"><button class="outline" id="prev-page" ${page===0?'disabled':''}>Predošlá</button><span class="page-dots" aria-hidden="true">${Array.from({length:6},(_,i)=>`<i class="page-dot ${i===page?'active':''}"></i>`).join('')}</span><button class="primary" id="next-page">${page<5?'Ďalšia strana':'Otázky k príbehu'}</button></nav></div></article>${s.tradition?`<details class="tradition"><summary>Takto to bývalo · pre zvedavých</summary><p>${s.tradition}</p>${s.source?`<a href="${s.source}" target="_blank" rel="noopener noreferrer">Viac o tradícii</a>`:''}</details>`:''}<div id="story-question" class="question" ${page===5?'':'hidden'}><div class="eyebrow">CHVÍĽKA NA ROZHOVOR</div><p>${s.question}</p></div>`);
 $('#prev-page').onclick=()=>changePage(-1);$('#next-page').onclick=()=>{if(page<5)changePage(1);else showStoryQuiz();};
}
function changePage(delta){
 const next=Math.max(0,Math.min(5,page+delta));
 if(next===page)return;
 page=next;state.pages[currentDay]=page;save();tone(5,.12);
 // Listujeme iba textom. Kniha, obrázky aj ovládanie zostávajú v DOM.
 const sentences=$('.sentences');
 const lines=STORIES[currentDay].pages[page].split('|');
 sentences.querySelectorAll('p').forEach((paragraph,index)=>{paragraph.textContent=lines[index];});
 sentences.setAttribute('aria-label',`Strana ${page+1}`);
 $('#page-counter').textContent=`STRANA ${page+1} / 6`;
 $('#prev-page').disabled=page===0;
 document.querySelectorAll('.page-dot').forEach((dot,index)=>dot.classList.toggle('active',index===page));
 $('#next-page').textContent=page<5?'Ďalšia strana':'Otázky k príbehu';
 $('#story-question').hidden=page!==5;
 sentences.focus({preventScroll:true});
}
function renderSimpleTask(){const t=TASKS[currentDay];setContent(header(t.title,'MALÁ ÚLOHA')+`<article class="activity"><div class="activity-art">${sceneSVG(t.animal,t.setting)}</div><div class="activity-body"><div class="eyebrow">DNES TVORÍME MIMO OBRAZOVKY</div><h2>Trochu času, veľa radosti.</h2><p>${t.intro}</p><p><b>Priprav si:</b> ${t.materials}</p><ol>${t.steps.map(x=>`<li>${x}</li>`).join('')}</ol><button id="task-done" class="primary">${state.done.includes(currentDay)?'Úloha je splnená ✓':'Mám hotovo'}</button><div id="task-reward" role="status">${state.done.includes(currentDay)?`<span class="badge">${t.reward}</span>`:''}</div></div></article>`);$('#task-done').onclick=()=>{complete(currentDay);$('#task-done').textContent='Úloha je splnená ✓';$('#task-reward').innerHTML=`<span class="badge">${t.reward}</span>`;tone(5);};}
function gameShell(instructions,body){setContent(header(entryFor(currentDay).title,TASKS[currentDay]?'MALÁ ÚLOHA':'PREKVAPENIE')+`<section class="game-area"><p class="game-instruction">${instructions}</p>${body}<div id="feedback" class="game-feedback" role="status" aria-live="polite"></div></section>`);}
function feedback(s){$('#feedback').textContent=s;}
function win(s){complete(currentDay);feedback(s);tone(5);}
function renderGame(game){view='game';$('#repeat').hidden=false;$('#repeat').onclick=()=>{cleanup();renderGame(game);};({tracks:tracksGame,music:musicGame,lanterns:lanternGame,tree:treeGame,hunt:huntGame,bells:bellGame})[game]();}
function lanternGame(){
 let sequence=[],position=0,ready=false,level=0;
 gameShell('Zapamätaj si poradie rozsvietených lampášov a potom ich stlač v rovnakom poradí. Čakajú ťa tri kolá. Ponáhľať sa nemusíš.',`<div class="lanterns">${[0,1,2,3].map(i=>`<button class="lantern" data-lantern="${i}" aria-label="Lampáš ${i+1}" disabled>${i+1}</button>`).join('')}</div><button id="sequence-start" class="primary">Rozsvietiť cestičku</button>`);
 function flash(i){const b=$(`[data-lantern="${i}"]`);b.classList.add('lit');tone(i+1);later(()=>b.classList.remove('lit'),450);}
 function play(retry=false){ready=false;position=0;if(!retry)sequence.push(Math.floor(Math.random()*4));document.querySelectorAll('[data-lantern]').forEach(b=>b.disabled=true);$('#sequence-start').disabled=true;feedback(`Kolo ${level+1} z 3. Sleduj svetielka.`);sequence.forEach((n,i)=>later(()=>flash(n),500+i*750));later(()=>{ready=true;document.querySelectorAll('[data-lantern]').forEach(b=>b.disabled=false);feedback('Teraz zopakuj poradie.');},sequence.length*750+500);}
 $('#sequence-start').onclick=()=>play();
 document.querySelectorAll('[data-lantern]').forEach(b=>b.onclick=()=>{if(!ready)return;const n=Number(b.dataset.lantern);flash(n);if(n!==sequence[position]){ready=false;feedback('Nevadí, pozrieme si to isté poradie ešte raz.');later(()=>play(true),1100);return;}position++;if(position===sequence.length){ready=false;level++;document.querySelectorAll('[data-lantern]').forEach(x=>x.disabled=true);if(level===3){win('Cestička je rozsvietená. Chalúpka už čaká!');$('#sequence-start').textContent='Všetky tri kolá hotové ✓';}else{feedback('Výborne! Pridáme jedno svetielko.');later(()=>play(),1000);}}});
}
function bellGame(){
 let stage=0;const answers=[2,0,1];
 gameShell('Aj tichý zvonček má v kapele miesto. Vyber zvonček podľa zadania. Jeho hlas spoznáš aj podľa veľkosti a popisu.',`<button id="bonus-story" class="outline">Prečítať príbeh o zvončeku</button><h2 id="bell-prompt">Nájdi najmenší, najtichší zvonček.</h2><div class="choices">${[{label:'Veľký zvon',size:90,note:0},{label:'Stredný zvon',size:65,note:3},{label:'Malý zvonček',size:43,note:6}].map((b,i)=>`<button class="choice" data-bell="${i}" data-tone="${b.note}"><svg width="100" height="120" viewBox="0 0 100 120" aria-hidden="true"><g transform="translate(${50-b.size/2} ${100-b.size}) scale(${b.size/100})"><path d="M15 78Q26 64 26 35Q26 10 50 10T74 35Q74 64 85 78Z" fill="#c49b48"/><circle cx="50" cy="84" r="9" fill="#896b36"/><path d="M13 79h74" stroke="#ebca75" stroke-width="6"/><circle cx="50" cy="9" r="7" fill="none" stroke="#896b36" stroke-width="4"/></g></svg><div>${b.label}</div></button>`).join('')}</div>`);
 $('#bonus-story').onclick=()=>{cleanup();page=Math.max(0,Math.min(5,Number(state.pages[12])||0));$('#repeat').hidden=true;renderStory();};
 document.querySelectorAll('[data-bell]').forEach(b=>b.onclick=()=>{tone(Number(b.dataset.tone));if(stage>=3)return;if(Number(b.dataset.bell)!==answers[stage]){feedback('Pozri sa na veľkosť zvončeka a skús to ešte raz.');return;}stage++;if(stage===3){win('Každý zvon má svoj hlas. Keď sa počúvame, vznikne spoločná melódia.');$('#bell-prompt').textContent='Celá kapela je pripravená!';}else{$('#bell-prompt').textContent=stage===1?'Teraz nájdi najväčší zvon.':'Na záver vyber zvon medzi veľkým a malým.';feedback('Správne!');}});
}
function huntGame(){
 const objects=[['🧤','Rukavica',16,70],['✉','List',62,72],['🔔','Zvonček',86,32],['🌰','Orech',36,87],['⭐','Hviezda',59,20],['🧣','Šál',35,53]];const found=new Set();
 gameShell('V zasneženej dedinke sa schovalo šesť predmetov. Nájdi ich na obrázku a klikni na ne. Hráme bez stopiek.',`<div class="hunt-stage">${sceneSVG(10,'forest')}${objects.map(([emoji,name,x,y],i)=>`<button class="hidden-object" data-object="${i}" aria-label="${name}" style="left:${x}%;top:${y}%">${emoji}</button>`).join('')}</div><div class="hunt-list">${objects.map(([emoji,name],i)=>`<span id="hunt-label-${i}">${emoji} ${name}</span>`).join('')}</div>`);
 document.querySelectorAll('[data-object]').forEach(b=>b.onclick=()=>{const i=Number(b.dataset.object);if(found.has(i))return;found.add(i);b.classList.add('found');b.setAttribute('aria-label',objects[i][1]+', nájdené');$('#hunt-label-'+i).classList.add('found');tone(i);if(found.size===6)win('Našiel si všetkých šesť predmetov. Dedinka ďakuje!');else feedback(`Nájdené ${found.size} zo 6 predmetov.`);});
}
function renderFinalGift(){cleanup();view='gift';$('#repeat').hidden=true;setContent(header('Najkrajšie darčeky sme zažili spolu','ŠTEDRÝ VEČER')+`<section class="game-area"><div class="eyebrow">POSLEDNÁ ZÁSIELKA JE PRE TEBA</div><h2>Veselé Vianoce zo Zázračného lesa!</h2><p class="game-instruction">V Eliškinej taške ostalo 24 známok. Dvanásť zvieratiek, dvanásť dvojíc a ďalšia spoločná chvíľa.</p>${state.treeLit&&validTree(state.treePuzzle||[])?treeMarkup(false):heroSVG()}<p><button id="gift-memory" class="primary">Rozbaliť darček · zahrať si pexeso</button></p></section>`);$('#gift-memory').onclick=()=>renderMemory();}
function shuffle(a){for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
function renderMemory(pairs=12){
 cleanup();view='memory';$('#calendar-view').hidden=true;$('#scene-view').hidden=false;$('#scene-date').textContent='VIANOČNÝ DARČEK · PEXESO';$('#repeat').hidden=true;
 let cards=shuffle(Array.from({length:pairs},(_,i)=>[i,i]).flat()),flipped=[],matched=new Set(),busy=false,moves=0;
 setContent(`<div class="scene-heading"><div class="eyebrow">DARČEK Z LESNEJ POŠTY</div><h1>Zvieratkové pexeso</h1></div><section class="game-area"><p class="game-instruction">Otoč dve známky a hľadaj rovnaké zvieratká. Čísla ani pečiatky ti nenapovedia — pomôže ti dobrá pamäť.</p><div class="memory-top"><label for="pair-count">Počet dvojíc </label><select id="pair-count"><option value="6" ${pairs===6?'selected':''}>6 dvojíc</option><option value="12" ${pairs===12?'selected':''}>12 dvojíc</option></select><span id="memory-score" aria-live="polite">Dvojice 0 / ${pairs} · Pokusy 0</span><button id="new-memory" class="outline">Nová hra</button></div><div class="memory-grid">${cards.map((_,i)=>`<button class="memory-card" data-card="${i}" aria-label="Zakrytá známka ${i+1}" aria-pressed="false"><span aria-hidden="true">✉</span></button>`).join('')}</div><div id="memory-result" role="status"></div></section>`);
 function update(){ $('#memory-score').textContent=`Dvojice ${matched.size/2} / ${pairs} · Pokusy ${moves}`; }
 $('#pair-count').onchange=e=>renderMemory(Number(e.target.value));$('#new-memory').onclick=()=>renderMemory(pairs);
 document.querySelectorAll('[data-card]').forEach(b=>b.onclick=()=>{const i=Number(b.dataset.card);if(busy||matched.has(i)||flipped.includes(i))return;b.innerHTML=animalSVG(cards[i]);b.classList.add('faceup');b.setAttribute('aria-label',ANIMALS[cards[i]].name);b.setAttribute('aria-pressed','true');tone(cards[i]%6,.18);flipped.push(i);if(flipped.length<2)return;moves++;update();const [a,c]=flipped;if(cards[a]===cards[c]){matched.add(a);matched.add(c);flipped=[];[a,c].forEach(n=>{const card=$(`[data-card="${n}"]`);card.classList.add('matched');card.setAttribute('aria-label',ANIMALS[cards[n]].name+', nájdená dvojica');card.disabled=true;});update();if(matched.size===cards.length){$('#memory-result').innerHTML=`<div class="celebration"><h2>Všetci kamaráti našli svoju dvojicu!</h2><p>${pairs} dvojíc na ${moves} pokusov. Ďakujeme za spoločnú hru.</p><button id="again-memory" class="primary">Zahrať ešte raz</button></div>`;$('#again-memory').onclick=()=>renderMemory(pairs);tone(5);}}else{busy=true;later(()=>{[a,c].forEach(n=>{const card=$(`[data-card="${n}"]`);card.innerHTML='<span aria-hidden="true">✉</span>';card.classList.remove('faceup');card.setAttribute('aria-label',`Zakrytá známka ${n+1}`);card.setAttribute('aria-pressed','false');});flipped=[];busy=false;},1050);}});
 window.scrollTo(0,0);
}
$('#hero-art').innerHTML=heroSVG();
$('#back').onclick=showCalendar;
$('.brand').onclick=e=>{e.preventDefault();showCalendar();window.scrollTo(0,0);};
$('#sound').onclick=()=>{state.sound=!state.sound;renderSound();save();if(state.sound)tone(4);else if(audioCtx)audioCtx.suspend();};
$('#settings').onclick=()=>{document.querySelector(`input[name="mode"][value="${state.mode}"]`).checked=true;$('#settings-dialog').showModal();};
$('#settings-dialog').addEventListener('close',()=>{if($('#settings-dialog').returnValue==='save'){state.mode=document.querySelector('input[name="mode"]:checked').value;save();renderCalendar();if(view!=='calendar'&&!available(currentDay))showCalendar();}});
$('#reset').onclick=()=>{if(!window.confirm('Naozaj vymazať otvorené okienka, rozčítané príbehy a ozdoby?'))return;const mode=state.mode,sound=state.sound;state={...defaultState(),mode,sound};save();$('#settings-dialog').close('reset');showCalendar();toast('Postup je vymazaný. Môžeme začať znova.');};
$('#memory-entry').onclick=()=>{returnScroll=window.scrollY;currentDay=24;renderMemory();};
document.addEventListener('keydown',e=>{if($('#settings-dialog').open)return;if(e.key==='Escape'&&view!=='calendar'){showCalendar();return;}if(view==='story'&&!['INPUT','SELECT','TEXTAREA'].includes(e.target.tagName)){if(e.key==='ArrowRight'&&page<5){e.preventDefault();changePage(1);}if(e.key==='ArrowLeft'&&page>0){e.preventDefault();changePage(-1);}}});
renderCalendar();renderSound();if(!storageAvailable)toast('Postup sa v tomto prehliadači nemusí zachovať. Kalendár môžeš používať aj bez ukladania.');

