# I Want to Believe: design & build principles

Read this before changing anything. It is the source of truth for how this site looks, moves and is built.
If a change cannot be justified by a rule here, don't make it. If a rule is wrong, change this file first, then the code.

---

## 0. What this is

**I Want to Believe (IWTB)** is Cait's ongoing personal creative project: travel, imagination, the unknown,
"other possible versions of ourselves". Trip 01 is Bali (chapters: Rice Fields, Street, Imagination).

The site is an **interactive digital photobook**: not a portfolio, not a shop, not a landing page.
Mobile first. It is also the home of Cait's creative-direction practice, so she is present (About page),
but the work always leads.

### What we take from Cait's references
Take the qualities only. Never copy their code, images, copy or signature effects.

- **The first screen is one picture and one title.** No intro text block, no buttons: the picture is the welcome. *(molo.com)*
- **UI text is typewriter mono.** Labels, counters and captions are small mono caps, like notes typed on a contact sheet. *(molo.com)*
- **Film texture and haze.** A soft grain over everything and hazy light make the pictures feel like film, not digital. *(mainrose.com)*
- **A world with characters.** The site should feel inhabited: figures, creatures and alternative selves, not just scenery. *(mainrose.com)*
- **One thing in focus, the rest blurred at the sides.** The trips sit in a row: the one you're on is sharp, its neighbours soft. *(mainrose.com)*
- **A bold, tight wordmark.** IWTB and the big titles are heavy and tightly set, the name across the full width at the end. *(kosbiotic.com)*
- **The interface nearly disappears.** Header and controls sit quietly on top of the image (small, no backgrounds). *(kosbiotic.com)*
- **A plain, quiet footer.** One statement, a few columns of small links, the name large. *(molo.com, kosbiotic.com)*
- **Images sit off the grid.** Pictures are pushed left or right with empty space around them, not lined up in rows. *(ceciliebahnsen.com)*
- **Small labels, lots of air.** A short label under an image, then space. Silence is part of the layout. *(ceciliebahnsen.com)*

What we leave behind from them: shop chrome, promo bars, category grids, menus, newsletter popups, cookie banners and pop styling.

### The three tests (every change must pass all three)
1. **Is it a book?** Would this feel at home in a printed art photobook? If it feels like an app or SaaS page, no.
2. **Does the image lead?** Does it make the photographs more important, or does it compete with them?
3. **Does it survive Trip 02?** Would it work for a future destination with a different mood, through content and tokens alone?

### Working with Cait (read first)
Cait is an artist, not a developer. She will ask for things in plain words ("put these photos in Street", "make it calmer",
"publish it"). The README is written for her; this file is for you.
- **Never ask her to run a command, install anything, edit a file or read code.** Do the technical part yourself.
- **Talk like a designer, not an engineer:** say what changed on the page and where to look; no file names, code,
  CSS terms or tool output unless she asks. Show screenshots of the result when you can.
- **Where she works:** Claude Code on the web (claude.ai/code) on the GitHub repo `caitiscatie/caitiscatie.github.io`.
  She has no local copy and no localhost. Never ask her to clone, download or open a terminal.
- **Every change happens on a branch, never straight on `main`.** Start a branch for her request (in a web session you
  already have one), commit, and push it. `.github/workflows/site.yml` then publishes that branch as a **preview**:
  `https://caitiscatie.github.io/preview/<branch>/`, where `<branch>` is the branch name in lower case with every
  character other than a-z, 0-9 and `-` turned into `-` (`claude/new-photos` -> `claude-new-photos`).
  It is ready 1–2 minutes after the push (check the Actions run if you can).
- **"Show me the site" / after every change:** give her the preview link to open on her phone, plus screenshots
  (phone and desktop) in the chat. Keep pushing to the same branch while she asks for tweaks; the same link updates.
- **Photos she sends:** resize/compress them yourself to the specs in §7 (on macOS `sips` works without installing
  anything), save them in `images/<trip>/`, write a real `alt`, and wire them in `js/content.js`.
- **Nothing goes live until she says "publish"** (or clearly equivalent). Publishing = merging the branch into `main`:
  open a pull request (title in plain words, the preview link in its description) and tell her, in one sentence, to
  press the green **Merge** button. If you are able to merge it yourself, ask her first, then do it. The live site
  updates 1–2 minutes later; tell her when it's live. Then delete the branch, which removes its preview.
- **"Go back" / "undo":** restore the previous version from git, show her, and confirm.
- If her request breaks a rule here, tell her plainly what the rule protects and offer the closest option; if she still
  wants it, update the rule here first, then the site.

---

## 1. Principles

**P1: The image is the page.** Interface text and lines are quiet: small, thin, one colour. No buttons with fills,
no cards with shadows, no icons. One focal point per screen.

**P2: Pace like a book.** The site is read in *spreads* (one screen = one spread). Alternate loud and quiet:
full-bleed image → text with air → off-grid image → pause. Never two dense screens in a row.

**P3: One system, many moods.** Chapters differ only through **tokens** (palette, title voice, image rhythm),
never through one-off CSS. If a chapter needs a new look, add a token or variant here, then use it.

**P4: Motion has a reason.** Only the motions in §5 exist. Each one supports a book action: open, turn, reveal.
Nothing moves just to show that it can, and nothing reacts to the pointer.

**P5: Three voices, fixed jobs.** Display, Voice and Index (§3). A voice never does another's job.

**P6: Restraint is the style.** When unsure, remove. Empty space is content.

---

## 2. Tokens: the only values allowed

All values live as CSS custom properties in `:root` of `css/style.css`. **No raw px, s or hex values in component CSS**,
except 0, 1px hairlines and 100%. If you need a value that isn't here, you are probably designing something new: see P6.

### 2.1 Spacing: 4px base
`--s-1: 4px · --s-2: 8px · --s-3: 12px · --s-4: 16px · --s-5: 24px · --s-6: 32px · --s-7: 48px · --s-8: 64px · --s-9: 96px · --s-10: 144px`

- Page margin: `--pad` = `--s-5` (20→24px) mobile, `--s-7` (48px) ≥ 900px.
- Between spreads (sections): `--s-9` mobile, `--s-10` desktop. Nothing in between.
- Inside a block: `--s-2` to `--s-5`.

### 2.2 Type scale: 7 steps, nothing else
| Token | Mobile → Desktop | Use |
|---|---|---|
| `--t-index` | 11px | Index voice (mono): labels, counters, captions |
| `--t-small` | 14px | Secondary body (notes, credits values) |
| `--t-body` | 16px | Body text |
| `--t-lead` | clamp(24px, 6.4vw, 40px) | Voice: statements, intro lead, contact |
| `--t-h2` | clamp(40px, 12vw, 96px) | Display: next-chapter link |
| `--t-h1` | clamp(52px, 16vw, 144px) | Display: chapter titles, hero |
| `--t-giant` | clamp(96px, 36vw, 360px) | Display: one per page max (About name, trip name, footer IWTB) |

Line-heights: display `.9`, voice `1.12`, body `1.55`, index `1.4`. Measure: body ≤ 60ch, secondary ≤ 36ch.

### 2.3 Colour: per theme, 5 roles only
`--paper` (ground) · `--ink` (text) · `--muted` (ink at ~55%) · `--line` (ink at ~16%) · `--accent` (doodles/focus only)

| Theme | paper | ink | accent | Mood |
|---|---|---|---|---|
| `rice` | #ECE8DF warm paper | #161614 | #8A9A55 | Warm, calm, film |
| `street` | #15181A | #D9DEE1 | #9FB0BB | Cool, quick, night |
| `imagination` | #E9E4F0 | #1A1622 | #E0337A | Dreamlike, hand-drawn |
| `about` | #0F0F0E | #ECE8DF | #C9B98E | Colophon, the author's page |
| `release` | #F3F1EC | #161614 | #8A9A55 | The new item page: near-white, so the object reads like a product plate |

The footer is one fixed panel on every page: paper `#DCD6C9`, ink `#161614` (§4).

Text on images is always `#fff` with the bar using `mix-blend-mode: difference`. Accent is never used for text blocks.
Contrast: body text ≥ 4.5:1 on its paper.

### 2.4 Motion: 3 durations, 2 easings
`--d-fast: 240ms` (small state changes) · `--d-base: 600ms` (turn) · `--d-slow: 1200ms` (reveal, open)
`--ease: cubic-bezier(.7,0,.2,1)` (things that travel) · `--ease-out: cubic-bezier(.16,1,.3,1)` (things that arrive)
Stagger step: 120ms. Max total sequence: 3s (opening only).

### 2.5 Grid
Mobile: 6 columns, gutter `--s-3`, margins `--pad`. Desktop (≥ 900px): 12 columns, gutter `--s-5`.
Image placements snap to columns (§4), not arbitrary `vw`.

---

## 3. Typography: three voices

| Voice | Font | Style | Job | Never |
|---|---|---|---|---|
| **Display** | Inter Tight 700 | UPPERCASE, tracking −0.05em | Titles: project, chapter, name | Sentences, body |
| **Voice** | Instrument Serif 400 (italic for one accent word) | Sentence case | Cait's voice: statements, intro, quotes, contact | UI labels; more than ~5 lines on mobile |
| **Index** | Courier Prime 400 | UPPERCASE, 11px, tracking .04em | Metadata: chapter numbers, counters, captions, credits labels, nav | Anything over ~8 words |

Body text uses Inter Tight 300 at `--t-body`. Wordmark (header "IWTB", "About") uses Inter Tight 400, tracking .32em.

Chapter title voice is a **token**, set in `content.js` (`titleVoice: "display" | "display-italic" | "serif-italic"`), never by ID selectors.

---

## 4. Layout: a closed set of placements

Every image on the site uses exactly one placement. Adding a new one requires editing this list.

| Placement | Mobile (6 col) | Desktop (12 col) | Use |
|---|---|---|---|
| `bleed` | full width, edge to edge | full width or cols 2–11 | Key visuals, hero, "loud" spreads |
| `inset-right` | cols 2–6 | cols 8–11 | Portrait images after a statement |
| `inset-left` | cols 1–5 | cols 2–5 | Answering an inset-right |
| `pair` | two stacked, second offset to col 2 | cols 2–6 + 8–11, second dropped `--s-9` | Two related images |
| `strip` (b-detail) | one seamless sideways row, 72svh tall, no gaps; a text panel (4 cols) opens it, then every photo at full strip height, width from its ratio | same, 88svh tall, panel 3 cols, ← → steps for mouse users | An item's details (release page, after durup.com) |
- Captions: Index voice, under the image, left-aligned to the image edge.

### The hero: "IWTB by Cait"
The first screen says who and what in plain terms: **IWTB** set to the column width, signed **by Cait**, and one line spelling out
*I Want to Believe: Trip 01 Bali*. On mobile it reads as a vertical book cover (portrait above, title below); on desktop (≥ 900px)
it opens into a two-page frontispiece spread (portrait plate on the left gazing across toward the title page on the right).
A girl looks up, fascinated, at a small cluster of drifting stars: the "I want to believe" moment.
- The stars drift on their own (slow figure-eight with gentle companion orbits); they do **not** follow the pointer. Her eyes track them, her head tilts
  toward them (≤ 6°), her mouth opens and she blushes as they come close. She blinks every 2.5–6s. These idle loops are the one
  exception to "no loops": they stop when the hero is off-screen and under reduced motion (she stands looking at the stars).
  Code hooks: `data-head`, `data-pupil`, `data-mouth`, `data-blush`, `data-orb`, `.lid`.
- No X-Files imagery (no UFO beam, no poster): the title is Cait's; the picture is her own idea of believing.

### The colophon (footer, every page)
Simple and quiet, after molo.com and kosbiotic.com: a light warm panel (#DCD6C9, rounded top corners) that closes the book.
- One statement (Voice): `I Want to Believe.` + one line from `D.project.footer`.
- Columns of small mono caps links under underlined mono headings: **Index** (by trip: `Trip 01: Bali`, its chapters
  indented underneath, then `Trip 02: Destination unknown`, not a link; generated from `D.trips`), **About**, **Follow**
  (Instagram), **Contact** (email).
- **IWTB** set across the full width, solid, in the Display voice. Then fine print: `© year Cait` and Back to top.
- No newsletter, forms, icons, motion or pointer effects. Nothing else on the page repeats her name or contact.

### Page anatomy
- **Home:** Opening → Hero: *IWTB by Cait* → Intro (one statement + "Everything is possible.") → Trips (one full screen, a carousel after mainrose.com: the trip in the middle is sharp, its neighbours blurred and smaller at the sides; ← → buttons with a `01 / 02` counter, swipe, keys, or tap a neighbour. Trip 01 / **BALI** arrives in solid ink, the ink fades and each chapter's key visual shows through its share of the letters, chapter names underneath. The last slide is always the next trip: an outlined **?**, `Destination unknown`, `Coming soon`, empty until it exists) → Colophon. Chapters are not on the home page: they live inside their trip, entered from its slide (tap the trip name for chapter 01, or a chapter name). Each thing appears once.
- **Chapter:** Hero (bleed KV + title) → Statement (voice) → inset-right → Text → bleed → inset-left → Product (optional) → Credits → Next chapter.
- **Release** (`#/release`, data in `D.release.sets`, structure set by Cait): a list of **sets**, each an **a-kv**
  (bleed KV + item name, mono kicker; after molo.com) and a **b-detail** (`strip`), then How to get it (status in Display
  `--t-h2`, a note, an optional link). A set has its own palette (`theme`), e.g. the long tee uses `street` for night.
  Set 1 (Keep Looking Up., Inari) has the BALI trips block and Cait's line between its a and b. A set may be b only
  (Chapter 03 Imagination). Header label: `New releases`. Reached from the colophon ("New") and by direct link.
  No cart, prices grid or forms.
- **About:** Single spread — Name (giant) + author metadata & Back link paired with Portrait (`inset-right`), closed by the Colophon.

---

## 5. Motion: the only three kinds

| Motion | Book action | Spec | Where |
|---|---|---|---|
| **Open** | Opening the book | Words fade+unblur in, 400ms stagger. Once per session, skippable. | Opening only |
| **Turn** | Turning a page | Route changes: the page crossfades (View Transition, `--d-base`×1.4 `--ease`); back restores the scroll position. Trips carousel: the next trip comes into focus while the last one blurs and shrinks (`--d-base`, `--ease`). | Route changes, trips carousel |
| **Reveal** | Your eye arriving | Fade + 16px rise, `--d-slow` `--ease-out`, once. Images reveal by unmasking (clip-path), never by sliding. The trip name arrives in ink, the ink fades and the trip shows through the letters, then the chapter names (≤ 3s). | Blocks entering view, trip slide |

Rules:
- **No hover or pointer effects, anywhere** (decided with Cait): no hover zoom, underline animation, nudges, colour
  changes on hover, press fades, cursor-following lights or reveals. Links are a plain underline. Swiping the trips
  carousel is navigation, not an effect, and stays. Keyboard focus outlines stay (accessibility).
- One thing moves at a time per screen. No parallax, no scroll-jacking, no autoplay.
- No loops, except the film grain and the hero's idle drift (§4), which stops off-screen and under reduced motion.
- Doodles (Imagination) draw once on reveal, `--d-slow`×1.5.
- `prefers-reduced-motion`: all motion off, all content visible (end states shown), transitions become instant.

---

## 6. Interaction

- The rhythm is **scroll → choose a trip → enter a chapter → explore → return**. Return always restores where you were.
- Tap targets ≥ 44px. Header is fixed, ≤ 48px tall, three items: `IWTB` (home) · context label · `About`.
  The context label says where you are: `Trip 01 / Bali` on home, `Ch. 01 / Rice Fields` on a chapter, `Cait` on About.
- Trips carousel: native scroll + snap (swipe, trackpad), ← → buttons with a `01 / 02` counter, arrow keys, or tap the
  blurred neighbour. The last slide is always the next, empty trip.
- No modals, no menus, no popups, no cookie banners (we don't use cookies).
- Every route is a URL (`#/`, `#/bali/rice-fields`, `#/about`, `#/release`) and works when opened directly.

---

## 7. Content & copy

- **All content lives in `js/content.js`.** Layout code never contains copy. A new trip or chapter = new data only.
- Copy is Cait's voice: first person, plain, quiet, concrete images ("wind moving through it in waves"). No marketing words
  (*elevate, curated, unique, journey, immersive*), no exclamation marks.
- Placeholders are written in `[brackets]` so they are easy to find. Never ship invented clients, quotes or figures.
- Images: real photographs only, ~1600px long edge, JPEG/WebP q≈80, ≤ 350 KB each; `alt` describes the picture.
- Cut-outs (a figure with the background removed): transparent PNG/WebP, trimmed to the figure, ~1600px tall, ≤ 400 KB.
- File names: lower case with dashes, by trip and chapter, e.g. `images/bali/rice-01.webp`. Each chapter's key visual is
  its `page.kv`; it also shows through that chapter's share of the trip name on home.

---

## 8. Engineering rules

- **Static only**: HTML, CSS and vanilla JS. No framework, no build step, no npm dependencies.
- **Hosting: GitHub Pages, deployed by `.github/workflows/site.yml`** (repo setting: Pages → Source: *GitHub Actions*).
  `main` is the live site; every other branch is a preview under `/preview/<branch>/` (noindex). Keep every path in the
  site **relative** (`css/style.css`, never `/css/style.css`) or previews break. No other host for now.
- **The CSP is the `<meta http-equiv="Content-Security-Policy">` in `index.html`** (Pages can't send headers). The meta tag can't set `frame-ancestors`/X-Frame-Options; accepted on Pages.
- The repo is public on Pages: never commit secrets, private photos or unreleased client work.
- **Security (strict CSP, see hosting above)**:
  - No inline `<script>`, no `style=""` attributes, no `on*=` handlers. Set per-element styles via `el.style.setProperty` (CSSOM).
  - Every value rendered into HTML goes through `esc()`. URLs go through `safeSrc()` / `safeHref()` allow-lists.
  - Any new third-party origin (analytics, video, fonts) must be added to the CSP explicitly, with a reason in the PR.
  - No forms, no server code, no secrets. External links: `rel="noopener noreferrer"`.
- **Cache:** Pages caches files for ~10 minutes, so phones keep showing old copy. Bump the `?v=` number on the CSS/JS links in
  `index.html` with every push that changes them.
- Files: `index.html` (shell) · `css/style.css` (tokens first, then components in page order) · `js/content.js` (data) · `js/app.js` (render, route, behaviours).
- CSS: tokens only (§2). No ID selectors for styling. No `!important` except the reduced-motion block.
- Performance: first screen LCP < 2.5s on 4G; lazy-load everything below the first screen; total JS < 30 KB.

---

## 8b. Skills in this repo (`.claude/skills/`)

- **`iwtb-hero-motion`**: key-visual animation for **chapter** KVs (not the home hero, see §4): `picture-develops` (photo develops like a darkroom print),
  `headline-arrives`. (`liquid-type` is a pointer effect: **not allowed**, see §5.)
- **`frontend-design`**: general design-direction guidance (Anthropic, Apache-2.0). Use it for critique, but **this file wins**
  where they disagree. Its list of "generated-page tells" is worth checking against:
  cream ground + serif display, mono labels, `A · B · C` middle-dot strings, `→` on every link, `01 / 02` numbering on
  things that aren't a sequence. Our mono labels (from Molo) and chapter numbers (a real sequence) are deliberate; the rest are not.

---

## 9. Definition of done

A change is done when:
1. It passes the three tests (§0) and uses only tokens, placements and motions defined here.
2. It's checked in a real browser at **390×844** and **1440×900**, plus **320px** for overflow.
3. It's checked with `prefers-reduced-motion: reduce`.
4. It's served with the production CSP (the meta tag in `index.html`): zero CSP violations, zero console errors.
5. Back/forward navigation and direct links still work, and return restores position.
6. It's on its own branch, its preview link works, and Cait has seen it. It reaches `main` only when she says publish (§0).

---

## 10. Known deviations (to fix)

The first prototype was built before this file existed. Bring it into line:
- [ ] ~27 ad-hoc font sizes → 7-step type scale (§2.2)
- [ ] ~18 ad-hoc durations → 3 durations, 2 easings (§2.4)
- [ ] ~18 ad-hoc spacing values → spacing scale (§2.1)
- [ ] Image placements sized in free `vw` → column-based placements (§4)
- [ ] Unused code from the old home chapter strips (`initStrips`, `.chapter-sec`, `.strip*` and the `data-enter` morph) → remove
- [ ] Chapter title styles via `#ch-street` / `#ch-imagination` → `titleVoice` token from content
- [ ] Middle-dot keyword strings (`Nature · Freedom · …`) and `→` on most links: generated-page tells (§8b); rewrite as plain text
- [ ] Doodles are placeholder sketches → replace with Cait's own drawings (SVG or transparent PNG)
