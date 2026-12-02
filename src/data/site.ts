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
    slug: "seo-backlink-acquisition",
    name: "SEO & Backlink Acquisition",
    short:
      "Editorial backlinks earned on relevant, real publications — researched, negotiated, verified and monitored for you.",
    icon: "link",
    tier: "core",
    meta: {
      title: "SEO & Backlink Acquisition Services | TREE PULP & CO",
      description:
        "Editorial link building, contextual backlinks and international link acquisition for SaaS, cybersecurity, VPN and fintech brands. Transparent outreach, verified placements.",
    },
    headline: "Backlinks that editors chose to publish.",
    intro:
      "Our core discipline. We research relevant publishers in your markets, pitch them genuinely useful content, and secure contextual links that strengthen your authority — then verify and monitor every single placement.",
    includes: [
      { icon: "pen", title: "Editorial link building", text: "Links placed within editorially reviewed content on established, topically relevant publications — never on link farms or networks." },
      { icon: "file", title: "Guest posting", text: "Expert articles written for the publisher's audience, carrying a natural, contextual reference to your brand." },
      { icon: "msg", title: "Blogger outreach", text: "Personalised outreach to independent bloggers and niche writers who already cover your category." },
      { icon: "layers", title: "Contextual backlinks", text: "Links that sit inside relevant body copy, surrounded by content that supports the target page's topic." },
      { icon: "search", title: "Publisher research & selection", text: "Every prospect is reviewed for relevance, real organic traffic, editorial standards and outbound-link hygiene." },
      { icon: "globe", title: "International link acquisition", text: "Placements on publications that matter in each of your target countries — not just English-language sites." },
      { icon: "lang", title: "Multilingual outreach", text: "Outreach and content coordinated in the publisher's language, with native-level review before submission." },
      { icon: "radar", title: "Competitor backlink analysis", text: "We map where competitors earn authority and identify realistic, relevant gaps for your campaign." },
      { icon: "anchor", title: "Anchor-text verification", text: "Anchors are planned for a natural profile and checked against the agreed brief on publication." },
      { icon: "eye", title: "Live-link monitoring & QA", text: "Placements are checked after publication for status, attributes and indexation, with issues raised to the publisher." },
      { icon: "chart", title: "Campaign reporting", text: "A clear record of every placement: URL, publication, anchor, target page, link attributes and status." },
    ],
    deliverables: [
      "Campaign strategy and target-page plan",
      "Approved publisher shortlist before outreach",
      "Content briefs and article drafts for review",
      "Live placement report with URLs, anchors and attributes",
      "Post-publication quality and live-link checks",
      "Monthly summary with recommendations",
    ],
    fit: ["SaaS platforms entering new markets", "Cybersecurity and VPN brands", "Privacy technology companies", "Fintech and B2B technology"],
    faqs: [
      { q: "Do you sell fixed link packages?", a: "No. Every campaign is scoped around your goals, markets and target pages, so we provide a tailored proposal instead of a fixed price list." },
      { q: "How do you choose publishers?", a: "We assess topical relevance, genuine organic traffic, editorial standards, audience location and outbound-link patterns. You approve the shortlist before outreach begins." },
      { q: "Do you use private blog networks?", a: "No. We do not use PBNs, link farms, automated link schemes or hacked placements. Our work is based on editorial outreach to real publications." },
      { q: "How long until links go live?", a: "Timelines depend on publishers' editorial calendars. First placements typically begin to appear within the first weeks of outreach; we share realistic timings during scoping." },
    ],
  },
  {
    slug: "guest-posting-blogger-outreach",
    name: "Guest Posting & Blogger Outreach",
    short: "Expert articles placed on respected blogs and industry publications your buyers already read.",
    icon: "pen",
    tier: "core",
    meta: {
      title: "Guest Posting & Blogger Outreach | TREE PULP & CO",
      description: "Guest posting and blogger outreach on relevant, authoritative publications. Original content, personalised outreach and verified placements for B2B brands.",
    },
    headline: "Your expertise, published where it counts.",
    intro:
      "We pair your subject-matter expertise with publications that serve your audience. Original articles, written for each publisher's readers, earn natural visibility and contextual links.",
    includes: [
      { icon: "search", title: "Publication prospecting", text: "Relevant blogs, trade publications and niche sites researched for each campaign." },
      { icon: "msg", title: "Personalised pitching", text: "Individual pitches built around what each editor actually publishes." },
      { icon: "pen", title: "Original content", text: "Articles written by specialist writers and reviewed against the publisher's guidelines." },
      { icon: "check", title: "Placement verification", text: "Every published post is checked for link, anchor and attribute accuracy." },
    ],
    deliverables: ["Topic ideas and outlines", "Article drafts for approval", "Published placement report", "Live-link checks"],
    fit: ["Thought-leadership campaigns", "Brands building topical authority", "Product launches"],
    faqs: [
      { q: "Who writes the articles?", a: "Specialist writers with experience in technology and B2B subjects. You can review drafts before submission." },
      { q: "Can we choose the publications?", a: "Yes. You approve the publisher shortlist, and you can add preferred or excluded sites." },
    ],
  },
  {
    slug: "international-multilingual-seo",
    name: "International & Multilingual SEO",
    short: "Search visibility across Europe, the UK, the USA, Switzerland and the Middle East — language by language.",
    icon: "globe",
    tier: "core",
    meta: {
      title: "International & Multilingual SEO | TREE PULP & CO",
      description: "International SEO strategy, hreflang, localisation and multilingual link building for brands growing across Europe, the UK, the USA, Switzerland and the Middle East.",
    },
    headline: "One brand. Every market. Native visibility.",
    intro:
      "Ranking in a new country takes more than translation. We align site structure, localised content and market-specific authority so each audience finds you in its own language.",
    includes: [
      { icon: "compass", title: "Market prioritisation", text: "Opportunity and competition reviewed per country to decide where to focus first." },
      { icon: "layers", title: "International site architecture", text: "Guidance on ccTLDs, subfolders, hreflang and canonical setup." },
      { icon: "lang", title: "Localised keyword research", text: "Native search behaviour researched per language — not translated keyword lists." },
      { icon: "link", title: "Local authority building", text: "Links and mentions from publications trusted in each target market." },
    ],
    deliverables: ["Market opportunity review", "Hreflang and structure recommendations", "Localised keyword maps", "Market-specific outreach plan"],
    fit: ["Brands expanding into Europe", "Swiss and EU companies entering the USA/UK", "Middle East market entry"],
    faqs: [
      { q: "Which languages do you support?", a: "We coordinate campaigns in major European languages and Arabic through native-speaking specialists. Confirm your markets and we will advise on coverage." },
      { q: "Do you implement technical changes?", a: "We provide precise recommendations and can work with your developers or CMS team on implementation." },
    ],
  },
  {
    slug: "digital-pr-brand-mentions",
    name: "Digital PR & Brand Mentions",
    short: "Story-led campaigns that earn coverage, brand mentions and authority from journalists and editors.",
    icon: "mega",
    tier: "core",
    meta: {
      title: "Digital PR & Brand Mentions | TREE PULP & CO",
      description: "Digital PR campaigns that earn media coverage, brand mentions and authoritative links for technology and B2B brands in international markets.",
    },
    headline: "Be the source journalists cite.",
    intro:
      "We turn your data, expertise and perspective into stories editors want to cover — earning brand mentions and links that build trust with search engines and buyers alike.",
    includes: [
      { icon: "target", title: "Campaign ideation", text: "Newsworthy angles drawn from your data, product and expertise." },
      { icon: "msg", title: "Journalist outreach", text: "Targeted pitching to relevant reporters and editors in each market." },
      { icon: "eye", title: "Unlinked mention recovery", text: "Existing brand mentions found and turned into links where appropriate." },
      { icon: "chart", title: "Coverage reporting", text: "A clear log of coverage, mentions and links earned." },
    ],
    deliverables: ["Campaign concept", "Press materials", "Media target list", "Coverage report"],
    fit: ["Brands with proprietary data", "Security and privacy thought leaders", "Funding or product announcements"],
    faqs: [
      { q: "Can you guarantee coverage?", a: "No ethical agency can guarantee editorial coverage. We focus on strong angles and well-targeted outreach, and report honestly on results." },
    ],
  },
  {
    slug: "influencer-marketing",
    name: "Influencer Marketing",
    short: "Partnerships with credible creators and niche experts who already have your audience's trust.",
    icon: "users",
    tier: "growth",
    meta: {
      title: "Influencer Marketing for B2B & Tech | TREE PULP & CO",
      description: "Influencer and creator partnerships for technology, privacy and B2B brands — creator research, outreach, campaign coordination and reporting.",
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
    fit: ["Consumer privacy and VPN products", "SaaS tools with creator-friendly use cases"],
    faqs: [{ q: "Which platforms do you cover?", a: "YouTube, LinkedIn, newsletters, podcasts and niche blogs are typical; we advise based on where your audience spends time." }],
  },
  {
    slug: "content-marketing",
    name: "Content Marketing",
    short: "Search-led articles, guides and resources that answer your buyers' questions and attract natural links.",
    icon: "doc",
    tier: "growth",
    meta: {
      title: "Content Marketing for SEO | TREE PULP & CO",
      description: "SEO content strategy and production for SaaS, cybersecurity and fintech brands: topic research, briefs, expert articles and linkable resources.",
    },
    headline: "Content that ranks, informs and earns links.",
    intro:
      "We plan and produce content around real search demand and your expertise — from pillar guides to linkable resources that make outreach easier.",
    includes: [
      { icon: "search", title: "Topic & keyword research", text: "Content opportunities mapped to search intent and funnel stage." },
      { icon: "file", title: "Briefs & outlines", text: "Clear briefs your team or ours can write from." },
      { icon: "pen", title: "Expert writing", text: "Accurate, well-structured content in professional English." },
      { icon: "link", title: "Linkable assets", text: "Guides, research and tools designed to attract links." },
    ],
    deliverables: ["Content plan", "Briefs", "Articles", "On-page optimisation notes"],
    fit: ["Brands with thin blogs", "Teams lacking writing capacity", "Link-building campaigns needing assets"],
    faqs: [{ q: "Can you work with our in-house writers?", a: "Yes. We can provide strategy and briefs only, or full production." }],
  },
  {
    slug: "seo-audits-strategy",
    name: "SEO Audits & Strategy",
    short: "A clear diagnosis of your technical, content and backlink health — and a prioritised plan to grow.",
    icon: "audit",
    tier: "growth",
    meta: {
      title: "SEO Audits & Strategy | TREE PULP & CO",
      description: "Technical SEO audits, backlink profile reviews, competitor analysis and prioritised SEO strategy for international B2B and technology brands.",
    },
    headline: "Know exactly what to fix — and what to build.",
    intro:
      "A thorough review of your technical foundations, content and backlink profile, translated into a prioritised roadmap your team can act on.",
    includes: [
      { icon: "shield", title: "Technical audit", text: "Crawlability, indexation, speed, structure and international setup." },
      { icon: "link", title: "Backlink profile review", text: "Authority, relevance, risks and gaps versus competitors." },
      { icon: "doc", title: "Content review", text: "Coverage, cannibalisation and opportunity analysis." },
      { icon: "compass", title: "Prioritised roadmap", text: "Actions ranked by impact and effort." },
    ],
    deliverables: ["Audit report", "Competitor benchmark", "Prioritised action plan", "Walk-through call"],
    fit: ["Before a link-building campaign", "After traffic drops", "Before entering new markets"],
    faqs: [{ q: "How long does an audit take?", a: "Most audits are completed within a few weeks depending on site size; we confirm timing during scoping." }],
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
  { q: "What services does TREE PULP & CO specialise in?", a: "Our primary focus is SEO and backlink acquisition: editorial link building, guest posting, blogger outreach and international link building. We also provide digital PR, international SEO, content marketing, influencer marketing and SEO audits." },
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
