import { useEffect } from "react";
import { useLocation } from "react-router";

/*
 * Scroll-scrubbed motion for page content (no timers: everything follows the
 * scrollbar and runs backwards when you scroll up).
 *
 *  .sx-item      --e 0→1 as it rises into view, --x 0→1 as it leaves at the top
 *  .d-h1/.d-h2   split into words; each word lifts and turns into place in turn
 *                (--wi/--wn), and the hero headline spreads apart on the way out
 *
 * CSS for this lives under "SCROLL FX" in src/styles/inspo.css, behind
 * html.scrub, so without JS (or with reduced motion) the old reveals apply.
 */

function splitWords(h: HTMLElement) {
  if (h.dataset.split) return;
  h.dataset.split = "1";
  const walker = document.createTreeWalker(h, NodeFilter.SHOW_TEXT);
  const nodes: Text[] = [];
  while (walker.nextNode()) nodes.push(walker.currentNode as Text);
  let wi = 0;
  for (const t of nodes) {
    const parts = (t.textContent ?? "").split(/(\s+)/);
    if (!parts.some((p) => p.trim())) continue;
    const frag = document.createDocumentFragment();
    for (const p of parts) {
      if (!p) continue;
      if (!p.trim()) {
        frag.appendChild(document.createTextNode(p));
        continue;
      }
      const w = document.createElement("span");
      w.className = "w";
      w.textContent = p;
      w.style.setProperty("--wi", String(wi++));
      frag.appendChild(w);
    }
    t.replaceWith(frag);
  }
  h.style.setProperty("--wn", String(wi));
  h.classList.add("has-words");
}

const clamp = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);

export function ScrollFX() {
  const { pathname } = useLocation();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const root = document.documentElement;
    root.classList.add("scrub");

    let items: HTMLElement[] = [];
    let heads: HTMLElement[] = [];
    const collect = () => {
      document.querySelectorAll<HTMLElement>(".d-h1, .d-h2").forEach(splitWords);
      items = Array.from(document.querySelectorAll<HTMLElement>(".sx-item, .d-h1, .d-h2"));
      heads = Array.from(document.querySelectorAll<HTMLElement>(".d-hero .d-h1"));
    };

    const cache = new WeakMap<HTMLElement, string>();
    let raf = 0;
    const tick = () => {
      raf = requestAnimationFrame(tick);
      const vh = window.innerHeight;
      // read everything first…
      const rs = items.map((el) => el.getBoundingClientRect());
      // …then write
      for (let i = 0; i < items.length; i++) {
        const r = rs[i];
        if (r.bottom < -vh || r.top > vh * 2) continue;
        const el = items[i];
        // enter: from its top at 100% of the screen to 62% (staggered a touch by --i)
        const stagger = Number(el.style.getPropertyValue("--i") || 0) * 0.025;
        const e = clamp((vh - r.top) / (vh * 0.38) - stagger);
        // leave: as its bottom passes from 30% to 0% of the screen
        const x = clamp((vh * 0.3 - r.bottom) / (vh * 0.3));
        const key = e.toFixed(3) + x.toFixed(3);
        if (cache.get(el) === key) continue;
        cache.set(el, key);
        el.style.setProperty("--e", e.toFixed(3));
        el.style.setProperty("--x", x.toFixed(3));
      }
      // hero: the headline spreads apart as you scroll away from it
      for (const h of heads) {
        const sec = h.closest("section");
        if (!sec) continue;
        const p = clamp(window.scrollY / sec.offsetHeight).toFixed(3);
        if (cache.get(h) === p) continue;
        cache.set(h, p);
        h.style.setProperty("--out", p);
      }
    };
    raf = requestAnimationFrame(tick);

    let mt = 0;
    const remeasure = () => {
      clearTimeout(mt);
      mt = window.setTimeout(collect, 80);
    };
    const mo = new MutationObserver(remeasure);
    mo.observe(document.body, { childList: true, subtree: true });
    collect();

    return () => {
      cancelAnimationFrame(raf);
      mo.disconnect();
      clearTimeout(mt);
    };
  }, [pathname]);

  return null;
}
