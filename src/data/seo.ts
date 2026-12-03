/**
 * SEO source of truth (same setup as Shaffedits): every page's title +
 * description, and the business details Google reads (structured data).
 *  - at runtime by <Seo> (src/lib/ui.tsx), which prefers these over the page's own
 *  - at build time by vite.config.ts, which writes a static HTML copy of each
 *    route with these tags baked in (crawlers + link previews see them without
 *    running JavaScript), plus sitemap.xml and robots.txt.
 * Keep this file free of imports so vite.config.ts can load it.
 *
 * Keywords = the Shaffedits keyword themes (creative agency, digital marketing
 * agency, best creative agency, branding agency, content creation agency, video
 * & reels editing, Instagram reels agency, social media marketing agency, social
 * media management services, content agency for startups, ad creative agency for
 * D2C brands), aimed at Tree Pulp's markets (UK, USA, Europe, Middle East, Asia,
 * Australia) instead of one city, plus Tree Pulp's own services (SEO agency,
 * backlinks / link building, web design, Google & Meta ads, influencer marketing).
 * Each keyword group is mapped to the ONE page that should rank for it.
 */

/** Public address. CHANGE to the real domain (e.g. "https://www.treepulpandco.com") at launch. */
export const SITE_URL = "https://adhivish.github.io/TreePulp";

export type PageSeo = { title: string; description: string };

export const PAGES: Record<string, PageSeo> = {
  // creative agency / digital marketing agency / best creative agency / content agency for startups
  "/": {
    title: "Tree Pulp & Co | Creative & Digital Marketing Agency for Growing Businesses",
    description:
      "Tree Pulp & Co is a creative and digital marketing agency for startups and growing businesses in the UK, USA, Europe and beyond: branding, SEO, backlinks, content, social media, websites and ads.",
  },
  "/about": {
    title: "About Tree Pulp & Co | Creative & Digital Marketing Agency",
    description:
      "Meet Tree Pulp & Co, a young creative and digital marketing agency. One team for branding, SEO, content, social media, websites and ads, for businesses worldwide.",
  },
  "/services": {
    title: "Digital Marketing Services: Branding, SEO, Social Media & Ads | Tree Pulp & Co",
    description:
      "Eight digital marketing services under one roof: branding, SEO, backlink building, content creation, social media management, web design, Google & Meta ads and influencer marketing.",
  },
  // branding agency
  "/services/branding-design": {
    title: "Branding Agency: Logo, Brand Identity & Design | Tree Pulp & Co",
    description:
      "Branding agency for startups and growing businesses: logo design, colours, fonts, brand voice and a simple brand guide, so your business is remembered everywhere.",
  },
  // SEO agency / international SEO
  "/services/seo-optimization": {
    title: "SEO Agency: SEO Services for the UK, USA & Europe | Tree Pulp & Co",
    description:
      "SEO services that get your business found on Google: keyword research, website check-ups, on-page SEO and international SEO for the UK, USA, Europe and more.",
  },
  // backlinks / link building agency
  "/services/backlink-acquisition": {
    title: "Link Building Agency: Quality Backlinks & Guest Posts | Tree Pulp & Co",
    description:
      "Link building agency for real backlinks on trusted, relevant websites. Guest posts and outreach that lift your Google ranking, with every link reported.",
  },
  // content creation agency / video & reels editing / Instagram reels agency
  "/services/content-creation": {
    title: "Content Creation Agency: Blogs, Video & Reels Editing | Tree Pulp & Co",
    description:
      "Content creation agency for blog posts, website copy, graphics, video editing and Instagram reels editing, written in your voice and made to be found on Google.",
  },
  // social media marketing agency / social media management services
  "/services/social-media-management": {
    title: "Social Media Marketing & Management Agency | Tree Pulp & Co",
    description:
      "Social media management services: planning, post design, reels, posting on time and replying to followers. A social media marketing agency for startups and growing brands.",
  },
  "/services/web-design-development": {
    title: "Website Design & Development Agency | Tree Pulp & Co",
    description:
      "Fast, modern websites designed and built from scratch: mobile-ready, easy to update and set up to be found on Google from day one.",
  },
  // ad creative agency for D2C brands / Google & Meta ads
  "/services/google-meta-ads": {
    title: "Google & Meta Ads Agency: Ad Creatives for D2C Brands | Tree Pulp & Co",
    description:
      "Google, Facebook and Instagram ads that bring in customers: targeting, scroll-stopping ad creatives and testing. An ad creative agency for D2C brands and startups.",
  },
  "/services/influencer-marketing": {
    title: "Influencer Marketing Agency | Tree Pulp & Co",
    description:
      "Influencer marketing campaigns with creators your customers follow: finding the right creators, agreeing the deal and managing the whole campaign.",
  },
  "/insights": {
    title: "Digital Marketing & SEO Blog | Tree Pulp & Co",
    description: "Simple tips on SEO, backlinks, social media, ads and growing your business online.",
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
    title: "Contact Tree Pulp & Co | Get a Free Quote",
    description: "Tell us about your business. We reply within one working day with a plan and price made for you.",
  },
  "/privacy-policy": {
    title: "Privacy & Cookie Policy | Tree Pulp & Co",
    description: "How Tree Pulp & Co collects, uses and protects personal data, and how this website uses cookies.",
  },
};

/** Business details for structured data. PLACEHOLDER email until the client confirms. */
export const BUSINESS = {
  name: "Tree Pulp & Co",
  legalName: "TREE PULP & CO",
  email: "enquiries@treepulpandco.com",
  areaServed: ["United Kingdom", "United States", "Europe", "Switzerland", "Middle East", "Asia", "Australia"],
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
      areaServed: b.areaServed.map((name) => ({ "@type": "Place", name })),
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
