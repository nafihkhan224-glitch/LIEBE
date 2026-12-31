# Our Story, Still Unfolding ♡

A romantic, responsive, static New Year's memory book and love-letter website built with pure HTML, CSS, and JavaScript — no build tools, no backend, and ready for GitHub Pages.

## Website Flow

1. **Intro** — *Our Story, Still Unfolding ♡* (*"Every little memory brought us here. Every tomorrow holds another chapter."*)
2. **Midnight Countdown** — Locked until **January 1, 2027 at 12:00 AM Asia/Kolkata (IST)**. Includes a discreet dark-red `★` in the extreme top-right corner to jump straight into the 2026 scrapbook for previewing.
3. **2026 Scrapbook** — *Our Little Story – 2026 ♡*: 12 monthly pages with one cohesive diary-style sticky note per month (no "Memory 1/2/3" labels), horizontal sliding & mobile swipe, bespoke SVG stickers, exact photo slots, December's 7-photo highlight gallery, click-to-enlarge lightbox, and a final *Look How Far We've Come...* page.
4. **Relationship Reminders** — *Little Things I Hope We Never Forget ♡* leading to **Read My 2027 Letter ♡**.
5. **2027 Love Letter & Shared Future** — Preserved 3D wax-seal envelope, *For Fidha, With Love ♡* (signed *Nafih Khan ♡*), Polaroid memories, *A New Chapter, Together* (2027 Dreams, Our Horizon, Our Promise, Looking Forward, With Love), and starry closing.

## Adding Your Photographs

Upload only real photographs into the exact monthly folders (months without folders have no photo frames):

- `assets/photos/february/feb-1.jpg` (1 photo)
- `assets/photos/march/mar-1.jpg` (1 photo)
- `assets/photos/may/may-1.jpg`, `may-2.jpg`, `may-3.jpg` (3 photos; `may-1.jpg` uses the story-style frame)
- `assets/photos/july/jul-1.jpg` (1 photo)
- `assets/photos/august/aug-1.jpg`, `aug-2.jpg`, `aug-3.jpg` (3 photos)
- `assets/photos/october/oct-1.jpg`, `oct-2.jpg`, `oct-3.jpg` (3 photos)
- `assets/photos/november/nov-1.jpg` (1 photo)
- `assets/photos/december/dec-1.jpg` through `dec-7.jpg` (7 photos; `dec-1.jpg` is the featured hero frame)

To replace a photo later, overwrite the file with the same filename (or change its `src` in `config.js`).

## Adding Background Music

1. Place your MP3 file at `assets/music/background-music.mp3`.
2. To change the song later, replace that file (or update `music.src` in `config.js`).
3. Music never autoplays—it plays continuously with a play/pause toggle and volume slider only after the visitor presses play.

## Editing Text

Open [`config.js`](config.js) to edit any wording, names, dates, captions, or photo paths without touching layout code.
