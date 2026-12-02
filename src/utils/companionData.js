export const COMPANION_SCALE_MIN = 0.5;
export const COMPANION_SCALE_MAX = 2.0;
export const COMPANION_SCALE_STEP = 0.15;
export const COMPANION_BASE_SIZE = 176;

export const COMPANION_SIZE_PRESETS = [
  { label: 'Small', scale: 0.75 },
  { label: 'Normal', scale: 1.0 },
  { label: 'Large', scale: 1.4 },
  { label: 'Giant', scale: 1.75 },
];

export const clampCompanionScale = (value) => {
  const num = Number(value);
  if (!Number.isFinite(num)) return 1;
  return Math.round(Math.min(COMPANION_SCALE_MAX, Math.max(COMPANION_SCALE_MIN, num)) * 100) / 100;
};

export const COMPANIONS = {
  cat1: {
    id: 'cat1',
    name: 'Mochi',
    title: 'The Ecstatic Cottage Cat',
    image: './assets/animals/cat1.png',
    originalImage: './assets/animals/cat1.jpg',
    description: 'The expressive cream-coloured cat with a joyful, screaming open mouth. Pure unadulterated cottage chaos and loud cheerleading!',
    themeColor: 'lavender',
    quotes: {
      idle: [
        'MEEEEEEOOOOWWW! What are we studying next?! 🐱',
        'Sitting on your virtual desk... do not move the cursor! 🌸',
        'I am cheering for you with my whole entire mouth open! 📢',
        'Have you taken a sip of water or herbal tea yet? 🍵',
      ],
      happy: [
        'YAAAAAY! YOU ARE DOING SO GOOD! ✨🐾',
        'The garden flowers are smiling at your focus today! 🌻',
        'A whole 50 XP in our pockets! We are unstoppable!',
      ],
      sleepy: [
        '*cat yawn that shows all teeth* So sleepy... warm sunbeam spot... 💤',
        'Even hard workers need cozy cat naps under quilts ☁️',
      ],
      reminder: [
        'HEY! HEY LOOK AT YOUR TASKS! YOU GOT THIS! 📢🌸',
        'Don\'t forget your scheduled study session today!',
      ],
      celebration: [
        'AAAAAAAAAAAAAAA CONGRATS! TASK FINISHED! 🎉🎊',
        '*screams happily in cottagecore harmony* 🌟✨',
      ],
      urgent: [
        'MEEEEOOWWW! You have overdue tasks! Don\'t let the duck get you! 🚨',
        'Quick, finish a task before the knife chick arrives! 🙀',
      ],
    },
  },
  bananacat: {
    id: 'bananacat',
    name: 'Peel',
    title: 'The Banana Cottage Cat',
    image: './assets/animals/bananacat.png',
    originalImage: './assets/animals/bananacat.jpg',
    description: 'The iconic cat snugly nestled inside a ripe yellow banana suit. Emotional, determined, and sweet as banana bread.',
    themeColor: 'butter',
    quotes: {
      idle: [
        'I am a banana. A productive, cozy banana cat. 🍌',
        'Soft banana hugs for your study session 💛',
        'Potassium and persistence will get us through any bug! 💻',
        'Is it time for a sweet snack break yet? 🍯',
      ],
      happy: [
        'Happy banana wiggles! You completed that task! 🍌✨',
        'We are thriving in this lavender garden!',
      ],
      sleepy: [
        'Curled up inside my peel... so warm and cozy 🌙',
        'Rainy days are best for banana naps 🌧️',
      ],
      reminder: [
        'Gentle banana tap: Remember your today\'s goals! ⏰',
        'Let\'s take on one small task right now, okay?',
      ],
      celebration: [
        'BANANA VICTORY DANCE! Woohoo! 🥳🍌💛',
        'Look at your XP bar climb! You\'re incredible!',
      ],
      urgent: [
        '*crying banana face* Please finish your tasks, they\'ve been sitting there for days! 😿🍌',
        'The duck with the knife is glaring at us... help! ⚠️',
      ],
    },
  },
  capybara: {
    id: 'capybara',
    name: 'Barnaby',
    title: 'The Zen Pixel Capybara',
    image: './assets/animals/capybara.png',
    originalImage: './assets/animals/capybara.jpg',
    description: 'The grounded, pixel-art brown capybara. Master of equanimity, warm yuzu baths, and unwavering productivity peace.',
    themeColor: 'sage',
    quotes: {
      idle: [
        'Okay I pull up. Step by step, line by line. 🌿',
        'Deep breath in. Hold the focus. Exhale the stress. 🍃',
        'The capybara does not rush, yet everything is accomplished. 🪵',
        'A warm cup of matcha and steady progress. Perfect day. 🍵',
      ],
      happy: [
        '*zen nod of deep respect* Excellent work. 🌾',
        'Our garden flourishes under patient care.',
      ],
      sleepy: [
        'Rest is part of the work. Floating calmly in hot springs... ♨️',
        'Raindrops on warm stones. Rest your eyes.',
      ],
      reminder: [
        'A mindful reminder: check your today\'s tasks. ⏳',
        'Consistent effort creates calm mastery.',
      ],
      celebration: [
        'A monumental milestone. Barnaby is deeply proud. 🏅✨',
        'Leveling up with tranquility and grace.',
      ],
      urgent: [
        'Even my zen patience is tested... you haven\'t completed a task in days. 🤨',
        'The chick has unsheathed its blade. You should probably study. 🔪',
      ],
    },
  },
  duck: {
    id: 'duck',
    name: 'Sir Quacks-a-Lot',
    title: 'The Enforcer Chick (With Knife)',
    image: './assets/animals/duck.png',
    originalImage: './assets/animals/duck.jpg',
    description: 'The cute yellow chick holding a shiny kitchen knife. Your ultimate accountability officer when you ignore tasks for 3 to 4 days!',
    themeColor: 'blush',
    quotes: {
      idle: [
        'I\'m just casually holding this knife... no pressure! 🐥🔪',
        'Are tasks being done? Or do I need to inspect your screen? 🔎',
        'Cute on the outside. Ruthless productivity enforcer on the inside. 🐣',
        'Don\'t mistake my small yellow fluff for leniency! ⚔️',
      ],
      happy: [
        '*puts knife in sheath* You did your work! Good human. 🐥💖',
        'I shall spare you for another productive day! ✨',
      ],
      sleepy: [
        'Even enforcers rest... keeping one eye open on your todo list 💤🔪',
      ],
      reminder: [
        'TASK ALERT! *taps screen with knife handle* 🔪⏰',
        'You have immediate tasks on your plate. Chop chop!',
      ],
      celebration: [
        'TASK EXECUTED! Literally! +50 XP! 🗡️🎉',
        'Knife-flipping trick in celebration! Clean slice through the backlog!',
      ],
      urgent: [
        'YOU HAVE IGNORED YOUR TASKS FOR 3+ DAYS! DON\'T MAKE ME USE THIS! 🔪🐥😡',
        'I AM TIRED OF ASKING NICELY. OPEN YOUR CODE AND STUDY! ⚔️⚡',
        'LOOK AT THIS KNIFE. LOOK AT YOUR OVERDUE TASKS. DO THE MATH! 🔪💥',
        'Procrastination ends TODAY or the knife comes out! 🐥🔥',
      ],
    },
  },
};
