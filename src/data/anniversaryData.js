/**
 * ============================================================================
 *  OUR ANNIVERSARY SCRAPBOOK — EASY CUSTOMIZATION FILE
 * ============================================================================
 *  Edit anything inside this file to personalize your website!
 *  - Replace [Add ...] placeholders with your real dates, captions, and stories.
 *  - All 36 photos from your folder are already linked as ./photos/memory-01.jpeg
 *    through ./photos/memory-36.jpeg.
 *  - To add new photos later, drop them into `public/photos/` and add an entry
 *    to `galleryPhotos` below.
 *  - To use your own background song, place an MP3 at `public/music/our-song.mp3`
 *    and set `customAudioSrc: './music/our-song.mp3'` below.
 * ============================================================================
 */

export const siteConfig = {
  themeTitle: 'From Enemies to My Forever Person ❤️',
  anniversaryMonth: 12, // December
  anniversaryDay: 18, // 18th
  targetCountdownISO: '2026-12-18T00:00:00',
  partnerName: 'Dhaya',
  partnerPetName: 'Pondati',
  yourSignature: 'Forever Yours ❤️',

  welcome: {
    eyebrow: 'December 18 • For Dhaya, My Pondati',
    heading: 'Hey, My Favourite Person ❤️',
    subtitle: 'I made a little something for us, Pondati...',
    buttonText: 'Open Our World 💌',
  },

  hero: {
    badge: 'December 18 • For Dhaya (My Pondati)',
    headingBefore: 'From Enemies to ',
    headingHighlight: 'My Forever Person',
    lead: 'Every laugh, every little fight, every late-night talk, and every photograph of you, Dhaya — my Pondati — saved in one place, just for you.',
    featuredPhotoIds: ['memory-01', 'memory-08', 'memory-15', 'memory-24', 'memory-36'],
  },

  music: {
    trackTitle: 'Eppadi Vandhaayo',
    trackSubtitle: 'Our Song ❤️',
    // Drop your favorite MP3 into public/music/our-song.mp3 and change null to './music/our-song.mp3'
    customAudioSrc: './music/our-song.mp3',
  },
};

export const timelineChapters = [
  {
    id: 'chapter-1',
    chapterNumber: 'Chapter 01',
    title: 'Started as Enemies 😈',
    emoji: '😈',
    date: '',
    memory:
      'A journey that began with misunderstandings and a bad first impression, but slowly turned into a beautiful friendship through SIH conversations.',
    captionNote: '“Funny how the person who tested my patience the most ended up stealing my heart.”',
    photos: [
      {
        src: './photos/memory-31.jpeg',
        caption: 'Matching Outfit ❤️',
        date: '[Add Date]',
      },
      {
        src: './photos/memory-20.jpeg',
        caption: 'You are taller than me 😂❤️',
        date: '[Add Date]',
      },
    ],
  },
  {
    id: 'chapter-2',
    chapterNumber: 'Chapter 02',
    title: 'Then Became Friends 🤝',
    emoji: '🤝',
    date: '',
    memory:
      'The library became our little corner of happiness, where our conversations grew longer, our bond grew stronger, and we slowly became closer. 📚❤️',
    captionNote: '“Somewhere between eye-rolls and shared laughs, you became my favourite person to talk to.”',
    photos: [
      {
        src: './photos/memory-03.jpeg',
        caption: 'Studying in library 📚❤️',
        date: '[Add Date]',
      },
      {
        src: './photos/memory-04.jpeg',
        caption: 'Not studying and using Snapchat 😂❤️',
        date: '[Add Date]',
      },
    ],
  },
  {
    id: 'chapter-3',
    chapterNumber: 'Chapter 03',
    title: 'Turned Into Best Friends 🫂',
    emoji: '🫂',
    date: '',
    memory:
      'One question changed everything: "Can we become best friends?" And from that moment, we became each other\'s favourite person and best friends for life.',
    captionNote: '“You became my comfort zone, my 2 AM call, and the only person who truly gets me.”',
    photos: [
      {
        src: './photos/memory-05.jpeg',
        caption: 'Cutie ❤️',
        date: '[Add Date]',
      },
      {
        src: './photos/memory-06.jpeg',
        caption: 'First movie together 🎬❤️',
        date: '[Add Date]',
      },
    ],
  },
  {
    id: 'chapter-4',
    chapterNumber: 'Chapter 04',
    title: 'And Then You Became My Life ❤️',
    emoji: '❤️',
    date: '',
    memory:
      'One unexpected Perinbam bus journey, one unforgettable question — "Do you love me?" — and a friendship that turned into a love story. Finally, you became mine.',
    captionNote: '“I didn’t just fall in love with you — I fell in love with my best friend.”',
    photos: [
      {
        src: './photos/memory-06.jpeg',
        caption: 'First movie together 🎬❤️',
        date: 'Dec 18',
      },
      {
        src: './photos/memory-36.jpeg',
        caption: 'Made my birthday the best one ❤️',
        date: 'Dec 18',
      },
    ],
  },
];

export const galleryCategories = [
  'All Memories',
  'Chapter Highlights',
  'Date Days',
  'Candid & Funny',
  'Little Moments',
  'Forever Favourites',
];

const memoryCategoriesCycle = [
  'Chapter Highlights',
  'Date Days',
  'Candid & Funny',
  'Little Moments',
  'Forever Favourites',
];

const sampleCaptions = [
  '[Add caption — e.g., Still my favourite smile]',
  '[Add caption — e.g., Caught in our own little world]',
  '[Add caption — e.g., Pure happiness in one frame]',
  '[Add caption — e.g., That day I couldn’t stop laughing]',
  '[Add caption — e.g., Always looking at you like this]',
  '[Add caption — e.g., A memory I replay in my head]',
];

const tilts = [-2.4, 1.8, -1.5, 2.2, -1.9, 1.4, -0.8, 2.1];

const customCaptions = {
  'memory-03': 'Studying in library 📚❤️',
  'memory-04': 'Not studying and using Snapchat 😂❤️',
  'memory-05': 'Cutie ❤️',
  'memory-06': 'First movie together 🎬❤️',
  'memory-09': 'Just me and you in the beach ❤️',
  'memory-10': 'Vandalur Zoo Date 🐾❤️',
  'memory-13': 'Stunning in blue 💙❤️',
  'memory-15': 'Sneaky photos we take 📸❤️',
  'memory-16': 'Those eyes ✨❤️',
  'memory-17': 'Dying seeing those eyes ❤️',
  'memory-16': 'Those eyes ✨❤️',
  'memory-17': 'Dying seeing those eyes ❤️',
  'memory-20': 'You are taller than me 😂❤️',
  'memory-23': 'Waiting for food 🍔❤️',
  'memory-24': 'Looking gorgeous in Pink 🌸❤️',
  'memory-27': 'Eating in canteen 🍽️❤️',
  'memory-28': 'Stunning in modern ✨❤️',
  'memory-31': 'Matching Outfit ❤️',
  'memory-32': 'Just wow 🫠❤️',
  'memory-36': 'Made my birthday the best one ❤️',
  'memory-37': 'Making Her Birthday Special 🎂❤️',
  'memory-38': 'Just wow 🫠🫠',
  'memory-39': 'That smile after eating 🥰😘',
  'memory-40': 'Movie date 🎬❤️',
  'memory-41': 'All started this day ❤️',
  'memory-42': 'With you in EA mall ❤️',
  'memory-43': 'Hoping to get a family like this ❤️',
};

const customCategories = {
  'memory-38': 'Forever Favourites',
  'memory-40': 'Date Days',
  'memory-43': 'Forever Favourites',
};

/**
 * All 36 photos from your folder are automatically included below!
 * Feel free to customize any caption, date, category, or storyNote.
 */
export const galleryPhotos = Array.from({ length: 43 }, (_, index) => {
  const num = String(index + 1).padStart(2, '0');
  const id = `memory-${num}`;
  return {
    id,
    src: `./photos/${id}.jpeg`,
    caption: customCaptions[id] || sampleCaptions[index % sampleCaptions.length],
    date: 'Our Memory ❤️',
    category: customCategories[id] || memoryCategoriesCycle[index % memoryCategoriesCycle.length],
    storyNote:
      'One of those little moments with you, Pondati, that I never want to lose — saved right here in our scrapbook forever.',
    tilt: tilts[index % tilts.length],
  };
}).filter((photo) => !['memory-02', 'memory-12', 'memory-33'].includes(photo.id));

export const specialMoments = [
  {
    id: 'first-convo',
    label: '01 • The Spark',
    title: 'Our first conversation',
    date: 'Where it all began',
    photo: './photos/memory-09.jpeg',
    memory:
      'From a bad first impression to endless SIH conversations — neither of us knew that those first few chats would quietly turn into our favourite part of every single day.',
  },
  {
    id: 'first-pic',
    label: '02 • Frame One',
    title: 'Our first picture together',
    date: 'Our very first frame',
    photo: './photos/memory-10.jpeg',
    memory:
      'The first time we stood side by side for a picture — a little shy, a little silly, and completely unaware of how many thousands of memories were still waiting for us.',
  },
  {
    id: 'funniest',
    label: '03 • Endless Laughter',
    title: 'Our funniest moments',
    date: 'Pure chaos & giggles',
    photo: './photos/memory-18.jpeg',
    memory:
      'All the goofy Snapchat filters, sneaky photos, inside jokes, and random teasing that still make us laugh until our stomachs hurt.',
  },
  {
    id: 'favourite',
    label: '04 • Pure Magic',
    title: 'Our favourite memories',
    date: 'Library, dates & bus rides',
    photo: './photos/memory-25.jpeg',
    memory:
      'Our quiet hours in the library, our Vandalur Zoo date, our first movie together, beach evenings, and that unforgettable Perinbam bus ride.',
  },
  {
    id: 'never-forget',
    label: '05 • Etched Forever',
    title: 'The moments I never want to forget',
    date: 'December 18 & always',
    photo: './photos/memory-32.jpeg',
    memory:
      'The way you looked at me when you asked "Can we become best friends?" and then "Do you love me?" — every second with you, Pondati, is etched in my heart.',
  },
];

export const loveLetter = {
  eyebrow: 'Sealed With Love',
  envelopeHint: 'Tap the wax seal to open your letter',
  salutation: 'My Dearest Dhaya (Pondati),',
  dateLabel: 'December 18',
  paragraphs: [
    'It still makes me smile when I think about how we started — two people with misunderstandings and a bad first impression who somehow turned SIH conversations into the most beautiful friendship.',
    'From those quiet library talks to becoming best friends, and then that unexpected Perinbam bus journey where you asked "Do you love me?" — you didn’t just become my partner, you became my home.',
    'Thank you for every laugh, every sneaky photo, every birthday you made unforgettable, and for choosing me every day. Here’s to us, Pondati, and to every December 18th still ahead of us.',
  ],
  signoff: 'With all my heart, always,\nYours Forever ❤️',
};

export const specialReasons = [
  {
    id: 1,
    tag: 'Reason 01',
    icon: '😈',
    reason: 'Even when we started as "enemies," nobody ever matched my energy like you did.',
  },
  {
    id: 2,
    tag: 'Reason 02',
    icon: '✨',
    reason: 'The way your eyes light up when you smile at me — it fixes my worst days.',
  },
  {
    id: 3,
    tag: 'Reason 03',
    icon: '🫂',
    reason: 'Being with you feels like coming home after the longest day, Pondati.',
  },
  {
    id: 4,
    tag: 'Reason 04',
    icon: '😂',
    reason: 'You still make me laugh harder than anyone else on this planet.',
  },
  {
    id: 5,
    tag: 'Reason 05',
    icon: '🤍',
    reason: 'You noticed all the quiet little things about me that nobody else ever caught.',
  },
  {
    id: 6,
    tag: 'Reason 06',
    icon: '🌙',
    reason: 'Every ordinary bus ride, library hour, or evening turns into magic with you.',
  },
  {
    id: 7,
    tag: 'Reason 07',
    icon: '💌',
    reason: 'You’re my best friend first, and my greatest love story second.',
  },
  {
    id: 8,
    tag: 'Reason 08',
    icon: '❤️',
    reason: 'Because no matter what life brings, I’d still choose you in every lifetime, Dhaya.',
  },
];

export const finalSurprise = {
  quote:
    'Started as enemies, became friends, turned into best friends, and somehow became my entire life. ❤️',
  message:
    "Here's to us, to every memory we've made, and to all the memories waiting for us. I choose you, always. ❤️",
};
