// Long-form case studies for /projects/[slug] — the brief's four-part format
// (problem → what he built → hardest decision and why → result), answer-first.
//
// Sources, and nothing else: each repository's own README / PROJECT_REPORT /
// audit / docs (read 2026-10-08), the client's brief and résumé, and the
// project data already on this site (lib/projects.ts, lib/research.ts).
// Sarthi is never tied to a named bank (client's instruction), and its repo
// isn't linked until it's renamed. HallogenAI and Revuelto are private
// repositories, so their write-ups stay at the level the site already states.

export type ProductScreen = {
  img: string;
  alt: string;
  title: string;
  cap: string;
  w: number;
  h: number;
};

export type HowItWorksStep = {
  step: string;
  title: string;
  summary: string;
  detail: string;
  badge?: string;
  screen?: { img: string; alt: string; label: string; w: number; h: number };
};

export type ProductGallery = {
  label: string;
  count: string;
  caption: string;
  items: ProductScreen[];
};

export type CaseMetric = {
  value: string;
  label: string;
};

export type CaseArchCard = {
  no: string;
  color: string;
  title: string;
  body: string;
  thesis: string;
};

export type CaseHonestStatus = {
  todayLabel: string;
  today: string[];
  limits: string[];
  roadmapLabel: string;
  roadmap: { title: string; body: string }[];
  rule: string;
};

export type CaseStudy = {
  slug: string;
  /** <title> — ~50–65 chars, primary phrase first */
  title: string;
  description: string;
  /** visible H1 */
  h1: string;
  /** optional editorial split: bold sans lead + italic accent serif punchline */
  editorialTitle?: { lead: string; accent: string };
  /** optional hero capability pills */
  heroPills?: string[];
  /** optional full-bleed KPI strip beneath the hero */
  metrics?: { tagline?: string; items: CaseMetric[] };
  /** optional bespoke interactive showcase module */
  showcase?: "shiro" | "beyondimagination";
  /** optional 2x2 Under the Hood architecture cards */
  underTheHood?: {
    kicker: string;
    headingLead: string;
    headingAccent: string;
    cards: CaseArchCard[];
    chips?: string[];
  };
  /** optional Honest Status split (Today + Limits vs. Dashed Roadmap) */
  honestStatus?: {
    kicker: string;
    headingLead: string;
    headingAccent: string;
    data: CaseHonestStatus;
  };
  /** the question this page answers best (for H2s, FAQ, llms.txt) */
  question: string;
  /** 1–2 sentence direct answer, shown first */
  tldr: string;
  /** optional interactive product walkthrough ("How it works") */
  howItWorks?: HowItWorksStep[];
  /** optional multi-screen app gallery with lightbox */
  gallery?: ProductGallery;
  problem: string[];
  built: { title: string; body: string }[];
  decision: { title: string; body: string[] };
  result: string[];
  facts: [string, string][];
  links?: { label: string; href: string }[];
  /** honest status line */
  status: string;
  keywords: string[];
  updated: string;
};

const U = "2026-10-08";

export const CASE_STUDIES: CaseStudy[] = [
  {
    slug: "shiro-local-voice-companion",
    title: "Shiro — Offline Windows 11 Voice Companion & Prompt Structurer",
    description:
      "Shiro by Shreyansh Kumar Singh: a 100% offline Windows 11 floating voice companion running faster-whisper base.en and Qwen 3.5 0.8B with direct Win32 caret insertion.",
    h1: "Shiro: speak anywhere, typed straight at the caret — 100% offline",
    editorialTitle: {
      lead: "Speak anywhere.",
      accent: "Shiro types at the caret.",
    },
    heroPills: [
      "100% Offline CPU",
      "F8 Clean · F9 Prompt",
      "0 Clipboard Overwrites",
      "6 Procedural Moods",
      "Windows 11 .exe Installer",
    ],
    metrics: {
      tagline: "LOCAL BY DEFAULT · NO CLOUD KEYS, NO TELEMETRY, NO CLIPBOARD COLLISIONS",
      items: [
        { value: "100%", label: "Offline local CPU inference" },
        { value: "0", label: "Cloud calls or API keys" },
        { value: "0.8B", label: "Qwen 3.5 JSON rewriter" },
        { value: "60s", label: "Bounded RAM audio clip" },
        { value: "0", label: "Clipboard touches on type" },
        { value: "6", label: "Procedural sprite moods" },
      ],
    },
    showcase: "shiro",
    underTheHood: {
      kicker: "UNDER THE HOOD",
      headingLead: "Local weights,",
      headingAccent: "zero clipboard damage.",
      cards: [
        {
          no: "01",
          color: "#8FE9CE",
          title: "One key owns one bounded utterance",
          body: "The sound callback copies 16 kHz mono float32 frames into RAM under a short lock (capped at 60 seconds, ~3.7 MiB). A single consumer serializes ASR, optional rewriting, and typing so repeated key-downs can never interleave text.",
          thesis: "Overlapping presses never scramble a sentence.",
        },
        {
          no: "02",
          color: "#C8BBFF",
          title: "Clean stays raw; Prompt validates its JSON schema",
          body: "F8 types Whisper base.en's transcript verbatim — no LLM runs at all. F9 requests a strict { task, requirements } JSON schema from Qwen 3.5 0.8B, then runs faithful() and clauses() in prompting.py to preserve negations, budgets, dates, and constraints.",
          thesis: "A small model never silently drops your constraints or invents code.",
        },
        {
          no: "03",
          color: "#FFCC78",
          title: "Direct Win32 caret insertion, zero clipboard hacks",
          body: "Before typing, direct_input.py verifies the foreground window and focused control handle still match the press target. Standard Edit/RichEdit fields receive EM_REPLACESEL (creating a native Undo step); modern apps receive chunked UTF-16 SendInput with U+2028 line separators so newlines never hit Enter prematurely.",
          thesis: "Your clipboard survives every dictation untouched.",
        },
        {
          no: "04",
          color: "#FFB5AF",
          title: "Private offline llama.cpp behind a per-launch token",
          body: "Packaged with Inno Setup 6 (ShiroSetup.exe) bundling Python, Whisper base.en, llama.cpp, and Qwen 3.5 0.8B. bundled_engine.py binds llama-server.exe to 127.0.0.1 on an ephemeral port with a 32-byte random Bearer token, --no-webui, and atexit teardown.",
          thesis: "Unplug the Wi-Fi and Shiro still runs cleanly in user space.",
        },
      ],
      chips: [
        "faster-whisper base.en · CPU int8",
        "Qwen 3.5 0.8B · temp 0.1 · max 512 tokens",
        "WS_EX_NOACTIVATE (0x08000000)",
        "Local\\TalkBotDictation Win32 mutex",
        "auto_enter = false by default",
        "Inno Setup 6 · ShiroSetup.exe",
      ],
    },
    honestStatus: {
      kicker: "HONEST STATUS",
      headingLead: "A focused desktop companion.",
      headingAccent: "Honest about its edges.",
      data: {
        todayLabel: "Local dictation & prompt structuring, shipped",
        today: [
          "Windows 11 x64 offline installer (ShiroSetup.exe) with bundled Python, Whisper base.en, llama.cpp and Qwen 3.5 0.8B.",
          "Floating WS_EX_NOACTIVATE companion with cursor gaze tracking, live mic EQ bars, late-night dozing and 110×119 mini-pill mode.",
          "Dual modes: F8 / Ctrl+Alt+J direct English transcription and F9 / Ctrl+Alt+K schema-validated prompt structuring with manual Copy last recovery.",
          "Unit-tested parser, direct Win32 input module and SAPI synthetic-voice smoke harness (smoke.py --full).",
        ],
        limits: [
          "English-only right now (Whisper base.en); busy key presses are intentionally ignored until the active utterance finishes.",
          "Browser tabs and Electron textboxes can share one Win32 control handle, so moving the caret inside the same field cannot be detected.",
          "A fluent small-model rewrite can still slip past lexical guards — names, negations, dates and numbers remain worth a quick glance.",
        ],
        roadmapLabel: "Higher-confidence desktop workflows",
        roadmap: [
          {
            title: "Instant cancel hotkey",
            body: "Abort an in-flight recording or slow local rewrite immediately without waiting for timeout.",
          },
          {
            title: "Pre-insert review card",
            body: "Optional floating confirmation preview before typing high-impact prompts into shells or chats.",
          },
          {
            title: "20-clip local benchmark",
            body: "Repeatable latency, RAM pressure and meaning-retention suite comparing base.en vs. small.en.",
          },
          {
            title: "Optional GPU speech path",
            body: "Validated CUDA compute-type matrix for machines with more than 4 GiB VRAM.",
          },
        ],
        rule: "Hard rule from PLAN.md: auto_enter stays disabled by default, and the LLM never gets to decide whether Enter is pressed.",
      },
    },
    question:
      "How do you build a local Windows voice companion that types straight at the caret without cloud APIs or clobbering your clipboard?",
    tldr:
      "Shiro is a floating Windows 11 voice companion that runs faster-whisper (base.en, CPU int8) and Qwen 3.5 0.8B entirely offline. Hold F8 for verbatim English dictation or F9 to turn messy speech into a structured Task + Requirements prompt — validated against a JSON schema and lexical constraint guard, then inserted straight at the caret via Win32 EM_REPLACESEL / UTF-16 SendInput without ever touching the clipboard.",
    problem: [
      "Most voice-dictation utilities either stream every microphone clip to a paid cloud endpoint or paste transcribed text by overwriting your Windows clipboard — wiping out whatever snippet, URL, or error log you were just about to paste. Worse, speaking a multi-part coding or planning prompt straight into an editor produces rambling prose, while handing it blindly to a small local LLM risks silently dropping numbers, budgets, or negations.",
      "Shiro was engineered on a realistic 4 GiB VRAM / 7.35 GiB usable RAM laptop to solve all three constraints at once: run 100% locally on CPU without starving other apps, keep the clipboard untouched, and give the desktop a friendly, non-focus-stealing companion that makes recording and fallback states unmistakable.",
    ],
    built: [
      {
        title: "Procedural night-sky companion (shiro.py & companion.py)",
        body: "Draws Shiro's starfield, iridescent starlight ribbon, orbital ring, blinking gaze-tracked eyes, live 5-bar mic equalizer and 6 moods (ready, listen, work, joy, sleepy, worried) at 2× resolution (632×354) in Pillow + NumPy before LANCZOS downsampling. Sets WS_EX_NOACTIVATE so mouse clicks on Clean/Prompt never steal focus from your editor.",
      },
      {
        title: "Constraint-preserving prompt structurer (prompting.py)",
        body: "Clean mode (F8 / Ctrl+Alt+J) skips the LLM completely and types Whisper's raw output. Prompt mode (F9 / Ctrl+Alt+K) calls Qwen 3.5 0.8B with a strict JSON schema ({ task, requirements }), then runs clauses() and faithful() checks so spoken constraints, negations, and numbers survive even when a 0.8B model tries to embellish or emit code.",
      },
      {
        title: "Clipboard-free Win32 caret insertion (direct_input.py)",
        body: "Verifies modifier keys are released and that foreground HWND + focused control match the recording start. Uses EM_REPLACESEL on native Edit/RichEdit controls (preserving Undo) and chunked UTF-16 SendInput with U+2028 Unicode line separators elsewhere so chat apps don't prematurely send.",
      },
      {
        title: "Offline installer & private localhost engine (bundled_engine.py & Shiro.iss)",
        body: "Inno Setup 6 packages Python, faster-whisper base.en, llama.cpp, and Qwen 3.5 0.8B into ShiroSetup.exe. Installed copies launch a private llama-server.exe on 127.0.0.1 with an ephemeral port and 32-byte random Bearer token, while source checkouts talk directly to local Ollama on port 11434.",
      },
    ],
    decision: {
      title: "Keep speech on CPU int8 and treat the local LLM as an untrusted editor",
      body: [
        "Benchmarking on a GTX 1650 (4 GiB VRAM) and 7.35 GiB usable RAM showed that competing GPU residency between Whisper and an LLM causes paging and cold-start stalls. Running faster-whisper base.en on CPU int8 leaves GPU/memory headroom open and keeps the bundled offline installer free of fragile CUDA driver dependencies.",
        "Equally decisive was distrusting the 0.8B rewriter: Clean mode never calls the model at all, auto_enter is off by default and governed only by the original speech, and Prompt mode verifies every JSON rewrite against a lexical faithfulness check — falling back cleanly to basic clause formatting whenever the model hallucinates, truncates, or drops a constraint.",
      ],
    },
    result: [
      "A self-contained Windows 11 desktop companion shipped both as an open-source Python checkout (with unit tests and a Windows SAPI smoke suite) and a single offline Inno Setup installer (ShiroSetup.exe).",
      "Demonstrates pragmatic local-AI systems engineering: hardware-honest sizing, Win32 systems programming, procedural 2D graphics, and deterministic guardrails wrapped around a 0.8B language model.",
    ],
    facts: [
      ["Platform", "Windows 11 x64 · Floating companion + offline ShiroSetup.exe installer"],
      ["Speech & LLM", "faster-whisper base.en (CPU int8) · Qwen 3.5 0.8B via private llama.cpp or local Ollama"],
      ["Shortcuts & modes", "F8 / Ctrl+Alt+J (Clean verbatim) · F9 / Ctrl+Alt+K (Prompt schema) · Ctrl+Alt+F12 exit"],
      ["Caret insertion", "Win32 EM_REPLACESEL & chunked UTF-16 SendInput (clipboard never overwritten)"],
      ["Companion UI", "2× procedural Pillow + NumPy night sky · 6 moods · gaze tracking · 110×119 mini mode"],
      ["Stack", "Python 3.14 · faster-whisper · llama.cpp · Ollama · pywin32 / ctypes · Pillow · NumPy · Inno Setup 6"],
    ],
    links: [
      { label: "Source on GitHub", href: "https://github.com/Shreyanskumarsingh20/ShiroMyTrancriptionBotot" },
    ],
    status: "Shipped for Windows 11 x64 (source checkout + offline Inno Setup installer). Open source on GitHub.",
    keywords: [
      "Shiro voice companion",
      "offline Windows dictation",
      "faster-whisper Qwen 3.5",
      "Win32 SendInput EM_REPLACESEL",
      "local LLM desktop assistant",
      "Shreyansh Kumar Singh Shiro",
    ],
    updated: "2026-12-18",
  },
  {
    slug: "beyond-imagination-photography-exhibition",
    title: "Beyond Imagination (Beyond the Frame) — Digital Photography Exhibition",
    description:
      "Beyond Imagination (Beyond the Frame) by Shreyansh Kumar Singh: a museum-grade Next.js 15 & Three.js photography exhibition across seven optical worlds with Darkroom Lab, Print Room and EXIF-verified Studio CMS.",
    h1: "Beyond Imagination: seven optical worlds in one living photography exhibition",
    editorialTitle: {
      lead: "Some moments are seen.",
      accent: "Others are felt.",
    },
    heroPills: [
      "7 Photography Worlds",
      "Three.js GLSL Grain",
      "Spatial Light Table",
      "8× Darkroom Loupe",
      "Genuine EXIF + Sharp CMS",
    ],
    metrics: {
      tagline: "MUSEUM-GRADE DIGITAL EXHIBITION · BESPOKE MOTION PER DISCIPLINE · ZERO FABRICATED EXIF",
      items: [
        { value: "7", label: "Optical photography worlds" },
        { value: "GLSL", label: "Three.js silver-halide veil" },
        { value: "8×", label: "Darkroom optical loupe" },
        { value: "RGB", label: "Live pixel histogram" },
        { value: "3", label: "Archival print scales" },
        { value: "0", label: "Fabricated EXIF fields" },
      ],
    },
    showcase: "beyondimagination",
    howItWorks: [
      {
        step: "01",
        title: "Enter through First Exposure into a room lit by the active photograph",
        summary:
          "A skippable, session-remembered optical light-slit reveals full-bleed exhibition plates while a custom Three.js GLSL veil and dynamic CSS ambient wall wash shift to match each frame's extracted palette.",
        detail:
          "Paired with Lenis smooth scrolling, GSAP ScrollTrigger depth choreography, an optional Web Audio room-tone drone tuned per world (off by default), and full prefers-reduced-motion support.",
        badge: "Three.js GLSL · Dynamic --ambient-rgb · Lenis + GSAP",
        screen: {
          img: "/shots/beyondimagination/hero.jpg",
          alt: "Beyond Imagination (Beyond the Frame) full-bleed exhibition hero featuring After the Last Rain street plate, Cormorant Garamond title and live plate selector",
          label: "beyond the frame — living exposure entrance",
          w: 1280,
          h: 800,
        },
      },
      {
        step: "02",
        title: "Explore seven photography worlds with bespoke spatial grammars",
        summary:
          "Street, Landscape, Portrait, Wildlife, Architecture, Visual Storytelling, and Experimental each ship their own easing curve, clip-path reveal, film grain density, and hanging geometry.",
        detail:
          "Street renders a horizontal 35mm contact-sheet strip with sprocket rails; Portrait transitions into a sunlit warm cotton-rag paper chamber (#F1EBE0); Architecture wipes orthogonally along hairline Swiss grids.",
        badge: "7 Worlds · 7 GSAP Curves · 35mm Contact Sheet",
        screen: {
          img: "/shots/beyondimagination/worlds-street.jpg",
          alt: "Beyond the Frame Street Photography world showing horizontal 35mm contact strip frames 1A and 2A with sprocket perforations and world switcher",
          label: "worlds/street — 35mm contact-sheet strip",
          w: 1280,
          h: 800,
        },
      },
      {
        step: "03",
        title: "Inspect craft in the Infinite Gallery, Spatial Light Table & Darkroom Lab",
        summary:
          "Switch seamlessly across Immersive Mode, a momentum-driven Spatial Light Table with radar minimap, Archive Index, Hours of Light (Before Dawn → After Midnight), and an interactive optical split comparator.",
        detail:
          "Opening any plate triggers a FLIP shared-element Lightbox equipped with an 8× physical darkroom loupe, live pixel Luminance & RGB exposure histogram, Viewfinder Command Palette (/ or Ctrl+K), and Curator Shortlist Folio.",
        badge: "Spatial Light Table · Optical Split · 8× Loupe + RGB",
        screen: {
          img: "/shots/beyondimagination/worlds-experimental.jpg",
          alt: "Beyond the Frame Experimental Photography world showing interactive Caustic Vessel split comparator between warm optical plate and silver-gelatin study",
          label: "worlds/experimental — interactive optical split",
          w: 1280,
          h: 800,
        },
      },
      {
        step: "04",
        title: "Preview physical scale on a sunlit wall in the Archival Print Room",
        summary:
          "Compare 16×20\" Study, 24×36\" Gallery, and 40×60\" Monumental editions against a 148cm eye-line and 160cm gallery bench with museum framing options.",
        detail:
          "Supports Matte Obsidian Oak, Raw Smoked Walnut, and Unframed Cotton Rag selections that carry straight into the inquiry flow at /contact.",
        badge: "16×20 · 24×36 · 40×60 · Daylight Cotton-Rag Wall",
        screen: {
          img: "/shots/beyondimagination/prints.jpg",
          alt: "Beyond the Frame Archival Print Room comparing 24x36 inch Gallery Edition in Matte Obsidian Oak above a 160cm bench scale reference",
          label: "prints — archival gallery wall scale preview",
          w: 1280,
          h: 800,
        },
      },
      {
        step: "05",
        title: "Curate real photography via the EXIF-verified Studio CMS",
        summary:
          "A passphrase-protected curator workspace handles drag-and-drop batch uploads, extracts genuine EXIF via exifr and dominant palette via sharp, and backs up the catalog as portable JSON.",
        detail:
          "Includes an interactive focal-point picker, block-based Visual Journal composer, inquiry inbox, and a Demo Plates visibility switch so demonstration plates can be retired cleanly once original work is uploaded.",
        badge: "exifr + sharp · Focal-Point Picker · JSON Backup",
        screen: {
          img: "/shots/beyondimagination/studio.jpg",
          alt: "Beyond the Frame private curator Studio CMS authentication gate requiring STUDIO_ADMIN_PASSWORD passphrase",
          label: "studio — passphrase-protected curator CMS",
          w: 1280,
          h: 800,
        },
      },
    ],
    gallery: {
      label: "Live Exhibition & Instrument Views",
      count: "6 views · captured off the running Next.js 15 app",
      caption:
        "Every frame below was captured directly from the running Beyond Imagination (Beyond the Frame) production build — click any browser frame to inspect full size.",
      items: [
        {
          img: "/shots/beyondimagination/hero.jpg",
          alt: "Living Exposure homepage with full-bleed rain-lit street plate and active exposure strip",
          title: "Living Exposure Entrance",
          cap: "Full-bleed opening exhibition room with live plate switching, GLSL grain veil and dynamic ambient wall light.",
          w: 1280,
          h: 800,
        },
        {
          img: "/shots/beyondimagination/gallery.jpg",
          alt: "The Infinite Gallery showing Immersive, Light Table, Archive Index and Field Atlas views plus World, Feeling and Hours of Light filters",
          title: "The Infinite Gallery",
          cap: "Filter 14 exhibition plates by World, Feeling (Stillness → Instinct) or Hours of Light (04:30 Before Dawn → After Midnight).",
          w: 1280,
          h: 800,
        },
        {
          img: "/shots/beyondimagination/worlds-street.jpg",
          alt: "Street Photography 35mm contact sheet world with BTF 400 frame headers and sprocket rails",
          title: "World 01 · Street Contact Sheet",
          cap: "Horizontal 35mm contact strip with sprocket holes, BTF 400 frame counters and rapid contact-cut reveals.",
          w: 1280,
          h: 800,
        },
        {
          img: "/shots/beyondimagination/worlds-experimental.jpg",
          alt: "Experimental Photography Caustic Vessel optical split-grade silver-gelatin comparator",
          title: "World 07 · Optical Split Comparator",
          cap: "Draggable hairline comparing a warm optical plate against its split-grade silver-gelatin interpretation.",
          w: 1280,
          h: 800,
        },
        {
          img: "/shots/beyondimagination/prints.jpg",
          alt: "Archival Print Room sunlit cotton-rag wall with framed 24x36 print and 160cm bench scale reference",
          title: "Archival Print Room",
          cap: "Daylight gallery-wall simulator with real 148cm eye-line reference, three edition scales and museum frames.",
          w: 1280,
          h: 800,
        },
        {
          img: "/shots/beyondimagination/studio.jpg",
          alt: "Private Studio CMS passphrase lock screen for curator uploads and EXIF ingestion",
          title: "Authenticated Studio CMS",
          cap: "Curator login protecting batch uploads, automatic exifr/sharp extraction, Visual Journal authoring and JSON backups.",
          w: 1280,
          h: 800,
        },
      ],
    },
    underTheHood: {
      kicker: "UNDER THE HOOD",
      headingLead: "Light, grain, and",
      headingAccent: "honest EXIF.",
      cards: [
        {
          no: "01",
          color: "#C89B6A",
          title: "Per-world motion & ambient room physics",
          body: "src/lib/worlds.ts encodes seven distinct motion signatures — from Street's 0.65s power3.out contact-cut and 0.095 grain density to Landscape's 1.25s horizon-dissolve and Portrait's warm daylight cotton-rag chamber.",
          thesis: "Every photographic discipline moves at the tempo of its subject.",
        },
        {
          no: "02",
          color: "#8FA7BC",
          title: "Real pixel statistics drive the gallery walls",
          body: "On upload, sharp resizes each photograph to 48×48, computes mean RGB luminance and warmth, and lifts dark frames into a refined --ambient-rgb room-light wash so walls react organically to every plate.",
          thesis: "Ambient lighting is measured from the image, never hard-coded guesswork.",
        },
        {
          no: "03",
          color: "#92A78D",
          title: "Zero fabricated camera metadata",
          body: "exifr extracts genuine Make/Model, lens, focal length, aperture, shutter speed, ISO, capture date and GPS coordinates for the Field Atlas. Demonstration plates stay explicitly flagged isPlaceholder: true with no invented EXIF.",
          thesis: "Missing EXIF stays blank rather than pretending a demo shot came from a Leica.",
        },
        {
          no: "04",
          color: "#AAA4BE",
          title: "Opt-in generative Web Audio room tone",
          body: "soundscape.ts synthesizes a quiet three-oscillator harmonic room tone (e.g. D2·A2·E3 for Street, A1·E2·E3 for Landscape) plus bandpass-filtered darkroom air noise, smoothly retuning as you change worlds — strictly off until clicked.",
          thesis: "Atmosphere is invited, never auto-played.",
        },
      ],
      chips: [
        "Next.js 15.3 · React 19 · Tailwind v4",
        "Three.js 0.175 GLSL shader",
        "GSAP 3.12 + Lenis smooth scroll",
        "sharp 0.34 + exifr 7.1",
        "Web Audio API room tone (off by default)",
        "prefers-reduced-motion compliant",
      ],
    },
    honestStatus: {
      kicker: "HONEST STATUS",
      headingLead: "Museum architecture ready.",
      headingAccent: "Plates ready to swap.",
      data: {
        todayLabel: "Full exhibition, instruments & Studio CMS running",
        today: [
          "All 7 photographic worlds (/worlds/[slug]), Anatomy of a Single Exposure monograph, and Infinite Gallery (Immersive, Spatial Light Table, Archive Index, Field Atlas).",
          "Optical inspection suite: FLIP Lightbox, 8× darkroom loupe, live RGB/Luminance histogram, / command palette, Shortlist Folio and Archival Print Room.",
          "Passphrase-protected /studio CMS with batch upload, automatic exifr + sharp palette extraction, focal-point picker and JSON archive backup.",
        ],
        limits: [
          "Initial 14 plates in public/plates/ are explicitly marked Demonstration Plates (isPlaceholder: true) until original field photography is uploaded.",
          "Catalog and inquiry records currently persist to local JSON files under data/ — suitable for single-node hosting, not serverless ephemeral filesystems without an external store.",
        ],
        roadmapLabel: "Live original archive & print fulfillment",
        roadmap: [
          {
            title: "Original EXIF-verified catalog",
            body: "Upload original photographs through /studio and flip Demo Plates: Hidden to showcase personal work exclusively.",
          },
          {
            title: "Cloud object storage adapter",
            body: "Swap local public/uploads/ and data/ JSON persistence for S3/R2 + Postgres for zero-state Vercel deploys.",
          },
          {
            title: "GPS Field Atlas pins",
            body: "Populate the live Field Atlas automatically from real latitude/longitude EXIF coordinates on uploaded plates.",
          },
          {
            title: "Signed edition checkout",
            body: "Connect Print Room scale & framing selections directly to print-house fulfillment and edition numbering.",
          },
        ],
        rule: "Core provenance guarantee: every demonstration plate is transparently marked, and no camera model, lens, or GPS tag is ever fabricated.",
      },
    },
    question:
      "How do you turn a photography portfolio into a museum-grade digital exhibition with real optical instruments and honest EXIF provenance?",
    tldr:
      "Beyond Imagination ('Beyond the Frame') is a living digital photography exhibition built in Next.js 15, React 19, Three.js, GSAP, Lenis, sharp and exifr. It pairs seven discipline-specific photography worlds — each with custom motion curves, GLSL silver-halide grain, and dynamic wall lighting extracted from the photograph itself — with a Spatial Light Table, 8× darkroom loupe, live RGB histogram, Archival Print Room, and an authenticated Studio CMS.",
    problem: [
      "Ordinary photography portfolios flatten every discipline — gritty night street frames, quiet mountain panoramas, intimate portraits, architectural geometry — into the exact same square masonry grid with white borders and generic fade-ins. Viewers skim twenty images in ten seconds and feel nothing.",
      "Beyond Imagination set out to treat digital exhibition design like architectural museum curation: give every photographic world its own spatial rhythm, wall lighting and motion grammar, build genuine optical inspection tools (loupe, histogram, darkroom split comparator, wall-scale print preview), and ship a real curator CMS that extracts authentic EXIF and color palettes without ever faking metadata.",
    ],
    built: [
      {
        title: "Living Exposure Atmosphere & Seven Optical Worlds",
        body: "Paired a Three.js GLSL optical veil & silver-halide grain shader with dynamic --ambient-rgb room-light walls, Lenis smooth scrolling, and GSAP ScrollTrigger choreography across seven dedicated worlds (/worlds/[slug]) — including Street's 35mm contact-sheet strip, Portrait's warm daylight cotton-rag chamber, and Experimental's optical split comparator.",
      },
      {
        title: "The Infinite Gallery & Spatial Light Table (/gallery)",
        body: "Built four viewing modes over the same exhibition catalog — Immersive Mode, momentum-driven Spatial Light Table (with wheel/pinch zoom, constellation morphs and optical radar minimap), fast Archive Index, and EXIF GPS Field Atlas — filterable by World, six emotional collections, and five Hours of Light.",
      },
      {
        title: "Optical Inspection Suite & Archival Print Room (/prints)",
        body: "Engineered a FLIP shared-element full-screen Lightbox with an 8× darkroom optical loupe, live canvas Luminance & RGB exposure histogram, Viewfinder Command Palette (/ or Ctrl+K), Curator Shortlist Folio, opt-in Web Audio harmonic room tone, and a sunlit Print Room previewing 16×20\", 24×36\" and 40×60\" framed editions against a 160cm bench.",
      },
      {
        title: "Authenticated Studio CMS with genuine exifr + sharp ingestion (/studio)",
        body: "Shipped a passphrase-protected curator workspace supporting drag-and-drop batch uploads, automatic EXIF parsing (strictly zero fabrication), 48×48 sharp mean-RGB palette extraction, an interactive subject focal-point picker, block-based Visual Journal composer, inquiry inbox, and one-click JSON archive backup.",
      },
    ],
    decision: {
      title: "Enforce strict provenance on demo plates and build per-world motion as data",
      body: [
        "Most showcase galleries hard-code fake Leica EXIF captions under stock photos to look impressive. Beyond Imagination enforces the opposite rule in src/lib/media.ts: exifr reads only real embedded camera tags, leaves missing values undefined, and flags all initial demonstration plates with isPlaceholder: true plus a one-click Demo Plates toggle in /studio.",
        "To keep seven radically different photography worlds maintainable without duplicating layouts, every world's spatial grammar, GSAP easing curve, CSS clip-path reveal, grain density, ambient RGB wall tint, and Web Audio harmonic chord lives declaratively in src/lib/worlds.ts and src/lib/soundscape.ts.",
      ],
    },
    result: [
      "A complete, museum-grade web exhibition and curator platform running cleanly on Next.js 15 + React 19 + Three.js, combining visual craft (GLSL grain, daylight cotton-rag polarity, 35mm contact sheets) with real image-processing engineering (sharp palette extraction, exifr parsing, Web Audio synthesis).",
      "Sits near the top of THE RANGE as Shreyansh's strongest showcase of spatial interaction design, optical tooling, and honest full-stack CMS architecture.",
    ],
    facts: [
      ["Exhibition worlds", "7 disciplines — Street, Landscape, Portrait, Wildlife, Architecture, Visual Storytelling, Experimental"],
      ["Viewing modes", "Immersive · Spatial Light Table (radar minimap) · Archive Index · Hours of Light · EXIF Field Atlas"],
      ["Optical instruments", "FLIP Lightbox · 8× darkroom loupe · live RGB/Luminance histogram · split comparator · / palette"],
      ["Print & sound", "Archival Print Room (16×20\", 24×36\", 40×60\") · opt-in Web Audio per-world harmonic room tone"],
      ["Curator CMS", "Passphrase-protected /studio · batch upload · exifr + sharp extraction · focal-point picker · JSON backup"],
      ["Stack", "Next.js 15 · React 19 · TypeScript · Tailwind v4 · Three.js (GLSL) · GSAP · Lenis · sharp · exifr"],
    ],
    links: [
      { label: "Source on GitHub", href: "https://github.com/Shreyanskumarsingh20/BeyondTheFrame" },
    ],
    status: "Full Next.js 15 exhibition and Studio CMS running locally; demonstration plates flagged for replacement via /studio. Open source on GitHub.",
    keywords: [
      "Beyond Imagination",
      "Beyond the Frame photography exhibition",
      "Three.js GLSL film grain",
      "Spatial Light Table gallery",
      "Next.js 15 exifr sharp CMS",
      "Shreyansh Kumar Singh Beyond Imagination",
    ],
    updated: "2026-12-18",
  },
  {
    slug: "floracare-botanical-storefront",
    title: "FloraCare — Editorial Botanical Portfolio & WhatsApp Storefront",
    description:
      "FloraCare by Shreyansh Kumar Singh: a founder-led Next.js 15 botanical storefront for Ninoto Achumi in Dimapur with zero-fee WhatsApp checkout and live Founder Studio.",
    h1: "FloraCare: founder-led botanical commerce without checkout fees",
    question:
      "How do you ship an editorial storefront for a regional specialty nursery with 0% gateway fees and zero backend maintenance?",
    tldr:
      "FloraCare is an independent freelance client platform uniting the horticultural portfolio of Ninoto Achumi (Propagation Specialist & Certified Master Trainer in Hydroponic Farming) with FLORACARE Garden Needs in Dimapur, Nagaland. Built in Next.js 15, React 19, TypeScript, Tailwind CSS v4, Framer Motion and Zustand, it pairs tactile fine-art editorial storytelling and an interactive 45-day air-layering lab with zero-fee WhatsApp conversational checkout and an in-browser Founder Studio.",
    howItWorks: [
      {
        step: "01",
        title: "Open with authentic nursery craft, credentials and dual CTAs",
        summary:
          "The landing experience pairs real Dimapur Bougainvillea studio photography inside architectural hairline arches with immediate access to the catalog and founder WhatsApp concierge.",
        detail:
          "Typography pairs self-hosted Cormorant Garamond with Plus Jakarta Sans over a parchment palette (#FAF8F5) and a 3.5% SVG fractal-noise archival paper grain overlay. Below the hero, a scroll-linked SVG Stem-Growth Timeline animates across five chapters from 2021 to present alongside a verified apprenticeship and certification dossier.",
        badge: "Next.js 15 · Editorial System · Scroll SVG Stem",
        screen: {
          img: "/shots/floracare/hero.jpg",
          alt: "FloraCare hero section with Blush-Peach Bougainvillea in an arch frame, FLORACARE emblem, Live Studio inset card, 45 Days / Certified / 0% Fee proof strip and dual CTAs",
          label: "floracare — editorial hero & brand seal",
          w: 1280,
          h: 800,
        },
      },
      {
        step: "02",
        title: "Demonstrate 45-day propagation craft with an interactive macro slider",
        summary:
          "Visitors drag a pointer-captured lens between a Day 0 cambium bark incision and a Day 45 fibrous white root ball — proving nursery discipline before asking for a purchase.",
        detail:
          "Built with pointer-capture dragging, keyboard-accessible range input and quick focus presets (Day 0 Cut, 50/50 Compare, Day 45 Roots), paired with a four-method propagation matrix covering Precision Air Layering, Multi-Variety Grafting, Hardwood Stem Cutting and Controlled Seed Germination.",
        badge: "Pointer-Capture Split Slider · 4 Propagation Methods",
        screen: {
          img: "/shots/floracare/propagation-lab.jpg",
          alt: "FloraCare interactive Propagation Lab comparing Day 00 cambium incision against Day 45 fibrous white root ball harvest",
          label: "floracare — 45-day air-layering macro lab",
          w: 1280,
          h: 800,
        },
      },
      {
        step: "03",
        title: "Browse curated vessels and live cultivars with Macro & Specs",
        summary:
          "Nine products across four categories — FloraCare Vessels, Live Bougainvillea, Bonsai Specimens and Care Essentials — with instant search, variant selectors and stock badges.",
        detail:
          "Each card opens a Macro & Specs inspection modal showing surface grain swatches, porosity/rooting characteristics, drainage guidance, ideal Northeast monsoon soil mix, and direct live-specimen verification inquiries for rare cultivars.",
        badge: "4 Categories · Variant Pricing · Macro Inspection",
        screen: {
          img: "/shots/floracare/storefront.jpg",
          alt: "FloraCare storefront catalog with category filter pills, live search bar, Authentic Studio Photo badges and terracotta/Bougainvillea product cards",
          label: "floracare — vessels & living specimens shop",
          w: 1280,
          h: 800,
        },
      },
      {
        step: "04",
        title: "Check out at 0% fee via structured WhatsApp conversational payloads",
        summary:
          "A persistent Zustand Botanical Bag drawer turns multi-variant selections, city, gardening level and pickup/dispatch preference into a clean, itemized WhatsApp order.",
        detail:
          "Instead of routing buyers through a paid gateway that breaks down when live plant stock shifts daily, src/lib/whatsapp.ts compiles an itemized rupee summary, appends the buyer's experience tier so Ninoto includes a tailored care sheet, supports 1-tap clipboard copy, and deep-links straight into WhatsApp Business.",
        badge: "Zustand Persist · 0% Gateway Fee · Care-Sheet Tagging",
        screen: {
          img: "/shots/floracare/botanical-bag.jpg",
          alt: "FloraCare slide-over Botanical Bag drawer showing itemized ₹1,330 order, Dimapur pickup selector, gardening level pills, WhatsApp message preview and Confirm Order CTA",
          label: "floracare — botanical bag & WhatsApp checkout",
          w: 1280,
          h: 800,
        },
      },
      {
        step: "05",
        title: "Manage live prices, stock and new bloom photos in Founder Studio",
        summary:
          "A built-in mobile-ready studio modal lets Ninoto adjust variant prices, flip stock statuses, upload freshly photographed nursery blooms and export portable JSON snapshots.",
        detail:
          "Edits persist immediately via Zustand localStorage for live browser previews, and the CMS Export tab downloads a structured floracare-catalog-snapshot.json ready to commit into src/data/catalog.ts or bridge into Google Sheets / Sanity CMS as the nursery archive grows.",
        badge: "In-Browser Studio · Photo Upload · JSON CMS Export",
        screen: {
          img: "/shots/floracare/founder-studio.jpg",
          alt: "FloraCare Founder Studio modal listing all 9 products with live rupee price inputs, stock status dropdowns, Add Grown Flower tab and CMS Export tab",
          label: "floracare — founder studio stock & gallery manager",
          w: 1280,
          h: 800,
        },
      },
    ],
    gallery: {
      label: "Live Storefront & Studio Screens",
      count: "6 views · captured off the running Next.js 15 app",
      caption:
        "Captured live from the running FloraCare production build — click any browser frame to inspect full resolution.",
      items: [
        {
          img: "/shots/floracare/hero.jpg",
          alt: "FloraCare editorial hero showcasing Ninoto Achumi's Blush-Peach Bougainvillea in an arch portal with circular FLORACARE emblem and Khermahal studio inset",
          title: "Editorial Hero & Brand Lockup",
          cap: "Archival parchment aesthetic, Cormorant Garamond headlines, authentic Dimapur nursery photography and dual Shop / WhatsApp CTAs.",
          w: 1280,
          h: 800,
        },
        {
          img: "/shots/floracare/propagation-lab.jpg",
          alt: "Interactive Day 00 vs Day 45 Bougainvillea air-layering comparison slider",
          title: "45-Day Propagation Lab",
          cap: "Pointer-captured macro split slider showing cambium bark incision evolving into a mature fibrous root ball.",
          w: 1280,
          h: 800,
        },
        {
          img: "/shots/floracare/nursery-gallery.jpg",
          alt: "Living Specimen Archive displaying three Bougainvillea cultivars from Ninoto's Dimapur bench with natural petal palette chips",
          title: "Living Nursery Gallery",
          cap: "Homegrown Dimapur specimen archive with authentic studio tags, natural bloom palettes, full-res lightbox and instant photo publishing.",
          w: 1280,
          h: 800,
        },
        {
          img: "/shots/floracare/storefront.jpg",
          alt: "FloraCare curated vessels and live specimens storefront with category filters and search",
          title: "Storefront Catalog & Macro Specs",
          cap: "Searchable 9-item catalog across vessels, live Bougainvilleas, 3-year bonsai trunks and monsoon potting mixes.",
          w: 1280,
          h: 800,
        },
        {
          img: "/shots/floracare/botanical-bag.jpg",
          alt: "Slide-over Botanical Bag drawer with itemized WhatsApp order summary and gardening level selector",
          title: "Zero-Fee WhatsApp Checkout",
          cap: "Persistent Botanical Bag compiling itemized ₹ totals, fulfillment mode and gardening level into a ready-to-send WhatsApp brief.",
          w: 1280,
          h: 800,
        },
        {
          img: "/shots/floracare/consultations.jpg",
          alt: "Dark basalt Hydroponics, Nursery Advisory and Training portal with selectable service tiers and direct WhatsApp booking form",
          title: "Hydroponics & Consultation Portal",
          cap: "Deep basalt section pairing Certified Master Trainer credentials with structured WhatsApp booking for farms, nurseries and workshops.",
          w: 1280,
          h: 800,
        },
      ],
    },
    problem: [
      "Ninoto Achumi runs both a personal horticultural practice — specializing in multi-grafted Bougainvilleas, 45-day air layering and certified hydroponic farm training — and FLORACARE Garden Needs, a physical planter and plant studio in Khermahal, Dimapur. He needed one digital flagship that carried both his founder credibility and a working storefront without feeling like a generic ecommerce template.",
      "Standard checkout platforms solve the wrong problem for a regional specialty nursery: payment gateways skim fees, rigid inventory tables break when every mature bonsai trunk is a one-of-one living specimen, and buyers in Northeast India already prefer confirming plant health, pot pairing and local pickup over WhatsApp.",
    ],
    built: [
      {
        title: "Archival botanical design system & Stem-Growth Timeline",
        body: "Engineered a tactile visual language in Tailwind CSS v4 (parchment #FAF8F5, deep basalt #14241F, raw terracotta #C8684C, bract magenta #9E2A5B), self-hosted Cormorant Garamond and Plus Jakarta Sans via @fontsource, a 3.5% SVG fractal-noise paper grain overlay, letterpress inset shadows, and a Framer Motion useScroll/useSpring vertical SVG stem that grows alongside five biographical chapters and four verified credentials.",
      },
      {
        title: "Interactive 45-Day Propagation Lab & Living Nursery Gallery",
        body: "Built a pointer-captured split comparison slider (Day 0 cambium incision vs Day 45 root ball harvest) with preset views and a range slider, backed by four propagation discipline cards and a Living Specimen Archive displaying real Dimapur nursery photography, natural bloom hex palettes and a full-resolution lightbox.",
      },
      {
        title: "Multi-variant storefront catalog with Macro & Specs modal",
        body: "Structured nine products across four categories (FloraCare Vessels, Live Bougainvillea, Bonsai Specimens, Care Essentials) with real-time search, category counts, size/pairing variant pricing, stock status badges and a Macro & Specs modal detailing surface porosity, drainage and monsoon-safe soil mixes.",
      },
      {
        title: "Persistent Botanical Bag & WhatsApp conversational commerce",
        body: "Implemented a Zustand persist store powering a floating bag bar and slide-over Botanical Bag drawer. Buyers pick quantities, city/state, gardening experience level (so Ninoto attaches a custom care sheet) and studio pickup vs regional delivery; src/lib/whatsapp.ts formats itemized ₹ orders, live specimen availability checks and hydroponic consultation briefs into verified wa.me payloads with message preview and 1-tap copy.",
      },
      {
        title: "In-browser Founder Studio, Field Notes reader & business-card footer",
        body: "Added a 3-tab Founder Studio modal so Ninoto can update base prices and stock statuses live, publish fresh flower photos straight from his phone via FileReader into the gallery, and export a JSON catalog snapshot. Rounded out with a 3-issue Botanical Journal reader modal and a tactile blush-clay footer faithfully echoing his physical Khermahal business card.",
      },
    ],
    decision: {
      title: "Replace payment gateways and a paid CMS with structured WhatsApp checkout and JSON snapshots",
      body: [
        "Bolting Stripe/Razorpay and a hosted headless CMS onto a single-founder nursery would have created recurring SaaS bills, login friction and stale live-plant listings. Living specimens are not identical SKUs — customers want to verify current bloom flush, ask for terracotta pot pairing advice, and arrange pickup in Dimapur or regional dispatch directly with the grower.",
        "By making WhatsApp Business the native checkout transport (with formatted itemized payloads, care-sheet tagging and clipboard fallback) and shipping an in-browser Founder Studio that exports clean JSON snapshots matching src/data/catalog.ts, the entire platform runs at $0/month on static-friendly Next.js hosting while leaving a clean migration path to Google Sheets or Sanity whenever the catalog outgrows repo updates.",
      ],
    },
    result: [
      "Delivered a complete, zero-commission freelance client platform uniting personal horticultural credentials, interactive botanical education, a curated storefront, hydroponic consultation booking and self-service stock management in one cohesive Next.js 15 application.",
      "Demonstrates end-to-end independent client execution — from translating a physical business card and real nursery photos into a bespoke design token system to choosing pragmatic, zero-overhead commerce architecture tailored to how the client's customers actually buy.",
    ],
    facts: [
      ["Client", "Ninoto Achumi · FLORACARE Garden Needs (Independent freelance project)"],
      ["Location", "A.H. Road, Khermahal, Dimapur, Nagaland"],
      ["Commerce model", "0% platform fee · Structured WhatsApp Business checkout & consultation booking"],
      ["Catalog & editorial", "9 multi-variant products · 4 categories · 5-chapter scroll timeline · 3 field-note essays"],
      ["Self-service tooling", "Founder Studio modal — live price/stock edits, FileReader photo publishing & JSON CMS export"],
      ["Stack", "Next.js 15 · React 19 · TypeScript · Tailwind CSS v4 · Framer Motion · Zustand · Lucide"],
    ],
    links: [
      { label: "Source on GitHub", href: "https://github.com/Shreyanskumarsingh20/Floracare" },
    ],
    status: "Delivered as an independent freelance client build for FLORACARE & Ninoto Achumi. Open source on GitHub.",
    keywords: [
      "FloraCare",
      "Ninoto Achumi",
      "Next.js 15 editorial storefront",
      "WhatsApp conversational checkout",
      "Zustand persistent cart",
      "Framer Motion scroll timeline",
      "freelance client project Shreyansh Kumar Singh",
    ],
    updated: "2026-12-16",
  },
  {
    slug: "track-my-happiness",
    title: "TrackMyHappiness — Global Parcel Tracker (Mobile & Web)",
    description:
      "TrackMyHappiness by Shreyansh Kumar Singh: a cross-platform global parcel tracker with Smart Paste AWB parsing, $0 live tracking and noise-filtered alerts.",
    h1: "TrackMyHappiness: global parcel tracking that tells you what's coming",
    question: "How do you track worldwide parcels across couriers with $0 subscriptions and zero alert noise?",
    tldr:
      "TrackMyHappiness lets you drop any worldwide AWB — or paste an entire SMS, WhatsApp forward or order email — and turns cryptic carrier scans into a visual 5-step global journey led by what is actually inside the box. It runs on a pluggable 6-engine backend that defaults to $0 keyless live tracking, mutes routine sorting-hub chatter, and ships from one React Native + Expo codebase to Android APK and Vercel web.",
    howItWorks: [
      {
        step: "01",
        title: "Paste a messy SMS, WhatsApp forward, email — or drop a bare AWB",
        summary:
          "Smart Paste strips URLs, scores candidate tracking numbers, and extracts the AWB, store, item title, category emoji and ETA in one tap.",
        detail:
          "Instead of copying codes out of emails by hand, the parser prioritizes explicitly labeled AWBs (score 100), matches standardized global patterns like UPS 1Z and UPU S10 international post (95), penalizes phone numbers and order IDs, and matches 31 merchants across 10 item categories.",
        badge: "Smart Paste · 31 merchants · 10 categories",
        screen: {
          img: "/shots/trackmyhappiness/smart-paste.png",
          alt: "TrackMyHappiness Smart Paste extracting AWB 7829401532, DHL Express, Amazon and Sony WH-1000XM5 Headphones from a pasted shipping message",
          label: "Smart Paste auto-extraction",
          w: 780,
          h: 1688,
        },
      },
      {
        step: "02",
        title: "Auto-detect the global courier, origin country and route",
        summary:
          "Carrier detection resolves 22+ international and Indian couriers plus UPU S10 postal codes across 22 countries with zero manual dropdown hunting.",
        detail:
          "Format rules catch UPS, UPU S10 suffixes (JP, CN, US, GB, DE, IN and 16 more), DHL, FedEx, USPS, YunExpress, Cainiao, SF Express, 4PX, Blue Dart, Delhivery, Ekart and DTDC — falling back to message-context keywords and numeric length heuristics, with a one-tap manual override.",
        badge: "22+ couriers · UPU S10 (22 countries)",
        screen: {
          img: "/shots/trackmyhappiness/dashboard.png",
          alt: "TrackMyHappiness What's Coming dashboard showing KPI counters, customs alert banner and global parcel cards",
          label: "What's Coming dashboard",
          w: 780,
          h: 1688,
        },
      },
      {
        step: "03",
        title: "Sync through pluggable $0-first global tracking engines",
        summary:
          "Six backend adapters behind one interface — starting with $0 keyless live tracking out of the box and scaling cleanly to webhooks.",
        detail:
          "Free Live Direct parses live Japan Post and Cainiao/China cross-border scans with zero API keys (plus an optional free DHL Developer key and 1-tap official carrier links for CAPTCHA-gated couriers). Add a free WhereParcel key for ~200 couriers (1,000 trackings/month) or switch to 17TRACK, Ship24 or TrackingMore webhooks anytime.",
        badge: "6 engines · $0 default · Postgres / SQLite",
        screen: {
          img: "/shots/trackmyhappiness/settings.png",
          alt: "TrackMyHappiness Tracking and Alerts settings showing $0 Free Live Direct, WhereParcel Free Tier and collapsible paid aggregators",
          label: "$0 Tracking Engine selector",
          w: 780,
          h: 1688,
        },
      },
      {
        step: "04",
        title: "Normalize scans and mute noisy sorting-hub chatter",
        summary:
          "A rule-based milestone classifier maps raw carrier jargon into 5 stages and 3 severity tiers — critical, important and minor.",
        detail:
          "Routine transit scans stay logged in the full timeline as minor activity while cryptic phrases like 'Departure from inward office of exchange' become plain-English KEY UPDATES ('Cleared Customs — moving toward local delivery'). Users can filter any timeline or inbox to Important Only.",
        badge: "5 stages · 3 severity tiers · plain English",
        screen: {
          img: "/shots/trackmyhappiness/timeline.png",
          alt: "TrackMyHappiness Tracking Timeline highlighting Key Updates for Out for Delivery and Cleared Customs above routine transit scans",
          label: "Milestone-classified timeline",
          w: 780,
          h: 1688,
        },
      },
      {
        step: "05",
        title: "Follow the 5-step journey and get item-first push alerts",
        summary:
          "Background polling watches active parcels even when the app is closed and dispatches Expo push alerts that lead with what's inside.",
        detail:
          "Instead of 'Tracking 7829401532 updated', alerts read 'Out for Delivery: Sony WH-1000XM5 Headphones'. Vercel Cron runs daily on Hobby while an optional GitHub Actions workflow polls every 30 minutes at $0, syncing live across Android APK (EAS) and Expo Web.",
        badge: "Android APK + Expo Web · Background Polling",
        screen: {
          img: "/shots/trackmyhappiness/updates.png",
          alt: "TrackMyHappiness Important Updates inbox showing unread item-led milestone alerts for sneakers, keyboard and headphones",
          label: "Important Updates inbox",
          w: 780,
          h: 1688,
        },
      },
    ],
    gallery: {
      label: "Live App Screens",
      count: "6 screens · captured off the running app",
      caption:
        "Every screen below was captured live from TrackMyHappiness running its own Express + SQLite backend and Expo UI — click any phone frame to inspect full size.",
      items: [
        {
          img: "/shots/trackmyhappiness/dashboard.png",
          alt: "TrackMyHappiness What's Coming home dashboard with On the way, Out today and Delivered counters, customs banner and parcel cards",
          title: "What's Coming Dashboard",
          cap: "KPI strip, customs attention banner, search/filter pills and item-led parcel cards with 5-step progress bars.",
          w: 780,
          h: 1688,
        },
        {
          img: "/shots/trackmyhappiness/smart-paste.png",
          alt: "TrackMyHappiness Smart Paste screen extracting AWB, carrier, store and item name from a shipping SMS",
          title: "Smart Paste & Drop AWB",
          cap: "Paste any SMS, WhatsApp forward or order email — auto-extracts AWB, courier, store, item title and emoji.",
          w: 780,
          h: 1688,
        },
        {
          img: "/shots/trackmyhappiness/parcel-detail.png",
          alt: "TrackMyHappiness Parcel Journey view for Sony WH-1000XM5 Headphones traveling from Japan to India via DHL Express",
          title: "5-Step Parcel Journey",
          cap: "Origin-to-destination route, 5-stage progress bar, personal note, 1-tap AWB copy and official carrier fallback.",
          w: 780,
          h: 1688,
        },
        {
          img: "/shots/trackmyhappiness/timeline.png",
          alt: "TrackMyHappiness Tracking Timeline distinguishing Key Updates from routine in-transit hub scans",
          title: "Milestone-Classified Timeline",
          cap: "Translates raw courier jargon into plain English with KEY UPDATE tags and an All / Important toggle.",
          w: 780,
          h: 1688,
        },
        {
          img: "/shots/trackmyhappiness/updates.png",
          alt: "TrackMyHappiness Important Updates inbox listing unread milestone alerts by item name and emoji",
          title: "Important Updates Inbox",
          cap: "Unread milestone feed naming the item, store and location — routine warehouse scans muted automatically.",
          w: 780,
          h: 1688,
        },
        {
          img: "/shots/trackmyhappiness/settings.png",
          alt: "TrackMyHappiness Settings screen showing $0 Free Live Direct, WhereParcel Free Tier and notification rule filters",
          title: "$0 Tracking Engines & Rules",
          cap: "Switch between Free Live Direct, WhereParcel (1,000/mo free), enterprise webhooks and per-milestone alert toggles.",
          w: 780,
          h: 1688,
        },
      ],
    },
    problem: [
      "Ordering across international and local stores quickly turns into a scatter of WhatsApp forwards, SMS alerts and email confirmations — each carrying a cryptic tracking code from a different courier. When a ping finally arrives, it usually says a tracking number changed status at an unfamiliar sorting facility, leaving you guessing what is inside the box and whether you actually need to act.",
      "Most third-party parcel trackers either lock multi-carrier sync behind a monthly subscription or spam push notifications for every routine warehouse scan. TrackMyHappiness was built to solve both at once: lead every screen and alert with what is coming, mute routine sorting-hub noise, and stay genuinely usable at $0/month.",
    ],
    built: [
      {
        title: "Smart Paste parser & global carrier auto-detector",
        body: "Paste a raw SMS, WhatsApp forward or order email into one box: smartPaste.ts strips URLs, scores AWB candidates (preferring labeled tracking IDs, UPS 1Z and UPU S10 codes while penalizing phone and order numbers), identifies 31 known merchants, infers 10 item categories with tailored emojis and parses natural ETA dates. carrierDetector.ts resolves 22+ global and Indian couriers plus 22 UPU S10 country codes.",
      },
      {
        title: "Six pluggable tracking engines ($0-first architecture)",
        body: "TrackerService talks to a uniform TrackingProvider interface with six adapters: Free Live Direct (keyless Japan Post HTML parser + Cainiao cross-border JSON parser + optional free DHL Developer key + 1-tap official carrier links), WhereParcel (free 1,000 trackings/month across ~200 couriers), 17TRACK, Ship24, TrackingMore (with webhook ingestion) and a built-in Global Simulator for instant milestone walkthroughs.",
      },
      {
        title: "Milestone classifier & noise-filtered alert inbox",
        body: "milestoneClassifier.ts inspects every raw courier event and assigns a normalized stage (ordered, transit, customs, out for delivery, delivered, exception) plus an importance tier (critical, important, minor). Routine sorting-hub scans stay out of push alerts by default while customs holds, international arrivals, out-for-delivery scans and delivery exceptions trigger item-named notifications.",
      },
      {
        title: "Dual-storage full-stack backend on Vercel ($0 stack)",
        body: "An Express + TypeScript API validated with Zod automatically selects PostgreSQL (Neon serverless) when DATABASE_URL is present and falls back to Node's built-in SQLite locally — zero native C++ build toolchains required. Deployed as a single Vercel project serving the Expo Web bundle from CDN and /api/* as a serverless function, paired with Vercel Cron and an optional 30-minute GitHub Actions poller.",
      },
      {
        title: "Single React Native + Expo codebase for Android APK & Web",
        body: "Expo 58 + Expo Router powers both the installable Android APK (built via EAS with real Expo push notifications and custom adaptive icon) and the responsive web app — featuring the What's Coming dashboard, inline item editing, mute/archive controls, 1-tap AWB copy and an interactive milestone simulator.",
      },
    ],
    decision: {
      title: "Make $0 live tracking and noise filtering the default, not paid tiers",
      body: [
        "Building a parcel tracker around a paid aggregator API is the fast shortcut — and the fastest way to build an app nobody keeps running for their own orders. TrackMyHappiness flips the integration order: Free Live Direct is the zero-config default, combining direct keyless parsing for Japan Post and Cainiao with pre-filled official courier links for CAPTCHA-gated sites, while automatically upgrading to WhereParcel's free 1,000/month tier or enterprise webhooks the moment a key is added in Settings.",
        "The same discipline applies to storage and notifications: switching seamlessly between built-in Node SQLite (local dev) and Neon PostgreSQL (Vercel serverless) keeps the whole stack runnable locally with one command and hostable at $0, while strict milestone classification ensures every push notification earns the interruption.",
      ],
    },
    result: [
      "A live, end-to-end personal product shipped across Android APK (Expo EAS) and Vercel Web — backed by automated backend tests, clean TypeScript checks on both mobile and server, and zero recurring infrastructure cost.",
      "It sits at the top of THE RANGE because it combines product craft (item-first UX, zero-friction Smart Paste) with pragmatic systems engineering (pluggable providers, dual SQLite/Postgres persistence, and serverless background polling).",
    ],
    facts: [
      ["Platforms", "Android APK (Expo EAS) · Expo Web (Vercel CDN) · iOS (Expo Go)"],
      ["Tracking engines", "6 pluggable adapters — Free Live Direct ($0), WhereParcel (1K/mo free), 17TRACK, Ship24, TrackingMore, Simulator"],
      ["Carrier detection", "22+ global & Indian couriers + UPU S10 across 22 countries"],
      ["Smart Paste", "31 merchants · 10 item categories · scored AWB extraction"],
      ["Persistence & polling", "PostgreSQL (Neon) or built-in Node SQLite · Vercel Cron + 30-min GitHub Actions poller"],
      ["Stack", "React Native · Expo 58 · Expo Router · TypeScript · Express · PostgreSQL · SQLite · Zod"],
    ],
    links: [
      { label: "Open live app", href: "https://track-my-happiness.vercel.app" },
      { label: "Source on GitHub", href: "https://github.com/Shreyanskumarsingh20/TrackMyHappiness" },
    ],
    status: "Live on Vercel (Web) and installable Android APK via Expo EAS. Open source on GitHub.",
    keywords: [
      "TrackMyHappiness",
      "global parcel tracker",
      "React Native Expo parcel tracker",
      "AWB carrier auto-detection",
      "Smart Paste SMS parser",
      "full-stack Expo Vercel Postgres",
    ],
    updated: "2026-11-26",
  },
  {
    slug: "sarthi-rag-banking-copilot",
    title: "Sarthi — RAG Relationship-Manager Copilot for Banking",
    description:
      "Sarthi, by Shreyansh Kumar Singh: an AI relationship-manager copilot for banking — RAG, grounded chat, and a published P0–P3 security self-audit.",
    h1: "Sarthi: an AI relationship-manager copilot for banking",
    question: "How should a RAG copilot for banking be structured — and audited?",
    tldr:
      "Sarthi is an AI copilot for bank relationship managers: twelve modules — Customer 360, risk, loans, lead scoring, a policy-grounded chat assistant, document intelligence — over a synthetic customer book. Its most useful artefact is the security audit Shreyansh wrote against his own build, graded P0 to P3 with the worst finding first, followed by the fixes.",
    problem: [
      "A relationship manager's day is spread across a dozen systems: the customer's accounts and transactions, credit risk, loan products, government schemes, policy circulars and KYC documents. The questions they actually ask — is this customer drifting into risk, which loan fits, what does the policy say — need all of that at once, in plain language.",
      "Sarthi started as a hackathon brief: build that copilot. The harder brief Shreyansh set himself was to make it honest about where AI helps, where it guesses, and where the system itself is unsafe.",
    ],
    built: [
      {
        title: "Twelve modules on one customer book",
        body: "Customer 360, Financial Health Score (six weighted factors), Risk Prediction, Loan Recommendation with EMI estimates, Lead Qualification, an explainability view, a policy knowledge base, RM Chat, Next Best Action, a government-scheme matcher, Document Intelligence (classification, entity extraction and compliance flags) and an analytics dashboard — over a seeded, synthetic dataset of 24 customers, 16 leads, policies, schemes and loan products, so no real customer data is ever involved.",
      },
      {
        title: "Grounded chat, not a free-floating chatbot",
        body: "RM Chat answers with the selected customer's context and the policy corpus in the prompt, so responses cite the bank's own policies (e.g. 'POL-003') instead of general knowledge. It runs on Groq (Llama 3.3 70B) and tells the user plainly when no model key is configured rather than pretending a fallback works.",
      },
      {
        title: "A pipeline split so stages fail alone",
        body: "Shreyansh's design keeps embedding, storage, retrieval and generation as separate modules, each inspectable and replaceable on its own — so a weak retrieval step can't hide behind a fluent answer.",
      },
      {
        title: "Next.js 16 and TypeScript end to end",
        body: "An API route behind each module, Groq and Gemini for models, and seeded data held in memory for the prototype — with the move to a real database written down as the next step rather than implied.",
      },
    ],
    decision: {
      title: "Publish the audit instead of quietly patching it",
      body: [
        "Once the demo worked, Shreyansh reviewed it as an outsider would and wrote the result down: twenty findings, graded P0 (security) to P3 (polish), worst first. P0 #1: no authentication on any endpoint, and sequential customer IDs (CUST-1001…CUST-1024) — the whole book scrapeable with a for-loop. P0 #2: the chat API accepted a caller-supplied 'system' role in its history — a full prompt-injection override. P0 #3: no rate limit in front of a paid LLM API.",
        "The decision was to keep that document in the repository, alongside the fixes — role whitelisting and a ten-turn cap on chat history, zod validation on every POST route, response checks in every client fetch, a per-IP rate limiter with a stricter cap on chat, an optional API gate token, and security headers — and to state plainly what was deliberately deferred: real per-user authorization and a move off in-memory data, both unnecessary for a synthetic-data prototype but essential before real customers.",
      ],
    },
    result: [
      "A working twelve-module copilot, and a written record that separates a hackathon build from something you could put in front of real customer data. Every P0–P3 finding was addressed except the two deferred items, which are named as such.",
      "It's the clearest example on this site of how Shreyansh treats AI systems: the model sits inside the loop, and the system around it is audited like any other code.",
    ],
    facts: [
      ["Modules", "12"],
      ["Audit findings", "20, graded P0–P3"],
      ["Highest severity", "P0 — self-reported"],
      ["Data", "Synthetic only — no real PII"],
      ["Stack", "Next.js 16 · TypeScript · Prisma · Supabase · Groq · Gemini"],
    ],
    status: "Independent hackathon project. Source available on request.",
    keywords: ["RAG copilot for banking", "AI relationship manager", "LLM security audit", "prompt injection", "Next.js RAG"],
    updated: U,
  },
  {
    slug: "nythera-ai-penetration-testing-agent",
    title: "Nythera — Autonomous Pentest Agent That Validates Findings",
    description:
      "Nythera: an open-source autonomous pentest platform by Shreyansh Kumar Singh that validates every finding with evidence before reporting it.",
    h1: "Nythera: autonomous penetration testing that proves every finding",
    question: "How do autonomous penetration-testing tools avoid reporting false positives?",
    tldr:
      "Nythera avoids false positives by refusing to report anything it can't prove: every active finding needs physical evidence — a database error signature, an unencoded reflected payload, real command output, a file signature, or evaluated template math — or it's discarded, not downgraded. It's an open-source, MIT-licensed scanner for in-house web applications, with internal-network scanning switched off by default.",
    problem: [
      "Automated scanners are noisy. A report with forty 'possible' findings teaches a team to ignore the report — and the one real vulnerability goes with it. At the same time, the most useful place to scan is the one most scanners can't reach: behind the login, on internal hosts.",
    ],
    built: [
      {
        title: "A seven-phase, PTES-style workflow",
        body: "Reconnaissance (headers, cookies, TLS, tech disclosure) → attack-surface mapping (an in-scope crawler for endpoints, forms and parameters, plus content discovery) → API import (OpenAPI/Swagger and GraphQL introspection) → active exploitation → access-control testing (authenticated vs anonymous) → an optional LLM agent deep-dive → reporting with OWASP and CWE mapping.",
      },
      {
        title: "Nine validated vulnerability classes",
        body: "SQL injection (error signatures + boolean inference), reflected XSS, OS command injection, path traversal / LFI, server-side template injection, open redirect, broken access control, GraphQL introspection exposure, and security misconfiguration — each confirmed by its own evidence signature.",
      },
      {
        title: "Built for in-house applications",
        body: "Authenticated scanning (Bearer, cookie, custom headers, HTTP Basic), self-signed TLS, host-locked scope with include/exclude rules and a request rate limiter. A live FastAPI dashboard streams phases and findings over Server-Sent Events; a headless CLI exits with code 2 when a finding meets a severity threshold, so it can gate a CI/CD pipeline.",
      },
    ],
    decision: {
      title: "Make the dangerous capability opt-in",
      body: [
        "Scanning localhost, private IP ranges and internal hosts is exactly what makes Nythera useful for in-house testing — and exactly what makes it dangerous if it's pointed somewhere it shouldn't be. So internal mode is off by default and has to be switched on explicitly; requests stay host-scoped; private hosts are refused unless internal mode is on; and every scan requires an authorization confirmation first.",
        "The same principle governs the LLM agent: it's an optional phase that reasons about the target and probes further, never a replacement for the validated checks underneath it.",
      ],
    },
    result: [
      "Reports a team can act on: deduplicated findings with severity, evidence, remediation and OWASP/CWE mapping, exportable as HTML or JSON — and a CI gate that fails a build only on proven issues.",
    ],
    facts: [
      ["Vulnerability classes", "9, all validated"],
      ["Workflow phases", "7 (PTES-style)"],
      ["Internal-network mode", "Off by default"],
      ["CI gate", "Exit code 2 at/above --fail-on severity"],
      ["Stack", "Python · FastAPI · async HTTP · SSE · optional LLM agent · Docker"],
      ["License", "MIT"],
    ],
    links: [{ label: "Source on GitHub", href: "https://github.com/Shreyanskumarsingh20/Nythera" }],
    status: "Open source. Authorized testing only.",
    keywords: ["autonomous penetration testing", "AI pentest agent", "validated findings", "false positives", "open-source security scanner"],
    updated: U,
  },
  {
    slug: "hallogenai-multi-agent-bug-fix-verification",
    title: "HallogenAI — Multi-Agent QA That Verifies Bug Fixes",
    description:
      "HallogenAI, by Shreyansh Kumar Singh: eight AI agents that re-verify bugs against the live app and mark them fixed only on captured evidence.",
    h1: "HallogenAI: verifying bug fixes by evidence, not by commit",
    question: "How can an AI agent verify that a bug is actually fixed rather than trusting the commit log?",
    tldr:
      "HallogenAI re-tests each reported bug against the running application and marks it fixed only when the observed behavior, captured as evidence, says so. Eight specialized agents split the work — taking in the report, understanding it, automating the reproduction, collecting evidence and writing the verdict — and the governing rule is simple: never guess.",
    problem: [
      "In most teams a bug is 'fixed' when someone pushes a commit and closes the ticket. Whether the behavior actually changed in the QA environment is assumed, not checked — and regressions slip through on exactly that assumption.",
    ],
    built: [
      {
        title: "A five-stage verification pipeline",
        body: "Intake → Understand → Automate → Evidence → Report. Eight specialized agents divide the stages so each one does a narrow job well, instead of one general agent improvising the whole thing.",
      },
      {
        title: "Real browsers, typed data",
        body: "Playwright drives the application the way a tester would; FastAPI serves the system; Pydantic v2 and SQLAlchemy keep every report, step and verdict typed and stored; Groq provides the models. It works across two automation platforms.",
      },
    ],
    decision: {
      title: "Evidence outranks the commit log",
      body: [
        "The tempting shortcut is to let an agent read the diff and decide the fix 'looks right'. HallogenAI deliberately ignores that signal. A bug is marked fixed only when its behavior in the QA environment — reproduced, observed and captured — shows the defect is gone. If the evidence can't be produced, the verdict isn't 'probably fixed'; it's not verified.",
      ],
    },
    result: [
      "Bug status that reflects what the application actually does, with the evidence attached — the same 'prove it' standard Nythera applies to security findings, applied to QA.",
    ],
    facts: [
      ["Specialized agents", "8"],
      ["Pipeline", "Intake → Understand → Automate → Evidence → Report"],
      ["Automation platforms", "2"],
      ["Stack", "Python · FastAPI · Playwright · Pydantic v2 · SQLAlchemy · Groq"],
    ],
    status: "Private repository — details available on request.",
    keywords: ["multi-agent QA", "bug fix verification", "AI agents Playwright", "QA automation"],
    updated: U,
  },
  {
    slug: "bookverse-ai-book-summaries",
    title: "BookVerse AI — Book Summaries That Run Without an API Key",
    description:
      "BookVerse AI by Shreyansh Kumar Singh turns any book into a study guide and tutor — and keeps working with no API key via graceful fallbacks.",
    h1: "BookVerse AI: step inside any book — even with no API key",
    question: "How can an AI book-summary app keep working when no API key is available?",
    tldr:
      "BookVerse AI keeps working without an API key by treating the model as optional: with no provider configured it serves grounded, structured previews from an offline path, and when a configured model or database is slow or down, timeouts and a circuit breaker drop it to the fallback instead of hanging. Configure Groq, OpenAI, Gemini or a local Ollama and the same app generates full study guides.",
    problem: [
      "Most AI demos are a single API call wrapped in a UI — remove the key, or let the provider stall, and the whole product is a spinner. A study tool has to be dependable before it can be clever.",
    ],
    built: [
      {
        title: "A study guide from a title",
        body: "Enter a book and get a structured summary, chapter breakdown, key lessons, a timeline, a radial mind map, a character map and an AI tutor grounded in the book's content. Ten public-domain books are seeded and served instantly; summaries are paraphrased and transformative, never reproduced text.",
      },
      {
        title: "Provider-agnostic AI layer",
        body: "One provider interface over Groq, OpenAI, Gemini, any OpenAI-compatible endpoint, or local Ollama. A status badge turns green only when the configured model is actually reachable — verified against the provider's model list, not just the presence of a key.",
      },
      {
        title: "Untrusted model output, validated",
        body: "Generated JSON is extracted from prose, then normalised with zod: every field has a fallback, strings and arrays are clamped, and the mind map is repaired so it always has exactly one root. Results are cached so a book is generated once.",
      },
    ],
    decision: {
      title: "Degrade honestly instead of failing hard",
      body: [
        "Every external dependency — hosted database, remote model, session refresh — is wrapped in a timeout and a circuit breaker. A dead Supabase costs about two slow requests per 30-second window and then nothing, because the circuit opens after two consecutive failures and calls go straight to the local SQLite fallback.",
        "The same rule shapes the UI: when the app is running on its offline path it says so, with a badge, rather than passing previews off as model output.",
      ],
    },
    result: [
      "A Next.js 16 app that runs fully on first `npm run dev` — embedded SQLite, offline AI previews, a localStorage shelf — and scales up to hosted models, Supabase persistence and accounts by adding environment variables, with rate limiting, request-scoped logging and Vitest and Playwright test suites along the way.",
    ],
    facts: [
      ["API keys required", "0"],
      ["Model paths", "Groq · OpenAI · Gemini · Ollama (+ offline)"],
      ["Circuit breaker", "Opens after 2 failures, for 30 s"],
      ["Seed library", "10 public-domain books"],
      ["Stack", "Next.js 16 · TypeScript · Tailwind · zod · SQLite · Supabase · Vitest · Playwright"],
    ],
    links: [{ label: "Source on GitHub", href: "https://github.com/Shreyanskumarsingh20/BookVerseAi" }],
    status: "Source available on GitHub (proprietary license).",
    keywords: ["AI book summary app", "graceful degradation", "LLM fallback", "Ollama", "circuit breaker"],
    updated: U,
  },
  {
    slug: "antarang-3d-art-museum-react-three-fiber",
    title: "Antarang — Walkable 3D Art Museum in React Three Fiber",
    description:
      "Antarang: a walkable 3D museum in React Three Fiber by Shreyansh Kumar Singh, placing Indian art on the world timeline with verified Wikimedia data.",
    h1: "Antarang: a walkable 3D museum of Indian and world art",
    question: "How do you build a walkable 3D museum on the web with React Three Fiber?",
    tldr:
      "Antarang is a walkable first-person museum in the browser, built with React Three Fiber: a zoomable time-river puts Indian art (below the axis) and world art (above it) on one shared timeline, and gold markers open era-specific 3D galleries you walk through with WASD and mouse-look. Every artwork and fact comes from Wikipedia and Wikimedia Commons — nothing is invented.",
    problem: [
      "Indian art history usually appears in world-art timelines as a footnote. Antarang's premise is that it belongs on the same axis — Indus Valley to the Progressive Artists' Group alongside the Renaissance to Modernism — and that the way to feel that is to walk through it.",
    ],
    built: [
      {
        title: "A time-river, then a museum",
        body: "A horizontal, drag-to-pan, zoomable timeline: World above, India below, 24 periods, 30+ artists and 25 public-domain artworks in the verified catalogue. Gold pulsing dots are walkable museums; any artwork opens a zoom-and-pan inspect view with its story, significance and sources.",
      },
      {
        title: "Era-specific 3D galleries",
        body: "Sandstone temple halls with pillars for Indian dynasties, a warm salon for Old Masters, a white cube for the moderns — with PBR materials, a reflective floor, per-artwork spotlights, soft shadows, bloom and ACES tone mapping, plus a guided auto-tour that flies the camera to each work.",
      },
      {
        title: "Data you can trust",
        body: "A seed script resolves each artwork's canonical image, licence and credit from the Wikimedia Commons API into Neon Postgres (via Drizzle); without a database the app runs from the bundled verified catalogue.",
      },
    ],
    decision: {
      title: "Fix jitter, not frame rate",
      body: [
        "The gallery felt jittery, and the instinct is to chase frames per second. The bigger win was elsewhere: the centre-screen focus raycast — the check that decides which artwork you're looking at — ran every frame. Throttling it to roughly ten times a second improved perceived smoothness more than any frame-rate tuning did.",
        "The same performance thinking runs through the build: an adaptive device-pixel-ratio capped at 1.8 with a performance monitor to hold 60 fps on weaker GPUs, the 3D code split out of the initial bundle, and dust motes and head-bob that switch off under reduced-motion settings.",
      ],
    },
    result: [
      "A museum that treats Indian art as a first-class citizen of art history, built on a single permitted data source — and where copyright forbids a reproduction, a modern artist appears as a biography node rather than an invented image.",
    ],
    facts: [
      ["Periods", "24"],
      ["Artists", "30+"],
      ["Data source", "Wikipedia / Wikimedia Commons only"],
      ["Target", "60 fps in-gallery"],
      ["Stack", "Next.js · React Three Fiber · Three.js · drei · postprocessing · Zustand · Drizzle · Neon"],
    ],
    links: [{ label: "Source on GitHub", href: "https://github.com/Shreyanskumarsingh20/3dIndianmusem" }],
    status: "Source available on GitHub.",
    keywords: ["walkable 3D museum", "React Three Fiber", "3D art gallery Three.js", "Indian art history", "raycast throttling"],
    updated: U,
  },
  {
    slug: "the-evolution-physics-simulators",
    title: "The Evolution — Four Zero-Dependency Physics Simulators",
    description:
      "The Evolution by Shreyansh Kumar Singh: four zero-dependency physics simulators, one HTML file each — including AEON, built on published models.",
    h1: "The Evolution: four physics simulators, one HTML file each",
    question: "Why does blast damage radius scale with the cube root of yield?",
    tldr:
      "Blast radius scales with the cube root of yield because the energy of a blast fills a volume, and volume grows with the cube of distance — so a thousandfold bigger explosion reaches only about ten times further (Hopkinson–Cranz scaling). AEON, one of The Evolution's four simulators, is built on exactly that law, verified against published reference figures.",
    problem: [
      "Some things are too large, too fast, too slow or too violent for intuition to hold — the effects of a weapon, the life of a universe, evolution itself. The Evolution's premise: model them, animate them on a timeline, and let a non-expert feel the scale.",
    ],
    built: [
      {
        title: "Four simulators, no dependencies",
        body: "AEON (weapons consequences), COSMOS (the life and death of a universe), GENLIFE (organisms with genomes and neural brains, speciating under selection) and GENESIS (a particle-and-gravity sandbox). Each is one HTML file — no build step, no server, no network access — about 5,000 lines across the four.",
      },
      {
        title: "AEON: every zone from a published model",
        body: "Air blast via Hopkinson–Cranz cube-root scaling from Glasstone & Dolan; thermal fluence with atmospheric attenuation; prompt radiation; a Lagrangian fallout plume after WSEG-10 with Way–Wigner t^-1.2 decay; cratering and seismic magnitude; Kinney & Graham for conventional explosives; Karzas & Latter for EMP; OTA casualty curves. Terrain shadows the blast; a logarithmic timeline runs from 0.1 ms to 48 hours.",
      },
    ],
    decision: {
      title: "Test the physics like code",
      body: [
        "A simulator that draws for effect is easy; one that is right is not. AEON ships with 85 physics checks against published reference values — the cube-root law to 1e-9, the 1 Mt 5 psi radius at 7.00 km, optimum burst height 178 m at 1 kt — plus a headless smoke test that runs the real renderer through 210 scenarios (3,682 frames, 84,262 draw calls) against a canvas mock that throws on anything a browser would reject.",
        "Scope is a decision too: AEON models consequences only — no weapon design, construction or targeting information — and states that its casualty figures are upper-bound estimates with wide error bars.",
      ],
    },
    result: [
      "Four simulators that open in any browser and run offline, with numbers that trace to sources. AEON's yield slider spans seven orders of magnitude, and the cube-root law is why one exponent can cover them all.",
    ],
    facts: [
      ["Simulators", "4"],
      ["Lines", "≈5,000 total"],
      ["Dependencies", "0"],
      ["AEON physics checks", "85 against published figures"],
      ["Smoke test", "210 scenarios · 3,682 frames"],
    ],
    links: [
      { label: "Source on GitHub", href: "https://github.com/Shreyanskumarsingh20/THE_EVOLUTION" },
      { label: "Run AEON in the browser", href: "/sims/aeon.html" },
    ],
    status: "Open source. Runs offline.",
    keywords: ["cube root scaling blast radius", "physics simulation JavaScript", "zero-dependency canvas simulation", "Hopkinson-Cranz"],
    updated: U,
  },
  {
    slug: "collectors-pulse-ai-newsroom",
    title: "The Collector's Pulse — AI-Curated Newsroom in Next.js",
    description:
      "The Collector's Pulse by Shreyansh Kumar Singh: an AI-curated daily newsroom for cards, figures and watches — Next.js 16, Gemini and Supabase.",
    h1: "The Collector's Pulse: an AI-curated newsroom for collectors",
    question: "How do you build an AI-curated news site that stays fresh and doesn't break?",
    tldr:
      "The Collector's Pulse is a daily newsroom for collectors of trading cards, anime figures and luxury watches: it ingests live news, uses Gemini to classify stories and write article bodies, and publishes them through Supabase — with a fallback chain from database to cached live feed to sample data so the site never renders empty.",
    problem: [
      "Collecting communities live on news — releases, drops, auctions — scattered across feeds, forums and retailer pages. A single daily front page for three very different collecting worlds needs fresh content, and a design that lets each world feel like itself.",
    ],
    built: [
      {
        title: "Ingestion and AI processing",
        body: "Live Google News RSS for each category, a Reddit scraper, and a Gemini processor that classifies stories and writes article bodies; ingestion runs from a cron endpoint and a background worker. Pages read published rows from Supabase first, then a cached live feed (90 s), then sample data.",
      },
      {
        title: "An image pipeline that rejects junk",
        body: "Each story's image is resolved from the feed, then the page's og:image or largest content image, then a category fallback — rejecting interstitial logos, and serving remote URLs on Vercel where the disk is read-only.",
      },
      {
        title: "A hub, a newsroom and article pages",
        body: "An art-driven front door, a filterable newsroom with a top story and trending sidebar, and long-form article pages with related stories and source links, in light and dark themes.",
      },
    ],
    decision: {
      title: "Write the design system before the interface",
      body: [
        "Three collecting worlds could easily average into mud. Instead the design system was written first, giving each category a distinct, non-overlapping job — trading cards in blue, figures in violet, watches in gold — over a dark obsidian base with ember accents, Cormorant, Space Grotesk and Inter, and motion tokens for the living backgrounds.",
      ],
    },
    result: [
      "A Next.js 16 newsroom with six specification documents behind it, a 30-day freshness filter on what counts as news, and an architecture that degrades to a working page at every layer.",
    ],
    facts: [
      ["Collecting worlds", "3"],
      ["Freshness filter", "30 days"],
      ["Spec documents", "6"],
      ["Stack", "Next.js 16 · React 19 · TypeScript · Tailwind v4 · Supabase · Gemini"],
    ],
    links: [{ label: "Source on GitHub", href: "https://github.com/Shreyanskumarsingh20/the-collectors-pulse" }],
    status: "Source available on GitHub.",
    keywords: ["AI news site Next.js", "Gemini content pipeline", "AI-curated newsroom", "design system"],
    updated: U,
  },
  {
    slug: "vaultiq-dotnet-angular-clean-architecture",
    title: "VaultIQ — ASP.NET Core 8 + Angular 18 Clean Architecture",
    description:
      "VaultIQ by Shreyansh Kumar Singh: an AI startup-idea generator on ASP.NET Core 8 Clean Architecture with an Angular 18 Signals front end.",
    h1: "VaultIQ: ASP.NET Core 8 and Angular 18 in Clean Architecture",
    question: "What does a Clean Architecture project with ASP.NET Core 8 and Angular 18 Signals look like?",
    tldr:
      "VaultIQ is an AI startup-idea generator laid out the way enterprise .NET teams build to last: an ASP.NET Core 8 Web API in four Clean Architecture layers with EF Core and SQL Server, and an Angular 18 front end built from standalone components with Signals for state.",
    problem: [
      "Prototypes get rewritten the moment a second client arrives. VaultIQ is the enterprise half of the range: a deliberately small product built with the structure a real .NET + Angular team would use, so it could survive that second client.",
    ],
    built: [
      {
        title: "Back end: four layers",
        body: "An ASP.NET Core 8 Web API split into four Clean Architecture layers, with EF Core over SQL Server (run locally in Docker), so business rules don't depend on the database or the web framework.",
      },
      {
        title: "Front end: Angular 18 with Signals",
        body: "Standalone components and Signals instead of NgModules and ad-hoc subscriptions, and a landing page in the product's own violet-and-pink brand.",
      },
    ],
    decision: {
      title: "Structure first, even for a small product",
      body: [
        "Clean Architecture costs more files on day one. The trade is that each layer can be tested and replaced on its own — the same reasoning behind Sarthi's separately testable pipeline stages, applied to a conventional enterprise stack. It mirrors how Shreyansh builds production systems at RamanByte: the API contract and the schema first, then the client that consumes them.",
      ],
    },
    result: [
      "A .NET 8 and Angular 18 codebase that shows the enterprise patterns hiring teams look for — layering, separation of concerns, Signals — in a product small enough to read in an afternoon.",
    ],
    facts: [
      ["Clean Architecture layers", "4"],
      [".NET", "8"],
      ["Angular", "18 (standalone + Signals)"],
      ["Stack", "C# · ASP.NET Core 8 · EF Core · SQL Server · Docker · Angular 18"],
    ],
    links: [{ label: "Source on GitHub", href: "https://github.com/Shreyanskumarsingh20/vaultIQ" }],
    status: "Source available on GitHub.",
    keywords: ["ASP.NET Core 8 Clean Architecture", "Angular 18 Signals", ".NET Angular full-stack", "EF Core SQL Server"],
    updated: U,
  },
  {
    slug: "revuelto-scroll-canvas-animation",
    title: "Revuelto: Assembled — Scroll-Driven Canvas Animation",
    description:
      "Revuelto: Assembled by Shreyansh Kumar Singh — a car that assembles as you scroll: 110 WebP frames scrubbed on a canvas, on a 5.5 MB page.",
    h1: "Revuelto: Assembled — a car that builds itself as you scroll",
    question: "Is a canvas image sequence better than a video element for scroll-driven product animation?",
    tldr:
      "For scroll-scrubbed product animation, a canvas image sequence beats a <video> element: each scroll position maps to an exact frame that can be drawn instantly in either direction, while seeking a compressed video backwards is slow and imprecise. Revuelto: Assembled scrubs 110 WebP frames of a Lamborghini Revuelto on a canvas — scroll down and it assembles, scroll up and it comes apart — on a 5.5 MB page.",
    problem: [
      "Apple-style product pages tie animation to the scroll bar. The obvious implementations — scrubbing a video, or rebuilding the object in 3D — tend to stutter when scrolled backwards or cost far more than the effect is worth.",
    ],
    built: [
      {
        title: "A frame sequence on a canvas",
        body: "A locked-off clip exported as 110 WebP frames and drawn to a Canvas 2D element according to scroll progress, with Lenis smoothing the scroll and GSAP sequencing the story beats: the exploded intro, mid-assembly, the reveal and the specification section.",
      },
    ],
    decision: {
      title: "Drop Three.js for a canvas",
      body: [
        "A real-time 3D model was the obvious choice and the expensive one. A pre-rendered frame sequence gives photographic quality, deterministic frames in both scroll directions, and a predictable budget — the whole page weighs 5.5 MB — so Three.js and React Three Fiber were dropped in favour of a canvas.",
      ],
    },
    result: [
      "A scroll-driven teardown that runs smoothly forwards and backwards, built in Next.js 16 and React 19 with Tailwind v4 — the motion end of the range.",
    ],
    facts: [
      ["Frames", "110 WebP, scrubbed live"],
      ["Page weight", "5.5 MB"],
      ["3D libraries", "0 — dropped for canvas"],
      ["Stack", "Next.js 16 · React 19 · Canvas 2D · Lenis · GSAP · Tailwind v4"],
    ],
    links: [{ label: "Open the live teardown", href: "/sims/revuelto.html" }],
    status: "Private repository — live demo above.",
    keywords: ["scroll-driven canvas animation", "image sequence vs video", "Apple-style scroll animation", "Lenis GSAP"],
    updated: U,
  },
];

export const caseStudyBySlug = (slug: string) => CASE_STUDIES.find((c) => c.slug === slug);
