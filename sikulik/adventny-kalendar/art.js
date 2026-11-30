'use strict';
// Originálne akvarelové ilustrácie; každá dvojica používa úplne rovnaký obrázok.
const ART = {
 fox:'assets/fox.webp', rabbit:'assets/rabbit.webp', owl:'assets/owl.webp',
 mouse:'assets/mouse.webp', squirrel:'assets/squirrel.webp', deer:'assets/deer.webp',
 bear:'assets/bear.webp', lynx:'assets/lynx.webp', bird:'assets/bird.webp',
 badger:'assets/badger.webp', hedgehog:'assets/hedgehog.webp', wolf:'assets/wolf.webp',
 forest:'assets/scene-forest.webp', library:'assets/scene-library.webp',
 kitchen:'assets/scene-kitchen.webp', window:'assets/scene-window.webp',
 table:'assets/scene-table.webp', tree:'assets/tree.webp'
};
const ANIMALS = [
 {name:'Líška Eliška',kind:'fox',bg:'#e3ece4'},
 {name:'Zajac',kind:'rabbit',bg:'#f4e2df'},
 {name:'Sova',kind:'owl',bg:'#e5eadb'},
 {name:'Myška Barborka',kind:'mouse',bg:'#e1eaf0'},
 {name:'Veverička',kind:'squirrel',bg:'#f1e8d0'},
 {name:'Jeleň',kind:'deer',bg:'#e2ecdf'},
 {name:'Medvedík',kind:'bear',bg:'#f2e1d7'},
 {name:'Rys',kind:'lynx',bg:'#e3e7f0'},
 {name:'Sýkorka',kind:'bird',bg:'#f3ead2'},
 {name:'Jazvec',kind:'badger',bg:'#e0ece7'},
 {name:'Ježko',kind:'hedgehog',bg:'#eee1e8'},
 {name:'Vlk',kind:'wolf',bg:'#e5e9df'}
];
function animalSVG(index){const a=ANIMALS[index%12];return `<img class="animal-portrait" src="${ART[a.kind]}" alt="${a.name} — akvarelové zimné zvieratko" width="800" height="800" decoding="async" draggable="false">`;}
function sceneSVG(index=0,setting='forest',page=0){
 const background=ART[setting]||ART.forest;
 return `<div class="painted-scene scene-${setting}" aria-label="Maľovaná scéna zo Zázračného lesa"><img class="scene-landscape" src="${background}" alt="" decoding="async" draggable="false"><img class="scene-character" src="${ART[ANIMALS[index%12].kind]}" alt="${ANIMALS[index%12].name}" decoding="async" draggable="false"><span class="watercolor-mist" aria-hidden="true"></span></div>`;
}
function heroSVG(){return `<div class="painted-hero"><img class="hero-landscape" src="${ART.forest}" alt="Zasnežená lesná pošta s rozsvietenými oknami" decoding="async"><img class="hero-fox" src="${ART.fox}" alt="Poštárka Eliška s vianočným listom" decoding="async"></div>`;}
