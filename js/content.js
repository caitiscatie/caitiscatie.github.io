/*
  I WANT TO BELIEVE: content
  ---------------------------------------------------------------
  All copy and images live here. The layout reads from this file,
  so a new trip or chapter means adding data here, not editing HTML.

  Image fields:
    src     path to the real photo, e.g. "images/bali/rice-01.jpg".
            Leave it empty ("") and a placeholder plate is drawn instead.
    alt     short description (also shown as the label on placeholders)
    ratio   aspect ratio, e.g. "4/5", "3/2", "9/16"
    caption short editorial caption shown under the image
    focus   optional, which part of the photo stays in view when the screen crops it, e.g. "34% 50%" (left/right, up/down)
    ph      placeholder style when there is no src:
            field | haze | figure | street | night | sketch
    tone    three colours for the placeholder [sky/light, mid, dark]
    doodle  optional hand-drawn overlay: angel | devil | stars
    w       width in the horizontal strip (vw, mobile), for rhythm
    y       vertical offset in the strip (px), for an off-grid feel
*/

window.IWTB = {
  project: {
    title: "I Want to Believe",
    short: "IWTB",
    intro: [
      "An ongoing personal project about travel, imagination, the unknown, and the possibilities beyond what we currently perceive as real.",
      "Travel is not only moving from one place to another. It can also mean finding other perspectives, other identities, other possible versions of ourselves.",
      "We do not have to exist in one form, follow one direction, or be defined by a single identity. This is a space where reality and imagination can coexist."
    ],
    closing: "Everything is possible.",
    next: { title: "Destination unknown", note: "Coming soon" }, // the empty trip after the last one
    footer: "A photobook of travel, imagination and the other people we might become. Made one trip at a time."
  },

  /* About / the author. Copy adapted from the brief, so she should rewrite it in her own voice.
     Contact href: only "mailto:..." or "https://..." become links; empty shows as plain text. */
  about: {
    name: "Cait",
    role: ["Creative direction", "Film", "Photography"],
    portrait: {
      src: "images/about-cait.webp",
      alt: "Illustrated portrait of Cait under a quiet night sky",
      ratio: "3/4",
      ph: "figure",
      tone: ["#3A3833", "#24231F", "#0C0C0B"]
    },
    teaser: "A creative director working between film, photography and brand. I build visual worlds, and this is where I do it without a brief.",
    statement: "I am less interested in a single medium than in building a world, and finding what can carry it best.",
    body: [
      "My background is in film and visual production. Today my work spans creative direction, photography and brand communication: shaping a concept first, then building the images, words and spaces around it.",
      "I Want to Believe is an independent branch of that practice. It started from commercial work, but it is not limited to it. Here photography, moving image and illustration can share the same page."
    ],
    practice: ["Creative direction", "Concept development", "Photography", "Film & moving image", "Brand communication", "Visual presentation"],
    selected: [
      ["I Want to Believe / Trip 01 Bali", "Personal project, 2026"],
      ["[Brand name] / Key visuals", "Creative direction, photography"],
      ["[Project]", "[Role]"]
    ],
    contact: [
      { label: "Email", text: "syyyxy222@gmail.com", href: "mailto:syyyxy222@gmail.com" },
      { label: "Instagram", text: "@cait_.uu", href: "https://www.instagram.com/cait_.uu/" }
    ]
  },

  /* New release: one page for one item, at #/release (after molo.com: the pictures sell it).
     Everything in [brackets] is a placeholder. Empty src = a placeholder plate.
     get.href: only "mailto:..." or "https://..." become a link; empty shows "Coming soon" with no link. */
  release: {
    label: "New",                       // header and footer label
    name: "Keep Looking Up.",            // big title on the cover; header shows "New / <name>"
    kicker: "New release / T-Shirt (White)",
    kv: { src: "images/release/kv-01.webp", focus: "34% 50%", alt: "A young man in a black head wrap and a white printed T-shirt smiles down at the camera from tall rice grass, under a deep blue sky with banana leaves and a palm at the edges", ratio: "3/2", ph: "figure", tone: ["#9CC2E6", "#5C8F3A", "#1E2A14"] },
    statement: "[Two or three lines about the item, in your voice: where it came from, and what it feels like to hold it.]",
    feature: {
      img: { src: "", alt: "Keep Looking Up. T-Shirt (White), the whole piece", ratio: "4/5", ph: "haze", tone: ["#EEECE7", "#D6D2C8", "#8E897C"] },
      label: "[The idea behind it]",
      link: "See the story"              // scrolls down to the story row
    },
    worn: { src: "", alt: "[Item name], worn in the world", ratio: "3/2", caption: "[Where this was taken]", ph: "field", tone: ["#EADBB8", "#86934A", "#34401D"] },
    text: [
      "[A short paragraph about how the item was made, or the story behind it.]",
      "[Optional second paragraph: materials, who made it with you, what it is for.]"
    ],
    story: {
      label: "The story",                // heading above the swipe row
      items: [
        { src: "", alt: "[Concept photo one]", ratio: "4/5", caption: "01 [Where it begins]", ph: "haze", tone: ["#EEE6D6", "#C9B98E", "#6F6A5E"] },
        { src: "", alt: "[Concept photo two]", ratio: "4/5", caption: "02 [Someone appears]", ph: "figure", tone: ["#E4E1DA", "#B9B4A8", "#2A2925"] },
        { src: "", alt: "[Concept photo three]", ratio: "4/5", caption: "03 [Something changes]", ph: "field", tone: ["#EADBB8", "#86934A", "#34401D"] },
        { src: "", alt: "[Concept photo four]", ratio: "4/5", caption: "04 [Another version]", ph: "night", tone: ["#D6E4F0", "#3B5266", "#0B1015"] },
        { src: "", alt: "[Concept photo five]", ratio: "4/5", caption: "05 [Where it ends]", ph: "haze", tone: ["#F0CF9A", "#C38F52", "#5B3D1F"] }
      ]
    },
    get: {
      label: "How to get it",
      status: "Coming soon",
      note: "KEEP LOOKING UP. T-Shirt (White), ¥8,800 JPY. [Release date and where it will be available.]",
      text: "",                          // link text, e.g. "Shop now"
      href: ""                           // e.g. "https://your-shop.com/item"
    },
    credits: [
      ["Design", "[Name]"],
      ["Photography", "[Name]"],
      ["Made in", "[Place]"]
    ]
  },

  trips: [
    {
      id: "bali",
      number: "01",
      title: "Bali",
      year: "2026",
      kv: {
        src: "", alt: "Key visual, Bali", ratio: "9/16",
        ph: "field", tone: ["#E9D9B4", "#7C8A3E", "#2F3A1A"]
      },

      chapters: [
        /* ---------------- CHAPTER 01 ---------------- */
        {
          id: "rice-fields",
          number: "01",
          title: "Rice Fields",
          theme: "rice",
          // Hero "version": the same person, as this chapter's version of herself.
          // cutout.src: a transparent PNG/WebP (background removed, trimmed, ~2:3). Empty = placeholder silhouette.
          version: {
            line: "A version of me that stands still in the field and listens.",
            glow: "#E6C98A",
            cutout: { src: "", alt: "Cait in the rice fields" }
          },
          keywords: ["Nature", "Freedom", "Connection with oneself"],
          lede: "Cinematic photography. Film-like textures, slow light, and the feeling of being alone with the land.",
          strip: [
            { src: "", alt: "Terraces at first light", ratio: "4/5", caption: "First light over the terraces", ph: "field", tone: ["#EADBB8", "#86934A", "#34401D"], w: 78, y: 0 },
            { src: "", alt: "Figure in the field", ratio: "3/4", caption: "Standing still for a long time", ph: "figure", tone: ["#D8D2B9", "#A9A57A", "#2A2B1E"], w: 58, y: 56 },
            { src: "", alt: "Haze over the valley", ratio: "3/2", caption: "Haze, nine a.m.", ph: "haze", tone: ["#F1E6CC", "#C9B98E", "#7F7A55"], w: 86, y: 18 },
            { src: "", alt: "Product in the grass", ratio: "4/5", caption: "Product study, wet grass", ph: "figure", tone: ["#C7CDA6", "#8A9A55", "#1F2614"], w: 62, y: 72 },
            { src: "", alt: "Water in the paddies", ratio: "9/16", caption: "The sky, repeated in water", ph: "field", tone: ["#DCE3DA", "#9CAE86", "#4A5634"], w: 52, y: 8 },
            { src: "", alt: "Late afternoon", ratio: "4/5", caption: "Late afternoon, going home", ph: "haze", tone: ["#F0CF9A", "#C38F52", "#5B3D1F"], w: 74, y: 40 }
          ],
          page: {
            kv: { src: "", alt: "Rice Fields, key visual", ratio: "4/5", ph: "field", tone: ["#EADBB8", "#86934A", "#34401D"] },
            statement: "Before the camera, there was just the field: wind moving through it in waves, and the strange calm of being somewhere you do not need to explain yourself.",
            text: [
              "The Rice Fields chapter began as key visuals for two products from an independent beauty brand. Shooting in the terraces, the work kept drifting away from the products and toward the place: the light, the quiet, and how easy it was to feel like a different version of yourself there.",
              "These images keep that drift. They are about nature as a kind of freedom, and about the connection you find with yourself once nobody is watching."
            ],
            supporting: [
              { src: "", alt: "Figure in the field", ratio: "3/4", caption: "Plate 02: Standing still for a long time", ph: "figure", tone: ["#D8D2B9", "#A9A57A", "#2A2B1E"] },
              { src: "", alt: "Haze over the valley", ratio: "3/2", caption: "Plate 03: Haze, nine a.m.", ph: "haze", tone: ["#F1E6CC", "#C9B98E", "#7F7A55"] },
              { src: "", alt: "Water in the paddies", ratio: "4/5", caption: "Plate 05: The sky, repeated in water", ph: "field", tone: ["#DCE3DA", "#9CAE86", "#4A5634"] }
            ],
            product: {
              label: "In this chapter",
              brand: "[Brand name]",
              items: [
                { name: "[Product one]", note: "Short line about the product and how it appears in the images." },
                { name: "[Product two]", note: "Short line about the product and how it appears in the images." }
              ]
            },
            credits: [
              ["Creative direction", "[Name]"],
              ["Photography", "[Name]"],
              ["Concept", "[Name]"],
              ["Client", "[Brand name]"],
              ["Location", "Bali, Indonesia"]
            ]
          }
        },

        /* ---------------- CHAPTER 02 ---------------- */
        {
          id: "street",
          number: "02",
          title: "Street",
          theme: "street",
          version: {
            line: "A version of me that moves fast and wears what it wants.",
            glow: "#7FA3C2",
            cutout: { src: "", alt: "Cait on the street" }
          },
          keywords: ["Individuality", "Self-expression", "Spontaneity"],
          lede: "Street photography. Cooler, quicker, unplanned: people as they choose to appear.",
          strip: [
            { src: "", alt: "Crossing", ratio: "3/4", caption: "Crossing, no signal", ph: "street", tone: ["#9FB0BB", "#4A5862", "#15191C"], w: 66, y: 30 },
            { src: "", alt: "Scooter at night", ratio: "4/5", caption: "Night shift", ph: "night", tone: ["#D6E4F0", "#3B5266", "#0B1015"], w: 80, y: 0 },
            { src: "", alt: "Portrait against a wall", ratio: "9/16", caption: "Wall, portrait, two seconds", ph: "figure", tone: ["#B8C2C8", "#6C7A84", "#101417"], w: 54, y: 64 },
            { src: "", alt: "Shopfront", ratio: "3/2", caption: "Shopfront, closing", ph: "street", tone: ["#C9D1D6", "#596770", "#1A1F22"], w: 88, y: 12 }
          ],
          page: {
            kv: { src: "", alt: "Street, key visual", ratio: "4/5", ph: "night", tone: ["#D6E4F0", "#3B5266", "#0B1015"] },
            statement: "Placeholder: on the street, nobody is still. Everyone is already becoming someone.",
            text: ["Placeholder text for the Street chapter. The layout and transitions are the same as Rice Fields; this chapter is not in the first prototype scope."],
            supporting: [
              { src: "", alt: "Crossing", ratio: "3/4", caption: "Plate 01: Crossing, no signal", ph: "street", tone: ["#9FB0BB", "#4A5862", "#15191C"] },
              { src: "", alt: "Portrait against a wall", ratio: "4/5", caption: "Plate 03: Wall, portrait", ph: "figure", tone: ["#B8C2C8", "#6C7A84", "#101417"] }
            ],
            credits: [["Creative direction & photography", "[Name]"], ["Location", "Bali, Indonesia"]]
          }
        },

        /* ---------------- CHAPTER 03 ---------------- */
        {
          id: "imagination",
          number: "03",
          title: "Imagination",
          theme: "imagination",
          version: {
            line: "A version of me with wings. Or horns. Why not both.",
            glow: "#F0A6C8",
            doodle: "angel",
            cutout: { src: "", alt: "Cait as an imaginary creature" }
          },
          keywords: ["Angels", "Devils", "Other versions of ourselves"],
          lede: "Sketches, illustration and graffiti over the photographs. Imaginary creatures. Everything is possible.",
          strip: [
            { src: "", alt: "Angel over the field", ratio: "4/5", caption: "She had wings that morning", ph: "sketch", tone: ["#EFE9DD", "#D9CFBD", "#1A1714"], doodle: "angel", w: 76, y: 10 },
            { src: "", alt: "Devil in the street", ratio: "3/4", caption: "A small devil, waiting", ph: "night", tone: ["#F0C7C0", "#6B2A2A", "#120A0A"], doodle: "devil", w: 60, y: 60 },
            { src: "", alt: "Stars", ratio: "1/1", caption: "Somewhere else, at the same time", ph: "haze", tone: ["#2B2440", "#16122A", "#07060D"], doodle: "stars", w: 72, y: 24 },
            { src: "", alt: "Alternative self", ratio: "9/16", caption: "Another version of me", ph: "figure", tone: ["#EFE9DD", "#C9BEA8", "#1A1714"], doodle: "angel", w: 52, y: 70 }
          ],
          page: {
            kv: { src: "", alt: "Imagination, key visual", ratio: "4/5", ph: "sketch", tone: ["#EFE9DD", "#D9CFBD", "#1A1714"], doodle: "angel" },
            statement: "Placeholder: things that do not exist in reality, but can exist here.",
            text: ["Placeholder text for the Imagination chapter: experimental artwork, sketches, illustration and graffiti-inspired marks drawn into the photographs."],
            supporting: [
              { src: "", alt: "Devil in the street", ratio: "3/4", caption: "Plate 02: A small devil, waiting", ph: "night", tone: ["#F0C7C0", "#6B2A2A", "#120A0A"], doodle: "devil" },
              { src: "", alt: "Stars", ratio: "1/1", caption: "Plate 03: Somewhere else", ph: "haze", tone: ["#2B2440", "#16122A", "#07060D"], doodle: "stars" }
            ],
            credits: [["Creative direction & artwork", "[Name]"]]
          }
        }
      ]
    }
    /* Future trips go here: { id: "tokyo", number: "02", ... } */
  ]
};
