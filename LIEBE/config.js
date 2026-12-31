/**
 * ============================================================================
 *  OUR STORY, STILL UNFOLDING ♡ — PERSONAL CONFIGURATION
 * ============================================================================
 *  Edit ONLY this file to personalise names, memories, letter text, photos,
 *  and music without touching index.html, styles.css, or script.js.
 *
 *  Tip: Keep quotes ("...") intact around each piece of text.
 *  Tip: Use \n inside a string for a gentle line break.
 *  Tip: Check `letter.salutation` and `ending` if you ever want to adjust
 *       the spelling of Fidha's name ("Fidha" follows F-I-D-H-A).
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

  // Keep false before sharing! (You can preview via the tiny top-right star
  // on the countdown screen, or via index.html?preview=open / ?preview=midnight)
  previewUnlocked: false,

  countdown: {
    eyebrow: "For someone unforgettable",
    heading: "Our Story, Still Unfolding ♡",
    subtext: "A little surprise, just for you. Open at midnight.",
    unlockingMessage: "Happy New Year, my love...",
  },

  // --------------------------------------------------------------------------
  // 1b. NEW YEAR 2027 WELCOME (Shown only after the countdown finishes)
  // --------------------------------------------------------------------------
  newYearWelcome: {
    heading: "Hello, 2027 ✨",
    dedication: "To my favourite person, Fidha. ♡",
    paragraphs: [
      "Another year begins, and one of the sweetest things about it is having you in my life.",
      "I hope this year brings you happiness, beautiful opportunities, confidence in your dreams and countless reasons to smile.",
      "To more conversations, little adventures, shared dreams and beautiful memories together.",
    ],
    closingLine: "Here's to another chapter of us. ♡",
    buttonLabel: "Revisit Our 2026 Memories →",
  },

  // --------------------------------------------------------------------------
  // 2. 2026 SCRAPBOOK (12 MONTHLY PAGES + FINAL PAGE)
  // --------------------------------------------------------------------------
  // Upload real photographs into the matching folders inside "assets/photos/".
  // Months with `photos: []` show NO empty photo frames.
  scrapbook2026: {
    eyebrow: "2026 Memory Book",
    heading: "Our Little Story – 2026 ♡",
    subtitle: "12 months. Countless little moments. One beautiful story.",
    chapterFooterText: "Another little chapter completed. ♡",
    turnPageLabel: "Turn the page →",
    months: [
      // JANUARY — 0 photos
      {
        id: "january",
        shortLabel: "Jan",
        month: "JANUARY",
        emoji: "🌱",
        title: "Where It All Began",
        visualTheme: "january",
        themeColor: "cream",
        noteTone: "cream",
        entries: [
          {
            text: "Our first meeting! We met through our German speaking exam preparation. Back then, we were just two people preparing for an exam, not knowing what was waiting ahead.",
          },
          {
            text: "A simple beginning, but a memory that eventually became the first page of our story. ♡",
          },
        ],
        photos: [],
        reminder:
          "Every beautiful story begins somewhere. What matters is how gently we treat its beginning.",
      },

      // FEBRUARY — 1 photo
      {
        id: "february",
        shortLabel: "Feb",
        month: "FEBRUARY",
        emoji: "💌",
        title: "The First Message",
        visualTheme: "february",
        themeColor: "pink",
        noteTone: "pink",
        entries: [
          {
            text: "I found your number and finally messaged you. That little decision became the beginning of our connection.",
          },
          {
            text: "After you passed your exam and I didn't, you offered to help me prepare for my speaking exam. Your willingness to help me, even when you had already achieved your result, was one of the first things that genuinely impressed me about your character.",
          },
        ],
        photos: [
          {
            src: "assets/photos/february/WhatsApp Image 2026-12-31 at 18.44.04.jpeg",
            filename: "WhatsApp Image 2026-12-31 at 18.44.04.jpeg",
            folder: "assets/photos/february/",
            label: "",
            alt: "February memory photograph",
          },
        ],
        reminder:
          "Sometimes, a little message becomes the beginning of something truly meaningful.",
      },

      // MARCH — 1 photo
      {
        id: "march",
        shortLabel: "Mar",
        month: "MARCH",
        emoji: "🌸",
        title: "When Conversations Became Special",
        visualTheme: "march",
        themeColor: "lavender",
        noteTone: "lavender",
        entries: [
          {
            text: "We started sharing German vocabulary every day, and you helped me prepare for my speaking exam.",
          },
          {
            date: "March 10",
            text: "Our daily phone calls began! You also introduced me to Goblin and Crash Landing on You. I still remember watching Crash Landing on You on the train and telling you about it.",
          },
          {
            text: "You shared your NORKA interview experience and your dream of teaching at an institute. I loved listening to your plans and experiences.",
          },
        ],
        photos: [
          {
            src: "assets/photos/march/WhatsApp Image 2026-12-31 at 18.46.53.jpeg",
            filename: "WhatsApp Image 2026-12-31 at 18.46.53.jpeg",
            folder: "assets/photos/march/",
            label: "",
            alt: "March memory photograph",
          },
        ],
        reminder:
          "Never underestimate the power of listening. Sometimes, giving someone your time is one of the sweetest ways to show love.",
      },

      // APRIL — 0 photos
      {
        id: "april",
        shortLabel: "Apr",
        month: "APRIL",
        emoji: "🌷",
        title: "Two New Beginnings",
        visualTheme: "april",
        themeColor: "yellow",
        noteTone: "yellow",
        entries: [
          {
            date: "April 18 & 20",
            text: "April 18 — My speaking exam. April 20 — Your first teaching day! Two important beginnings around almost the same time.",
          },
          {
            text: "I was disappointed after my speaking exam, especially about my speaking performance. But your voice messages gave me confidence and helped me feel better.",
          },
          {
            text: "You also shared your new agency processing journey with me. I remember feeling genuinely happy and hopeful for you.",
          },
        ],
        photos: [],
        reminder:
          "On difficult days, let's remember to encourage each other, celebrate small victories and never make each other feel alone.",
      },

      // MAY — 3 photos
      {
        id: "may",
        shortLabel: "May",
        month: "MAY",
        emoji: "🌙",
        title: "Little Things Worth Remembering",
        visualTheme: "may",
        themeColor: "lavender",
        noteTone: "cream",
        entries: [
          {
            text: "We talked about the election results, shared our thoughts, and even exchanged CVs while preparing our own professional journeys.",
          },
          {
            date: "Eid & Perunnal",
            text: "Eid Mubarak and Perunnal memories! I shared my Perunnal dress story, and you shared it on your Instagram story. Of course, I took a screenshot. I wanted to keep that little moment.",
          },
          {
            text: "After a long time, I got to see your photograph again. Seeing that picture made me genuinely happy. I saved that story as a memory.",
          },
        ],
        photos: [
          {
            src: "assets/photos/may/h.jpeg",
            filename: "h.jpeg",
            folder: "assets/photos/may/",
            label: "",
            alt: "May Instagram story memory",
            style: "story",
          },
          {
            src: "assets/photos/may/a.jpeg",
            filename: "a.jpeg",
            folder: "assets/photos/may/",
            label: "",
            alt: "May memory photograph 2",
          },
          {
            src: "assets/photos/may/WhatsApp Image 2026-12-31 at 19.51.00.jpeg",
            filename: "WhatsApp Image 2026-12-31 at 19.51.00.jpeg",
            folder: "assets/photos/may/",
            label: "",
            alt: "May memory photograph 3",
          },
        ],
        reminder:
          "Love lives in little details: remembering, noticing, listening and making someone feel appreciated.",
      },

      // JUNE — 0 photos
      {
        id: "june",
        shortLabel: "Jun",
        month: "JUNE",
        emoji: "☀️",
        title: "Helping Each Other Grow",
        visualTheme: "june",
        themeColor: "yellow",
        noteTone: "yellow",
        entries: [
          {
            text: "When I decided to prepare for a German teaching position, you helped me with plans, preparation and interview advice.",
          },
          {
            text: "I still remember your advice about my expected salary. You encouraged me not to undervalue myself and to ask for more.",
          },
          {
            text: "It was also a month of travelling alone, preparing and taking little steps towards our individual dreams.",
          },
        ],
        photos: [],
        reminder:
          "Let's never stop growing as individuals while learning how to grow together.",
      },

      // JULY — 1 photo
      {
        id: "july",
        shortLabel: "Jul",
        month: "JULY",
        emoji: "⚽",
        title: "Little Celebrations and Little Disappointments",
        visualTheme: "july",
        themeColor: "cream",
        noteTone: "cream",
        entries: [
          {
            text: "The Argentina vs Spain match! You supported Argentina, and I supported Spain. We watched the match and had our little football rivalry. I still remember telling you that Argentina had lost!",
          },
          {
            date: "July 15",
            text: "Your birthday! I wished you at midnight. I had found your birthday in your CV and wanted to make that little midnight surprise. 🎂",
          },
          {
            text: "My own agency processing didn't work out as I hoped. I felt disappointed, but you encouraged me and helped me regain confidence.",
          },
        ],
        photos: [
          {
            src: "assets/photos/july/WhatsApp Image 2026-12-31 at 18.55.36.jpeg",
            filename: "WhatsApp Image 2026-12-31 at 18.55.36.jpeg",
            folder: "assets/photos/july/",
            label: "",
            alt: "July memory photograph",
          },
        ],
        reminder:
          "Not every day will be perfect, but we can always choose patience, understanding and kindness.",
      },

      // AUGUST — 3 photos
      {
        id: "august",
        shortLabel: "Aug",
        month: "AUGUST",
        emoji: "🌻",
        title: "A Journey I Will Never Forget",
        visualTheme: "august",
        themeColor: "yellow",
        noteTone: "pink",
        entries: [
          {
            text: "We both started exploring another agency and shared our CVs and details. Around this time, I also started working at a pharmacy.",
          },
          {
            date: "Onam",
            text: "Onam memories! I shared my celebrations and experiences with you. Even the little details of our festivals became conversations.",
          },
          {
            date: "End of August",
            text: "Towards the end of August, I travelled around one and a half hours on my scooter to your city after you shared your madrasa location. I couldn't meet you properly, but you saw me. And honestly, that alone made me incredibly happy.",
          },
        ],
        photos: [
          {
            src: "assets/photos/august/WhatsApp Image 2026-12-31 at 19.05.07.jpeg",
            filename: "WhatsApp Image 2026-12-31 at 19.05.07.jpeg",
            folder: "assets/photos/august/",
            label: "",
            alt: "August memory photograph 1",
          },
          {
            src: "assets/photos/august/WhatsApp Image 2026-12-31 at 19.09.16.jpeg",
            filename: "WhatsApp Image 2026-12-31 at 19.09.16.jpeg",
            folder: "assets/photos/august/",
            label: "",
            alt: "August memory photograph 2",
          },
          {
            src: "assets/photos/august/WhatsApp Image 2026-12-31 at 23.18.49.jpeg",
            filename: "WhatsApp Image 2026-12-31 at 23.18.49.jpeg",
            folder: "assets/photos/august/",
            label: "",
            alt: "August memory photograph 3",
          },
        ],
        reminder:
          "Distance may make meetings less frequent, but thoughtful words and consistent care can keep two hearts close.",
      },

      // SEPTEMBER — 0 photos
      {
        id: "september",
        shortLabel: "Sep",
        month: "SEPTEMBER",
        emoji: "🍃",
        title: "Understanding Each Other",
        visualTheme: "september",
        themeColor: "cream",
        noteTone: "lavender",
        entries: [
          {
            text: "We talked about movies, including the new Nivin Pauly movie, and shared our opinions. You also told me about your interests in dancing and singing.",
          },
          {
            text: "You shared something important about life: we cannot always be 100% certain about everything that will happen. I appreciated your way of thinking and understood you a little more.",
          },
          {
            date: "September 29",
            text: "We met again after our first January meeting! You were with your sister, and I was with my friend. I was so excited that I could hardly speak properly.",
          },
        ],
        photos: [],
        reminder:
          "We don't have to agree on everything. We just need to respect each other's thoughts and understand each other with kindness.",
      },

      // OCTOBER — 3 photos (no invented reminder)
      {
        id: "october",
        shortLabel: "Oct",
        month: "OCTOBER",
        emoji: "🍂",
        title: "My October Girl",
        visualTheme: "october",
        themeColor: "pink",
        noteTone: "pink",
        entries: [
          {
            date: "October 1",
            text: "Our agency processing officially started. We were moving forward with our plans and working towards our Germany dream.",
          },
          {
            date: "October 12",
            text: "Our Market City Mall meeting! We talked, walked, shared food and spent quality time together. I still remember how special that day felt. And I remember the little gifts I brought you.",
          },
          {
            date: "October 31",
            text: "The day I opened my heart to you. I gave you a white flower and told you about my feelings. Maybe the October theory really was right. My October girl. 🤍",
          },
        ],
        photos: [
          {
            src: "assets/photos/october/WhatsApp Image 2026-12-31 at 19.13.20.jpeg",
            filename: "WhatsApp Image 2026-12-31 at 19.13.20.jpeg",
            folder: "assets/photos/october/",
            label: "",
            alt: "October memory photograph 1",
          },
          {
            src: "assets/photos/october/WhatsApp Image 2026-12-31 at 19.16.05.jpeg",
            filename: "WhatsApp Image 2026-12-31 at 19.16.05.jpeg",
            folder: "assets/photos/october/",
            label: "",
            alt: "October memory photograph 2",
          },
          {
            src: "assets/photos/october/WhatsApp Image 2026-12-31 at 19.18.55.jpeg",
            filename: "WhatsApp Image 2026-12-31 at 19.18.55.jpeg",
            folder: "assets/photos/october/",
            label: "",
            alt: "October memory photograph 3",
          },
        ],
        reminder: "",
      },

      // NOVEMBER — 1 photo
      {
        id: "november",
        shortLabel: "Nov",
        month: "NOVEMBER",
        emoji: "🤍",
        title: "The Month of Yes",
        visualTheme: "november",
        themeColor: "cream",
        noteTone: "cream",
        entries: [
          {
            date: "November 7",
            text: "You sent me the picture of the white flower and your beautiful YES. I don't think I can properly explain how happy I felt at that moment.",
          },
          {
            date: "November 9",
            text: "You explained Lovely Runner to me, and I genuinely enjoyed listening to every little detail.",
          },
          {
            date: "November 27",
            text: "Another beautiful meeting. We shared songs, you sang for me, and I sang for you too. A memory I want to keep close.",
          },
        ],
        photos: [
          {
            src: "assets/photos/november/WhatsApp Image 2026-12-31 at 19.05.07.jpeg",
            filename: "WhatsApp Image 2026-12-31 at 19.05.07.jpeg",
            folder: "assets/photos/november/",
            label: "",
            alt: "November white flower photograph",
          },
        ],
        reminder:
          "Let's make our relationship a safe place where both of us can be ourselves, speak freely and feel appreciated.",
      },

      // DECEMBER — 8 photos (special collage highlight!)
      {
        id: "december",
        shortLabel: "Dec",
        month: "DECEMBER",
        emoji: "✨",
        title: "A Beautiful Ending, A New Beginning",
        visualTheme: "december",
        themeColor: "lavender",
        noteTone: "lavender",
        layout: "featured-gallery",
        galleryCaption: "Our recent memories to close 2026 ♡",
        entries: [
          {
            text: "Our daily video calls became a beautiful part of our routine. We prepared together, shared questions, discussed our plans and learned more about each other.",
          },
          {
            text: "We asked each other so many questions, understood each other's thoughts and shared more about our dreams, feelings and lives.",
          },
          {
            text: "We met again, took beautiful photographs and created more memories. Looking back, I'm grateful for all the little things that brought us here.",
          },
        ],
        photos: [
          {
            src: "assets/photos/december/WhatsApp Image 2026-12-31 at 19.43.07.jpeg",
            filename: "WhatsApp Image 2026-12-31 at 19.43.07.jpeg",
            folder: "assets/photos/december/",
            label: "",
            alt: "December memory photograph 1",
            featured: true,
          },
          {
            src: "assets/photos/december/WhatsApp Image 2026-12-31 at 19.35.28.jpeg",
            filename: "WhatsApp Image 2026-12-31 at 19.35.28.jpeg",
            folder: "assets/photos/december/",
            label: "",
            alt: "December memory photograph 2",
            objectPosition: "center 56%",
          },
          {
            src: "assets/photos/december/WhatsApp Image 2026-12-31 at 19.35.29.jpeg",
            filename: "WhatsApp Image 2026-12-31 at 19.35.29.jpeg",
            folder: "assets/photos/december/",
            label: "",
            alt: "December memory photograph 3",
          },
          {
            src: "assets/photos/december/WhatsApp Image 2026-12-31 at 19.39.08.jpeg",
            filename: "WhatsApp Image 2026-12-31 at 19.39.08.jpeg",
            folder: "assets/photos/december/",
            label: "",
            alt: "December memory photograph 4",
          },
          {
            src: "assets/photos/december/h.jpeg",
            filename: "h.jpeg",
            folder: "assets/photos/december/",
            label: "",
            alt: "December memory photograph 5",
          },
          {
            src: "assets/photos/december/WhatsApp Image 2026-12-31 at 23.18.49.jpeg",
            filename: "WhatsApp Image 2026-12-31 at 23.18.49.jpeg",
            folder: "assets/photos/december/",
            label: "",
            alt: "December memory photograph 6",
            orientation: "landscape",
          },
          {
            src: "assets/photos/december/WhatsApp Image 2026-12-31 at 23.18.51.jpeg",
            filename: "WhatsApp Image 2026-12-31 at 23.18.51.jpeg",
            folder: "assets/photos/december/",
            label: "",
            alt: "December memory photograph 7",
          },
          {
            src: "assets/photos/december/WhatsApp Image 2026-12-31 at 23.19.25.jpeg",
            filename: "WhatsApp Image 2026-12-31 at 23.19.25.jpeg",
            folder: "assets/photos/december/",
            label: "",
            alt: "December memory photograph 8",
            objectPosition: "center 48%",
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
      nextSectionLabel: "Read My 2027 Letter ♡",
    },
  },

  // --------------------------------------------------------------------------
  // 3. ISLAMIC CLOSING — QURANIC VERSE & PERSONAL DUA
  // --------------------------------------------------------------------------
  dua: {
    eyebrow: "A Prayer for Our Journey",
    arabic:
      "وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُم مِّنْ أَنْفُسِكُمْ أَزْوَاجًا لِّتَسْكُنُوا إِلَيْهَا وَجَعَلَ بَيْنَكُم مَّوَدَّةً وَرَحْمَةً",
    reference: "Surah Ar-Rum (30:21)",
    translation:
      "And among His signs is that He created for you spouses from among yourselves so that you may find tranquillity in them, and He placed between you affection and mercy.",
    paragraphs: [
      "May Allah bless our journey, guide our hearts, strengthen our understanding and fill our future with kindness, patience, faith and happiness.",
      "May Allah make 2027 a beautiful new chapter for us, filled with blessings, meaningful opportunities and the goodness we pray for.",
      "May He guide us towards a future built on love, respect, sincerity and His mercy. Ameen. ♡",
    ],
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
  // 5. 2027 LOVE LETTER — FOR FIDHA, WITH LOVE ♡
  // --------------------------------------------------------------------------
  letter: {
    dateLabel: "January 1, 2027 · Just after midnight",
    salutation: "For Fidha, With Love ♡",
    paragraphs: [
      "What drew me to you, Fidha, wasn't just the big moments — it was the quiet maturity, kindness, and thoughtful way you carry yourself every day. I admire how honestly you care about the people around you, and how steadily you keep working toward your dreams.",
      "One thing I want to learn in 2027 is how to love you in the way you want to be loved. I want to understand what makes you feel appreciated, supported, comfortable and happy. I want to keep understanding you better, listening with patience, communicating honestly even when words are hard to find, and caring for you in the little ways that truly matter.",
      "I also want to be someone who always encourages your ambitions and supports your personal and professional growth. I love that our Germany dream is something we are building side by side — learning nursing through Ausbildung, growing in our careers, and shaping a meaningful future together, while still giving each other the space to grow as individuals.",
    ],
    sections: [
      {
        title: "A Promise for Us ♡",
        bullets: [
          "I want to choose you every day, not only on the easy days.",
          "I promise to be loyal, honest and faithful to you.",
          "I never want to betray your trust or take your feelings for granted.",
          "I want us to communicate instead of allowing misunderstandings to separate us.",
          "I want to protect the respect, trust and care we build together.",
          "I want us both to feel safe being ourselves in this relationship.",
        ],
      },
      {
        title: "A Horizon We Share ✨",
        text: "When I picture the years ahead, I see our Germany journey, learning and working in the nursing profession, cheering on each other's education and careers, exploring new places, and turning ordinary days into memories worth keeping. More than anything, I hope we keep growing together with patience, faith, respect and love.",
      },
    ],
    closing:
      "I don't know exactly what every tomorrow will bring, but I know I want to keep learning, growing and building beautiful memories with you.\n\nThank you for becoming such a meaningful part of my life. Let's make 2027 another beautiful chapter of our story.\n\nWith love,",
    signature: "Nafih Khan ♡",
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
  // 7. FINAL 2027 PAGE — OUR SHARED DREAMS, HORIZON & PROMISE
  // --------------------------------------------------------------------------
  future: {
    eyebrow: "Looking ahead",
    heading: "A New Chapter, Together",
    year: "2027",
    introNote:
      "We choose each other every day, keep our promises, stay loyal, support each other's dreams and continue growing together.",
    entries: [
      {
        number: "01",
        label: "2027 Dreams",
        text: "To learn how to care for each other even better, celebrate small milestones, keep growing individually, and fill another year with honest conversations and gentle memories.",
      },
      {
        number: "02",
        label: "Our Horizon",
        text: "Our Germany dream — moving step by step toward nursing Ausbildung, building our careers, exploring new places, and supporting each other's education along the way.",
      },
      {
        number: "03",
        label: "Our Promise",
        text: "To stay loyal, honest, and faithful, communicate with kindness instead of letting small misunderstandings grow, and protect the trust, respect, and safety we share.",
      },
      {
        number: "04",
        label: "Looking Forward",
        text: "Quiet routines, late-night talks, proud days, ordinary walks, and new beginnings — facing whatever 2027 brings with patience, faith, and steady care.",
      },
      {
        number: "05",
        label: "With Love",
        text: "We choose each other every day, keep our promises, stay loyal, support each other's dreams and continue growing together. For Fidha, always — Nafih Khan. ♡",
        featured: true,
      },
    ],
  },

  // --------------------------------------------------------------------------
  // 8. BACKGROUND MUSIC PLAYLIST (OPTIONAL — NEVER AUTOPLAYS)
  // --------------------------------------------------------------------------
  // Plays tracks in exact order and repeats from the first after the last song.
  // Desired 5-song order:
  //   1. Until I Found You – Stephen Sanchez   (ready)
  //   2. Iktara – Wake Up Sid                  (add assets/music/iktara.mp3 & uncomment)
  //   3. A Song From Fidha ♡                   (ready — original recording)
  //   4. Can't Help Falling in Love – Elvis    (ready)
  //   5. Hawayein – Jab Harry Met Sejal        (add assets/music/hawayein.mp3 & uncomment)
  music: {
    playlist: [
      {
        title: "Until I Found You",
        artist: "Stephen Sanchez",
        src: "assets/music/until-i-found-you.mp3",
      },
      // {
      //   title: "Iktara",
      //   artist: "Wake Up Sid",
      //   src: "assets/music/iktara.mp3",
      // },
      {
        title: "A Song From Fidha ♡",
        artist: "",
        src: "assets/music/WhatsApp Audio 2026-12-31 at 23.25.33.ogg",
        special: true,
      },
      {
        title: "Can't Help Falling in Love",
        artist: "Elvis Presley",
        src: "assets/music/cant-help-falling-in-love.mp3",
      },
      // {
      //   title: "Hawayein",
      //   artist: "Jab Harry Met Sejal",
      //   src: "assets/music/hawayein.mp3",
      // },
    ],
    defaultVolume: 0.45,
    playLabel: "Play music",
    pauseLabel: "Pause music",
    missingHint: "Add audio files to assets/music/ and list them in music.playlist inside config.js.",
  },

  // --------------------------------------------------------------------------
  // 9. FINAL ENDING & QUIET CLOSING SCREEN + HIDDEN SURPRISE
  // --------------------------------------------------------------------------
  ending: {
    personalMessage:
      "Thank you, Fidha, for your kindness, your patience, and the way you make ordinary days feel meaningful. Here is to everything we are still learning and building together.",
    headline: "Happy New Year, my favourite person. ♡",
    signoffPrefix: "With love,",
    signature: "Nafih Khan ♡",
    oneLastThingLabel: "One Last Little Thing ♡",
    backToTopLabel: "Read from the beginning",
  },

  closingScreen: {
    year: "2027",
    line1: "Our story doesn't end here.",
    line2: "This is only another beginning.",
    backLabel: "Back to our letter",
  },

  secretSurprise: {
    line1:
      "If I could choose one person to share a thousand little moments with, and to love for a lifetime, I would still choose you.",
    line2: "Always you, Fidha. ♡",
  },
};
