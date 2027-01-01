export default {
  app: {
    brand: {
      name: 'HumblePiano',
      humble: 'Humble',
      piano: 'Piano',
    },
    nav: {
      home: 'Home',
      blog: 'Blog',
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
  home: {
    title: 'Welcome to HumblePiano',
    subtitle: 'Feel free to try out the piano and have fun.',
  },
  blog: {
    title: 'Blog',
    emptyState: 'No posts yet. Check back soon.',
    readArticle: 'Read article',
    backToBlog: 'Back to blog',
    articleNotFound: 'Article not found',
    articleNotFoundDescription: "This article doesn't exist or may have moved.",
  },
  error: {
    title: 'Oops',
    description: 'This page is unavailable.',
    homeLink: 'Back to home',
  },
  piano: {
    keyLabel: 'Piano key {note}',
    unsupported: 'This browser does not support Web Audio.',
    audioError: 'Audio could not be started. Check your browser’s audio settings and try again.',
    previewError: 'Audio preview: Web Audio could not start.',
    tone: {
      label: 'Tone',
      warm: 'Warm',
      bright: 'Bright',
    },
    volume: {
      label: 'Volume',
      quiet: 'Quiet',
      loud: 'Loud',
    },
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
  gospelContent: {
    title: 'Did you know that God loves YOU?',
    paragraphs: [
      'Hey! Did you know that God loves you so much that He sent His only begotten Son, Jesus Christ, into this world to die for our sins?',
      'And He did that so that <strong>WE could receive forgiveness, be completely washed clean, and boldly come before our Heavenly Father again!</strong>',
      'Now, you might be thinking, <em>"Okay, that\'s great and all, but what does that have to do with me?"</em>',
      'Well, let me tell you something.',
      '<strong>God loves YOU, and He has a wonderful plan for your life!</strong>',
      "The Bible tells us in James 4:14 that our lives are like a vapor. We appear for a little while, and then we're gone.",
      "Our time here on earth is short. And when you really think about it, wouldn't you want your life to be in God's hands?",
      'God wants to guide you, help you, and walk with you as a loving Father. He wants a personal relationship with YOU!',
      "But there's one problem.",
      'The Bible tells us in Romans 3:23 that <strong>ALL of us have sinned</strong> and fall short of the glory of God.',
      "And that's exactly why Jesus came.",
      'He died on the cross for our sins and rose from the dead so that through faith in Him, we can receive forgiveness and eternal life.',
      "And here's the beautiful part.",
      'Romans 10:13 tells us that <strong>everyone who calls on the name of the Lord will be saved.</strong>',
      'And EVERYONE includes YOU!',
      'In fact, 1 Timothy 2:4 tells us that God desires all people to be saved and to come to the knowledge of the truth.',
      'So we know that God loves you, wants to save you, and desires a relationship with you.',
      '<strong>But how do you begin that relationship with God?</strong>',
      "It's actually very simple.",
      'You can come to Jesus today, confess your sins, and receive Him as your Lord and Savior.',
      "If that's what you want, I invite you to pray this prayer sincerely from your heart.",
    ],
    prayer: {
      title: 'A Prayer to Receive Jesus',
      paragraphs: [
        '<strong>Dear Lord Jesus,</strong>',
        'I come before You today.',
        'I believe that <strong>You are the Son of God</strong>, <em>You died on the cross for my sins and rose from the dead.</em>',
        '<em>Forgive me of my sins. Wash me clean and set me free.</em>',
        '<strong>Jesus, come into my heart. Today, I receive You as my Lord and Savior.</strong>',
        'Fill me with Your Holy Spirit and help me follow You.',
        'Thank You for loving me, forgiving me, and giving me eternal life through You.',
        "In Jesus' name,",
        '<strong>Amen.</strong>',
      ],
    },
    references:
      'John 3:16 · Romans 3:23 · Romans 6:23 · Romans 10:9-13 · James 4:14 · 1 Timothy 2:4',
  },
} as const
