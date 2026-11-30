'use strict';
const quizItem=(text,answer,others,explanation)=>({text,options:[answer,...others],correct:0,explanation});
const STORY_QUIZZES={
  "1": [
    {
      "text": "Prečo Eliška pozvala zajaca na čaj?",
      "options": [
        "Pochopila, že mu chýba niekto blízky.",
        "Chcela zajacovi poďakovať za doručený list.",
        "Chcela ho zamestnať, kým nájde stratenú zásielku.",
        "Pozvala ho, pretože pri pošte čakal na čaj."
      ],
      "correct": 0,
      "explanation": "Zajac povedal, že je nový a nikto mu nepíše. Pozvanie mu prinieslo spoločnosť."
    },
    {
      "text": "Čo znamená, že taška po vložení obrázka už nepôsobila prázdno?",
      "options": [
        "Obrázok pripomínal vzniknuté priateľstvo.",
        "Eliška konečne získala prvú vec do zbierky pekných kresieb.",
        "Obrázok jej ukázal, koľko zásielok ešte musí rozniesť.",
        "Zajac jej kresbou pripomenul nedoručený list."
      ],
      "correct": 0,
      "explanation": "Eliška si zapísala nielen pozvanie, ale aj nové priateľstvo. Naplnila tým význam odkazu."
    },
    {
      "text": "Ktoré konanie najlepšie pokračuje v odkaze z tašky?",
      "options": [
        "Venovať čas niekomu, kto sa cíti sám.",
        "Nazbierať veľa vlastnoručne podpísaných pohľadníc.",
        "Odložiť si každý darček, ktorý cez advent dostaneme.",
        "Nakresliť zoznam vecí, ktoré si želáme dostať."
      ],
      "correct": 0,
      "explanation": "Odkaz žiadal niečo, čo sa nedá kúpiť. Spoločný čas splnil túto podmienku."
    }
  ],
  "4": [
    {
      "text": "Prečo boli obrázky púčikov užitočnejšie než ustavičné čakanie pri váze?",
      "options": [
        "Umožnili porovnať malé zmeny počas viacerých dní.",
        "Ukázali, ako má vyzerať vetvička v deň Vianoc.",
        "Pomohli vybrať najkrajší púčik na vianočnú ozdobu.",
        "Umožnili určiť presný deň, keď sa kvety otvoria."
      ],
      "correct": 0,
      "explanation": "Pri porovnaní kresieb si všimli drobné zmeny, ktoré im predtým unikali."
    },
    {
      "text": "Čím veverička na konci ukázala väčšiu trpezlivosť?",
      "options": [
        "Pri púčiku pokojne sedela a netriasla vetvičkou.",
        "Pravidelne kontrolovala, či už môže vetvičkou zatriasť.",
        "Rozhodla sa, že sa na púčiky pozrie až na Vianoce.",
        "Presviedčala Barborku, aby vetvičku preniesla na iné miesto."
      ],
      "correct": 0,
      "explanation": "Keď sa ukázal svetlý konček, nebudila vetvičku spevom ani s ňou netriasla."
    },
    {
      "text": "Čo znamená Barborkina veta, že im deň kvitnutia prezradí vetvička sama?",
      "options": [
        "Kvitnutie spoznajú pozorovaním, keď príde jeho čas.",
        "Vetvička rozkvitne práve vtedy, keď si to všetci zaželajú.",
        "Z kresby púčikov sa dá vypočítať presný dátum.",
        "Každá čerešňová vetvička rozkvitne na Štedrý deň."
      ],
      "correct": 0,
      "explanation": "Barborka nesľúbila presný dátum. Rast potrebuje čas a vhodné podmienky."
    }
  ],
  "6": [
    {
      "text": "Prečo Mikuláš podľa legendy priniesol dary potajomky?",
      "options": [
        "Chcel pomôcť bez zahanbenia rodiny a bez odmeny.",
        "Chcel, aby rodina neskôr sama vypátrala darcu.",
        "Chcel otestovať, či otec peniaze spravodlivo rozdelí.",
        "Chcel, aby ho rodina pozvala na nasledujúci večer."
      ],
      "correct": 0,
      "explanation": "V príbehu sa výslovne píše, že rodinu nechcel zahanbiť ani dostať odmenu."
    },
    {
      "text": "Prečo sova označila rozprávanie za legendu?",
      "options": [
        "Je to staré rozprávanie, ktorého všetky podrobnosti nevieme overiť.",
        "Je to životopis, v ktorom sú overené aj všetky rozhovory.",
        "Je to rozprávanie, ktoré opisuje iba zvyky dnešných rodín.",
        "Je to príbeh, ktorého hlavnou postavou musí byť vymyslená osoba."
      ],
      "correct": 0,
      "explanation": "Legenda uchováva rozprávanie o Mikulášovej štedrosti. Nie je overeným záznamom všetkých detailov."
    },
    {
      "text": "Ako zajac preniesol myšlienku legendy do svojho života?",
      "options": [
        "Pomohol chorému jazvecovi bez čakania na pochvalu.",
        "Rozprával jazvecovi legendu, aby ho rozveselil.",
        "Pozval jazveca k sove, aby si vypočul príbeh.",
        "Nakreslil pre jazveca tri mešce ako náhradu za návštevu."
      ],
      "correct": 0,
      "explanation": "S Eliškou zaniesli ovocie chorému jazvecovi. Dôležitá bola pomoc, nie rovnaký druh daru."
    }
  ],
  "8": [
    {
      "text": "Prečo sa krivý medovník stal najobľúbenejším?",
      "options": [
        "Podnietil spoločné tvorenie a rozosmial smutného rysa.",
        "Ukázal, že ozdoba z polevy môže zakryť každú chybu.",
        "Medvedík ho opravil presne podľa pôvodnej predstavy.",
        "Rys ocenil najmä to, že bol väčší než ostatné."
      ],
      "correct": 0,
      "explanation": "Rys v ňom uvidel utekajúcu hviezdu. Spolu ju ozdobili a vymysleli jej príbeh."
    },
    {
      "text": "Čo spájalo medvedíka a rysa na začiatku príbehu?",
      "options": [
        "Obaja zažili, že ich výtvor nevyšiel podľa predstáv.",
        "Obaja si mysleli, že ich prácu pokazil kamarát.",
        "Obaja sa pripravovali na súťaž o najkrajší výtvor.",
        "Obaja čakali, kým im Eliška vysvetlí presný postup."
      ],
      "correct": 0,
      "explanation": "Medvedík mal krivý medovník a rysovi vietor zhodil snehovú vežu."
    },
    {
      "text": "Čo naznačuje, že medvedíkovi na konci neprekážali škvrny na zástere?",
      "options": [
        "Spoločná radosť bola preňho dôležitejšia než bezchybný vzhľad.",
        "Bol spokojný, že sa mu napokon podarili rovnaké medovníky.",
        "Rozhodol sa nechať všetko ďalšie pečenie na rysa.",
        "Považoval škvrny za dôkaz, že vykonal najviac práce."
      ],
      "correct": 0,
      "explanation": "Na začiatku mal všetko čisté a dokonalé. Na konci si užíval to, čo spolu zažili."
    }
  ],
  "10": [
    {
      "text": "Prečo si sova vážila poškodenú slamenú hviezdu?",
      "options": [
        "Pripomínala jej chvíle a pomoc starej mamy.",
        "Pripomínala jej, že staré ozdoby sa vždy opravujú ľahšie.",
        "Bola poslednou ozdobou, ktorá sa zmestila na stromček.",
        "Chcela zachovať všetky ozdoby v pôvodnom stave bez opravy."
      ],
      "correct": 0,
      "explanation": "Na hviezde boli uzlíky od sovy aj jej starej mamy. Hodnotu jej dávala spoločná spomienka."
    },
    {
      "text": "Čo najviac zmenilo rysov názor na hviezdu?",
      "options": [
        "Spoznal príbeh jej vzniku a význam uzlíkov.",
        "Sova mu ukázala, ako úplne skryť poškodený cíp.",
        "Zistil, že novú hviezdu by nestihli do Vianoc dokončiť.",
        "Spoznal, že hviezdu vyrobila stará mama celkom sama."
      ],
      "correct": 0,
      "explanation": "Rys začal ozdobu vnímať inak, keď pochopil, čo sove pripomína."
    },
    {
      "text": "Prečo napísali na novú hviezdu mená a dátum?",
      "options": [
        "Aby si neskôr pripomenuli, kto a kedy ju spolu vytvoril.",
        "Aby bolo vidieť, komu patrí najkrajší cíp hviezdy.",
        "Aby si nezamenili dátum výroby s termínom opravy.",
        "Aby neskôr zistili, ktorý z nich sa pri práci pomýlil."
      ],
      "correct": 0,
      "explanation": "Nová ozdoba sa tiež mohla stať nositeľkou spoločnej spomienky."
    }
  ],
  "12": [
    {
      "text": "Čo naozaj pomohlo, aby bolo malý zvonček počuť?",
      "options": [
        "Ostatní mu v skladbe nechali chvíľu ticha.",
        "Zvonček sa presunul na vyšší konár nad kapelu.",
        "Sýkorka začala spievať spolu so zvončekom rovnaký tón.",
        "Kapela hrala pomalšie, ale stále všetci naraz."
      ],
      "correct": 0,
      "explanation": "Zazvonil po poslednom verši, keď ostatní prestali hrať."
    },
    {
      "text": "Prečo sa zvonček schoval za ihličie?",
      "options": [
        "Usúdil, že jeho tichý hlas nie je pre kapelu užitočný.",
        "Myslel si, že jeho hlas ruší sýkorkin spev.",
        "Chcel, aby si kapela jeho neprítomnosť všimla ako prekvapenie.",
        "Čakal, kým mu sova pridelí hlasnejší nástroj."
      ],
      "correct": 0,
      "explanation": "Keď ho v hluku nebolo počuť, myslel si, že je na veľkú pieseň príliš malý."
    },
    {
      "text": "Ktoré pravidlo rozhovoru zodpovedá riešeniu v príbehu?",
      "options": [
        "Striedame sa a necháme druhého dohovoriť.",
        "Každý hovorí tak hlasno ako najhlasnejší z nás.",
        "Tichší kamarát rozpráva iba vtedy, keď ho niekto vyvolá.",
        "Rozprávame sa iba s tými, ktorí majú rovnaký názor."
      ],
      "correct": 0,
      "explanation": "Kapela ukázala, že počúvanie vytvára priestor aj pre jemný hlas."
    }
  ],
  "13": [
    {
      "text": "Čo zajacovi pomohlo pochopiť biele postavy?",
      "options": [
        "Pozoroval ich so sovou a vypočul si vysvetlenie zvyku.",
        "Zistil, že biele postavy sú strážcovia lesnej pošty.",
        "Sova mu sľúbila, že postavy už do dedinky neprídu.",
        "Veverička mu ukázala, že pierko vie nájsť stratené predmety."
      ],
      "correct": 0,
      "explanation": "Uvidel veveričkin chvost a sova mu vysvetlila lucijský zvyk."
    },
    {
      "text": "Ktorá časť bola novou hrou zvieratiek, nie starým lucijským zvykom?",
      "options": [
        "Kreslenie hádok na papieriky a hľadanie lepšieho správania.",
        "Obchádzanie domov v bielom odeve.",
        "Symbolické prechádzanie pierkom popri kútoch.",
        "Spájanie vymetania s odháňaním zlých síl."
      ],
      "correct": 0,
      "explanation": "Sova na konci výslovne oddelila papierikovú hru od starého zvyku."
    },
    {
      "text": "Čo najlepšie ukazuje zmenu zajacovho správania?",
      "options": [
        "Namiesto úteku pomohol veveričke podržať dvere.",
        "Sledoval postavy iba spoza zatvoreného okna.",
        "Svoje obavy si nechal pre seba, aby ich nikto nezbadal.",
        "Začal nosiť pierko, aby ho chránilo pred každou neznámou vecou."
      ],
      "correct": 0,
      "explanation": "Na začiatku zo strachu utiekol. Na konci postavu spoznal a pomohol jej."
    }
  ],
  "16": [
    {
      "text": "Prečo koledníci jazvečí dom najprv obišli?",
      "options": [
        "Domnievali sa, že jazvec chce pokoj, ale neopýtali sa ho.",
        "Videli zatiahnutý záves a považovali ho za dohodnutý zákaz návštevy.",
        "Jazvec ich predtým poprosil, aby prišli až po večeri.",
        "Domnievali sa, že jazvec spieva na námestí s inou skupinou."
      ],
      "correct": 0,
      "explanation": "Ich domnienky nahradili skutočný rozhovor. Eliška sa ako prvá išla opýtať."
    },
    {
      "text": "Čo Eliške naznačilo, že jazvec možno očakáva spoločnosť?",
      "options": [
        "Prázdna stolička a dva pripravené hrnčeky.",
        "Tichý domček na konci uličky.",
        "Zatvorený plot a jazvecove papuče.",
        "Tanier sušených jabĺčok pred dverami."
      ],
      "correct": 0,
      "explanation": "Stoličku a dva hrnčeky videla cez okno ešte predtým, než zaklopala."
    },
    {
      "text": "Čo koledníci urobili pri plánovaní ďalšej návštevy lepšie?",
      "options": [
        "Opýtali sa, akú pomoc jazvec potrebuje.",
        "Rozhodli, že ho prinesú na námestie bez ďalšieho dohadovania.",
        "Počkali, že tentoraz si o návštevu povie sám.",
        "Sľúbili, že ďalšiu koledu zaspievajú hlasnejšie od plota."
      ],
      "correct": 0,
      "explanation": "Dohodli sa, že ho vyzdvihnú, a zisťovali jeho skutočné potreby."
    }
  ],
  "18": [
    {
      "text": "Čo v skutočnosti umožnilo sestre pricestovať?",
      "options": [
        "Pozvanie a spoločný plán bezpečnej cesty na saniach.",
        "Sestrino rozhodnutie vydať sa cez závej sama.",
        "Jeleňov sľub, že sneh do Vianoc určite zmizne.",
        "Nové stretnutie lodičiek uprostred misy."
      ],
      "correct": 0,
      "explanation": "List, jeleňova cesta a medvedíkove prikrývky boli konkrétne kroky, ktoré pomohli."
    },
    {
      "text": "Prečo sa veverička zľakla, keď loďka odplávala bokom?",
      "options": [
        "Spojila si jej pohyb so strachom, že zostane sama.",
        "Bála sa, že sa loďka potopí a pokazí spoločnú hru.",
        "Myslela si, že sova týmto pohybom potvrdila predpoveď.",
        "Zľakla sa, že pozvanie sestre poslali na zlú adresu."
      ],
      "correct": 0,
      "explanation": "Sova predpoveď odmietla. Veveričku vystrašila vlastná obava o spoločné Vianoce."
    },
    {
      "text": "Čo sa veverička naučila o svojom želaní?",
      "options": [
        "Keď ho vysloví, ostatní jej môžu pomôcť hľadať riešenie.",
        "Najprv musí presvedčiť ostatných, aby si želali to isté.",
        "Pomoc dostane až vtedy, keď si s plánom poradí sama.",
        "O želaní je lepšie hovoriť až po jeho splnení."
      ],
      "correct": 0,
      "explanation": "Eliška ju najprv vypočula. Až potom mohli všetci pripraviť pomoc."
    }
  ],
  "20": [
    {
      "text": "Aký problém vyriešilo jednoduchšie prestretie stola?",
      "options": [
        "Zvieratká mali viac miesta a lepšie na seba videli.",
        "Všetci získali rovnako veľké miesto na vlastnú ozdobu.",
        "Každá ozdoba zostala uprostred, iba taniere presunuli bokom.",
        "Hostia si presadli tak, aby sa mohli pozerať na svietnik."
      ],
      "correct": 0,
      "explanation": "Veľký svietnik odložili a v strede zostala nízka misa."
    },
    {
      "text": "Ako jeleň vysvetlil jablkovú hviezdičku?",
      "options": [
        "Ako súčasť zvyku a želania zdravia, nie predpoveď.",
        "Ako znamenie, že pekný jadrovník zaručí zdravý rok.",
        "Ako odmenu za to, že rodina dodržala všetky zvyky.",
        "Ako spôsob, ako zistiť, komu sa splní vianočné želanie."
      ],
      "correct": 0,
      "explanation": "Tvar jadrovníka podľa jeho vysvetlenia neurčuje budúcnosť rodiny."
    },
    {
      "text": "Čo sa zmenilo v rozhovore pri stole?",
      "options": [
        "Od vlastných ozdôb prešli k želaniam pre ostatných.",
        "Dohodli sa, že každý si vyberie iba svoju najdôležitejšiu ozdobu.",
        "Začali porovnávať, ktorá rodina dodržiava viac zvykov.",
        "Rozhodli, že svoje želania povedia až po Vianociach."
      ],
      "correct": 0,
      "explanation": "Na začiatku každý presadzoval svoju ozdobu. Neskôr mysleli na zdravie a potreby druhých."
    }
  ],
  "22": [
    {
      "text": "Prečo vlk po medvedíkovej poznámke začal baliť batoh?",
      "options": [
        "Pochopil nedostatok stoličiek ako znamenie, že preňho niet miesta.",
        "Myslel si, že mu Eliška už našla izbu v hostinci.",
        "Chcel odísť skôr, než začne ďalšia oprava mosta.",
        "Pochopil plán stola ako prosbu, aby priniesol vlastnú stoličku."
      ],
      "correct": 0,
      "explanation": "Keď počul, že sú stoličky rozdelené, sklopil uši a začal si zapínať batoh."
    },
    {
      "text": "Ktoré riešenie umožnilo pridať miesto bez vylúčenia iného hosťa?",
      "options": [
        "Priniesli lavičku, ďalší tanier a upravili plán stola.",
        "Presunuli vlkovu večeru na neskorší čas po ostatných.",
        "Vymenili vlkovo miesto s miestom jazveca.",
        "Počkali, či niektorý pozvaný hosť svoju účasť zruší."
      ],
      "correct": 0,
      "explanation": "Každý prispel niečím malým a nikomu nemuseli miesto vziať."
    },
    {
      "text": "Čo sa zajac o vlkovi dozvedel vďaka spoločnej práci?",
      "options": [
        "Mal zručnosti aj nedostatky a dalo sa s ním spolupracovať.",
        "Keď sa niekto ospravedlní, už nikdy neurobí chybu.",
        "Silný pomocník si pri každej práci poradí bez ostatných.",
        "Dobrý opravár musí vedieť rovnako dobre aj piecť."
      ],
      "correct": 0,
      "explanation": "Vlk vedel opraviť most, ale piecť sa ešte učil. Zajac ho spoznal bližšie."
    }
  ],
  "23": [
    {
      "text": "Ktorá stopa najviac pomohla Eliške nájsť hviezdu?",
      "options": [
        "Piliny a správa o Barborkinom požičanom štetci a lepidle.",
        "Rozviazaná stuha ukázala presný smer k myškinmu domu.",
        "Drobné stopy zostali v snehu jasné až k jej dverám.",
        "Cinknutie zvončeka prezradilo, kto hviezdu odniesol."
      ],
      "correct": 0,
      "explanation": "Medvedík spojil zlaté piliny s Barborkinou návštevou, preto šli k nej."
    },
    {
      "text": "Prečo vzniklo nedorozumenie, hoci chcela Barborka pomôcť?",
      "options": [
        "Hviezdu odniesla bez odkazu a ostatní nevedeli, kde je.",
        "O oprave povedala iba veveričke, ktorá správu zabudla odovzdať.",
        "Nechala pri strome odkaz, ktorý prikryl čerstvý sneh.",
        "Hviezdu vrátila na iný stromček, než si ostatní dohodli."
      ],
      "correct": 0,
      "explanation": "Dobrý úmysel nestačil: chýbala informácia, ktorú by ostatní našli pri stromčeku."
    },
    {
      "text": "Prečo nikomu neprekážal svetlejší opravený cíp?",
      "options": [
        "Pripomínal spoločnú záchranu ozdoby a jej príbeh.",
        "Dohodli sa, že rozdiel vo farbe neskôr zakryjú stuhou.",
        "Považovali svetlejší cíp za novú vianočnú tradíciu.",
        "Hviezdu zavesili tak, aby bol opravený cíp vzadu."
      ],
      "correct": 0,
      "explanation": "Poznali príbeh opravy a hviezdu spoločne vrátili na miesto."
    }
  ],
  "24": [
    {
      "text": "Čo mali predmety v Eliškinej taške spoločné?",
      "options": [
        "Pripomínali vzťahy a spoločné chvíle počas adventu.",
        "Boli to odmeny za všetky včas doručené zásielky.",
        "Pripomínali najmä to, čo sa Eliška naučila vyrábať sama.",
        "Tvorili zoznam vecí potrebných na prípravu večere."
      ],
      "correct": 0,
      "explanation": "Obrázky, loďka, koleda aj nákres stola odkazovali na pomoc, čas a priateľstvo."
    },
    {
      "text": "Prečo bol posledným darčekom práve spoločný stolový zážitok?",
      "options": [
        "Pexeso pokračovalo v myšlienke darovaného času spolu.",
        "Pexeso malo ukázať, kto si najlepšie pamätá dátumy adventu.",
        "Známky boli odmenou len pre najusilovnejšieho pomocníka.",
        "Hra mala nahradiť rozprávanie o predmetoch v taške."
      ],
      "correct": 0,
      "explanation": "Odkaz na poslednom lístku vravel, že darček je najlepší pri spoločnej hre."
    },
    {
      "text": "Prečo na konci neznamenala prázdna taška to isté ako na začiatku?",
      "options": [
        "Spomienky už boli zdieľané a spoločné zážitky zostali.",
        "Eliška sa rozhodla, že ďalší rok už nebude nič zbierať.",
        "Tašku vyprázdnila, aby ju mohla vrátiť do obchodu.",
        "Spomienky stratili význam, keď sa večera skončila."
      ],
      "correct": 0,
      "explanation": "Na začiatku úloha ešte len čakala. Na konci boli poklady vyložené a všetci poznali ich význam."
    }
  ]
};
const NICHOLAS_QUIZ=[
quizItem('Ktorý deň si pripomíname svätého Mikuláša?', '6. decembra',['4. decembra','13. decembra','24. decembra'],'Barbora má sviatok 4. decembra, Mikuláš 6., Lucia 13. a Štedrý deň je 24. decembra.'),
quizItem('Kým bol Mikuláš spájaný s mestom Myra?', 'Kresťanským biskupom',['Kráľom, ktorý vládol v Betleheme','Poštárom, ktorý založil vianočné schránky','Pastierom, ktorý vyrábal orechové loďky'],'Mikuláš pôsobil ako biskup v Myre na území dnešného Turecka.'),
quizItem('Čo pripomína zvyk tajnej mikulášskej nádielky?', 'Štedrosť a pomoc bez potreby pochvaly',['Súťaž o najväčšiu a najdrahšiu čižmu','Pravidlo, že každá pomoc musí dostať odmenu','Zvyk dávať darčeky iba tomu, kto ich vie vrátiť'],'V legende Mikuláš pomáha rodine potajomky. Dôležitá je pomoc, nie sláva darcu.')
];
const EXTRA_ART={boot:'assets/boot.webp',bell:'assets/bell-music.webp',star:'assets/ornament-star.webp',ball:'assets/ornament-ball.webp',apple:'assets/ornament-apple.webp',flake:'assets/ornament-flake.webp',lantern:'assets/lantern-color.webp'};
const PRINTS={
 letterColor:{pdf:'printables/list-farebny.pdf',png:'printables/list-farebny.png'},
 letterBw:{pdf:'printables/list-ciernobiely.pdf',png:'printables/list-ciernobiely.png'},
 voucherColor:{pdf:'printables/poukazky-farebne.pdf',png:'printables/poukazky-farebne.png'},
 voucherBw:{pdf:'printables/poukazky-ciernobiele.pdf',png:'printables/poukazky-ciernobiele.png'},
 lanternBw:{pdf:'printables/lampas-ciernobiely.pdf',png:'printables/lampas-ciernobiely.png'}
};
const DEEDS=[
{title:'Poďakuj sa',text:'Povedz niekomu konkrétne, za čo mu dnes ďakuješ.',animal:0},
{title:'Pomôž upratať',text:'Dohodni sa a uprac spoločný stolík alebo poličku.',animal:9},
{title:'Pozvi do hry',text:'Pozvi do spoločnej hry niekoho, kto práve stojí bokom.',animal:1},
{title:'Daruj čas',text:'Venuj niekomu desať minút spoločného čítania alebo rozhovoru.',animal:2},
{title:'Podeľ sa',text:'Ponúkni kamarátovi pastelky alebo inú spoločnú pomôcku.',animal:4},
{title:'Poteš obrázkom',text:'Nakresli drobný obrázok pre niekoho, koho chceš potešiť.',animal:10}
];
const TREE_ORNAMENTS=[{id:'apple',name:'Jabĺčko'},{id:'star',name:'Hviezda'},{id:'bell',name:'Zvonček'},{id:'ball',name:'Guľa'},{id:'flake',name:'Vločka'}];
const TREE_RULES=['Guľa nesmie byť prvá.','Hviezda nesmie byť hneď vedľa vločky.','Zvonček je priamo medzi hviezdou a guľou.','Vločka je hneď za guľou.','Jabĺčko je niekde pred hviezdou.'];
function treeRuleResults(order){const pos=id=>order.indexOf(id),has=id=>pos(id)>=0;return [has('ball')&&pos('ball')!==0,has('star')&&has('flake')&&Math.abs(pos('star')-pos('flake'))!==1,['star','bell','ball'].every(has)&&Math.abs(pos('star')-pos('bell'))===1&&Math.abs(pos('ball')-pos('bell'))===1&&pos('star')!==pos('ball'),has('flake')&&has('ball')&&pos('flake')===pos('ball')+1,has('apple')&&has('star')&&pos('apple')<pos('star')];}
function validTree(order){return order.length===5&&new Set(order).size===5&&TREE_ORNAMENTS.every(o=>order.includes(o.id))&&treeRuleResults(order).every(Boolean);}
const MUSIC_NOTES=[{label:'do',pitch:'C4',hz:261.625565,hue:0},{label:'re',pitch:'D4',hz:293.664768,hue:35},{label:'mi',pitch:'E4',hz:329.627557,hue:65},{label:'fa',pitch:'F4',hz:349.228231,hue:115},{label:'sol',pitch:'G4',hz:391.995436,hue:175},{label:'la',pitch:'A4',hz:440,hue:225},{label:'si',pitch:'H4',hz:493.883301,hue:270},{label:'do',pitch:'C5',hz:523.251131,hue:315}];
