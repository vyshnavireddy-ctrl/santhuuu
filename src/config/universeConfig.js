/**
 * ============================================================================
 * SANTHUUU'S MAGICAL UNIVERSE — PERSONALIZATION CONFIG
 * ============================================================================
 * Edit this file to customize names, letters, photos, captions, quiz items,
 * secret password, funny messages, and birthday music!
 */

export const universeConfig = {
  // 1. Basic Identity
  friendName: 'Santhuuu',
  websiteTitle: "Santhuuu's Magical Universe",
  senderName: 'Your Favorite Bestie 💖',

  // 1B. Password-Protected Entry Gate (Playful frontend surprise)
  passwordGate: {
    password: 'VS1613', // Exact, case-sensitive
    heading: 'A Little Surprise Awaits You, Santhuuu! 💗',
    subtitle:
      'A magical little world is waiting for you. Enter the secret password to unlock it!',
    buttonText: 'Unlock My Magical World ✨',
    successMessage: 'YAYYYY! You unlocked your magical universe! 💕',
    errorMessage: 'Oopsieee! Wrong password! Try again, birthday girl! 😂',
    emptyMessage: 'Psst! Enter the secret password first, birthday girl! 🔑',
  },

  // 2. Welcome Screen
  welcome: {
    headline: 'HEYYYY SANTHUUUU! 💗',
    subtitle: 'Welcome to your little magical universe!',
    badge: '✨ Birthday Edition V2 ✨',
    enterButtonText: 'ENTER FAIRYLAND',
  },

  // 3. Santhuuu's Magical Bloom Garden (10 Interactive Flowers)
  fairyland: {
    gardenTitle: "Santhuuu's Magical Bloom Garden 🌸",
    greetingTitle: "Santhuuu's Magical Bloom Garden 🌷",
    greetingSubtitle:
      'Tap each tiny closed bud to watch it grow and bloom, pour magic water with the watering can, or switch between Day & Night!',
    completionMessage: 'You make my world bloom, Santhuuu! 🌸💗',
    flowers: [
      {
        id: 'flower-1',
        name: 'Lavender Dream',
        petalColor: '#c8a8ff',
        petalHighlight: '#efe3ff',
        centerColor: '#ffe38f',
        message: 'May your year be softer than clouds and brighter than fairy lights! ✨',
        top: '34%',
        left: '16%',
      },
      {
        id: 'flower-2',
        name: 'Blush Rose',
        petalColor: '#ff9ec7',
        petalHighlight: '#ffd9eb',
        centerColor: '#fff2a6',
        message: 'Thank you for turning every boring day into a core memory, Santhuuu! 🎀',
        top: '30%',
        left: '38%',
      },
      {
        id: 'flower-3',
        name: 'Sky Bluebell',
        petalColor: '#9fd4ff',
        petalHighlight: '#dff1ff',
        centerColor: '#ffe699',
        message: 'Wishing you endless iced coffee, cozy laughs, and zero Monday stress! ☕🌷',
        top: '28%',
        left: '62%',
      },
      {
        id: 'flower-4',
        name: 'Moonbeam Tulip',
        petalColor: '#b89cf7',
        petalHighlight: '#e8dcff',
        centerColor: '#ffdf8e',
        message: 'You deserve every sprinkle of magic this universe has to offer! 🦋💜',
        top: '35%',
        left: '84%',
      },
      {
        id: 'flower-5',
        name: 'Sugar Blossom',
        petalColor: '#ffaad4',
        petalHighlight: '#ffe5f3',
        centerColor: '#fff5b8',
        message: 'No matter how old we get, you will always be my forever favorite person! 💗',
        top: '54%',
        left: '25%',
      },
      {
        id: 'flower-6',
        name: 'Fairy Peony',
        petalColor: '#f48ec0',
        petalHighlight: '#ffd6eb',
        centerColor: '#ffe89e',
        message: 'Your smile literally fixes bad days in 0.5 seconds flat! 🌸✨',
        top: '52%',
        left: '50%',
      },
      {
        id: 'flower-7',
        name: 'Lilac Starflower',
        petalColor: '#cfaeff',
        petalHighlight: '#f2e8ff',
        centerColor: '#ffd97d',
        message: 'Bestie forecast: 100% chance of giggles, cute outfits & main-character glow! 👑',
        top: '55%',
        left: '75%',
      },
      {
        id: 'flower-8',
        name: 'Pastel Daisy',
        petalColor: '#ffc6e0',
        petalHighlight: '#fff0f7',
        centerColor: '#ffd166',
        message: 'Every single adventure is 1000x better just because you are in it! 🌈💖',
        top: '76%',
        left: '18%',
      },
      {
        id: 'flower-9',
        name: 'Dewdrop Lily',
        petalColor: '#a8d8ff',
        petalHighlight: '#e6f4ff',
        centerColor: '#ffe89e',
        message: 'Thank you for always listening, hyping me up, and being pure sunshine! ☀️💜',
        top: '78%',
        left: '50%',
      },
      {
        id: 'flower-10',
        name: 'Velvet Cosmos',
        petalColor: '#d98de0',
        petalHighlight: '#f7dcfa',
        centerColor: '#fff2a6',
        message: 'Forever grateful the universe made us best friends, Santhuuu! 🎀💕',
        top: '76%',
        left: '82%',
      },
    ],
  },

  // 4. Memory Museum — Your 6 real bestie photos & cute quotes!
  memories: [
    {
      id: 'mem-1',
      src: './photos/bestie-1.jpg',
      caption: 'Twinning in Crimson & Sunshine ❤️✨',
      date: 'Festive Glow',
      sticker: '👑',
      rotation: -4,
      note: 'Matching smiles, matching festive vibes, and zero chill when we’re together—basically certified bestie royalty! 💖',
    },
    {
      id: 'mem-2',
      src: './photos/bestie-2.jpg',
      caption: 'Purple Night Glow & Forever Smiles 💜🌙',
      date: 'Starlight Evening',
      sticker: '🦋',
      rotation: 3.5,
      note: 'Even the night sky couldn’t outshine our smiles! My favorite lavender memory with my favorite human. ✨',
    },
    {
      id: 'mem-3',
      src: './photos/bestie-3.jpg',
      caption: 'Festive Sparkles & Bestie Chaos 🌸🎉',
      date: 'Celebration Era',
      sticker: '🎀',
      rotation: -2.5,
      note: 'Wherever the celebration is, we bring our own extra dose of laughter, selfies, and pure main-character energy! 💫',
    },
    {
      id: 'mem-4',
      src: './photos/bestie-4.jpg',
      caption: 'Campus Diaries & Bestie Lanyards 🎓💗',
      date: 'College Memories',
      sticker: '☕',
      rotation: 4.5,
      note: 'From busy campus days to fest chaos, everything is 1000x sweeter when my bestie is right beside me! 🌷',
    },
    {
      id: 'mem-5',
      src: './photos/bestie-5.jpg',
      caption: 'Starry Night & Palm-Leaf Selfies 🌴⭐',
      date: 'Night Walk Magic',
      sticker: '⭐',
      rotation: -3.5,
      note: 'Proof that every random night walk turns into a core memory the second we hit the camera button! 📸💜',
    },
    {
      id: 'mem-6',
      src: './photos/bestie-6.jpg',
      caption: 'Cute Whiskers, Bubbles & Giggles 🐻🫧',
      date: 'Forever Silly',
      sticker: '💖',
      rotation: 2,
      note: 'Zero seriousness, 100% adorable! No matter how grown up we get, we’ll always be this silly together! 😂💕',
    },
  ],

  // 5. Friendship Quiz (5 Sample Questions)
  quiz: {
    title: 'How Iconic Is Our Bestie Bond?',
    questions: [
      {
        question: 'What is our #1 emergency hangout plan when life gets chaotic?',
        options: [
          'Iced drinks, snacks & a 3-hour gossip debrief ☕',
          'Silent meditation in a library 🤫',
          'Running a surprise 10K marathon 🏃‍♀️',
          'Doing taxes together for fun 📊',
        ],
        correctIndex: 0,
        reaction: 'Obviously snacks + debrief, nothing beats bestie therapy!',
      },
      {
        question: 'What happens the exact second we make eye contact in public?',
        options: [
          'Serious polite nodding',
          'Instant telepathic giggling fit 😂',
          'We pretend we are strangers',
          'We start reciting Shakespeare',
        ],
        correctIndex: 1,
        reaction: 'One look and the seriousness completely evaporates!',
      },
      {
        question: 'What is Santhuuu’s official superpower?',
        options: [
          'Turning every moment sparkly & iconic ✨',
          'Parallel parking blindfolded',
          'Never checking her phone',
          'Hating cute things (impossible)',
        ],
        correctIndex: 0,
        reaction: '100% pure main-character fairy energy!',
      },
      {
        question: 'When one of us says "I have tea," how fast must the other reply?',
        options: [
          '3 to 5 business days',
          'Next lunar eclipse',
          'Within 0.002 seconds ⚡',
          'Carrier pigeon only',
        ],
        correctIndex: 2,
        reaction: 'Immediate drop-everything priority status!',
      },
      {
        question: 'How long is this friendship contract valid for?',
        options: [
          'Until next Tuesday',
          'One season only',
          '99-year trial period',
          'Forever, non-refundable & endlessly renewed 💜',
        ],
        correctIndex: 3,
        reaction: 'Lifetime VIP pass locked in forever!',
      },
    ],
    resultMessages: [
      {
        minScore: 5,
        badge: '👑 CERTIFIED SOUL-SISTERS',
        title: '5/5 — Telepathic Bestie Legends!',
        message:
          'You basically share one braincell and it is sparkling in pastel pink! Absolute perfection!',
      },
      {
        minScore: 3,
        badge: '✨ CERTIFIED CHAOTIC DUO',
        title: 'Solid Bestie Royalty!',
        message:
          'You passed with flying glitter! Now go claim an iced treat as your official prize!',
      },
      {
        minScore: 0,
        badge: '🎀 ADORABLE BESTIE',
        title: 'Still 100% Iconic!',
        message:
          'Score does not even matter because Santhuuu automatically wins every round by being cute!',
      },
    ],
  },

  // 6. Random Funny Message Generator
  funnyMessages: [
    'Breaking News: Santhuuu officially rated 11/10 by the Council of Fairies & Iced Coffee Enthusiasts. 🧚‍♀️☕',
    'Reminder: You are legally required to eat extra cake today because it is birthday law. 🎂⚖️',
    'Fun fact: Every time Santhuuu smiles, a pastel butterfly gets sparkly wings. 🦋✨',
    'Bestie Forecast: 100% chance of main-character energy, cute outfits, and zero bad vibes today. 🌸💖',
    'Alert: Your crown slipped slightly—just kidding, it stays glued on with glitter! 👑🎀',
    'Scientific study confirms hanging out with Santhuuu cures 99.9% of boring days. 🧪💜',
    'Plot twist: You are not getting older, you are simply leveling up your fairy sparkle tier. 🌟🧚',
  ],

  // 7. Secret Garden (Playful frontend surprise — editable password!)
  secretGarden: {
    password: 'santhuuu', // Change this to whatever cute inside-joke password you want!
    hint: 'Hint: It is the birthday queen’s name in lowercase (santhuuu) 🌸',
    lockedTitle: 'The Whispering Secret Garden 🌿',
    lockedSubtitle:
      'Only the true owner of this magical universe knows the secret bloom word.',
    unlockedTitle: 'Secret Garden Unlocked! 🌷✨',
    secretNote:
      'Psst, Santhuuu! Behind all the jokes, sparkles, and cute chaos, I just want you to know how deeply grateful I am to have you in my life. Thank you for every moment you listened, cheered me on, and made ordinary days shine. Never stop being your magical, radiant self!',
    secretPromise: 'Forever in your corner — no matter what chapter comes next. 💜',
  },

  // 8. Birthday Surprise & Heartfelt Birthday Letter
  birthdaySurprise: {
    headline: 'HAPPY BIRTHDAY SANTHUUUU! 🎂',
    wishPrompt: 'Close your eyes, make the biggest wish, and tap the magic wand!',
    wishGrantedMessage:
      '✨ Wish sent to the stars! May every single dream in your heart come true this year, Santhuuu! 🌠',
    giftHint: 'Tap the 3D pastel gift box to unwrap your birthday letter & photo 🎁',
    specialPhoto: {
      src: './photos/birthday-gift-photo.jpg',
      caption: 'Forever Birthday Glow, Santhuuu 🎂💖',
      note: 'Swap specialPhoto.src in src/config/universeConfig.js with your favorite portrait together!',
    },
    birthdayLetter: {
      title: 'To My Dearest Santhuuu 💌',
      paragraphs: [
        'Happy, happiest birthday to the girl who brings warmth, laughter, and fairy-tale magic everywhere she goes!',
        'From the tiniest inside jokes to the biggest life moments, having you as my best friend is honestly one of the sweetest gifts in the universe.',
        'I hope this new year brings you gentle mornings, unforgettable adventures, dreams turning real, and reasons to smile until your cheeks hurt.',
      ],
      closing: 'With all my love and endless sparkles,',
      signature: 'Your Best Friend Forever 💖🎀',
    },
  },

  // 8B. Memory Constellation (Heart-shaped sky star quotes — all editable!)
  constellationMemories: [
    {
      id: 'star-1',
      title: 'The Day We Clicked Instantly ✨',
      date: 'Starlight Origin',
      story:
        'From our very first laugh together, the whole sky felt brighter. Bestie chemistry: 1000/10!',
      x: 50,
      y: 35,
      emoji: '💫',
    },
    {
      id: 'star-2',
      title: 'Iced Coffee & Chaotic Debriefs ☕',
      date: 'Golden Afternoon',
      story:
        'Turning a quick 15-minute catch-up into a 4-hour storytelling marathon every single time.',
      x: 30,
      y: 23,
      emoji: '🦋',
    },
    {
      id: 'star-3',
      title: '2 AM Giggle Therapy 🌙',
      date: 'Midnight Constellation',
      story:
        'Late-night voice notes, silly screenshots, and laughing until our ribs literally hurt.',
      x: 20,
      y: 48,
      emoji: '🌸',
    },
    {
      id: 'star-4',
      title: 'Always In Each Other’s Corner 💜',
      date: 'Unbreakable Star',
      story:
        'Through every high and low, you have been my safest place and loudest cheerleader.',
      x: 50,
      y: 78,
      emoji: '💖',
    },
    {
      id: 'star-5',
      title: 'Spontaneous Adventures 🌈',
      date: 'Weekend Magic',
      story:
        'No matter where we go, every random errand turns into a main-character movie scene.',
      x: 80,
      y: 48,
      emoji: '🎀',
    },
    {
      id: 'star-6',
      title: 'Forever & Always Birthday Wish 🎂',
      date: 'Next Chapter',
      story:
        'Here is to a million more stars, dreams coming true, and celebrating you forever!',
      x: 70,
      y: 23,
      emoji: '🌟',
    },
  ],

  // 9. Bestie OS Mini-Apps Content
  bestieOS: {
    loveNotes: [
      'You are literally sunshine wrapped in lavender aesthetic! ☀️💜',
      'Reminder: Drink water, stay iconic, and let nobody dim your sparkle! 💧✨',
      'Whenever you doubt yourself, remember how proud I am of you! 🎀',
      'Bestie status: Still obsessed with our friendship after all this time! 💗',
    ],
    secretFolderClues: [
      '📁 Folder: Top_Secret_Birthday_Plans',
      '✨ Step 1: Make Santhuuu smile today',
      '🔑 Secret Garden Key: Try typing "santhuuu"',
      '🎂 Status: 100% Certified Magical',
    ],
  },

  // 10. Floating Music Player (Replace with any .mp3 in `public/audio/`!)
  music: {
    title: 'Fairyland Music Box',
    artist: 'Birthday Lullaby ✨',
    audioSrc: './audio/birthday-melody.wav',
  },
};
