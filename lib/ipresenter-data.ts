export const APP_VERSION = "1.3.0";
export const ONE_TIME_PRICE_USD = 100;
export const MAX_DEVICES = 2;

export const HERO_COPY = {
  headline: "Say the verse. See the verse.",
  subheadline:
    "iPresenter listens to your service and projects scriptures, quotes, Bible stories and songs automatically — then follows along as they are read and sung. Offline, on the screens and streams you already use.",
  oneLiner:
    "iPresenter projects the Bible verse or song the moment it is spoken or sung, follows along as it is read or sung, and needs no typing and no internet.",
  elevatorPitch:
    'In most churches a volunteer races to type every verse the preacher calls out, so the screen lags behind the sermon. iPresenter listens to the pulpit. When the pastor says "Romans 8:28", quotes a verse from memory, paraphrases it, or mentions "David and Goliath", the right passage goes on screen in seconds. As the passage is read aloud, the screen moves to the next verse by itself; "next verse" and "previous verse" work by voice. When the worship team sings, iPresenter finds the song and follows it line by line, and jumps straight to "verse 4" or "the chorus" when the leader calls it. It runs on the church laptop, fully offline, understands Nigerian English and Pidgin, and opens the Bibles and songs you already have from EasyWorship.',
} as const;

export interface FeatureGroup {
  id: string;
  title: string;
  summary: string;
  screenshot?: {
    src: string;
    alt: string;
    caption: string;
  };
  bullets: {
    title: string;
    description: string;
  }[];
}

export const FEATURE_GROUPS: FeatureGroup[] = [
  {
    id: "live-listen",
    title: "Live Listen (automatic, offline)",
    summary:
      "Powered by NVIDIA Parakeet running locally on your Windows PC. Recognises 25 languages automatically with zero audio leaving the building.",
    screenshot: {
      src: "/images/screenshot-live-listen.png",
      alt: "iPresenter Live Listen workspace with speech engine and detections log",
      caption:
        "Live Listen workspace with microphone selection, detection mode, speech engine controls, live transcript, and detections log.",
    },
    bullets: [
      {
        title: "Powered by NVIDIA Parakeet & Moonshine",
        description:
          "Choose NVIDIA Parakeet (default, recognises 25 languages automatically, loads in ~4s and transcribes ~8x faster than real time) or Moonshine (lightweight English engine for older PCs).",
      },
      {
        title: "Multilingual spoken references",
        description:
          'Recognises "John 3:16", "First Corinthians chapter thirteen verse four to seven", "Psalm 23", and ranges in English, French, Spanish, and Portuguese — plus book names of any imported Bible (e.g. Yorùbá).',
      },
      {
        title: "Quotes & paraphrases",
        description:
          'Verses quoted from memory are matched across multiple Bible versions at once. Paraphrases like "God loved the world so much he gave his only son" put John 3:16 on screen.',
      },
      {
        title: "About 145 Bible stories",
        description:
          'Detects well-known stories by name — from "David and Goliath" and "the prodigal son" to "Paul and Silas in prison".',
      },
      {
        title: "Nigerian English, Pidgin & sound-alike matching",
        description:
          'Understands Pidgin phrasing ("make una open una Bible go John 3:16") and matches misheard names by sound: "Havakuk" → Habakkuk, "Gulad" → Goliath, "alabaska box" → the alabaster jar.',
      },
      {
        title: "Three operator modes & audio rehearsal",
        description:
          "Project immediately, send to Preview for approval, or show a suggestion card only. Includes a one-click detection log and recorded sermon file testing.",
      },
    ],
  },
  {
    id: "follow-along",
    title: "Follow-along and voice commands",
    summary:
      "Hands-free progression for both preaching and worship: iPresenter tracks the spoken words and responds to natural voice cues.",
    bullets: [
      {
        title: "Verse-by-verse read-along",
        description:
          "As a passage is read aloud, iPresenter tracks word by word and moves to the next verse the moment the current verse finishes, continuing through the chapter.",
      },
      {
        title: "Line-by-line song follow-along",
        description:
          "Finds the song from heard lyrics, follows the singers line by line, and advances to the next slide as soon as the last line is sung.",
      },
      {
        title: '"Next verse" & "previous verse" by voice',
        description:
          'Say "next verse", "previous verse", or simply "next" / "previous" to step through slides. Ordinary sermon phrases like "next week" will not trigger it.',
      },
      {
        title: '"Look at verse 20"',
        description:
          "Jump directly to any verse number in the currently projected chapter just by speaking it.",
      },
      {
        title: "Hymn & song sections by name",
        description:
          'When the worship leader calls "verse 4", "chorus", "bridge", or "prechorus", that section goes on screen at once.',
      },
      {
        title: "Private by design",
        description:
          "Every speech model and voice command runs strictly on your church laptop — no audio ever leaves the building.",
      },
    ],
  },
  {
    id: "bible",
    title: "Bible",
    summary:
      "King James Version built in, plus seamless import for Bibles you are licensed to use.",
    bullets: [
      {
        title: "King James Version built in",
        description:
          "Ready out of the box from first launch with complete Old and New Testament text.",
      },
      {
        title: "EasyWorship .ewb, XML & JSON import",
        description:
          "Imports EasyWorship .ewb Bibles (6/7 and older formats), Zefania/OpenSong XML, and JSON. Verified across 15 versions including AMP, NIV, NKJV, NLT, ESV, MSG, TPT, and Yorùbá.",
      },
      {
        title: "Parallel display & typed lookup",
        description:
          'Show two Bible versions side by side, type fast lookups ("jn 3:16-18", "1 cor 13"), run keyword searches, and customize verses-per-slide and verse numbers.',
      },
    ],
  },
  {
    id: "songs",
    title: "Songs",
    summary:
      "Bring over your entire worship database and edit song structures in a familiar layout.",
    bullets: [
      {
        title: "Direct EasyWorship Songs.db + SongWords.db import",
        description:
          "Imports the EasyWorship song database (Songs.db + SongWords.db), plus plain text, OpenLyrics XML, and RTF files.",
      },
      {
        title: "Structured song editor",
        description:
          "Label Verse, Chorus, Bridge, Pre-Chorus, and Tag sections with automatic slide splitting and optional title, author, and CCLI footers.",
      },
      {
        title: "Instant library search",
        description:
          "Search across your entire catalog by song title, author, or any phrase in the lyrics.",
      },
    ],
  },
  {
    id: "screens-streaming",
    title: "Screens and streaming",
    summary:
      "Drive your sanctuary projector, confidence monitor, and livestream overlay simultaneously from one interface.",
    screenshot: {
      src: "/images/screenshot-media.png",
      alt: "iPresenter Media library with Preview and Live background outputs",
      caption:
        "Preview and Live dual-output layout with instant Media background override, Black, Clear, Logo, Screen, Stage, and NDI controls.",
    },
    bullets: [
      {
        title: "Main projector & stage display",
        description:
          "Full-screen projector output plus a dedicated confidence monitor on a second screen (current slide, next slide, clock, timer, and private stage message).",
      },
      {
        title: "NDI output for OBS, vMix & Wirecast",
        description:
          "Broadcast at 720p, 1080p, or 4K (25–60 fps) with an optional transparent background for clean lower thirds (requires free NDI Runtime).",
      },
      {
        title: "Instant output controls",
        description:
          "Dedicated Black, Clear, and Logo buttons in the top toolbar for immediate stage control.",
      },
    ],
  },
  {
    id: "design-appearance",
    title: "Design, flow & languages",
    summary:
      "Customise slides and the app itself — with light/dark appearance, 8 interface languages, and offline updates.",
    screenshot: {
      src: "/images/screenshot-themes.png",
      alt: "iPresenter Themes editor showing built-in themes including iPresenter Blue, Motion Aurora, and Lower Third",
      caption:
        "Themes panel featuring iPresenter Blue, Motion Aurora, Dark Matter, Sunrise, Clean White, Scripture Classic, and Lower Third (stream).",
    },
    bullets: [
      {
        title: "Theme editor & app appearance",
        description:
          "Colour, gradient, animated motion, image, or video backgrounds with auto-fit text and lower-third streaming themes — plus Light and Dark app themes following Windows.",
      },
      {
        title: "EasyWorship-style service flow",
        description:
          "Drag-and-drop Schedule / Preview / Live layout saved as files, Enter or double-click straight to Live, Media library, timers, and scrolling alerts.",
      },
      {
        title: "8 interface languages & profiles",
        description:
          'Menus and UI available in English, Français, Español, Português, Yorùbá, Igbo, Hausa, and Naijá (Pidgin). Exportable profiles and "install from file" offline updates.',
      },
    ],
  },
];

export const WHY_BUY_REASONS = [
  {
    number: "01",
    title: "The screen keeps pace with the preacher.",
    body: "Verses appear seconds after they are spoken.",
  },
  {
    number: "02",
    title: "It follows along.",
    body: "As a passage is read, the next verse appears on its own; songs move line by line with the singers.",
  },
  {
    number: "03",
    title: "Hands-free control.",
    body: '"Next verse", "previous verse", "verse 4" and "chorus" work by voice.',
  },
  {
    number: "04",
    title: "Any volunteer can run it.",
    body: "No need to know where every book is or type fast under pressure.",
  },
  {
    number: "05",
    title: "It catches what typing misses.",
    body: "Quotes from memory, paraphrases and story mentions get projected too.",
  },
  {
    number: "06",
    title: "Built for real accents.",
    body: "Nigerian English, Pidgin and misheard names are understood.",
  },
  {
    number: "07",
    title: "Switching costs almost nothing.",
    body: "EasyWorship Bibles and songs import directly, in a familiar layout.",
  },
  {
    number: "08",
    title: "Ready for streaming.",
    body: "NDI with transparent lower thirds sends scripture and lyrics to OBS or vMix.",
  },
  {
    number: "09",
    title: "Works offline & stays private.",
    body: "Works where the internet doesn't, and no sermon audio is uploaded anywhere.",
  },
  {
    number: "10",
    title: "In your language.",
    body: "Eight interface languages, light or dark themes, saved profiles, and updates that keep your library.",
  },
];

export const WHO_ITS_FOR = [
  "Churches of any size running Windows, especially where preachers call out many scriptures or quote freely.",
  "Volunteer-run media desks that need the screen to keep up without an expert operator.",
  "Current EasyWorship users who want listening features without rebuilding their libraries.",
  "Churches that livestream and need scripture and lyrics as NDI overlays.",
  "Ministries with unreliable internet or power.",
  "Conferences, crusades and Bible studies where speakers move quickly between passages.",
];
