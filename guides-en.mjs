// Гайды: английская версия guides.mjs. Формат и правила те же. Адреса (slug) и id разделов совпадают с русскими.
// Меняете цифру в guides.mjs — поменяйте её здесь и в guides-sr.mjs, вместе с датой updated.
export const GUIDES = [
  {
    slug: 'arenda-kvartiry-belgrad',
    short: 'How to rent an apartment',
    title: 'How to rent an apartment in Belgrade in 2026: prices, lease, white card',
    desc: 'Belgrade rents by district, deposit and agency fee, what to check in the lease and how to get the white card. Step by step for expats.',
    h1: 'How to rent an apartment in Belgrade in 2026: prices, lease, deposit, white card',
    lead: 'You can rent an apartment in Belgrade within 1–3 weeks. A one-bedroom apartment costs about €620 a month on average. On moving in you usually pay the first month, a deposit equal to one month’s rent and, if you found the apartment through an agency, a fee of 50% of the monthly rent. The landlord must register you at the address within 24 hours of your moving in: this certificate is called the “white card”.',
    updated: '2026-11-26', published: '2026-12-27',
    deal: 'rent',
    sections: [
      { h: 'How much rent costs in Belgrade in 2026', id: 'ceny', blocks: [
        ['p', 'The market in 2026 is calmer than in 2022–2023: there are more apartments on offer, and prices in popular districts have stopped rising or have even dipped. Average asking rents across the city in October 2026:'],
        ['table', ['Apartment type', 'Average, €/month', 'Usual range, €/month'], [
          ['Studio (garsonjera)', '420', '300–600'],
          ['One bedroom (dvosoban stan)', '620', '500–900'],
          ['Two bedrooms (trosoban stan)', '850', '650–1,600'],
        ]],
        ['p', 'Utilities (electricity, water, heating, internet) for an apartment of about 85 m² come to roughly 12,000–18,000 dinars a month, or €100–155. Rents are almost always quoted in euros and paid in euros in cash or in dinars at the exchange rate.'],
        ['p', 'Rents differ by a factor of two or three between districts:'],
        ['table', ['District', 'Price level', '1 bedroom, €/month'], [
          ['Belgrade Waterfront (Beograd na vodi)', 'the highest', '900–1,500'],
          ['[Vračar](rent:vracar), Dorćol, [Stari Grad](rent:stari-grad)', 'high', '700–1,000'],
          ['Senjak, Dedinje ([Savski Venac](rent:savski-venac))', 'high, mostly large apartments', 'from 1,000'],
          ['[New Belgrade](rent:novi-beograd)', 'average and above', '600–850'],
          ['[Zemun](rent:zemun), Banovo Brdo', 'average', '500–700'],
          ['[Voždovac](rent:vozdovac), [Zvezdara](rent:zvezdara), [Palilula](rent:palilula), [Rakovica](rent:rakovica)', 'below average', '400–600'],
        ], 'District ranges are a guide based on our listings and property portals. The exact price depends on renovation, furniture, floor, parking and distance to the centre.'],
        ['p', 'More about each district in the guide [Belgrade districts for expats](/gidy/rajony-belgrada/).'],
      ] },
      { h: 'Where to look for an apartment', id: 'gde-iskat', blocks: [
        ['ol', [
          '**Property portals:** 4zida.rs, halooglasi.com, nekretnine.rs, cityexpert.rs. All of them let you filter by owner (vlasnik) and agency (agencija).',
          '**Telegram chats and Facebook groups** for expats. Cheaper, but the risk of unlicensed middlemen and scams is higher.',
          '**A licensed agency.** The agent shortlists apartments, arranges viewings, checks the owner, translates and prepares the lease. The fee is due only after you have chosen an apartment and signed the lease. Our current listings are in the [rental catalogue](/arenda/).',
        ]],
      ] },
      { h: 'Step by step: from search to keys', id: 'po-shagam', blocks: [
        ['ol', [
          'Set your budget including utilities, the district and the rental period (a standard lease runs from 6 to 12 months).',
          'View 3–5 apartments. Check the heating (central is marked “CG”; otherwise gas or electric), windows, plumbing, appliances and internet.',
          'Ask the landlord straight away whether they will do the white card. If they refuse, keep looking.',
          'Check that the landlord is the owner: ask for a land registry extract (list nepokretnosti) or look the apartment up by address on the RGZ portal (katastar.rgz.gov.rs).',
          'Sign the lease, pay the first month and the deposit, and get the keys and a handover list of furniture and appliances.',
          'Arrange the white card within 24 hours.',
        ]],
      ] },
      { h: 'The lease: what it should contain', id: 'dogovor', blocks: [
        ['ul', [
          'Details of the owner and the tenant, passport number.',
          'Address and size of the apartment, reference to the ownership document.',
          'Rental period, amount and currency, date and method of payment.',
          'Who pays for utilities, building maintenance (održavanje zgrade) and internet.',
          'The deposit amount and the conditions for its return.',
          'Early termination: how many days’ notice, and what happens to the deposit.',
          'Whether pets, renovation work and subletting are allowed.',
          'An inventory of furniture and appliances with photos, attached to the lease.',
        ]],
        ['p', 'It is best to sign the lease in two languages (Serbian and English or Russian). If you plan to apply for a residence permit, you will need the lease as proof of address, so it is sometimes certified by a notary.'],
      ] },
      { h: 'Deposit and agency fee', id: 'depozit', blocks: [
        ['ul', [
          '**Deposit:** usually one month’s rent, up to two or three in the premium segment. It is returned when you move out if there is no damage and no unpaid bills.',
          '**Agency fee:** the market standard is 50% of one month’s rent, paid once. There are no legal grounds for charging a “membership” or viewing fee: pay only for the result.',
          '**Total on moving in:** first month + deposit + fee. For an apartment at €700 that is about €1,750.',
        ]],
      ] },
      { h: 'White card (beli karton)', id: 'belyj-karton', blocks: [
        ['p', 'The white card is a certificate that a foreigner is registered at their place of stay (potvrda o prijavi boravišta stranca). It is a form of temporary registration, not a residence permit.'],
        ['ul', [
          '**Who arranges it:** by law this is the duty of the owner who provides accommodation for payment. The deadline is 24 hours from the start of the stay.',
          '**Where:** at the police station for the apartment’s address or online through eUprava. If the landlord cannot come in person, they can give you a notarised power of attorney or statement (izjava), and you can arrange the card yourself.',
          '**Why you need it:** without it you cannot open a [bank account](/uslugi/schet-v-banke-dlya-fizlica/) or apply for a [residence permit](/uslugi/vnzh-i-pmzh-v-serbii/), and it is harder to exchange a driving licence or get medical care.',
          '**If you move** to a new address you need a new card, again within 24 hours.',
        ]],
        ['p', 'Some landlords are reluctant to do the card because they worry about tax questions or about the tenant gaining rights to the apartment. Registration gives the tenant no ownership rights. An agency usually agrees on this with the landlord in advance.'],
      ] },
    ],
    faq: [
      ['Can I rent an apartment without speaking Serbian?', 'Yes. Most agents speak English and many speak Russian. The lease can be bilingual.'],
      ['Do I need a residence permit to rent an apartment?', 'No. A passport is enough. It works the other way round: the residence permit is issued on the basis of your address.'],
      ['Can I rent with pets?', 'Yes, but there are fewer options. Say so in your request from the start and write it into the lease.'],
      ['What is the minimum rental period?', 'Usually 6 months. Month-to-month rentals cost more and are less common.'],
      ['How long does it take to get the deposit back?', 'It is usually returned on the day you move out, after the apartment has been inspected and the bills checked.'],
    ],
    cta: { h: 'Looking for an apartment in Belgrade?', p: 'We will find options within your budget, arrange viewings and take care of the lease and the white card.', msg: 'Hello! I have read your rental guide. I am looking for an apartment in Belgrade: ' },
  },

  {
    slug: 'kupit-kvartiru-serbiya-vnzh',
    short: 'How to buy an apartment and get residency',
    title: 'How to buy an apartment in Serbia and get a residence permit in 2026',
    desc: 'The purchase step by step, 2.5% transfer tax and 10% VAT, buyer’s costs, and a residence permit through property with no minimum price.',
    h1: 'How to buy an apartment in Serbia and get a residence permit in 2026',
    lead: 'A foreigner can buy an apartment in Serbia in their own name and get a residence permit on that basis. The law sets no minimum purchase price for the permit, but the property must be residential, not commercial. Budget 3–6% on top of the price for taxes, the notary and the agency fee. The transaction itself usually takes 3–6 weeks.',
    updated: '2026-11-26', published: '2026-12-27',
    deal: 'sale',
    sections: [
      { h: 'Who can buy', id: 'kto-mozhet', blocks: [
        ['p', 'Foreigners buy property in Serbia on the principle of reciprocity: if Serbian citizens can buy a home in your country, you can buy one in Serbia. This holds for citizens of Russia and most CIS countries. Before the purchase, a lawyer or an agency checks reciprocity for your citizenship.'],
        ['p', 'You will need a passport, a foreigner’s registration number (evidencijski broj stranca, EBS, assigned at registration or on request) and a [Serbian bank account](/uslugi/schet-v-banke-dlya-fizlica/) for the payment.'],
      ] },
      { h: 'How the purchase works: 7 steps', id: 'sdelka', blocks: [
        ['ol', [
          '**Choosing and checking the apartment.** The agent or lawyer obtains a land registry extract (list nepokretnosti): who the owner is, whether there are encumbrances (mortgage, seizure, disputes) and whether the building is legalised. Unpaid utility bills and property tax are checked separately.',
          '**Preliminary agreement (predugovor) and earnest money (kapara).** The deposit is usually about 10% of the price. If the seller backs out, the law requires them to return double the amount.',
          '**Opening a bank account.** The money goes to the seller’s account through a bank, which leaves you with proof of payment for the residence permit and for a future sale.',
          '**The main sale contract** is certified by a public notary (javni beležnik). The contract is drawn up in Serbian; if you do not speak it, a sworn interpreter is required.',
          '**Payment** of the balance on the day of signing or on the schedule set in the contract.',
          '**Registration of ownership.** The notary sends the contract to the land registry (Republic Geodetic Authority, RGZ). Once the entry is made, you are the owner.',
          '**Tax.** The notary files the tax return electronically and the tax office sends a decision (rešenje) with the amount due.',
        ]],
      ] },
      { h: 'Buyer’s taxes and costs', id: 'nalogi', blocks: [
        ['table', ['Cost', 'How much', 'When it applies'], [
          ['Property transfer tax (porez na prenos apsolutnih prava)', '2.5% of the value, based on the tax office’s assessment', 'Resale: an apartment from a private individual or a company that does not pay VAT'],
          ['VAT', '10%, usually already included in the price', 'New build bought directly from the developer'],
          ['Agency fee', 'usually 2–3% of the price on the market, 2% at Maxis Group', 'After the main contract is signed'],
          ['Notary, translation, land registry', 'usually a few hundred euros', 'At signing and registration'],
          ['Property tax', 'yearly, depends on the municipality and the size', 'Every year after the purchase'],
        ]],
        ['p', 'VAT and transfer tax exclude each other: you pay one or the other. First-home benefits (VAT refund, exemption from the 2.5% tax) are only for Serbian citizens resident in the country; foreigners cannot use them. If the seller is a company, check which tax applies: in some cases a sale by a legal entity is subject to 20% VAT.'],
        ['note', '**Example.** A resale apartment for €150,000. The 2.5% tax is about €3,750, our 2% fee is €3,000, and the notary and registration cost a few hundred euros. In total, roughly €7,000–7,500 on top.'],
      ] },
      { h: 'Residence permit through property', id: 'vnzh', blocks: [
        ['p', 'The owner of residential property can get a temporary residence permit (privremeni boravak).'],
        ['ol', [
          '**Get a land registry extract** showing that the apartment is registered to you (or the sale contract certified by a notary).',
          '**Arrange the white card at your own address**, this time as the owner.',
          '**Take out health insurance** for the whole period of stay.',
          '**Apply** online through the eForeigner portal (eStranac) or in person at the police department for foreigners. Documents: passport, photo, application, receipts for the fees, insurance, proof of ownership. Foreign documents must be translated into Serbian and apostilled.',
          '**Pay the fees.** As of April 2026 they are 420 dinars for the application and 22,700 dinars for the card, about €200 in total.',
          '**Collect your residence card.** Processing takes from 30 days, in practice 1–3 months.',
        ]],
        ['p', 'Under current law the permit is issued for up to 3 years and renewed for as long as you own the apartment. Spouses and children can get a permit through family reunification. After 3 years of continuous temporary residence you can apply for permanent residence (stalni boravak).'],
        ['p', 'With a residence permit you can join the public health insurance system: in 2026 the contribution is 5,284 dinars a month (about €45).'],
        ['p', 'We can prepare the documents for temporary and permanent residence for you; see [Residence permits in Serbia](/uslugi/vnzh-i-pmzh-v-serbii/).'],
      ] },
    ],
    faq: [
      ['Is there a minimum apartment price for a residence permit?', 'No. The law sets no minimum price, size or district. The apartment must be residential and registered in your name.'],
      ['Can I buy an apartment under construction and get a permit straight away?', 'As a rule, no: the permit is based on registered ownership. While the building is under construction, the permit usually needs another basis (work, business, rental).'],
      ['Can I buy an apartment remotely?', 'Yes, with a notarised power of attorney. If it is issued abroad, it must be apostilled and translated into Serbian.'],
      ['Can I rent out the apartment I have bought?', 'Yes. Rental income is taxed, and the owner must arrange the white card for foreign tenants.'],
      ['How long does it take from decision to residence card?', 'Usually 2–4 months: 3–6 weeks for the purchase and registration plus 1–3 months for the application.'],
    ],
    cta: { h: 'Buying an apartment in Belgrade?', p: 'We will find a property, check the documents and support you through the purchase and the residence permit.', msg: 'Hello! I have read your buying guide. I am interested in buying an apartment in Belgrade: ' },
  },

  {
    slug: 'rajony-belgrada',
    short: 'Belgrade districts',
    title: 'Belgrade districts for expats: where to live in 2026',
    desc: 'Vračar, Dorćol, New Belgrade, Belgrade Waterfront, Zemun: rents, pros and cons, and who each district suits.',
    h1: 'Belgrade districts for expats: where to live in 2026',
    lead: 'Most expats choose one of three options: Vračar or Dorćol to live in the centre with everything within walking distance; New Belgrade for a modern building with parking close to the offices; Belgrade Waterfront for premium housing with security. Families with children often also look at Zemun, Banovo Brdo and Voždovac.',
    updated: '2026-11-26', published: '2026-12-27',
    deal: 'rent',
    sections: [
      { h: 'Districts compared', id: 'sravnenie', blocks: [
        ['table', ['District', 'Who it suits', '1 bedroom, €/month', 'Pros', 'Cons'], [
          ['[Vračar](rent:vracar)', 'Singles, couples, remote workers', '700–1,000', 'Central, cafés, Temple of Saint Sava, quiet streets', 'Older buildings, parking is difficult'],
          ['Dorćol and [Stari Grad](rent:stari-grad)', 'Those who want to live right in the centre', '700–1,000', 'Kalemegdan, the Danube promenade, restaurants', 'Noisy in the evenings, many short-term rentals'],
          ['Belgrade Waterfront', 'Above-average budgets, families, executives', '900–1,500', 'New buildings, concierge, garage, promenade along the Sava', 'The highest prices, construction still under way'],
          ['Senjak and Dedinje', 'Families, diplomats, those looking for a house', 'from 1,000', 'Greenery, quiet, embassies, international schools', 'Expensive, you need a car'],
          ['[New Belgrade](rent:novi-beograd)', 'Office workers, families', '600–850', 'New buildings, wide streets, Ušće, shopping centres, close to the airport', 'Less old-town atmosphere, socialist-era buildings in the older blocks'],
          ['[Zemun](rent:zemun)', 'Families, those who like a slower pace', '500–700', 'Old town, riverside promenade, market', 'Further from the centre, traffic on the bridges'],
          ['[Voždovac](rent:vozdovac) and Banjica', 'Families, those after a good price and quiet', '400–650', 'Residential areas, new complexes, parks', 'You need transport to reach the centre'],
          ['[Zvezdara](rent:zvezdara)', 'Students, young couples, tighter budgets', '400–600', 'Cheaper, Zvezdara Forest, near the centre', 'Hilly, mixed architecture'],
          ['Banovo Brdo ([Čukarica](rent:cukarica))', 'Families', '500–650', 'Ada Ciganlija and Košutnjak nearby, schools', 'Rush-hour traffic'],
        ], 'Prices are a guide for a furnished, renovated apartment at the end of 2026. The city average for a one-bedroom apartment is about €620.'],
      ] },
      { h: 'Vračar', id: 'vracar', blocks: [
        ['p', 'The most popular district among foreigners: central and walkable, yet calmer than the very centre. The Temple of Saint Sava, the Neimar and Čubura neighbourhoods, Kalenić market. Most buildings are old; new ones are few and expensive. [Apartments for rent in Vračar](rent:vracar).'],
      ] },
      { h: 'Dorćol and Stari Grad', id: 'dorcol', blocks: [
        ['p', 'The historic centre between Knez Mihailova Street, Kalemegdan and the Danube. It has the liveliest atmosphere in the city and the most noise at weekends. View apartments on a Friday evening to hear how quiet it really is. [Apartments in Stari Grad](rent:stari-grad).'],
      ] },
      { h: 'Belgrade Waterfront (Beograd na vodi)', id: 'waterfront', blocks: [
        ['p', 'A new district on the bank of the Sava: residential towers with security, underground garages and the Galerija shopping centre. It has the highest rents in the city but also the most predictable quality. It works well for buying to let and for a residence permit. Listings are under [Savski Venac](rent:savski-venac).'],
      ] },
      { h: 'New Belgrade (Novi Beograd)', id: 'novi-beograd', blocks: [
        ['p', 'The business district across the Sava: offices, shopping centres, the Arena, and a riverside promenade with floating restaurants. Apartments are larger and newer than in the centre, and parking is easier. The new complexes are in the blocks around the Arena, in Belville and in West 65. The centre is 10–20 minutes away by bus or tram. [Apartments in New Belgrade](rent:novi-beograd).'],
      ] },
      { h: 'Zemun', id: 'zemun', blocks: [
        ['p', 'Once a separate town, with Austro-Hungarian architecture, the Gardoš Tower and a Danube promenade. Rents are lower than in the centre, and there are many new buildings in the Altina and Retenzija areas. [Apartments in Zemun](rent:zemun).'],
      ] },
      { h: 'Voždovac, Zvezdara, Banovo Brdo', id: 'spalnye', blocks: [
        ['p', 'Residential districts with below-average prices. They suit you if size and price matter more than the address. Voždovac and Banovo Brdo have many families and schools, while Zvezdara is popular with students and young people.'],
      ] },
      { h: 'How to choose a district', id: 'kak-vybrat', blocks: [
        ['ul', [
          '**You work remotely and have no car:** Vračar or Dorćol.',
          '**Your office is in New Belgrade:** New Belgrade or Zemun.',
          '**A family with children and an average budget:** Voždovac, Banovo Brdo, Zemun.',
          '**An international school and a house with a garden:** Senjak and Dedinje.',
          '**A new building with security and a garage:** Belgrade Waterfront.',
          '**The lowest budget:** Zvezdara, Voždovac, Rakovica.',
        ]],
        ['p', 'How renting works, what you pay on moving in and what the white card is: see the guide [How to rent an apartment in Belgrade](/gidy/arenda-kvartiry-belgrad/).'],
      ] },
    ],
    faq: [
      ['Which Belgrade districts have the most Russian speakers?', 'Most of them live in Vračar, Dorćol and New Belgrade.'],
      ['Which district is the safest?', 'Belgrade is a calm city overall. Vračar, Senjak, Dedinje and Belgrade Waterfront are considered the quietest.'],
      ['Where is it best to buy an apartment to let?', 'Demand is steadiest in New Belgrade (the business blocks), Dorćol and Voždovac. Rents are higher in the centre, but so is the entry price.'],
    ],
    cta: { h: 'Not sure which district to choose?', p: 'We will show you apartments in 2–3 suitable districts in one day.', msg: 'Hello! I have read your guide to the districts. Please help me choose one: ' },
  },
];

export const GUIDE_SOURCES = {
  'arenda-kvartiry-belgrad': [
    ['Belgrade rents, October 2026 — Investropa', 'https://investropa.com/blogs/news/belgrade-rents'],
    ['Utilities and deposit — Expat.com', 'https://www.expat.com/en/destination/europe/serbia/belgrade/'],
    ['The rental market in 2026 — City Expert', 'https://cityexpert.rs/blog/en/advice/renting-an-apartment-commission-free-in-belgrade-a-guide-for-foreigners-in-2026'],
    ['Agency fees and the ban on “membership fees” — Halo Oglasi', 'https://www.halooglasi.com/clanci/nekretnine/stambeni-prostor/agencijska-provizija-prilikom-iznajmljivanja/1042'],
    ['White card: the landlord’s duty, 24 hours — Kurir', 'https://biznis.kurir.rs/nekretnine/10141612/beli-karton-kljucni-uslov-za-iznajmljivanje-stanova-rusima'],
    ['The white card in 2026 — vc.ru', 'https://vc.ru/migration/2637654-kak-poluchit-belyj-karton-v-serbii'],
  ],
  'kupit-kvartiru-serbiya-vnzh': [
    ['2.5% tax and 10% VAT — Novosti', 'https://www.novosti.rs/ekonomija/vesti/1584448/kupujete-stan-jedna-greska-moze-vas-kostati-cak-11-000-evra'],
    ['First-home benefits for Serbian citizens only — Biznis.rs', 'https://biznis.rs/vesti/srbija/na-koje-poreske-olaksice-i-podsticaje-mogu-da-racunaju-kupci-starogradnje/'],
    ['20% VAT when buying from a company — Biznis.rs', 'https://biznis.rs/novac/nekretnine/porez-veci-za-20-odsto-ako-se-kupi-nekretnina-u-vlasnistvu-firme/'],
    ['Serbian residence permit: fees, timing, permanent residence — Immigrant Invest', 'https://immigrantinvest.com/ru/blog/serbia-residence-permit-guide/'],
    ['Residence through property with no minimum price — iWorld', 'https://iworld.com/ru/blog/residence-permit-serbia-real-estate'],
  ],
  'rajony-belgrada': [
    ['Belgrade rents, October 2026 — Investropa', 'https://investropa.com/blogs/news/belgrade-rents'],
    ['Districts for foreigners — Global Talent Visa', 'https://globaltalentvisa.org/serbia-rental-market.php'],
  ],
};
