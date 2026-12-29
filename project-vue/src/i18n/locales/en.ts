export default {
  app: {
    brandAlt: 'Vue logo',
    nav: {
      home: 'Home',
      about: 'About',
      label: 'Main navigation',
    },
    languageLabel: 'Language',
  },
  hello: {
    heading: 'You did it!',
    intro: 'You’ve successfully created a project with',
    whatsNext: "What's next?",
  },
  about: {
    title: 'This is an about page',
  },
  welcome: {
    documentation: {
      heading: 'Documentation',
      body: 'Vue’s {officialDocs} provides you with all information you need to get started.',
      officialDocs: 'official documentation',
    },
    tooling: {
      heading: 'Tooling',
      body1:
        'This project is served and bundled with {vite}. The recommended IDE setup is {vscode} + {vueOfficial}. If you need to test your components and web pages, check out {vitest} and {cypress} / {playwright}.',
      body2: 'More instructions are available in {readme}.',
      readme: 'README.md',
    },
    ecosystem: {
      heading: 'Ecosystem',
      body:
        'Get official tools and libraries for your project: {pinia}, {vueRouter}, {vueTestUtils}, and {devtools}. If you need more resources, we suggest paying {awesomeVue} a visit.',
      awesomeVue: 'Awesome Vue',
    },
    community: {
      heading: 'Community',
      body:
        'Got stuck? Ask your question on {vueLand} (our official Discord server), or {stackOverflow}. You should also follow the official {bluesky} Bluesky account or the {x} X account for latest news in the Vue world.',
      vueLand: 'Vue Land',
    },
    support: {
      heading: 'Support Vue',
      body:
        'As an independent project, Vue relies on community backing for its sustainability. You can help us by {becomingSponsor}.',
      becomingSponsor: 'becoming a sponsor',
    },
  },
} as const
