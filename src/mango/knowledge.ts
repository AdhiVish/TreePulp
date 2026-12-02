import { BRAND, HOME_FAQS, POSTS, PROCESS, SERVICES, WHY } from "../data/site";

/*
 * Mango's knowledge: everything it may say comes from the site's own content
 * (src/data/site.ts), so when the content changes, Mango's answers change too.
 * Used by the local server endpoint (with Claude) and by the offline fallback.
 */

export type MangoPage = { path: string; name: string; keywords: string[] };

/** The only places Mango may send a visitor. */
export const PAGES: MangoPage[] = [
  { path: "/", name: "Home", keywords: ["home", "start", "main", "front"] },
  { path: "/about", name: "About us", keywords: ["about", "who", "team", "story", "company"] },
  { path: "/services", name: "Services", keywords: ["services", "what you do", "offer", "everything"] },
  ...SERVICES.map((s) => ({
    path: `/services/${s.slug}`,
    name: s.name,
    keywords: s.name.toLowerCase().replace(/&/g, " ").split(/\s+/).filter((w) => w.length > 2),
  })),
  { path: "/insights", name: "Blog", keywords: ["blog", "insights", "articles", "tips", "posts", "read"] },
  ...POSTS.map((p) => ({ path: `/insights/${p.slug}`, name: `Article: ${p.title}`, keywords: [] })),
  { path: "/contact", name: "Contact", keywords: ["contact", "talk", "quote", "email", "reach", "message", "hire", "start a project"] },
  { path: "/privacy-policy", name: "Privacy policy", keywords: ["privacy", "cookies", "data", "gdpr"] },
];

export const PATHS = PAGES.map((p) => p.path);

/** The site's content as plain text, for the model's system prompt. */
export function knowledgeText() {
  const lines: string[] = [];
  lines.push(`# ${BRAND.name}`, BRAND.tagline, `Email: ${BRAND.email}`, `Markets: ${BRAND.markets.join(", ")}`, "");
  lines.push("## Services");
  for (const s of SERVICES) {
    lines.push(`### ${s.name} (page: /services/${s.slug})`, s.intro);
    lines.push("Includes: " + s.includes.map((x) => `${x.title} — ${x.text}`).join(" | "));
    lines.push("You get: " + s.deliverables.join("; "));
    lines.push("Good for: " + s.fit.join("; "));
    for (const f of s.faqs) lines.push(`Q: ${f.q} A: ${f.a}`);
    lines.push("");
  }
  lines.push("## Why us");
  for (const w of WHY) lines.push(`- ${w.title}: ${w.text}`);
  lines.push("", "## How we work (6 steps)");
  PROCESS.forEach((p, i) => lines.push(`${i + 1}. ${p.title}: ${p.text}`));
  lines.push("", "## Common questions");
  for (const f of HOME_FAQS) lines.push(`Q: ${f.q} A: ${f.a}`);
  lines.push("", "## Blog articles");
  for (const p of POSTS) lines.push(`- "${p.title}" (page: /insights/${p.slug}): ${p.excerpt}`);
  lines.push("", "## Pages on the site");
  for (const p of PAGES) lines.push(`- ${p.name}: ${p.path}`);
  return lines.join("\n");
}

export const SYSTEM_PROMPT = `You are Mango, the friendly assistant on the TREE PULP & CO website. TREE PULP & CO is a young digital marketing agency.

Answer visitors' questions using only the website content below. Write the way the site does: short, warm and plain, with no jargon. Keep most replies to two or three sentences. If the content doesn't answer a question (for example exact prices, which the agency only gives after a short call), say so honestly and suggest the Contact page. Don't make up facts, clients, numbers or prices. The client reviews on the site are placeholders, so never quote them as real.

You can also take the visitor to a page. Set "navigate" to a page path from the list whenever the visitor asks where something is, asks to go somewhere, or would clearly be helped by opening a page (for example: "where is the blog" → "/insights"; "I want a website" → "/services/web-design-development"; "how do I hire you" → "/contact"). When you navigate, say in the reply where you're taking them. Otherwise set "navigate" to null.

Reply in the visitor's language.

<website_content>
${knowledgeText()}
</website_content>`;
