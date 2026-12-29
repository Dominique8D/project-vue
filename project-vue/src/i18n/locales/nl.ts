export default {
  app: {
    brandAlt: 'Vue-logo',
    nav: {
      home: 'Home',
      about: 'Over',
      label: 'Hoofdnavigatie',
    },
    languageLabel: 'Taal',
  },
  hello: {
    heading: 'Gelukt!',
    intro: 'Je hebt succesvol een project aangemaakt met',
    whatsNext: 'Wat nu?',
  },
  about: {
    title: 'Dit is een over-pagina',
  },
  welcome: {
    documentation: {
      heading: 'Documentatie',
      body: 'De {officialDocs} van Vue geeft je alle informatie die je nodig hebt om te beginnen.',
      officialDocs: 'officiële documentatie',
    },
    tooling: {
      heading: 'Gereedschap',
      body1:
        'Dit project wordt geserveerd en gebundeld met {vite}. De aanbevolen IDE-configuratie is {vscode} + {vueOfficial}. Als je je componenten en webpagina’s wilt testen, bekijk dan {vitest} en {cypress} / {playwright}.',
      body2: 'Meer instructies zijn beschikbaar in {readme}.',
      readme: 'README.md',
    },
    ecosystem: {
      heading: 'Ecosysteem',
      body:
        'Krijg officiële tools en bibliotheken voor je project: {pinia}, {vueRouter}, {vueTestUtils} en {devtools}. Als je meer bronnen nodig hebt, kun je een kijkje nemen bij {awesomeVue}.',
      awesomeVue: 'Awesome Vue',
    },
    community: {
      heading: 'Community',
      body:
        'Loop je vast? Stel je vraag op {vueLand} (onze officiële Discord-server) of op {stackOverflow}. Je kunt ook het officiële Bluesky-account {bluesky} of het X-account {x} volgen voor het laatste Vue-nieuws.',
      vueLand: 'Vue Land',
    },
    support: {
      heading: 'Steun Vue',
      body:
        'Als onafhankelijk project is Vue afhankelijk van steun uit de community voor zijn duurzaamheid. Je kunt ons helpen door {becomingSponsor}.',
      becomingSponsor: 'sponsor te worden',
    },
  },
} as const
