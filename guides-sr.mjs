// Гайды: сербская версия (латиница) guides.mjs. Формат и правила те же. Адреса (slug) и id разделов совпадают с русскими.
// Меняете цифру в guides.mjs — поменяйте её здесь и в guides-en.mjs, вместе с датой updated.
export const GUIDES = [
  {
    slug: 'arenda-kvartiry-belgrad',
    short: 'Kako iznajmiti stan',
    title: 'Kako iznajmiti stan u Beogradu 2026: cene, ugovor, beli karton',
    desc: 'Cene zakupa po opštinama, depozit i provizija, šta proveriti u ugovoru i kako se dobija beli karton. Vodič korak po korak.',
    h1: 'Kako iznajmiti stan u Beogradu 2026. godine: cene, ugovor, depozit, beli karton',
    lead: 'Stan u Beogradu može se iznajmiti za 1–3 nedelje. Dvosoban stan (jedna spavaća soba) u proseku košta oko 620 € mesečno. Pri useljenju se obično plaća prvi mesec, depozit u visini jedne kirije i, ako je stan nađen preko agencije, provizija od 50% mesečne kirije. Stranca stanodavac mora da prijavi na adresi u roku od 24 sata od useljenja: ta potvrda se zove „beli karton“.',
    updated: '2026-11-26', published: '2026-12-27',
    deal: 'rent',
    sections: [
      { h: 'Koliko košta zakup stana u Beogradu 2026. godine', id: 'ceny', blocks: [
        ['p', 'Tržište je 2026. mirnije nego 2022–2023: ponuda je veća, a cene u traženim delovima grada više ne rastu i ponegde su pale. Prosečne tražene cene u gradu za oktobar 2026:'],
        ['table', ['Tip stana', 'Prosek, €/mes.', 'Uobičajen raspon, €/mes.'], [
          ['Garsonjera', '420', '300–600'],
          ['Dvosoban stan (jedna spavaća soba)', '620', '500–900'],
          ['Trosoban stan (dve spavaće sobe)', '850', '650–1.600'],
        ]],
        ['p', 'Komunalije (struja, voda, grejanje, internet) za stan od oko 85 m² iznose približno 12.000–18.000 dinara mesečno, odnosno oko 100–155 €. Cene se gotovo uvek navode u evrima, a plaća se u evrima u gotovini ili u dinarima po kursu.'],
        ['p', 'Među opštinama se cene razlikuju dva do tri puta:'],
        ['table', ['Deo grada', 'Nivo cena', 'Dvosoban, €/mes.'], [
          ['Beograd na vodi', 'najviši', '900–1.500'],
          ['[Vračar](rent:vracar), Dorćol, [Stari grad](rent:stari-grad)', 'visok', '700–1.000'],
          ['Senjak, Dedinje ([Savski venac](rent:savski-venac))', 'visok, uglavnom veći stanovi', 'od 1.000'],
          ['[Novi Beograd](rent:novi-beograd)', 'srednji i viši srednji', '600–850'],
          ['[Zemun](rent:zemun), Banovo brdo', 'srednji', '500–700'],
          ['[Voždovac](rent:vozdovac), [Zvezdara](rent:zvezdara), [Palilula](rent:palilula), [Rakovica](rent:rakovica)', 'ispod proseka', '400–600'],
        ], 'Rasponi po delovima grada su orijentacioni, prema našim oglasima i portalima. Tačna cena zavisi od renoviranosti, nameštaja, sprata, parkinga i blizine centra.'],
        ['p', 'Više o svakom delu grada pročitajte u vodiču [Delovi Beograda: gde živeti](/gidy/rajony-belgrada/).'],
      ] },
      { h: 'Gde tražiti stan', id: 'gde-iskat', blocks: [
        ['ol', [
          '**Portali:** 4zida.rs, halooglasi.com, nekretnine.rs, cityexpert.rs. Svi imaju filter „vlasnik“ i „agencija“.',
          '**Telegram i Facebook grupe.** Jeftinije je, ali je veći rizik od posrednika bez licence i prevara.',
          '**Licencirana agencija.** Agent bira stanove, organizuje razgledanja, proverava vlasnika, prevodi i priprema ugovor. Provizija se plaća tek kada izaberete stan i potpišete ugovor. Aktuelna ponuda je u našem [katalogu za izdavanje](/arenda/).',
        ]],
      ] },
      { h: 'Korak po korak: od potrage do ključeva', id: 'po-shagam', blocks: [
        ['ol', [
          'Odredite budžet zajedno sa komunalijama, deo grada i period zakupa (standardan ugovor je od 6 do 12 meseci).',
          'Pogledajte 3–5 stanova. Proverite grejanje (centralno je „CG“, inače gas ili struja), prozore, vodovod, uređaje i internet.',
          'Ako ste strani državljanin, odmah pitajte vlasnika da li će uraditi beli karton. Ako odbije, tražite dalje.',
          'Proverite da li je stanodavac zaista vlasnik: zatražite list nepokretnosti ili proverite stan po adresi na portalu RGZ-a (katastar.rgz.gov.rs).',
          'Potpišite ugovor, platite prvi mesec i depozit, preuzmite ključeve i zapisnik sa popisom nameštaja i uređaja.',
          'Beli karton uradite u roku od 24 sata.',
        ]],
      ] },
      { h: 'Ugovor o zakupu: šta treba da sadrži', id: 'dogovor', blocks: [
        ['ul', [
          'Podatke vlasnika i zakupca, broj pasoša ili lične karte.',
          'Adresu i površinu stana, broj dokumenta o vlasništvu.',
          'Trajanje zakupa, iznos i valutu, datum i način plaćanja.',
          'Ko plaća komunalije, održavanje zgrade i internet.',
          'Iznos depozita i uslove za povraćaj.',
          'Uslove za prevremeni raskid: otkazni rok i šta biva sa depozitom.',
          'Da li su dozvoljeni kućni ljubimci, radovi u stanu i podzakup.',
          'Popis nameštaja i uređaja sa fotografijama, kao prilog ugovoru.',
        ]],
        ['p', 'Sa stranim državljaninom ugovor je najbolje potpisati na dva jezika (srpskom i engleskom ili ruskom). Za prijavu za privremeni boravak ugovor o zakupu služi kao dokaz o adresi, pa se ponekad overava kod javnog beležnika.'],
      ] },
      { h: 'Depozit i provizija', id: 'depozit', blocks: [
        ['ul', [
          '**Depozit:** obično jedna mesečna kirija, a u skupljem segmentu do dve ili tri. Vraća se pri iseljenju ako nema oštećenja ni neplaćenih računa.',
          '**Provizija agencije:** standard na tržištu je 50% mesečne kirije, jednokratno. Za naplatu „članarine“ ili razgledanja nema zakonskog osnova: plaćajte samo rezultat.',
          '**Ukupno pri useljenju:** prvi mesec + depozit + provizija. Za stan od 700 € to je oko 1.750 €.',
        ]],
      ] },
      { h: 'Beli karton', id: 'belyj-karton', blocks: [
        ['p', 'Beli karton je potvrda o prijavi boravišta stranca. To je privremena prijava adrese, a ne dozvola boravka.'],
        ['ul', [
          '**Ko ga radi:** po zakonu je to obaveza vlasnika koji pruža smeštaj uz naknadu. Rok je 24 sata od početka boravka.',
          '**Gde:** u policijskoj stanici prema adresi stana ili onlajn preko portala eUprava. Ako vlasnik ne može da dođe lično, može strancu dati overeno punomoćje ili izjavu, pa stranac sam obavlja prijavu.',
          '**Čemu služi:** bez njega stranac ne može da otvori [račun u banci](/uslugi/schet-v-banke-dlya-fizlica/) ni da preda zahtev za [boravak](/uslugi/vnzh-i-pmzh-v-serbii/), a teže je i zameniti vozačku dozvolu i dobiti zdravstvene usluge.',
          '**Pri preseljenju** na novu adresu potreban je novi beli karton, takođe u roku od 24 sata.',
        ]],
        ['p', 'Deo vlasnika izbegava prijavu jer se plaši poreskih pitanja ili prava zakupca na stan. Prijava zakupcu ne daje nikakva prava na vlasništvo. Agencija to obično unapred dogovori sa vlasnikom.'],
      ] },
    ],
    faq: [
      ['Može li se iznajmiti stan bez znanja srpskog jezika?', 'Da. Većina agenata govori engleski, a mnogi i ruski. Ugovor može biti dvojezičan.'],
      ['Da li je strancu potreban boravak da bi iznajmio stan?', 'Ne. Dovoljan je pasoš. Obrnuto je: boravak se dobija na osnovu adrese.'],
      ['Može li sa kućnim ljubimcima?', 'Može, ali je izbor manji. Navedite to odmah u zahtevu i unesite u ugovor.'],
      ['Koji je najkraći period zakupa?', 'Obično 6 meseci. Zakup iz meseca u mesec je skuplji i ređi.'],
      ['Koliko se čeka povraćaj depozita?', 'Obično se vraća na dan iseljenja, posle pregleda stana i provere računa.'],
    ],
    cta: { h: 'Tražite stan u Beogradu?', p: 'Naći ćemo opcije u okviru vašeg budžeta, organizovati razgledanja i pripremiti ugovor i beli karton.', msg: 'Zdravo! Pročitao/la sam vodič o zakupu. Tražim stan u Beogradu: ' },
  },

  {
    slug: 'kupit-kvartiru-serbiya-vnzh',
    short: 'Kupovina stana i boravak za strance',
    title: 'Kako stranac kupuje stan u Srbiji i dobija boravak 2026',
    desc: 'Kupovina korak po korak, porez od 2,5% i PDV od 10%, troškovi kupca i privremeni boravak po osnovu vlasništva, bez minimalne cene.',
    h1: 'Kako stranac kupuje stan u Srbiji i dobija privremeni boravak 2026. godine',
    lead: 'Stranac može da kupi stan u Srbiji na svoje ime i da po tom osnovu dobije privremeni boravak. Zakon ne propisuje najmanju cenu nekretnine za boravak, ali ona mora biti stambena, a ne poslovna. Pored cene stana računajte na još 3–6% za porez, javnog beležnika i proviziju. Sama kupovina obično traje 3–6 nedelja.',
    updated: '2026-11-26', published: '2026-12-27',
    deal: 'sale',
    sections: [
      { h: 'Ko može da kupi', id: 'kto-mozhet', blocks: [
        ['p', 'Stranci kupuju nekretnine u Srbiji po načelu uzajamnosti: ako građani Srbije mogu da kupe stan u određenoj zemlji, i njeni državljani mogu da kupe stan u Srbiji. Za državljane Rusije i većine zemalja ZND taj uslov je ispunjen. Pre kupovine advokat ili agencija proverava uzajamnost za konkretno državljanstvo.'],
        ['p', 'Potrebni su pasoš, evidencijski broj stranca (EBS, dodeljuje se pri prijavi ili na zahtev) i [račun u srpskoj banci](/uslugi/schet-v-banke-dlya-fizlica/) preko kog ide uplata.'],
      ] },
      { h: 'Kako teče kupovina: 7 koraka', id: 'sdelka', blocks: [
        ['ol', [
          '**Izbor i provera stana.** Agent ili advokat uzima list nepokretnosti: ko je vlasnik, ima li tereta (hipoteka, zabrana, spor) i da li je objekat uknjižen. Posebno se proveravaju dugovi za komunalije i porez na imovinu.',
          '**Predugovor i kapara.** Kapara je obično oko 10% cene. Ako prodavac odustane, po zakonu vraća dvostruki iznos.',
          '**Otvaranje računa u banci.** Novac se prodavcu uplaćuje preko banke, pa kupcu ostaje dokaz o uplati, potreban za boravak i za buduću prodaju.',
          '**Glavni ugovor o kupoprodaji** overava javni beležnik. Ugovor se sastavlja na srpskom; ako kupac ne govori srpski, potreban je sudski tumač.',
          '**Isplata** ostatka cene na dan potpisivanja ili po rokovima iz ugovora.',
          '**Upis prava svojine.** Javni beležnik dostavlja ugovor katastru (Republički geodetski zavod, RGZ). Posle upisa kupac postaje vlasnik.',
          '**Porez.** Javni beležnik elektronski podnosi poresku prijavu, a poreska uprava šalje rešenje sa iznosom za uplatu.',
        ]],
      ] },
      { h: 'Porezi i troškovi kupca', id: 'nalogi', blocks: [
        ['table', ['Trošak', 'Koliko', 'Kada se plaća'], [
          ['Porez na prenos apsolutnih prava', '2,5% vrednosti, osnovica je procena poreske uprave', 'Starogradnja: stan od fizičkog lica ili firme koja nije u sistemu PDV-a'],
          ['PDV', '10%, obično već uračunat u cenu', 'Novogradnja direktno od investitora'],
          ['Provizija agencije', 'na tržištu obično 2–3% cene, u Maxis Group 2%', 'Posle potpisivanja glavnog ugovora'],
          ['Javni beležnik, prevod, katastar', 'obično nekoliko stotina evra', 'Pri potpisivanju ugovora i upisu'],
          ['Porez na imovinu', 'godišnje, zavisi od opštine i površine', 'Svake godine posle kupovine'],
        ]],
        ['p', 'PDV i porez na prenos apsolutnih prava isključuju jedan drugi: plaća se samo jedno. Olakšice za kupce prvog stana (povraćaj PDV-a, oslobođenje od poreza od 2,5%) važe samo za državljane Srbije sa prebivalištem u zemlji, a stranci ih ne mogu koristiti. Ako stan prodaje firma, proverite koji porez važi: pri prodaji od pravnog lica u nekim slučajevima se obračunava PDV od 20%.'],
        ['note', '**Primer.** Stan u starogradnji za 150.000 €. Porez od 2,5% je oko 3.750 €, naša provizija od 2% je 3.000 €, a javni beležnik i upis nekoliko stotina evra. Ukupno oko 7.000–7.500 € preko cene.'],
      ] },
      { h: 'Privremeni boravak po osnovu vlasništva', id: 'vnzh', blocks: [
        ['p', 'Vlasnik stambene nekretnine može da dobije odobrenje za privremeni boravak.'],
        ['ol', [
          '**Pribavite list nepokretnosti** na kom je stan upisan na vas (ili ugovor o kupoprodaji overen kod javnog beležnika).',
          '**Uradite beli karton na svojoj adresi**, sada kao vlasnik.',
          '**Uplatite zdravstveno osiguranje** za ceo period boravka.',
          '**Podnesite zahtev** onlajn preko portala za strance (eForeigner, eStranac) ili lično u odeljenju MUP-a za strance. Dokumenta: pasoš, fotografija, zahtev, dokazi o uplati taksi, osiguranje, dokaz o vlasništvu. Strana dokumenta se prevode na srpski i snabdevaju apostilom.',
          '**Platite takse.** U aprilu 2026. to je 420 dinara za zahtev i 22.700 dinara za karticu, ukupno oko 200 €.',
          '**Preuzmite boravišnu karticu.** Zahtev se obrađuje od 30 dana, u praksi 1–3 meseca.',
        ]],
        ['p', 'Po važećem zakonu privremeni boravak se odobrava do 3 godine i produžava dok je stan u vašem vlasništvu. Supružnici i deca mogu da dobiju boravak po osnovu spajanja porodice. Posle 3 godine neprekidnog privremenog boravka može se podneti zahtev za stalni boravak.'],
        ['p', 'Sa odobrenim boravkom možete se uključiti u obavezno zdravstveno osiguranje: doprinos je 2026. godine 5.284 dinara mesečno (oko 45 €).'],
        ['p', 'Pripremu dokumenata za privremeni i stalni boravak možemo preuzeti mi: pogledajte stranicu [Privremeni i stalni boravak u Srbiji](/uslugi/vnzh-i-pmzh-v-serbii/).'],
      ] },
    ],
    faq: [
      ['Postoji li najmanja cena stana za dobijanje boravka?', 'Ne. Zakon ne propisuje ni najmanju cenu, ni površinu, ni deo grada. Stan mora biti stambeni i upisan na vas.'],
      ['Može li se kupiti stan u izgradnji i odmah dobiti boravak?', 'Po pravilu ne: boravak se odobrava na osnovu upisanog vlasništva. Dok se zgrada gradi, osnov za boravak je obično drugi (posao, firma, zakup).'],
      ['Može li se stan kupiti na daljinu?', 'Da, uz punomoćje overeno kod javnog beležnika. Punomoćje izdato u inostranstvu mora imati apostil i prevod na srpski.'],
      ['Može li se kupljeni stan izdavati?', 'Da. Na prihod od zakupa plaća se porez, a vlasnik je dužan da stranim stanarima uradi beli karton.'],
      ['Koliko prođe od odluke do boravišne kartice?', 'Obično 2–4 meseca: 3–6 nedelja za kupovinu i upis i još 1–3 meseca za obradu zahteva.'],
    ],
    cta: { h: 'Kupujete stan u Beogradu?', p: 'Naći ćemo nekretninu, proveriti dokumentaciju i pratiti kupovinu i dobijanje boravka.', msg: 'Zdravo! Pročitao/la sam vodič o kupovini. Zanima me kupovina stana u Beogradu: ' },
  },

  {
    slug: 'rajony-belgrada',
    short: 'Delovi Beograda',
    title: 'Delovi Beograda: gde živeti 2026',
    desc: 'Vračar, Dorćol, Novi Beograd, Beograd na vodi, Zemun: cene zakupa, prednosti i mane i kome koji deo grada odgovara.',
    h1: 'Delovi Beograda: gde živeti 2026. godine',
    lead: 'Većina doseljenika bira jednu od tri opcije: Vračar ili Dorćol, da žive u centru i da im je sve na nekoliko minuta hoda; Novi Beograd, zbog novih zgrada sa parkingom blizu kancelarija; Beograd na vodi, zbog luksuznih stanova sa obezbeđenjem. Porodice sa decom često gledaju i Zemun, Banovo brdo i Voždovac.',
    updated: '2026-11-26', published: '2026-12-27',
    deal: 'rent',
    sections: [
      { h: 'Poređenje delova grada', id: 'sravnenie', blocks: [
        ['table', ['Deo grada', 'Kome odgovara', 'Dvosoban, €/mes.', 'Prednosti', 'Mane'], [
          ['[Vračar](rent:vracar)', 'Samci, parovi, oni koji rade od kuće', '700–1.000', 'Centar, kafići, Hram Svetog Save, mirne ulice', 'Starije zgrade, teško se nalazi parking'],
          ['Dorćol i [Stari grad](rent:stari-grad)', 'Oni koji žele da žive u samom centru', '700–1.000', 'Kalemegdan, dunavski kej, restorani', 'Uveče bučno, mnogo stanova na dan'],
          ['Beograd na vodi', 'Veći budžet, porodice, menadžeri', '900–1.500', 'Nove zgrade, recepcija, garaža, šetalište uz Savu', 'Najviše cene, gradnja još traje'],
          ['Senjak i Dedinje', 'Porodice, diplomate, oni koji traže kuću', 'od 1.000', 'Zelenilo, mir, ambasade, međunarodne škole', 'Skupo, potreban je automobil'],
          ['[Novi Beograd](rent:novi-beograd)', 'Zaposleni u kancelarijama, porodice', '600–850', 'Novogradnja, široke ulice, Ušće, tržni centri, blizu aerodroma', 'Manje duha starog grada, u starijim blokovima zgrade iz doba socijalizma'],
          ['[Zemun](rent:zemun)', 'Porodice, oni koji vole mirniji ritam', '500–700', 'Staro jezgro, kej, pijaca', 'Dalje od centra, gužve na mostovima'],
          ['[Voždovac](rent:vozdovac) i Banjica', 'Porodice, oni kojima su važni cena i mir', '400–650', 'Mirna naselja, novi kompleksi, parkovi', 'Do centra prevozom'],
          ['[Zvezdara](rent:zvezdara)', 'Studenti, mladi parovi, manji budžet', '400–600', 'Jeftinije, Zvezdarska šuma, blizu centra', 'Brdovito, neujednačena gradnja'],
          ['Banovo brdo ([Čukarica](rent:cukarica))', 'Porodice', '500–650', 'Blizu Ade Ciganlije i Košutnjaka, škole', 'Gužve u špicu'],
        ], 'Cene su orijentacione, za namešten i renoviran stan krajem 2026. godine. Prosek u gradu za dvosoban stan je oko 620 €.'],
      ] },
      { h: 'Vračar', id: 'vracar', blocks: [
        ['p', 'Najtraženiji deo grada među strancima: u centru je i sve se obilazi peške, a mirniji je od najužeg jezgra. Hram Svetog Save, Neimar i Čubura, Kalenić pijaca. Najviše je starijih zgrada, a novogradnje ima malo i skupa je. [Stanovi za izdavanje na Vračaru](rent:vracar).'],
      ] },
      { h: 'Dorćol i Stari grad', id: 'dorcol', blocks: [
        ['p', 'Istorijski centar između Knez Mihailove, Kalemegdana i Dunava. Ovde je najživlje, ali je vikendom i najbučnije. Stanove gledajte petkom uveče, da biste čuli koliko je zaista mirno. [Stanovi na Starom gradu](rent:stari-grad).'],
      ] },
      { h: 'Beograd na vodi', id: 'waterfront', blocks: [
        ['p', 'Novo naselje na obali Save: stambene kule sa obezbeđenjem, podzemnim garažama i tržnim centrom Galerija. Zakup je najskuplji u gradu, ali je i kvalitet stanova najujednačeniji. Dobar je izbor za kupovinu radi izdavanja i za boravak. Oglasi su u odeljku [Savski venac](rent:savski-venac).'],
      ] },
      { h: 'Novi Beograd', id: 'novi-beograd', blocks: [
        ['p', 'Poslovni deo grada preko Save: kancelarije, tržni centri, Arena i kej sa splavovima. Stanovi su veći i noviji nego u centru, a lakše je i sa parkingom. Novi kompleksi su u blokovima oko Arene, u Belvilu i u naselju West 65. Do centra je 10–20 minuta autobusom ili tramvajem. [Stanovi na Novom Beogradu](rent:novi-beograd).'],
      ] },
      { h: 'Zemun', id: 'zemun', blocks: [
        ['p', 'Nekada zaseban grad, sa austrougarskom arhitekturom, kulom Gardoš i kejom na Dunavu. Zakup je jeftiniji nego u centru, a na Altini i Retenziji ima mnogo novogradnje. [Stanovi u Zemunu](rent:zemun).'],
      ] },
      { h: 'Voždovac, Zvezdara, Banovo brdo', id: 'spalnye', blocks: [
        ['p', 'Stambeni delovi grada sa cenama ispod proseka. Odgovaraju vam ako su površina i cena važnije od adrese. Na Voždovcu i Banovom brdu ima mnogo porodica i škola, a Zvezdara je omiljena među studentima i mladima.'],
      ] },
      { h: 'Kako izabrati deo grada', id: 'kak-vybrat', blocks: [
        ['ul', [
          '**Radite od kuće i nemate automobil:** Vračar ili Dorćol.',
          '**Kancelarija je na Novom Beogradu:** Novi Beograd ili Zemun.',
          '**Porodica sa decom i srednji budžet:** Voždovac, Banovo brdo, Zemun.',
          '**Međunarodna škola i kuća sa dvorištem:** Senjak i Dedinje.',
          '**Nova zgrada sa obezbeđenjem i garažom:** Beograd na vodi.',
          '**Najmanji budžet:** Zvezdara, Voždovac, Rakovica.',
        ]],
        ['p', 'Kako teče zakup, koliko se plaća pri useljenju i šta je beli karton pročitajte u vodiču [Kako iznajmiti stan u Beogradu](/gidy/arenda-kvartiry-belgrad/).'],
      ] },
    ],
    faq: [
      ['U kom delu Beograda živi najviše ljudi koji govore ruski?', 'Najviše ih je na Vračaru, Dorćolu i Novom Beogradu.'],
      ['Koji deo grada je najbezbedniji?', 'Beograd je uglavnom miran grad. Vračar, Senjak, Dedinje i Beograd na vodi važe za najmirnije.'],
      ['Gde je najbolje kupiti stan za izdavanje?', 'Potražnja je najstabilnija na Novom Beogradu (poslovni blokovi), Dorćolu i Voždovcu. U centru su kirije više, ali je viša i kupovna cena.'],
    ],
    cta: { h: 'Niste sigurni koji deo grada da izaberete?', p: 'Pokazaćemo vam stanove u 2–3 odgovarajuća dela grada za jedan dan.', msg: 'Zdravo! Pročitao/la sam vodič o delovima grada. Pomozite mi da izaberem: ' },
  },
];

export const GUIDE_SOURCES = {
  'arenda-kvartiry-belgrad': [
    ['Cene zakupa u Beogradu, oktobar 2026 — Investropa', 'https://investropa.com/blogs/news/belgrade-rents'],
    ['Komunalije i depozit — Expat.com', 'https://www.expat.com/en/destination/europe/serbia/belgrade/'],
    ['Tržište zakupa 2026 — City Expert', 'https://cityexpert.rs/blog/en/advice/renting-an-apartment-commission-free-in-belgrade-a-guide-for-foreigners-in-2026'],
    ['Provizija agencije i zabrana „članarine“ — Halo Oglasi', 'https://www.halooglasi.com/clanci/nekretnine/stambeni-prostor/agencijska-provizija-prilikom-iznajmljivanja/1042'],
    ['Beli karton: obaveza stanodavca, 24 sata — Kurir', 'https://biznis.kurir.rs/nekretnine/10141612/beli-karton-kljucni-uslov-za-iznajmljivanje-stanova-rusima'],
    ['Beli karton 2026 — vc.ru', 'https://vc.ru/migration/2637654-kak-poluchit-belyj-karton-v-serbii'],
  ],
  'kupit-kvartiru-serbiya-vnzh': [
    ['Porez od 2,5% i PDV od 10% — Novosti', 'https://www.novosti.rs/ekonomija/vesti/1584448/kupujete-stan-jedna-greska-moze-vas-kostati-cak-11-000-evra'],
    ['Olakšice za prvi stan samo za državljane Srbije — Biznis.rs', 'https://biznis.rs/vesti/srbija/na-koje-poreske-olaksice-i-podsticaje-mogu-da-racunaju-kupci-starogradnje/'],
    ['PDV od 20% pri kupovini od firme — Biznis.rs', 'https://biznis.rs/novac/nekretnine/porez-veci-za-20-odsto-ako-se-kupi-nekretnina-u-vlasnistvu-firme/'],
    ['Boravak u Srbiji: takse, rokovi, stalni boravak — Immigrant Invest', 'https://immigrantinvest.com/ru/blog/serbia-residence-permit-guide/'],
    ['Boravak po osnovu vlasništva bez minimalne cene — iWorld', 'https://iworld.com/ru/blog/residence-permit-serbia-real-estate'],
  ],
  'rajony-belgrada': [
    ['Cene zakupa u Beogradu, oktobar 2026 — Investropa', 'https://investropa.com/blogs/news/belgrade-rents'],
    ['Delovi grada za strance — Global Talent Visa', 'https://globaltalentvisa.org/serbia-rental-market.php'],
  ],
};
