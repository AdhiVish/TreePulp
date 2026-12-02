import { HOME_FAQS, SERVICES } from "../data/site";
import { PAGES } from "./knowledge";

/*
 * Mango's offline mode: used when the local AI endpoint isn't available
 * (no API key yet, or the static live site). Simple keyword matching over the
 * site content — it can answer the common questions and open pages.
 */

const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9& ]+/g, " ");

const GO_WORDS = /\b(where|go to|take me|open|show me|navigate|find|link|page)\b/;

function bestPage(q: string) {
  let best: { path: string; name: string; score: number } | null = null;
  for (const p of PAGES) {
    if (p.name.startsWith("Article:")) continue;
    let score = 0;
    for (const k of p.keywords) if (q.includes(k)) score += k.length > 5 ? 2 : 1;
    if (score && (!best || score > best.score)) best = { path: p.path, name: p.name, score };
  }
  return best;
}

export function offlineAnswer(question: string): { reply: string; navigate: string | null } {
  const q = norm(question);

  // greetings
  if (/^(hi|hello|hey|yo|hii+)\b/.test(q.trim())) {
    return { reply: "Hi, I'm Mango! Ask me about our services, prices, or where to find something on the site.", navigate: null };
  }

  // "where is / take me to …"
  const page = bestPage(q);
  if (page && GO_WORDS.test(q)) {
    return { reply: `Sure, taking you to ${page.name} now.`, navigate: page.path };
  }

  // a specific service
  const service = SERVICES.find((s) => norm(s.name).split(" ").filter((w) => w.length > 3).some((w) => q.includes(w)));
  if (service) {
    return { reply: `${service.short} Want to see the details? I'll open the ${service.name} page.`, navigate: `/services/${service.slug}` };
  }

  // prices
  if (/\b(price|cost|how much|pricing|package|budget|fee)\b/.test(q)) {
    return { reply: "We don't have fixed packages — every business is different. After a short call we send you a clear plan and price. Want to get in touch?", navigate: "/contact" };
  }

  // the FAQ with the most shared words
  let bestFaq: { a: string; score: number } | null = null;
  for (const f of HOME_FAQS) {
    const words = norm(f.q).split(" ").filter((w) => w.length > 3);
    const score = words.filter((w) => q.includes(w)).length;
    if (score && (!bestFaq || score > bestFaq.score)) bestFaq = { a: f.a, score };
  }
  if (bestFaq) return { reply: bestFaq.a, navigate: null };

  if (page) return { reply: `I think you're looking for ${page.name} — taking you there.`, navigate: page.path };

  return {
    reply: "I'm not sure about that one. I can tell you about our eight services, how we work, or take you to any page. Or you can ask the team directly on the Contact page.",
    navigate: null,
  };
}
