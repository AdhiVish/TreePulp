import { useEffect, useMemo, useRef, useState } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router";
import { AnimatePresence, motion, useMotionValueEvent, useScroll, useSpring } from "motion/react";
import { ArrowRight, CornerDownLeft, FileText, Layers, Lock, Search, Sparkles, X } from "lucide-react";
import { BRAND, CASES, NAV, POSTS, SERVICES } from "@/data/site";
import { Icon } from "@/lib/ui";
import { Mark } from "./Logo";

const HOST = BRAND.domain.replace(/^https?:\/\/(www\.)?/, "");
const COUNTS: Record<string, number> = { "/services": SERVICES.length, "/insights": POSTS.length, "/work": CASES.length };

/* ================================================================ header
   The site as a search engine: an address bar that types the current URL,
   result-style tabs beneath it, and a ⌘K palette whose results read like listings. */

export function Header() {
  const { pathname } = useLocation();
  const [palette, setPalette] = useState(false);
  const [solid, setSolid] = useState(false);
  const [tabsHidden, setTabsHidden] = useState(false);
  const { scrollY, scrollYProgress } = useScroll();
  const crawl = useSpring(scrollYProgress, { stiffness: 140, damping: 30 });

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setSolid(y > 24);
    if (y < 120) setTabsHidden(false);
    else if (y > prev + 4) setTabsHidden(true);
    else if (y < prev - 6) setTabsHidden(false);
  });

  // ⌘K / Ctrl+K / "/" opens the palette
  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      const typing = /INPUT|TEXTAREA|SELECT/.test((e.target as HTMLElement)?.tagName);
      if ((e.key.toLowerCase() === "k" && (e.metaKey || e.ctrlKey)) || (e.key === "/" && !typing)) {
        e.preventDefault();
        setPalette((v) => !v);
      }
    };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, []);
  useEffect(() => setPalette(false), [pathname]);

  return (
    <>
      <header
        className="fixed inset-x-0 top-0 z-50 transition-[background,box-shadow] duration-500"
        style={{
          background: solid ? "rgba(11,16,32,.86)" : "linear-gradient(rgba(11,16,32,.55), rgba(11,16,32,0))",
          boxShadow: solid ? "0 1px 0 rgba(169,155,255,.12), 0 20px 40px -30px rgba(0,0,0,.7)" : "none",
          backdropFilter: solid ? "blur(10px) saturate(1.2)" : "none",
        }}
      >
        <div className="wrap flex h-[66px] items-center gap-3 md:gap-6">
          <Link to="/" aria-label="TREE PULP & CO home" className="flex shrink-0 items-center gap-2.5">
            <Mark size={30} />
            <span className="font-h hidden text-[16px] leading-none font-extrabold tracking-[-0.02em] text-white sm:block">
              TREE PULP <span className="text-lilac">&amp; CO</span>
            </span>
          </Link>

          <AddressBar pathname={pathname} crawl={crawl} onOpen={() => setPalette(true)} />

          <Link to="/contact" className="btn hidden !h-[44px] !rounded-[14px] !px-5 !text-[14px] md:inline-flex">
            Discuss Your Project <ArrowRight size={16} className="arr" />
          </Link>
        </div>

        {/* result tabs */}
        <motion.nav
          aria-label="Main"
          initial={false}
          animate={{ height: tabsHidden ? 0 : 46, opacity: tabsHidden ? 0 : 1 }}
          transition={{ duration: 0.35, ease: [0.2, 0.8, 0.2, 1] }}
          className="overflow-hidden border-t border-white/[.06]"
        >
          <div className="wrap no-scrollbar flex h-[46px] items-stretch gap-1 overflow-x-auto">
            {NAV.map((n) => {
              const on = n.to === "/" ? pathname === "/" : pathname.startsWith(n.to);
              return (
                <NavLink key={n.to} to={n.to} className={"relative flex shrink-0 items-center gap-2 px-3 text-[14px] font-medium transition-colors md:px-4 " + (on ? "text-white" : "text-[#9aa3bd] hover:text-white")}>
                  {n.label}
                  {COUNTS[n.to] != null && (
                    <span className={"mono rounded-md px-1.5 py-0.5 text-[10.5px] " + (on ? "bg-violet text-white" : "bg-white/[.07] text-[#9aa3bd]")}>{COUNTS[n.to]}</span>
                  )}
                  {on && <motion.span layoutId="tab-line" className="absolute inset-x-2 bottom-0 h-[3px] rounded-t-full" style={{ background: "var(--grad-deep)" }} transition={{ type: "spring", stiffness: 420, damping: 34 }} />}
                </NavLink>
              );
            })}
            <span className="mono ml-auto hidden shrink-0 items-center text-[11px] tracking-[.08em] text-[#6f7896] lg:flex">
              About {SERVICES.length + CASES.length + POSTS.length + 4} results · {BRAND.markets.length} markets
            </span>
          </div>
        </motion.nav>
      </header>

      <CommandPalette open={palette} onClose={() => setPalette(false)} />
    </>
  );
}

/** Fake browser address bar: retypes the URL on every route change; the crawl line fills with scroll. */
function AddressBar({ pathname, crawl, onOpen }: { pathname: string; crawl: import("motion/react").MotionValue<number>; onOpen: () => void }) {
  const [typed, setTyped] = useState(pathname === "/" ? "" : pathname);
  const [loading, setLoading] = useState(false);
  const first = useRef(true);
  useEffect(() => {
    const target = pathname === "/" ? "" : pathname;
    if (first.current) { first.current = false; setTyped(target); return; }
    setLoading(true);
    let i = 0;
    setTyped("");
    const t = setInterval(() => {
      i += 2;
      setTyped(target.slice(0, i));
      if (i >= target.length) clearInterval(t);
    }, 16);
    const l = setTimeout(() => setLoading(false), 700);
    return () => { clearInterval(t); clearTimeout(l); };
  }, [pathname]);
  const mac = typeof navigator !== "undefined" && /Mac|iPhone|iPad/.test(navigator.platform);

  return (
    <button
      type="button"
      onClick={onOpen}
      aria-label="Search the site"
      className="group relative flex h-[44px] min-w-0 flex-1 items-center gap-2.5 overflow-hidden rounded-[14px] bg-white/[.05] pr-2 pl-3.5 text-left ring-1 ring-white/10 transition-[background,box-shadow] hover:bg-white/[.08] hover:ring-[rgba(169,155,255,.45)] md:mx-auto md:max-w-[560px]"
    >
      <Lock size={13} className="shrink-0 text-mint" />
      <span className="mono min-w-0 flex-1 truncate text-[12.5px]">
        <span className="text-[#6f7896]">{HOST}</span>
        <span className="text-white">{typed}</span>
        <span className="ml-px inline-block h-[14px] w-[7px] translate-y-[2px] animate-pulse bg-lilac/80" />
      </span>
      <span className="hidden items-center gap-1.5 text-[12px] text-[#6f7896] transition-colors group-hover:text-white sm:flex">
        <Search size={14} /> <span className="hidden lg:inline">Search pages</span>
      </span>
      <kbd className="mono hidden rounded-md bg-white/[.07] px-1.5 py-0.5 text-[10.5px] text-[#9aa3bd] ring-1 ring-white/10 sm:block">{mac ? "⌘K" : "Ctrl K"}</kbd>
      <span className="grid h-8 w-8 shrink-0 place-items-center rounded-[10px] bg-violet text-white sm:hidden"><Search size={15} /></span>

      {/* crawl line: scroll progress, or a page-load sweep right after navigating */}
      <motion.span aria-hidden className="absolute bottom-0 left-0 h-[2px] w-full origin-left" style={{ scaleX: crawl, background: "var(--grad)" }} />
      {loading && (
        <motion.span aria-hidden className="absolute bottom-0 left-0 h-[2px] w-1/3 bg-mint shadow-[0_0_12px_#5ee6b8]" initial={{ x: "-100%" }} animate={{ x: "320%" }} transition={{ duration: 0.7, ease: "easeInOut" }} />
      )}
    </button>
  );
}

/* ================================================================ palette */

interface Hit { to: string; title: string; desc: string; group: string; icon: React.ReactNode }

function CommandPalette({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [q, setQ] = useState("");
  const [sel, setSel] = useState(0);
  const nav = useNavigate();
  const input = useRef<HTMLInputElement>(null);
  const list = useRef<HTMLDivElement>(null);

  const all: Hit[] = useMemo(() => [
    ...NAV.map((n) => ({ to: n.to, title: n.label, desc: n.to === "/" ? BRAND.tagline : `TREE PULP & CO — ${n.label}`, group: "Pages", icon: <FileText size={17} /> })),
    ...SERVICES.map((s) => ({ to: `/services/${s.slug}`, title: s.name, desc: s.short, group: "Services", icon: <Icon k={s.icon} size={17} /> })),
    ...CASES.map((c) => ({ to: `/work/${c.slug}`, title: c.approved ? c.client : c.alias, desc: c.overview, group: "Case studies", icon: <Layers size={17} /> })),
    ...POSTS.map((p) => ({ to: `/insights/${p.slug}`, title: p.title, desc: p.excerpt, group: "Insights", icon: <Sparkles size={17} /> })),
  ], []);
  const hits = useMemo(() => {
    const t = q.trim().toLowerCase();
    if (!t) return all;
    return all.filter((h) => (h.title + " " + h.desc + " " + h.group).toLowerCase().includes(t));
  }, [q, all]);

  useEffect(() => {
    if (!open) return;
    setQ(""); setSel(0);
    window.__lenis?.stop();
    document.documentElement.style.overflow = "hidden";
    const t = setTimeout(() => input.current?.focus(), 60);
    return () => { clearTimeout(t); window.__lenis?.start(); document.documentElement.style.overflow = ""; };
  }, [open]);
  useEffect(() => setSel(0), [q]);
  useEffect(() => {
    list.current?.querySelector(`[data-i="${sel}"]`)?.scrollIntoView({ block: "nearest" });
  }, [sel]);

  const go = (h?: Hit) => { if (h) { nav(h.to); onClose(); } };
  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") onClose();
    else if (e.key === "ArrowDown") { e.preventDefault(); setSel((s) => Math.min(hits.length - 1, s + 1)); }
    else if (e.key === "ArrowUp") { e.preventDefault(); setSel((s) => Math.max(0, s - 1)); }
    else if (e.key === "Enter") go(hits[sel]);
  };

  let lastGroup = "";
  return (
    <AnimatePresence>
      {open && (
        <motion.div className="fixed inset-0 z-[80] flex items-start justify-center px-3 pt-3 sm:px-6 sm:pt-[11vh]" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}>
          <div className="absolute inset-0 bg-[rgba(6,9,20,.72)] backdrop-blur-[6px]" onClick={onClose} />
          <motion.div
            role="dialog" aria-label="Search the site"
            initial={{ opacity: 0, y: -16, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ type: "spring", stiffness: 380, damping: 32 }}
            className="relative flex max-h-[calc(100svh-24px)] w-full max-w-[720px] flex-col overflow-hidden rounded-[22px] bg-[#0f1528] text-white shadow-[inset_0_0_0_1px_rgba(169,155,255,.18),0_50px_120px_-30px_rgba(0,0,0,.9)] sm:max-h-[74vh]"
            onKeyDown={onKey}
          >
            <div className="flex items-center gap-3 border-b border-white/[.07] px-5">
              <Search size={19} className="shrink-0 text-lilac" />
              <input
                ref={input} value={q} onChange={(e) => setQ(e.target.value)}
                placeholder="Search services, case studies, insights…"
                className="h-[64px] min-w-0 flex-1 bg-transparent text-[17px] text-white outline-none placeholder:text-[#6f7896]"
              />
              <button type="button" onClick={onClose} className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-white/[.06] text-[#9aa3bd] hover:text-white" aria-label="Close search"><X size={17} /></button>
            </div>
            <p className="mono px-5 pt-3 text-[11px] text-[#6f7896]">About {hits.length} result{hits.length === 1 ? "" : "s"}</p>

            <div ref={list} className="no-scrollbar flex-1 overflow-y-auto px-2.5 py-2" data-lenis-prevent>
              {hits.length === 0 && (
                <div className="px-3 py-10 text-center">
                  <p className="font-h text-[18px] font-bold">No results for “{q}”</p>
                  <p className="mt-1 text-[14px] text-[#9aa3bd]">Tell us what you're looking for instead.</p>
                  <Link to="/contact" onClick={onClose} className="btn mt-5 !h-11 !text-[14px]">Discuss Your Project</Link>
                </div>
              )}
              {hits.map((h, i) => {
                const head = h.group !== lastGroup ? (lastGroup = h.group) : null;
                const on = i === sel;
                return (
                  <div key={h.to}>
                    {head && <p className="mono px-3 pt-4 pb-1.5 text-[10.5px] tracking-[.14em] text-lilac uppercase">{head}</p>}
                    <button
                      type="button" data-i={i} onMouseMove={() => setSel(i)} onClick={() => go(h)}
                      className={"flex w-full items-start gap-3.5 rounded-2xl px-3 py-3 text-left transition-colors " + (on ? "bg-white/[.07]" : "")}
                    >
                      <span className={"mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-xl transition-colors " + (on ? "bg-violet text-white" : "bg-white/[.05] text-lilac")}>{h.icon}</span>
                      <span className="min-w-0 flex-1">
                        <span className="mono block truncate text-[11.5px] text-mint/80">{HOST}{h.to === "/" ? "" : h.to}</span>
                        <span className={"font-h block truncate text-[16px] font-bold tracking-[-0.02em] " + (on ? "text-[#c9c0ff]" : "text-white")}>{h.title}</span>
                        <span className="mt-0.5 line-clamp-1 text-[13px] text-[#9aa3bd]">{h.desc}</span>
                      </span>
                      {on && <CornerDownLeft size={15} className="mt-3 shrink-0 text-[#9aa3bd]" />}
                    </button>
                  </div>
                );
              })}
            </div>

            <div className="flex items-center justify-between gap-3 border-t border-white/[.07] px-5 py-3">
              <p className="mono hidden items-center gap-3 text-[11px] text-[#6f7896] sm:flex">
                <span><kbd className="rounded bg-white/[.07] px-1.5 py-0.5">↑↓</kbd> navigate</span>
                <span><kbd className="rounded bg-white/[.07] px-1.5 py-0.5">↵</kbd> open</span>
                <span><kbd className="rounded bg-white/[.07] px-1.5 py-0.5">esc</kbd> close</span>
              </p>
              <Link to="/contact" onClick={onClose} className="btn !h-10 !w-full !rounded-xl !px-4 !text-[13.5px] sm:!w-auto">Discuss Your Project <ArrowRight size={15} className="arr" /></Link>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ================================================================ rank widget
   Bottom-right "position" indicator: ring = page progress, #NN = current section.
   Opens into a section index. Reads [data-rail] / [data-tone="light"] like before. */

export function RankHud() {
  const { pathname } = useLocation();
  const { scrollYProgress } = useScroll();
  const ring = useSpring(scrollYProgress, { stiffness: 120, damping: 28 });
  const [secs, setSecs] = useState<{ el: HTMLElement; label: string }[]>([]);
  const [active, setActive] = useState(0);
  const [light, setLight] = useState(false);
  const [open, setOpen] = useState(false);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    setOpen(false);
    // pages are lazy-loaded, so re-read the sections whenever <main> changes
    let t = 0;
    const read = () => {
      clearTimeout(t);
      t = window.setTimeout(() => setSecs([...document.querySelectorAll<HTMLElement>("[data-rail]")].map((el) => ({ el, label: el.dataset.rail! }))), 80);
    };
    read();
    const main = document.querySelector("main");
    const mo = new MutationObserver(read);
    if (main) mo.observe(main, { childList: true, subtree: true });
    return () => { clearTimeout(t); mo.disconnect(); };
  }, [pathname]);

  useEffect(() => {
    const pick = () => {
      const mid = window.innerHeight * 0.55;
      let cur = 0;
      secs.forEach((s, i) => { if (s.el.getBoundingClientRect().top <= mid) cur = i; });
      setActive(cur);
      setShown(window.scrollY > window.innerHeight * 0.4);
      let l = false;
      const probe = window.innerHeight - 40;
      document.querySelectorAll<HTMLElement>('[data-tone="light"]').forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.top <= probe && r.bottom >= probe) l = true;
      });
      setLight(l);
    };
    pick();
    window.addEventListener("scroll", pick, { passive: true });
    return () => window.removeEventListener("scroll", pick);
  }, [secs]);

  if (secs.length < 2) return null;
  const go = (el: HTMLElement) => {
    if (window.__lenis) window.__lenis.scrollTo(el, { offset: -70, duration: 1.3 });
    else el.scrollIntoView({ behavior: "smooth" });
    setOpen(false);
  };
  const pad = (n: number) => String(n).padStart(2, "0");
  const surface = light
    ? "bg-white/90 text-ink shadow-[inset_0_0_0_1px_rgba(17,24,45,.08),0_20px_50px_-24px_rgba(17,24,45,.45)]"
    : "bg-[rgba(15,21,40,.88)] text-white shadow-[inset_0_0_0_1px_rgba(169,155,255,.18),0_20px_50px_-24px_rgba(0,0,0,.7)]";
  const sub = light ? "text-mut" : "text-[#9aa3bd]";

  return (
    <motion.div
      className="fixed right-5 bottom-5 z-40 hidden lg:block"
      initial={false}
      animate={{ opacity: shown || open ? 1 : 0, y: shown || open ? 0 : 20, pointerEvents: shown || open ? "auto" : "none" }}
      transition={{ duration: 0.4, ease: [0.2, 0.8, 0.2, 1] }}
      onMouseLeave={() => setOpen(false)}
    >
      <AnimatePresence>
        {open && (
          <motion.ol
            initial={{ opacity: 0, y: 12, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 8, scale: 0.98 }}
            transition={{ type: "spring", stiffness: 420, damping: 32 }}
            className={"mb-2 w-[250px] origin-bottom-right rounded-[18px] p-2 backdrop-blur-md " + surface}
          >
            <p className={"mono px-3 pt-2 pb-1 text-[10px] tracking-[.14em] uppercase " + sub}>On this page</p>
            {secs.map((s, i) => (
              <li key={s.label + i}>
                <button type="button" onClick={() => go(s.el)} className={"flex w-full items-center gap-3 rounded-xl px-3 py-2 text-left text-[13.5px] transition-colors " + (i === active ? "bg-violet text-white" : light ? "hover:bg-mist" : "hover:bg-white/[.06]")}>
                  <span className={"mono text-[11px] " + (i === active ? "text-white/80" : sub)}>#{pad(i + 1)}</span>
                  <span className="font-medium">{s.label}</span>
                  {i < active && <span className={"ml-auto text-[10px] " + (i === active ? "" : "text-mint")}>✓</span>}
                </button>
              </li>
            ))}
          </motion.ol>
        )}
      </AnimatePresence>

      <button type="button" onMouseEnter={() => setOpen(true)} onClick={() => setOpen((v) => !v)} aria-expanded={open} aria-label="Page sections"
        className={"ml-auto flex items-center gap-3 rounded-full py-1.5 pr-5 pl-1.5 backdrop-blur-md transition-colors " + surface}>
        <span className="relative grid h-11 w-11 place-items-center">
          <svg viewBox="0 0 44 44" className="absolute inset-0 -rotate-90">
            <circle cx="22" cy="22" r="19" fill="none" stroke={light ? "rgba(17,24,45,.1)" : "rgba(255,255,255,.1)"} strokeWidth="3" />
            <motion.circle cx="22" cy="22" r="19" fill="none" stroke="url(#hudg)" strokeWidth="3" strokeLinecap="round" style={{ pathLength: ring }} />
            <defs><linearGradient id="hudg" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#5b3be8" /><stop offset="1" stopColor="#a99bff" /></linearGradient></defs>
          </svg>
          <span className="mono text-[11px] font-semibold">#{pad(active + 1)}</span>
        </span>
        <span className="text-left leading-tight">
          <span className={"mono block text-[10px] tracking-[.12em] uppercase " + sub}>Position {pad(active + 1)} / {pad(secs.length)}</span>
          <AnimatePresence mode="wait">
            <motion.span key={active} className="font-h block text-[14.5px] font-bold tracking-[-0.02em]" initial={{ y: 8, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -8, opacity: 0 }} transition={{ duration: 0.22 }}>
              {secs[active]?.label}
            </motion.span>
          </AnimatePresence>
        </span>
      </button>
    </motion.div>
  );
}
