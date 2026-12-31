# A Letter for Our 2027

A romantic, responsive, static New Year's love-letter website built with pure HTML, CSS, and JavaScript — no build tools, no backend, and ready for GitHub Pages.

## Customising Your Letter (One File!)

Open [`config.js`](config.js) to edit every personal detail without touching layout code:

1. **Love Letter** — Replace `[LETTER_TITLE]`, `[LETTER_PARAGRAPH_1]`–`[LETTER_PARAGRAPH_4]`, `[LETTER_CLOSING]`, and `[MY_NAME]`.
2. **Memories Scrapbook** — Place photos inside `assets/photos/` and update each `src` path (e.g. `"assets/photos/memory-1.jpg"`), along with captions like `[MEMORY_CAPTION_1]`.
3. **Our Future — 2027** — Replace `[OUR_2027_DREAMS]`, `[OUR_GERMANY_DREAM]`, `[OUR_RELATIONSHIP_PROMISE]`, and `[OUR_FUTURE_MESSAGE]`.
4. **Final Ending** — Replace `[FINAL_PERSONAL_MESSAGE]` and `[MY_NAME]`.
5. **Background Music (Optional)** — Place an `.mp3` / `.m4a` / `.ogg` file inside `assets/audio/` and set `music.src` in `config.js`. Music never autoplays; she starts it herself with the corner toggle.

## Previewing Before Midnight IST

By default, the site stays on the starry midnight countdown until **January 1, 2027 at 12:00 AM Asia/Kolkata (IST)** regardless of the visitor's device timezone. Anyone opening the site after midnight IST goes straight into the unlocked envelope experience.

To preview and verify while personalising:

- Add `?preview=open` to the URL (e.g. `index.html?preview=open`) to preview the unlocked letter experience right away.
- Add `?preview=midnight` to the URL to watch a 5-second countdown automatically unlock into the main envelope!

> Note: The midnight lock is a romantic presentation feature, not secure access control. Source files on static hosting are publicly readable.

## Deploying to GitHub Pages

1. Push all files (including `assets/`) to a GitHub repository.
2. Go to **Settings → Pages**.
3. Under **Build and deployment**, select **Deploy from a branch**, choose your branch (e.g. `main`), and select `/ (root)`.
4. Save and share your live URL before midnight!
