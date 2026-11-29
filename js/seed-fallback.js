/**
 * Fallback seed data for file:// browsing where fetch('./data/games.json')
 * is blocked by browser CORS policies. On HTTP/HTTPS (including GitHub Pages),
 * data/games.json is fetched directly.
 */
window.DEFAULT_HUB_DATA = {
  games: [
    {
      id: "elden-ring-shadow",
      title: "Elden Ring: Shadow of the Erdtree",
      tagline: "A towering dark-fantasy expansion that rivals standalone RPGs in scale and ambition.",
      developer: "FromSoftware",
      publisher: "Bandai Namco Entertainment",
      releaseDate: "2024-06-21",
      platforms: ["PC", "PS5", "Xbox Series X|S", "PS4", "Xbox One"],
      genres: ["Action RPG", "Open World", "Soulslike"],
      ageRating: "M (17+)",
      playtime: "35–50 Hours",
      editorScore: 9.5,
      editorVerdict: "Amazing",
      coverImage: "assets/cover-erdtree.svg",
      bannerImage: "assets/banner-erdtree.svg",
      screenshots: ["assets/banner-erdtree.svg", "assets/cover-erdtree.svg"],
      summary:
        "Venture into the Realm of Shadow, a sprawling new land veiled from the Lands Between. Follow Miquella's footsteps across vertical legacy dungeons, haunted ruins, and unforgettable boss encounters that push FromSoftware's combat design to its sharpest edge.",
      pros: [
        "Dense, vertically layered map packed with secrets",
        "Some of FromSoftware's most inventive boss fights",
        "New weapon classes meaningfully refresh builds"
      ],
      cons: [
        "Late-game difficulty spikes can feel punishing",
        "Occasional frame pacing dips in particle-heavy fights"
      ],
      criticReviews: [
        {
          id: "crit-er-1",
          outlet: "RatingHub Editorial",
          author: "Elena Rostova",
          score: 9.5,
          platform: "PC",
          headline: "A landmark expansion that stands shoulder to shoulder with full RPGs",
          body: "Shadow of the Erdtree packs an astonishingly vertical world, unforgettable legacy dungeons, and some of FromSoftware's boldest boss choreography into a cohesive dark-fantasy journey.",
          pros: ["Vertical map design", "Inventive boss encounters", "New weapon classes"],
          cons: ["Punishing late-game damage scaling"],
          createdAt: "2024-06-18T14:00:00.000Z"
        },
        {
          id: "crit-er-2",
          outlet: "Critics' Desk",
          author: "Marcus Sterling",
          score: 9.0,
          platform: "PS5",
          headline: "Relentless challenge matched by breathtaking art direction",
          body: "Scadutree exploration rewards curiosity at every turn. While occasional frame pacing dips appear in heavy particle phases, the sheer creative scope makes it essential.",
          pros: ["Art direction", "Exploration payoff"],
          cons: ["Minor frame dips"],
          createdAt: "2024-06-20T10:30:00.000Z"
        }
      ],
      reviews: [
        {
          id: "rev-er-1",
          author: "Alex Mercer",
          score: 9.5,
          platform: "PC",
          headline: "A masterclass in world design disguised as DLC",
          body: "Every time I thought I had reached the edge of the map, another hidden path dropped me into an entirely new biome. Messmer's keep alone is worth the price of admission.",
          pros: ["Level design", "Boss variety", "Atmosphere"],
          cons: ["Steep early-game scaling"],
          createdAt: "2026-10-14T18:30:00.000Z"
        },
        {
          id: "rev-er-2",
          author: "Samira Chen",
          score: 9.0,
          platform: "PS5",
          headline: "Unforgiving, gorgeous, and endlessly rewarding",
          body: "Scadutree Blessings encourage thorough exploration before tackling major bosses. Once the rhythm clicked, it delivered my favorite 40 hours of the year.",
          pros: ["Exploration rewards", "Art direction"],
          cons: ["Camera struggles on giant bosses"],
          createdAt: "2026-11-02T12:15:00.000Z"
        }
      ]
    },
    {
      id: "baldurs-gate-3",
      title: "Baldur's Gate 3",
      tagline: "A generational CRPG where nearly every choice reshapes the story and combat.",
      developer: "Larian Studios",
      publisher: "Larian Studios",
      releaseDate: "2023-08-03",
      platforms: ["PC", "PS5", "Xbox Series X|S", "macOS"],
      genres: ["CRPG", "Turn-Based Strategy", "Fantasy"],
      ageRating: "M (17+)",
      playtime: "75–120 Hours",
      editorScore: 10.0,
      editorVerdict: "Masterpiece",
      coverImage: "assets/cover-bg3.svg",
      bannerImage: "assets/banner-bg3.svg",
      screenshots: ["assets/banner-bg3.svg", "assets/cover-bg3.svg"],
      summary:
        "Gather your party and return to the Forgotten Realms in a tale of fellowship and betrayal, sacrifice and survival, and the lure of absolute power. Built on Dungeons & Dragons 5th Edition rules, it reacts to your creativity at every turn.",
      pros: [
        "Unmatched narrative reactivity and player freedom",
        "Memorable, brilliantly acted companions",
        "Tactical turn-based combat brimming with environmental combos"
      ],
      cons: [
        "Act 3 inventory management gets unwieldy",
        "Steep learning curve for newcomers to D&D rules"
      ],
      criticReviews: [
        {
          id: "crit-bg3-1",
          outlet: "RatingHub Editorial",
          author: "Elena Rostova",
          score: 10.0,
          platform: "PC",
          headline: "A generational triumph of reactive storytelling and tactical freedom",
          body: "Larian's Forgotten Realms epic respects player creativity like almost nothing before it. Every companion arc, dice roll, and spell interaction feels handcrafted.",
          pros: ["Reactive narrative", "Companion writing", "Tactical combat"],
          cons: ["Busy Act 3 inventory UI"],
          createdAt: "2023-08-14T16:00:00.000Z"
        },
        {
          id: "crit-bg3-2",
          outlet: "Critics' Desk",
          author: "Marcus Sterling",
          score: 9.5,
          platform: "PS5",
          headline: "Deep D&D role-playing brought cleanly to console and PC alike",
          body: "Even with complex menus late in the campaign, the breadth of choice, voice acting, and co-op flexibility sets a benchmark for modern CRPGs.",
          pros: ["Voice performances", "Replayability"],
          cons: ["Learning curve for D&D newcomers"],
          createdAt: "2023-09-05T11:20:00.000Z"
        }
      ],
      reviews: [
        {
          id: "rev-bg3-1",
          author: "Jordan Vance",
          score: 10.0,
          platform: "PC",
          headline: "Sets a new gold standard for role-playing games",
          body: "Three playthroughs in and I am still discovering entire questlines and dialogue branches I never knew existed. Nothing else comes close to this level of reactivity.",
          pros: ["Writing", "Voice acting", "Co-op freedom"],
          cons: ["Slow inventory sorting late game"],
          createdAt: "2026-09-20T09:00:00.000Z"
        }
      ]
    },
    {
      id: "hades-2",
      title: "Hades II",
      tagline: "Bewitching roguelike action with razor-sharp combat and deep mythic charm.",
      developer: "Supergiant Games",
      publisher: "Supergiant Games",
      releaseDate: "2025-09-25",
      platforms: ["PC", "Switch 2", "Steam Deck"],
      genres: ["Roguelike", "Action", "Indie"],
      ageRating: "T (13+)",
      playtime: "30–80 Hours",
      editorScore: 9.2,
      editorVerdict: "Amazing",
      coverImage: "assets/cover-hades2.svg",
      bannerImage: "assets/banner-hades2.svg",
      screenshots: ["assets/banner-hades2.svg", "assets/cover-hades2.svg"],
      summary:
        "Play as Melinoe, immortal Princess of the Underworld, wielding dark sorcery and Nocturnal Arms to confront the Titan of Time. Dual surface and underworld routes double the variety of every run.",
      pros: [
        "Fluid magick-infused combat and Omega moves",
        "Two distinct multi-biome routes with unique bosses",
        "Gorgeous hand-painted art and Darren Korb's soundtrack"
      ],
      cons: [
        "Resource gathering can feel grindy early on",
        "Some Arcana card synergies overshadow others"
      ],
      criticReviews: [
        {
          id: "crit-h2-1",
          outlet: "RatingHub Editorial",
          author: "Elena Rostova",
          score: 9.2,
          platform: "PC",
          headline: "Magick-driven combat elevates Supergiant's roguelike formula",
          body: "Melinoe's Omega moves and dual-route progression give Hades II remarkable depth, backed by lush hand-painted visuals and an electric soundtrack.",
          pros: ["Omega combat flow", "Dual underworld/surface routes", "Soundtrack"],
          cons: ["Early resource grind"],
          createdAt: "2025-09-24T13:00:00.000Z"
        },
        {
          id: "crit-h2-2",
          outlet: "Critics' Desk",
          author: "Marcus Sterling",
          score: 9.0,
          platform: "Steam Deck",
          headline: "Crisp handheld performance and endlessly tempting buildcraft",
          body: "Runs effortlessly on portable hardware while layering fresh strategic choices over one of the tightest action loops in the genre.",
          pros: ["Build variety", "60fps handheld polish"],
          cons: ["Uneven Arcana balance"],
          createdAt: "2025-09-28T09:45:00.000Z"
        }
      ],
      reviews: [
        {
          id: "rev-h2-1",
          author: "Maya Patel",
          score: 9.0,
          platform: "Steam Deck",
          headline: "Runs like a dream and hooks you for 'just one more run'",
          body: "Charging Casts and Omega attacks changes the pacing completely from the first game in the best way. The surface route is an incredible surprise.",
          pros: ["Combat depth", "Music", "Dual routes"],
          cons: ["Early incantation grind"],
          createdAt: "2026-11-10T20:45:00.000Z"
        }
      ]
    },
    {
      id: "astro-bot",
      title: "Astro Bot",
      tagline: "Pure platforming joy overflowing with tactile DualSense magic.",
      developer: "Team Asobi",
      publisher: "Sony Interactive Entertainment",
      releaseDate: "2024-09-06",
      platforms: ["PS5"],
      genres: ["3D Platformer", "Adventure", "Family"],
      ageRating: "E10+",
      playtime: "12–18 Hours",
      editorScore: 9.0,
      editorVerdict: "Amazing",
      coverImage: "assets/cover-astro.svg",
      bannerImage: "assets/banner-astro.svg",
      screenshots: ["assets/banner-astro.svg", "assets/cover-astro.svg"],
      summary:
        "Jet across more than 50 vibrant planets to reunite Astro's scattered crew. Every stage introduces a fresh power-up, clever physics toy, and nostalgic PlayStation cameo without ever outstaying its welcome.",
      pros: [
        "Unrivaled haptic feedback and controller creativity",
        "Zero filler — every level has a distinct hook",
        "Delightful visual gags and secret challenge stages"
      ],
      cons: [
        "Relatively brief main campaign",
        "Challenge levels can spike abruptly"
      ],
      criticReviews: [
        {
          id: "crit-ab-1",
          outlet: "RatingHub Editorial",
          author: "Elena Rostova",
          score: 9.0,
          platform: "PS5",
          headline: "Concentrated platforming joy bursting with tactile invention",
          body: "Team Asobi turns every single planet into a playful showcase of DualSense haptics, crisp jumping, and heartfelt PlayStation history.",
          pros: ["DualSense creativity", "Zero filler levels", "Charming secrets"],
          cons: ["Short main runtime"],
          createdAt: "2024-09-05T12:00:00.000Z"
        },
        {
          id: "crit-ab-2",
          outlet: "Critics' Desk",
          author: "Marcus Sterling",
          score: 9.5,
          platform: "PS5",
          headline: "A joyful 3D platformer that surprises right up to the finale",
          body: "Every power-up feels fresh and responsive, and the optional challenge stages deliver a legitimately thrilling skill test.",
          pros: ["Tight controls", "Inventive gadgets"],
          cons: ["Abrupt challenge spikes"],
          createdAt: "2024-09-07T15:10:00.000Z"
        }
      ],
      reviews: []
    }
  ],
  submissions: [],
  wishlists: {}
};
