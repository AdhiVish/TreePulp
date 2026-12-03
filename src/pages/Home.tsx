import { useEffect, useRef, useState, type CSSProperties } from "react";
import { Link } from "react-router";
import { motion, useScroll, useTransform } from "motion/react";
import { BRAND, HOME_FAQS, INDUSTRIES, POSTS, PROCESS, SAMPLE_REVIEWS, SERVICES, STATS, WHY, fmtDate } from "@/data/site";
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

const WORDS = ["Creative", "Digital", "Results"];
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

/* By the numbers (like Shaffedits' Stats): each row's number counts in lock-step
   with your scroll (scroll back and it counts down) while the row slides in from
   alternating sides and un-skews. Phones: 2-column grid, no slide. */
function Stat({ value, suffix, label, i }: { value: number; suffix: string; label: string; i: number }) {
  const ref = useRef<HTMLLIElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "center 0.55"] });
  const text = useTransform(scrollYProgress, (p) => Math.round(p * value).toLocaleString("en-US"));
  const x = useTransform(scrollYProgress, [0, 1], [i % 2 ? "18%" : "-18%", "0%"]);
  const skewX = useTransform(scrollYProgress, [0, 1], [i % 2 ? -14 : 14, 0]);
  return (
    <motion.li ref={ref} className={`d-stat ${i % 2 ? "d-stat--flip" : ""}`} style={{ x, skewX }}>
      <span className="d-stat-n">
        <motion.span>{text}</motion.span>
        {suffix}
      </span>
      <span className="d-stat-l">{label}</span>
    </motion.li>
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
      <Seo title="TREE PULP & CO | Branding, Websites, SEO & Social Media for Growing Businesses" description={BRAND.tagline} path="/" />

      {/* 0 — hero (sphere) */}
      <section className="d-sec d-hero sx" data-shape="0" data-side="center" data-bright="1">
        <p className="d-chip sx-item" style={st(0)}>
          <span className="d-chip-dot" /> Digital marketing for growing businesses
        </p>
        <h1 className="d-h1 sx-item" style={st(1)}>
          Grow your business <span className="d-dim">online</span>
        </h1>
        <p className="d-sub sx-item" style={st(2)}>
          {BRAND.tagline}
        </p>
        <div className="d-ctas sx-item" style={st(3)}>
          <Link to="/contact" className="btn-pill btn-pill--light">
            Let's talk <span className="btn-pill-dot" />
          </Link>
          <a href="#services" className="d-link">
            See what we do
          </a>
        </div>
      </section>

      {/* 1 — funnel: one spaced word swapping as you scroll */}
      <section ref={funnelRef} className="d-funnel" data-shape="1" data-side="center" data-bright="1">
        <div className="d-funnel-sticky sx">
          <p className="d-spaced" key={word}>
            {WORDS[word]}
          </p>
          <div className="d-funnel-note sx-item" style={st(0)}>
            <p className="d-label">How we help you grow</p>
            <p>Creative ideas that get noticed. Digital skills that get you found. And results you can actually see — every month, in plain words.</p>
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
      <section id="services" className="d-sec d-wide d-wide--cam sx" data-shape="25" data-side="center" data-bright="0.85">
        <div className="d-wide-head">
          <div>
            <p className="d-chip sx-item" style={st(0)}>
              <span className="d-chip-dot" /> What we do
            </p>
            <h2 className="d-h2 sx-item" style={st(1)}>
              Everything you need <span className="d-dim">to grow online</span>
            </h2>
          </div>
          <p className="d-p sx-item" style={st(2)}>
            From your logo to your Google ranking — eight services to help you look good, get found and win more customers.
          </p>
        </div>
        <ServiceTiles />
      </section>

      {/* 3 — process (helix) with true counts either side */}
      <section className="d-sec d-helix sx" data-shape="26" data-side="center" data-bright="1">
        <div className="d-helix-l">
          <p className="d-label sx-item" style={st(0)}>
            How we work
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
            Six simple steps from our first chat to your first results — and you approve every important step.
          </p>
        </div>
      </section>

      {/* 4 — standards (terrain) */}
      <section id="standards" className="d-sec d-terrain sx" data-shape="4" data-side="center" data-bright="0.9">
        <div className="d-terrain-head">
          <div>
            <p className="d-chip sx-item" style={st(0)}>
              <span className="d-chip-dot" /> Why us
            </p>
            <h2 className="d-h2 sx-item" style={st(1)}>
              Simple, honest <span className="d-dim">and made for you</span>
            </h2>
          </div>
          <p className="d-p sx-item" style={st(2)}>
            What you can expect from us, from day one.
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

      {/* 4b — by the numbers (ring behind, dimmed) */}
      <section id="numbers" className="d-sec d-numbers sx" data-shape="2" data-side="center" data-bright="0.45">
        <p className="d-chip sx-item" style={st(0)}>
          <span className="d-chip-dot" /> By the numbers
        </p>
        <h2 className="d-h2 sx-item" style={st(1)}>
          Numbers, because <span className="d-dim">clients like numbers.</span>
        </h2>
        <ul className="d-stats">
          {STATS.map((s, i) => (
            <Stat key={s.label} {...s} i={i} />
          ))}
        </ul>
      </section>

      {/* 5 — client reviews (lattice) — PLACEHOLDERS until real reviews are approved */}
      <section className="d-sec d-split d-split--rev sx" data-shape="27" data-side="left" data-bright="0.8">
        <div className="d-col">
          <p className="d-chip sx-item" style={st(0)}>
            <span className="d-chip-dot" /> Client reviews
          </p>
          <h2 className="d-h2 sx-item" style={st(1)}>
            What clients <span className="d-dim">say about us</span>
          </h2>
          <p className="d-sample sx-item" style={st(2)}>Sample reviews · placeholders until we have real ones</p>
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
            Tips to help <span className="d-dim">you grow</span>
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
            Read all articles
          </Link>
        </div>
      </section>

      {/* 6 — worldwide: a big globe with the continents on the right */}
      <section className="d-sec d-split d-globe sx" data-shape="11" data-side="right" data-bright="1">
        <div className="d-col">
          <p className="d-chip sx-item" style={st(0)}>
            <span className="d-chip-dot" /> Worldwide
          </p>
          <h2 className="d-h2 sx-item" style={st(1)}>
            One brand. <span className="d-dim">Every market.</span>
          </h2>
          <p className="d-p sx-item" style={st(2)}>
            We help you reach customers in other countries — in their own language, on websites they trust.
          </p>
          <div className="d-pills d-globe-pills sx-item" style={st(3)}>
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
            Your questions, <span className="d-dim">answered</span>
          </h2>
          <Faq />
        </div>
      </section>
    </div>
  );
}
