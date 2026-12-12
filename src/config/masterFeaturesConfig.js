/**
 * ============================================================================
 * SANTHUU'S MAGICAL FRIENDSHIP UNIVERSE — MASTER FEATURES CONFIG
 * ============================================================================
 * All editable messages, 8-question compatibility test, fight history
 * placeholders, and interactive world content live here.
 */

export const masterFeaturesConfig = {
  // 1. Hug Machine
  hugMessages: [
    'Sending you the biggest virtual hug! 🧸💗',
    'Your bestie is always cheering for you! ✨',
    'A little hug for my favourite human! 🫂💕',
    'You deserve unlimited happiness! 🌸💖',
  ],

  // 2. Bestie Fortune Cookie
  fortunePredictions: [
    'Fortune: You will laugh at something completely stupid with your bestie within 24 hours! 😂🥠',
    'Fortune: Unlimited iced coffee and zero stress are heading your way! ☕✨',
    'Fortune: Your bestie is about to send you 14 memes in a row. Prepare yourself! 📱🎀',
    'Fortune: Main-character energy detected! Today belongs to Santhuuu! 👑💖',
    'Fortune: A spontaneous snack run is written in the stars! 🍓🌟',
  ],

  // 3. Bestie Vending Machine
  vendingCategories: {
    Compliment: [
      'You have the prettiest smile and the warmest heart, Santhuuu! 💖',
      '10/10 iconic aura, 10/10 bestie, 100/10 human! ✨',
      'Everything feels brighter the moment you walk into the room! 🌸',
    ],
    'Funny Message': [
      'Warning: Too much cuteness detected. Please share some cake immediately! 🎂😂',
      'Official diagnosis: 100% addicted to annoying your bestie! 🎀',
      'You are legally required to smile right now. Bestie orders! ⚖️💗',
    ],
    'Friendship Reminder': [
      'No matter how busy life gets, you always have a permanent spot in my heart! 🫂',
      'Even after 100 silly arguments, you are still my forever person! 💜',
      'You never have to go through anything alone—I am always right here! 🌷',
    ],
    'Secret Surprise': [
      '🎁 VIP Voucher: Redeemable for 1 free ice cream / coffee date anytime! ☕🍦',
      '🌟 Secret Note: You are genuinely one of the best things in my life!',
      '🦋 Bonus Magic: Sending you 1,000 extra birthday sparkles! ✨',
    ],
  },

  // 4. Love Mailbox
  mailboxEnvelopes: [
    {
      id: 'env-1',
      color: '#FFD6E7',
      label: 'Open When You Smile 😊',
      title: 'Keep Glowing, Santhuuu! 🌸',
      message:
        'Your smile is literally contagious. Whenever you feel happy, know that your bestie is smiling right along with you!',
    },
    {
      id: 'env-2',
      color: '#DCC6F5',
      label: 'Open When You Need a Hug 🫂',
      title: 'A Warm Lavender Hug 💜',
      message:
        'Close your eyes for two seconds and imagine the biggest bestie hug ever. Whatever is stressing you out, we will get through it together!',
    },
    {
      id: 'env-3',
      color: '#D8EDFF',
      label: 'Open For A Silly Laugh 😂',
      title: 'Certified Bestie Chaos 🎀',
      message:
        'Remember: we share one braincell and somehow it still works! Thank you for every single crazy laugh we have shared.',
    },
    {
      id: 'env-4',
      color: '#FFF8F0',
      label: 'Open On Your Birthday 🎂',
      title: 'Happy Birthday, Queen! 👑',
      message:
        'May this year bring you gentle mornings, unforgettable adventures, and every dream in your heart coming true!',
    },
  ],

  // 5. Friendship Wishing Well
  wishingWellMessages: [
    '✨ Wish Dropped: May every dream you whisper come true this year, Santhuuu! 🌸',
    '🌟 Ripple Magic: Wishing you endless peace, laughter, and cozy memories! 💜',
    '💫 Starlight Wish: May our friendship stay just as loud, silly, and loving forever! 💗',
    '🌷 Well Blessing: Good vibes, glowing skin, and unlimited happiness unlocked! ✨',
  ],

  // 6. Mood Clouds
  moodClouds: [
    {
      id: 'sad',
      label: 'Feeling Sad?',
      face: '🥺',
      tint: '#D8EDFF',
      message:
        'Heyy, no sad clouds allowed! Text your bestie right now—I am bringing virtual hugs, snacks, and terrible jokes! 🫂💙',
    },
    {
      id: 'laugh',
      label: 'Need a Laugh?',
      face: '😂',
      tint: '#FFD6E7',
      message:
        'Fun fact: We have been besties this long and still cannot keep a straight face when making eye contact in public! 😭🎀',
    },
    {
      id: 'sleepy',
      label: 'Feeling Sleepy?',
      face: '😴',
      tint: '#DCC6F5',
      message:
        'Go wrap yourself in a cozy blanket like a pastel burrito! Sweet dreams, sleepyhead! 🌙☁️',
    },
    {
      id: 'motivation',
      label: 'Need Motivation?',
      face: '💪',
      tint: '#F2EAFF',
      message:
        'You are stronger, smarter, and more capable than you realize. Your bestie believes in you 1000%! ✨👑',
    },
    {
      id: 'lucky',
      label: 'Feeling Lucky?',
      face: '🍀',
      tint: '#FFF8F0',
      message:
        'Lucky aura activated! Today you get extra good vibes, cute surprises, and main-character luck! 🌟💗',
    },
  ],

  // 7. Our Fight History (Editable Placeholders)
  fightHistory: {
    title: 'The History of Two Professional Fighters 😂',
    ending: 'We fight like enemies, but care like forever besties! 💗',
    cards: [
      {
        id: 'fight-1',
        badge: 'Chapter 1',
        title: 'Our Silly Arguments 🗯️',
        sticker: '😤',
        speech: '"No, YOU listen to me first!"',
        note: 'Placeholder: Edit with your funniest petty argument over food, plans, or literally nothing!',
      },
      {
        id: 'fight-2',
        badge: 'Chapter 2',
        title: 'Random Misunderstandings 🤷‍♀️',
        sticker: '🙃',
        speech: '"Wait... that is NOT what I meant!"',
        note: 'Placeholder: Add a classic text-message misunderstanding that turned hilarious five minutes later.',
      },
      {
        id: 'fight-3',
        badge: 'Chapter 3',
        title: 'Who Gets Angry First? 🔥',
        sticker: '😠',
        speech: '"Okay fine, whatever!" (lasts 4 minutes)',
        note: 'Placeholder: Decide who gets dramatic first—we both know it is a tie!',
      },
      {
        id: 'fight-4',
        badge: 'Chapter 4',
        title: 'Who Says Sorry First? 🥺',
        sticker: '💐',
        speech: '"Okay I am sorry... also look at this meme."',
        note: 'Placeholder: Usually solved with a funny reel, snack, or random "heyyy" text!',
      },
      {
        id: 'fight-5',
        badge: 'Chapter 5',
        title: 'Our Dramatic Moments 🎭',
        sticker: '😭',
        speech: '"I am NEVER talking to you again!" (talks 10 mins later)',
        note: 'Placeholder: Oscar-worthy drama followed by instant giggling.',
      },
      {
        id: 'fight-6',
        badge: 'Chapter 6',
        title: 'Always Besties Again 🫂',
        sticker: '💗',
        speech: '"Besties forever, no refunds!"',
        note: 'No matter how chaotic the fight, we always end up right back on the same team.',
      },
    ],
  },

  // 8. Bestie Compatibility Test (8 Editable Questions)
  compatibilityTest: {
    title: 'Bestie Compatibility Test 💗',
    questions: [
      {
        question: '1. When one of us says "Guess what?", what is the only valid reply?',
        options: ['WHAT?! Tell me right now! 👀', 'Maybe tomorrow', 'I am busy', 'Who is this?'],
        bestIndex: 0,
      },
      {
        question: '2. Our ideal hangout snack combo is:',
        options: ['Plain salad 🥗', 'Iced drinks + spicy/sweet snacks 🧋🍟', 'Raw carrots', 'Air'],
        bestIndex: 1,
      },
      {
        question: '3. How long does our "I am mad at you" phase actually last?',
        options: ['3 years', '6 months', '10 minutes max 😂', 'Until next century'],
        bestIndex: 2,
      },
      {
        question: '4. When taking a selfie together, how many tries does it take?',
        options: ['Just 1', 'At least 25 until we both look cute 📸', 'Zero', 'Only blurry ones'],
        bestIndex: 1,
      },
      {
        question: '5. If Santhuuu is having a bad day, what is the bestie protocol?',
        options: [
          'Instant pep talk + hugs + hype 🫂💗',
          'Ignore it',
          'Send a formal email',
          'Do nothing',
        ],
        bestIndex: 0,
      },
      {
        question: '6. What happens when we both start laughing in a quiet place?',
        options: [
          'We stop immediately',
          'We look away and stay serious',
          'We laugh 10x harder 😂😭',
          'We leave the country',
        ],
        bestIndex: 2,
      },
      {
        question: '7. Which aesthetic matches Santhuuu best?',
        options: ['Dark grey concrete', 'Lavender, pastel pink & fairy sparkles 🌸✨', 'Neon green', 'Beige'],
        bestIndex: 1,
      },
      {
        question: '8. Final question: Are we stuck with each other forever?',
        options: ['No', 'Maybe', 'Only on weekends', 'YES, lifetime membership ♾️🎀'],
        bestIndex: 3,
      },
    ],
    tiers: [
      {
        min: 7,
        badge: '👑 100% SOULMATE BESTIES',
        text: 'Telepathic, chaotic, and completely inseparable! You two are literally iconic! 💖',
      },
      {
        min: 4,
        badge: '✨ 95% CERTIFIED BESTIE DUO',
        text: 'A little chaotic, a lot of love, and 100% forever besties! 🌸',
      },
      {
        min: 0,
        badge: '🎀 100% ADORABLE ANYWAY',
        text: 'Rules do not apply because Santhuuu automatically gets 100% compatibility! 💕',
      },
    ],
  },

  // 10. Surprise Claw Machine
  clawPrizes: [
    { emoji: '🧸', name: 'Cuddle Teddy', message: 'You won a lifetime supply of virtual teddy hugs! 🧸💗' },
    { emoji: '🎀', name: 'Pink Ribbon', message: 'Prize: You are officially the cutest person in this room! 🎀✨' },
    { emoji: '🍓', name: 'Sweet Berry', message: 'Prize: 1 free sweet treat date with your bestie! 🍓🍦' },
    { emoji: '👑', name: 'Mini Crown', message: 'Prize: Never forget you are royalty, Santhuuu! 👑💜' },
    { emoji: '🌸', name: 'Dream Blossom', message: 'Prize: Endless good vibes & fairy-tale luck! 🌸💫' },
  ],

  // 12. Our Friendship Planet Moons
  planetMoons: [
    { id: 'm1', label: 'Moon 1', emoji: '🌙', message: 'Placeholder Moon 1: You make ordinary days feel like magic! ✨' },
    { id: 'm2', label: 'Moon 2', emoji: '🦋', message: 'Placeholder Moon 2: Thank you for every late-night laugh! 🦋' },
    { id: 'm3', label: 'Moon 3', emoji: '💗', message: 'Placeholder Moon 3: Always cheering for your biggest dreams! 💗' },
    { id: 'm4', label: 'Moon 4', emoji: '🌸', message: 'Placeholder Moon 4: Bestie energy level: 1000/10! 🌸' },
    { id: 'm5', label: 'Moon 5', emoji: '⭐', message: 'Placeholder Moon 5: Forever grateful for your kindness! ⭐' },
    { id: 'm6', label: 'Moon 6', emoji: '🎀', message: 'Placeholder Moon 6: Partners in crime in every universe! 🎀' },
  ],

  // 13. Friendship Snow Globe
  snowGlobeMessages: [
    '❄️ Snow Globe Magic: Even in the coldest winter, our friendship stays warm and sparkly! 🧸💗',
    '✨ Shaken with Love: Wishing you a year as gentle and magical as falling snow! 🌸❄️',
  ],

  // 16. Bestie Emergency Button
  emergencyMessages: [
    'Your bestie officially orders you to smile! 😊💗',
    'Sending 1000 virtual hugs! 🫂💕',
    "You are someone's favourite human! ✨",
    'Stop being dramatic and accept this virtual hug! 😂🧸',
    'No matter what happens, never forget how special you are! 🌸💜',
  ],

  // Website Ending Message
  endingMessage: {
    line1: 'Some friendships are ordinary, but ours is a whole little universe! 🌍💗',
    line2: 'Happy Birthday, Santhuuu!',
    line3: "Fights, laughter, memories and madness – here's to our forever friendship! ♾️🎀",
  },
};
