# I Want to Believe

Cait's photobook website. Trip 01 is Bali, with three chapters: Rice Fields, Street and Imagination.

You don't need to know any code to change it. You describe what you want to Claude, in your own words,
and Claude makes the change, shows it to you, and only publishes it when you say so.

---

## How to work on it

1. Go to **https://claude.ai/code** and sign in. The first time, connect your GitHub account when it asks.
2. Choose the repository **caitiscatie/caitiscatie.github.io**. There's nothing to download or install.
3. Say what you want, the way you'd say it to a designer. For example:
   - *"Show me the site."*
   - *"Here are my Rice Fields photos, put them in the Rice Fields chapter."* (drag the photos into the chat)
   - *"Change the line under my name on the About page to: …"*
   - *"The Street chapter feels too dark, make it calmer."*
   - *"Add Trip 02: Tokyo, with two chapters, Night and Train."*
   - *"Publish it."*
4. Claude makes the change on a private draft and gives you a **preview link**
   (it looks like `caitiscatie.github.io/preview/...`). Open it on your phone. The real site doesn't change.
5. If you don't like it, just say what's wrong: *"too big"*, *"I preferred it before"*,
   *"make it feel more like a printed book"*. That's enough. The same preview link updates.

Nothing goes live until you say **"publish"**. Claude then gives you a green **Merge** button on GitHub: press it,
and a minute or two later the site at https://caitiscatie.github.io is updated.

## Good to know

- **Photos:** send your best version. Claude resizes them for the web. Portraits, landscapes and cut-outs all work.
- **Words:** anything in `[square brackets]` on the site is a placeholder waiting for your real text.
- **Trips:** the trips scroll sideways on the home page. The last one is always *"Destination unknown, Coming soon"*,
  so the book always looks unfinished in the right way. When you add a trip, it takes that place.
- **The look:** the site follows a set of design rules written for it (the file `AGENTS.md`). Claude follows them
  automatically. If you want to change a rule (for example *"I want hover effects after all"*), just say so and
  Claude will update the rule first, then the site.
- **Undo:** if a change goes wrong, say *"go back to how it was before"*.

## What's where (only if you're curious)

| Where | What |
|---|---|
| `js/content.js` | All the words, photos, trips and chapters |
| `images/` | Your photographs |
| `AGENTS.md` | The design rules Claude follows |
| everything else | How the site works; you never need to open it |

The live site is **https://caitiscatie.github.io**.
