export const APP_VERSION = "1.1.0";
export const ONE_TIME_PRICE_USD = 100;
export const MAX_DEVICES = 2;

export const HERO_COPY = {
  headline: "Say the verse. See the verse.",
  subheadline:
    "iPresenter listens to your service and projects scriptures, quotes, Bible stories and songs automatically — offline, on the screens and streams you already use.",
  oneLiner:
    "iPresenter projects the Bible verse or song the moment it is spoken or sung, with no typing, no searching and no internet.",
  elevatorPitch:
    'In most churches, a volunteer races to type in every verse the preacher calls out, so the screen lags behind the sermon. iPresenter listens to the pulpit. When the pastor says "Romans 8:28", quotes a verse from memory, paraphrases it, or mentions "David and Goliath", the right passage goes on screen in seconds. When the worship team starts a song, it finds the song and follows along slide by slide. It does all this on the church laptop, fully offline, and it opens the Bibles and songs you already have from EasyWorship.',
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
    title: "Live Listen",
    summary:
      "Speech recognition runs locally on your church Windows laptop. No internet required, and zero audio ever leaves the building.",
    screenshot: {
      src: "/images/screenshot-live-listen.png",
      alt: "iPresenter Live Listen workspace with dual-model accent boost and detections log",
      caption:
        "Live Listen workspace with microphone selection, detection mode, dual-model Accent Boost, live transcript, and detections log.",
    },
    bullets: [
      {
        title: "Spoken references",
        description:
          'Recognises "John 3:16", "First Corinthians chapter thirteen verse four to seven", "Psalm 23", and verse ranges — projecting them in seconds.',
      },
      {
        title: "Quotes from memory",
        description:
          "Matches verses quoted from memory even with no book or chapter announced, scanning multiple Bible versions simultaneously.",
      },
      {
        title: "Paraphrases",
        description:
          '"God loved the world so much he gave his only son" automatically surfaces and projects John 3:16.',
      },
      {
        title: "About 145 Bible stories",
        description:
          'Detects story mentions by name — from "David and Goliath" and "the prodigal son" to "Paul and Silas in prison".',
      },
      {
        title: "Songs being sung",
        description:
          "Finds the song in your library and auto-advances slides as worship leaders move through verses and choruses.",
      },
      {
        title: "Follow-along scripture reading",
        description:
          "While a passage is being read aloud, the live slide moves automatically to the verse currently being spoken.",
      },
      {
        title: "Accent boost (dual models)",
        description:
          'Two speech models listen side by side (US and Indian/international English). Mishearings like "John tree sixteen" or "Romance eight twenty-eighth" are corrected automatically.',
      },
      {
        title: "Three operator modes",
        description:
          "Choose to project immediately to Live, send to Preview for operator approval, or show a non-intrusive suggestion card only.",
      },
      {
        title: "Detection log & audio rehearsal",
        description:
          "Every detection is logged with one-click Preview and Live buttons. Test and tune settings offline using any recorded sermon audio file.",
      },
      {
        title: "Private by design",
        description:
          "All speech processing stays strictly on the church computer itself; no sermon audio is uploaded anywhere.",
      },
    ],
  },
  {
    id: "bible",
    title: "Bible",
    summary:
      "Keep your existing Bible library when switching, display translations side by side, or look up verses in milliseconds.",
    bullets: [
      {
        title: "King James Version built in",
        description:
          "Ready out of the box from first launch with complete Old and New Testament text.",
      },
      {
        title: "EasyWorship .ewb & XML/JSON import",
        description:
          "Imports EasyWorship .ewb Bibles (EasyWorship 6/7 and older formats), plus Zefania/OpenSong XML and JSON. Tested with 15 versions, including Yoruba.",
      },
      {
        title: "Parallel display",
        description:
          "Show two Bible versions side by side on a single slide for bilingual or study congregations.",
      },
      {
        title: "Fast typed lookup & search",
        description:
          'Type "jn 3:16-18", "1 cor 13", "ps 23", or run full-text keyword searches across your entire Bible library.',
      },
      {
        title: "Flexible slide formatting",
        description:
          "Control verses-per-slide, toggle verse numbers, and display a clean reference line on screen.",
      },
    ],
  },
  {
    id: "songs",
    title: "Songs",
    summary:
      "Bring over years of church song databases in one import and edit sections in a colour-coded layout EasyWorship users already know.",
    bullets: [
      {
        title: "Direct EasyWorship Songs.db import",
        description:
          "Imports the EasyWorship song database (Songs.db), plus plain text, OpenLyrics XML, and RTF files.",
      },
      {
        title: "Colour-coded song editor",
        description:
          "Label Verse, Chorus, Bridge, Pre-Chorus, and Tag sections with familiar EasyWorship-style colour coding.",
      },
      {
        title: "Automatic slide splitting & footers",
        description:
          "Long sections split automatically into readable slides with optional title, author, copyright, and CCLI footers.",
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
        title: "Main projector output",
        description:
          "Full-screen output on any connected HDMI, DisplayPort, or wireless display.",
      },
      {
        title: "Stage display (confidence monitor)",
        description:
          "Dedicated second screen showing current slide, next slide, clock, countdown timer, and private stage messages for speakers.",
      },
      {
        title: "NDI output for OBS, vMix & Wirecast",
        description:
          "Broadcast at 720p, 1080p, or 4K (25–60 fps) with optional transparent background for clean lower thirds (requires free NDI Runtime).",
      },
      {
        title: "Instant output controls",
        description:
          "Dedicated Black, Clear, and Logo buttons in the top toolbar for immediate stage control.",
      },
    ],
  },
  {
    id: "design-themes",
    title: "Design and themes",
    summary:
      "Style every scripture, lyric, and livestream lower third with full control over backgrounds, typography, and motion.",
    screenshot: {
      src: "/images/screenshot-themes.png",
      alt: "iPresenter Themes editor showing built-in themes including iPresenter Blue, Motion Aurora, and Lower Third",
      caption:
        "Themes panel featuring iPresenter Blue, Motion Aurora, Dark Matter, Sunrise, Clean White, Scripture Classic, and Lower Third (stream).",
    },
    bullets: [
      {
        title: "Rich theme editor",
        description:
          "Choose solid, gradient, animated motion, image, or video backgrounds with live background overrides at any time.",
      },
      {
        title: "Auto-fitting typography",
        description:
          "Configure font, size, colour, outline, shadow, alignment, margins, and transitions — text auto-fits the screen cleanly.",
      },
      {
        title: "Per-category default themes",
        description:
          "Assign separate default themes for songs, scripture, presentations, and media, plus built-in lower-third stream themes.",
      },
    ],
  },
  {
    id: "service-flow",
    title: "Service flow, profiles & reliability",
    summary:
      "Built for Sunday mornings with zero internet dependency, familiar shortcuts, and one-click service profiles.",
    bullets: [
      {
        title: "Schedule / Preview / Live layout",
        description:
          "Drag-and-drop schedules saved as files where the next item cues automatically for seamless transitions.",
      },
      {
        title: "Media, timers & nursery alerts",
        description:
          "Built-in media library (images, videos, audio), announcement slides, countdown/stopwatch/clock timers, and scrolling or static alert banners with auto-hide.",
      },
      {
        title: "Keyboard driven",
        description:
          "Arrow keys, Space, Enter, number keys, and fast shortcuts for every live action.",
      },
      {
        title: "Profiles & offline updates",
        description:
          "Save and export full configurations (screens, NDI, listening options, themes, timers). Built-in updates keep all songs, Bibles, and settings — plus 'install from file' for offline churches.",
      },
    ],
  },
];

export const WHY_BUY_REASONS = [
  {
    number: "01",
    title: "The screen keeps pace with the preacher.",
    body: "Verses appear seconds after they are spoken, so the congregation reads along instead of waiting.",
  },
  {
    number: "02",
    title: "Any volunteer can run it.",
    body: "A new or nervous operator no longer needs to know where every book is or type fast under pressure.",
  },
  {
    number: "03",
    title: "It catches what typing misses.",
    body: "Verses quoted from memory, paraphrases and story mentions get projected too, not just announced references.",
  },
  {
    number: "04",
    title: "Switching costs almost nothing.",
    body: "Your EasyWorship Bibles and song library import directly, and the layout feels familiar from day one.",
  },
  {
    number: "05",
    title: "Ready for streaming.",
    body: "NDI output with transparent lower thirds sends scripture and lyrics straight into OBS or vMix for online viewers.",
  },
  {
    number: "06",
    title: "Works where the internet doesn't.",
    body: "Everything, including listening, runs offline, so power cuts to the router or weak connections never stop the service.",
  },
  {
    number: "07",
    title: "Private.",
    body: "No sermon audio is uploaded anywhere.",
  },
  {
    number: "08",
    title: "Built for real accents.",
    body: "Two speech models and mishearing correction handle a wider range of English accents than a single model.",
  },
  {
    number: "09",
    title: "Set up once, switch in one click.",
    body: "Profiles store each service's or operator's full configuration.",
  },
  {
    number: "10",
    title: "It keeps improving.",
    body: "Updates install over the existing version without losing songs, Bibles or settings.",
  },
];

export const WHO_ITS_FOR = [
  "Churches of any size running Windows, especially those whose preachers call out many scriptures or quote freely.",
  "Small teams and volunteer-run media desks that need the screen to keep up without an expert operator.",
  "Current EasyWorship users who want listening features without rebuilding their Bible and song libraries.",
  "Churches that livestream and need scripture and lyrics as clean NDI overlays.",
  "Ministries with unreliable internet or power, where offline operation matters.",
  "Conferences, crusades and Bible studies, where speakers move quickly between passages.",
];
