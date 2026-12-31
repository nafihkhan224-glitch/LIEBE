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

    // Countdown
    if (cfg.countdown) {
      setText("countdown-eyebrow", cfg.countdown.eyebrow);
      setText("countdown-heading", cfg.countdown.heading);
      setText("countdown-subtext", cfg.countdown.subtext);
      setText("countdown-unlocking", cfg.countdown.unlockingMessage);
    }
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
  let lastFocusedPolaroid = null;

  function updateLightboxContent() {
    const items = (cfg.memories && cfg.memories.items) || [];
    const item = items[lightboxIndex];
    if (!item) return;

    const media = $("lightbox-media");
    const dateEl = $("lightbox-date");
    const captionEl = $("lightbox-caption");

    if (media) {
      media.innerHTML = "";
      if (item.src && item.src.trim()) {
        const img = document.createElement("img");
        img.src = item.src.trim();
        img.alt = item.alt || item.caption || "Memory photograph";
        img.addEventListener("error", () => {
          media.innerHTML = "";
          media.appendChild(
            createPlaceholderElement(item.placeholder || "[PHOTO]")
          );
        });
        media.appendChild(img);
      } else {
        media.appendChild(
          createPlaceholderElement(item.placeholder || "[PHOTO]")
        );
      }
    }

    if (dateEl) dateEl.textContent = item.date || "";
    if (captionEl) captionEl.textContent = item.caption || "";
  }

  function openLightbox(index, triggerEl) {
    const lb = $("photo-lightbox");
    if (!lb) return;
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
    if (lastFocusedPolaroid && typeof lastFocusedPolaroid.focus === "function") {
      lastFocusedPolaroid.focus();
    }
  }

  function stepLightbox(delta) {
    const items = (cfg.memories && cfg.memories.items) || [];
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
    let intervalId = null;

    function triggerUnlock() {
      if (unlocked) return;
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
        setMetaTheme("#FFF8F0");
        if (gate) {
          gate.style.display = "flex";
          gate.classList.add("is-fading-out");
        }
        updateSurfaceThemes();
        refreshScrollObserver();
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
        const stage = $("envelope-stage");
        if (stage) {
          stage.scrollIntoView({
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
    const lb = $("photo-lightbox");
    if (lb && lb.classList.contains("is-open")) return true;
    const ending = $("ending");
    if (ending) {
      const rect = ending.getBoundingClientRect();
      if (y >= rect.top + 80 && y <= rect.bottom) return true;
    }
    return false;
  }

  function updateSurfaceThemes() {
    const toggle = $("music-toggle");
    if (toggle) {
      const rect = toggle.getBoundingClientRect();
      const overDark = isPointOverDarkSurface(rect.top + rect.height / 2);
      toggle.classList.toggle("is-on-dark", overDark);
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
            const interactive =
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
     9. Optional Background Music Toggle (Never Autoplays)
     ------------------------------------------------------------------------ */
  function initMusicToggle() {
    const toggle = $("music-toggle");
    const audio = $("bg-audio");
    const label = $("music-toggle-label");
    if (!toggle || !audio) return;

    const musicCfg = cfg.music || {};
    const src = (musicCfg.src || "").trim();
    const playLabel = musicCfg.playLabel || "Play music";
    const pauseLabel = musicCfg.pauseLabel || "Pause music";
    const missingHint =
      musicCfg.missingHint ||
      "Add an audio file to assets/audio/ and set music.src in config.js";

    let isPlaying = false;
    let fadeTimer = null;
    let hasError = false;

    if (src) {
      audio.src = src;
      audio.volume = 0;
      audio.addEventListener("error", () => {
        hasError = true;
        setPlayingUI(false);
      });
    }

    function setPlayingUI(playing) {
      isPlaying = playing;
      toggle.classList.toggle("is-playing", playing);
      toggle.setAttribute("aria-pressed", String(playing));
      const text = playing ? pauseLabel : playLabel;
      toggle.setAttribute("aria-label", text);
      toggle.setAttribute("title", text);
      if (label) label.textContent = text;
    }

    function fadeVolume(targetVol, onDone) {
      if (fadeTimer) clearInterval(fadeTimer);
      const startVol = audio.volume;
      const steps = 20;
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
      }, 45);
    }

    toggle.addEventListener("click", () => {
      if (!src || hasError) {
        showToast(missingHint);
        return;
      }

      if (!isPlaying) {
        const playPromise = audio.play();
        if (playPromise && typeof playPromise.then === "function") {
          playPromise
            .then(() => {
              setPlayingUI(true);
              fadeVolume(0.45);
            })
            .catch(() => {
              showToast(missingHint);
              setPlayingUI(false);
            });
        } else {
          setPlayingUI(true);
          fadeVolume(0.45);
        }
      } else {
        fadeVolume(0, () => {
          audio.pause();
          setPlayingUI(false);
        });
      }
    });
  }

  /* ------------------------------------------------------------------------
     Boot
     ------------------------------------------------------------------------ */
  hydrateContent();
  initLightbox();
  initEnvelope();
  initMusicToggle();
  initCursorAndParticles();
  initCountdownGate();
  refreshScrollObserver();
  updateSurfaceThemes();
  requestAnimationFrame(updateSurfaceThemes);
})();
