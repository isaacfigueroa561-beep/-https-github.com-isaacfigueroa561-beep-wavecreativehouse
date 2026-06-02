/* global window */
// ============================================================================
// PROJECT DATA — voice: first-person Isaac (per design system)
// ============================================================================

const PROJECTS = [
  {
    id: "chino-club",
    index: "06",
    label: "BRANDING & EVENT",
    client: "Chino Club",
    title: "An Argentine club night that booked itself out.",
    subtitle:
      "Brand and event identity for a Buenos Aires underground night where Argentine tango meets downtown energy.",
    color: "coral",
    tags: ["BRAND", "POSTERS", "SOCIAL"],
    year: "2024",
    scope: "Brand Identity · Event Posters · Social Content",
    feature: true,
    mockup: "chino",
    challenge:
      "Chino Club needed to build buzz for their first event in Buenos Aires with zero existing brand equity and a two-week runway. The promoter had a clear vibe — Argentine tango and cumbia meets downtown — but no visual language to match it.",
    approach:
      "We built a raw, typographic identity in 48 hours: bold condensed type, high-contrast red and cream, and a mark that felt like a vintage Buenos Aires record sleeve. From there, a poster system and Instagram template set that could be updated show-by-show without losing coherence.",
    deliverables: [
      "Primary logo mark and wordmark",
      "Brand color palette and type spec",
      "Event poster — A2 and digital",
      "Instagram grid template (6-panel)",
      "Story templates (3 variants)",
      "Ticket link graphic and event header",
    ],
    results: [
      { stat: "Sold out", label: "First event, 180-cap venue" },
      { stat: "4.2k", label: "Instagram followers in 3 weeks" },
      { stat: "3", label: "Venues reached out after the drop" },
    ],
    testimonial: {
      quote:
        "Isaac made us look like a brand we hadn't earned yet, then dared us to live up to it.",
      name: "Carlos M.",
      role: "Founder · Chino Club",
    },
    nextId: "valley-ranch",
  },
  {
    id: "valley-ranch",
    index: "05",
    label: "IDENTITY & WEB",
    client: "Valley Ranch",
    title: "A Texas builder that finally looked the part.",
    subtitle:
      "Complete rebrand and website for a second-generation custom home builder in the Texas Hill Country.",
    color: "cobalt",
    tags: ["BRAND", "WEBSITE"],
    year: "2024",
    scope: "Brand Identity · Marketing Website · Print Collateral",
    mockup: "valley",
    challenge:
      "Valley Ranch had 18 years of craftsmanship and a logo from 2006 that looked like a clip-art ranch gate. Their competitors — volume builders — were investing in slick marketing. VRB needed to compete without losing the family-operated identity that actually made them different.",
    approach:
      "We leaned into the generational story: a mark inspired by old Texas cattle brands, an earthy-but-elevated palette, and copy that put the family's name and face front and center. The website was built to convert — three clear CTAs, a project gallery, and testimonials sorted by neighborhood. Shipped in six weeks.",
    deliverables: [
      "Logo mark, wordmark, and badge variants",
      "Full brand guidelines (24 pages)",
      "6-page marketing website (Webflow)",
      "Business cards and letterhead",
      "Job-site signage spec",
      "Email signature template",
    ],
    results: [
      { stat: "+340%", label: "Website traffic in 60 days" },
      { stat: "2×", label: "Quote requests vs. previous quarter" },
      { stat: "Top 3", label: "Local search for custom homes" },
    ],
    testimonial: {
      quote:
        "He understood what 18 years of craftsmanship looks like before I finished my first sentence.",
      name: "Travis H.",
      role: "Owner · Valley Ranch",
    },
    nextId: "powr",
  },
  {
    id: "powr",
    index: "04",
    label: "CAMPAIGN",
    client: "POWR",
    title: "A launch campaign that doubled signups in six weeks.",
    subtitle:
      "Digital ad campaign and motion content for a SaaS productivity tool entering a crowded market.",
    color: "butter",
    tags: ["CAMPAIGN", "VIDEO"],
    year: "2024",
    scope: "Campaign Strategy · Motion · Ad Creative · Landing Page",
    mockup: "powr",
    challenge:
      "POWR was launching a new feature tier into a market flooded with productivity tools. Their ad creative blended into the feed, cost-per-click was high, conversion low. They needed a campaign that stopped the scroll.",
    approach:
      "We stripped back the brand language and built something more direct: loud yellow and black, oversized stats, motion under 6 seconds. Three ad concepts ran in parallel — we read the data, doubled down on the winner, and pushed it across Meta and LinkedIn.",
    deliverables: [
      "3 ad concept directions (static + motion)",
      "12 ad variants across 1:1, 9:16, 16:9",
      "Motion graphics — 3s and 6s cuts",
      "Rewritten landing page copy",
      "Landing layout (Figma handoff)",
      "Performance report at week 3",
    ],
    results: [
      { stat: "2.1×", label: "Signups vs. pre-campaign baseline" },
      { stat: "−38%", label: "Cost per acquisition" },
      { stat: "6.4%", label: "Top-performing ad CTR (avg: 0.9%)" },
    ],
    testimonial: {
      quote: "The CTR data basically paid for the project in week three.",
      name: "Marketing Lead",
      role: "POWR",
    },
    nextId: "instinto",
  },
  {
    id: "instinto",
    index: "03",
    label: "PACKAGING",
    client: "Instinto",
    title: "Packaging that sold itself off the shelf.",
    subtitle:
      "Brand identity and product packaging for a small-batch hot sauce brand launching in specialty grocery.",
    color: "ink",
    tags: ["PACKAGING", "PRINT"],
    year: "2023",
    scope: "Brand Identity · Packaging · Print Production",
    mockup: "instinto",
    challenge:
      "Instinto was a husband-and-wife operation making genuinely excellent hot sauce — but their label looked homemade in a bad way. They were getting into a regional specialty chain and needed packaging that could compete on a shelf next to established brands.",
    approach:
      "We anchored the identity in the word itself: Instinto — instinct. Raw, animal, intuitive. A bold monochrome mark with hand-drawn heat indicators, offset-printed on kraft stock with a spot UV coat. Three SKUs, unified system, production-ready in four weeks.",
    deliverables: [
      "Primary brand mark and wordmark",
      "Label design — 3 SKU variants",
      "Print-ready files (CMYK + spot UV)",
      "Production oversight and vendor liaison",
      "Brand standards mini-guide (8 pages)",
      "Social profile assets",
    ],
    results: [
      { stat: "3 SKUs", label: "Picked up on first regional order" },
      { stat: "Sold out", label: "First production run in 11 weeks" },
      { stat: "Featured", label: "In two food publications post-launch" },
    ],
    testimonial: {
      quote:
        "The packaging was the reason the buyer took the meeting. Worth every penny.",
      name: "Elena + Marco",
      role: "Founders · Instinto",
    },
    nextId: "croissant",
  },
  {
    id: "croissant",
    index: "02",
    label: "SOCIAL",
    client: "Croissant Co.",
    title: "Twelve weeks, 38 posts, one new voice.",
    subtitle:
      "Social content strategy and production for a Las Vegas café finding its visual identity mid-growth.",
    color: "cream",
    tags: ["SOCIAL", "CONTENT"],
    year: "2023",
    scope: "Strategy · Photography Direction · Copywriting · Scheduling",
    mockup: "croissant",
    challenge:
      "Croissant Co. had a beautiful physical space and loyal regulars but an Instagram that hadn't been updated in two months. The owner was too busy running the café to think about content. They needed a system, not just posts.",
    approach:
      "We started with a one-hour strategy session and a content audit. From there, a 12-week calendar — two to three posts per week with a clear visual system (warm film tones, product close-ups, behind-the-counter moments). We wrote every caption and scheduled everything.",
    deliverables: [
      "Content strategy document",
      "12-week editorial calendar",
      "38 posts (image direction + copy)",
      "Photography shot list and styling",
      "Highlight covers and bio rewrite",
      "Monthly performance summary (x3)",
    ],
    results: [
      { stat: "+2,200", label: "Followers over 12 weeks" },
      { stat: "4.7%", label: "Avg engagement rate (industry: 1.2%)" },
      { stat: "3", label: "Catering inquiries direct from DMs" },
    ],
    testimonial: {
      quote:
        "We went from 'we should post more' to an actual system that runs itself.",
      name: "Owner",
      role: "Croissant Co.",
    },
    nextId: "helix",
  },
  {
    id: "helix",
    index: "01",
    label: "UX & APP DESIGN",
    client: "Helix",
    title: "A 38-screen overhaul that cut drop-off in half.",
    subtitle:
      "Full UX audit and product redesign for a B2B invoicing app losing users at onboarding.",
    color: "cobalt",
    tags: ["UX/UI", "APP"],
    year: "2024",
    scope: "UX Audit · IA · UI Design · Prototype",
    mockup: "helix",
    challenge:
      "Helix had built a feature-rich invoicing tool for freelancers, but the UI had grown without a system. Onboarding drop-off sat at 68% and core features were buried three taps deep. Growth had stalled — not because the product was bad, but because users couldn't find what made it good.",
    approach:
      "Full UX audit first: session recordings, five user interviews, a heuristic evaluation. The navigation was the problem, not the features. We rebuilt information architecture first, then the UI: a new component library, a redesigned onboarding flow, and a dashboard that surfaced the right data at the right time.",
    deliverables: [
      "UX audit report (42 findings)",
      "Revised information architecture",
      "Design system — 110+ components",
      "38-screen high-fidelity prototype",
      "Annotated Figma handoff for dev",
      "3-month post-launch check-in",
    ],
    results: [
      { stat: "−51%", label: "Onboarding drop-off rate" },
      { stat: "4.6★", label: "App Store rating (up from 3.1)" },
      { stat: "2.4×", label: "Feature discovery in usability tests" },
    ],
    testimonial: {
      quote:
        "After the redesign our App Store reviews started mentioning 'clean' and 'intuitive' for the first time.",
      name: "Product Lead",
      role: "Helix",
    },
    nextId: "chino-club",
  },
];

// derived: by id
const PROJECTS_BY_ID = Object.fromEntries(PROJECTS.map(p => [p.id, p]));

// color map shared between cards, hero blocks, case-study heroes
const COLOR_MAP = {
  coral:  { bg: "var(--wave-coral)",      text: "var(--wave-cream)", accent: "var(--wave-butter)" },
  cobalt: { bg: "var(--wave-cobalt)",     text: "var(--wave-cream)", accent: "var(--wave-coral)"  },
  butter: { bg: "var(--wave-butter)",     text: "var(--wave-ink)",   accent: "var(--wave-cobalt)" },
  ink:    { bg: "var(--wave-ink)",        text: "var(--wave-cream)", accent: "var(--wave-coral)"  },
  cream:  { bg: "var(--wave-cream-warm)", text: "var(--wave-ink)",   accent: "var(--wave-cobalt)" },
};

const SERVICES = [
  { num: "01", name: "Branding & Identity", desc: "Logos, type, color, and the rules that hold a brand together." },
  { num: "02", name: "Web Design & Dev",    desc: "Marketing sites and landing pages — Webflow or hand-built." },
  { num: "03", name: "Social & Content",    desc: "Monthly content systems your team can actually keep up with." },
  { num: "04", name: "Print & Packaging",   desc: "Labels, books, posters, merch — anything that ships physical." },
  { num: "05", name: "Advertising",         desc: "Digital and print campaigns, scoped from concept to spec." },
  { num: "06", name: "Video & Motion",      desc: "Motion graphics, social cuts, brand films." },
];

const PROCESS = [
  { num: "01", name: "Discover", desc: "Two sessions — one on the problem, one on the people who have it. We listen more than we talk." },
  { num: "02", name: "Design",   desc: "Three directions, one recommendation, your call. Weeks, not months." },
  { num: "03", name: "Build",    desc: "Every file is production-ready. Webflow, Figma handoff, print PDFs — whatever ships." },
  { num: "04", name: "Launch",   desc: "We send you off with assets, guidelines, and one month of post-launch support built in." },
];

const CLIENTS = ["Chino Club", "Valley Ranch", "POWR", "Instinto", "Croissant Co.", "Helix", "Paloma House", "Goldie Coffee", "Meridian"];

Object.assign(window, { PROJECTS, PROJECTS_BY_ID, COLOR_MAP, SERVICES, PROCESS, CLIENTS });
