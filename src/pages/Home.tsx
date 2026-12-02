import { useEffect, useRef, useState, type CSSProperties } from "react";
import { Link } from "react-router";
import { BRAND, HOME_FAQS, INDUSTRIES, POSTS, PROCESS, SAMPLE_REVIEWS, SERVICES, WHY, fmtDate } from "@/data/site";
import { ServiceTiles } from "@/components/inspo/ServiceTiles";
import { Seo } from "@/lib/ui";

/*
 * Home. All dark: the site-wide particle swarm (SwarmBackground) takes a new
 * shape for every section here (data-shape) and drifts to the side opposite
 * the copy (data-side). Copy blurs up slowly as each section enters (.sx).
 *   0 sphere · hero          1 funnel · how we earn links (swapping word)
 *   2 ring · services        3 helix · process
 *   4 terrain · standards    5 lattice · reviews (samples)   20 Moebius · insights
 *   6 galaxy · markets       7 atom · FAQ        (footer: bloom)
 */

const WORDS = ["Editorial", "International", "Verified"];
const st = (i: number) => ({ "--i": i }) as CSSProperties;

function Faq() {
  const [open, setOpen] = useState(0);
  return (
    <div className="d-faq">
      {HOME_FAQS.map((f, i) => (
        <div key={f.q} className={`d-faq-item sx-item ${open === i ? "is-open" : ""}`} style={st(i)}>
          <button type="button" aria-expanded={open === i} onClick={() => setOpen(open === i ? -1 : i)}>
            <span>{f.q}</span>
            <span className="d-faq-sign" aria-hidden />
          </button>
          <div className="d-faq-a">
            <p>{f.a}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

export default function Home() {
  const funnelRef = useRef<HTMLElement>(null);
  const [word, setWord] = useState(0);

  useEffect(() => {
    let raf = 0;
    let last = -1;
    const update = () => {
      raf = 0;
      const el = funnelRef.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const p = Math.min(0.999, Math.max(0, -r.top / Math.max(1, r.height - window.innerHeight)));
      const w = Math.floor(p * WORDS.length);
      if (w !== last) {
        last = w;
        setWord(w);
      }
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div className="dk">
      <Seo title="TREE PULP & CO | International SEO & Editorial Link Building Agency" description={BRAND.tagline} path="/" />

      {/* 0 — hero (sphere) */}
      <section className="d-sec d-hero sx" data-shape="0" data-side="center" data-bright="1">
        <p className="d-chip sx-item" style={st(0)}>
          <span className="d-chip-dot" /> International SEO &amp; Link Building Agency
        </p>
        <h1 className="d-h1 sx-item" style={st(1)}>
          Authority that <span className="d-dim">grows from the roots</span>
        </h1>
        <p className="d-sub sx-item" style={st(2)}>
          {BRAND.tagline}
        </p>
        <div className="d-ctas sx-item" style={st(3)}>
          <Link to="/contact" className="btn-pill btn-pill--light">
            Discuss your project <span className="btn-pill-dot" />
          </Link>
          <a href="#services" className="d-link">
            Explore our services
          </a>
        </div>
        <span className="d-scroll" aria-hidden>
          Scroll
        </span>
      </section>

      {/* 1 — funnel: one spaced word swapping as you scroll */}
      <section ref={funnelRef} className="d-funnel" data-shape="1" data-side="center" data-bright="1">
        <div className="d-funnel-sticky sx">
          <p className="d-spaced" key={word}>
            {WORDS[word]}
          </p>
          <div className="d-funnel-note sx-item" style={st(0)}>
            <p className="d-label">How we earn links</p>
            <p>Every placement is researched, pitched by hand and verified after it goes live — on publications your buyers already read. Never link farms or networks.</p>
          </div>
          <div className="d-funnel-steps" aria-hidden>
            {WORDS.map((w, i) => (
              <span key={w} className={i === word ? "on" : ""}>
                {String(i + 1).padStart(2, "0")} {w}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* 2 — services: photo tiles (orbit ring behind, dimmed) */}
      <section id="services" className="d-sec d-wide sx" data-shape="2" data-side="center" data-bright="0.32">
        <div className="d-wide-head">
          <div>
            <p className="d-chip sx-item" style={st(0)}>
              <span className="d-chip-dot" /> What we do
            </p>
            <h2 className="d-h2 sx-item" style={st(1)}>
              Everything orbits <span className="d-dim">your authority</span>
            </h2>
          </div>
          <p className="d-p sx-item" style={st(2)}>
            Backlink acquisition is our core. Every other service exists to make your authority stronger, faster and more international.
          </p>
        </div>
        <ServiceTiles />
      </section>

      {/* 3 — process (helix) with true counts either side */}
      <section className="d-sec d-helix sx" data-shape="3" data-side="center" data-bright="1">
        <div className="d-helix-l">
          <p className="d-label sx-item" style={st(0)}>
            Our working process
          </p>
          <p className="d-num sx-item" style={st(1)}>
            0{PROCESS.length}
          </p>
          <ol className="d-steps">
            {PROCESS.map((p, i) => (
              <li key={p.title} className="sx-item" style={st(i + 2)}>
                <span>{i + 1}</span>
                <div>
                  <strong>{p.title}</strong>
                  <p>{p.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
        <div className="d-helix-r">
          <p className="d-label sx-item" style={st(1)}>
            Services
          </p>
          <p className="d-num sx-item" style={st(2)}>
            0{SERVICES.length}
          </p>
          <p className="d-label sx-item" style={st(3)}>
            Markets
          </p>
          <p className="d-num sx-item" style={st(4)}>
            0{BRAND.markets.length}
          </p>
          <p className="d-small sx-item" style={st(5)}>
            Six steps from brief to verified placement, with your approval at every stage that matters.
          </p>
        </div>
      </section>

      {/* 4 — standards (terrain) */}
      <section id="standards" className="d-sec d-terrain sx" data-shape="4" data-side="center" data-bright="0.9">
        <div className="d-terrain-head">
          <div>
            <p className="d-chip sx-item" style={st(0)}>
              <span className="d-chip-dot" /> Why choose us
            </p>
            <h2 className="d-h2 sx-item" style={st(1)}>
              Everything revolves <span className="d-dim">around relevance</span>
            </h2>
          </div>
          <p className="d-p sx-item" style={st(2)}>
            The standards behind every placement — what international clients can expect from day one, and every month after.
          </p>
        </div>
        <ul className="d-why">
          {WHY.map((w, i) => (
            <li key={w.title} className="sx-item" style={st(i + 3)}>
              <span className="d-why-n">{String(i + 1).padStart(2, "0")}</span>
              <strong>{w.title}</strong>
              <p>{w.text}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* 5 — client reviews (lattice) — PLACEHOLDERS until real reviews are approved */}
      <section className="d-sec d-split d-split--rev sx" data-shape="5" data-side="left" data-bright="0.8">
        <div className="d-col">
          <p className="d-chip sx-item" style={st(0)}>
            <span className="d-chip-dot" /> Client reviews
          </p>
          <h2 className="d-h2 sx-item" style={st(1)}>
            What clients <span className="d-dim">say about us</span>
          </h2>
          <p className="d-sample sx-item" style={st(2)}>Sample reviews · placeholders until real client reviews are approved</p>
          <div className="d-reviews">
            {SAMPLE_REVIEWS.map((r, i) => (
              <figure key={r.role} className="d-review sx-item" style={st(i + 3)}>
                <span className="d-review-mark" aria-hidden>
                  &ldquo;
                </span>
                <blockquote>{r.quote}</blockquote>
                <figcaption>
                  <span className="d-review-avatar" aria-hidden>
                    {r.role
                      .split(" ")
                      .map((w) => w[0])
                      .join("")
                      .slice(0, 2)}
                  </span>
                  <span>
                    <strong>{r.role}</strong>
                    <em>{r.org}</em>
                  </span>
                  <span className="d-review-tag">Sample</span>
                </figcaption>
              </figure>
            ))}
          </div>
          <p className="d-industries sx-item" style={st(8)}>
            {INDUSTRIES.map((x) => (
              <span key={x.name}>{x.name}</span>
            ))}
          </p>
        </div>
      </section>

      {/* 5b — insights (Moebius strip) */}
      <section className="d-sec d-split sx" data-shape="20" data-side="right" data-bright="0.7">
        <div className="d-col">
          <p className="d-chip sx-item" style={st(0)}>
            <span className="d-chip-dot" /> Insights
          </p>
          <h2 className="d-h2 sx-item" style={st(1)}>
            Notes from <span className="d-dim">the outreach desk</span>
          </h2>
          <div className="d-posts">
            {POSTS.map((p, i) => (
              <Link key={p.slug} to={`/insights/${p.slug}`} className="d-card sx-item" style={st(i + 2)}>
                <span className="d-label">{p.category}</span>
                <strong>{p.title}</strong>
                <span className="d-card-meta">
                  {fmtDate(p.date)} · {p.read}
                </span>
              </Link>
            ))}
          </div>
          <Link to="/insights" className="d-link d-more sx-item" style={st(7)}>
            All insights
          </Link>
        </div>
      </section>

      {/* 6 — markets (galaxy) */}
      <section className="d-sec d-galaxy sx" data-shape="6" data-side="center" data-bright="1">
        <div className="d-galaxy-top">
          <p className="d-chip sx-item" style={st(0)}>
            <span className="d-chip-dot" /> International &amp; multilingual
          </p>
          <h2 className="d-h2 sx-item" style={st(1)}>
            One brand. <span className="d-dim">Every market.</span>
          </h2>
        </div>
        <div className="d-galaxy-low">
          <p className="d-p sx-item" style={st(2)}>
            Outreach and content coordinated in each publisher's own language, with links from publications trusted in every country.
          </p>
          <div className="d-pills sx-item" style={st(3)}>
            {BRAND.markets.map((m) => (
              <span key={m}>{m}</span>
            ))}
          </div>
        </div>
      </section>

      {/* 7 — FAQ (atom) */}
      <section className="d-sec d-split sx" data-shape="7" data-side="right" data-bright="0.7">
        <div className="d-col">
          <p className="d-chip sx-item" style={st(0)}>
            <span className="d-chip-dot" /> FAQs
          </p>
          <h2 className="d-h2 sx-item" style={st(1)}>
            Questions, <span className="d-dim">answered plainly</span>
          </h2>
          <Faq />
        </div>
      </section>
    </div>
  );
}
