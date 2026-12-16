/*
  I WANT TO BELIEVE: app
  Hash routing (#/bali/rice-fields) so it works on any static host.
  No inline styles or scripts are generated, which lets the page
  keep a strict Content-Security-Policy (meta tag in index.html). Per-element CSS variables
  are applied through the CSSOM (allowed under CSP) after render.
*/
(() => {
  "use strict";

  const D = window.IWTB;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const homeEl = $("#home");
  const chapterEl = $("#chapter");
  const barRight = $("#bar-right");
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

  const esc = (s = "") =>
    String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  // Only allow relative image paths or https URLs from content.js.
  const safeSrc = (s = "") => (/^(images\/|\.\/|https:\/\/)[^"'<>\s]*$/.test(s) ? s : "");
  const pad = (n) => String(n).padStart(2, "0");

  /* ---------- Hand-drawn overlays (Imagination) ---------- */
  const DOODLES = {
    angel:
      '<ellipse cx="50" cy="16" rx="13" ry="4" class="d-stroke"/>' +
      '<path class="d-stroke" d="M38 46 C20 30 6 38 10 56 C14 70 30 64 40 56"/>' +
      '<path class="d-stroke" d="M62 46 C80 30 94 38 90 56 C86 70 70 64 60 56"/>' +
      '<path class="d-stroke" d="M18 46 l6 4 M14 56 l7 1 M82 46 l-6 4 M86 56 l-7 1"/>',
    devil:
      '<path class="d-stroke" d="M36 30 C30 18 32 8 38 4 C38 14 42 22 46 28"/>' +
      '<path class="d-stroke" d="M64 30 C70 18 68 8 62 4 C62 14 58 22 54 28"/>' +
      '<path class="d-stroke" d="M58 82 C74 86 84 78 82 66 C80 58 90 56 92 62 L88 58 M92 62 L94 56"/>',
    stars:
      '<path class="d-stroke" d="M20 22 l0 14 M13 29 l14 0 M15 24 l10 10 M25 24 l-10 10"/>' +
      '<path class="d-stroke" d="M74 14 l0 10 M69 19 l10 0"/>' +
      '<path class="d-stroke" d="M66 70 l0 16 M58 78 l16 0 M60 72 l12 12 M72 72 l-12 12"/>' +
      '<path class="d-stroke" d="M30 74 c4 -2 6 2 3 4 c-4 2 -8 -3 -4 -7 c5 -4 12 2 8 8"/>'
  };
  const doodle = (k) =>
    DOODLES[k] ? `<svg class="doodle doodle-${k}" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">${DOODLES[k]}</svg>` : "";

  /* ---------- Plates (image or placeholder) ---------- */
  // Plates carry their style data in data-* attributes; applyVars() turns them into CSS variables.
  function plate(img, extra = "") {
    const src = safeSrc(img.src);
    const t = img.tone || ["#ddd", "#999", "#333"];
    const body = src
      ? `<img src="${esc(src)}" alt="${esc(img.alt)}" ${/\bkv\b/.test(extra) ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">`
      : `<div class="ph ph-${esc(img.ph || "haze")}" role="img" aria-label="${esc(img.alt)}"></div><span class="ph-tag">${esc(img.alt)}</span>`;
    const focus = /^\d{1,3}% \d{1,3}%$/.test(img.focus || "") ? ` data-focus="${esc(img.focus)}"` : "";
    return `<div class="plate ${extra}"${focus} data-ratio="${esc(img.ratio || "4/5")}" data-a="${esc(t[0])}" data-b="${esc(t[1])}" data-c="${esc(t[2])}">${body}${doodle(img.doodle)}</div>`;
  }

  const COLOR = /^#[0-9a-fA-F]{3,8}$/;
  const RATIO = /^\d+(\.\d+)?\s*\/\s*\d+(\.\d+)?$/;
  function applyVars(root) {
    $$("[data-ratio]", root).forEach((el) => {
      const d = el.dataset;
      if (RATIO.test(d.ratio)) el.style.aspectRatio = d.ratio;
      ["a", "b", "c"].forEach((k) => COLOR.test(d[k] || "") && el.style.setProperty("--" + k, d[k]));
      const im = d.focus && $("img", el);
      if (im) im.style.objectPosition = d.focus; // which part of the photo stays in view when it is cropped
    });
    // Long titles (IMAGINATION) shrink so their longest word still fits the width.
    $$(".c-title", root).forEach((el) => {
      const n = Math.max(...el.textContent.split(/[\s\u200b]+/).map((w) => w.length));
      if (n > 0) el.style.setProperty("--n", n);
    });
    $$("[data-ratio-w]", root).forEach((el) => {
      if (RATIO.test(el.dataset.ratioW)) el.style.setProperty("--r", el.dataset.ratioW.replace("/", " / "));
    });
    $$("[data-w]", root).forEach((el) => {
      const w = parseFloat(el.dataset.w), y = parseFloat(el.dataset.y);
      if (w > 0 && w <= 100) el.style.setProperty("--w", w);
      if (y >= 0 && y <= 200) el.style.setProperty("--y", y + "px");
    });
  }

  /* ---------- Home ---------- */
  function homeHTML(trip) {
    const P = D.project;
    return `
      ${heroHTML(trip)}

      <section class="intro" data-theme="rice">
        <p class="intro-lead" data-reveal>${esc(P.intro[0])}</p>
        <p class="intro-close" data-reveal><em>${esc(P.closing)}</em></p>
      </section>

      ${tripsHTML("trips")}`;
  }


  /* Trips carousel (home, and under the cover of the release page). id only on home: the page scrolls to it. */
  function tripsHTML(id) {
    const P = D.project;
    return `
      <section class="trip-title"${id ? ` id="${id}"` : ""} data-theme="rice" data-trip-title aria-label="Trips">
        <ol class="tt-track" data-tt-track tabindex="0" aria-label="Trips: swipe or use the arrows">
          ${D.trips.map((t) => `
          <li class="tt-slide" data-slide aria-label="Trip ${esc(t.number)}: ${esc(t.title)}">
            <div class="tt-inner">
              <p class="mono tt-num">Trip ${esc(t.number)}</p>
              <h2 class="tt-name"><a href="#/${esc(t.id)}/${esc(t.chapters[0].id)}" aria-label="${esc(t.title)}: open chapter ${esc(t.chapters[0].number)}">
                <span class="tt-photo" data-tt-photo="${esc(t.id)}" aria-hidden="true">${esc(t.title)}</span>
                <span class="tt-ink" aria-hidden="true">${esc(t.title)}</span>
              </a></h2>
              <ol class="tt-chapters">${t.chapters.map((c) => `
                <li><a href="#/${esc(t.id)}/${esc(c.id)}"><span class="mono">${esc(c.number)}</span>${esc(c.title)}</a></li>`).join("")}
              </ol>
              <p class="mono tt-meta">${esc(t.year || "")}${t.year ? ", " : ""}${t.chapters.length} chapters</p>
            </div>
          </li>`).join("")}
          <li class="tt-slide tt-unknown" data-slide aria-label="Trip ${pad(D.trips.length + 1)}: ${esc(P.next.title)}">
            <div class="tt-inner">
              <p class="mono tt-num">Trip ${pad(D.trips.length + 1)}</p>
              <p class="tt-name" aria-hidden="true">?</p>
              <p class="tt-unknown-title">${esc(P.next.title)}</p>
              <p class="mono tt-meta">${esc(P.next.note)}</p>
            </div>
          </li>
        </ol>
        <div class="tt-nav">
          <button type="button" class="tt-btn" data-tt-prev aria-label="Previous trip">←</button>
          <span class="mono" data-tt-count>01 / ${pad(D.trips.length + 1)}</span>
          <button type="button" class="tt-btn" data-tt-next aria-label="Next trip">→</button>
        </div>
      </section>`;
  }

  // Each letter in its own span, so a lettering style can treat letters individually (mark D).
  const letters = (w) => [...w].map((ch) => `<span class="l">${esc(ch)}</span>`).join("");

  /* ---------- IWTB mark: sized to span the full width ---------- */
  function fitMarks() {
    // Size every mark so its letters span the available width exactly, whatever the font.
    const fit = (el, maxW, maxPx) => {
      el.style.fontSize = "100px";
      const r = document.createRange(); r.selectNodeContents(el);
      const w = r.getBoundingClientRect().width || 1;
      const size = Math.min((100 * maxW) / w, maxPx);
      el.style.fontSize = size.toFixed(1) + "px";
      return size;
    };
    // Measure against the title column's content width (clamped to viewport so the word can never stretch the page).
    const avail = (el) => {
      const box = el.closest(".hero-copy, section, footer"), cs = getComputedStyle(box);
      const padX = parseFloat(cs.paddingLeft) + parseFloat(cs.paddingRight);
      return Math.max(120, Math.min(box.clientWidth, document.documentElement.clientWidth) - padX);
    };
    const hm = $(".ht-mark");
    if (hm && hm.offsetParent) fit(hm, avail(hm), innerWidth >= 900 ? innerHeight * 0.28 : 9999);
    const cm = $(".col-mark");
    if (cm) fit(cm, avail(cm) * 0.98, 9999);
  }
  /* ---------- Hero: "IWTB by Cait" ----------
     A girl looks up, fascinated, at a small cluster of drifting stars. They drift and orbit gently on their own;
     her eyes track them, her head tilts toward them, and starlight catches her face when they come close. */
  const EYE = (id, cx, cy, pts, href) => `
    <clipPath id="clip-${id}"><polygon points="${pts}"/></clipPath>
    <g class="eye" clip-path="url(#clip-${id})">
      <g data-pupil data-cx="${cx}" data-cy="${cy}">
        <image href="images/${href}" x="${(cx - 24).toFixed(1)}" y="${(cy - 24).toFixed(1)}" width="48" height="48"/>
      </g>
    </g>`;
  const STAR_4 = "M0 -28 C1.6 -7.2 4 -3 21 0 C4 3 1.6 7.2 0 28 C-1.6 7.2 -4 3 -21 0 C-4 -3 -1.6 -7.2 0 -28 Z";
  const STAR_RAYS = "M-7.5 -7.5 L7.5 7.5 M7.5 -7.5 L-7.5 7.5";
  const STAR_SM = "M0 -13 C.9 -3.4 2.1 -1.5 10 0 C2.1 1.5 .9 3.4 0 13 C-.9 3.4 -2.1 1.5 -10 0 C-2.1 -1.5 -.9 -3.4 0 -13 Z";
  const GIRL = `
    <svg class="girl" viewBox="20 -150 920 1245" role="img" aria-label="A sumi-ink and watercolor portrait of Cait looking up in quiet wonder at drifting stars">
      <defs>
        <radialGradient id="star-aura">
          <stop offset="0" stop-color="#FFFDF8" stop-opacity=".75"/>
          <stop offset=".45" stop-color="#F6E2AC" stop-opacity=".22"/>
          <stop offset="1" stop-color="#E8C77B" stop-opacity="0"/>
        </radialGradient>
        <linearGradient id="star-fill" x1=".2" y1="0" x2=".8" y2="1">
          <stop offset="0" stop-color="#FFFDF6"/>
          <stop offset=".48" stop-color="#F5DC9C"/>
          <stop offset="1" stop-color="#D9A84E"/>
        </linearGradient>
        <radialGradient id="blush-wash">
          <stop offset="0" stop-color="#D88070" stop-opacity=".82"/>
          <stop offset=".55" stop-color="#D88070" stop-opacity=".3"/>
          <stop offset="1" stop-color="#D88070" stop-opacity="0"/>
        </radialGradient>
        <radialGradient id="mouth-part">
          <stop offset="0" stop-color="#3E1B18" stop-opacity=".88"/>
          <stop offset=".65" stop-color="#5B2A25" stop-opacity=".4"/>
          <stop offset="1" stop-color="#5B2A25" stop-opacity="0"/>
        </radialGradient>
        <radialGradient id="face-sheen">
          <stop offset="0" stop-color="#FFF8E6" stop-opacity=".52"/>
          <stop offset=".52" stop-color="#F8E4B2" stop-opacity=".16"/>
          <stop offset="1" stop-color="#F8E4B2" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <g class="sparkles" aria-hidden="true">
        <path class="spk" d="${STAR_SM}" transform="translate(182 54) scale(.9) rotate(-8)"/>
        <path class="spk" d="${STAR_SM}" transform="translate(856 236) scale(.75) rotate(11)"/>
        <path class="spk" d="${STAR_SM}" transform="translate(454 -74) scale(.68) rotate(6)"/>
        <path class="spk" d="${STAR_SM}" transform="translate(866 -62) scale(.85) rotate(-12)"/>
        <path class="spk" d="${STAR_SM}" transform="translate(132 346) scale(.56) rotate(9)"/>
      </g>
      <g class="head" data-head>
        <image class="girl-base" href="images/hero-girl-base.webp" x="0" y="0" width="864" height="1152"/>
        ${EYE("el", 433.0, 395.5, "392,400.5 396,393.5 402,387.5 409.5,382.5 418,379 428,377.5 438,378 446.5,380 454.5,384.5 460,391.5 463.5,398.5 461.5,406.5 456,413 447,416.8 436,418.2 424,418 412.5,415.8 402.5,411.5 395.5,405.8", "hero-iris-l.webp")}
        ${EYE("er", 574.4, 384.0, "548.5,392.5 551.5,384 556.5,375.5 563,368.5 571,364.5 579.5,364 587.5,366.8 594,372.5 598.5,380.5 599.5,388.5 597,396.5 591.5,402 583,405.2 573,406 563,405 554,401.2 549.5,396.5", "hero-iris-r.webp")}
        <image class="eye-rim" href="images/hero-girl-lashes.webp" x="368" y="342" width="248" height="88"/>
        <image class="lid" href="images/hero-girl-blink.webp" x="368" y="342" width="248" height="88"/>
        <ellipse class="blush" data-blush cx="420" cy="442" rx="54" ry="34" transform="rotate(-6 420 442)" fill="url(#blush-wash)"/>
        <ellipse class="blush" data-blush cx="592" cy="422" rx="24" ry="28" transform="rotate(6 592 422)" fill="url(#blush-wash)"/>
        <ellipse class="mouth" data-mouth cx="522" cy="518" rx="22" ry="1.5" transform="rotate(-7 522 518)" fill="url(#mouth-part)"/>
        <circle class="face-light" data-face-light cx="530" cy="310" r="230" fill="url(#face-sheen)"/>
      </g>
      <g class="orb" data-orb transform="translate(744 24)">
        <path class="constellation-thread" data-thread d="M-74 -42 Q-12 -18 0 0 Q34 22 64 40"/>
        <g class="star-unit" data-star="0">
          <circle r="38" fill="url(#star-aura)"/>
          <path class="star-rays" d="${STAR_RAYS}"/>
          <path class="star-body" d="${STAR_4}"/>
        </g>
        <g class="star-unit" data-star="1" transform="translate(-74 -42) scale(.64) rotate(-14)">
          <circle r="30" fill="url(#star-aura)"/>
          <path class="star-rays" d="${STAR_RAYS}"/>
          <path class="star-body" d="${STAR_4}"/>
        </g>
        <g class="star-unit" data-star="2" transform="translate(64 40) scale(.48) rotate(12)">
          <circle r="26" fill="url(#star-aura)"/>
          <path class="star-body" d="${STAR_4}"/>
        </g>
        <g class="star-unit" data-star="3" transform="translate(-44 54) scale(.32) rotate(8)">
          <path class="star-body" d="${STAR_4}"/>
        </g>
        <circle class="star-mote" data-mote="0" cx="38" cy="-38" r="2.1"/>
        <circle class="star-mote" data-mote="1" cx="-28" cy="-16" r="1.6"/>
      </g>
    </svg>`;

  function heroHTML(trip) {
    const P = D.project, A = D.about;
    return `
      <section class="hero" data-theme="rice" data-hero>
        <div class="hero-art">${GIRL}</div>
        <div class="hero-copy">
          <h1 class="hero-title" aria-label="${esc(P.short)} by ${esc(A.name)}">
            <span class="ht-mark mark" aria-hidden="true">${letters(P.short)}</span>
            <span class="ht-by" aria-hidden="true"><em>by</em> ${esc(A.name)}</span>
          </h1>
          <p class="mono hero-sub"><span>${esc(P.title)}</span><span>Trip ${esc(trip.number)} / ${esc(trip.title)}</span></p>
        </div>
      </section>`;
  }

  function initHero() {
    const hero = $("[data-hero]", homeEl);
    if (!hero) return;
    const svg = $("svg.girl", hero);
    const orb = $("[data-orb]", svg), head = $("[data-head]", svg), mouth = $("[data-mouth]", svg);
    const faceLight = $("[data-face-light]", svg), thread = $("[data-thread]", svg);
    const stars = $$("[data-star]", svg), motes = $$("[data-mote]", svg);
    const pupils = $$("[data-pupil]", svg), blush = $$("[data-blush]", svg);
    const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
    let x = 744, y = 24, tSec = 0, raf = 0, visible = true, t0 = performance.now();

    function pose() {
      orb.setAttribute("transform", `translate(${x.toFixed(1)} ${y.toFixed(1)})`);
      // Companion stars weave gently around the lead star like a small living constellation.
      const s1x = -74 + 24 * Math.cos(tSec * 0.72), s1y = -42 + 18 * Math.sin(tSec * 0.58);
      const s2x = 64 + 20 * Math.sin(tSec * 0.84), s2y = 40 + 16 * Math.cos(tSec * 0.66);
      const s3x = -44 + 16 * Math.sin(tSec * 0.62 + 1.3), s3y = 54 + 14 * Math.cos(tSec * 0.76);
      if (stars[0]) stars[0].setAttribute("transform", `rotate(${(Math.sin(tSec * 0.5) * 7).toFixed(1)}) scale(${(1 + 0.08 * Math.sin(tSec * 1.5)).toFixed(3)})`);
      if (stars[1]) stars[1].setAttribute("transform", `translate(${s1x.toFixed(1)} ${s1y.toFixed(1)}) scale(${(0.64 + 0.06 * Math.cos(tSec * 1.8)).toFixed(3)}) rotate(${(-14 + Math.cos(tSec * 0.6) * 9).toFixed(1)})`);
      if (stars[2]) stars[2].setAttribute("transform", `translate(${s2x.toFixed(1)} ${s2y.toFixed(1)}) scale(${(0.48 + 0.05 * Math.sin(tSec * 2.1 + 1)).toFixed(3)}) rotate(${(12 + Math.sin(tSec * 0.7) * 8).toFixed(1)})`);
      if (stars[3]) stars[3].setAttribute("transform", `translate(${s3x.toFixed(1)} ${s3y.toFixed(1)}) scale(${(0.32 + 0.05 * Math.cos(tSec * 1.9)).toFixed(3)}) rotate(8)`);
      if (thread) thread.setAttribute("d", `M${s1x.toFixed(1)} ${s1y.toFixed(1)} Q${(s1x * 0.3).toFixed(1)} ${(s1y * 0.45).toFixed(1)} 0 0 Q${(s2x * 0.52).toFixed(1)} ${(s2y * 0.55).toFixed(1)} ${s2x.toFixed(1)} ${s2y.toFixed(1)}`);
      if (motes[0]) { motes[0].setAttribute("cx", (38 + 10 * Math.cos(tSec * 0.9)).toFixed(1)); motes[0].setAttribute("cy", (-38 + 8 * Math.sin(tSec * 0.8)).toFixed(1)); }
      if (motes[1]) { motes[1].setAttribute("cx", (-28 + 8 * Math.sin(tSec * 0.75)).toFixed(1)); motes[1].setAttribute("cy", (-16 + 7 * Math.cos(tSec * 0.95)).toFixed(1)); }

      // Her 2D animated irises rest naturally looking up-right toward ~(735, 30); deflect smoothly around that gaze anchor.
      const oxBase = clamp(((x - 735) / 210) * 7.2, -8.2, 5.2);
      const oy = clamp(((y - 30) / 110) * 3.8, -3.2, 4.4);
      pupils.forEach((p, i) => {
        const ox = i === 1 ? oxBase * 0.78 : oxBase;
        p.setAttribute("transform", `translate(${ox.toFixed(2)} ${oy.toFixed(2)})`);
      });
      head.setAttribute("transform", `rotate(${clamp((x - 695) * 0.012, -2.6, 2.6).toFixed(2)} 435 960)`);
      const near = clamp(1 - (Math.hypot(x - 515, y - 385) - 250) / 230, 0, 1);
      mouth.setAttribute("ry", (1.4 + near * 2.2).toFixed(2));
      mouth.setAttribute("rx", (21 + near * 3.2).toFixed(2));
      mouth.setAttribute("opacity", (0.08 + near * 0.36).toFixed(2));
      blush.forEach((b) => b.setAttribute("opacity", (0.08 + near * 0.34).toFixed(2)));
      if (faceLight) {
        faceLight.setAttribute("cx", (520 + clamp((x - 680) * 0.42, -130, 130)).toFixed(1));
        faceLight.setAttribute("cy", (305 + clamp((y - 25) * 0.35, -55, 85)).toFixed(1));
        faceLight.setAttribute("opacity", (0.22 + near * 0.4).toFixed(2));
      }
    }
    function frame(now) {
      raf = 0;
      tSec = (now - t0) / 1000;
      x = 695 + 165 * Math.sin(tSec * 0.38);
      y = 30 + 66 * Math.sin(tSec * 0.76);
      pose();
      loop();
    }
    const running = () => visible && !document.hidden && !document.body.classList.contains("opening") && !homeEl.hidden;
    function loop() { if (!raf && running()) raf = requestAnimationFrame(frame); }

    function blink() {
      svg.classList.add("blink");
      setTimeout(() => svg.classList.remove("blink"), 150);
      setTimeout(blink, 2600 + Math.random() * 3200);
    }

    pose();
    if (reduceMotion) return; // she stands still, looking at the light
    new IntersectionObserver((es) => { visible = es[0].isIntersecting; loop(); }).observe(hero);
    document.addEventListener("visibilitychange", loop);
    document.addEventListener("iwtb:opened", loop);
    addEventListener("hashchange", () => setTimeout(loop, 50));
    setTimeout(blink, 2200);
    loop();
  }

  /* ---------- Chapter page ---------- */
  function chapterHTML(trip, c, idx) {
    const p = c.page;
    const next = trip.chapters[(idx + 1) % trip.chapters.length];
    const [s1, s2, s3] = p.supporting || [];
    const product = p.product
      ? `<section class="product" data-reveal>
          <p class="mono">${esc(p.product.label)}</p>
          <p class="product-brand">${esc(p.product.brand)}</p>
          <ul>${p.product.items.map((it) => `<li><span class="product-name">${esc(it.name)}</span><span class="product-note">${esc(it.note)}</span></li>`).join("")}</ul>
        </section>`
      : "";

    return `
      <section class="c-hero">
        <div class="c-kv" id="c-kv">${plate(p.kv, "kv")}</div>
        <div class="c-hero-text">
          <p class="mono">Trip ${esc(trip.number)} ${esc(trip.title)} / Chapter ${esc(c.number)}${c.with ? ` / with ${esc(c.with)}` : ""}</p>
          <h1 class="c-title">${esc(c.title)}</h1>
        </div>
      </section>

      <p class="c-statement" data-reveal>${esc(p.statement)}</p>

      ${s1 ? `<figure class="f f-inset-r" data-reveal>${plate(s1)}<figcaption class="mono">${esc(s1.caption)}</figcaption></figure>` : ""}

      <div class="c-text">${p.text.map((t) => `<p data-reveal>${esc(t)}</p>`).join("")}</div>

      ${s2 ? `<figure class="f f-bleed" data-reveal>${plate(s2)}<figcaption class="mono">${esc(s2.caption)}</figcaption></figure>` : ""}
      ${s3 ? `<figure class="f f-inset-l" data-reveal>${plate(s3)}<figcaption class="mono">${esc(s3.caption)}</figcaption></figure>` : ""}

      ${product}

      <section class="credits" data-reveal>
        <p class="mono">Credits</p>
        <dl>${p.credits.map(([k, v]) => `<div><dt class="mono">${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl>
      </section>

      <nav class="c-next">
        <a href="#/${esc(trip.id)}/${esc(next.id)}" class="next-link">
          <span class="mono">Next / Chapter ${esc(next.number)}</span>
          <span class="next-title">${esc(next.title)} →</span>
        </a>
        <a href="#/" class="mono back-link" data-back>← Back to the book</a>
      </nav>`;
  }

  /* ---------- About ---------- */
  const safeHref = (h = "") => (/^(mailto:[^"'<>\s]+|https:\/\/[^"'<>\s]+)$/.test(h) ? h : "");
  function contactHTML(c) {
    const href = safeHref(c.href);
    const ext = href.startsWith("https:") ? ' target="_blank" rel="noopener noreferrer"' : "";
    return href ? `<a href="${esc(href)}"${ext}>${esc(c.text)}</a>` : `<span>${esc(c.text)}</span>`;
  }

  function aboutHTML() {
    const A = D.about;
    const roles = A.role.join(", ");
    return `
      <section class="a-spread">
        <div class="a-copy">
          <div class="a-sky" aria-hidden="true">
            <svg viewBox="0 0 240 80">
              <path class="a-thread" d="M14 58 Q88 30 148 22 Q188 18 214 40"/>
              <path class="a-star" d="${STAR_SM}" transform="translate(148 22) scale(.95) rotate(-8)"/>
              <path class="a-star" d="${STAR_SM}" transform="translate(14 58) scale(.62) rotate(11)"/>
              <path class="a-star" d="${STAR_SM}" transform="translate(214 40) scale(.48) rotate(6)"/>
              <circle class="a-mote" cx="88" cy="36" r="1.4"/>
            </svg>
          </div>
          <div class="a-head">
            <p class="mono a-kicker">About / The author</p>
            <h1 class="a-name">${esc(A.name)}</h1>
            <div class="a-meta mono">
              <span>${esc(roles)}</span>
              <a href="#/" class="back-link" data-back>Back to the book</a>
            </div>
          </div>
        </div>

        <figure class="a-portrait">
          ${plate(A.portrait)}
        </figure>
      </section>`;
  }

  /* ---------- New releases (#/release) ----------
     Each item is a set (Cait's a-b): a-kv, one picture and the name (after molo.com), then b-detail,
     a seamless strip of details you swipe sideways (after durup.com). The first set has BALI and a line in between. */
  const linkHTML = (l) => {
    if (!l || !l.text) return "";
    const h = /^#\/[\w\/-]*$/.test(l.href || "") ? l.href : safeHref(l.href);
    if (!h) return "";
    const ext = h.startsWith("https:") ? ' target="_blank" rel="noopener noreferrer"' : "";
    return `<a class="mono r-link" href="${esc(h)}"${ext}>${esc(l.text)}</a>`;
  };

  function setHTML(S, first) {
    const d = S.detail;
    const kv = S.kv ? `
      <section class="c-hero">
        <div class="c-kv">${plate(S.kv, first ? "kv" : "")}</div>
        <div class="c-hero-text">
          <p class="mono">${esc(S.kicker)}</p>
          ${first ? "<h1" : "<h2"} class="c-title r-title">${esc(S.name)}${first ? "</h1>" : "</h2>"}
        </div>
      </section>` : "";
    const strip = d ? `
      <section class="r-strip" data-reveal aria-label="${esc(d.title)}: details">
        <ul class="r-track" tabindex="0" aria-label="${esc(d.title)}, swipe sideways for more">
          <li class="r-panel">
            <p class="mono">${esc(d.kicker)}</p>
            <div class="r-panel-body">
              <p class="r-panel-title">${esc(d.title)}</p>
              ${(d.lines || []).length ? `<ul class="r-lines">${d.lines.map((l) => `<li>${esc(l)}</li>`).join("")}</ul>` : ""}
            </div>
            ${linkHTML(d.link)}
          </li>
          ${d.items.map((img) => `<li class="r-cell" data-ratio-w="${esc(img.ratio || "4/5")}">${plate(img)}</li>`).join("")}
        </ul>
        <div class="r-nav">
          <button type="button" class="tt-btn" data-strip="-1" aria-label="Back">←</button>
          <button type="button" class="tt-btn" data-strip="1" aria-label="More">→</button>
        </div>
      </section>` : "";
    const get = S.get ? `
      <section class="r-get" data-reveal>
        <p class="mono">How to get it</p>
        <p class="r-status">${esc(S.get.status)}</p>
        <p class="r-note">${esc(S.get.note)}</p>
        ${linkHTML({ text: S.get.text, href: S.get.href })}
      </section>` : "";
    return `
      <div class="r-set" data-theme="${esc(S.theme || "release")}" id="set-${esc(S.id)}">
        ${kv}
        ${S.trips ? tripsHTML("") : ""}
        ${S.statement ? `<p class="c-statement r-statement" data-reveal>${esc(S.statement)}</p>` : ""}
        ${strip}
        ${get}
      </div>`;
  }

  function releaseHTML() {
    return `${D.release.sets.map((S, i) => setHTML(S, i === 0)).join("")}
      <nav class="c-next r-end">
        <a href="#/" class="mono back-link" data-back>Back to the book</a>
      </nav>`;
  }

  /* ---------- Colophon (footer, every page) ----------
     Simple and quiet, after molo.com / kosbiotic.com: one statement, a few columns of small mono links
     under underlined headings, then IWTB set across the full width and the fine print. */
  function colophonHTML() {
    const A = D.about, P = D.project, next = pad(D.trips.length + 1);
    const col = (head, items) => `<nav class="col-col" aria-label="${esc(head)}"><p class="mono col-h">${esc(head)}</p><ul>${items}</ul></nav>`;
    const li = (html) => `<li>${html}</li>`;
    const trips = D.trips.map((t) =>
      li(`<a href="#/" data-trip="${esc(t.id)}">Trip ${esc(t.number)}: ${esc(t.title)}</a>`) +
      t.chapters.map((c) => li(`<a class="col-sub" href="#/${esc(t.id)}/${esc(c.id)}">${esc(c.title)}</a>`)).join("")
    ).join("") + li(`<span class="col-muted">Trip ${next}: Destination unknown</span>`);
    const email = A.contact.find((c) => (c.href || "").startsWith("mailto:"));
    const social = A.contact.filter((c) => c !== email);
    return `
      <div class="col-top">
        <p class="col-statement">${esc(P.title)}.<br>${esc(P.footer || "")}</p>
        <div class="col-cols">
          ${col("Index", trips)}
          ${D.release ? col(D.release.label, D.release.sets.filter((x) => x.name).map((x) => li(`<a href="#/release" data-about>${esc(x.name)}</a>`)).join("")) : ""}
          ${col("About", li(`<a href="#/about" data-about>About ${esc(A.name)}</a>`))}
          ${col("Follow", social.map((c) => li(contactHTML(c))).join(""))}
          ${email ? col("Contact", li(contactHTML(email))) : ""}
        </div>
      </div>
      <p class="col-mark mark" aria-label="${esc(P.short)}">${letters(P.short)}</p>
      <div class="col-fine mono">
        <span>© ${new Date().getFullYear()} ${esc(A.name)}</span>
        <button type="button" class="col-top-btn" data-totop>Back to top</button>
      </div>`;
  }

  function initColophon(col) {
    $("[data-totop]", col).addEventListener("click", () => scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" }));
  }

  /* ---------- Behaviours ---------- */
  let revealIO, themeIO;
  function observeReveals(root) {
    if (!revealIO) {
      revealIO = new IntersectionObserver(
        (es) => es.forEach((e) => e.isIntersecting && (e.target.classList.add("in"), revealIO.unobserve(e.target))),
        { rootMargin: "0px 0px -8% 0px" }
      );
    }
    $$("[data-reveal]:not(.in)", root).forEach((el) => (reduceMotion ? el.classList.add("in") : revealIO.observe(el)));
  }

  /* Header label: "Trip 01 / Bali" at the start; as a chapter takes the screen, it fades away and the
     chapter's own label fades in ("Ch. 01 / Rice Fields"), and back again. A turn, not decoration (§5). */
  let labelTimer = 0;
  function setLabel(text, instant) {
    if (barRight.dataset.text === text) return;
    barRight.dataset.text = text;
    clearTimeout(labelTimer);
    if (instant || reduceMotion) { barRight.textContent = text; barRight.classList.remove("is-out"); return; }
    barRight.classList.add("is-out");
    labelTimer = setTimeout(() => { barRight.textContent = text; barRight.classList.remove("is-out"); }, 600);
  }
  const tripLabel = () => `Trip ${trip.number} / ${trip.title}`;
  function homeLabelFor(sec) {
    const c = sec && trip.chapters.find((ch) => sec.id === `ch-${ch.id}`);
    return c ? `Ch. ${c.number} / ${c.title}` : tripLabel();
  }

  // The trip title page fades in when it holds the screen and fades away as you scroll on (class toggles, no scroll-linking).
  // Each chapter's key visual shows through its share of the letters (a tone gradient until the photo exists).
  function paintTripTitles(root) {
    $$("[data-tt-photo]", root).forEach((el) => {
      const t = D.trips.find((x) => x.id === el.dataset.ttPhoto);
      if (!t) return;
      const cs = t.chapters, n = cs.length;
      const layers = cs.map((c) => {
        const kv = c.page.kv, src = safeSrc(kv.src);
        if (src) return `url("${src}")`;
        const t = (kv.tone || []).filter((x) => COLOR.test(x));
        return t.length === 3 ? `linear-gradient(180deg, ${t[0]} 0%, ${t[1]} 55%, ${t[2]} 100%)` : "none";
      });
      el.style.setProperty("background-image", layers.join(", "));
      el.style.setProperty("background-size", cs.map(() => `${(100 / n + 0.5).toFixed(2)}% 100%`).join(", "));
      el.style.setProperty("background-position", cs.map((_, i) => `${n > 1 ? (i * 100) / (n - 1) : 0}% 50%`).join(", "));
      const ol = el.closest(".tt-inner").querySelector(".tt-chapters");
      if (ol) ol.style.setProperty("--cols", String(n));
    });
  }

  // Trips carousel: the trip in the middle is sharp, its neighbours blurred at the sides (after mainrose.com).
  // Native scroll + snap, so swipe, trackpad and keyboard work; arrows and a tap on a neighbour move one trip.
  function initTripCarousel(root) {
    $$("[data-tt-track]", root).forEach((track) => {
      const sec = track.closest(".trip-title"), slides = $$("[data-slide]", track);
      const count = $("[data-tt-count]", sec), prev = $("[data-tt-prev]", sec), next = $("[data-tt-next]", sec);
      let active = -1, raf = 0;
      const go = (i) => {
        const s = slides[Math.max(0, Math.min(slides.length - 1, i))];
        track.scrollTo({ left: s.offsetLeft - (track.clientWidth - s.clientWidth) / 2, behavior: reduceMotion ? "auto" : "smooth" });
      };
      const sync = () => {
        raf = 0;
        const mid = track.scrollLeft + track.clientWidth / 2;
        let best = 0, d = Infinity;
        slides.forEach((s, i) => { const dd = Math.abs(s.offsetLeft + s.clientWidth / 2 - mid); if (dd < d) { d = dd; best = i; } });
        if (best === active) return;
        active = best;
        slides.forEach((s, i) => { s.classList.toggle("is-active", i === best); s.setAttribute("aria-current", String(i === best)); });
        count.textContent = `${pad(best + 1)} / ${pad(slides.length)}`;
        prev.disabled = best === 0; next.disabled = best === slides.length - 1;
      };
      track.addEventListener("scroll", () => { if (!raf) raf = requestAnimationFrame(sync); }, { passive: true });
      prev.addEventListener("click", () => go(active - 1));
      next.addEventListener("click", () => go(active + 1));
      track.addEventListener("click", (e) => {
        const s = e.target.closest("[data-slide]");
        if (s && !s.classList.contains("is-active")) { e.preventDefault(); go(slides.indexOf(s)); }
      });
      track.addEventListener("keydown", (e) => {
        if (e.key === "ArrowRight") { e.preventDefault(); go(active + 1); }
        if (e.key === "ArrowLeft") { e.preventDefault(); go(active - 1); }
      });
      addEventListener("resize", () => { const a = active; active = -1; go(a < 0 ? 0 : a); sync(); });
      sync();
    });
  }

  function observeTripTitles(root) {
    paintTripTitles(root);
    if (reduceMotion) return $$("[data-trip-title]", root).forEach((t) => t.classList.add("is-in"));
    const io = new IntersectionObserver((es) => es.forEach((e) => e.target.classList.toggle("is-in", e.intersectionRatio >= 0.55)),
      { threshold: [0, 0.55, 1] });
    $$("[data-trip-title]", root).forEach((t) => io.observe(t));
  }

  function observeThemes() {
    themeIO = new IntersectionObserver(
      (es) => es.forEach((e) => {
        if (!e.isIntersecting || homeEl.hidden) return;
        setTheme(e.target.dataset.theme);
        setLabel(homeLabelFor(e.target));
      }),
      { rootMargin: "-50% 0px -50% 0px" }
    );
    $$("[data-theme]", homeEl).forEach((s) => themeIO.observe(s));
  }

  function setTheme(t) {
    document.body.dataset.theme = t;
    const col = getComputedStyle(document.body).getPropertyValue("--paper").trim();
    const meta = $('meta[name="theme-color"]');
    if (meta && col) meta.setAttribute("content", col);
  }

  function initStrips(root) {
    $$("[data-strip]", root).forEach((strip) => {
      const sec = strip.closest(".chapter-sec");
      const count = $("[data-count]", sec);
      const bar = $("[data-progress]", sec);
      const items = $$(".strip-item", strip);
      const total = pad(items.length);
      let raf = 0;
      const update = () => {
        raf = 0;
        const max = strip.scrollWidth - strip.clientWidth;
        const x = strip.scrollLeft;
        bar.style.transform = `scaleX(${max > 0 ? Math.max(0.04, x / max) : 1})`;
        let best = 0, bestD = Infinity;
        items.forEach((it, i) => {
          const d = Math.abs(it.offsetLeft - strip.offsetLeft - x - 20);
          if (d < bestD) (bestD = d), (best = i);
        });
        if (x >= max - 2) best = items.length - 1;
        count.textContent = `${pad(best + 1)} / ${total}`;
      };
      strip.addEventListener("scroll", () => raf || (raf = requestAnimationFrame(update)), { passive: true });
      update();

      // Mouse drag for desktop (touch devices use native swipe).
      let down = false, sx = 0, sl = 0, moved = false;
      strip.addEventListener("pointerdown", (e) => {
        if (e.pointerType !== "mouse") return;
        down = true; moved = false; sx = e.clientX; sl = strip.scrollLeft;
        strip.classList.add("dragging");
      });
      addEventListener("pointermove", (e) => {
        if (!down) return;
        const dx = e.clientX - sx;
        if (Math.abs(dx) > 4) moved = true;
        strip.scrollLeft = sl - dx;
      });
      addEventListener("pointerup", () => {
        if (!down) return;
        down = false;
        strip.classList.remove("dragging");
      });
      strip.addEventListener("click", (e) => moved && (e.preventDefault(), e.stopPropagation(), (moved = false)), true);
      strip.addEventListener("dragstart", (e) => e.preventDefault());
    });
  }

  /* ---------- Routing + transitions ---------- */
  const trip = D.trips[0];
  let homeScroll = 0, toTrips = false; // toTrips: land on the trips carousel when home is shown next
  let sourcePlate = null;   // the image tapped to enter a chapter
  let enteredFromHome = false;

  function parse() {
    if (/^#\/about\/?$/.test(location.hash)) return { about: true };
    if (D.release && /^#\/release\/?$/.test(location.hash)) return { release: true };
    const m = location.hash.match(/^#\/([\w-]+)\/([\w-]+)/);
    if (!m) return null;
    const t = D.trips.find((x) => x.id === m[1]);
    const idx = t ? t.chapters.findIndex((c) => c.id === m[2]) : -1;
    return idx < 0 ? null : { trip: t, chapter: t.chapters[idx], idx };
  }

  function withTransition(update) {
    if (reduceMotion || !document.startViewTransition) {
      update();
      return Promise.resolve();
    }
    return document.startViewTransition(update).finished;
  }

  function clearNames() {
    $$("[data-vt]").forEach((el) => {
      el.style.viewTransitionName = "";
      el.removeAttribute("data-vt");
    });
  }
  function name(el) {
    if (!el) return;
    el.style.viewTransitionName = "kv";
    el.setAttribute("data-vt", "");
  }

  function render() {
    const r = parse();
    const goingHome = !r;
    if (!goingHome && !homeEl.hidden) homeScroll = scrollY;

    const update = () => {
      clearNames();
      if (goingHome) {
        chapterEl.hidden = true;
        chapterEl.innerHTML = "";
        homeEl.hidden = false;
        if (toTrips) { toTrips = false; homeScroll = $("#trips").offsetTop; }
        scrollTo(0, homeScroll);
        if (sourcePlate && document.contains(sourcePlate)) name(sourcePlate);
        document.title = D.project.title;
        // Re-sync theme to the section now in view.
        const mid = innerHeight / 2;
        const sec = $$("[data-theme]", homeEl).find((s) => {
          const b = s.getBoundingClientRect();
          return b.top <= mid && b.bottom >= mid;
        });
        setTheme(sec ? sec.dataset.theme : "rice");
        setLabel(homeLabelFor(sec), true);
      } else if (r.about) {
        chapterEl.innerHTML = aboutHTML();
        applyVars(chapterEl);
        homeEl.hidden = true;
        chapterEl.hidden = false;
        setTheme("about");
        setLabel(D.about.name, true);
        document.title = `About: ${D.project.title}`;
        scrollTo(0, 0);
        observeReveals(chapterEl);
      } else if (r.release) {
        chapterEl.innerHTML = releaseHTML();
        applyVars(chapterEl);
        homeEl.hidden = true;
        chapterEl.hidden = false;
        observeTripTitles(chapterEl);
        initTripCarousel(chapterEl);
        setTheme("release");
        setLabel(D.release.title, true);
        document.title = `${D.release.title}: ${D.project.title}`;
        scrollTo(0, 0);
        observeReveals(chapterEl);
      } else {
        chapterEl.innerHTML = chapterHTML(r.trip, r.chapter, r.idx);
        applyVars(chapterEl);
        homeEl.hidden = true;
        chapterEl.hidden = false;
        setTheme(r.chapter.theme);
        setLabel(`Ch. ${r.chapter.number} / ${r.chapter.title}`, true);
        document.title = `${r.chapter.title}: ${D.project.title}`;
        scrollTo(0, 0);
        if (sourcePlate) name($("#c-kv .plate", chapterEl));
        observeReveals(chapterEl);
      }
    };

    withTransition(update).finally(() => {
      clearNames();
      if (goingHome) sourcePlate = null;
    });
  }

  // Remember which image was tapped, so it morphs into the chapter key visual.
  document.addEventListener("click", (e) => {
    const enter = e.target.closest("[data-enter], [data-enter-first]");
    if (enter) {
      homeScroll = scrollY;
      enteredFromHome = true;
      const p = enter.hasAttribute("data-enter")
        ? $(".plate", enter)
        : $(".strip-item .plate", enter.closest(".chapter-sec"));
      if (p) name((sourcePlate = p));
      return;
    }
    const step = e.target.closest("[data-strip]");
    if (step) {
      const t = $(".r-track", step.closest(".r-strip"));
      t.scrollBy({ left: Number(step.dataset.strip) * t.clientWidth * 0.8, behavior: reduceMotion ? "auto" : "smooth" });
      return;
    }
    const to = e.target.closest("[data-scrollto]");
    if (to) {
      e.preventDefault();
      const t = document.getElementById(to.dataset.scrollto);
      if (t) t.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
      return;
    }
    const page = e.target.closest("[data-about]");
    if (page) {
      if (location.hash === page.getAttribute("href")) return e.preventDefault();
      if (!homeEl.hidden) homeScroll = scrollY;
      enteredFromHome = true;
      sourcePlate = null;
      return;
    }
    const tripLink = e.target.closest("[data-trip]");
    if (tripLink) {
      e.preventDefault();
      if (homeEl.hidden) { toTrips = true; location.hash = "#/"; }
      else scrollTo({ top: $("#trips").offsetTop, behavior: reduceMotion ? "auto" : "smooth" });
      return;
    }
    const back = e.target.closest("[data-back]");
    if (back && !chapterEl.hidden) {
      e.preventDefault();
      if (enteredFromHome) {
        enteredFromHome = false;
        history.back();
      } else location.hash = "#/";
      return;
    }
    // Next-chapter link: plain crossfade, no shared element.
    if (e.target.closest(".next-link")) sourcePlate = null;
  });

  addEventListener("hashchange", () => setTimeout(fitMarks, 60));
  addEventListener("hashchange", () => {
    // In-page anchors (#ch-...) are not routes.
    if (/^#ch-/.test(location.hash)) return;
    render();
  });

  // In-page anchors in the table of contents: smooth scroll without touching the route.
  homeEl.addEventListener("click", (e) => {
    const a = e.target.closest('a[href^="#ch-"]');
    if (!a) return;
    e.preventDefault();
    const t = document.getElementById(a.getAttribute("href").slice(1));
    if (t) t.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
  });

  /* ---------- Opening sequence ---------- */
  function opening() {
    const el = $("#opening");
    const seen = sessionStorage.getItem("iwtb-opened");
    if (seen || reduceMotion || parse()) {
      el.remove();
      document.body.classList.add("opened");
      return;
    }
    document.body.classList.add("opening");
    let done = false;
    const finish = () => {
      if (done) return;
      done = true;
      sessionStorage.setItem("iwtb-opened", "1");
      el.classList.add("out");
      document.body.classList.remove("opening");
      document.body.classList.add("opened");
      document.dispatchEvent(new Event("iwtb:opened"));
      setTimeout(() => el.remove(), 900);
    };
    el.addEventListener("click", finish);
    setTimeout(finish, 3200);
  }

  /* ---------- Boot ---------- */
  if ("scrollRestoration" in history) history.scrollRestoration = "manual";
  homeEl.innerHTML = homeHTML(trip);
  const colophon = $("#colophon");
  colophon.innerHTML = colophonHTML();
  initColophon(colophon);
  document.fonts && document.fonts.ready.then(fitMarks);
  addEventListener("resize", fitMarks);
  fitMarks();
  applyVars(homeEl);
  initStrips(homeEl);
  observeReveals(homeEl);
  observeTripTitles(homeEl);
  initTripCarousel(homeEl);
  observeThemes();
  opening();
  initHero();
  if (parse()) render();
})();
