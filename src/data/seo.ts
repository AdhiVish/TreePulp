/**
 * SEO source of truth (same setup as Shaffedits): every page's title +
 * description, and the business details Google reads (structured data).
 *  - at runtime by <Seo> (src/lib/ui.tsx), which prefers these over the page's own
 *  - at build time by vite.config.ts, which writes a static HTML copy of each
 *    route with these tags baked in (crawlers + link previews see them without
 *    running JavaScript), plus sitemap.xml and robots.txt.
 * Keep this file free of imports so vite.config.ts can load it.
 *
 * Location focus (2026-12-03): CHENNAI first, then other Indian cities
 * (Bangalore, Mumbai, Delhi, Hyderabad, Pune, Coimbatore), then worldwide.
 * Keywords = the Shaffedits keyword themes (creative agency, digital marketing
 * agency, best creative agency, branding agency, content creation agency, video
 * & reels editing, Instagram reels agency, social media marketing agency, social
 * media management services, content agency for startups, ad creative agency for
 * D2C brands), aimed at Tree Pulp's markets (UK, USA, Europe, Middle East, Asia,
 * Australia) instead of one city, plus Tree Pulp's own services (SEO agency,
 * backlinks / link building, web design, Google & Meta ads, influencer marketing).
 * Each keyword group is mapped to the ONE page that should rank for it.
 */

/** Public address: the live domain (treepulpandco.com, bought by the client 2026-12-03). */
export const SITE_URL = "https://treepulpandco.com";

export type PageSeo = { title: string; description: string };

export const PAGES: Record<string, PageSeo> = {
  // creative agency / digital marketing agency / best creative agency in Chennai + Indian cities
  "/": {
    title: "Tree Pulp & Co | Creative & Digital Marketing Agency in Chennai, India",
    description:
      "Tree Pulp & Co is a creative and digital marketing agency in Chennai for branding, SEO, backlinks, content, social media, websites and ads. Serving Bangalore, Mumbai, Delhi, Hyderabad and clients worldwide.",
  },
  "/about": {
    title: "About Tree Pulp & Co | Digital Marketing Agency in Chennai",
    description:
      "Meet Tree Pulp & Co, a young creative and digital marketing agency in Chennai. One team for branding, SEO, content, social media, websites and ads, for businesses across India and worldwide.",
  },
  "/services": {
    title: "Digital Marketing Services in Chennai: Branding, SEO, Social Media & Ads | Tree Pulp & Co",
    description:
      "Eight digital marketing services in Chennai under one roof: branding, SEO, backlink building, content creation, social media management, web design, Google & Meta ads and influencer marketing.",
  },
  // branding agency in Chennai
  "/services/branding-design": {
    title: "Branding Agency in Chennai: Logo & Brand Identity Design | Tree Pulp & Co",
    description:
      "Branding agency in Chennai for startups and growing businesses: logo design, colours, fonts, brand voice and a simple brand guide. Working with brands in Bangalore, Mumbai and across India.",
  },
  // SEO agency / SEO company in Chennai + India + international SEO
  "/services/seo-optimization": {
    title: "SEO Agency in Chennai: SEO Services in India & Worldwide | Tree Pulp & Co",
    description:
      "SEO company in Chennai that gets your business found on Google: keyword research, website check-ups, local SEO for Chennai, Bangalore, Mumbai, Delhi and Hyderabad, and international SEO.",
  },
  // backlinks / link building agency India
  "/services/backlink-acquisition": {
    title: "Link Building Agency in Chennai, India: Quality Backlinks | Tree Pulp & Co",
    description:
      "Link building agency in Chennai, India for real backlinks on trusted, relevant websites. Guest posts and outreach that lift your Google ranking, with every link reported.",
  },
  // content creation agency / video & reels editing / Instagram reels agency in Chennai
  "/services/content-creation": {
    title: "Content Creation Agency in Chennai: Video & Reels Editing | Tree Pulp & Co",
    description:
      "Content creation agency in Chennai for blog posts, website copy, graphics, video editing and Instagram reels editing, for brands in Chennai, Bangalore, Mumbai and across India.",
  },
  // social media marketing agency / social media management services in Chennai
  "/services/social-media-management": {
    title: "Social Media Marketing Agency in Chennai | Tree Pulp & Co",
    description:
      "Social media management services in Chennai: planning, post design, reels, posting on time and replying to followers. A social media marketing agency for startups across India.",
  },
  // website design company in Chennai
  "/services/web-design-development": {
    title: "Website Design & Development Company in Chennai | Tree Pulp & Co",
    description:
      "Website design company in Chennai building fast, modern websites from scratch: mobile-ready, easy to update and set up to be found on Google. For businesses across India and abroad.",
  },
  // Google ads / Meta ads agency in Chennai, ad creative agency for D2C brands
  "/services/google-meta-ads": {
    title: "Google & Meta Ads Agency in Chennai for D2C Brands | Tree Pulp & Co",
    description:
      "Google, Facebook and Instagram ads agency in Chennai: targeting, scroll-stopping ad creatives and testing. An ad creative agency for D2C brands and startups in India.",
  },
  // influencer marketing agency in Chennai / India
  "/services/influencer-marketing": {
    title: "Influencer Marketing Agency in Chennai, India | Tree Pulp & Co",
    description:
      "Influencer marketing agency in Chennai: we find creators your customers follow across India, agree the deal and manage the whole campaign.",
  },
  "/insights": {
    title: "Digital Marketing & SEO Blog | Tree Pulp & Co, Chennai",
    description: "Simple tips on SEO, backlinks, social media, ads and growing your business online, from a digital marketing agency in Chennai.",
  },
  "/insights/what-makes-a-backlink-worth-earning": {
    title: "What Makes a Good Backlink? | Tree Pulp & Co",
    description: "Not all links are equal. How to tell a backlink that helps your Google ranking from one that doesn't.",
  },
  "/insights/multilingual-link-building-europe": {
    title: "International SEO: Speak Your Customers' Language Online | Tree Pulp & Co",
    description: "Why links and content in English only aren't enough to be found in Germany, France and beyond.",
  },
  "/insights/digital-pr-for-cybersecurity-brands": {
    title: "Digital PR: How to Get Your Brand in the News | Tree Pulp & Co",
    description: "Journalists want real stories. How to give them one, and get your brand mentioned and linked.",
  },
  "/insights/reading-a-link-building-report": {
    title: "How to Read an SEO Report (and What to Ask Your Agency) | Tree Pulp & Co",
    description: "What every honest SEO and link building report should show you, and the warning signs that something is hidden.",
  },
  "/contact": {
    title: "Contact Tree Pulp & Co | Digital Marketing Agency in Chennai",
    description: "Tell us about your business. Our Chennai team replies within one working day with a plan and price made for you.",
  },
  "/privacy-policy": {
    title: "Privacy & Cookie Policy | Tree Pulp & Co",
    description: "How Tree Pulp & Co collects, uses and protects personal data, and how this website uses cookies.",
  },
};

/** Business details for structured data (email + phone confirmed by the user 2026-12-03). */
export const BUSINESS = {
  name: "Tree Pulp & Co",
  legalName: "TREE PULP & CO",
  email: "treepulpco@gmail.com",
  phone: "+91-95857-55594",
  // Chennai first (local SEO), then the Indian cities we target, then international markets
  street: "No. 33/69, 2nd Floor, Moore Street, Mannady",
  postcode: "600001",
  city: "Chennai",
  region: "Tamil Nadu",
  country: "IN",
  areaServed: [
    { type: "City", name: "Chennai" },
    { type: "City", name: "Bangalore" },
    { type: "City", name: "Mumbai" },
    { type: "City", name: "Delhi" },
    { type: "City", name: "Hyderabad" },
    { type: "City", name: "Pune" },
    { type: "City", name: "Coimbatore" },
    { type: "Country", name: "India" },
    { type: "Place", name: "United Kingdom" },
    { type: "Place", name: "United States" },
    { type: "Place", name: "Europe" },
    { type: "Place", name: "Middle East" },
    { type: "Place", name: "Australia" },
  ],
  services: [
    "Branding & Design",
    "SEO",
    "Link Building",
    "Content Creation",
    "Video & Reels Editing",
    "Social Media Management",
    "Website Design & Development",
    "Google & Meta Ads",
    "Influencer Marketing",
  ],
};

/** Structured data (JSON-LD) on every page: the business + the website. */
export function structuredData(siteUrl: string) {
  const b = BUSINESS;
  return [
    {
      "@context": "https://schema.org",
      "@type": "ProfessionalService",
      "@id": `${siteUrl}/#business`,
      name: b.name,
      legalName: b.legalName,
      description: PAGES["/"].description,
      url: `${siteUrl}/`,
      logo: `${siteUrl}/favicon.svg`,
      email: b.email,
      telephone: b.phone,
      address: { "@type": "PostalAddress", streetAddress: b.street, postalCode: b.postcode, addressLocality: b.city, addressRegion: b.region, addressCountry: b.country },
      areaServed: b.areaServed.map(({ type, name }) => ({ "@type": type, name })),
      knowsAbout: b.services,
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Digital marketing services",
        itemListElement: b.services.map((s) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: s } })),
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      name: b.name,
      url: `${siteUrl}/`,
      publisher: { "@id": `${siteUrl}/#business` },
    },
  ];
}
