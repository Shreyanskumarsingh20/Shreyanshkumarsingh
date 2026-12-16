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

export type CaseStudy = {
  slug: string;
  /** <title> — ~50–65 chars, primary phrase first */
  title: string;
  description: string;
  /** visible H1 */
  h1: string;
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
