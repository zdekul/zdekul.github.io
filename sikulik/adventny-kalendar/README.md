# Vianočná pošta zo Zázračného lesa

Otvorte `Vianocna-posta.html` dvojklikom v modernom prehliadači. Tento súbor obsahuje celý kalendár vrátane obrázkov a tlačových predlôh a funguje bez internetu. Zdrojový `index.html` používajte cez lokálny server `node preview.cjs` so všetkými súbormi a priečinkami projektu; pri priamom otvorení zdrojového súboru môže prehliadač obmedziť čítanie obrázka v čistiacom plátne.

## Obsah a ovládanie

- 24 známok: 12 zvieratiek, každé presne dvakrát.
- 12 príbehových okienok, 6 úloh a 6 prekvapení.
- Všetky pôvodné príbehy sú zachované: 13 knižiek, každá 6 strán po 5 vetách. Príbeh 12. decembra je bonusom k hre so zvončekmi.
- Mikulášska legenda, Lucia, Barbora, koledy a štedrovečerné motívy; pri tradíciách sú vysvetľujúce poznámky.
- Ku každej z 13 knižiek sú 3 otázky na porozumenie, spolu 39. Štyri možnosti majú vždy jednu správnu odpoveď a ich poradie sa premieša. Po vyhodnotení sa ukáže vysvetlenie; otázky možno zopakovať alebo pokračovať bez podmienky plného skóre.
- Deň 2: farebný a čiernobiely vianočný list na stiahnutie v PDF aj PNG.
- Deň 3: náhodné štyri stopy zo siedmich druhov; náučné kresby s nápovedou.
- Deň 5: zotieranie blata z čižmy prstom alebo myšou, alternatíva klávesnicou a 3 vedomostné otázky o Mikulášovi.
- Deň 7: osem farebných akvarelových zvončekov, tóny C4–C5 vrátane F a H. Stlačenie zvončeka zapne zvuk.
- Deň 9: dva postupy s nákresmi — skladaný papier a zlepené papierové sáčky.
- Deň 14: koleso šiestich dobrých skutkov. Vytočený skutok sa uloží, splnenie dieťa potvrdí po vykonaní.
- Deň 15: päť ozdôb, päť pravidiel a jediné správne poradie. Stromček sa rozsvieti až po správnom vyriešení. Pre dospelého: jabĺčko, hviezda, zvonček, guľa, vločka.
- Deň 17: šesť poukážok na jednej A4, farebných aj čiernobielych, PDF a PNG.
- Deň 21: tri poďakovania priamo v lampáši, priebežné lokálne ukladanie a čiernobiely lampáš na vytlačenie.
- Po dočítaní 24. decembra, vyhodnotení otázok a stlačení „Pokračovať“ sa odomkne pexeso so 6 alebo 12 dvojicami. Potom je dostupné aj pod kalendárom.
- Nastavenia umožňujú otvoriť všetky dni alebo zapnúť decembrové otváranie podľa miestneho dátumu zariadenia. Predvolený je režim všetkých dní na prezeranie a použitie v triede.
- V dátumovom režime sa okienka otvárajú od 1. decembra; od 24. do 31. decembra sú dostupné všetky. Od januára do novembra je možné prepnúť na všetky dni.
- Postup, rozčítané strany a ozdoby sa ukladajú lokálne v prehliadači. Pri presunutí súboru alebo zmene prehliadača sa uložený postup nemusí preniesť. Súkromné režimy môžu ukladanie obmedziť.
- Zvuk je predvolene vypnutý a vytvára sa priamo v prehliadači. Žiadne externé nahrávky ani fonty sa nesťahujú.
- Tlačidlá fungujú myšou, dotykom a klávesnicou. V knihe môžete listovať šípkami vľavo/vpravo; Escape vracia ku kalendáru.

## Úpravy

Texty príbehov a úloh: `stories.js`. Vety na jednej strane oddeľuje znak `|`.
Ilustrácie zvieratiek a scén: `assets/` (vlastné akvarelové obrázky vytvorené vstavaným Imagegen). Ich priradenie k scénam: `art.js`. Originály PNG aj optimalizované WebP sú uložené v projekte.
Vzhľad a responzívne rozloženie: `styles.css`, `watercolor.css`, `activities.css`.
Ovládanie a hry: `app.js`, `activities.js`, `tracks.js`. Otázky, tóny a pravidlá: `activities-data.js`. Tlačové predlohy: `printables/`.

Po zmene zdrojov aktualizujte samostatný súbor príkazom `node build-single.cjs`.
Voliteľný lokálny server: `node preview.cjs`, potom otvorte `http://127.0.0.1:8765`.
Kontrola obsahu a logiky bez prehliadača: `node verify.cjs` a `node verify-upgrade.cjs`. Test listovania overuje, že sa nemení celá scéna. Test stromčeka skúša všetkých 120 poradí.

Tlačové PDF majú presný rozmer A4 a bezpečné okraje. PNG sú exporty pri 200 dpi. Tlačte PDF vo veľkosti 100 %. Prompty nových ilustrácií sú v `UPGRADE-PROMPTS.md`; pôvodných v `ART-PROMPTS.md`.

Podklady k náučným kresbám stôp: [Woodland Trust](https://www.groundwork.org.uk/wp-content/uploads/2024/04/pdf_animal_tracks_spotter_sheet.pdf). Technika lepenia sáčkov: [Michaels](https://www.michaels.com/project/B_97775). Stopy nie sú v spoločnej mierke; nejde o fotografie terénnych odtlačkov.

Ilustrácie sú zámerne rozprávkové. Zvieratká v príbehu žijú ľudským spôsobom; nejde o zobrazenie ich zimného správania v prírode.
