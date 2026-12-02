import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router";
import { BRAND, SERVICES } from "@/data/site";

/*
 * Pill header: mark + name · a black "Menu" toggle pill · a grey pill of quick
 * links · a "Start a project" pill on the right. It turns light over dark
 * sections (any element with [data-dark] under the header).
 */

const QUICK = [
  { to: "/services", label: "Services" },
  { to: "/work", label: "Our Work" },
];
const MENU = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About Us" },
  { to: "/services", label: "Services" },
  { to: "/work", label: "Our Work" },
  { to: "/insights", label: "Insights" },
  { to: "/contact", label: "Contact Us" },
];

export function Mark({ className = "" }: { className?: string }) {
  // two leaning strokes and a root — a simple placeholder mark until the client's logo arrives
  return (
    <svg viewBox="0 0 32 22" className={className} aria-hidden>
      <path d="M3 19 L11 3" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
      <path d="M12 19 L20 3" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
      <path d="M21 19 C24 13 27 12 30 12" stroke="currentColor" strokeWidth="4" strokeLinecap="round" fill="none" />
    </svg>
  );
}

export function PillHeader() {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const [dark, setDark] = useState(false);
  useEffect(() => setOpen(false), [pathname]);

  // light-on-dark when a [data-dark] block sits under the header
  useEffect(() => {
    let raf = 0;
    const check = () => {
      raf = 0;
      const els = document.querySelectorAll<HTMLElement>("[data-dark], .dark, .dark-deep");
      let d = false;
      els.forEach((el) => {
        const r = el.getBoundingClientRect();
        // the home stage folds up (clip-path driven by --c), so its visible bottom rises
        const c = parseFloat(el.style.getPropertyValue("--c") || "0");
        const bottom = r.bottom - c * 0.46 * window.innerHeight;
        if (r.top <= 40 && bottom >= 64) d = true;
      });
      setDark(d);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(check);
    };
    check();
    // pages load lazily and animate in: re-check when the page content changes
    const mo = new MutationObserver(onScroll);
    const main = document.querySelector("main");
    if (main) mo.observe(main, { childList: true, subtree: true });
    const t = window.setTimeout(onScroll, 900);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      mo.disconnect();
      clearTimeout(t);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, [pathname]);

  useEffect(() => {
    document.documentElement.classList.toggle("menu-open", open);
  }, [open]);

  return (
    <>
      <header className={`ph ${dark && !open ? "ph--dark" : ""} ${open ? "ph--open" : ""}`}>
        <Link to="/" className="ph-brand" aria-label={`${BRAND.name} home`}>
          <Mark className="ph-mark" />
          <span>{BRAND.short}</span>
        </Link>
        <button type="button" className="ph-menu" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
          <span className="ph-knob" />
          <span className="ph-menu-label">{open ? "Close" : "Menu"}</span>
        </button>
        <nav className="ph-quick" aria-label="Quick links">
          {QUICK.map((q) => (
            <Link key={q.to} to={q.to}>
              {q.label}
            </Link>
          ))}
        </nav>
        <Link to="/contact" className="ph-cta">
          <span className="ph-cta-dot" aria-hidden>
            <svg viewBox="0 0 16 16">
              <path d="M8 1v14M1 8h14" stroke="currentColor" strokeWidth="1.6" />
              <circle cx="8" cy="8" r="3.2" fill="none" stroke="currentColor" strokeWidth="1.6" />
            </svg>
          </span>
          <span className="ph-cta-label">Start a project</span>
        </Link>
      </header>

      <div className={`ph-overlay ${open ? "is-open" : ""}`} aria-hidden={!open}>
        <div className="ph-overlay-inner">
          <nav className="ph-big" aria-label="Main">
            {MENU.map((m, i) => (
              <Link key={m.to} to={m.to} tabIndex={open ? 0 : -1} style={{ transitionDelay: `${open ? 0.08 + i * 0.05 : 0}s` }}>
                <span className="ph-big-n">0{i + 1}</span>
                {m.label}
              </Link>
            ))}
          </nav>
          <div className="ph-side" style={{ transitionDelay: open ? "0.35s" : "0s" }}>
            <p className="ph-side-label">Services</p>
            <ul>
              {SERVICES.map((s) => (
                <li key={s.slug}>
                  <Link to={`/services/${s.slug}`} tabIndex={open ? 0 : -1}>
                    {s.name}
                  </Link>
                </li>
              ))}
            </ul>
            <a href={`mailto:${BRAND.email}`} className="ph-mail" tabIndex={open ? 0 : -1}>
              {BRAND.email}
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
