import { useEffect, useState } from "react";
import { Link } from "react-router";
import { AnimatePresence, motion } from "motion/react";
import { BRAND, SERVICES } from "@/data/site";
import { Logo, Mark } from "./Logo";

/* ================================================================ footer */

export function Footer({ onCookies }: { onCookies: () => void }) {
  return (
    <footer className="dark-deep relative overflow-hidden pt-20 pb-10">
      <div className="gridlines pointer-events-none absolute inset-0 opacity-50" />
      <div className="wrap relative">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Logo size={36} />
            <p className="mt-5 max-w-xs text-[15px] leading-relaxed text-mutd">{BRAND.tagline}</p>
            <a href={`mailto:${BRAND.email}`} className="mt-6 inline-block text-[15px] font-semibold text-lilac hover:text-white">
              {BRAND.email}
            </a>
            <div className="mt-6 flex flex-wrap gap-2">
              {BRAND.markets.map((m) => (
                <span key={m} className="chip !h-7 !text-[12px]">{m}</span>
              ))}
            </div>
          </div>
          <FootCol title="Services" links={SERVICES.map((s) => [`/services/${s.slug}`, s.name])} />
          <FootCol title="Company" links={[["/about", "About Us"], ["/work", "Our Work"], ["/insights", "Insights"], ["/contact", "Contact Us"]]} />
          <FootCol title="Legal" links={[["/privacy-policy", "Privacy Policy"], ["/privacy-policy#cookies", "Cookie Policy"]]}>
            <button type="button" onClick={onCookies} className="text-left text-[14.5px] text-[#b9bfd6] hover:text-white">
              Cookie settings
            </button>
          </FootCol>
        </div>

        <div className="font-h mt-20 overflow-hidden text-center whitespace-nowrap text-[clamp(34px,10.4vw,168px)] leading-[.85] font-extrabold tracking-[-0.06em] select-none" aria-hidden>
          <span style={{ WebkitTextStroke: "1px rgba(169,155,255,.28)", color: "transparent" }}>TREE PULP</span>
          <span className="grad-text"> &amp;&nbsp;CO</span>
        </div>

        <div className="mt-10 flex flex-col justify-between gap-3 border-t border-white/8 pt-6 text-[13px] text-mutd md:flex-row">
          <p>© {new Date().getFullYear()} TREE PULP &amp; CO. All rights reserved.</p>
          <p>International SEO · Editorial Link Building · Digital PR</p>
        </div>
      </div>
    </footer>
  );
}

function FootCol({ title, links, children }: { title: string; links: string[][]; children?: React.ReactNode }) {
  return (
    <div>
      <p className="mono text-[11px] tracking-[.14em] text-lilac uppercase">{title}</p>
      <ul className="mt-5 flex flex-col gap-3">
        {links.map(([to, l]) => (
          <li key={to}>
            <Link to={to} className="text-[14.5px] text-[#b9bfd6] transition-colors hover:text-white">{l}</Link>
          </li>
        ))}
        {children && <li>{children}</li>}
      </ul>
    </div>
  );
}

/* ================================================================ cookies */

type Consent = { analytics: boolean; decided: boolean };
const KEY = "tp-consent";
const readConsent = (): Consent => {
  try {
    const v = localStorage.getItem(KEY);
    if (v) return JSON.parse(v);
  } catch { /* storage blocked */ }
  return { analytics: false, decided: false };
};

/** Analytics (GA4 / Plausible) must only be loaded from here, after consent. */
function applyConsent(c: Consent) {
  if (c.analytics) {
    // e.g. inject the GA4 / Plausible snippet here once IDs are provided
  }
}

export function CookieConsent({ open, setOpen }: { open: boolean; setOpen: (v: boolean) => void }) {
  const [c, setC] = useState<Consent>(readConsent);
  const [prefs, setPrefs] = useState(false);
  useEffect(() => {
    applyConsent(c);
    if (!c.decided) {
      const t = setTimeout(() => setOpen(true), 2600);
      return () => clearTimeout(t);
    }
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const save = (analytics: boolean) => {
    const v = { analytics, decided: true };
    setC(v);
    try { localStorage.setItem(KEY, JSON.stringify(v)); } catch { /* ignore */ }
    applyConsent(v);
    setOpen(false);
    setPrefs(false);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-label="Cookie preferences"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 30 }}
          transition={{ duration: 0.45, ease: [0.2, 0.8, 0.2, 1] }}
          className="fixed bottom-4 left-4 right-4 z-[70] max-w-[420px] rounded-[22px] bg-[rgba(13,19,38,.96)] p-5 text-white shadow-[inset_0_0_0_1px_rgba(169,155,255,.18),0_30px_60px_-20px_rgba(0,0,0,.6)] backdrop-blur-md sm:right-auto"
        >
          <p className="font-h text-[17px] font-bold">Your privacy, your choice</p>
          <p className="mt-2 text-[13.5px] leading-relaxed text-mutd">
            We use essential cookies to run this site and, with your permission, analytics cookies to understand how it is used.{" "}
            <Link to="/privacy-policy#cookies" className="text-lilac underline underline-offset-2">Cookie policy</Link>
          </p>
          {prefs && (
            <div className="mt-4 flex flex-col gap-2.5 rounded-2xl bg-white/5 p-4 text-[13.5px]">
              <label className="flex items-center justify-between">Essential <span className="text-mutd">Always on</span></label>
              <label className="flex cursor-pointer items-center justify-between">
                Analytics
                <input type="checkbox" checked={c.analytics} onChange={(e) => setC({ ...c, analytics: e.target.checked })} className="h-4 w-4 accent-[#7958f5]" />
              </label>
            </div>
          )}
          <div className="mt-4 flex flex-wrap gap-2">
            {prefs ? (
              <button type="button" className="btn !h-10 !px-5 !text-[13.5px]" onClick={() => save(c.analytics)}>Save choices</button>
            ) : (
              <>
                <button type="button" className="btn !h-10 !px-5 !text-[13.5px]" onClick={() => save(true)}>Accept all</button>
                <button type="button" className="btn-ghost !h-10 !border-white/15 !bg-transparent !px-4 !text-[13.5px] !text-white" onClick={() => save(false)}>Reject</button>
                <button type="button" className="px-2 text-[13.5px] font-semibold text-lilac" onClick={() => setPrefs(true)}>Preferences</button>
              </>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ================================================================ loader */

export function Loader() {
  const first = (() => {
    try { return !sessionStorage.getItem("tp-intro"); } catch { return true; }
  })();
  const reduce = typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const [show, setShow] = useState(first && !reduce);
  useEffect(() => {
    if (!show) return;
    try { sessionStorage.setItem("tp-intro", "1"); } catch { /* ignore */ }
    window.__lenis?.stop();
    const t = setTimeout(() => { setShow(false); window.__lenis?.start(); }, 1700);
    return () => clearTimeout(t);
  }, [show]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="fixed inset-0 z-[100] grid place-items-center bg-navy2"
          exit={{ clipPath: "inset(0 0 100% 0)" }}
          transition={{ duration: 0.8, ease: [0.7, 0, 0.2, 1] }}
        >
          <div className="flex flex-col items-center gap-5">
            <Mark size={86} animate />
            <div className="overflow-hidden">
              <motion.p
                className="font-h text-[22px] font-extrabold tracking-[-0.02em] text-white"
                initial={{ y: "110%" }}
                animate={{ y: 0 }}
                transition={{ delay: 0.55, duration: 0.7, ease: [0.2, 0.8, 0.2, 1] }}
              >
                TREE PULP <span className="text-lilac">&amp; CO</span>
              </motion.p>
            </div>
            <motion.span
              className="mono text-[11px] tracking-[.2em] text-mutd uppercase"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.9 }}
            >
              Build authority · Grow globally
            </motion.span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
