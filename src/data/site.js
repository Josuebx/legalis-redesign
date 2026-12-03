// Innhold hentet fra legalis.no — tekstene er klientens egne.

export const contact = {
  phone: '+47 22 40 23 00',
  phoneHref: 'tel:+4722402300',
  email: 'advokat@legalis.no',
  visit: ['Universitetsgata 8', '0164 Oslo'],
  post: ['Advokatfirmaet Legalis', 'Postboks 444 Sentrum', '0103 Oslo'],
  orgnr: '974 675 366',
};

export const privatGroups = [
  { id: 'familie', label: 'Familie og arv' },
  { id: 'bolig', label: 'Bolig og eiendom' },
  { id: 'okonomi', label: 'Kjøp, skatt og økonomi' },
  { id: 'arbeid', label: 'Arbeid, skade og trygd' },
  { id: 'tvist', label: 'Tvist og straff' },
  { id: 'utlending', label: 'Utlendingsrett' },
];

export const privatAreas = [
  { slug: 'arverett', group: 'familie', title: 'Arverett', text: 'Advokatfirmaet Legalis bistår med arveoppgjør, arveplanlegging, generasjonsskifter og utarbeidelse av testamenter og fremtidsfullmakter.' },
  { slug: 'familierett', group: 'familie', title: 'Familierett', text: 'Kontakt en av Legalis sine advokater for spørsmål om økonomiske forhold mellom ektefeller og samboere, samt hvordan oppgjøret skal skje ved samlivsbrudd.' },
  { slug: 'barnerett', group: 'familie', title: 'Barnerett', text: 'Advokatfirmaet Legalis bistår i foreldretvister etter barneloven og i barnevernssaker. Vi hjelper blant annet til med utforming av samværsavtaler.' },
  { slug: 'dodsboskifte', group: 'familie', title: 'Dødsboskifte', text: 'Arverettsavdelingen hos Legalis kan bistå ved uenigheter og tvister som oppstår i forbindelse med dødsboskifter.' },
  { slug: 'boligrett', group: 'bolig', title: 'Boligrett', text: 'Hvilke rettigheter har du ved kjøp og salg av bolig? Les om avhendingsloven, skjulte mangler og reklamasjon. Få hjelp av våre advokater.' },
  { slug: 'fast-eiendom', group: 'bolig', title: 'Fast eiendom', text: 'Ta kontakt med advokat hos Legalis for hjelp med nabotvister, tomtefestesaker, saker etter plan- og bygningsloven, sameietvister og spørsmål om servitutter.' },
  { slug: 'eiendomsoverdragelse', group: 'bolig', title: 'Eiendomsoverdragelse og oppgjørsoppdrag', text: 'Vi bistår i oppgjørsoppdrag hvor kjøper og selger har funnet hverandre på forhånd, og trenger bistand til å fullføre boligsalget og -kjøpet.' },
  { slug: 'kjopsrett', group: 'okonomi', title: 'Kjøpsrett', text: 'Få hjelp fra advokat i forbindelse med kjøp eller salg av bil, båt, motorsykkel (MC), bobil, campingvogn eller andre varer og tjenester.' },
  { slug: 'skatt', group: 'okonomi', title: 'Skatt', text: 'Advokatfirmaet Legalis bistår privatpersoner i spørsmål om personbeskatning.' },
  { slug: 'konkurs-privat', group: 'okonomi', title: 'Konkurs og tvangsavvikling', text: 'Legalis tilbyr juridisk bistand i forbindelse med gjeldsforhandling og gjeldsordning, vurdering av insolvens, konkurs og personlig ansvar.' },
  { slug: 'arbeidsrett', group: 'arbeid', title: 'Arbeidsrett', text: 'Trenger du advokat som er spesialist på arbeidsrett? Ta kontakt med Legalis for en innledende vurdering av din sak.' },
  { slug: 'personskade-og-trygd', group: 'arbeid', title: 'Personskade og trygd', text: 'Advokatene hos Legalis bistår blant annet i saker som gjelder avslag på ytelser fra NAV, pasientskader, trafikkskader, voldsoffererstatning, ulykkesskader og yrkesskader.' },
  { slug: 'tvistelosning', group: 'tvist', title: 'Tvisteløsning og prosedyre', text: 'Advokatfirmaet Legalis bistår med å løse tvister – både ved mekling, i klagenemnder, forliksråd og i domstolene.' },
  { slug: 'utenrettslig-mekling', group: 'tvist', title: 'Utenrettslig mekling', text: 'Vurderer du advokatbistand i en fastlåst konflikt? Mekling søker å hjelpe partene ut av konflikten, og vil ofte være raskere og rimeligere enn en domstolsbehandling.' },
  { slug: 'strafferett', group: 'tvist', title: 'Strafferett', text: 'Ta kontakt med advokat hos Legalis dersom du trenger forsvarer eller bistandsadvokat i straffesak.' },
  { slug: 'utlendingsrett', group: 'utlending', title: 'Utlendingsrett', text: 'Advokatfirmaet Legalis hjelper deg i spørsmål om familiegjenforening, statsborgerskap, tilbakekall, utvisning og andre saker som gjelder utlendingsrett.' },
];

export const bedriftAreas = [
  'Markedsføring og immaterialrett',
  'Personvern, GDPR og compliance',
  'Kontraktsrett',
  'Arbeidsrett bedrift',
  'Selskapsrett',
  'Skatt og avgift',
  'Eiendom og entreprise',
  'Konkurs og tvangsavvikling',
];

export const prices = {
  privat: {
    note: 'Prisene er inkl. mva.',
    rows: [
      { role: 'Advokatfullmektig', price: 'Kr 2 750' },
      { role: 'Advokat', price: 'Kr 3 075' },
      { role: 'Senioradvokat / partner', price: 'Kr 3 275' },
    ],
  },
  bedrift: {
    note: 'Prisene er eks. mva.',
    rows: [
      { role: 'Advokatfullmektig', price: 'Kr 2 670 – 3 320' },
      { role: 'Advokat', price: 'Kr 3 020 – 4 050' },
      { role: 'Senioradvokat / partner', price: 'Kr 3 300 – 4 500' },
    ],
  },
};

export const articles = [
  { cat: 'Utlendingsrett', title: 'Arbeidsinnvandring til Norge fra utenfor EØS-området', author: 'Ole-Martin Gurandsrud', text: 'Skal du ansette eller jobbe i Norge fra land utenfor EU/EØS? Les vår guide om krav til faglært, relevanskravet, tidlig arbeidsstart og søknadsprosessen hos UDI.' },
  { cat: 'Utlendingsrett', title: 'Utvisning av tredjelandsborgere og EØS-borgere', author: 'Ole-Martin Gurandsrud', text: 'Har du fått forhåndsvarsel om utvisning fra Norge? Her forklarer vi når UDI kan utvise, og hva som kan få betydning i saken.' },
  { cat: 'Utlendingsrett', title: 'Oppholdstillatelse til selvstendig næringsdrivende i Norge', author: 'Ole-Martin Gurandsrud', text: 'Vil du starte egen virksomhet i Norge, men er statsborger i et land utenfor EU/EØS? Her forklarer vi kravene til faglært kompetanse, virksomhetens økonomi og selvstendighet.' },
];
