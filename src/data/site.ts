/* =====================================================================
   TREE PULP & CO — all site content lives here.
   Add a service / case study / article by adding an entry to its array:
   pages, cards, navigation, sitemap and structured data pick it up.
   ===================================================================== */

export const BRAND = {
  name: "TREE PULP & CO",
  short: "Tree Pulp & Co",
  tagline: "International SEO, editorial link building and digital growth solutions for ambitious brands.",
  // PLACEHOLDERS: replace with the client's real domain + business email before launch
  domain: "https://www.treepulpandco.com",
  email: "enquiries@treepulpandco.com",
  // Form handler (Formspree / Web3Forms / WordPress endpoint). Empty = opens the visitor's mail app.
  formEndpoint: "",
  markets: ["Europe", "United States", "United Kingdom", "Switzerland", "Middle East"],
};

/** Flip to true ONLY once Proton AG has approved being named (logo, name, project details). */
export const PROTON_APPROVED = false;

export const NAV = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About Us" },
  { to: "/services", label: "Services" },
  { to: "/insights", label: "Insights" },
  { to: "/contact", label: "Contact Us" },
] as const;

/* ---------------------------------------------------------------- services */

export type IconKey =
  | "link" | "pen" | "globe" | "mega" | "users" | "doc" | "audit" | "search" | "shield" | "chart"
  | "layers" | "check" | "target" | "msg" | "compass" | "radar" | "anchor" | "eye" | "lang" | "file";

export interface Service {
  slug: string;
  name: string;
  short: string; // card description
  icon: IconKey;
  tier: "core" | "growth"; // core = given the most prominence
  meta: { title: string; description: string };
  headline: string; // service page H1
  intro: string;
  includes: { title: string; text: string; icon: IconKey }[];
  deliverables: string[];
  fit: string[]; // who it suits
  faqs: { q: string; a: string }[];
}

export const SERVICES: Service[] = [
  {
    slug: "branding-design",
    name: "Branding & Design",
    short: "Logos, identities and visual systems that make your brand instantly recognisable — and consistent everywhere it appears.",
    icon: "layers",
    tier: "core",
    meta: {
      title: "Branding & Design Services | TREE PULP & CO",
      description: "Brand strategy, logo design, visual identity and brand guidelines for ambitious businesses. Distinctive design that stays consistent across every channel.",
    },
    headline: "A brand people remember at first glance.",
    intro:
      "We shape how your business looks, sounds and feels — from positioning and naming to logos, colour, type and the guidelines that keep it all consistent as you grow.",
    includes: [
      { icon: "compass", title: "Brand strategy & positioning", text: "Your audience, competitors and point of difference, distilled into a clear brand direction." },
      { icon: "pen", title: "Logo & visual identity", text: "A distinctive logo system with colour palette, typography and supporting graphic elements." },
      { icon: "doc", title: "Brand guidelines", text: "A practical guide that keeps every designer, partner and channel on-brand." },
      { icon: "layers", title: "Marketing collateral", text: "Business cards, presentations, social templates, brochures and print-ready assets." },
      { icon: "msg", title: "Tone of voice", text: "How your brand speaks — with examples your team can follow." },
      { icon: "eye", title: "Packaging & brand refresh", text: "Packaging design, or a careful update to an identity that has outgrown itself." },
    ],
    deliverables: ["Brand strategy summary", "Logo suite in all formats", "Colour & typography system", "Brand guidelines document", "Starter collateral set"],
    fit: ["New businesses launching a brand", "Companies outgrowing their identity", "Brands entering new markets", "Products that need packaging"],
    faqs: [
      { q: "How many logo concepts do we see?", a: "We agree the scope in advance; typically you review a small set of considered directions, then we refine your chosen route." },
      { q: "Do we own the final files?", a: "Yes. On completion you receive the full files and usage rights for your new identity." },
    ],
  },
  {
    slug: "seo-optimization",
    name: "SEO Optimization",
    short: "Technical, on-page and content SEO that helps search engines understand your site — and helps the right buyers find it.",
    icon: "search",
    tier: "core",
    meta: {
      title: "SEO Optimization Services | TREE PULP & CO",
      description: "Technical SEO audits, on-page optimisation, keyword research and international SEO for growing brands. Clear priorities and transparent reporting.",
    },
    headline: "Be found by the people already searching for you.",
    intro:
      "We start with a clear audit of your site's technical health, content and authority, then turn it into a prioritised plan — and do the work that moves rankings, page by page and market by market.",
    includes: [
      { icon: "audit", title: "Technical SEO audit", text: "Crawlability, indexation, site speed, Core Web Vitals, structured data and errors — found and fixed." },
      { icon: "search", title: "Keyword research", text: "The searches your buyers actually make, mapped to the pages that should rank for them." },
      { icon: "file", title: "On-page optimisation", text: "Titles, headings, content, internal links and metadata tuned for relevance." },
      { icon: "globe", title: "International & multilingual SEO", text: "Hreflang, site structure and localised keyword research for every market you serve." },
      { icon: "radar", title: "Competitor analysis", text: "Where competitors win in search, and realistic opportunities to overtake them." },
      { icon: "chart", title: "Reporting", text: "Rankings, traffic and progress against the plan, in a report you can actually read." },
    ],
    deliverables: ["SEO audit report", "Keyword & page map", "Prioritised action plan", "On-page optimisation", "Monthly progress report"],
    fit: ["Sites with traffic below their potential", "Businesses expanding into new countries", "Websites after a redesign or migration"],
    faqs: [
      { q: "How long before SEO shows results?", a: "SEO compounds over time. Technical fixes can help within weeks, while competitive rankings usually take several months. We share realistic expectations up front." },
      { q: "Do you guarantee rankings?", a: "No honest agency can. We commit to a clear plan, quality work and transparent reporting." },
    ],
  },
  {
    slug: "backlink-acquisition",
    name: "Backlink Acquisition",
    short: "Editorial backlinks earned on relevant, real publications — researched, negotiated, verified and monitored for you.",
    icon: "link",
    tier: "core",
    meta: {
      title: "Backlink Acquisition Services | TREE PULP & CO",
      description: "Editorial link building, guest posting, blogger outreach and international link acquisition. Transparent outreach and verified placements.",
    },
    headline: "Backlinks that editors chose to publish.",
    intro:
      "We research relevant publishers in your markets, pitch them genuinely useful content, and secure contextual links that strengthen your authority — then verify and monitor every single placement.",
    includes: [
      { icon: "pen", title: "Editorial link building", text: "Links placed within editorially reviewed content on established, topically relevant publications — never on link farms or networks." },
      { icon: "file", title: "Guest posting", text: "Expert articles written for the publisher's audience, carrying a natural, contextual reference to your brand." },
      { icon: "msg", title: "Blogger outreach", text: "Personalised outreach to independent bloggers and niche writers who already cover your category." },
      { icon: "search", title: "Publisher research & selection", text: "Every prospect is reviewed for relevance, real organic traffic, editorial standards and outbound-link hygiene." },
      { icon: "globe", title: "International link acquisition", text: "Placements on publications that matter in each of your target countries — not just English-language sites." },
      { icon: "anchor", title: "Anchor-text verification", text: "Anchors are planned for a natural profile and checked against the agreed brief on publication." },
      { icon: "eye", title: "Live-link monitoring", text: "Placements are checked after publication for status, attributes and indexation." },
      { icon: "chart", title: "Campaign reporting", text: "A clear record of every placement: URL, publication, anchor, target page, link attributes and status." },
    ],
    deliverables: [
      "Campaign strategy and target-page plan",
      "Approved publisher shortlist before outreach",
      "Content briefs and article drafts for review",
      "Live placement report with URLs, anchors and attributes",
      "Monthly summary with recommendations",
    ],
    fit: ["SaaS and technology brands", "Businesses entering new markets", "Sites competing on crowded keywords"],
    faqs: [
      { q: "Do you sell fixed link packages?", a: "No. Every campaign is scoped around your goals, markets and target pages, so we provide a tailored proposal instead of a fixed price list." },
      { q: "Do you use private blog networks?", a: "No. We do not use PBNs, link farms, automated link schemes or hacked placements. Our work is based on editorial outreach to real publications." },
      { q: "Can we approve the publications?", a: "Yes. You approve the publisher shortlist before outreach begins, and can add preferred or excluded sites." },
    ],
  },
  {
    slug: "content-creation",
    name: "Content Creation",
    short: "Articles, visuals and videos made for your audience — content that ranks, gets shared and earns attention.",
    icon: "pen",
    tier: "growth",
    meta: {
      title: "Content Creation Services | TREE PULP & CO",
      description: "Blog articles, website copy, graphics and short-form video created around what your audience searches for and shares.",
    },
    headline: "Content worth stopping the scroll for.",
    intro:
      "We plan and produce content around real search demand and your expertise — from in-depth articles and website copy to graphics and short-form video for every channel.",
    includes: [
      { icon: "target", title: "Content strategy", text: "Topics and formats chosen around your audience's questions and your business goals." },
      { icon: "file", title: "Articles & blog posts", text: "Well-researched, search-led writing in your brand's voice." },
      { icon: "doc", title: "Website copy", text: "Clear, persuasive copy for landing pages, service pages and product pages." },
      { icon: "eye", title: "Graphics & visuals", text: "On-brand images, infographics and carousels designed to be shared." },
      { icon: "mega", title: "Short-form video", text: "Reels and short videos scripted, edited and captioned for social." },
    ],
    deliverables: ["Content plan & calendar", "Briefs and drafts for approval", "Final, publish-ready assets"],
    fit: ["Brands without in-house writers", "Businesses building topical authority", "Launches that need a content push"],
    faqs: [
      { q: "Can we review content before it goes live?", a: "Always. Every piece goes through your approval before publishing." },
    ],
  },
  {
    slug: "social-media-management",
    name: "Social Media Management",
    short: "Planning, posting and community management that keeps your channels active, on-brand and growing.",
    icon: "users",
    tier: "growth",
    meta: {
      title: "Social Media Management | TREE PULP & CO",
      description: "Social media strategy, content calendars, posting and community management for Instagram, LinkedIn, Facebook and more.",
    },
    headline: "Show up consistently, everywhere your audience scrolls.",
    intro:
      "We run your social channels end to end — strategy, content calendars, design, posting and replies — so your brand stays visible and responsive without taking over your week.",
    includes: [
      { icon: "compass", title: "Social strategy", text: "Which platforms matter for you, what to post and how often." },
      { icon: "doc", title: "Content calendar", text: "A monthly plan of posts you can review and approve in advance." },
      { icon: "pen", title: "Post design & copy", text: "On-brand graphics, captions and hashtags for every post." },
      { icon: "msg", title: "Community management", text: "Comments and messages answered in your brand's voice." },
      { icon: "chart", title: "Monthly reporting", text: "Reach, engagement and follower growth, with what we'll improve next." },
    ],
    deliverables: ["Platform strategy", "Monthly content calendar", "Designed posts & captions", "Monthly performance report"],
    fit: ["Busy teams without a social manager", "Brands launching new channels", "Businesses wanting a consistent presence"],
    faqs: [
      { q: "Which platforms do you manage?", a: "Instagram, LinkedIn, Facebook, X and others — we recommend the ones that suit your audience." },
    ],
  },
  {
    slug: "web-design-development",
    name: "Web Design & Development",
    short: "Fast, beautiful, search-ready websites that turn visitors into enquiries — designed and built end to end.",
    icon: "compass",
    tier: "growth",
    meta: {
      title: "Web Design & Development | TREE PULP & CO",
      description: "Custom website design and development: responsive, fast, accessible and built with SEO in mind from the first line of code.",
    },
    headline: "Websites built to perform, not just to look good.",
    intro:
      "We design and build websites that load fast, work beautifully on every device and are structured for search from day one — then hand you a site your team can update with ease.",
    includes: [
      { icon: "layers", title: "UX & UI design", text: "Clear structure and a distinctive look, designed around how your visitors decide." },
      { icon: "compass", title: "Responsive development", text: "Pixel-perfect on phones, tablets and desktops." },
      { icon: "search", title: "SEO-ready build", text: "Clean code, fast load times, structured data and on-page SEO built in." },
      { icon: "shield", title: "Security & performance", text: "Secure hosting set-up, SSL, backups and speed optimisation." },
      { icon: "doc", title: "Easy content editing", text: "A CMS your team can use to update pages without a developer." },
    ],
    deliverables: ["Sitemap & wireframes", "Design for approval", "Developed, tested website", "Launch & handover"],
    fit: ["New businesses needing a first site", "Brands with an outdated website", "Companies expanding to new markets"],
    faqs: [
      { q: "Will our website work on mobile?", a: "Yes. Every site we build is fully responsive and tested across devices and browsers." },
    ],
  },
  {
    slug: "google-meta-ads",
    name: "Google & Meta Ads",
    short: "Paid search and social campaigns on Google, Facebook and Instagram — targeted, tested and tracked to real results.",
    icon: "target",
    tier: "growth",
    meta: {
      title: "Google & Meta Ads Management | TREE PULP & CO",
      description: "Google Ads and Meta (Facebook & Instagram) ads strategy, set-up, creative and optimisation with transparent reporting.",
    },
    headline: "Ads that reach buyers, not just impressions.",
    intro:
      "We plan, build and optimise paid campaigns on Google and Meta — choosing the right audiences, writing and designing the ads, and tracking every result back to enquiries and sales.",
    includes: [
      { icon: "search", title: "Google Search & Display", text: "Keyword-targeted search ads and display campaigns built around intent." },
      { icon: "users", title: "Meta ads (Facebook & Instagram)", text: "Audience-targeted campaigns with creative made for each placement." },
      { icon: "pen", title: "Ad creative & copy", text: "Headlines, images and short videos tested to find what performs." },
      { icon: "radar", title: "Conversion tracking", text: "Analytics and pixels set up so every enquiry and sale is measured." },
      { icon: "chart", title: "Optimisation & reporting", text: "Budgets, bids and audiences refined continuously, with a clear monthly report." },
    ],
    deliverables: ["Campaign strategy & budget plan", "Ad account set-up", "Ad creative", "Tracking set-up", "Monthly performance report"],
    fit: ["Businesses needing leads quickly", "Product launches and promotions", "Brands testing new markets"],
    faqs: [
      { q: "How much should we spend on ads?", a: "It depends on your market and goals. We recommend a starting budget after a short discovery call, and there's no fixed package." },
    ],
  },
  {
    slug: "influencer-marketing",
    name: "Influencer Marketing",
    short: "Partnerships with credible creators and niche experts who already have your audience's trust.",
    icon: "users",
    tier: "growth",
    meta: {
      title: "Influencer Marketing | TREE PULP & CO",
      description: "Influencer and creator partnerships: research, outreach, negotiation, campaign coordination and reporting.",
    },
    headline: "Trusted voices, relevant audiences.",
    intro:
      "We identify creators and niche experts whose audiences match your buyers, then coordinate partnerships that feel authentic and comply with disclosure rules.",
    includes: [
      { icon: "search", title: "Creator research", text: "Audience fit, engagement quality and brand-safety checks." },
      { icon: "msg", title: "Outreach & negotiation", text: "Partnership terms agreed on your behalf." },
      { icon: "check", title: "Campaign coordination", text: "Briefs, approvals, timelines and disclosure compliance." },
      { icon: "chart", title: "Performance reporting", text: "Content, reach and engagement summarised per creator." },
    ],
    deliverables: ["Creator shortlist", "Campaign brief", "Content schedule", "Campaign report"],
    fit: ["Consumer and B2B product launches", "Brands building awareness", "Campaigns in new markets"],
    faqs: [
      { q: "Do you work with micro-influencers?", a: "Yes. Smaller, specialist creators often have the most engaged and relevant audiences." },
    ],
  },
];

export const svc = (slug: string) => SERVICES.find((s) => s.slug === slug);

/* ---------------------------------------------------------------- home */

export const WHY = [
  { icon: "target", title: "Tailored SEO strategies", text: "Every campaign is built around your goals, markets and pages — never a recycled package." },
  { icon: "search", title: "Relevant publisher outreach", text: "We pursue publications your buyers read, judged on relevance and real audiences." },
  { icon: "globe", title: "International coordination", text: "Multi-country campaigns managed in one place, with local nuance in each market." },
  { icon: "shield", title: "Placement quality verification", text: "Each link is checked for placement, anchor, attributes and indexation." },
  { icon: "chart", title: "Transparent reporting", text: "You see every URL, publication and status. Nothing hidden behind dashboards." },
  { icon: "msg", title: "Professional communication", text: "Clear updates, responsive account management and fluent English throughout." },
  { icon: "layers", title: "Customised solutions", text: "Scope, cadence and reporting shaped around how your team works." },
] as const;

export const PROCESS = [
  { title: "Discovery & Consultation", text: "We learn your business, markets, competitors and goals, and agree what success looks like.", out: "Goals & scope agreed" },
  { title: "Research & Strategy", text: "Backlink gap analysis, target pages, anchor plan and market priorities shape the campaign.", out: "Campaign strategy" },
  { title: "Publisher Outreach", text: "Relevant publishers are shortlisted for your approval, then contacted with personalised pitches.", out: "Approved shortlist" },
  { title: "Content & Placement Coordination", text: "Topics, briefs and articles are agreed with editors and reviewed with you before submission.", out: "Content approved" },
  { title: "Publication & Quality Verification", text: "Live placements are checked for link accuracy, attributes, context and indexation.", out: "Verified placements" },
  { title: "Reporting & Optimisation", text: "Transparent reports and recommendations refine targeting for the next cycle.", out: "Report & next steps" },
] as const;

export const INDUSTRIES = [
  { name: "SaaS", text: "Category authority for software platforms competing on crowded, high-intent keywords." },
  { name: "Cybersecurity", text: "Credible coverage on security publications where trust is earned, not bought." },
  { name: "VPN", text: "Highly competitive SERPs that demand clean, relevant, international link profiles." },
  { name: "Privacy Technology", text: "Brand mentions and editorial links from privacy-minded publishers and communities." },
  { name: "Cloud Software", text: "Visibility with technical decision-makers across infrastructure and DevOps media." },
  { name: "Fintech", text: "Authority within finance and business media, mindful of YMYL quality expectations." },
  { name: "B2B Technology", text: "Search presence that supports long sales cycles and multi-stakeholder buying." },
  { name: "E-commerce", text: "Category and product-page authority across international storefronts." },
] as const;

/* PLACEHOLDER reviews: the agency is new and has no clients yet. These are
   clearly marked as samples on the site and MUST be replaced with real,
   approved client reviews (or removed) before launch. */
export const SAMPLE_REVIEWS = [
  { quote: "They found publications we'd never have reached on our own, and every placement came with the full details. No surprises, no fluff.", role: "Head of Growth", org: "SaaS company · Germany" },
  { quote: "Clear communication from the first call. The outreach felt like our brand, not a template, and the editors clearly agreed.", role: "Marketing Director", org: "Cybersecurity firm · United Kingdom" },
  { quote: "Running campaigns in four languages used to mean four agencies. Now it's one team and one report.", role: "SEO Lead", org: "Privacy technology company · Switzerland" },
  { quote: "The monthly report is the first one our board actually reads: every link, every anchor, every status.", role: "CMO", org: "Fintech start-up · United States" },
];

export const HOME_FAQS = [
  { q: "What services does TREE PULP & CO specialise in?", a: "Eight services that grow a brand online: branding & design, SEO optimization, backlink acquisition, content creation, social media management, web design & development, Google & Meta ads, and influencer marketing." },
  { q: "How does your outreach process work?", a: "We research relevant publishers, share a shortlist for your approval, pitch each publisher personally, coordinate content, and verify every placement after it goes live." },
  { q: "What will we see in reports?", a: "Every placement with its URL, publication, anchor text, target page, link attributes and live status — plus a summary of progress and recommendations." },
  { q: "How long does a campaign take?", a: "Most link-building campaigns run monthly on an ongoing basis. First placements typically appear within the first weeks, depending on publishers' editorial schedules." },
  { q: "What do you need from us to start?", a: "Your target markets, priority pages, any brand guidelines, preferred or excluded sites, and a point of contact for approvals." },
  { q: "Do you offer fixed pricing packages?", a: "No. Because every campaign differs in markets, competition and scope, we provide a tailored quote after a short discovery call." },
  { q: "Do you work with clients outside Europe?", a: "Yes. We work with businesses in Europe, the UK, Switzerland, the USA and the Middle East, and coordinate campaigns across time zones." },
];

/* ---------------------------------------------------------------- work */

export interface CaseStudy {
  slug: string;
  approved: boolean; // false = client identity hidden
  client: string; // real name (only shown when approved)
  alias: string; // shown while confidential
  industry: string;
  market: string;
  year: string;
  services: string[];
  overview: string;
  requirements: string[];
  strategy: { title: string; text: string }[];
  deliverables: string[];
  results: { label: string; value: string | null }[]; // null = awaiting verification
  conclusion: string;
}

export const CASES: CaseStudy[] = [
  {
    slug: "swiss-privacy-technology-link-acquisition",
    approved: PROTON_APPROVED,
    client: "Proton AG",
    alias: "Swiss Privacy Technology Company",
    industry: "Privacy Technology",
    market: "Switzerland · International",
    year: "Ongoing",
    services: ["SEO Backlink Acquisition", "Editorial Outreach", "International Link Building"],
    overview:
      "A Swiss privacy-technology company engaged us to support SEO backlink acquisition and related outreach, securing editorial placements on relevant, reputable publications across international markets.",
    requirements: [
      "Relevant, editorially placed links on reputable technology and privacy publications",
      "Strict quality standards: no link networks or low-quality sites",
      "International publisher coverage aligned with priority markets",
      "Accurate anchors and verified link attributes on every placement",
    ],
    strategy: [
      { title: "Publisher research", text: "Built a vetted pool of technology, security and privacy publications, assessed for relevance, real readership and editorial standards." },
      { title: "Editorial outreach", text: "Personalised pitches to editors with topics that served their audience and naturally supported the client's target pages." },
      { title: "Placement coordination", text: "Managed briefs, drafts, revisions and publication timelines with each publisher." },
      { title: "Verification & monitoring", text: "Checked each live placement for link accuracy, attributes and context, and monitored for changes." },
    ],
    deliverables: ["Approved publisher shortlists", "Outreach and content coordination", "Live placement records", "Quality-verification checks", "Campaign reporting"],
    results: [
      { label: "Editorial placements secured", value: null },
      { label: "Markets covered", value: null },
      { label: "Placements verified live", value: null },
    ],
    conclusion:
      "The engagement demonstrates our approach for privacy-first brands: careful publisher selection, editorial-quality outreach and full transparency on every placement.",
  },
];

/* ---------------------------------------------------------------- insights */

export interface Post {
  slug: string;
  title: string;
  excerpt: string;
  category: "Link Building" | "International SEO" | "Digital PR" | "SEO Strategy";
  date: string; // ISO
  read: string;
  body: { h?: string; p?: string; list?: string[] }[];
}

export const POSTS: Post[] = [
  {
    slug: "what-makes-a-backlink-worth-earning",
    title: "What makes a backlink worth earning in 2026",
    excerpt: "Authority metrics are only the start. Relevance, real readership and editorial context decide whether a link actually moves the needle.",
    category: "Link Building",
    date: "2026-11-18",
    read: "6 min read",
    body: [
      { p: "Not every link is equal, and the gap between a valuable placement and a wasted one has never been wider. Search engines increasingly reward links that look like genuine editorial endorsements — and discount the rest." },
      { h: "Start with relevance" },
      { p: "A link from a publication that covers your industry carries context that a generic high-authority site cannot. Relevance is the first filter in our publisher research." },
      { h: "Check for a real audience" },
      { p: "Organic traffic trends, geographic distribution and engagement signals reveal whether a site has readers or just metrics." },
      { h: "Look at the placement itself" },
      { list: ["Is the link inside relevant body copy?", "Does the surrounding content support your target page?", "Is the anchor natural for the sentence?", "Is the page indexed and internally linked?"] },
      { p: "These are the checks we run on every placement before it reaches a client report." },
    ],
  },
  {
    slug: "multilingual-link-building-europe",
    title: "Multilingual link building: earning authority across Europe",
    excerpt: "Why English-only outreach leaves visibility on the table in Germany, France, the Nordics and beyond — and how to fix it.",
    category: "International SEO",
    date: "2026-11-04",
    read: "8 min read",
    body: [
      { p: "Many international brands build links almost exclusively on English-language sites, then wonder why their German or French pages struggle. Local authority matters." },
      { h: "Native outreach, native content" },
      { p: "Editors respond to pitches in their own language and to content written for their readers. Translation alone rarely meets that bar." },
      { h: "Align links with your site structure" },
      { p: "Links to localised pages should come from publications in the matching market, supporting your hreflang setup rather than confusing it." },
    ],
  },
  {
    slug: "digital-pr-for-cybersecurity-brands",
    title: "Digital PR for cybersecurity brands: earning trust, not just links",
    excerpt: "Security buyers are sceptical. Here is how data-led stories and expert commentary build credibility with journalists and search engines.",
    category: "Digital PR",
    date: "2026-10-21",
    read: "7 min read",
    body: [
      { p: "In cybersecurity, credibility is everything. Coverage on respected security media signals trust to buyers and search engines at once." },
      { h: "Lead with expertise" },
      { p: "Original research, threat insights and expert commentary give journalists something worth citing." },
      { h: "Measure what matters" },
      { p: "Track coverage quality, relevance and referral interest — not just link counts." },
    ],
  },
  {
    slug: "reading-a-link-building-report",
    title: "How to read a link-building report (and what to ask your agency)",
    excerpt: "The fields every transparent report should include, and the red flags that suggest something is being hidden.",
    category: "SEO Strategy",
    date: "2026-10-07",
    read: "5 min read",
    body: [
      { p: "A good report lets you audit every placement yourself. If you cannot click through to each live URL, something is missing." },
      { h: "Fields to expect" },
      { list: ["Live URL and publication", "Anchor text and target page", "Link attributes (follow, sponsored, UGC)", "Publication date and live status"] },
    ],
  },
];

export const fmtDate = (iso: string) =>
  new Date(iso + "T00:00:00").toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
