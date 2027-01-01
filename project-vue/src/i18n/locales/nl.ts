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
    title: 'Welkom bij HumblePiano',
    subtitle: 'Probeer de piano gerust uit en veel plezier.',
  },
  piano: {
    title: 'Klik op de pianotoetsen om te beginnen met spelen',
    keyLabel: 'Pianotoets {note}',
    unsupported: 'Web Audio wordt niet ondersteund door deze browser.',
  },
  gospelCTA: {
    bubble: 'Wil je weten wat écht belangrijk is?',
    buttonLabel: 'Open de uitnodiging',
    closeButton: 'Bericht sluiten',
    referencesLabel: 'Bijbelverwijzingen',
    invitation: {
      title: 'Wist je dat God van JOU houdt?',
      description:
        'God houdt zoveel van jou dat Hij Zijn eniggeboren Zoon heeft gegeven, zodat iedereen die in Hem gelooft eeuwig leven kan ontvangen. Misschien heb je nooit echt stilgestaan bij wat dat voor jou betekent. Mag ik je iets bijzonders vertellen?',
      primaryButton: 'Ja, vertel me meer!',
      secondaryButton: 'Misschien later',
    },
    message: {
      prayerInvitation: 'Wil jij Jezus aannemen als jouw Heer en Redder?',
      primaryButton: 'Ja, ik wil dit gebed bidden!',
      secondaryButton: 'Terug',
    },
    prayer: {
      completedButton: 'Ik heb dit gebed gebeden',
      backButton: 'Terug',
    },
    completion: {
      title: 'Een nieuw begin!',
      description:
        'Heb je dit gebed oprecht vanuit je hart gebeden? Wat geweldig! Dit mag het begin zijn van jouw wandel met Jezus.',
      encouragement:
        'Leer Hem kennen door de Bijbel te lezen, dagelijks met Hem te praten en een gemeente te zoeken waar Jezus centraal staat.',
      primaryButton: 'Sluiten',
    },
  },
} as const
