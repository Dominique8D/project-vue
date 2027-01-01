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
      label: 'Main navigation',
    },
    languageLabel: 'Language',
    languageEnglish: 'English',
    languageDutch: 'Dutch',
    theme: {
      dark: 'Switch to dark mode',
      light: 'Switch to light mode',
    },
  },
  intro: {
    title: 'Welcome to HumblePiano',
    message: 'A little space for music.',
  },
  home: {
    title: 'Welcome to HumblePiano',
    subtitle: 'Feel free to try out the piano and have fun.',
  },
  piano: {
    keyLabel: 'Piano key {note}',
    unsupported: 'This browser does not support Web Audio.',
  },
} as const
