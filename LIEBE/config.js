/**
 * ============================================================================
 *  OUR STORY, STILL UNFOLDING ♡ — PERSONAL CONFIGURATION
 * ============================================================================
 *  Edit ONLY this file to personalise your website!
 *  You don't need to touch index.html, styles.css, or script.js.
 *
 *  Tip: Keep quotes ("...") intact around each piece of text.
 *  Tip: Use \n inside a string for a gentle line break if you'd like.
 */

window.LOVE_LETTER_CONFIG = {
  // --------------------------------------------------------------------------
  // 1. INTRO & MIDNIGHT UNLOCK SETTINGS
  // --------------------------------------------------------------------------
  siteTitle: "Our Story, Still Unfolding ♡",
  subtitle:
    "Every little memory brought us here. Every tomorrow holds another chapter.",

  intro: {
    eyebrow: "For someone unforgettable",
    ctaLabel: "Open our 2026 scrapbook →",
    midnightReachedLabel:
      "A new year has begun · January 1, 2027 (IST) — every chapter of our year is waiting below.",
  },

  // Exact target moment in Asia/Kolkata (IST, UTC+05:30).
  // "+05:30" guarantees this unlocks at 12:00 AM IST regardless of the
  // visitor's device timezone.
  unlockAtISO: "2027-01-01T00:00:00+05:30",
  unlockLabel: "January 1, 2027 · 12:00 AM IST",

  // Set to true ONLY if you want to temporarily preview the unlocked site
  // before midnight. Remember to set this back to false before sharing!
  // (You can also visit index.html?preview=open or ?preview=midnight)
  previewUnlocked: false,

  countdown: {
    eyebrow: "For someone unforgettable",
    heading: "Our Story, Still Unfolding ♡",
    subtext: "A little surprise, just for you. Open at midnight.",
    unlockingMessage: "Happy New Year, my love...",
  },

  // --------------------------------------------------------------------------
  // 2. 2026 SCRAPBOOK (12 MONTHLY PAGES + FINAL PAGE)
  // --------------------------------------------------------------------------
  // Add real photographs inside "assets/photos/" and fill any `src` path below
  // (for example: "assets/photos/oct-mall.jpg"). Leave `src: ""` to show the
  // clean, clearly labelled empty photo frame until you're ready.
  scrapbook2026: {
    eyebrow: "2026 Memory Book",
    heading: "Our Little Story – 2026 ♡",
    subtitle: "12 months. Countless little moments. One beautiful story.",
    chapterFooterText: "Another little chapter completed. ♡",
    turnPageLabel: "Turn the page →",
    months: [
      {
        id: "january",
        shortLabel: "Jan",
        month: "JANUARY",
        emoji: "🌱",
        title: "Where It All Began",
        visualTheme: "january",
        themeColor: "cream",
        notes: [
          {
            label: "Memory 01",
            tone: "cream",
            text: "Our first meeting! We met through our English speaking exam preparation. Back then, we were just two people preparing for an exam, not knowing what was waiting ahead.",
          },
          {
            label: "Memory 02",
            tone: "pink",
            text: "A simple beginning, but a memory that eventually became the first page of our story. ♡",
          },
        ],
        photos: [
          {
            placeholder: "[JAN_PHOTO]",
            label: "Where it all began",
            src: "",
            alt: "January memory photo placeholder",
          },
        ],
        reminder:
          "Every beautiful story begins somewhere. What matters is how gently we treat its beginning.",
      },
      {
        id: "february",
        shortLabel: "Feb",
        month: "FEBRUARY",
        emoji: "💌",
        title: "The First Message",
        visualTheme: "february",
        themeColor: "pink",
        notes: [
          {
            label: "Memory 01",
            tone: "pink",
            text: "I found your number and finally messaged you. That little decision started our conversations.",
          },
          {
            label: "Memory 02",
            tone: "lavender",
            text: "You passed your exam, while I didn't. Even though our results were different, we continued talking and getting to know each other.",
          },
        ],
        photos: [
          {
            placeholder: "[FEB_PHOTO]",
            label: "Our first messages",
            src: "",
            alt: "February memory photo placeholder",
          },
        ],
        reminder:
          "Sometimes, a little message becomes the beginning of something truly meaningful.",
      },
      {
        id: "march",
        shortLabel: "Mar",
        month: "MARCH",
        emoji: "🌸",
        title: "When Conversations Became Special",
        visualTheme: "march",
        themeColor: "lavender",
        notes: [
          {
            label: "Memory 01",
            tone: "yellow",
            text: "We started sharing German vocabulary every day, and you helped me prepare for my speaking exam.",
          },
          {
            label: "March 10",
            tone: "pink",
            text: "March 10 — Our daily phone calls began! You also introduced me to Goblin and Crash Landing on You. I still remember watching Crash Landing on You on the train and telling you about it.",
          },
          {
            label: "Memory 03",
            tone: "lavender",
            text: "You shared your NORKA interview experience and your dream of teaching at an institute. I loved listening to your plans and experiences.",
          },
        ],
        photos: [
          {
            placeholder: "[MAR_PHOTO]",
            label: "March memories",
            src: "",
            alt: "March memory photo placeholder",
          },
        ],
        reminder:
          "Never underestimate the power of listening. Sometimes, giving someone your time is one of the sweetest ways to show love.",
      },
      {
        id: "april",
        shortLabel: "Apr",
        month: "APRIL",
        emoji: "🌷",
        title: "Two New Beginnings",
        visualTheme: "april",
        themeColor: "yellow",
        notes: [
          {
            label: "April 18 & 20",
            tone: "cream",
            text: "April 18 — My speaking exam. April 20 — Your first teaching day! Two important beginnings around almost the same time.",
          },
          {
            label: "Memory 02",
            tone: "pink",
            text: "I was disappointed after my speaking exam, especially about my speaking performance. But your voice messages gave me confidence and helped me feel better.",
          },
          {
            label: "Memory 03",
            tone: "yellow",
            text: "You also shared your new agency processing journey with me. I remember feeling genuinely happy and hopeful for you.",
          },
        ],
        photos: [
          {
            placeholder: "[APR_PHOTO]",
            label: "Two new beginnings",
            src: "",
            alt: "April memory photo placeholder",
          },
        ],
        reminder:
          "On difficult days, let's remember to encourage each other, celebrate small victories and never make each other feel alone.",
      },
      {
        id: "may",
        shortLabel: "May",
        month: "MAY",
        emoji: "🌙",
        title: "Little Things Worth Remembering",
        visualTheme: "may",
        themeColor: "lavender",
        notes: [
          {
            label: "Memory 01",
            tone: "cream",
            text: "We talked about the election results, shared our thoughts, and even exchanged CVs while preparing our own professional journeys.",
          },
          {
            label: "Eid & Perunnal",
            tone: "lavender",
            text: "Eid Mubarak and Perunnal memories! I shared my Perunnal dress story, and you shared it on your Instagram story. Of course, I took a screenshot. I wanted to keep that little moment.",
          },
          {
            label: "Memory 03",
            tone: "pink",
            text: "After a long time, I got to see your photograph again. Seeing that picture made me genuinely happy. I saved that story as a memory.",
          },
        ],
        photos: [
          {
            placeholder: "[MAY_STORY_PHOTO]",
            label: "Saved story moment",
            src: "",
            alt: "May Instagram story photo placeholder",
            style: "story",
          },
        ],
        reminder:
          "Love lives in little details: remembering, noticing, listening and making someone feel appreciated.",
      },
      {
        id: "june",
        shortLabel: "Jun",
        month: "JUNE",
        emoji: "☀️",
        title: "Helping Each Other Grow",
        visualTheme: "june",
        themeColor: "yellow",
        notes: [
          {
            label: "Memory 01",
            tone: "yellow",
            text: "When I decided to prepare for a German teaching position, you helped me with plans, preparation and interview advice.",
          },
          {
            label: "Memory 02",
            tone: "cream",
            text: "I still remember your advice about my expected salary. You encouraged me not to undervalue myself and to ask for more.",
          },
          {
            label: "Memory 03",
            tone: "lavender",
            text: "It was also a month of travelling alone, preparing and taking little steps towards our individual dreams.",
          },
        ],
        photos: [
          {
            placeholder: "[JUN_PHOTO]",
            label: "Chasing dreams",
            src: "",
            alt: "June memory photo placeholder",
          },
        ],
        reminder:
          "Let's never stop growing as individuals while learning how to grow together.",
      },
      {
        id: "july",
        shortLabel: "Jul",
        month: "JULY",
        emoji: "⚽",
        title: "Little Celebrations and Little Disappointments",
        visualTheme: "july",
        themeColor: "cream",
        notes: [
          {
            label: "Match Day",
            tone: "cream",
            text: "The Argentina vs Spain match! You supported Argentina, and I supported Spain. We watched the match and had our little football rivalry. I still remember telling you that Argentina had lost!",
          },
          {
            label: "July 15",
            tone: "pink",
            text: "July 15 — Your birthday! I wished you at midnight. I had found your birthday in your CV and wanted to make that little midnight surprise. 🎂",
          },
          {
            label: "Memory 03",
            tone: "yellow",
            text: "My own agency processing didn't work out as I hoped. I felt disappointed, but you encouraged me and helped me regain confidence.",
          },
        ],
        photos: [
          {
            placeholder: "[JUL_PHOTO]",
            label: "July celebrations",
            src: "",
            alt: "July memory photo placeholder",
          },
        ],
        reminder:
          "Not every day will be perfect, but we can always choose patience, understanding and kindness.",
      },
      {
        id: "august",
        shortLabel: "Aug",
        month: "AUGUST",
        emoji: "🌻",
        title: "A Journey I Will Never Forget",
        visualTheme: "august",
        themeColor: "yellow",
        notes: [
          {
            label: "Memory 01",
            tone: "cream",
            text: "We both started exploring another agency and shared our CVs and details. Around this time, I also started working at a pharmacy.",
          },
          {
            label: "Onam",
            tone: "yellow",
            text: "Onam memories! I shared my celebrations and experiences with you. Even the little details of our festivals became conversations.",
          },
          {
            label: "That Night",
            tone: "lavender",
            text: "That night, I travelled around one and a half hours on my scooter to your city after you shared your madrasa location. I couldn't meet you properly, but you saw me. And honestly, that alone made me incredibly happy.",
          },
        ],
        photos: [
          {
            placeholder: "[AUG_PHOTO]",
            label: "A night to remember",
            src: "",
            alt: "August memory photo placeholder",
          },
        ],
        reminder:
          "Distance may make meetings less frequent, but thoughtful words and consistent care can keep two hearts close.",
      },
      {
        id: "september",
        shortLabel: "Sep",
        month: "SEPTEMBER",
        emoji: "🍃",
        title: "Understanding Each Other",
        visualTheme: "september",
        themeColor: "cream",
        notes: [
          {
            label: "Memory 01",
            tone: "lavender",
            text: "We talked about movies, including the new Nivin Pauly movie, and shared our opinions. You also told me about your interests in dancing and singing.",
          },
          {
            label: "Memory 02",
            tone: "cream",
            text: "You shared something important about life: we cannot always be 100% certain about everything that will happen. I appreciated your way of thinking and understood you a little more.",
          },
          {
            label: "September 29",
            tone: "pink",
            text: "September 29 — We met again after our first January meeting! You were with your sister, and I was with my friend. I was so excited that I could hardly speak properly.",
          },
        ],
        photos: [
          {
            placeholder: "[SEP_PHOTO_1]",
            label: "September 29",
            src: "",
            alt: "September Polaroid photo placeholder 1",
          },
          {
            placeholder: "[SEP_PHOTO_2]",
            label: "Meeting again",
            src: "",
            alt: "September Polaroid photo placeholder 2",
          },
        ],
        reminder:
          "We don't have to agree on everything. We just need to respect each other's thoughts and understand each other with kindness.",
      },
      {
        id: "october",
        shortLabel: "Oct",
        month: "OCTOBER",
        emoji: "🍂",
        title: "My October Girl",
        visualTheme: "october",
        themeColor: "pink",
        notes: [
          {
            label: "October 1",
            tone: "yellow",
            text: "October 1 — Our agency processing officially started. We were moving forward with our plans and working towards our Germany dream.",
          },
          {
            label: "October 12",
            tone: "cream",
            text: "October 12 — Our Market City Mall meeting! We talked, walked, shared food and spent quality time together. I still remember how special that day felt. And I remember the little gifts I brought you.",
          },
          {
            label: "October 31",
            tone: "pink",
            text: "October 31 — The day I opened my heart to you. I gave you a white flower and told you about my feelings. Maybe the October theory really was right. My October girl. 🤍",
          },
        ],
        photos: [
          {
            placeholder: "[OCT_MALL_PHOTO]",
            label: "Market City Mall · Oct 12",
            src: "",
            alt: "Market City Mall meeting photo placeholder",
          },
        ],
        reminder: "",
      },
      {
        id: "november",
        shortLabel: "Nov",
        month: "NOVEMBER",
        emoji: "🤍",
        title: "The Month of Yes",
        visualTheme: "november",
        themeColor: "cream",
        notes: [
          {
            label: "November 7",
            tone: "pink",
            text: "November 7 — You sent me the picture of the white flower and your beautiful YES. I don't think I can properly explain how happy I felt at that moment.",
          },
          {
            label: "November 9",
            tone: "lavender",
            text: "November 9 — You explained Lovely Runner to me, and I genuinely enjoyed listening to every little detail.",
          },
          {
            label: "November 27",
            tone: "cream",
            text: "November 27 — Another beautiful meeting. We shared songs, you sang for me, and I sang for you too. A memory I want to keep close.",
          },
        ],
        photos: [
          {
            placeholder: "[NOV_FLOWER_PHOTO]",
            label: "The white flower · Nov 7",
            src: "",
            alt: "November white flower photo placeholder",
          },
        ],
        reminder:
          "Let's make our relationship a safe place where both of us can be ourselves, speak freely and feel appreciated.",
      },
      {
        id: "december",
        shortLabel: "Dec",
        month: "DECEMBER",
        emoji: "✨",
        title: "A Beautiful Ending, A New Beginning",
        visualTheme: "december",
        themeColor: "lavender",
        notes: [
          {
            label: "Memory 01",
            tone: "lavender",
            text: "Our daily video calls became a beautiful part of our routine. We prepared together, shared questions, discussed our plans and learned more about each other.",
          },
          {
            label: "Memory 02",
            tone: "yellow",
            text: "We asked each other so many questions, understood each other's thoughts and shared more about our dreams, feelings and lives.",
          },
          {
            label: "Memory 03",
            tone: "pink",
            text: "We met again, took beautiful photographs and created more memories. Looking back, I'm grateful for all the little things that brought us here.",
          },
        ],
        photos: [
          {
            placeholder: "[DEC_PHOTO_1]",
            label: "December memories",
            src: "",
            alt: "December shared photo placeholder 1",
          },
          {
            placeholder: "[DEC_PHOTO_2]",
            label: "Ending 2026 together",
            src: "",
            alt: "December shared photo placeholder 2",
          },
        ],
        reminder:
          "Another year together is not just about making memories. It's about becoming better people while caring for each other.",
      },
    ],
    finalPage: {
      eyebrow: "Chapter 12 Complete",
      heading: "Look How Far We've Come...",
      paragraphs: [
        "From a simple meeting and a little message to daily conversations, shared dreams, difficult days, encouragement, laughter and beautiful memories.",
        "We didn't know what January had started. But every month gave us another little reason to appreciate this journey.",
        "And now, here we are, entering another year with so many dreams ahead.",
      ],
      closingLine:
        "Thank you for being one of the most beautiful parts of my 2026. ♡",
      nextSectionLabel: "A few quiet reminders for us ↓",
    },
  },

  // --------------------------------------------------------------------------
  // 3. RELATIONSHIP REMINDERS SECTION
  // --------------------------------------------------------------------------
  reminders: {
    eyebrow: "Reflections for Us",
    heading: "Little Things I Hope We Never Forget ♡",
    items: [
      {
        tone: "cream",
        text: "Let's always communicate, even when something is difficult to explain.",
      },
      {
        tone: "pink",
        text: "Let's listen to understand, not just to reply.",
      },
      {
        tone: "lavender",
        text: "Let's respect each other's dreams, personal space and individual growth.",
      },
      {
        tone: "yellow",
        text: "Let's take care of ourselves so we can continue caring for each other.",
      },
      {
        tone: "pink",
        text: "Let's never allow small misunderstandings to become bigger than our love and respect.",
      },
      {
        tone: "cream",
        text: "Let's keep appreciating the little things, even when they become part of our everyday routine.",
      },
    ],
    transitionText: "2026 gave us memories. Now, let's open another chapter...",
    transitionButton: "Read My 2027 Letter ♡",
  },

  // --------------------------------------------------------------------------
  // 4. EXISTING MAIN ENVELOPE EXPERIENCE (PRESERVED)
  // --------------------------------------------------------------------------
  envelope: {
    heading: "To someone who made my 2026 more beautiful...",
    subtext:
      "There's something I've wanted to tell you as we begin another year together.",
    buttonLabel: "Open your letter ♡",
    sealMonogram: "2027",
    replayLabel: "Replay the envelope",
  },

  // --------------------------------------------------------------------------
  // 5. EXISTING LOVE LETTER SECTION (PRESERVED VERBATIM)
  // --------------------------------------------------------------------------
  // Replace each placeholder below with your own heartfelt words.
  // Tip: Leave a paragraph as "" if you want fewer paragraphs, or add more
  // strings to the paragraphs array if your letter grows longer!
  letter: {
    dateLabel: "January 1, 2027 · Just after midnight",
    salutation: "[LETTER_TITLE]",
    paragraphs: [
      "[LETTER_PARAGRAPH_1]",
      "[LETTER_PARAGRAPH_2]",
      "[LETTER_PARAGRAPH_3]",
      "[LETTER_PARAGRAPH_4]",
    ],
    closing: "[LETTER_CLOSING]",
    signature: "[MY_NAME]",
  },

  // --------------------------------------------------------------------------
  // 6. EXISTING POLAROID MEMORIES SECTION (PRESERVED)
  // --------------------------------------------------------------------------
  memories: {
    eyebrow: "Scrapbook",
    heading: "Little Moments, Big Memories",
    items: [
      {
        id: "memory-1",
        placeholder: "[OUR_PHOTO_1]",
        src: "", // e.g. "assets/photos/memory-1.jpg"
        alt: "Our first memory together",
        caption: "[MEMORY_CAPTION_1]",
        date: "2026",
        featured: false,
      },
      {
        id: "memory-2",
        placeholder: "[OUR_PHOTO_2]",
        src: "", // e.g. "assets/photos/memory-2.jpg"
        alt: "A quiet moment we shared",
        caption: "[MEMORY_CAPTION_2]",
        date: "2026",
        featured: false,
      },
      {
        id: "memory-favourite",
        placeholder: "[MY_FAVOURITE_PHOTO]",
        src: "", // e.g. "assets/photos/favourite.jpg"
        alt: "My favourite photograph of us",
        caption: "[MEMORY_CAPTION_5]",
        date: "My favourite ♡",
        featured: true,
      },
      {
        id: "memory-3",
        placeholder: "[OUR_PHOTO_3]",
        src: "", // e.g. "assets/photos/memory-3.jpg"
        alt: "A memory that makes me smile",
        caption: "[MEMORY_CAPTION_3]",
        date: "2026",
        featured: false,
      },
      {
        id: "memory-4",
        placeholder: "[OUR_PHOTO_4]",
        src: "", // e.g. "assets/photos/memory-4.jpg"
        alt: "Another moment from our year",
        caption: "[MEMORY_CAPTION_4]",
        date: "2026",
        featured: false,
      },
    ],
  },

  // --------------------------------------------------------------------------
  // 7. EXISTING OUR FUTURE — 2027 (PRESERVED)
  // --------------------------------------------------------------------------
  future: {
    eyebrow: "Looking ahead",
    heading: "A New Chapter, Together",
    year: "2027",
    introNote: "Growing side by side, one quiet season at a time.",
    entries: [
      {
        number: "01",
        label: "Our 2027 Dreams",
        text: "[OUR_2027_DREAMS]",
      },
      {
        number: "02",
        label: "A Horizon We Share",
        text: "[OUR_GERMANY_DREAM]",
      },
      {
        number: "03",
        label: "Our Promise",
        text: "[OUR_RELATIONSHIP_PROMISE]",
      },
      {
        number: "04",
        label: "Looking Forward",
        text: "[OUR_FUTURE_MESSAGE]",
      },
    ],
  },

  // --------------------------------------------------------------------------
  // 8. BACKGROUND MUSIC (OPTIONAL — NEVER AUTOPLAYS)
  // --------------------------------------------------------------------------
  music: {
    src: "", // e.g. "assets/audio/our-song.mp3"
    title: "Our Song",
    playLabel: "Play music",
    pauseLabel: "Pause music",
    missingHint: "Add an audio file to assets/audio/ and set music.src in config.js",
  },

  // --------------------------------------------------------------------------
  // 9. EXISTING FINAL ENDING (PRESERVED)
  // --------------------------------------------------------------------------
  ending: {
    personalMessage: "[FINAL_PERSONAL_MESSAGE]",
    headline: "Happy New Year, my favourite person. ♡",
    signoffPrefix: "With love,",
    signature: "[MY_NAME]",
    backToTopLabel: "Read from the beginning",
  },
};
