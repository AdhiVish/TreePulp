/* =====================================================================
   TREE PULP & CO — all site content lives here.
   Add a service / case study / article by adding an entry to its array:
   pages, cards, navigation, sitemap and structured data pick it up.
   ===================================================================== */

export const BRAND = {
  name: "TREE PULP & CO",
  short: "Tree Pulp & Co",
  tagline: "We help businesses grow online — with great design, smart marketing and real results.",
  // the live domain
  domain: "https://treepulpandco.com",
  email: "treepulpco@gmail.com",
  phone: "+91 95857 55594",
  phoneHref: "tel:+919585755594",
  // office address (from the client's business card, 2026-12-05)
  address: {
    street: "No. 33/69, 2nd Floor, Moore Street",
    area: "Mannady",
    city: "Chennai",
    postcode: "600001",
    region: "Tamil Nadu",
    country: "India",
  },
  addressLine: "No. 33/69, 2nd Floor, Moore Street, Mannady, Chennai 600001",
  mapUrl: "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent("33/69 Moore Street, Mannady, Chennai 600001"),
  mapEmbed: "https://www.google.com/maps?q=" + encodeURIComponent("Moore Street, Mannady, Chennai 600001") + "&output=embed",
  // Form handler (Formspree / Web3Forms / WordPress endpoint). Empty = opens the visitor's mail app.
  formEndpoint: "https://formsubmit.co/ajax/treepulpco@gmail.com",
  markets: ["Europe", "United States", "United Kingdom", "Switzerland", "Middle East", "Asia", "Australia"],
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
    short: "Your logo, colours and look — designed so people remember you and recognise you everywhere.",
    icon: "layers",
    tier: "core",
    meta: {
      title: "Branding & Design | TREE PULP & CO",
      description: "Logo design, brand colours, fonts and brand guides for new and growing businesses. A look people remember.",
    },
    headline: "A look people remember.",
    intro: "We create your logo, colours, fonts and style — and a simple guide so your brand looks the same everywhere, from your website to your business cards.",
    includes: [
      { icon: "compass", title: "Brand direction", text: "We learn who your customers are and what makes you different, then decide how your brand should feel." },
      { icon: "pen", title: "Logo design", text: "A logo that works big and small — on your website, social media, signs and packaging." },
      { icon: "eye", title: "Colours & fonts", text: "A set of colours and fonts that match your brand and look good together." },
      { icon: "doc", title: "Brand guide", text: "A simple guide that shows anyone how to use your logo, colours and fonts the right way." },
      { icon: "layers", title: "Business materials", text: "Business cards, social media templates, presentations and flyers." },
      { icon: "msg", title: "Brand voice", text: "How your brand talks — friendly, bold or calm — with examples you can follow." },
    ],
    deliverables: ["Your logo in every file type", "Brand colours and fonts", "A simple brand guide", "Business card and social templates"],
    fit: ["New businesses that need a brand", "Businesses whose look feels old", "Anyone launching a new product"],
    faqs: [
      { q: "How many logo ideas will we see?", a: "We agree this before we start. Usually you see a few different ideas, pick your favourite, and we polish it." },
      { q: "Do we own the logo?", a: "Yes. When we finish, you get all the files and full rights to use them." },
    ],
  },
  {
    slug: "seo-optimization",
    name: "SEO Optimization",
    short: "Help your website show up on Google when people search for what you sell.",
    icon: "search",
    tier: "core",
    meta: {
      title: "SEO Optimization | TREE PULP & CO",
      description: "Get your website found on Google. We fix technical problems, improve your pages and track your rankings.",
    },
    headline: "Show up on Google when customers search.",
    intro: "SEO means getting your website to appear higher on Google. We check what's holding your site back, fix it, and improve your pages so the right people find you.",
    includes: [
      { icon: "audit", title: "Website check-up", text: "We find what's slowing your site down or stopping Google from reading it properly — and fix it." },
      { icon: "search", title: "Keyword research", text: "We find the exact words your customers type into Google." },
      { icon: "file", title: "Page improvements", text: "We improve your page titles, text and links so Google understands each page." },
      { icon: "globe", title: "Other countries & languages", text: "If you sell abroad, we set up your site so each country sees the right version." },
      { icon: "radar", title: "Competitor check", text: "We look at what your competitors do well on Google and how you can beat them." },
      { icon: "chart", title: "Monthly reports", text: "A simple report showing where you rank, how many visitors you get, and what's next." },
    ],
    deliverables: ["A website check-up report", "A list of keywords to target", "A clear to-do plan", "Monthly progress reports"],
    fit: ["Websites that get few visitors", "Businesses selling in more than one country", "Sites that were just rebuilt"],
    faqs: [
      { q: "How long does SEO take to work?", a: "Some fixes help within weeks. Ranking for popular searches usually takes a few months. We'll tell you honestly what to expect." },
      { q: "Can you promise first place on Google?", a: "No one honestly can. What we promise is a clear plan, good work and honest reports." },
    ],
  },
  {
    slug: "backlink-acquisition",
    name: "Backlink Acquisition",
    short: "Get other trusted websites to link to yours — one of the biggest things Google looks at.",
    icon: "link",
    tier: "core",
    meta: {
      title: "Backlink Acquisition | TREE PULP & CO",
      description: "We get real, trusted websites to link to yours. Every link is checked and shown in a simple report.",
    },
    headline: "Links from websites people trust.",
    intro: "A backlink is when another website links to yours. Google sees good links as votes of trust. We contact real, relevant websites, give them something useful to publish, and get you a link — then check every one.",
    includes: [
      { icon: "pen", title: "Links in real articles", text: "Your link sits inside a genuine article on a trusted website — never on spammy link sites." },
      { icon: "file", title: "Guest articles", text: "We write helpful articles for other websites that mention and link to you." },
      { icon: "msg", title: "Reaching out to bloggers", text: "We personally contact bloggers and writers who already cover your topic." },
      { icon: "search", title: "Choosing the right websites", text: "We only pick websites that are related to your business and have real readers." },
      { icon: "globe", title: "Links from other countries", text: "Links from trusted websites in each country you sell to." },
      { icon: "eye", title: "Checking every link", text: "After a link goes live, we check it's working, correct and stays up." },
      { icon: "chart", title: "Simple reports", text: "See every link: which website, which page, and whether it's live." },
    ],
    deliverables: ["A plan for which pages need links", "A list of websites for your approval", "Articles for you to review", "A report of every live link"],
    fit: ["Businesses competing for popular searches", "New websites building trust", "Businesses selling abroad"],
    faqs: [
      { q: "Do you sell fixed link packages?", a: "No. Every business is different, so we give you a plan and price made for you." },
      { q: "Do you use spammy link sites?", a: "Never. We only get links from real websites through honest outreach." },
      { q: "Can we approve the websites first?", a: "Yes. You see and approve the list before we contact anyone." },
    ],
  },
  {
    slug: "content-creation",
    name: "Content Creation",
    short: "Blog posts, graphics and short videos made for your customers — content people actually want to read and share.",
    icon: "pen",
    tier: "growth",
    meta: {
      title: "Content Creation | TREE PULP & CO",
      description: "Blog posts, website text, graphics and short videos made for your customers and for Google.",
    },
    headline: "Content worth stopping the scroll for.",
    intro: "We plan and make content your customers care about — blog posts, website text, graphics and short videos — written in your voice and made to be found on Google.",
    includes: [
      { icon: "target", title: "Content plan", text: "We decide what to make based on what your customers ask and search for." },
      { icon: "file", title: "Blog posts", text: "Helpful, well-written posts in your brand's voice." },
      { icon: "doc", title: "Website text", text: "Clear, convincing words for your home page, service pages and product pages." },
      { icon: "eye", title: "Graphics", text: "Eye-catching images and carousels for your website and social media." },
      { icon: "mega", title: "Short videos", text: "Reels and short videos — scripted, edited and ready to post." },
    ],
    deliverables: ["A content calendar", "Drafts for you to approve", "Finished content, ready to post"],
    fit: ["Businesses with no time to write", "Brands that want more website visitors", "Product launches"],
    faqs: [{ q: "Do we see the content before it goes live?", a: "Always. Nothing is published without your OK." }],
  },
  {
    slug: "social-media-management",
    name: "Social Media Management",
    short: "We plan, design and post on your social media, and reply to your followers — so you don't have to.",
    icon: "users",
    tier: "growth",
    meta: {
      title: "Social Media Management | TREE PULP & CO",
      description: "We run your Instagram, LinkedIn and Facebook: planning, design, posting, replies and monthly reports.",
    },
    headline: "Show up every day, without the stress.",
    intro: "We run your social media from start to finish — planning posts, designing them, posting on time and replying to comments — so your brand stays active while you run your business.",
    includes: [
      { icon: "compass", title: "Social media plan", text: "Which apps to use, what to post and how often." },
      { icon: "doc", title: "Monthly post calendar", text: "See all next month's posts in advance and approve them." },
      { icon: "pen", title: "Post design & captions", text: "Good-looking posts with captions and hashtags." },
      { icon: "msg", title: "Replying to followers", text: "We answer comments and messages in your brand's voice." },
      { icon: "chart", title: "Monthly report", text: "How many people saw your posts, liked them and followed you." },
    ],
    deliverables: ["A social media plan", "A monthly post calendar", "Designed posts with captions", "A monthly report"],
    fit: ["Busy owners with no time for social media", "Brands starting new accounts", "Businesses that post now and then"],
    faqs: [{ q: "Which apps do you manage?", a: "Instagram, LinkedIn, Facebook, X and more. We'll suggest the ones your customers use most." }],
  },
  {
    slug: "web-design-development",
    name: "Web Design & Development",
    short: "Fast, good-looking websites that work on every phone and turn visitors into customers.",
    icon: "compass",
    tier: "growth",
    meta: {
      title: "Web Design & Development | TREE PULP & CO",
      description: "Custom websites that look great, load fast, work on every phone and are ready for Google.",
    },
    headline: "A website that brings you customers.",
    intro: "We design and build your website from scratch. It loads fast, looks great on every phone and computer, is ready for Google from day one — and is easy for you to update.",
    includes: [
      { icon: "layers", title: "Design", text: "A clean, unique design that makes it easy for visitors to find what they need." },
      { icon: "compass", title: "Works on every device", text: "Looks perfect on phones, tablets and computers." },
      { icon: "search", title: "Ready for Google", text: "Built fast and clean, so Google can find and rank it." },
      { icon: "shield", title: "Safe & fast", text: "Secure set-up, backups and speed improvements." },
      { icon: "doc", title: "Easy to update", text: "Change text and photos yourself — no developer needed." },
    ],
    deliverables: ["A page plan and layout", "A design for your approval", "Your finished, tested website", "Launch and a quick how-to"],
    fit: ["New businesses that need a website", "Businesses with an old website", "Brands growing into new countries"],
    faqs: [{ q: "Will our website work on phones?", a: "Yes. Every website we build is tested on phones, tablets and computers." }],
  },
  {
    slug: "google-meta-ads",
    name: "Google & Meta Ads",
    short: "Ads on Google, Facebook and Instagram that reach the right people and bring in real customers.",
    icon: "target",
    tier: "growth",
    meta: {
      title: "Google & Meta Ads | TREE PULP & CO",
      description: "We set up and run your ads on Google, Facebook and Instagram, and show you exactly what they bring in.",
    },
    headline: "Ads that bring customers, not just clicks.",
    intro: "We set up and run your ads on Google, Facebook and Instagram. We pick who sees them, make the ads, and keep improving them — and you see exactly what your money brings in.",
    includes: [
      { icon: "search", title: "Google ads", text: "Show up at the top of Google when people search for what you sell." },
      { icon: "users", title: "Facebook & Instagram ads", text: "Reach the right people by age, location and interests." },
      { icon: "pen", title: "Making the ads", text: "We write and design the ads, and test which ones work best." },
      { icon: "radar", title: "Tracking results", text: "We set up tracking so you know which ads bring calls, messages and sales." },
      { icon: "chart", title: "Improving every month", text: "We move your budget to what works, with a simple monthly report." },
    ],
    deliverables: ["An ad plan and budget", "Ad accounts set up", "Ads made for you", "Results tracking", "A monthly report"],
    fit: ["Businesses that need customers fast", "Sales and launches", "Trying out a new market"],
    faqs: [{ q: "How much should we spend on ads?", a: "It depends on your business and goals. After a short call, we'll suggest a starting budget. There are no fixed packages." }],
  },
  {
    slug: "influencer-marketing",
    name: "Influencer Marketing",
    short: "Team up with creators your customers already follow and trust.",
    icon: "users",
    tier: "growth",
    meta: {
      title: "Influencer Marketing | TREE PULP & CO",
      description: "We find the right creators for your brand, agree the deal and run the campaign from start to finish.",
    },
    headline: "Get recommended by people your customers trust.",
    intro: "We find creators whose followers are your kind of customers, agree the deal for you, and manage the whole campaign — making sure it feels natural and follows the rules.",
    includes: [
      { icon: "search", title: "Finding creators", text: "We find creators who fit your brand and have real, active followers." },
      { icon: "msg", title: "Making the deal", text: "We contact them and agree the terms for you." },
      { icon: "check", title: "Running the campaign", text: "Briefs, approvals and timings — all handled." },
      { icon: "chart", title: "Results report", text: "How many people saw it and how they reacted, for each creator." },
    ],
    deliverables: ["A list of suitable creators", "A campaign brief", "A posting schedule", "A results report"],
    fit: ["Product launches", "Brands that want to be better known", "Reaching customers in a new country"],
    faqs: [{ q: "Do you work with smaller creators?", a: "Yes. Smaller creators often have the most loyal and engaged followers." }],
  },
];

export const svc = (slug: string) => SERVICES.find((s) => s.slug === slug);

/* ---------------------------------------------------------------- home */

/** By the numbers (home). Figures supplied by the user/client, 2026-12-03. */
export const STATS = [
  { value: 8, suffix: "", label: "services under one roof" },
  { value: BRAND.markets.length, suffix: "", label: "markets we serve" },
  { value: 24, suffix: "h", label: "to reply to every enquiry" },
  { value: 1500, suffix: "+", label: "hours of SEO work" },
  { value: 7, suffix: "+", label: "articles written" },
  { value: 10, suffix: "+", label: "campaigns run" },
  { value: 10, suffix: "+", label: "businesses helped grow" },
  { value: 3, suffix: "M+", label: "views generated" },
];

export const WHY = [
  { icon: "target", title: "Made for you", text: "Every plan is built around your business and goals — never a copy-paste package." },
  { icon: "search", title: "Real websites, real readers", text: "We only work with genuine websites and creators your customers actually read and follow." },
  { icon: "globe", title: "Any country", text: "Selling in more than one country? We handle each one, in its own language." },
  { icon: "shield", title: "Everything checked", text: "Every link, post and ad is checked before it reaches your report." },
  { icon: "chart", title: "Honest reports", text: "You see exactly what we did and what it achieved. Nothing hidden." },
  { icon: "msg", title: "Easy to talk to", text: "Quick replies, plain English and one person you can always reach." },
  { icon: "layers", title: "Flexible", text: "Pick one service or several — we fit around how you work." },
] as const;

export const PROCESS = [
  { title: "Let's talk", text: "We learn about your business, your customers and what you want to achieve.", out: "Goals agreed" },
  { title: "Make a plan", text: "We look at your competitors and decide exactly what to do first.", out: "Your plan" },
  { title: "You approve", text: "You see and approve the plan, the websites and the ideas before we start.", out: "Your OK" },
  { title: "We create", text: "We design, write, post and reach out — and you review the important parts.", out: "Work done" },
  { title: "We check", text: "Everything that goes live is checked to make sure it's right and working.", out: "Checked" },
  { title: "Report & improve", text: "A simple report shows the results, and we use it to do even better next month.", out: "Your report" },
] as const;

export const INDUSTRIES = [
  { name: "Tech & software", text: "" },
  { name: "Online shops", text: "" },
  { name: "Start-ups", text: "" },
  { name: "Finance", text: "" },
  { name: "Health & wellness", text: "" },
  { name: "Local businesses", text: "" },
  { name: "Cybersecurity", text: "" },
  { name: "B2B services", text: "" },
] as const;

/* PLACEHOLDER reviews (invented names, asked for by the owner 2026-12-03 "for now").
   NOT real clients: replace with real, approved reviews before/at launch. */
export const REVIEWS = [
  { quote: "Our Google ranking moved from page three to the top five in a few months. They showed us every link and every change they made.", name: "Karthick R.", org: "Founder · Interior studio, Chennai" },
  { quote: "Easy to talk to from day one. Our Instagram finally sounds like us, and the reels are bringing in real enquiries.", name: "Subhash M.", org: "Owner · Restaurant, Bangalore" },
  { quote: "One team for our website, ads and social media instead of three vendors. The monthly report is short, clear and honest.", name: "Shakeel A.", org: "Director · Export company, Dubai" },
  { quote: "They rebuilt our brand and website in weeks. Customers keep telling us how professional we look now.", name: "George T.", org: "Co-founder · D2C skincare brand, Coimbatore" },
];

export const HOME_FAQS = [
  { q: "What does TREE PULP & CO do?", a: "We help businesses grow online. We design brands and websites, get you found on Google, create content, run your social media and ads, and connect you with influencers." },
  { q: "How does working with you start?", a: "We have a short call to understand your business. Then we send you a clear plan and price. Nothing starts until you say yes." },
  { q: "What will our reports show?", a: "Exactly what we did and what it achieved — in plain words, with nothing hidden." },
  { q: "How long until we see results?", a: "Ads can bring results in days. Social media and content build up over weeks. Google rankings usually take a few months. We'll be honest about timings." },
  { q: "What do you need from us?", a: "Some time for a first call, your logo and any brand materials you have, and one person who can give us feedback." },
  { q: "Do you have fixed packages?", a: "No. Every business is different, so we give you a price made for you after a short call." },
  { q: "Do you work with businesses outside Europe?", a: "Yes. We work with businesses in Europe, the UK, Switzerland, the USA and the Middle East." },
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
    title: "What makes a good backlink?",
    excerpt: "Not all links are equal. Here's how to tell a link that helps your Google ranking from one that doesn't.",
    category: "Link Building",
    date: "2026-11-18",
    read: "4 min read",
    body: [
      { p: "A backlink is a link from another website to yours. Google treats good links like votes of trust. But a bad link does nothing — or can even hurt you." },
      { h: "Is the website related to you?" },
      { p: "A link from a website about your industry is worth far more than a link from a random site. That's the first thing we check." },
      { h: "Does the website have real readers?" },
      { p: "Some websites look big but have no real visitors. We check that real people actually read the site." },
      { h: "Where does the link sit?" },
      { list: ["Is it inside a real article?", "Is the article about something related to you?", "Do the words around the link make sense?", "Can Google see the page?"] },
      { p: "We check all of this for every link before it goes in your report." },
    ],
  },
  {
    slug: "multilingual-link-building-europe",
    title: "Selling in other countries? Speak their language online",
    excerpt: "Why links and content in English only aren't enough to be found in Germany, France and beyond.",
    category: "International SEO",
    date: "2026-11-04",
    read: "4 min read",
    body: [
      { p: "Many businesses only get links from English websites, then wonder why their German or French pages don't show up on Google there." },
      { h: "Talk to each country in its own language" },
      { p: "Website owners reply more when you contact them in their own language, with content written for their readers. Translating isn't enough." },
      { h: "Match links to the right page" },
      { p: "Your German page should get links from German websites. That way Google knows which page to show in each country." },
    ],
  },
  {
    slug: "digital-pr-for-cybersecurity-brands",
    title: "How to get your brand in the news",
    excerpt: "Journalists want real stories. Here's how to give them one — and get mentioned and linked.",
    category: "Digital PR",
    date: "2026-10-21",
    read: "3 min read",
    body: [
      { p: "Being mentioned on a trusted news website builds trust with customers and with Google at the same time." },
      { h: "Give journalists something new" },
      { p: "Your own data, useful tips and expert opinions give journalists a reason to write about you." },
      { h: "Look at the right numbers" },
      { p: "Count where you were mentioned and who saw it — not just how many links you got." },
    ],
  },
  {
    slug: "reading-a-link-building-report",
    title: "How to read an SEO report (and what to ask your agency)",
    excerpt: "What every honest report should show you — and the warning signs that something is being hidden.",
    category: "SEO Strategy",
    date: "2026-10-07",
    read: "3 min read",
    body: [
      { p: "A good report lets you check everything yourself. If you can't click through to every link, something is missing." },
      { h: "What a report should show" },
      { list: ["The website and page where your link is", "The words that are linked, and which of your pages it points to", "The type of link", "When it went live, and whether it's still live"] },
    ],
  },
];

export const fmtDate = (iso: string) =>
  new Date(iso + "T00:00:00").toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
