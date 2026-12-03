import { useEffect, useRef } from "react";
import { useLocation } from "react-router";
import { startSwarm, type Swarm } from "./swarm";

/*
 * One particle swarm behind the whole site (fixed canvas, never unmounts).
 *
 * Every section on a page has a shape (data-shape, or a default from the
 * route's list below), a side for the swarm (data-side: left/right/center)
 * and a brightness (data-bright, 0–1). As you scroll from one section's
 * centre to the next, the swarm holds its shape while you read, then flows
 * slowly into the next one. On a page change it flows from the shape it was
 * in to the new page's first shape.
 */

// Each subpage has its own signature shape (procedural shapes 9-24 in swarm.ts),
// which returns between the page's sections, with a home shape in between.
const DEFAULTS: [RegExp, number[]][] = [
  [/^\/about/, [10, 0, 10, 7]], // torus knot: interwoven relationships
  [/^\/services\/branding-design/, [15, 8, 15, 2]], // a flower: a brand in bloom
  [/^\/services\/seo-optimization/, [17, 5, 17, 6]], // a crystal: clarity in search
  [/^\/services\/backlink-acquisition/, [9, 5, 9, 3]], // a chain of links
  [/^\/services\/content-creation/, [24, 4, 24, 7]], // a rippling sheet of paper
  [/^\/services\/social-media/, [16, 4, 16, 1]], // ripples spreading out
  [/^\/services\/web-design/, [18, 5, 18, 2]], // a cube within a cube: structure
  [/^\/services\/google-meta-ads/, [14, 8, 14, 6]], // a tornado: reach
  [/^\/services\/influencer/, [13, 7, 13, 0]], // infinity loop: creator and audience
  [/^\/services/, [12, 2, 12, 5]], // eight orbs: eight services
  [/^\/insights\/.+/, [24, 4, 24, 7]], // a rippling sheet of paper
  [/^\/insights/, [20, 4, 20, 2]], // a Moebius strip
  [/^\/contact/, [19, 7, 19, 8]], // two spheres joined: connection
  [/^\/privacy/, [21, 4]], // a shield
  [/.*/, [22, 6]], // drifting dust (not found)
];

type Sec = { el: HTMLElement; shape: number; side: number; bright: number };

const smooth = (a: number, b: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

export function SwarmBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const swarmRef = useRef<Swarm | null>(null);
  const { pathname } = useLocation();
  const pathRef = useRef(pathname);
  const changeRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    if (!canvasRef.current) return;
    const swarm = startSwarm(canvasRef.current);
    swarmRef.current = swarm;
    const phone = window.matchMedia("(max-width: 900px)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let secs: Sec[] = [];
    let centres: number[] = [];
    // slow blur-up reveals: any .sx block gets .in once it's on screen
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && e.target.classList.add("in")), { rootMargin: "0px 0px -15% 0px" });
    const collect = () => {
      document.querySelectorAll(".sx:not(.in)").forEach((el) => io.observe(el));
      const list = DEFAULTS.find(([r]) => r.test(pathRef.current))![1];
      const els = Array.from(document.querySelectorAll<HTMLElement>("main section, main article, footer[data-shape]")).filter(
        (el) => !el.parentElement?.closest("main section, main article") && el.offsetHeight > 120,
      );
      let auto = 0;
      secs = els.map((el, i) => {
        const ds = el.dataset;
        const shape = ds.shape !== undefined ? Number(ds.shape) : list[auto++ % list.length];
        const sideStr = ds.side ?? (i === 0 ? "right" : "center");
        const side = phone ? 0 : sideStr === "right" ? 1 : sideStr === "left" ? -1 : 0;
        let bright = ds.bright !== undefined ? Number(ds.bright) : i === 0 ? 1 : 0.26;
        if (phone && i > 0) bright *= 0.75;
        return { el, shape, side, bright };
      });
      stale = false;
      const vh = window.innerHeight;
      centres = secs.map(({ el }) => {
        const r = el.getBoundingClientRect();
        return r.top + window.scrollY + Math.min(r.height, vh * 1.1) / 2 - vh / 2;
      });
    };

    // q = continuous position along the page's sections (smoothed, so morphs are slow and silky)
    let q = 0;
    let qs = 0;
    // page change: flow from the old shape to the new page's first shape
    let flow: { from: number; t: number } | null = null;
    let lastShape = 0;
    // sections of the old page are stale until the new page has been measured
    let stale = false;
    changeRef.current = () => {
      flow = { from: lastShape, t: 0 };
      q = qs = 0;
      stale = true;
      lastY = window.scrollY;
      vel = 0;
      requestAnimationFrame(() => requestAnimationFrame(collect));
    };

    let raf = 0;
    let last = performance.now();
    let lastY = window.scrollY;
    let vel = 0;
    let spin = 0;
    const tick = (now: number) => {
      raf = requestAnimationFrame(tick);
      const dt = Math.min(0.1, (now - last) / 1000);
      last = now;
      if (!secs.length) return;
      const s = window.scrollY;
      const n = secs.length;
      let target = 0;
      if (n > 1) {
        if (s >= centres[n - 1]) target = n - 1;
        else if (s > centres[0])
          for (let i = 0; i < n - 1; i++) {
            if (s < centres[i + 1]) {
              const f = (s - centres[i]) / Math.max(1, centres[i + 1] - centres[i]);
              // hold the shape while reading, morph in the gap between sections
              target = i + smooth(0.12, 0.92, f);
              break;
            }
          }
      }
      q = target;
      // follows the scrollbar closely (scrubbed, reversible), just smoothed enough to feel silky
      qs += (q - qs) * (reduced ? 1 : 1 - Math.exp(-dt * 4.5));
      // scroll speed in screens per second (smoothed), and a turn driven by page position
      const vh = window.innerHeight || 1;
      // a jump (route change, scroll reset, anchor link) is not a scroll: no burst, no spin back
      const ds = s - lastY;
      lastY = s;
      const jump = Math.abs(ds) > vh * 0.9 || stale;
      const rawV = !jump && dt > 0 ? ds / dt / vh : 0;
      if (!jump) spin += (ds / vh) * 0.32;
      vel += (Math.max(-4, Math.min(4, rawV)) - vel) * (1 - Math.exp(-dt * 8));
      const i0 = Math.min(n - 1, Math.floor(qs));
      const i1 = Math.min(n - 1, i0 + 1);
      const ft = qs - i0;
      const A = secs[i0], B = secs[i1];
      let state = {
        a: A.shape,
        b: B.shape,
        t: ft,
        side: A.side + (B.side - A.side) * ft,
        bright: A.bright + (B.bright - A.bright) * ft,
        vel,
        spin,
      };
      if (flow) {
        flow.t = Math.min(1, flow.t + dt / 2.2);
        state = { ...state, a: flow.from, b: secs[0].shape, t: flow.t };
        if (flow.t >= 1) flow = null;
      }
      lastShape = state.t > 0.5 ? state.b : state.a;
      swarm.set(state);
    };
    raf = requestAnimationFrame(tick);

    // re-measure when the page's content or size changes (pages load lazily)
    let mt = 0;
    const remeasure = () => {
      clearTimeout(mt);
      mt = window.setTimeout(collect, 120);
    };
    const mo = new MutationObserver(remeasure);
    mo.observe(document.body, { childList: true, subtree: true });
    const ro = new ResizeObserver(remeasure);
    ro.observe(document.body);
    collect();

    return () => {
      cancelAnimationFrame(raf);
      mo.disconnect();
      ro.disconnect();
      io.disconnect();
      clearTimeout(mt);
      swarm.destroy();
    };
  }, []);

  useEffect(() => {
    if (pathRef.current === pathname) return;
    pathRef.current = pathname;
    changeRef.current?.();
  }, [pathname]);

  return <canvas ref={canvasRef} className="swarm-bg" aria-hidden />;
}
