# Our Story, Still Unfolding ♡

A romantic, responsive, static New Year's memory book and love-letter website built with pure HTML, CSS, and JavaScript — no build tools, no backend, and ready for GitHub Pages.

## Website Flow

1. **Intro** — *Our Story, Still Unfolding ♡* (*"Every little memory brought us here. Every tomorrow holds another chapter."*)
2. **Midnight Countdown** — Locked starry night screen counting down to **January 1, 2027 at 12:00 AM Asia/Kolkata (IST)** regardless of visitor timezone; transitions smoothly into the unlocked experience at midnight.
3. **2026 Scrapbook** — *Our Little Story – 2026 ♡*: 12 interactive monthly pages (January–December) plus a final *Look How Far We've Come...* page, featuring pastel sticky notes, washi tape, bespoke inline SVG stickers, clearly labelled photo placeholders, horizontal slide transitions, mobile swipe gestures, keyboard `←`/`→` navigation, and tiny heart bursts when notes are clicked.
4. **Relationship Reminders** — *Little Things I Hope We Never Forget ♡*: 6 delicate handwritten-note cards followed by a smooth transition button (*Read My 2027 Letter ♡*).
5. **2027 Love Letter** — Your preserved 3D wax-seal envelope, handwritten stationery letter, Polaroid gallery, *A New Chapter, Together* 2027 horizon, and starry ending.

## Customising (One File!)

Open [`config.js`](config.js) to update:
- **2026 Scrapbook photos & notes** — Drop real photos into `assets/photos/` and set each `src` inside `scrapbook2026.months`.
- **Love Letter** — Replace `[LETTER_TITLE]`, `[LETTER_PARAGRAPH_1]`–`[LETTER_PARAGRAPH_4]`, `[LETTER_CLOSING]`, and `[MY_NAME]`.
- **Polaroid Gallery & Future 2027** — Update `memories.items` and `future.entries`.
- **Background Music (Optional)** — Place an `.mp3` / `.m4a` / `.ogg` file inside `assets/audio/` and set `music.src`. Music never autoplays.

## Previewing Before Midnight IST

- `index.html?preview=open` — Preview the full unlocked flow immediately.
- `index.html?preview=midnight` — Watch a 5-second countdown automatically unlock into the site.

> Note: The midnight lock is a romantic presentation feature, not secure access control.
