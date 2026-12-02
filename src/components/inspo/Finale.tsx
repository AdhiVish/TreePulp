import { useEffect, useRef } from "react";
import { Link, useLocation } from "react-router";
import { BRAND, SERVICES } from "@/data/site";
import { Mark } from "./PillHeader";

/*
 * Site-wide closing section + footer: giant two-tone type that slides
 * sideways with scroll, an "about" paragraph whose words darken as you read,
 * the CTA, link columns and the bottom bar.
 */

const ABOUT_TEXT =
  "TREE PULP & CO is a digital services agency helping international businesses strengthen online authority, search visibility and digital presence — through editorial relationships, careful strategy and complete transparency.";

const clamp = (v: number) => Math.min(1, Math.max(0, v));

export function Finale({ onCookies }: { onCookies: () => void }) {
  const marqueeRef = useRef<HTMLDivElement>(null);
  const revealRef = useRef<HTMLParagraphElement>(null);
  const { pathname } = useLocation();

  useEffect(() => {
    const words = revealRef.current ? Array.from(revealRef.current.querySelectorAll<HTMLElement>("span")) : [];
    let raf = 0;
    const update = () => {
      raf = 0;
      const vh = window.innerHeight;
      const mq = marqueeRef.current;
      if (mq) {
        const r = mq.getBoundingClientRect();
        mq.style.setProperty("--x", clamp((vh - r.top) / (vh + r.height)).toFixed(4));
      }
      const rv = revealRef.current;
      if (rv && words.length) {
        const r = rv.getBoundingClientRect();
        const n = Math.round(clamp((vh * 0.85 - r.top) / (r.height + vh * 0.35)) * words.length);
        words.forEach((w, i) => w.classList.toggle("on", i < n));
      }
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, [pathname]);

  return (
    <footer className="l-final sx" data-shape="8" data-side="right" data-bright="0.32">
      <div ref={marqueeRef} className="l-marquee" aria-hidden>
        <p>
          <span>TREE PULP &amp; CO</span> <span className="l-dim">Where relevance meets</span> <span>authority</span>{" "}
          <span className="l-dim">· Editorial · International · Verified ·</span>
        </p>
      </div>
      <div className="l-wrap l-final-grid">
        <div>
          <p ref={revealRef} className="l-reveal-text">
            {ABOUT_TEXT.split(" ").map((w, i) => (
              <span key={i}>{w} </span>
            ))}
          </p>
          <div className="l-pills">
            {BRAND.markets.map((m) => (
              <span key={m}>{m}</span>
            ))}
          </div>
        </div>
        <div className="l-final-cta">
          <p className="l-final-q">Ready to strengthen your digital authority?</p>
          <Link to="/contact" className="btn-pill btn-pill--dark">
            Start a project <span className="btn-pill-dot" />
          </Link>
          <a href={`mailto:${BRAND.email}`} className="l-mail">
            {BRAND.email}
          </a>
        </div>
      </div>
      <div className="l-wrap l-cols">
        <div>
          <p className="l-col-label">Services</p>
          {SERVICES.map((s) => (
            <Link key={s.slug} to={`/services/${s.slug}`}>
              {s.name}
            </Link>
          ))}
        </div>
        <div>
          <p className="l-col-label">Company</p>
          <Link to="/about">About Us</Link>
          <Link to="/work">Our Work</Link>
          <Link to="/insights">Insights</Link>
          <Link to="/contact">Contact Us</Link>
        </div>
        <div>
          <p className="l-col-label">Legal</p>
          <Link to="/privacy-policy">Privacy Policy</Link>
          <Link to="/privacy-policy#cookies">Cookie Policy</Link>
          <button type="button" onClick={onCookies}>
            Cookie settings
          </button>
        </div>
      </div>
      <div className="l-wrap l-bottom">
        <span>
          © {new Date().getFullYear()} {BRAND.name}
        </span>
        <Mark className="l-bottom-mark" />
        <span>International SEO · Editorial Link Building · Digital PR</span>
      </div>
    </footer>
  );
}
