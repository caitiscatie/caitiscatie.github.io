---
name: iwtb-hero-motion
description: Hero and key-visual animation for the I Want to Believe site. Use when adding, changing or reviewing motion on the home hero, a chapter key visual, or the opening sequence: "develop" a photograph like a darkroom print (picture-develops), make the title ripple like water under the pointer (liquid-type), or rise headline words out of masks (headline-arrives). Follows AGENTS.md (§5 Motion) and the strict CSP.
---

# IWTB hero motion

Three ready-made animation modules, vendored from the taste-skill kit (MIT, see `vendor/LICENSE-taste-skill-MIT`).
They are plain ES modules with no dependencies, no inline `<script>` and no `style=""` attributes, so they run under the site's CSP.

**AGENTS.md wins over anything here.** Re-read §1 (principles) and §5 (motion) before using this skill.

## The modules and what they mean for this project

| Module | What it does | IWTB use | Where it may run |
|---|---|---|---|
| `picture-develops` (look **film**) | A photograph comes up like a print in the developer tray: pale grey print → darks first → colour, settling from a slight zoom. ~1.6s, once. | **Chapter page KV**: each chapter "develops" as you enter it. Ties to Cait's film background. One per page. | Phone + desktop. Needs a real `<img>`, **not** a placeholder `.ph` div. |
| `liquid-type` | A large headline ripples like type seen through water where the pointer crosses it; settles back to crisp in ~1s. SVG filter, no WebGL. | The **Imagination** chapter title (reality wavering), or the giant version word in the home hero on desktop. Never two on one page. | Desktop pointer only; on touch it is plain type (that's fine: phones get the develop). |
| `headline-arrives` | Headline words rise once out of masks, ~38ms apart. | Alternative to the current opening word sequence. Use **only** if the opening overlay is removed; never two entrances. | Phone + desktop. |

### Rules (from AGENTS.md, applied)
- **The home hero is the "Versions of me" slider (AGENTS.md §4) with its own Shift motion. Don't stack a moment on top of it**, except `liquid-type` on the version word (desktop pointer only).
- **One moment per page** (P4). On chapter pages: `picture-develops` on the KV.
- **Always pass `{"look": "film"}`** to picture-develops. The halftone "print" look is off-brand (it's a tech look) and uses a canvas.
- Sequence with the opening: the KV develops **after** the opening overlay fades (`body.opened`), not behind it.
- Durations should map to AGENTS.md tokens: develop ≈ `--d-slow`×1.4 (1600ms, keep default), liquid settle ≈ `--d-slow`.
- Reduced motion: both modules already stand still. Don't override.
- Nothing loops; nothing is scroll-linked.

## Install into the site (once)

1. Copy the runtime into the served folder (the skill folder itself is not deployed):
   ```bash
   mkdir -p js/vendor && cp -R .claude/skills/iwtb-hero-motion/vendor/moments js/vendor/moments
   rm js/vendor/moments/*/meta.json   # metadata only, not needed at runtime
   cp .claude/skills/iwtb-hero-motion/vendor/LICENSE-taste-skill-MIT js/vendor/moments/LICENSE
   ```
2. Load the loader as a module, after `js/app.js`, in `index.html`. **Do not** use the kit's inline `<head>` snippet (CSP blocks inline scripts):
   ```html
   <script type="module" src="js/vendor/moments/moments.js"></script>
   ```
   The loader auto-mounts every `[data-moment]` present at load. It links each moment's CSS itself (same origin, allowed by CSP).
3. Content rendered later (chapter pages from `app.js` routing) must be mounted explicitly after render:
   ```js
   import("./vendor/moments/moments.js").then((m) => m.mountAll(chapterEl));
   ```
   Exports: `mount(el)`, `mountAll(root)`, `unmountAll(root)`, `ready`. Call `unmountAll(chapterEl)` **before** replacing
   the chapter's HTML on route change, so listeners and SVG filters don't leak.

## Markup

Home hero key visual (in `homeHTML()` → `plate()` must output a real `<img>` when `src` is set):
```html
<div class="plate kv" data-moment="picture-develops" data-moment-opts='{"look":"film"}'>
  <img src="images/bali/kv.jpg" alt="…" width="1600" height="2000">
</div>
```
`data-moment-opts` is a data attribute (JSON), not a style or script, so it is CSP-safe. Build it in JS with `esc()` like every other attribute.

Hero title:
```html
<h1 class="hero-title mo-lt__type" data-moment="liquid-type" data-moment-opts='{"strength":0.8}'>…</h1>
```
Keep `strength` ≤ 1: the brief is "quiet", not "psychedelic".

## Verify (AGENTS.md §9)
- With **real photos** in place (picture-develops does nothing on placeholders).
- 390×844 and 1440×900, served with the production CSP (the meta tag in `index.html`): zero CSP violations, zero console errors.
- `prefers-reduced-motion: reduce`: the KV and title stand still and fully visible.
- The opening → develop sequence reads as **one** motion, not two competing ones.
- Screenshot the develop at ~200ms, ~900ms and ~2.6s to confirm print → darks → colour.
