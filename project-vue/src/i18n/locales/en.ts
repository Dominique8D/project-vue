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
  gospelCTA: {
    bubble: "Do you want to know what's really important?",
    buttonLabel: 'Open the Gospel invitation',
    closeButton: 'Close message',
    referencesLabel: 'Bible references',
    invitation: {
      title: 'Did you know that God loves YOU?',
      description:
        "God loves you so much that He gave His only begotten Son, so that everyone who believes in Him can receive eternal life. Maybe you've never really thought about what that means for you. Can I share something amazing with you?",
      primaryButton: 'Yes, tell me more!',
      secondaryButton: 'Maybe later',
    },
    message: {
      prayerInvitation: 'Would you like to receive Jesus as your Lord and Savior?',
      primaryButton: 'Yes, I want to pray this prayer!',
      secondaryButton: 'Back to the message',
    },
    prayer: {
      completedButton: "I've prayed this prayer",
      backButton: 'Back',
    },
    completion: {
      title: 'A New Beginning!',
      description:
        "Did you sincerely pray this prayer from your heart? That's wonderful! May this be the beginning of your walk with Jesus.",
      encouragement:
        'Get to know Him by reading the Bible, talking to Him daily, and finding a church where Jesus is at the center.',
      primaryButton: 'Close',
    },
  },
} as const
