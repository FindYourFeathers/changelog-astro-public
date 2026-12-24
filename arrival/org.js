/* The arrival config of Heather's AstroLog, read by arrival.js (kit v1.7.1). Served by this AstroLog
   itself (https://findyourfeathers.github.io/changelog-astro-public/arrival/): the address kept for
   Heather's site has no /arrival/ folder to share.

   A gift: Christopher W, a friend, set this home up and keeps it. Nothing here speaks for Heather yet,
   and Heather decides what stays. Every link here is one the home's own public pages already show (the
   organisation's profile, findyourfeathers.github.io, and Heather's own site, findyourfeathers.org),
   and nothing is said in Heather's name. Heather by name, never a pronoun.
   Turned off on purpose: "what's new" (it would keep the time of each visit in the browser), giving, the
   pledge and any wallet (no address is ever supplied by a helper), a donate page, a contact window
   (how a guest reaches Heather is Heather's own site's to say), Gravatar, any analytics and the
   pointer trail. English only: no language list, so the kit never asks for a language pack.
   The first-visit welcome is on (Christopher, Dec 14, 2026: every home he keeps gets the welcome on a first
   visit, no different from anyone else). Its words say only what this record is, and nothing in Heather's name.
   Strings shown in the guide and the windows may hold simple HTML. */
(function () {
  var ROOT = "https://findyourfeathers.github.io";
  // This AstroLog's own pages, root-relative: the kit is served from the same origin, so these work
  // the same in local preview and on GitHub Pages.
  var LOG = "/changelog-astro-public";
  var GH = "https://github.com/FindYourFeathers";
  var OWN = "https://www.findyourfeathers.org";
  var READING = ROOT + "/reading-room-public/";
  var PROCEDURES = GH + "/ops-standard-operating-procedures-public";
  var GIFT = GH + "/.github/blob/main/OPENING-YOUR-GIFT.md";
  // Eight quiet shades around the plum, from violet to rose, each at least 3:1 on both schemes: the guide's progress mark, one per step.
  var LEAVES = ["#9479a2", "#787faf", "#9c779a", "#8a7ba8", "#a4758f", "#9687b5", "#858abb", "#a184ad"];

  // Anyone without a picture gets this record's small sprout, plum on its tint. No initials are
  // guessed from a name, and no picture is fetched from another site.
  function sproutAvatar() {
    return (
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">' +
      '<rect width="24" height="24" fill="#f4edf7"/>' +
      '<g fill="none" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" transform="translate(2.4 2.4) scale(.8)">' +
      '<path d="M7 20h10" stroke="#4b3657"/><path d="M10 20c5.5-2.5.8-6.4 3-10" stroke="#4b3657"/>' +
      '<path d="M9.5 9.4c1.1.8 1.8 2.2 2.3 3.7-2 .4-3.5.4-4.8-.3-1.2-.6-2.3-1.9-3-4.2 2.8-.5 4.4 0 5.5.8z" stroke="#6d517d"/>' +
      '<path d="M14.1 6a7 7 0 0 0-1.1 4c1.9-.1 3.3-.6 4.3-1.4 1-1 1.6-2.3 1.7-4.6-2.7.1-4 1-4.9 2z" stroke="#6d517d"/>' +
      "</g></svg>"
    );
  }

  window.ARRIVAL = {
    org: {
      short: "FindYourFeathers",
      name: "AstroLog",
      motto: "Everything done to Heather's home, in plain words.",
      about:
        "FindYourFeathers is a place being kept for Heather on GitHub. Christopher W, a friend, set it up as a gift and keeps it: an address kept for a website, and a few quiet rooms around it. This record says what is done to it, and when. Nothing here speaks for Heather yet, and Heather decides what stays.",
      mark: { src: LOG + "/assets/favicon.svg" },
      home: {
        label: "findyourfeathers.github.io",
        href: ROOT + "/",
        text: "The address kept for a website. It shows one quiet page that says a place is being kept, and nothing more until Heather says so.",
      },
      welcomeNote: null,
      welcomePlaceholder: "Kept for Heather: a few words of welcome, in Heather's own words, if Heather would like them.",
    },

    // Choices are kept under this one key in this browser only. The site itself keeps nothing, so
    // there is no older key to read.
    storage: { key: "findyourfeathers-astrolog" },

    // Two schemes, both in the home's plum. Morning is the first for everyone.
    modes: [
      { id: "morning", name: "Morning", note: "Plum on paper. The first scheme for everyone.", swatch: ["#fbfafc", "#6d517d"], calm: true },
      { id: "evening", name: "Evening", note: "Pale plum on a dark ground.", swatch: ["#120d14", "#cfb0e0"], dark: true },
    ],
    defaultMode: "morning",

    // The first-visit welcome, "Choose how you arrive" (on since Dec 14, 2026): once for each visitor, once more
    // after a change to how it is remembered, and again from Welcome at the foot of every page.

    // Reading mode: one tap for Morning, nothing moving, more contrast and a comfortable line length.
    reading: { light: "morning" },

    // No "what's new" count: it would keep the time of each visit in the browser.
    news: false,

    // Nothing drifts behind these pages. Steady only lets menus and windows open with a short movement.
    motions: [
      { id: "still", name: "Still", icon: "pause", note: "Nothing moves unless you touch it." },
      { id: "steady", name: "Steady", icon: "wind", note: "Menus and windows open with a short movement." },
    ],
    defaultMotion: "steady",
    stillMotion: "still",

    // No trail behind the pointer.
    cursor: false,

    wedges: LEAVES,

    // No Gravatar for anyone (no domain listed), and no personal email is ever hashed into a page.
    avatar: { shape: "circle", roleDomains: [], svg: sproutAvatar },

    // No donate page and no pledge: giving is Heather's decision, and no helper supplies an address.
    essentials: { donate: false },
    give: { enabled: false },

    nav: {
      label: "FindYourFeathers",
      fold: 1100,
      items: [
        { id: "portal", label: "The site", icon: "plant", href: ROOT + "/", priority: 1, note: "findyourfeathers.github.io: a place being kept" },
        { id: "porch", label: "Porch", icon: "door-open", href: LOG + "/", exact: true, priority: 1, note: "This record's front door" },
        { id: "changelog", label: "Changelog", icon: "clock-counter-clockwise", href: LOG + "/changelog", priority: 3, note: "What changed, newest first" },
        { id: "library", label: "Library", icon: "books", href: LOG + "/library", priority: 2, note: "How it works" },
        { id: "ledger", label: "Ledger", icon: "scroll", href: LOG + "/ledger", priority: 2, note: "Every public change, in plain words" },
        { id: "map", label: "Map", icon: "map-trifold", href: LOG + "/map", priority: 2, note: "Every place, with a picture of each" },
        {
          id: "home",
          label: "Heather's home",
          icon: "github-logo",
          priority: 3,
          items: [
            { id: "github", label: "FindYourFeathers on GitHub", icon: "github-logo", href: GH, note: "The organisation's page, and every room" },
            { id: "reading", label: "Reading room", icon: "stack", href: READING, note: "For visitors: only what an owner lists" },
            { id: "procedures", label: "Procedures", icon: "list-checks", href: PROCEDURES, note: "The procedures listed for visitors" },
            { id: "own", label: "findyourfeathers.org", icon: "plant", href: OWN, note: "Heather's own site" },
          ],
        },
        {
          id: "about",
          label: "About",
          icon: "info",
          priority: 1,
          items: [
            { id: "roadmap", label: "Roadmap", icon: "path", href: LOG + "/roadmap", note: "What is kept for Heather. Heather's call" },
            { id: "sustainability", label: "Sustainability", icon: "plant", href: LOG + "/sustainability", note: "What keeps these pages running" },
            { id: "gift", label: "Opening your gift", icon: "gift", href: GIFT, note: "What has been given, in plain words" },
          ],
        },
      ],
    },
    footer: {
      label: "FindYourFeathers, all the ways around",
      groups: [
        { label: "Explore", icon: "compass", items: ["portal", "porch", "changelog", "library", "ledger", "map"] },
        { label: "Heather's home", icon: "github-logo", items: ["github", "reading", "procedures", "own"] },
        { label: "About this record", icon: "wrench", items: ["roadmap", "sustainability", "gift", { id: "guide", label: "Welcome guide", icon: "signpost", href: "#welcome", open: "guide" }] },
      ],
      note: "Christopher W, a friend, set this home up as a gift and keeps it. Nothing here speaks for Heather yet, and Heather decides what stays. Code MIT, words CC BY-SA 4.0. The Find Your Feathers name is Heather's.",
    },

    dock: { scroll: true },

    record: {
      intro: "This AstroLog has two halves.",
      share:
        "Sharing one change? Every entry and every write-up has its own preview card. Paste its link into a message and it arrives with its title and summary. The <strong>Copy a link</strong> button under each one does the copying.",
      changelog: {
        name: "The changelog",
        text: "Every change to the address kept for Heather's site and to Heather's home on GitHub, newest first. Each entry opens with a one-line summary, with the full story folded underneath.",
        href: LOG + "/changelog",
        label: "Read the changelog",
      },
      library: {
        name: "The library",
        text: "Longer write-ups on how these pages are built and why. The changelog says what changed; the library explains how it works.",
        href: LOG + "/library",
        label: "Open the library",
      },
      ledger: {
        name: "The ledger",
        text: "Every public change to the code of Heather's home on GitHub, in plain words: grouped by day and by kind, and linked to the change itself. For anyone who would rather not open GitHub. It refreshes every day.",
        href: LOG + "/ledger",
        label: "Open the ledger",
      },
    },

    sites: {
      portal: {
        name: "findyourfeathers.github.io",
        what: "The address kept for a website: one quiet holding page until Heather says otherwise.",
      },
      astrolog: {
        name: "Heather's AstroLog",
        what: "This AstroLog is the plain-words record of what is done to the home on GitHub kept for Heather: what changed, when, and why.",
      },
    },

    guide: {
      // Six steps and the way back to the site. No community step: these pages name no community of their own.
      order: ["welcome", "record", "search", "light", "motion", "people", "home"],
      light: {
        text: "These pages wear two schemes, both in the home's plum: Morning, plum on paper, and Evening, pale plum on a dark ground.",
      },
      motion: {
        text: "Choose how much moves, how large the text is, and whether you would like more contrast for reading.",
      },
      people: {
        text: "Every entry says who did the work. So far that is Christopher W, a friend, with Alfred (Claude Code), an AI helper. When Heather or anyone Heather invites makes a change, they are credited the way they choose.",
        fine: "Nobody's picture or email is used here: anyone without a picture gets the small sprout.",
      },
    },
    guideFinale: "You have seen every part. Come in.",

    words: {
      enter: "Come in",
      intro: "This is the record of what is done to FindYourFeathers, a home kept for Heather on GitHub. Pick a scheme, how much movement you'd like, and how much contrast. Change any of it later from the scheme and motion controls in the header, or from Welcome at the foot of every page.",
      welcomeAgainNote: "The scheme, motion and contrast can be chosen again at any time: Welcome, at the foot of every page and in the cookie's card, opens this choice again.",
      light: "Scheme",
      drawer: "Scheme & motion",
      lightTitle: "Pick a scheme",
      nothing: "Nothing matches yet. Try a month, a name, or the word scheme.",
      readingNote: "One tap for the calmest page: Morning, nothing moving, more contrast and shorter lines. Tap again to go back to how you had it.",
      motionFine: "In the header, the pause button switches motion off and on in one click{reading}.",
      searchActionsHtml: "Actions: type <em>scheme</em>, <em>still</em> or <em>contrast</em> to change how the page looks.",
      guideAgain: "You can open this guide again any time from the scheme and motion drawer, or by pressing ?",
      searchTip: "Anywhere on these pages, any time: every change, write-up and page, and the rooms of Heather's home on GitHub.",
    },

    search: {
      sources: [{ url: LOG + "/search.json" }],
      // The places the home's own public pages already link.
      items: [
        { t: "The site, findyourfeathers.github.io", k: "the site", i: "plant", h: ROOT + "/", pin: true, x: "site website holding page kept address" },
        { t: "FindYourFeathers on GitHub", k: "GitHub", i: "github-logo", h: GH, pin: true, x: "organisation organization profile repositories code" },
        { t: "Opening your gift", k: "GitHub", i: "gift", h: GIFT, x: "gift opening plain words first ten minutes" },
        { t: "The reading room, for visitors", k: "GitHub", i: "stack", h: READING, x: "reading room public pages" },
        { t: "Procedures, the public copy", k: "GitHub", i: "list-checks", h: PROCEDURES, x: "procedures sop public" },
        { t: "findyourfeathers.org", k: "Heather's own site", i: "plant", h: OWN, x: "find your feathers heather own site" },
      ],
    },
  };
})();
