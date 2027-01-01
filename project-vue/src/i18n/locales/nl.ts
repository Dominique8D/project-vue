export default {
  app: {
    brand: {
      name: 'HumblePiano',
      humble: 'Humble',
      piano: 'Piano',
    },
    nav: {
      home: 'Home',
      intro: 'Intro',
      label: 'Hoofdnavigatie',
    },
    languageLabel: 'Taal',
    languageEnglish: 'Engels',
    languageDutch: 'Nederlands',
    theme: {
      dark: 'Schakel over naar donkere modus',
      light: 'Schakel over naar lichte modus',
    },
  },
  intro: {
    title: 'Welkom bij HumblePiano',
    message: 'Een plek voor muziek.',
  },
  home: {
    tagline: 'Laat de muziek beginnen.',
  },
  piano: {
    title: 'Piano',
    instruction: 'Tik of klik op een pianotoets om te spelen.',
    keyLabel: 'Pianotoets {note}',
    unsupported: 'Web Audio wordt niet ondersteund door deze browser.',
  },
} as const
