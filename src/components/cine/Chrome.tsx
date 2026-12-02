import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router";
import { BRAND } from "@/data/site";

/* Site-wide chrome for the cinematic design: header, cursor, grid overlay. */

const LINKS = [
  { to: "/about", label: "About" },
  { to: "/services", label: "Services" },
  { to: "/work", label: "Work" },
  { to: "/insights", label: "Insights" },
];

/** Brand · dotted nav · Contact pill. Transparent on the home stage, solid bar on inner pages. */
export function CineHeader() {
  const { pathname } = useLocation();
  const home = pathname === "/";
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [pathname]);

  return (
    <>
      <header className={`main-header ${home ? "" : "main-header--solid"}`}>
        <Link to="/" className="brand" aria-label={`${BRAND.name} home`}>
          {BRAND.name}
        </Link>
        <nav className="header-nav" aria-label="Main">
          {LINKS.map((l, i) => (
            <span key={l.to} className="contents">
              {i > 0 && <span className="nav-dot" aria-hidden />}
              <NavLink to={l.to} className={({ isActive }) => `nav-link ${isActive ? "is-active" : ""}`}>
                {l.label}
              </NavLink>
            </span>
          ))}
        </nav>
        <div className="header-actions">
          <Link to="/contact" className="contact-btn">
            Contact <span className="btn-circle" />
          </Link>
          <button type="button" className="menu-btn" aria-expanded={open} aria-label="Menu" onClick={() => setOpen((o) => !o)}>
            <span />
            <span />
          </button>
        </div>
      </header>

      {/* phone menu */}
      <div className={`phone-menu ${open ? "is-open" : ""}`} aria-hidden={!open}>
        {[{ to: "/", label: "Home" }, ...LINKS, { to: "/contact", label: "Contact" }].map((l, i) => (
          <Link key={l.to} to={l.to} className="phone-menu-link" style={{ transitionDelay: `${open ? 0.05 + i * 0.05 : 0}s` }} tabIndex={open ? 0 : -1}>
            {l.label}
          </Link>
        ))}
      </div>
    </>
  );
}

/** Double-ring cursor: inner dot snaps to the pointer, outer ring follows with lag. Mouse only. */
export function Cursor() {
  const inner = useRef<HTMLDivElement>(null);
  const outer = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    document.documentElement.classList.add("has-cursor");
    let cx = innerWidth / 2, cy = innerHeight / 2, ox = cx, oy = cy, raf = 0;
    const loop = () => {
      ox += (cx - ox) * 0.2;
      oy += (cy - oy) * 0.2;
      if (outer.current) outer.current.style.transform = `translate(${ox}px, ${oy}px) translate(-50%, -50%)`;
      raf = Math.abs(cx - ox) + Math.abs(cy - oy) > 0.2 ? requestAnimationFrame(loop) : 0;
    };
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      cx = e.clientX;
      cy = e.clientY;
      if (inner.current) inner.current.style.transform = `translate(${cx}px, ${cy}px) translate(-50%, -50%)`;
      const hot = (e.target as HTMLElement)?.closest?.("a, button, input, textarea, select, label");
      outer.current?.classList.toggle("is-hot", !!hot);
      if (!raf) raf = requestAnimationFrame(loop);
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => {
      window.removeEventListener("pointermove", move);
      cancelAnimationFrame(raf);
      document.documentElement.classList.remove("has-cursor");
    };
  }, []);
  return (
    <>
      <div ref={inner} className="cursor-inner" aria-hidden />
      <div ref={outer} className="cursor-outer" aria-hidden />
    </>
  );
}

/** Horizontal divider + five vertical lines with drifting dots (the last carries one progress dash per chapter). */
export function GridOverlay({ dashes = 0 }: { dashes?: number }) {
  return (
    <>
      <div className="grid-horizontal-line" aria-hidden />
      <div className="grid-lines" aria-hidden>
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className="grid-line">
            <div className="grid-dot top" />
            <div className="grid-dot bottom" />
          </div>
        ))}
        <div className="grid-line story-progress-container">
          <div className="grid-dot top" />
          <div className="grid-dot bottom" />
          {dashes > 0 && (
            <div className="story-dashes">
              {Array.from({ length: dashes }, (_, i) => (
                <div key={i} className="story-dash">
                  <div className="story-dash-fill" />
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  );
}

/** Splits a title into per-letter spans for the blur-up reveal (0.035s stagger, line breaks kept). */
export function Chars({ lines }: { lines: string[] }) {
  let n = 0;
  return (
    <>
      {lines.map((line, li) => (
        <span key={li}>
          {li > 0 && <br />}
          {line.split(" ").map((word, wi) => (
            <span key={wi} className="word">
              {wi > 0 && " "}
              <span className="whitespace-nowrap">
                {Array.from(word).map((ch, ci) => (
                  <span key={ci} className="char" style={{ transitionDelay: `${n++ * 0.035}s` }}>
                    {ch}
                  </span>
                ))}
              </span>
            </span>
          ))}
        </span>
      ))}
    </>
  );
}
