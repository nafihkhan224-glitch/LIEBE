/* ==========================================================================
   A LETTER FOR OUR 2027 — INTERACTIVE EXPERIENCE
   Clean, zero-dependency static JS compatible with GitHub Pages.
   ========================================================================== */

(function () {
  "use strict";

  const cfg = window.LOVE_LETTER_CONFIG || {};
  const root = document.documentElement;
  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;
  const hasFinePointer = window.matchMedia(
    "(hover: hover) and (pointer: fine)"
  ).matches;

  const HEART_PATH =
    "M12 20.6s-7.4-4.7-9-9.5C1.8 7.5 4.1 4.2 7.6 4.2c1.8 0 3.4.9 4.4 2.4 1-1.5 2.6-2.4 4.4-2.4 3.5 0 5.8 3.3 4.6 6.9-1.6 4.8-9 9.5-9 9.5Z";
  const SPARKLE_PATH =
    "M12 2l2.1 6.8L21 11l-6.9 2.2L12 20l-2.1-6.8L3 11l6.9-2.2L12 2Z";

  /* ------------------------------------------------------------------------
     Helpers
     ------------------------------------------------------------------------ */
  function $(id) {
    return document.getElementById(id);
  }

  function isPlaceholder(value) {
    return typeof value === "string" && /^\s*\[[A-Z0-9_]+\]\s*$/.test(value);
  }

  function setText(id, value) {
    const el = $(id);
    if (el && typeof value === "string") {
      el.textContent = value;
    }
  }

  function setMetaTheme(color) {
    const meta = $("meta-theme-color");
    if (meta) meta.setAttribute("content", color);
  }

  let toastTimer = null;
  function showToast(message) {
    const toast = $("toast");
    if (!toast) return;
    toast.textContent = message;
    toast.setAttribute("aria-hidden", "false");
    toast.classList.add("is-visible");
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove("is-visible");
      toast.setAttribute("aria-hidden", "true");
    }, 3800);
  }

  function pad2(n) {
    return String(Math.max(0, Math.floor(n))).padStart(2, "0");
  }

  /**
   * Parse an ISO target time defaulting to Asia/Kolkata (+05:30) if no
   * explicit timezone offset is provided.
   */
  function parseTargetTimestampIST(iso) {
    const raw = (iso || "2027-01-01T00:00:00+05:30").trim();
    const hasOffset = /(?:Z|[+-]\d{2}:\d{2})$/i.test(raw);
    const normalized = hasOffset ? raw : raw + "+05:30";
    const ms = Date.parse(normalized);
    if (Number.isNaN(ms)) {
      // Fallback: 2027-01-01 00:00:00 IST == 2026-12-31 18:30:00 UTC
      return Date.UTC(2026, 11, 31, 18, 30, 0, 0);
    }
    return ms;
  }

  /**
   * Resize a canvas sharply for devicePixelRatio.
   */
  function fitCanvas(canvas) {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = canvas.getBoundingClientRect();
    const w = Math.max(1, Math.round(rect.width));
    const h = Math.max(1, Math.round(rect.height));
    if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
    }
    const ctx = canvas.getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    return { ctx, w, h };
  }

  function drawMiniHeart(ctx, x, y, size, color, alpha, rotation) {
    ctx.save();
    ctx.translate(x, y);
    if (rotation) ctx.rotate(rotation);
    ctx.globalAlpha = alpha;
    ctx.fillStyle = color;
    const s = size / 2;
    ctx.beginPath();
    ctx.moveTo(0, s * 0.9);
    ctx.bezierCurveTo(-s * 1.45, -s * 0.05, -s * 1.15, -s * 1.2, 0, -s * 0.35);
    ctx.bezierCurveTo(s * 1.15, -s * 1.2, s * 1.45, -s * 0.05, 0, s * 0.9);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function drawFourPointStar(ctx, x, y, r, color, alpha) {
    ctx.save();
    ctx.translate(x, y);
    ctx.globalAlpha = alpha;
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(0, -r);
    ctx.quadraticCurveTo(0, 0, r, 0);
    ctx.quadraticCurveTo(0, 0, 0, r);
    ctx.quadraticCurveTo(0, 0, -r, 0);
    ctx.quadraticCurveTo(0, 0, 0, -r);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  /* ------------------------------------------------------------------------
     1. Hydrate all editable content from config.js
     ------------------------------------------------------------------------ */
  function hydrateContent() {
    if (cfg.siteTitle) document.title = cfg.siteTitle;

    // Intro & Midnight milestone
    if (cfg.intro) {
      setText("intro-eyebrow", cfg.intro.eyebrow);
      setText("intro-cta", cfg.intro.ctaLabel);
      setText("midnight-milestone-text", cfg.intro.midnightReachedLabel);
    }
    setText("intro-title", cfg.siteTitle);
    setText("intro-subtitle", cfg.subtitle);

    // Countdown
    if (cfg.countdown) {
      setText("countdown-eyebrow", cfg.countdown.eyebrow);
      setText("countdown-heading", cfg.countdown.heading);
      setText("countdown-subtext", cfg.countdown.subtext);
      setText("countdown-unlocking", cfg.countdown.unlockingMessage);
    }
    setText("countdown-subtitle", cfg.subtitle);
    setText("countdown-date", cfg.unlockLabel || "January 1, 2027 · 12:00 AM IST");

    // Envelope
    if (cfg.envelope) {
      setText("envelope-heading", cfg.envelope.heading);
      setText("envelope-subtext", cfg.envelope.subtext);
      setText("open-letter-btn", cfg.envelope.buttonLabel);
      setText("replay-envelope-btn", cfg.envelope.replayLabel);
    }

    // Love letter
    if (cfg.letter) {
      setText("letter-date", cfg.letter.dateLabel);
      setText("letter-salutation", cfg.letter.salutation);
      setText("envelope-preview-title", cfg.letter.salutation);
      setText("letter-closing", cfg.letter.closing);
      setText("letter-signature", cfg.letter.signature);

      const body = $("letter-body");
      if (body && Array.isArray(cfg.letter.paragraphs)) {
        body.innerHTML = "";
        cfg.letter.paragraphs
          .filter((p) => typeof p === "string" && p.trim().length > 0)
          .forEach((text) => {
            const p = document.createElement("p");
            p.className = "letter-paper__paragraph";
            if (isPlaceholder(text)) p.classList.add("is-placeholder");
            p.textContent = text;
            body.appendChild(p);
          });

        if (Array.isArray(cfg.letter.sections)) {
          cfg.letter.sections.forEach((sec) => {
            const box = document.createElement("div");
            box.className = "letter-subsection";
            if (sec.title) {
              const h3 = document.createElement("h3");
              h3.className = "letter-subsection__title";
              h3.textContent = sec.title;
              box.appendChild(h3);
            }
            if (Array.isArray(sec.bullets) && sec.bullets.length > 0) {
              const ul = document.createElement("ul");
              ul.className = "letter-promises";
              sec.bullets.forEach((b) => {
                const li = document.createElement("li");
                li.textContent = b;
                ul.appendChild(li);
              });
              box.appendChild(ul);
            }
            if (sec.text) {
              const p = document.createElement("p");
              p.className = "letter-subsection__text";
              p.textContent = sec.text;
              box.appendChild(p);
            }
            body.appendChild(box);
          });
        }
      }
    }

    // Memories scrapbook
    if (cfg.memories) {
      setText("memories-eyebrow", cfg.memories.eyebrow);
      setText("memories-heading", cfg.memories.heading);
      renderScrapbook(cfg.memories.items || []);
    }

    // Future 2027
    if (cfg.future) {
      setText("future-eyebrow", cfg.future.eyebrow);
      setText("future-heading", cfg.future.heading);
      setText("future-intro", cfg.future.introNote);
      renderFutureGrid(cfg.future.entries || []);
    }

    // Final ending
    if (cfg.ending) {
      setText("ending-message", cfg.ending.personalMessage);
      setText("ending-headline", cfg.ending.headline);
      setText("ending-signoff", cfg.ending.signoffPrefix);
      setText("ending-signature", cfg.ending.signature);
      setText("one-last-thing-btn", cfg.ending.oneLastThingLabel);
      setText("back-to-top-link", cfg.ending.backToTopLabel);
    }

    // Music label
    if (cfg.music && cfg.music.playLabel) {
      setText("music-toggle-label", cfg.music.playLabel);
    }
  }

  function createPlaceholderElement(label) {
    const box = document.createElement("div");
    box.className = "polaroid__placeholder";
    box.innerHTML =
      '<svg viewBox="0 0 36 36" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<rect x="4" y="8" width="28" height="21" rx="3.5" />' +
      '<path d="M12 8l2-3h8l2 3" />' +
      '<path d="M18 23.2s-4.4-2.8-5.3-5.6c-.6-1.9.7-3.7 2.6-3.7 1.1 0 2.1.6 2.7 1.5.6-.9 1.6-1.5 2.7-1.5 1.9 0 3.2 1.8 2.6 3.7-.9 2.8-5.3 5.6-5.3 5.6Z" fill="rgba(245,214,220,0.45)" />' +
      "</svg>";
    const span = document.createElement("span");
    span.className = "polaroid__placeholder-label";
    span.textContent = label;
    box.appendChild(span);
    return box;
  }

  function renderScrapbook(items) {
    const grid = $("scrapbook-grid");
    if (!grid) return;
    grid.innerHTML = "";

    items.forEach((item, idx) => {
      const fig = document.createElement("figure");
      fig.className = "polaroid reveal-on-scroll";
      if (item.featured) fig.classList.add("polaroid--featured");
      fig.setAttribute("data-index", String(idx));
      fig.setAttribute("tabindex", "0");
      fig.setAttribute("role", "button");
      fig.setAttribute(
        "aria-label",
        "View memory: " + (item.caption || item.placeholder || "Photograph")
      );
      fig.style.transitionDelay = Math.min(idx * 90, 360) + "ms";

      if (item.featured) {
        const badge = document.createElement("span");
        badge.className = "polaroid__badge";
        badge.textContent = item.date || "My favourite ♡";
        fig.appendChild(badge);
      }

      const frame = document.createElement("div");
      frame.className = "polaroid__frame";

      if (item.src && item.src.trim()) {
        const img = document.createElement("img");
        img.className = "polaroid__img";
        img.src = item.src.trim();
        img.alt = item.alt || item.caption || "Memory photograph";
        img.loading = "lazy";
        img.addEventListener("error", () => {
          frame.innerHTML = "";
          frame.appendChild(
            createPlaceholderElement(item.placeholder || "[PHOTO]")
          );
        });
        frame.appendChild(img);
      } else {
        frame.appendChild(
          createPlaceholderElement(item.placeholder || "[PHOTO]")
        );
      }

      const capArea = document.createElement("figcaption");
      capArea.className = "polaroid__caption-area";

      const cap = document.createElement("p");
      cap.className = "polaroid__caption";
      cap.textContent = item.caption || "";
      capArea.appendChild(cap);

      if (!item.featured && item.date) {
        const dateEl = document.createElement("span");
        dateEl.className = "polaroid__date";
        dateEl.textContent = item.date;
        capArea.appendChild(dateEl);
      }

      fig.appendChild(frame);
      fig.appendChild(capArea);

      const openHandler = () => openLightbox(idx, fig);
      fig.addEventListener("click", openHandler);
      fig.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openHandler();
        }
      });

      grid.appendChild(fig);
    });
  }

  function renderFutureGrid(entries) {
    const grid = $("future-grid");
    if (!grid) return;
    grid.innerHTML = "";

    entries.forEach((entry, idx) => {
      const card = document.createElement("article");
      card.className = "future-card reveal-on-scroll";
      if (entry.featured) card.classList.add("future-card--featured");
      card.style.transitionDelay = Math.min(idx * 100, 320) + "ms";

      const top = document.createElement("div");
      top.className = "future-card__top";

      const num = document.createElement("span");
      num.className = "future-card__number";
      num.textContent = entry.number || pad2(idx + 1);

      const rule = document.createElement("span");
      rule.className = "future-card__rule";
      rule.setAttribute("aria-hidden", "true");

      const label = document.createElement("span");
      label.className = "future-card__label";
      label.textContent = entry.label || "";

      top.appendChild(num);
      top.appendChild(rule);
      top.appendChild(label);

      const text = document.createElement("p");
      text.className = "future-card__text";
      if (isPlaceholder(entry.text)) text.classList.add("is-placeholder");
      text.textContent = entry.text || "";

      card.appendChild(top);
      card.appendChild(text);
      grid.appendChild(card);
    });
  }

  /* ------------------------------------------------------------------------
     2. Polaroid Lightbox Modal
     ------------------------------------------------------------------------ */
  let lightboxIndex = 0;
  let lightboxItems = null;
  let lastFocusedPolaroid = null;

  function updateLightboxContent() {
    const items = lightboxItems || (cfg.memories && cfg.memories.items) || [];
    const item = items[lightboxIndex];
    if (!item) return;

    const media = $("lightbox-media");
    const dateEl = $("lightbox-date");
    const captionEl = $("lightbox-caption");

    if (media) {
      media.innerHTML = "";
      const fallbackLabel = item.placeholder || item.filename || "[PHOTO]";
      if (item.src && item.src.trim()) {
        const img = document.createElement("img");
        img.src = item.src.trim().replace(/ /g, "%20");
        img.alt = item.alt || item.caption || item.label || "Memory photograph";
        const onFail = () => {
          media.innerHTML = "";
          media.appendChild(createPlaceholderElement(fallbackLabel));
        };
        img.addEventListener("error", onFail);
        media.appendChild(img);
      } else {
        media.appendChild(createPlaceholderElement(fallbackLabel));
      }
    }

    if (dateEl) dateEl.textContent = item.date || item.folder || "";
    if (captionEl) captionEl.textContent = item.caption || item.label || "";
  }

  function openLightbox(index, triggerEl, customItems) {
    const lb = $("photo-lightbox");
    if (!lb) return;
    lightboxItems = Array.isArray(customItems) ? customItems : null;
    lightboxIndex = index;
    lastFocusedPolaroid = triggerEl || document.activeElement;
    updateLightboxContent();
    lb.classList.add("is-open");
    lb.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    const closeBtn = $("lightbox-close");
    if (closeBtn) closeBtn.focus();
  }

  function closeLightbox() {
    const lb = $("photo-lightbox");
    if (!lb || !lb.classList.contains("is-open")) return;
    lb.classList.remove("is-open");
    lb.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    lightboxItems = null;
    if (lastFocusedPolaroid && typeof lastFocusedPolaroid.focus === "function") {
      lastFocusedPolaroid.focus();
    }
  }

  function stepLightbox(delta) {
    const items = lightboxItems || (cfg.memories && cfg.memories.items) || [];
    if (!items.length) return;
    lightboxIndex = (lightboxIndex + delta + items.length) % items.length;
    updateLightboxContent();
  }

  function initLightbox() {
    const lb = $("photo-lightbox");
    if (!lb) return;
    const closeBtn = $("lightbox-close");
    const prevBtn = $("lightbox-prev");
    const nextBtn = $("lightbox-next");
    if (closeBtn) closeBtn.addEventListener("click", closeLightbox);
    if (prevBtn) prevBtn.addEventListener("click", () => stepLightbox(-1));
    if (nextBtn) nextBtn.addEventListener("click", () => stepLightbox(1));

    lb.querySelectorAll("[data-close-lightbox]").forEach((el) => {
      el.addEventListener("click", closeLightbox);
    });

    document.addEventListener("keydown", (e) => {
      if (!lb.classList.contains("is-open")) return;
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") stepLightbox(-1);
      if (e.key === "ArrowRight") stepLightbox(1);
    });
  }

  /* ------------------------------------------------------------------------
     3. Midnight Sky Canvas + Live IST Countdown & Unlock Transition
     ------------------------------------------------------------------------ */
  let midnightCanvasCtrl = null;

  function initMidnightCanvas() {
    const canvas = $("midnight-stars");
    if (!canvas) return null;

    let rafId = null;
    let active = true;
    let stars = [];
    let motes = [];
    let bursts = [];
    let dims = fitCanvas(canvas);

    function seed() {
      const count = Math.min(130, Math.round((dims.w * dims.h) / 9200));
      stars = Array.from({ length: count }, () => ({
        x: Math.random() * dims.w,
        y: Math.random() * dims.h,
        r: Math.random() < 0.14 ? 2.1 + Math.random() * 1.4 : 0.7 + Math.random() * 1.2,
        sparkle: Math.random() < 0.16,
        alpha: 0.25 + Math.random() * 0.65,
        speed: 0.001 + Math.random() * 0.0022,
        phase: Math.random() * Math.PI * 2,
        color:
          Math.random() < 0.25
            ? "#F5D6DC"
            : Math.random() < 0.35
            ? "#FDE9CE"
            : "#FFF8F0",
      }));

      motes = Array.from({ length: 18 }, () => ({
        x: Math.random() * dims.w,
        y: Math.random() * dims.h,
        r: 1.2 + Math.random() * 2.1,
        vy: 0.14 + Math.random() * 0.24,
        vx: (Math.random() - 0.5) * 0.16,
        alpha: 0.12 + Math.random() * 0.22,
        phase: Math.random() * Math.PI * 2,
      }));
    }

    seed();

    const onResize = () => {
      if (!active) return;
      dims = fitCanvas(canvas);
      seed();
    };
    window.addEventListener("resize", onResize, { passive: true });

    function frame(t) {
      if (!active) return;
      const { ctx, w, h } = dims;
      ctx.clearRect(0, 0, w, h);

      // Twinkling stars
      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        const twinkle = prefersReducedMotion
          ? 0.85
          : 0.52 + 0.48 * Math.sin(t * s.speed + s.phase);
        const a = s.alpha * twinkle;
        if (s.sparkle) {
          drawFourPointStar(ctx, s.x, s.y, s.r * 1.7, s.color, a);
        } else {
          ctx.globalAlpha = a;
          ctx.fillStyle = s.color;
          ctx.beginPath();
          ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Soft floating atmospheric dust motes
      if (!prefersReducedMotion) {
        for (let i = 0; i < motes.length; i++) {
          const m = motes[i];
          m.y -= m.vy;
          m.x += m.vx + Math.sin(t * 0.0006 + m.phase) * 0.08;
          if (m.y < -12) {
            m.y = h + 12;
            m.x = Math.random() * w;
          }
          ctx.globalAlpha = m.alpha;
          ctx.fillStyle = "#F5D6DC";
          ctx.beginPath();
          ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Celebratory midnight burst particles
      for (let i = bursts.length - 1; i >= 0; i--) {
        const b = bursts[i];
        b.life += 0.014;
        if (b.life >= 1) {
          bursts.splice(i, 1);
          continue;
        }
        b.x += b.vx;
        b.y += b.vy;
        b.vy -= 0.018;
        b.vx *= 0.99;
        const fade = Math.sin((1 - b.life) * Math.PI * 0.5);
        if (b.kind === "heart") {
          drawMiniHeart(ctx, b.x, b.y, b.size, b.color, fade * 0.9, b.rot);
        } else {
          drawFourPointStar(ctx, b.x, b.y, b.size * 0.65, b.color, fade);
        }
      }

      ctx.globalAlpha = 1;
      if (!prefersReducedMotion || bursts.length > 0) {
        rafId = requestAnimationFrame(frame);
      }
    }

    rafId = requestAnimationFrame(frame);

    return {
      burstCelebration() {
        const cx = dims.w / 2;
        const cy = dims.h * 0.42;
        const palette = ["#FFF8F0", "#F5D6DC", "#E9B6C1", "#FBE4C7"];
        for (let i = 0; i < 42; i++) {
          const angle = Math.random() * Math.PI * 2;
          const speed = 1.4 + Math.random() * 4.2;
          bursts.push({
            x: cx,
            y: cy,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed - 0.8,
            size: 6 + Math.random() * 9,
            rot: (Math.random() - 0.5) * 0.7,
            color: palette[i % palette.length],
            kind: i % 3 === 0 ? "heart" : "star",
            life: 0,
          });
        }
        if (prefersReducedMotion && !rafId) {
          rafId = requestAnimationFrame(frame);
        }
      },
      stop() {
        active = false;
        if (rafId) cancelAnimationFrame(rafId);
        window.removeEventListener("resize", onResize);
      },
    };
  }

  function updateDigit(id, value) {
    const el = $(id);
    if (!el) return;
    const str = pad2(value);
    if (el.textContent !== str) {
      el.textContent = str;
      if (!prefersReducedMotion) {
        el.classList.remove("is-ticking");
        void el.offsetWidth;
        el.classList.add("is-ticking");
      }
    }
  }

  function initCountdownGate() {
    const gate = $("midnight-gate");
    const params = new URLSearchParams(window.location.search);
    const preview = params.get("preview");

    // Unlocked immediately on boot (post-midnight IST or preview=open)
    if (root.getAttribute("data-app-state") === "unlocked") {
      setMetaTheme("#FFF8F0");
      updateSurfaceThemes();
      return;
    }

    setMetaTheme("#17182E");
    midnightCanvasCtrl = initMidnightCanvas();

    const targetMs =
      preview === "midnight"
        ? Date.now() + 5400
        : parseTargetTimestampIST(cfg.unlockAtISO);

    let unlocked = false;
    let previewSkipped = false;
    let intervalId = null;

    function triggerUnlock() {
      if (unlocked || previewSkipped) return;
      unlocked = true;
      if (intervalId) clearInterval(intervalId);

      updateDigit("cd-days", 0);
      updateDigit("cd-hours", 0);
      updateDigit("cd-minutes", 0);
      updateDigit("cd-seconds", 0);

      if (midnightCanvasCtrl) {
        midnightCanvasCtrl.burstCelebration();
      }
      if (gate) gate.classList.add("is-unlocking");

      const waitBeforeFade = prefersReducedMotion ? 200 : 1850;
      const waitBeforeDone = prefersReducedMotion ? 450 : 3250;

      setTimeout(() => {
        root.setAttribute("data-app-state", "unlocked");
        setMetaTheme("#17182E");
        if (gate) {
          gate.style.display = "flex";
          gate.classList.add("is-fading-out");
        }
        const nyWelcome = $("new-year-welcome");
        if (nyWelcome) {
          const reveals = nyWelcome.querySelectorAll(".reveal-on-scroll");
          reveals.forEach((el) => el.classList.add("is-visible"));
          const nyTop = nyWelcome.getBoundingClientRect().top + window.scrollY;
          window.scrollTo({ top: nyTop, behavior: "instant" });
        }
        updateSurfaceThemes();
        refreshScrollObserver();
        initNewYearSkyCanvas();
        if (typeof window.__syncScrapbookHeight === "function") {
          setTimeout(window.__syncScrapbookHeight, 80);
        }
      }, waitBeforeFade);

      setTimeout(() => {
        if (gate) gate.style.display = "none";
        if (midnightCanvasCtrl) {
          midnightCanvasCtrl.stop();
          midnightCanvasCtrl = null;
        }
      }, waitBeforeDone);
    }

    function tick() {
      const remaining = targetMs - Date.now();
      if (remaining <= 0) {
        triggerUnlock();
        return;
      }
      const totalSeconds = Math.ceil(remaining / 1000);
      const days = Math.floor(totalSeconds / 86400);
      const hours = Math.floor((totalSeconds % 86400) / 3600);
      const minutes = Math.floor((totalSeconds % 3600) / 60);
      const seconds = totalSeconds % 60;

      updateDigit("cd-days", days);
      updateDigit("cd-hours", hours);
      updateDigit("cd-minutes", minutes);
      updateDigit("cd-seconds", seconds);
    }

    const secretStar = $("secret-preview-star");
    if (secretStar) {
      secretStar.addEventListener("pointerdown", (e) => {
        e.stopPropagation();
      });
      secretStar.addEventListener("mousedown", (e) => {
        e.stopPropagation();
      });
      secretStar.addEventListener("click", (e) => {
        e.preventDefault();
        e.stopPropagation();
        previewSkipped = true;
        const mainExp = $("main-experience");
        if (mainExp) mainExp.style.transition = "none";
        root.setAttribute("data-app-state", "unlocked");
        setMetaTheme("#FFF8F0");
        if (gate) gate.style.display = "none";
        if (midnightCanvasCtrl) {
          midnightCanvasCtrl.stop();
          midnightCanvasCtrl = null;
        }
        const scrapbook = $("scrapbook-2026");
        if (scrapbook) {
          const reveals = scrapbook.querySelectorAll(".reveal-on-scroll");
          reveals.forEach((el) => {
            el.style.transition = "none";
            el.classList.add("is-visible");
          });
          void scrapbook.offsetHeight;
          const targetY = scrapbook.getBoundingClientRect().top + window.scrollY;
          window.scrollTo({ top: targetY, behavior: "instant" });
          requestAnimationFrame(() => {
            reveals.forEach((el) => {
              el.style.transition = "";
            });
          });
        }
        updateSurfaceThemes();
        refreshScrollObserver();
        if (typeof window.__syncScrapbookHeight === "function") {
          window.__syncScrapbookHeight();
          setTimeout(window.__syncScrapbookHeight, 80);
        }
        requestAnimationFrame(() => {
          if (mainExp) mainExp.style.transition = "";
          updateSurfaceThemes();
        });
      });
    }

    tick();
    intervalId = setInterval(tick, 250);
  }

  /* ------------------------------------------------------------------------
     4. Main Envelope Opening Choreography
     ------------------------------------------------------------------------ */
  function spawnEnvelopeSparkles() {
    const anchor = $("envelope-sparkles");
    if (!anchor || prefersReducedMotion) return;
    anchor.innerHTML = "";

    const colors = ["#C98291", "#702D43", "#F5D6DC", "#E4BE9E"];
    for (let i = 0; i < 18; i++) {
      const el = document.createElement("span");
      el.className = "env-sparkle";
      const isHeart = i % 2 === 0;
      const dx = (Math.random() - 0.5) * 260;
      const dy = -(75 + Math.random() * 145);
      const size = 9 + Math.random() * 10;
      el.style.setProperty("--s-dx", dx.toFixed(1) + "px");
      el.style.setProperty("--s-dy", dy.toFixed(1) + "px");
      el.style.setProperty("--s-size", size.toFixed(1) + "px");
      el.style.setProperty("--s-color", colors[i % colors.length]);
      el.style.setProperty("--s-rot", Math.round((Math.random() - 0.5) * 60) + "deg");
      el.style.animationDelay = (i * 0.045).toFixed(2) + "s";
      el.innerHTML =
        '<svg viewBox="0 0 24 24" fill="currentColor">' +
        '<path d="' +
        (isHeart ? HEART_PATH : SPARKLE_PATH) +
        '"/></svg>';
      anchor.appendChild(el);
    }

    setTimeout(() => {
      anchor.innerHTML = "";
    }, 2600);
  }

  function initEnvelope() {
    const openBtn = $("open-letter-btn");
    const sealBtn = $("wax-seal-btn");
    const replayBtn = $("replay-envelope-btn");
    const backToTop = $("back-to-top-link");

    let openingInFlight = false;

    function openEnvelope() {
      const currentState = root.getAttribute("data-envelope-state");
      if (openingInFlight || currentState === "opened") {
        const letterEl = $("letter");
        if (letterEl) letterEl.scrollIntoView({ behavior: "smooth" });
        return;
      }

      openingInFlight = true;
      root.setAttribute("data-envelope-state", "opening");
      if (openBtn) openBtn.disabled = true;

      spawnEnvelopeSparkles();

      const revealDelay = prefersReducedMotion ? 120 : 1550;
      setTimeout(() => {
        root.setAttribute("data-envelope-state", "opened");
        if (openBtn) {
          openBtn.hidden = true;
          openBtn.disabled = false;
        }
        if (replayBtn) replayBtn.hidden = false;

        refreshScrollObserver();
        initFutureCanvas();
        initEndingCanvas();
        updateSurfaceThemes();

        const letterEl = $("letter");
        if (letterEl) {
          requestAnimationFrame(() => {
            letterEl.scrollIntoView({
              behavior: prefersReducedMotion ? "auto" : "smooth",
              block: "start",
            });
          });
        }
        openingInFlight = false;
      }, revealDelay);
    }

    function replayEnvelope() {
      const stage = $("envelope-stage");
      if (stage) {
        stage.scrollIntoView({
          behavior: prefersReducedMotion ? "auto" : "smooth",
        });
      }
      setTimeout(() => {
        root.setAttribute("data-envelope-state", "sealed");
        if (openBtn) {
          openBtn.hidden = false;
          openBtn.disabled = false;
        }
        if (replayBtn) replayBtn.hidden = true;
      }, prefersReducedMotion ? 50 : 520);
    }

    if (openBtn) openBtn.addEventListener("click", openEnvelope);
    if (sealBtn) sealBtn.addEventListener("click", openEnvelope);
    if (replayBtn) replayBtn.addEventListener("click", replayEnvelope);

    if (backToTop) {
      backToTop.addEventListener("click", (e) => {
        e.preventDefault();
        const intro = $("intro") || $("envelope-stage");
        if (intro) {
          intro.scrollIntoView({
            behavior: prefersReducedMotion ? "auto" : "smooth",
          });
        }
      });
    }
  }

  /* ------------------------------------------------------------------------
     5. Future 2027 Atmosphere Canvas (stars in sky + glowing lights on path)
     ------------------------------------------------------------------------ */
  let futureCanvasStarted = false;

  function initFutureCanvas() {
    if (futureCanvasStarted) return;
    const canvas = $("future-atmosphere");
    if (!canvas) return;
    futureCanvasStarted = true;

    let dims = fitCanvas(canvas);
    let visible = false;
    let rafId = null;

    const skyStars = Array.from({ length: 28 }, () => ({
      x: Math.random(),
      y: Math.random() * 0.34,
      r: 0.9 + Math.random() * 1.5,
      sparkle: Math.random() < 0.35,
      speed: 0.0014 + Math.random() * 0.0022,
      phase: Math.random() * Math.PI * 2,
    }));

    const fireflies = Array.from({ length: 18 }, () => ({
      x: 0.25 + Math.random() * 0.5,
      y: 0.5 + Math.random() * 0.44,
      r: 1.5 + Math.random() * 2.2,
      speed: 0.0007 + Math.random() * 0.001,
      driftX: (Math.random() - 0.5) * 0.04,
      phase: Math.random() * Math.PI * 2,
    }));

    window.addEventListener(
      "resize",
      () => {
        dims = fitCanvas(canvas);
      },
      { passive: true }
    );

    function frame(t) {
      if (!visible) {
        rafId = null;
        return;
      }
      const { ctx, w, h } = dims;
      ctx.clearRect(0, 0, w, h);

      // Upper sky twinkle stars
      for (let i = 0; i < skyStars.length; i++) {
        const s = skyStars[i];
        const a = 0.28 + 0.65 * (0.5 + 0.5 * Math.sin(t * s.speed + s.phase));
        if (s.sparkle) {
          drawFourPointStar(ctx, s.x * w, s.y * h, s.r * 2.1, "#FFF8F0", a);
        } else {
          ctx.globalAlpha = a;
          ctx.fillStyle = "#FFF8F0";
          ctx.beginPath();
          ctx.arc(s.x * w, s.y * h, s.r, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Soft warm glowing lights hovering gently over the winding path
      for (let i = 0; i < fireflies.length; i++) {
        const f = fireflies[i];
        const glow = 0.22 + 0.68 * (0.5 + 0.5 * Math.sin(t * f.speed * 2 + f.phase));
        const fx = (f.x + Math.sin(t * f.speed + f.phase) * f.driftX) * w;
        const fy = (f.y + Math.cos(t * f.speed * 0.9 + f.phase) * 0.025) * h;

        const rad = ctx.createRadialGradient(fx, fy, 0, fx, fy, f.r * 5);
        rad.addColorStop(0, "rgba(255, 248, 240, " + (glow * 0.92).toFixed(2) + ")");
        rad.addColorStop(0.35, "rgba(245, 214, 220, " + (glow * 0.42).toFixed(2) + ")");
        rad.addColorStop(1, "rgba(245, 214, 220, 0)");

        ctx.globalAlpha = 1;
        ctx.fillStyle = rad;
        ctx.beginPath();
        ctx.arc(fx, fy, f.r * 5, 0, Math.PI * 2);
        ctx.fill();
      }

      if (!prefersReducedMotion) {
        rafId = requestAnimationFrame(frame);
      }
    }

    if ("IntersectionObserver" in window) {
      const obs = new IntersectionObserver(
        (entries) => {
          visible = entries[0].isIntersecting;
          if (visible && !rafId) {
            dims = fitCanvas(canvas);
            rafId = requestAnimationFrame(frame);
          }
        },
        { threshold: 0.05 }
      );
      obs.observe(canvas);
    } else {
      visible = true;
      rafId = requestAnimationFrame(frame);
    }
  }

  /* ------------------------------------------------------------------------
     6. Final Ending Canvas (tiny hearts & stars slowly fading into midnight)
     ------------------------------------------------------------------------ */
  let endingCanvasStarted = false;

  function initEndingCanvas() {
    if (endingCanvasStarted) return;
    const canvas = $("ending-particles");
    if (!canvas) return;
    endingCanvasStarted = true;

    let dims = fitCanvas(canvas);
    let visible = false;
    let rafId = null;

    const particles = Array.from({ length: 46 }, (_, i) => ({
      x: Math.random(),
      y: Math.random(),
      vy: 0.00018 + Math.random() * 0.00038,
      drift: (Math.random() - 0.5) * 0.012,
      size: i % 4 === 0 ? 7 + Math.random() * 6 : 1.1 + Math.random() * 1.9,
      kind: i % 4 === 0 ? "heart" : i % 3 === 0 ? "sparkle" : "star",
      phase: Math.random() * Math.PI * 2,
      color: i % 2 === 0 ? "#F5D6DC" : "#FFF8F0",
      baseAlpha: 0.18 + Math.random() * 0.42,
    }));

    window.addEventListener(
      "resize",
      () => {
        dims = fitCanvas(canvas);
      },
      { passive: true }
    );

    function frame(t) {
      if (!visible) {
        rafId = null;
        return;
      }
      const { ctx, w, h } = dims;
      ctx.clearRect(0, 0, w, h);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        if (!prefersReducedMotion) {
          p.y -= p.vy;
          if (p.y < -0.05) {
            p.y = 1.05;
            p.x = Math.random();
          }
        }
        const edgeFade = Math.min(1, Math.min(p.y * 2.8, (1.05 - p.y) * 2.6));
        const twinkle = 0.55 + 0.45 * Math.sin(t * 0.0014 + p.phase);
        const alpha = Math.max(0, p.baseAlpha * twinkle * edgeFade);
        const px = (p.x + Math.sin(t * 0.00055 + p.phase) * p.drift) * w;
        const py = p.y * h;

        if (p.kind === "heart") {
          drawMiniHeart(
            ctx,
            px,
            py,
            p.size,
            p.color,
            alpha,
            Math.sin(t * 0.0008 + p.phase) * 0.2
          );
        } else if (p.kind === "sparkle") {
          drawFourPointStar(ctx, px, py, p.size * 2.1, p.color, alpha);
        } else {
          ctx.globalAlpha = alpha;
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.arc(px, py, p.size, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      ctx.globalAlpha = 1;
      if (!prefersReducedMotion) {
        rafId = requestAnimationFrame(frame);
      }
    }

    if ("IntersectionObserver" in window) {
      const obs = new IntersectionObserver(
        (entries) => {
          visible = entries[0].isIntersecting;
          if (visible && !rafId) {
            dims = fitCanvas(canvas);
            rafId = requestAnimationFrame(frame);
          }
        },
        { threshold: 0.05 }
      );
      obs.observe(canvas);
    } else {
      visible = true;
      rafId = requestAnimationFrame(frame);
    }
  }

  /* ------------------------------------------------------------------------
     7. Scroll Reveal Observer & Dark/Light Surface Theme Sync
     ------------------------------------------------------------------------ */
  let scrollObserver = null;

  function refreshScrollObserver() {
    const items = document.querySelectorAll(".reveal-on-scroll:not(.is-visible)");
    if (!items.length) return;

    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
      items.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    if (!scrollObserver) {
      scrollObserver = new IntersectionObserver(
        (entries, obs) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              obs.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.1, rootMargin: "0px 0px -36px 0px" }
      );
    }

    items.forEach((el) => scrollObserver.observe(el));
  }

  function isPointOverDarkSurface(y) {
    if (root.getAttribute("data-app-state") === "locked") return true;
    const fc = $("final-closing");
    if (fc && fc.classList.contains("is-open")) return true;
    const sur = $("secret-surprise");
    if (sur && sur.classList.contains("is-open")) return true;
    const lb = $("photo-lightbox");
    if (lb && lb.classList.contains("is-open")) return true;
    const ny = $("new-year-welcome");
    if (ny) {
      const rect = ny.getBoundingClientRect();
      if (y >= rect.top && y <= rect.bottom) return true;
    }
    const ending = $("ending");
    if (ending) {
      const rect = ending.getBoundingClientRect();
      if (y >= rect.top + 80 && y <= rect.bottom) return true;
    }
    return false;
  }

  function updateSurfaceThemes() {
    const toggle = $("music-toggle");
    const widget = $("music-widget");
    if (toggle) {
      const rect = toggle.getBoundingClientRect();
      const overDark = isPointOverDarkSurface(rect.top + rect.height / 2);
      toggle.classList.toggle("is-on-dark", overDark);
      if (widget) widget.classList.toggle("is-on-dark", overDark);
    }
  }

  window.addEventListener("scroll", updateSurfaceThemes, { passive: true });
  window.addEventListener("resize", updateSurfaceThemes, { passive: true });

  /* ------------------------------------------------------------------------
     8. Interactive Heart Cursor (Desktop) & Gentle Tap Particles (Mobile)
     ------------------------------------------------------------------------ */
  function initCursorAndParticles() {
    const layer = $("cursor-particles");
    if (!layer || prefersReducedMotion) return;

    const MAX_PARTICLES = 26;
    let activeCount = 0;

    function spawnParticle(x, y, opts) {
      if (activeCount >= MAX_PARTICLES || document.hidden) return;
      activeCount++;

      const dark = isPointOverDarkSurface(y);
      const isSparkle = opts.kind === "sparkle" || Math.random() < 0.28;
      const size = opts.size || (isSparkle ? 8 + Math.random() * 6 : 7 + Math.random() * 8);
      const lightPalette = ["#C98291", "#702D43", "#E5B4BF", "#B67385"];
      const darkPalette = ["#F5D6DC", "#FFF8F0", "#EBBBC6", "#F7E2CC"];
      const palette = dark ? darkPalette : lightPalette;
      const color = palette[Math.floor(Math.random() * palette.length)];

      const el = document.createElement("span");
      el.className = "cursor-particle";
      el.style.width = size + "px";
      el.style.height = size + "px";
      el.style.color = color;
      el.style.setProperty("--p-x", x + "px");
      el.style.setProperty("--p-y", y + "px");
      el.style.setProperty("--p-drift", ((Math.random() - 0.5) * (opts.spread || 42)).toFixed(1) + "px");
      el.style.setProperty("--p-rise", (opts.rise || 48 + Math.random() * 34).toFixed(1) + "px");
      el.style.setProperty("--p-rot", ((Math.random() - 0.5) * 32).toFixed(1) + "deg");
      el.style.setProperty("--p-spin", ((Math.random() - 0.5) * 38).toFixed(1) + "deg");
      el.style.setProperty("--p-dur", (opts.dur || 1.15 + Math.random() * 0.45).toFixed(2) + "s");
      el.style.setProperty("--p-opacity", dark ? "0.86" : "0.78");
      el.innerHTML =
        '<svg viewBox="0 0 24 24" fill="currentColor">' +
        '<path d="' +
        (isSparkle ? SPARKLE_PATH : HEART_PATH) +
        '"/></svg>';

      layer.appendChild(el);
      el.addEventListener(
        "animationend",
        () => {
          el.remove();
          activeCount = Math.max(0, activeCount - 1);
        },
        { once: true }
      );
    }

    if (hasFinePointer) {
      const cursor = $("custom-cursor");
      document.body.classList.add("has-custom-cursor");

      let mouseX = -100;
      let mouseY = -100;
      let curX = -100;
      let curY = -100;
      let visible = false;
      let lastSpawnX = 0;
      let lastSpawnY = 0;
      let lastSpawnTime = 0;

      function animateCursor() {
        curX += (mouseX - curX) * 0.28;
        curY += (mouseY - curY) * 0.28;
        if (cursor) {
          cursor.style.transform =
            "translate3d(" + curX.toFixed(1) + "px," + curY.toFixed(1) + "px,0)";
        }
        requestAnimationFrame(animateCursor);
      }
      requestAnimationFrame(animateCursor);

      window.addEventListener(
        "mousemove",
        (e) => {
          mouseX = e.clientX;
          mouseY = e.clientY;
          if (!visible) {
            curX = mouseX;
            curY = mouseY;
            visible = true;
            if (cursor) cursor.classList.add("is-visible");
          }
          if (cursor) {
            cursor.classList.toggle("is-on-dark", isPointOverDarkSurface(mouseY));
            const target = e.target;
            const isSecret =
              target &&
              typeof target.closest === "function" &&
              Boolean(target.closest("#secret-preview-star, #secret-heart-btn"));
            const interactive =
              !isSecret &&
              target &&
              typeof target.closest === "function" &&
              target.closest("a, button, [role='button'], .polaroid");
            cursor.classList.toggle("is-hovering", Boolean(interactive));
          }

          const now = performance.now();
          const dist = Math.hypot(mouseX - lastSpawnX, mouseY - lastSpawnY);
          if (dist >= 34 || now - lastSpawnTime >= 95) {
            lastSpawnX = mouseX;
            lastSpawnY = mouseY;
            lastSpawnTime = now;
            spawnParticle(
              mouseX + (Math.random() - 0.5) * 10,
              mouseY + (Math.random() - 0.5) * 8,
              { spread: 34, rise: 42 + Math.random() * 28 }
            );
          }
        },
        { passive: true }
      );

      window.addEventListener("mousedown", () => {
        if (cursor) cursor.classList.add("is-pressed");
      });
      window.addEventListener("mouseup", () => {
        if (cursor) cursor.classList.remove("is-pressed");
      });
      document.addEventListener("mouseleave", () => {
        visible = false;
        if (cursor) cursor.classList.remove("is-visible");
      });
    } else {
      // Touch / mobile: gentle heart burst on tap (never replaces cursor)
      window.addEventListener(
        "pointerdown",
        (e) => {
          if (
            e.target &&
            typeof e.target.closest === "function" &&
            e.target.closest("#secret-preview-star, #secret-heart-btn")
          ) {
            return;
          }
          const count = 4;
          for (let i = 0; i < count; i++) {
            setTimeout(() => {
              spawnParticle(
                e.clientX + (Math.random() - 0.5) * 26,
                e.clientY + (Math.random() - 0.5) * 14,
                {
                  kind: i === 0 ? "heart" : undefined,
                  size: 8 + Math.random() * 7,
                  spread: 56,
                  rise: 54 + Math.random() * 32,
                  dur: 1.2 + Math.random() * 0.4,
                }
              );
            }, i * 55);
          }
        },
        { passive: true }
      );
    }
  }

  /* ------------------------------------------------------------------------
     9. Optional Ordered Music Playlist Player (Never Autoplays)
     ------------------------------------------------------------------------ */
  function initMusicToggle() {
    const toggle = $("music-toggle");
    const prevBtn = $("music-prev");
    const nextBtn = $("music-next");
    const widget = $("music-widget");
    const volSlider = $("music-volume");
    const audio = $("bg-audio");
    const label = $("music-toggle-label");
    if (!toggle || !audio) return;

    const musicCfg = cfg.music || {};
    const rawPlaylist = Array.isArray(musicCfg.playlist)
      ? musicCfg.playlist.filter((t) => t && typeof t.src === "string" && t.src.trim())
      : [];
    const playlist =
      rawPlaylist.length > 0
        ? rawPlaylist
        : musicCfg.src && musicCfg.src.trim()
        ? [{ title: musicCfg.title || "Our Song", artist: "", src: musicCfg.src.trim() }]
        : [];

    const playLabel = musicCfg.playLabel || "Play music";
    const pauseLabel = musicCfg.pauseLabel || "Pause music";
    const missingHint =
      musicCfg.missingHint ||
      "Add MP3 files to assets/music/ and list them in music.playlist inside config.js.";

    let trackIndex = 0;
    let targetVolume =
      typeof musicCfg.defaultVolume === "number" ? musicCfg.defaultVolume : 0.45;
    let isPlaying = false;
    let fadeTimer = null;
    let consecutiveErrors = 0;

    function currentTrack() {
      return playlist[trackIndex] || null;
    }

    function updateMediaSession() {
      if (!("mediaSession" in navigator) || !currentTrack()) return;
      const t = currentTrack();
      try {
        navigator.mediaSession.metadata = new MediaMetadata({
          title: t.title || "Our Song",
          artist: t.artist || "",
          album: "Our Story, Still Unfolding",
        });
      } catch (_) {}
    }

    function formatTrackNotice(t) {
      if (!t) return "";
      return (t.title || "Song " + (trackIndex + 1)) +
        (t.artist ? " — " + t.artist : "") +
        " (" + (trackIndex + 1) + "/" + playlist.length + ")";
    }

    function loadTrack(index, shouldReload) {
      if (!playlist.length) return;
      trackIndex = (index + playlist.length) % playlist.length;
      const t = currentTrack();
      audio.src = t.src.trim();
      if (shouldReload) audio.load();
      updateMediaSession();
      const titleText = isPlaying
        ? "Now playing: " + formatTrackNotice(t)
        : "Play: " + formatTrackNotice(t);
      toggle.setAttribute("title", titleText);
    }

    function setPlayingUI(playing) {
      isPlaying = playing;
      toggle.classList.toggle("is-playing", playing);
      if (widget) widget.classList.toggle("is-playing", playing);
      toggle.setAttribute("aria-pressed", String(playing));
      const text = playing ? pauseLabel : playLabel;
      toggle.setAttribute("aria-label", text);
      if (label) label.textContent = text;
      const t = currentTrack();
      if (t) {
        toggle.setAttribute(
          "title",
          (playing ? "Now playing: " : "Play: ") + formatTrackNotice(t)
        );
      } else {
        toggle.setAttribute("title", text);
      }
    }

    function fadeVolume(targetVol, onDone) {
      if (fadeTimer) clearInterval(fadeTimer);
      const startVol = audio.volume;
      const steps = 16;
      let step = 0;
      fadeTimer = setInterval(() => {
        step++;
        const progress = step / steps;
        audio.volume = Math.max(
          0,
          Math.min(1, startVol + (targetVol - startVol) * progress)
        );
        if (step >= steps) {
          clearInterval(fadeTimer);
          fadeTimer = null;
          if (onDone) onDone();
        }
      }, 35);
    }

    function playCurrent(announce) {
      if (!playlist.length) {
        showToast(missingHint);
        return;
      }
      const playPromise = audio.play();
      if (playPromise && typeof playPromise.then === "function") {
        playPromise
          .then(() => {
            consecutiveErrors = 0;
            setPlayingUI(true);
            fadeVolume(targetVolume);
            if (announce) showToast("♪ " + formatTrackNotice(currentTrack()));
          })
          .catch(() => {
            setPlayingUI(false);
            showToast(missingHint);
          });
      } else {
        consecutiveErrors = 0;
        setPlayingUI(true);
        fadeVolume(targetVolume);
        if (announce) showToast("♪ " + formatTrackNotice(currentTrack()));
      }
    }

    function stepTrack(delta, announce) {
      if (!playlist.length) {
        showToast(missingHint);
        return;
      }
      const wasPlaying = isPlaying || !audio.paused;
      loadTrack(trackIndex + delta, true);
      if (wasPlaying || announce) {
        audio.volume = 0;
        playCurrent(true);
      } else {
        showToast("♪ " + formatTrackNotice(currentTrack()));
      }
    }

    if (volSlider) {
      volSlider.value = String(targetVolume);
      volSlider.addEventListener("input", () => {
        targetVolume = Math.max(0, Math.min(1, parseFloat(volSlider.value)));
        if (fadeTimer) {
          clearInterval(fadeTimer);
          fadeTimer = null;
        }
        if (isPlaying) audio.volume = targetVolume;
      });
    }

    if (playlist.length <= 1) {
      if (prevBtn) prevBtn.disabled = true;
      if (nextBtn) nextBtn.disabled = true;
    }

    if (playlist.length > 0) {
      audio.volume = 0;
      loadTrack(0, false);
    }

    // Automatically advance to the next song, repeating from track 1 after the last song
    audio.addEventListener("ended", () => {
      consecutiveErrors = 0;
      loadTrack(trackIndex + 1, true);
      audio.volume = Math.min(targetVolume, 0.15);
      playCurrent(true);
    });

    // Skip gracefully if a file fails to load (stops once all tracks have been tried)
    audio.addEventListener("error", () => {
      consecutiveErrors++;
      if (playlist.length > 1 && consecutiveErrors < playlist.length) {
        loadTrack(trackIndex + 1, true);
        if (isPlaying) playCurrent(false);
      } else {
        setPlayingUI(false);
        showToast(missingHint);
      }
    });

    if (prevBtn) {
      prevBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        stepTrack(-1, isPlaying);
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        stepTrack(1, isPlaying);
      });
    }

    toggle.addEventListener("click", () => {
      if (!playlist.length) {
        showToast(missingHint);
        return;
      }
      if (!isPlaying && audio.paused) {
        if (audio.ended) loadTrack(trackIndex + 1, true);
        playCurrent(true);
      } else {
        if (fadeTimer) {
          clearInterval(fadeTimer);
          fadeTimer = null;
        }
        fadeVolume(0, () => {
          audio.pause();
          setPlayingUI(false);
        });
      }
    });

    if ("mediaSession" in navigator) {
      try {
        navigator.mediaSession.setActionHandler("play", () => playCurrent(false));
        navigator.mediaSession.setActionHandler("pause", () => {
          audio.pause();
          setPlayingUI(false);
        });
        navigator.mediaSession.setActionHandler("previoustrack", () => stepTrack(-1, true));
        navigator.mediaSession.setActionHandler("nexttrack", () => stepTrack(1, true));
      } catch (_) {}
    }

    // Small helper for automated QA inspection
    window.__musicPlayerState = () => ({
      count: playlist.length,
      index: trackIndex,
      src: audio.getAttribute("src"),
      title: currentTrack() ? currentTrack().title : null,
      playing: isPlaying,
      paused: audio.paused,
      volume: targetVolume,
    });
  }

  /* ------------------------------------------------------------------------
     9b. Tiny Heart Burst Helper (reused for sticky notes & reminder cards)
     ------------------------------------------------------------------------ */
  function spawnNoteHearts(x, y, count) {
    const layer = $("cursor-particles");
    if (!layer || prefersReducedMotion) return;
    const colors = ["#C98291", "#702D43", "#E9B6C1", "#D9A0AC", "#B49BC9"];
    const total = count || 5;
    for (let i = 0; i < total; i++) {
      setTimeout(() => {
        const el = document.createElement("span");
        const isSparkle = i === total - 1;
        const size = isSparkle ? 10 : 9 + Math.random() * 8;
        el.className = "cursor-particle";
        el.style.width = size + "px";
        el.style.height = size + "px";
        el.style.color = colors[i % colors.length];
        el.style.setProperty("--p-x", (x + (Math.random() - 0.5) * 34) + "px");
        el.style.setProperty("--p-y", (y + (Math.random() - 0.5) * 14) + "px");
        el.style.setProperty("--p-drift", ((Math.random() - 0.5) * 58).toFixed(1) + "px");
        el.style.setProperty("--p-rise", (52 + Math.random() * 38).toFixed(1) + "px");
        el.style.setProperty("--p-rot", ((Math.random() - 0.5) * 30).toFixed(1) + "deg");
        el.style.setProperty("--p-spin", ((Math.random() - 0.5) * 40).toFixed(1) + "deg");
        el.style.setProperty("--p-dur", (1.05 + Math.random() * 0.4).toFixed(2) + "s");
        el.style.setProperty("--p-opacity", "0.9");
        el.innerHTML =
          '<svg viewBox="0 0 24 24" fill="currentColor"><path d="' +
          (isSparkle ? SPARKLE_PATH : HEART_PATH) +
          '"/></svg>';
        layer.appendChild(el);
        el.addEventListener("animationend", () => el.remove(), { once: true });
      }, i * 55);
    }
  }

  function attachHeartBurst(el) {
    el.addEventListener("click", (e) => {
      const rect = el.getBoundingClientRect();
      const x = e.clientX || rect.left + rect.width / 2;
      const y = e.clientY || rect.top + rect.height / 2;
      spawnNoteHearts(x, y, 5);
    });
  }

  /* ------------------------------------------------------------------------
     9c. Hand-Crafted Inline SVG Stickers for Each Month of 2026
         (Zero fake couple photos or stock imagery)
     ------------------------------------------------------------------------ */
  function getMonthSticker(theme) {
    const map = {
      january: {
        caption: "Exam prep & tiny flowers",
        svg: '<svg viewBox="0 0 220 110" fill="none" stroke="#8B7468" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round">' +
          '<rect x="26" y="18" width="60" height="74" rx="5" fill="#FFF8F0"/>' +
          '<line x1="36" y1="34" x2="76" y2="34" stroke="#C98291"/><line x1="36" y1="46" x2="72" y2="46"/><line x1="36" y1="58" x2="68" y2="58"/><line x1="36" y1="70" x2="62" y2="70"/>' +
          '<circle cx="132" cy="42" r="9" fill="#F5D6DC"/><path d="M117 82c0-11 7-19 15-19s15 8 15 19" fill="#FDEBF0"/>' +
          '<circle cx="164" cy="42" r="9" fill="#FEF5D8"/><path d="M149 82c0-11 7-19 15-19s15 8 15 19" fill="#FFF6E6"/>' +
          '<path d="M148 30c-2-5 2-9 5-4 3-5 7-1 5 4-2 4-5 6-5 6s-3-2-5-6Z" fill="#C98291" stroke="none"/>' +
          '<circle cx="102" cy="80" r="4" fill="#F5D6DC" stroke="none"/><circle cx="195" cy="30" r="3.5" fill="#E4D7F0" stroke="none"/>' +
          '<path d="M95 28q4-8 8 0" stroke="#99AA8C"/>' +
          '</svg>',
      },
      february: {
        caption: "One little message",
        svg: '<svg viewBox="0 0 220 110" fill="none" stroke="#8B7468" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round">' +
          '<rect x="44" y="14" width="48" height="82" rx="9" fill="#FFFDF9"/>' +
          '<line x1="62" y1="22" x2="74" y2="22" stroke-width="1.2"/><circle cx="68" cy="87" r="2.2" fill="#C98291" stroke="none"/>' +
          '<rect x="52" y="34" width="26" height="12" rx="5" fill="#F5D6DC" stroke="none"/>' +
          '<rect x="58" y="52" width="26" height="12" rx="5" fill="#F2ECF8" stroke="none"/>' +
          '<rect x="112" y="24" width="76" height="26" rx="10" fill="#FDEBF0"/>' +
          '<line x1="126" y1="37" x2="174" y2="37" stroke="#C98291"/>' +
          '<rect x="122" y="58" width="66" height="24" rx="10" fill="#F2ECF8"/>' +
          '<line x1="136" y1="70" x2="172" y2="70" stroke="#9A84B4"/>' +
          '<path d="M104 42c-2-5 2-9 5-4 3-5 7-1 5 4-2 4-5 6-5 6s-3-2-5-6Z" fill="#702D43" stroke="none"/>' +
          '</svg>',
      },
      march: {
        caption: "Vocab cards, calls & trains",
        svg: '<svg viewBox="0 0 220 110" fill="none" stroke="#8B7468" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round">' +
          '<rect x="18" y="20" width="64" height="42" rx="5" fill="#FEF5D8" transform="rotate(-5 50 41)"/>' +
          '<text x="50" y="42" text-anchor="middle" fill="#702D43" stroke="none" font-family="Cormorant Garamond, Georgia, serif" font-size="11" font-style="italic">Hallo</text>' +
          '<text x="50" y="54" text-anchor="middle" fill="#8B7468" stroke="none" font-family="Lora, Georgia, serif" font-size="8">Deutsch ♡</text>' +
          '<rect x="96" y="18" width="66" height="32" rx="4" fill="#FDEBF0"/>' +
          '<line x1="112" y1="18" x2="112" y2="50" stroke-dasharray="2 3"/><text x="136" y="38" text-anchor="middle" fill="#702D43" stroke="none" font-family="Cormorant Garamond, Georgia, serif" font-size="9" letter-spacing="1">TRAIN</text>' +
          '<path d="M40 88a18 18 0 0 1 36 0" stroke="#702D43" stroke-width="2"/><rect x="34" y="76" width="9" height="16" rx="4" fill="#F5D6DC"/><rect x="73" y="76" width="9" height="16" rx="4" fill="#F5D6DC"/>' +
          '<path d="M126 78c4-14 38-14 42 0" stroke="#9A84B4" stroke-width="2.2"/><rect x="122" y="76" width="12" height="9" rx="3" fill="#F2ECF8"/><rect x="160" y="76" width="12" height="9" rx="3" fill="#F2ECF8"/>' +
          '<circle cx="192" cy="36" r="6" fill="#F5D6DC" stroke="none"/><circle cx="192" cy="36" r="2.2" fill="#FFF8F0" stroke="none"/>' +
          '</svg>',
      },
      april: {
        caption: "April 18 & April 20",
        svg: '<svg viewBox="0 0 220 110" fill="none" stroke="#8B7468" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round">' +
          '<rect x="24" y="20" width="76" height="70" rx="6" fill="#FFFDF9"/>' +
          '<rect x="24" y="20" width="76" height="20" rx="6" fill="#F5D6DC" stroke="none"/>' +
          '<text x="62" y="34" text-anchor="middle" fill="#702D43" stroke="none" font-family="Cormorant Garamond, Georgia, serif" font-size="10" letter-spacing="1.5">APRIL</text>' +
          '<circle cx="46" cy="64" r="11" fill="#FEF5D8"/><text x="46" y="68" text-anchor="middle" fill="#702D43" stroke="none" font-family="Cormorant Garamond, Georgia, serif" font-size="11">18</text>' +
          '<circle cx="78" cy="64" r="11" fill="#FDEBF0"/><text x="78" y="68" text-anchor="middle" fill="#702D43" stroke="none" font-family="Cormorant Garamond, Georgia, serif" font-size="11">20</text>' +
          '<rect x="122" y="24" width="66" height="66" rx="5" fill="#FFF6E6"/>' +
          '<line x1="134" y1="24" x2="134" y2="90" stroke="#C98291" stroke-dasharray="3 3"/>' +
          '<line x1="142" y1="42" x2="178" y2="42"/><line x1="142" y1="54" x2="174" y2="54"/><line x1="142" y1="66" x2="168" y2="66"/>' +
          '<path d="M168 78c-2-4 2-7 4-3 2-4 6-1 4 3-1 3-4 5-4 5s-3-2-4-5Z" fill="#C98291" stroke="none"/>' +
          '</svg>',
      },
      may: {
        caption: "Eid lanterns & saved story",
        svg: '<svg viewBox="0 0 220 110" fill="none" stroke="#8B7468" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round">' +
          '<path d="M84 26a26 26 0 1 0 12 48 20 20 0 1 1-12-48Z" fill="#FEF5D8" stroke="#D8B56C"/>' +
          '<line x1="138" y1="12" x2="138" y2="30"/><path d="M128 38l10-8 10 8-2 24h-16l-2-24Z" fill="#FDEBF0"/><circle cx="138" cy="48" r="3" fill="#E4BE9E" stroke="none"/>' +
          '<line x1="174" y1="10" x2="174" y2="24"/><path d="M165 31l9-7 9 7-2 20h-14l-2-20Z" fill="#F2ECF8"/><circle cx="174" cy="40" r="2.6" fill="#E4BE9E" stroke="none"/>' +
          '<path d="M114 26l2 5 5 2-5 2-2 5-2-5-5-2 5-2 2-5Z" fill="#C98291" stroke="none"/>' +
          '<path d="M56 30l1.4 3.6 3.6 1.4-3.6 1.4-1.4 3.6-1.4-3.6-3.6-1.4 3.6-1.4 1.4-3.6Z" fill="#D8B56C" stroke="none"/>' +
          '<rect x="122" y="70" width="66" height="22" rx="6" fill="#FFFDF9"/>' +
          '<text x="155" y="85" text-anchor="middle" fill="#702D43" stroke="none" font-family="Cormorant Garamond, Georgia, serif" font-size="9" font-style="italic">Eid Mubarak</text>' +
          '</svg>',
      },
      june: {
        caption: "Books, suitcase & new skies",
        svg: '<svg viewBox="0 0 220 110" fill="none" stroke="#8B7468" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round">' +
          '<rect x="26" y="42" width="62" height="16" rx="3" fill="#F5D6DC"/><rect x="30" y="58" width="62" height="16" rx="3" fill="#FEF5D8"/><rect x="24" y="74" width="64" height="16" rx="3" fill="#F2ECF8"/>' +
          '<text x="58" y="53" text-anchor="middle" fill="#702D43" stroke="none" font-family="Cormorant Garamond, Georgia, serif" font-size="8.5">DEUTSCH</text>' +
          '<rect x="120" y="46" width="54" height="42" rx="7" fill="#FFF6E6"/>' +
          '<path d="M138 46v-7a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4v7"/><line x1="133" y1="46" x2="133" y2="88" stroke="#C98291"/><line x1="161" y1="46" x2="161" y2="88" stroke="#C98291"/>' +
          '<path d="M98 30Q142 6 184 22" stroke="#C98291" stroke-dasharray="3 4"/>' +
          '<path d="M178 16l20 4-16 10-1-7-3-7Z" fill="#FFFDF9"/>' +
          '</svg>',
      },
      july: {
        caption: "Match rivalry & July 15 🎂",
        svg: '<svg viewBox="0 0 220 110" fill="none" stroke="#8B7468" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round">' +
          '<circle cx="46" cy="58" r="24" fill="#FFFDF9"/><polygon points="46,44 56,51 52,63 40,63 36,51" fill="#17182E" stroke="none"/>' +
          '<line x1="46" y1="44" x2="46" y2="34"/><line x1="56" y1="51" x2="67" y2="47"/><line x1="36" y1="51" x2="25" y2="47"/><line x1="40" y1="63" x2="32" y2="74"/><line x1="52" y1="63" x2="60" y2="74"/>' +
          '<rect x="92" y="54" width="54" height="32" rx="5" fill="#FDEBF0"/>' +
          '<path d="M92 64q9 8 18 0t18 0 18 0" stroke="#C98291" fill="#FFFDF9"/>' +
          '<line x1="119" y1="38" x2="119" y2="54" stroke="#702D43" stroke-width="2"/><path d="M119 28c3 4 3 8 0 10-3-2-3-6 0-10Z" fill="#E9B467" stroke="none"/>' +
          '<circle cx="182" cy="56" r="20" fill="#FEF5D8"/><line x1="182" y1="56" x2="182" y2="42"/><line x1="182" y1="56" x2="192" y2="56"/>' +
          '<text x="182" y="90" text-anchor="middle" fill="#702D43" stroke="none" font-family="Cormorant Garamond, Georgia, serif" font-size="9">12:00</text>' +
          '</svg>',
      },
      august: {
        caption: "Onam, scooter & night ride",
        svg: '<svg viewBox="0 0 220 110" fill="none" stroke="#8B7468" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round">' +
          '<circle cx="48" cy="58" r="24" fill="#FEF5D8" stroke="#D8B56C"/><circle cx="48" cy="58" r="15" fill="#FDEBF0" stroke="#C98291"/><circle cx="48" cy="58" r="6" fill="#702D43" stroke="none"/>' +
          '<circle cx="108" cy="78" r="10" fill="#FFFDF9"/><circle cx="152" cy="78" r="10" fill="#FFFDF9"/>' +
          '<path d="M108 78h16l10-18h14l4 18M138 60l4-18h-8" stroke="#702D43" stroke-width="1.7"/>' +
          '<rect x="114" y="60" width="18" height="8" rx="4" fill="#F5D6DC" stroke="none"/>' +
          '<path d="M188 26c-8 0-14 6-14 14 0 11 14 25 14 25s14-14 14-25c0-8-6-14-14-14Z" fill="#FDEBF0" stroke="#702D43"/>' +
          '<circle cx="188" cy="40" r="4.5" fill="#702D43" stroke="none"/>' +
          '<path d="M104 26l1.5 3.5 3.5 1.5-3.5 1.5-1.5 3.5-1.5-3.5-3.5-1.5 3.5-1.5 1.5-3.5Z" fill="#D8B56C" stroke="none"/>' +
          '</svg>',
      },
      september: {
        caption: "Movies, songs & Sept 29",
        svg: '<svg viewBox="0 0 220 110" fill="none" stroke="#8B7468" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round">' +
          '<rect x="26" y="34" width="90" height="44" rx="5" fill="#FFF6E6" transform="rotate(-4 71 56)"/>' +
          '<line x1="52" y1="33" x2="50" y2="77" stroke-dasharray="3 3"/>' +
          '<text x="82" y="54" text-anchor="middle" fill="#702D43" stroke="none" font-family="Cormorant Garamond, Georgia, serif" font-size="10" letter-spacing="1.4">CINEMA</text>' +
          '<text x="82" y="68" text-anchor="middle" fill="#8B7468" stroke="none" font-family="Cormorant Garamond, Georgia, serif" font-size="8">SEPT 29 ♡</text>' +
          '<path d="M148 76V34l30-8v42" stroke="#702D43" stroke-width="1.6"/>' +
          '<circle cx="141" cy="76" r="7" fill="#F5D6DC"/><circle cx="171" cy="68" r="7" fill="#F2ECF8"/>' +
          '<circle cx="195" cy="34" r="3.5" fill="#C98291" stroke="none"/>' +
          '<path d="M126 24q6-6 12 0" stroke="#99AA8C"/>' +
          '</svg>',
      },
      october: {
        caption: "White flower & October 31 🤍",
        svg: '<svg viewBox="0 0 220 110" fill="none" stroke="#8B7468" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round">' +
          '<path d="M22 72c18-10 34-10 46 0 12-10 28-10 46 0V36c-18-8-34-8-46 2-12-10-28-10-46-2v36Z" fill="#FFFDF9"/>' +
          '<line x1="68" y1="38" x2="68" y2="72" stroke="#C98291"/>' +
          '<path d="M144 82V50" stroke="#99AA8C" stroke-width="1.6"/>' +
          '<circle cx="144" cy="38" r="14" fill="#FFFDF9" stroke="#D9C5C9"/><circle cx="144" cy="38" r="5" fill="#FEF5D8" stroke="#D8B56C"/>' +
          '<rect x="166" y="54" width="38" height="28" rx="4" fill="#FDEBF0"/><path d="M166 56l19 14 19-14"/><circle cx="185" cy="69" r="3.2" fill="#702D43" stroke="none"/>' +
          '<path d="M122 24c-2-3 2-6 4-2 2-4 6-1 4 2l-4 4-4-4Z" fill="#C98291" stroke="none"/>' +
          '</svg>',
      },
      november: {
        caption: "Her YES & our songs",
        svg: '<svg viewBox="0 0 220 110" fill="none" stroke="#8B7468" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round">' +
          '<circle cx="70" cy="54" r="28" fill="#702D43" stroke="none" opacity="0.92"/>' +
          '<circle cx="70" cy="54" r="22" fill="none" stroke="#F5D6DC" stroke-width="1" opacity="0.7"/>' +
          '<path d="M70 67s-11-7-13-14c-1.5-5 1.8-9.5 6.5-9.5 2.6 0 4.9 1.3 6.5 3.5 1.6-2.2 3.9-3.5 6.5-3.5 4.7 0 8 4.5 6.5 9.5-2 7-13 14-13 14Z" fill="#FDEBF0" stroke="none"/>' +
          '<text x="70" y="96" text-anchor="middle" fill="#702D43" stroke="none" font-family="Caveat, Georgia, serif" font-size="14">YES 🤍</text>' +
          '<path d="M142 74V36l26-7v38" stroke="#702D43" stroke-width="1.6"/>' +
          '<circle cx="135" cy="74" r="6.5" fill="#F5D6DC"/><circle cx="161" cy="67" r="6.5" fill="#F2ECF8"/>' +
          '<path d="M188 30l1.6 4 4 1.6-4 1.6-1.6 4-1.6-4-4-1.6 4-1.6 1.6-4Z" fill="#C98291" stroke="none"/>' +
          '</svg>',
      },
      december: {
        caption: "Video calls & midnight sparks",
        svg: '<svg viewBox="0 0 220 110" fill="none" stroke="#8B7468" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round">' +
          '<rect x="22" y="24" width="84" height="58" rx="8" fill="#17182E" stroke="#8B7468"/>' +
          '<circle cx="52" cy="50" r="9" fill="#F5D6DC" stroke="none"/><circle cx="76" cy="50" r="9" fill="#FEF5D8" stroke="none"/>' +
          '<path d="M64 40c-1.5-2.5 1.5-5 3-2 1.5-3 4.5-.5 3 2l-3 3-3-3Z" fill="#C98291" stroke="none"/>' +
          '<rect x="124" y="26" width="54" height="54" rx="6" fill="#FFFDF9"/>' +
          '<rect x="124" y="26" width="54" height="16" rx="6" fill="#F2ECF8" stroke="none"/>' +
          '<text x="151" y="38" text-anchor="middle" fill="#702D43" stroke="none" font-family="Cormorant Garamond, Georgia, serif" font-size="9" letter-spacing="1.4">DEC</text>' +
          '<text x="151" y="64" text-anchor="middle" fill="#702D43" stroke="none" font-family="Cormorant Garamond, Georgia, serif" font-size="18">2026</text>' +
          '<path d="M192 20v16M184 28h16M187 23l10 10M197 23l-10 10" stroke="#C98291" stroke-width="1.2"/>' +
          '<path d="M196 66l2 5 5 2-5 2-2 5-2-5-5-2 5-2 2-5Z" fill="#D8B56C" stroke="none"/>' +
          '</svg>',
      },
    };
    return map[theme] || map.january;
  }

  /* ------------------------------------------------------------------------
     9d. Interactive 2026 Memory Scrapbook (12 Months + Final Page)
     ------------------------------------------------------------------------ */
  function initScrapbook2026() {
    const sb = cfg.scrapbook2026;
    const pillsWrap = $("scrapbook-pills");
    const track = $("scrapbook-track");
    const viewport = $("scrapbook-viewport");
    const prevBtn = $("scrapbook-prev");
    const nextBtn = $("scrapbook-next");
    const progressFill = $("scrapbook-progress-fill");
    const progressLabel = $("scrapbook-progress-label");
    const counter = $("scrapbook-counter");
    if (!sb || !Array.isArray(sb.months) || !track || !viewport) return;

    setText("scrapbook26-eyebrow", sb.eyebrow);
    setText("scrapbook26-heading", sb.heading);
    setText("scrapbook26-subtitle", sb.subtitle);

    const months = sb.months;
    const totalPages = months.length + 1; // 12 months + Final Page
    let currentIndex = 0;

    track.innerHTML = "";
    if (pillsWrap) pillsWrap.innerHTML = "";

    function makeMonthPhotoEl(photo, photoIdx, monthPhotos, monthTitle) {
      const fig = document.createElement("figure");
      fig.className = "month-photo";
      if (photo.style === "story") fig.classList.add("month-photo--story");
      if (photo.featured) fig.classList.add("month-photo--hero");
      fig.setAttribute("role", "button");
      fig.setAttribute("tabindex", "0");
      fig.setAttribute(
        "aria-label",
        "Enlarge photo: " + (photo.label || photo.filename || monthTitle)
      );

      const frame = document.createElement("div");
      frame.className = "month-photo__frame";

      if (photo.style === "story") {
        const bar = document.createElement("div");
        bar.className = "month-photo__story-bar";
        bar.setAttribute("aria-hidden", "true");
        frame.appendChild(bar);
      }

      const addPlaceholder = () => {
        frame.innerHTML = "";
        if (photo.style === "story") {
          const bar = document.createElement("div");
          bar.className = "month-photo__story-bar";
          bar.setAttribute("aria-hidden", "true");
          frame.appendChild(bar);
        }
        frame.insertAdjacentHTML(
          "beforeend",
          '<svg class="month-photo__placeholder-icon" viewBox="0 0 36 36" fill="none" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
            '<rect x="4" y="8" width="28" height="21" rx="3.5"/>' +
            '<path d="M12 8l2-3h8l2 3"/>' +
            '<circle cx="18" cy="18.5" r="5"/>' +
          '</svg>'
        );
        const code = document.createElement("span");
        code.className = "month-photo__placeholder-code";
        code.textContent = photo.filename || photo.placeholder || "photo.jpg";
        frame.appendChild(code);
        if (photo.folder) {
          const hint = document.createElement("span");
          hint.className = "month-photo__hint";
          hint.textContent = photo.folder;
          frame.appendChild(hint);
        }
        requestAnimationFrame(() => {
          if (typeof syncViewportHeight === "function") syncViewportHeight();
        });
      };

      if (photo.src && photo.src.trim()) {
        const img = document.createElement("img");
        img.className = "month-photo__img";
        img.src = photo.src.trim().replace(/ /g, "%20");
        img.alt = photo.alt || photo.label || "2026 memory photograph";
        img.loading = "lazy";
        img.addEventListener("load", syncViewportHeight);
        img.addEventListener("error", addPlaceholder);
        frame.appendChild(img);
      } else {
        addPlaceholder();
      }

      fig.appendChild(frame);
      if (photo.label) {
        const cap = document.createElement("figcaption");
        cap.className = "month-photo__label";
        cap.textContent = photo.label;
        fig.appendChild(cap);
      }

      const openMonthPhoto = () => {
        const lbSet = monthPhotos.map((p) => ({
          src: p.src,
          alt: p.alt,
          filename: p.filename,
          placeholder: p.filename || p.placeholder,
          folder: p.folder || "",
          label: p.label || "",
          date: monthTitle,
        }));
        openLightbox(photoIdx, fig, lbSet);
      };
      fig.addEventListener("click", openMonthPhoto);
      fig.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openMonthPhoto();
        }
      });

      return fig;
    }

    function createPill(label, idx, ariaLabel) {
      if (!pillsWrap) return;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "scrapbook-pill";
      btn.setAttribute("role", "tab");
      btn.setAttribute("aria-selected", idx === 0 ? "true" : "false");
      btn.setAttribute("aria-label", ariaLabel || label);
      btn.textContent = label;
      btn.addEventListener("click", () => goToPage(idx, false));
      pillsWrap.appendChild(btn);
    }

    months.forEach((m, idx) => {
      createPill(
        m.shortLabel || m.month.slice(0, 3),
        idx,
        m.month + " — " + m.title
      );

      const page = document.createElement("article");
      page.className = "scrapbook-page";
      if (idx === 0) page.classList.add("is-active");
      page.setAttribute("data-page-index", String(idx));

      const sheet = document.createElement("div");
      sheet.className = "journal-sheet";
      sheet.setAttribute("data-theme", m.themeColor || "pink");

      sheet.insertAdjacentHTML(
        "beforeend",
        '<span class="journal-sheet__doodle journal-sheet__doodle--tl" aria-hidden="true">♡ ✦</span>' +
        '<span class="journal-sheet__doodle journal-sheet__doodle--tr" aria-hidden="true">✦ ♡</span>'
      );

      // Header
      const header = document.createElement("header");
      header.className = "journal-header";
      const badge = document.createElement("span");
      badge.className = "journal-header__month";
      badge.textContent = m.month + " " + (m.emoji || "");
      const title = document.createElement("h3");
      title.className = "journal-header__title";
      title.textContent = m.title;
      header.appendChild(badge);
      header.appendChild(title);
      sheet.appendChild(header);

      // Dynamic layout: no-photo months, standard photo months, December 7-photo gallery
      const monthPhotos = Array.isArray(m.photos) ? m.photos : [];
      const hasPhotos = monthPhotos.length > 0;
      const isSevenGallery = m.layout === "featured-gallery" || monthPhotos.length === 7;

      const layout = document.createElement("div");
      layout.className = "journal-layout";
      if (!hasPhotos) {
        layout.classList.add("journal-layout--text-only");
      } else if (isSevenGallery) {
        layout.classList.add("journal-layout--featured-gallery");
      }

      // ONE cohesive diary-style sticky note per month (no "Memory 1/2/3" labels)
      const note = document.createElement("div");
      note.className = "sticky-note diary-note";
      note.setAttribute("data-tone", m.noteTone || m.themeColor || "cream");
      note.setAttribute("role", "button");
      note.setAttribute("tabindex", "0");
      note.style.setProperty("--note-tilt", idx % 2 === 0 ? "-0.8deg" : "0.7deg");
      note.style.setProperty("--note-tape", idx % 2 === 0 ? "-1.5deg" : "1.8deg");

      const entriesList = document.createElement("ul");
      entriesList.className = "diary-note__entries";
      const entriesSource = Array.isArray(m.entries) ? m.entries : m.notes || [];
      entriesSource.forEach((entry) => {
        const li = document.createElement("li");
        li.className = "diary-note__entry";
        if (entry.date) {
          const badge = document.createElement("span");
          badge.className = "diary-note__date";
          badge.textContent = entry.date;
          li.appendChild(badge);
        }
        li.appendChild(document.createTextNode(entry.text || ""));
        entriesList.appendChild(li);
      });
      note.appendChild(entriesList);

      const sign = document.createElement("div");
      sign.className = "diary-note__sign";
      sign.setAttribute("aria-hidden", "true");
      sign.textContent = "♡";
      note.appendChild(sign);

      attachHeartBurst(note);
      note.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          const r = note.getBoundingClientRect();
          spawnNoteHearts(r.left + r.width / 2, r.top + r.height / 2, 5);
        }
      });

      const notesCol = document.createElement("div");
      notesCol.className = "journal-notes";
      notesCol.appendChild(note);
      layout.appendChild(notesCol);

      // Visual column (bespoke SVG sticker + photo frames ONLY when month has photos)
      const visCol = document.createElement("div");
      visCol.className = "journal-visuals";

      const stickerData = getMonthSticker(m.visualTheme || m.id);
      const stickerCard = document.createElement("div");
      stickerCard.className = "sticker-card";
      stickerCard.setAttribute("aria-hidden", "true");
      stickerCard.innerHTML = stickerData.svg;
      const stickerCap = document.createElement("span");
      stickerCap.className = "sticker-card__caption";
      stickerCap.textContent = stickerData.caption;
      stickerCard.appendChild(stickerCap);
      visCol.appendChild(stickerCard);

      if (hasPhotos) {
        if (isSevenGallery && m.galleryCaption) {
          const gHead = document.createElement("div");
          gHead.className = "december-gallery-head";
          const gCap = document.createElement("p");
          gCap.className = "december-gallery-caption";
          gCap.textContent = m.galleryCaption;
          gHead.appendChild(gCap);
          visCol.appendChild(gHead);
        }

        const photosWrap = document.createElement("div");
        photosWrap.className = "month-photos";
        if (monthPhotos.length === 1) photosWrap.classList.add("month-photos--one");
        if (monthPhotos.length === 3) photosWrap.classList.add("month-photos--three");
        if (monthPhotos.length === 7) photosWrap.classList.add("month-photos--seven");

        monthPhotos.forEach((p, pIdx) =>
          photosWrap.appendChild(
            makeMonthPhotoEl(p, pIdx, monthPhotos, m.month + " 2026")
          )
        );
        visCol.appendChild(photosWrap);
      }

      layout.appendChild(visCol);
      sheet.appendChild(layout);

      // Monthly relationship reminder (only rendered when provided)
      if (m.reminder && m.reminder.trim()) {
        const rem = document.createElement("div");
        rem.className = "journal-reminder";
        const remEye = document.createElement("p");
        remEye.className = "journal-reminder__eyebrow";
        remEye.textContent = "A Little Reminder for Us ♡";
        const remText = document.createElement("p");
        remText.className = "journal-reminder__text";
        remText.textContent = m.reminder;
        rem.appendChild(remEye);
        rem.appendChild(remText);
        attachHeartBurst(rem);
        sheet.appendChild(rem);
      }

      // Month footer: "Another little chapter completed. ♡" + "Turn the page →"
      const footer = document.createElement("footer");
      footer.className = "journal-footer";
      const done = document.createElement("p");
      done.className = "journal-footer__done";
      done.textContent = sb.chapterFooterText || "Another little chapter completed. ♡";
      const turnBtn = document.createElement("button");
      turnBtn.type = "button";
      turnBtn.className = "journal-footer__turn";
      turnBtn.textContent = sb.turnPageLabel || "Turn the page →";
      turnBtn.addEventListener("click", () => goToPage(idx + 1, true));
      footer.appendChild(done);
      footer.appendChild(turnBtn);
      sheet.appendChild(footer);

      page.appendChild(sheet);
      track.appendChild(page);
    });

    // Final Scrapbook Page (Page 13)
    const fp = sb.finalPage || {};
    createPill("♡", totalPages - 1, "Final 2026 scrapbook page");

    const finalPage = document.createElement("article");
    finalPage.className = "scrapbook-page";
    finalPage.setAttribute("data-page-index", String(totalPages - 1));

    const finalSheet = document.createElement("div");
    finalSheet.className = "journal-sheet journal-sheet--final";
    finalSheet.setAttribute("data-theme", "pink");
    finalSheet.insertAdjacentHTML(
      "beforeend",
      '<img src="assets/floral-corner.jpg" alt="" class="journal-final__floral journal-final__floral--tl" loading="lazy" aria-hidden="true"/>' +
      '<img src="assets/floral-corner.jpg" alt="" class="journal-final__floral journal-final__floral--br" loading="lazy" aria-hidden="true"/>'
    );

    const fInner = document.createElement("div");
    fInner.className = "journal-final__inner";
    const fEye = document.createElement("p");
    fEye.className = "journal-final__eyebrow";
    fEye.textContent = fp.eyebrow || "Chapter 12 Complete";
    const fHead = document.createElement("h3");
    fHead.className = "journal-final__heading";
    fHead.textContent = fp.heading || "Look How Far We've Come...";
    const fBody = document.createElement("div");
    fBody.className = "journal-final__paragraphs";
    (fp.paragraphs || []).forEach((text) => {
      const p = document.createElement("p");
      p.textContent = text;
      fBody.appendChild(p);
    });
    const fClose = document.createElement("p");
    fClose.className = "journal-final__closing";
    fClose.textContent = fp.closingLine || "";
    const fNext = document.createElement("a");
    fNext.href = "#reminders";
    fNext.className = "btn-primary";
    fNext.style.textDecoration = "none";
    fNext.textContent = fp.nextSectionLabel || "A few quiet reminders for us ↓";
    attachHeartBurst(fClose);

    fInner.appendChild(fEye);
    fInner.appendChild(fHead);
    fInner.appendChild(fBody);
    fInner.appendChild(fClose);
    fInner.appendChild(fNext);
    finalSheet.appendChild(fInner);
    finalPage.appendChild(finalSheet);
    track.appendChild(finalPage);

    function syncViewportHeight() {
      const activePage = track.children[currentIndex];
      if (!activePage) return;
      const h = activePage.offsetHeight;
      if (h > 0) viewport.style.height = h + "px";
    }

    function updateControls(scrollIntoBook) {
      const pages = track.children;
      for (let i = 0; i < pages.length; i++) {
        const active = i === currentIndex;
        pages[i].classList.toggle("is-active", active);
        if (active) {
          pages[i].querySelectorAll("img.month-photo__img").forEach((im) => {
            im.loading = "eager";
          });
        }
      }
      track.style.transform = "translate3d(" + (-currentIndex * 100) + "%, 0, 0)";

      if (pillsWrap) {
        const pills = pillsWrap.querySelectorAll(".scrapbook-pill");
        pills.forEach((p, i) => {
          const active = i === currentIndex;
          p.classList.toggle("is-active", active);
          p.setAttribute("aria-selected", String(active));
          if (active && pillsWrap.scrollWidth > pillsWrap.clientWidth) {
            const left = p.offsetLeft - pillsWrap.clientWidth / 2 + p.clientWidth / 2;
            pillsWrap.scrollTo({ left: Math.max(0, left), behavior: "smooth" });
          }
        });
      }

      if (prevBtn) prevBtn.disabled = currentIndex === 0;
      if (nextBtn) nextBtn.disabled = currentIndex === totalPages - 1;
      if (progressFill) {
        progressFill.style.width = (((currentIndex + 1) / totalPages) * 100).toFixed(1) + "%";
      }
      if (counter) {
        counter.textContent = pad2(currentIndex + 1) + " / " + pad2(totalPages);
      }
      if (progressLabel) {
        if (currentIndex < months.length) {
          progressLabel.textContent = months[currentIndex].month + " 2026";
        } else {
          progressLabel.textContent = "Final Page ♡";
        }
      }

      syncViewportHeight();
      setTimeout(syncViewportHeight, 180);

      if (scrollIntoBook) {
        const bookTop = ($("scrapbook-book") || viewport).getBoundingClientRect().top;
        if (bookTop < 12) {
          ($("scrapbook-2026") || viewport).scrollIntoView({
            behavior: prefersReducedMotion ? "auto" : "smooth",
            block: "start",
          });
        }
      }
    }

    function goToPage(index, scrollIntoBook) {
      const clamped = Math.max(0, Math.min(totalPages - 1, index));
      if (clamped === currentIndex && !scrollIntoBook) return;
      currentIndex = clamped;
      updateControls(scrollIntoBook);
    }

    if (prevBtn) prevBtn.addEventListener("click", () => goToPage(currentIndex - 1, false));
    if (nextBtn) nextBtn.addEventListener("click", () => goToPage(currentIndex + 1, false));

    // Touch / pointer horizontal swipe (preserves smooth vertical scroll!)
    let swipeStartX = 0;
    let swipeStartY = 0;
    let swiping = false;
    viewport.addEventListener(
      "pointerdown",
      (e) => {
        if (e.target && e.target.closest("button, a")) return;
        swiping = true;
        swipeStartX = e.clientX;
        swipeStartY = e.clientY;
      },
      { passive: true }
    );
    viewport.addEventListener(
      "pointerup",
      (e) => {
        if (!swiping) return;
        swiping = false;
        const dx = e.clientX - swipeStartX;
        const dy = e.clientY - swipeStartY;
        if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.25) {
          if (dx < 0 && currentIndex < totalPages - 1) goToPage(currentIndex + 1, false);
          if (dx > 0 && currentIndex > 0) goToPage(currentIndex - 1, false);
        }
      },
      { passive: true }
    );
    viewport.addEventListener("pointercancel", () => {
      swiping = false;
    });

    // Desktop keyboard left/right navigation when scrapbook is in view
    document.addEventListener("keydown", (e) => {
      if (root.getAttribute("data-app-state") !== "unlocked") return;
      const lb = $("photo-lightbox");
      if (lb && lb.classList.contains("is-open")) return;
      if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
      const activeTag = (document.activeElement && document.activeElement.tagName) || "";
      if (/INPUT|TEXTAREA|SELECT/.test(activeTag)) return;

      const sec = $("scrapbook-2026");
      if (!sec) return;
      const r = sec.getBoundingClientRect();
      const inView = r.top < window.innerHeight * 0.72 && r.bottom > window.innerHeight * 0.25;
      if (!inView) return;

      if (e.key === "ArrowRight" && currentIndex < totalPages - 1) {
        e.preventDefault();
        goToPage(currentIndex + 1, false);
      } else if (e.key === "ArrowLeft" && currentIndex > 0) {
        e.preventDefault();
        goToPage(currentIndex - 1, false);
      }
    });

    window.addEventListener("resize", syncViewportHeight, { passive: true });
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(syncViewportHeight);
    }

    updateControls(false);
    // Expose sync for post-unlock layout refresh
    window.__syncScrapbookHeight = syncViewportHeight;
  }

  /* ------------------------------------------------------------------------
     9e. Relationship Reminders & Smooth Bridge to Existing 2027 Letter
     ------------------------------------------------------------------------ */
  function initReminders() {
    const rem = cfg.reminders;
    const grid = $("reminders-grid");
    if (!rem || !grid) return;

    setText("reminders-eyebrow", rem.eyebrow);
    setText("reminders-heading", rem.heading);
    setText("reminders-transition-text", rem.transitionText);
    setText("read-letter-btn", rem.transitionButton);

    grid.innerHTML = "";
    const tilts = ["-1.4deg", "1.2deg", "-0.8deg", "1.5deg", "-1.1deg", "0.9deg"];
    const tapes = ["-2deg", "2deg", "-1.5deg", "1.5deg", "-2.5deg", "2deg"];

    (rem.items || []).forEach((item, idx) => {
      const card = document.createElement("article");
      card.className = "reminder-card reveal-on-scroll";
      card.setAttribute("data-tone", item.tone || "cream");
      card.style.setProperty("--r-tilt", tilts[idx % tilts.length]);
      card.style.setProperty("--r-tape", tapes[idx % tapes.length]);
      card.style.transitionDelay = Math.min(idx * 80, 320) + "ms";
      card.setAttribute("tabindex", "0");

      const num = document.createElement("span");
      num.className = "reminder-card__num";
      num.textContent = "0" + (idx + 1);

      const text = document.createElement("p");
      text.className = "reminder-card__text";
      text.textContent = item.text;

      const hrt = document.createElement("span");
      hrt.className = "reminder-card__heart";
      hrt.textContent = "♡";
      hrt.setAttribute("aria-hidden", "true");

      card.appendChild(num);
      card.appendChild(text);
      card.appendChild(hrt);
      attachHeartBurst(card);
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          const r = card.getBoundingClientRect();
          spawnNoteHearts(r.left + r.width / 2, r.top + r.height / 2, 5);
        }
      });
      grid.appendChild(card);
    });

    const readBtn = $("read-letter-btn");
    if (readBtn) {
      readBtn.addEventListener("click", () => {
        const stage = $("envelope-stage");
        const env = $("main-envelope");
        if (stage) {
          stage.scrollIntoView({
            behavior: prefersReducedMotion ? "auto" : "smooth",
            block: "start",
          });
        }
        if (env) {
          setTimeout(() => {
            env.classList.remove("is-spotlight");
            void env.offsetWidth;
            env.classList.add("is-spotlight");
          }, 520);
        }
      });
    }
  }

  /* ------------------------------------------------------------------------
     9f. New Year 2027 Welcome & Subtle Distant Sky Firework Sparkles
     ------------------------------------------------------------------------ */
  let nySkyStarted = false;

  function initNewYearSkyCanvas() {
    if (nySkyStarted) return;
    const canvas = $("ny-sky-canvas");
    if (!canvas) return;
    nySkyStarted = true;

    let dims = fitCanvas(canvas);
    let visible = false;
    let rafId = null;
    let nextBurstAt = 900;
    const sparks = [];

    const twinkleStars = Array.from({ length: 42 }, () => ({
      x: Math.random(),
      y: Math.random() * 0.78,
      r: 0.7 + Math.random() * 1.4,
      sparkle: Math.random() < 0.25,
      speed: 0.001 + Math.random() * 0.0018,
      phase: Math.random() * Math.PI * 2,
      color: Math.random() < 0.25 ? "#F5D6DC" : "#FFF8F0",
    }));

    function spawnDistantBurst() {
      const cx = (0.14 + Math.random() * 0.72) * dims.w;
      const cy = (0.68 + Math.random() * 0.18) * dims.h;
      const colors = ["#FBE4C7", "#F5D6DC", "#FFF8F0", "#E9C79E"];
      const c = colors[Math.floor(Math.random() * colors.length)];
      const count = 16;
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.18;
        const speed = 0.45 + Math.random() * 0.85;
        sparks.push({
          x: cx,
          y: cy,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 0.12,
          color: c,
          life: 0,
          decay: 0.008 + Math.random() * 0.005,
          r: 0.9 + Math.random() * 1.1,
        });
      }
    }

    window.addEventListener(
      "resize",
      () => {
        dims = fitCanvas(canvas);
      },
      { passive: true }
    );

    function frame(t) {
      if (!visible) {
        rafId = null;
        return;
      }
      const { ctx, w, h } = dims;
      ctx.clearRect(0, 0, w, h);

      // Gentle twinkling stars
      for (let i = 0; i < twinkleStars.length; i++) {
        const s = twinkleStars[i];
        const a = 0.22 + 0.62 * (0.5 + 0.5 * Math.sin(t * s.speed + s.phase));
        if (s.sparkle) {
          drawFourPointStar(ctx, s.x * w, s.y * h, s.r * 2.1, s.color, a);
        } else {
          ctx.globalAlpha = a;
          ctx.fillStyle = s.color;
          ctx.beginPath();
          ctx.arc(s.x * w, s.y * h, s.r, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Soft, slow distant celebratory sparkles along the horizon
      if (!prefersReducedMotion) {
        if (t >= nextBurstAt && sparks.length < 40) {
          spawnDistantBurst();
          nextBurstAt = t + 2600 + Math.random() * 2400;
        }
        for (let i = sparks.length - 1; i >= 0; i--) {
          const p = sparks[i];
          p.life += p.decay;
          if (p.life >= 1) {
            sparks.splice(i, 1);
            continue;
          }
          p.x += p.vx;
          p.y += p.vy;
          p.vy += 0.008;
          p.vx *= 0.985;
          const fade = Math.sin((1 - p.life) * Math.PI * 0.5) * 0.72;
          ctx.globalAlpha = Math.max(0, fade);
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.globalAlpha = 1;
        rafId = requestAnimationFrame(frame);
      }
    }

    if ("IntersectionObserver" in window) {
      const obs = new IntersectionObserver(
        (entries) => {
          visible = entries[0].isIntersecting;
          if (visible && !rafId) {
            dims = fitCanvas(canvas);
            rafId = requestAnimationFrame(frame);
          }
        },
        { threshold: 0.05 }
      );
      obs.observe(canvas);
    } else {
      visible = true;
      rafId = requestAnimationFrame(frame);
    }
  }

  function initNewYearWelcome() {
    const ny = cfg.newYearWelcome;
    if (!ny) return;

    setText("ny-welcome-heading", ny.heading);
    setText("ny-welcome-dedication", ny.dedication);
    setText("ny-welcome-closing", ny.closingLine);
    setText("ny-enter-btn", ny.buttonLabel);

    const body = $("ny-welcome-body");
    if (body && Array.isArray(ny.paragraphs)) {
      body.innerHTML = "";
      ny.paragraphs.forEach((text) => {
        const p = document.createElement("p");
        p.textContent = text;
        body.appendChild(p);
      });
    }

    const enterBtn = $("ny-enter-btn");
    if (enterBtn) {
      enterBtn.addEventListener("click", () => {
        const scrapbook = $("scrapbook-2026");
        if (scrapbook) {
          scrapbook.scrollIntoView({
            behavior: prefersReducedMotion ? "auto" : "smooth",
            block: "start",
          });
          if (typeof window.__syncScrapbookHeight === "function") {
            setTimeout(window.__syncScrapbookHeight, 250);
          }
        }
      });
    }

    if (root.getAttribute("data-app-state") === "unlocked") {
      initNewYearSkyCanvas();
    }
  }

  /* ------------------------------------------------------------------------
     9g. Final Quiet Closing Screen & Hidden Outer-Space Surprise
     ------------------------------------------------------------------------ */
  function initClosingAndSurprise() {
    const finaleBtn = $("one-last-thing-btn");
    const closing = $("final-closing");
    const closingBack = $("closing-back-btn");
    const closingCanvas = $("closing-stars");
    const secretBtn = $("secret-heart-btn");
    const surprise = $("secret-surprise");
    const surpriseClose = $("surprise-close");
    if (!closing) return;

    if (cfg.closingScreen) {
      setText("closing-year", cfg.closingScreen.year);
      setText("closing-line-1", cfg.closingScreen.line1);
      setText("closing-line-2", cfg.closingScreen.line2);
      setText("closing-back-btn", cfg.closingScreen.backLabel);
    }

    if (cfg.secretSurprise) {
      setText("surprise-line-1", cfg.secretSurprise.line1);
      setText("surprise-line-2", cfg.secretSurprise.line2);
    }

    let starsRaf = null;
    let starsActive = false;
    let starsDims = null;
    let stars = [];

    function startClosingStars() {
      if (!closingCanvas || starsActive) return;
      starsActive = true;
      starsDims = fitCanvas(closingCanvas);
      const count = Math.min(95, Math.round((starsDims.w * starsDims.h) / 11000));
      stars = Array.from({ length: count }, () => ({
        x: Math.random() * starsDims.w,
        y: Math.random() * starsDims.h,
        r: 0.65 + Math.random() * 1.45,
        sparkle: Math.random() < 0.2,
        phase: Math.random() * Math.PI * 2,
        speed: 0.0009 + Math.random() * 0.0018,
        color: Math.random() < 0.28 ? "#F5D6DC" : "#FFF8F0",
      }));

      function frame(t) {
        if (!starsActive) return;
        const { ctx, w, h } = starsDims;
        ctx.clearRect(0, 0, w, h);
        for (let i = 0; i < stars.length; i++) {
          const s = stars[i];
          const a = prefersReducedMotion
            ? 0.65
            : 0.22 + 0.65 * (0.5 + 0.5 * Math.sin(t * s.speed + s.phase));
          if (s.sparkle) {
            drawFourPointStar(ctx, s.x, s.y, s.r * 2.1, s.color, a);
          } else {
            ctx.globalAlpha = a;
            ctx.fillStyle = s.color;
            ctx.beginPath();
            ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
            ctx.fill();
          }
        }
        ctx.globalAlpha = 1;
        if (!prefersReducedMotion) starsRaf = requestAnimationFrame(frame);
      }
      starsRaf = requestAnimationFrame(frame);
    }

    function stopClosingStars() {
      starsActive = false;
      if (starsRaf) cancelAnimationFrame(starsRaf);
      starsRaf = null;
    }

    window.addEventListener(
      "resize",
      () => {
        if (starsActive && closingCanvas) starsDims = fitCanvas(closingCanvas);
      },
      { passive: true }
    );

    function openClosing() {
      closing.classList.add("is-open");
      closing.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
      setMetaTheme("#0C0E21");
      startClosingStars();
      updateSurfaceThemes();
    }

    function closeClosing() {
      closeSurprise();
      closing.classList.remove("is-open");
      closing.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
      stopClosingStars();
      updateSurfaceThemes();
    }

    function openSurprise() {
      if (!surprise) return;
      surprise.classList.add("is-open");
      surprise.setAttribute("aria-hidden", "false");
      updateSurfaceThemes();
      if (surpriseClose) surpriseClose.focus();
    }

    function closeSurprise() {
      if (!surprise || !surprise.classList.contains("is-open")) return;
      surprise.classList.remove("is-open");
      surprise.setAttribute("aria-hidden", "true");
      updateSurfaceThemes();
    }

    if (finaleBtn) finaleBtn.addEventListener("click", openClosing);
    if (closingBack) closingBack.addEventListener("click", closeClosing);

    if (secretBtn) {
      secretBtn.addEventListener("pointerdown", (e) => e.stopPropagation());
      secretBtn.addEventListener("click", (e) => {
        e.preventDefault();
        e.stopPropagation();
        openSurprise();
      });
    }

    if (surpriseClose) surpriseClose.addEventListener("click", closeSurprise);
    if (surprise) {
      surprise.querySelectorAll("[data-close-surprise]").forEach((el) => {
        el.addEventListener("click", closeSurprise);
      });
    }

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && surprise && surprise.classList.contains("is-open")) {
        closeSurprise();
      }
    });
  }

  /* ------------------------------------------------------------------------
     Boot
     ------------------------------------------------------------------------ */
  hydrateContent();
  initNewYearWelcome();
  initScrapbook2026();
  initReminders();
  initLightbox();
  initEnvelope();
  initClosingAndSurprise();
  initMusicToggle();
  initCursorAndParticles();
  initCountdownGate();
  refreshScrollObserver();
  updateSurfaceThemes();
  requestAnimationFrame(() => {
    updateSurfaceThemes();
    if (typeof window.__syncScrapbookHeight === "function") {
      window.__syncScrapbookHeight();
    }
  });
})();
