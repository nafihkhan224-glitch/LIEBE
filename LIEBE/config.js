/**
 * ============================================================================
 *  A LETTER FOR OUR 2027 — PERSONAL CONFIGURATION
 * ============================================================================
 *  Edit ONLY this file to personalise your entire New Year's love letter!
 *  You don't need to touch index.html, styles.css, or script.js.
 *
 *  Tip: Keep quotes ("...") intact around each piece of text.
 *  Tip: Use \n inside a string for a gentle line break if you'd like.
 */

window.LOVE_LETTER_CONFIG = {
  // --------------------------------------------------------------------------
  // 1. SITE & MIDNIGHT UNLOCK SETTINGS
  // --------------------------------------------------------------------------
  siteTitle: "A Letter for Our 2027",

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
    heading: "Something special is waiting for you...",
    subtext: "A little surprise, just for you. Open at midnight.",
    unlockingMessage: "Happy New Year, my love...",
  },

  // --------------------------------------------------------------------------
  // 2. MAIN ENVELOPE EXPERIENCE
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
  // 3. THE LOVE LETTER SECTION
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
  // 4. OUR MEMORIES SECTION (POLAROID SCRAPBOOK)
  // --------------------------------------------------------------------------
  // Drop your photos into the "assets/photos/" folder and update each `src`
  // path (for example: "assets/photos/memory-1.jpg").
  // Leave `src: ""` to keep the romantic placeholder frame until you're ready.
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
  // 5. OUR FUTURE — 2027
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
  // 6. BACKGROUND MUSIC (OPTIONAL — NEVER AUTOPLAYS)
  // --------------------------------------------------------------------------
  // Place a royalty-free or personally owned MP3/OGG/M4A file in "assets/audio/"
  // and set `src` below, e.g. "assets/audio/our-song.mp3".
  music: {
    src: "", // e.g. "assets/audio/our-song.mp3"
    title: "Our Song",
    playLabel: "Play music",
    pauseLabel: "Pause music",
    missingHint: "Add an audio file to assets/audio/ and set music.src in config.js",
  },

  // --------------------------------------------------------------------------
  // 7. FINAL ENDING
  // --------------------------------------------------------------------------
  ending: {
    personalMessage: "[FINAL_PERSONAL_MESSAGE]",
    headline: "Happy New Year, my favourite person. ♡",
    signoffPrefix: "With love,",
    signature: "[MY_NAME]",
    backToTopLabel: "Read from the beginning",
  },
};
