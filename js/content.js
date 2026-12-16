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
    label: "New",                        // footer column heading
    title: "New releases",               // header label and page title
    /* Each item is a set: an a-kv (cover) and a b-detail (a seamless strip of details you swipe sideways).
       A set can leave out its cover (kv) and have only the strip. theme: a palette from AGENTS.md §2.3.
       trips: true puts the BALI block right under that set's cover (first item only).
       Strip panel: kicker, title, lines (short lines), link { text, href } (href "#/..." or "https://..."). */
    sets: [
      {
        id: "keep-looking-up",
        theme: "release",
        kicker: "Inari / Rice Fields",
        name: "Keep Looking Up.",
        kv: { src: "images/release/kv-01.webp", focus: "34% 50%", alt: "A young man in a black head wrap and a white printed T-shirt smiles down at the camera from tall rice grass, under a deep blue sky with banana leaves and a palm at the edges", ratio: "3/2", ph: "figure", tone: ["#9CC2E6", "#5C8F3A", "#1E2A14"] },
        trips: true,
        statement: "Look up at the sky, and there is a world you don't know yet.",
        detail: {
          kicker: "Inari / Details",
          title: "Keep Looking Up.",
          lines: ["T-Shirt (White)", "\u00a58,800 JPY"],
          items: [
            { src: "images/release/inari-01.webp", alt: "Waist-down view of him standing in tall rice grass in the printed white T-shirt, a sarong and sandals, a banana leaf in the foreground", ratio: "3/2", ph: "field", tone: ["#BFD7A0", "#6E9A4A", "#1E2A14"] },
            { src: "images/release/inari-02.webp", alt: "Seen from low in the grass, he walks through the rice field laughing, blue sky and palms behind him", ratio: "3/2", ph: "figure", tone: ["#9CC2E6", "#5C8F3A", "#1E2A14"] },
            { src: "images/release/inari-03.webp", alt: "Mid-step, he swings past the camera with a smile, the T-shirt's printed sleeve catching the light", ratio: "3/2", ph: "figure", tone: ["#9CC2E6", "#5C8F3A", "#1E2A14"] },
            { src: "images/release/inari-04.webp", alt: "Still walking, he looks up at the sky and laughs, the rice grass at his knees", ratio: "3/2", ph: "figure", tone: ["#9CC2E6", "#5C8F3A", "#1E2A14"] }
          ]
        },
        get: { status: "Coming soon", note: "KEEP LOOKING UP. T-Shirt (White), \u00a58,800 JPY. [Release date and where it will be available.]", text: "", href: "" }
      },
      {
        id: "i-want-to-believe",
        theme: "street",                 // the night palette, as in the Street chapter
        kicker: "Street / Night",
        name: "IWANTTO\u200bBELIEVE White Tee",
        kv: { src: "images/release/night-kv.webp", alt: "At night, a boy in a white long tee stands with his back to us, arms spread wide across a blue tiled mural of a city", ratio: "3/2", focus: "50% 40%" },
        detail: {
          kicker: "Street / Details",
          title: "IWANTTO\u200bBELIEVE White Tee",
          lines: ["White Tee", "\u00a59,500 JPY (tax incl.)"],
          items: [
            { src: "images/release/night-01.webp", alt: "In a steel kitchen, he kicks one foot up at the camera, arms out, a film poster on the wall behind", ratio: "2/3" },
            { src: "images/release/night-02.webp", alt: "From behind at night: the back of a white tee printed with a green swirling eye and the words Invasion and I Want To Believe", ratio: "3/2" },
            { src: "images/release/night-03.webp", alt: "In the kitchen, he pulls a pair of white sunglasses down over his eyes", ratio: "2/3" },
            { src: "images/release/night-04.webp", alt: "Leaning on a tree trunk at night, his back to us, the varsity print on the long tee: Unidentified Flying Object Research", ratio: "2/3" },
            { src: "images/release/night-05.webp", alt: "Sunglasses pushed up on his head, he glances sideways in a tiled kitchen", ratio: "3/2" },
            { src: "images/release/night-06.webp", alt: "Lit by flash in the dark garden, he looks off to the side, a lightning bolt printed on his chest", ratio: "2/3" }
          ]
        },
        get: { status: "Coming soon", note: "IWANTTOBELIEVE White Tee, \u00a59,500 JPY (tax incl.). [Release date and where it will be available.]", text: "", href: "" }
      },
      {
        id: "imagination",
        theme: "imagination",
        detail: {
          kicker: "Chapter 03",
          title: "Imagination",
          lines: [
            "I can become whatever I wanna be.",
            "Experimental visual artwork",
            "Sketches, illustrations and graffiti-inspired elements",
            "Imaginary creatures, angels, devils and alternative versions of ourselves",
            "Everything is possible"
          ],
          link: { text: "Open the chapter", href: "#/bali/imagination" },
          items: [
            { src: "images/bali/imagination-01.webp", alt: "Neon drawings over a night portrait: a boy in a white tee under a blue light, a yellow-and-pink figure, a red plant, an eye inside a star and the word Believe scrawled across him", ratio: "3633/5015" },
            { src: "images/bali/imagination-02.webp", alt: "From behind at night, the Invasion print on his back; orange and red brushstrokes behind him, white wings drawn around him, small horns, a gold cross over his eyes, and the words I wanna to believe", ratio: "2/3" }
          ]
        }
      }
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
          with: "Inari",                 // small label on the chapter cover: "... / with Inari"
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
            kv: { src: "images/release/inari-02.webp", focus: "42% 50%", alt: "Seen from low in the grass, a young man in a white printed T-shirt and sarong walks through the rice field laughing, blue sky and palms behind him", ratio: "3/2", ph: "field", tone: ["#9CC2E6", "#86934A", "#34401D"] },
            statement: "Before the camera, there was just the field: wind moving through it in waves, and the strange calm of being somewhere you do not need to explain yourself.",
            text: [
              "The Rice Fields chapter began as pictures for Inari's Keep Looking Up. T-shirt. Shooting in the terraces, the work kept drifting away from the shirt and toward the place: the light, the quiet, and how easy it was to feel like a different version of yourself there.",
              "These images keep that drift. They are about nature as a kind of freedom, and about the connection you find with yourself once nobody is watching."
            ],
            supporting: [
              { src: "images/release/inari-05.webp", alt: "From behind, he walks away into the field, the large circular print on the back of the T-shirt under a banana leaf", ratio: "2/3", caption: "Plate 02: Walking away, the back of the shirt", ph: "figure", tone: ["#9CC2E6", "#A9A57A", "#2A2B1E"] },
              { src: "images/bali/rice-grass.webp", alt: "Low in the rice grass: his legs, a patterned sarong and bare feet among the long green blades, blue sky above", ratio: "3/2", caption: "Plate 03: Knee-deep in the grass", ph: "field", tone: ["#9CC2E6", "#86934A", "#34401D"] },
              { src: "images/release/inari-04.webp", focus: "62% 50%", alt: "Still walking, he looks up at the sky and laughs, the rice grass at his knees", ratio: "4/5", caption: "Plate 04: Looking up", ph: "field", tone: ["#9CC2E6", "#9CAE86", "#4A5634"] }
            ],
            product: {
              label: "In this chapter",
              brand: "Inari",
              items: [
                { name: "KEEP LOOKING UP. T-Shirt (White)", note: "\u00a58,800 JPY. Worn in every picture in this chapter." }
              ]
            },
            credits: [
              ["Creative direction", "[Name]"],
              ["Photography", "Cait"],
              ["Concept", "[Name]"],
              ["Client", "Inari"],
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
            kv: { src: "images/bali/street-01.webp", alt: "Under strip lights in a concrete room at night, a boy in a white tee with a lightning bolt print looks up and away", ratio: "2/3", focus: "50% 60%" },
            statement: "Placeholder: on the street, nobody is still. Everyone is already becoming someone.",
            text: ["Placeholder text for the Street chapter. [Cait's words about the night shoot.]"],
            supporting: [
              { src: "images/bali/street-02.webp", alt: "Head bowed under a tree at night, a candle on the ground beside him", ratio: "2/3", caption: "Plate 02: Head down" },
              { src: "images/release/night-02.webp", alt: "From behind at night: the back of a white tee printed with a green swirling eye and the words Invasion and I Want To Believe", ratio: "3/2", caption: "Plate 03: Invasion" },
              { src: "images/release/night-03.webp", alt: "In the kitchen, he pulls a pair of white sunglasses down over his eyes", ratio: "2/3", caption: "Plate 04: Sunglasses on" }
            ],
            product: { label: "In this chapter", brand: "[Brand]", items: [{ name: "IWANTTO\u200bBELIEVE White Tee", note: "\u00a59,500 JPY (tax incl.). Worn in every picture in this chapter." }] },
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
            kv: { src: "images/bali/imagination-01.webp", alt: "Neon drawings over a night portrait: a boy in a white tee under a blue light, a yellow-and-pink figure, a red plant, an eye inside a star and the word Believe scrawled across him", ratio: "3633/5015", focus: "50% 40%" },
            statement: "I can become whatever I wanna be.",
            text: ["Placeholder text for the Imagination chapter: experimental artwork, sketches, illustration and graffiti-inspired marks drawn into the photographs."],
            supporting: [
              { src: "images/bali/imagination-02.webp", alt: "From behind at night, the Invasion print on his back; orange and red brushstrokes behind him, white wings drawn around him, small horns, a gold cross over his eyes, and the words I wanna to believe", ratio: "2/3", caption: "Plate 02: Wings, horns, both" }
            ],
            credits: [["Creative direction & artwork", "[Name]"]]
          }
        }
      ]
    }
    /* Future trips go here: { id: "tokyo", number: "02", ... } */
  ]
};
