export interface GospelContent {
  title: string
  paragraphs: readonly string[]
  prayer: {
    title: string
    paragraphs: readonly string[]
  }
  references: string
}

export const gospelContent: Record<'en' | 'nl', GospelContent> = {
  nl: {
    title: 'Wist je dat God van JOU houdt?',
    paragraphs: [
      'Hey! Wist je dat God zoveel van jou houdt dat Hij Zijn eniggeboren Zoon, Jezus Christus, naar deze wereld heeft gestuurd om voor onze zonden te sterven?',
      'En dat deed Hij zodat <strong>WIJ vergeving kunnen ontvangen, helemaal schoongewassen kunnen worden en weer met vrijmoedigheid tot onze hemelse Vader kunnen komen!</strong>',
      'Misschien denk je nu: <em>"Ja, heel mooi allemaal, maar wat moet ik hiermee?"</em>',
      'Nou, laat me je iets vertellen.',
      '<strong>God houdt van JOU en heeft een prachtig plan voor jouw leven!</strong>',
      'De Bijbel vertelt ons in Jakobus 4:14 dat ons leven als een damp is. Het verschijnt voor een korte tijd en verdwijnt daarna weer.',
      'Ons leven hier op aarde is dus maar kort. En als je erover nadenkt, wil je toch niets liever dan dat jouw leven in Gods handen ligt?',
      'God wil je leiden, je helpen en bij je zijn als een liefdevolle Vader. Hij wil een persoonlijke relatie met jou!',
      'Maar er is één probleem.',
      'De Bijbel zegt in Romeinen 3:23 dat we <strong>ALLEMAAL gezondigd hebben</strong> en daardoor tekortschieten aan de heerlijkheid van God.',
      'En dat is precies waarom Jezus naar deze wereld kwam.',
      'Hij stierf aan het kruis voor onze zonden en stond op uit de dood, zodat wij door geloof in Hem vergeving en eeuwig leven kunnen ontvangen.',
      'En weet je wat zo mooi is?',
      'De Bijbel zegt in Romeinen 10:13:',
      '<strong>"Want ieder die de Naam van de Heere zal aanroepen, zal zalig worden."</strong>',
      'En met IEDER wordt ook JIJ bedoeld!',
      'Sterker nog, in 1 Timotheüs 2:4 lezen we dat God wil dat alle mensen gered worden en tot kennis van de waarheid komen.',
      'Dus we weten dat God van je houdt, dat Hij je wil redden en dat Hij een relatie met je wil.',
      "<strong>Maar hoe begin je zo'n relatie met God?</strong>",
      'Nou, dat is eigenlijk heel eenvoudig.',
      'Je mag vandaag nog tot Jezus komen, je zonden belijden en Hem aannemen als jouw Heer en Redder.',
      'Als jij dat wilt, wil ik je uitnodigen om het volgende gebed oprecht vanuit je hart te bidden.',
    ],
    prayer: {
      title: 'Een gebed om Jezus aan te nemen',
      paragraphs: [
        '<strong>Lieve Heer Jezus,</strong>',
        'Ik kom vandaag tot U.',
        'Ik geloof dat <strong>U de Zoon van God bent</strong>, <em>dat U voor mijn zonden aan het kruis bent gestorven en weer bent opgestaan uit de dood.</em>',
        '<em>Vergeef mij mijn zonden. Was mij schoon en maak mij vrij.</em>',
        '<strong>Jezus, kom in mijn hart. Ik neem U vandaag aan als mijn Heer en Redder.</strong>',
        'Vul mij met Uw Heilige Geest en help mij om U te volgen.',
        'Dank U dat U van mij houdt, dat U mij vergeeft en dat ik door U eeuwig leven mag ontvangen.',
        "In Jezus' Naam,",
        '<strong>Amen.</strong>',
      ],
    },
    references:
      'Johannes 3:16 · Romeinen 3:23 · Romeinen 6:23 · Romeinen 10:9-13 · Jakobus 4:14 · 1 Timotheüs 2:4',
  },
  en: {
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
}
