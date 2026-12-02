import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { Link } from "react-router";
import { BRAND, CASES, HOME_FAQS, INDUSTRIES, POSTS, PROCESS, SERVICES, WHY, fmtDate } from "@/data/site";
import { Seo } from "@/lib/ui";
import { Chars, GridOverlay } from "@/components/cine/Chrome";
import { startStage } from "@/components/cine/stage";

/*
 * Cinematic home. A fixed WebGL stage (a world-tree in a violet nebula) sits
 * behind eleven chapters that scroll normally. Each chapter has its own camera
 * shot (stage.ts SHOTS); the tree glides to the side opposite the text
 * (data-side). As a chapter enters, its title replays the per-letter blur-up
 * and its items stagger in (.in, toggled by an IntersectionObserver).
 */

const core = SERVICES[0];
const intl = SERVICES.find((s) => s.slug === "international-multilingual-seo") ?? core;
const flagship = CASES[0];

type Side = "left" | "right" | "center";

function Chapter({ id, side, n, eyebrow, title, lead, children, wide }: { id: string; side: Side; n: number; eyebrow: string; title: string[]; lead?: ReactNode; children?: ReactNode; wide?: boolean }) {
  return (
    <section id={id} className={`chapter chapter--${side} ${wide ? "chapter--wide" : ""}`} data-side={side} data-chapter>
      <div className="chapter-inner">
        <p className="chapter-eyebrow">
          <span>{String(n).padStart(2, "0")}</span> {eyebrow}
        </p>
        <h2 className="slide-title chapter-title">
          <Chars lines={title} />
        </h2>
        {lead && <p className="chapter-lead">{lead}</p>}
        {children}
      </div>
    </section>
  );
}

/** Staggered item: fades up after the title when its chapter enters. */
const st = (i: number) => ({ "--i": i }) as CSSProperties;

function FaqList() {
  const [open, setOpen] = useState(0);
  return (
    <div className="faq">
      {HOME_FAQS.map((f, i) => (
        <div key={f.q} className={`faq-item rise ${open === i ? "is-open" : ""}`} style={st(i)}>
          <button type="button" aria-expanded={open === i} onClick={() => setOpen(open === i ? -1 : i)}>
            <span>{f.q}</span>
            <span className="faq-sign" aria-hidden />
          </button>
          <div className="faq-a">
            <p>{f.a}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

export default function Home() {
  const rootRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root || !canvasRef.current) return;
    document.documentElement.classList.add("cine-home");
    const sections = Array.from(root.querySelectorAll<HTMLElement>("[data-chapter]"));
    const stop = startStage({ canvas: canvasRef.current, root, sections });
    // replay each chapter's entrance whenever it comes into view
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.target.classList.toggle("in", e.isIntersecting)),
      { rootMargin: "-18% 0px -18% 0px" },
    );
    sections.forEach((s) => io.observe(s));
    return () => {
      io.disconnect();
      stop();
      document.documentElement.classList.remove("cine-home");
    };
  }, []);

  return (
    <div ref={rootRef} className="cine">
      <Seo title="TREE PULP & CO | International SEO & Editorial Link Building Agency" description={BRAND.tagline} path="/" />

      <canvas ref={canvasRef} id="webgl" aria-hidden />
      <GridOverlay dashes={11} />

      {/* 01 — hero */}
      <section id="top" className="chapter chapter--left chapter--hero" data-side="left" data-chapter>
        <div className="chapter-inner">
          <p className="chapter-eyebrow">
            <span>01</span> International SEO &amp; Link Building Agency
          </p>
          <h1 className="slide-title chapter-title hero-title">
            <Chars lines={["Rooted", "Authority"]} />
          </h1>
          <div className="hero-cols">
            <p className="chapter-lead rise" style={st(0)}>
              {BRAND.tagline} Authority that grows from the roots up — patient, earned and built to last.
            </p>
            <p className="chapter-lead rise" style={st(1)}>
              Backlinks placed within editorially reviewed content on established, topically relevant publications — never on link farms or
              networks.
            </p>
          </div>
          <div className="cta-row rise" style={st(2)}>
            <a href="#services" className="contact-btn">
              Explore our services <span className="btn-circle" />
            </a>
            <Link to="/contact" className="slide-link">
              Discuss your project <span aria-hidden>→</span>
            </Link>
          </div>
          <p className="markets rise" style={st(3)}>
            <span className="mono-label">Campaigns across</span>
            {BRAND.markets.map((m) => (
              <span key={m}>{m}</span>
            ))}
          </p>
        </div>
        <span className="scroll-cue" aria-hidden>
          Scroll
        </span>
      </section>

      {/* 02 — about */}
      <Chapter
        id="about"
        side="right"
        n={2}
        eyebrow="About TREE PULP & CO"
        title={["From the", "Roots Up"]}
        lead="A digital services agency helping international businesses strengthen online authority, search visibility and digital presence — through editorial relationships, careful strategy and complete transparency."
      >
        <ol className="pillars">
          {[
            ["Editorial-first", "We earn placements on real publications through relevance and quality content."],
            ["International by design", "Campaigns coordinated across Europe, the UK, the USA, Switzerland and the Middle East."],
            ["Transparent always", "Every placement, anchor and status is visible to you — nothing is hidden."],
          ].map(([t, d], i) => (
            <li key={t} className="rise" style={st(i)}>
              <span className="mono-label">0{i + 1}</span>
              <strong>{t}</strong>
              <p>{d}</p>
            </li>
          ))}
        </ol>
        <Link to="/about" className="slide-link rise" style={st(3)}>
          More about us <span aria-hidden>→</span>
        </Link>
      </Chapter>

      {/* 03 — services */}
      <Chapter id="services" side="left" n={3} eyebrow="What we do" title={["What We", "Grow"]} lead="Backlink acquisition is our core. Every other service exists to make your authority stronger, faster and more international." wide>
        <ul className="svc-list">
          {SERVICES.map((s, i) => (
            <li key={s.slug} className="rise" style={st(i)}>
              <Link to={`/services/${s.slug}`} className={`svc-row ${i === 0 ? "is-core" : ""}`}>
                <span className="mono-label">{String(i + 1).padStart(2, "0")}</span>
                <span className="svc-name">
                  {s.name}
                  {i === 0 && <em>Core service</em>}
                </span>
                <span className="svc-short">{s.short}</span>
                <span className="svc-arrow" aria-hidden>
                  →
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Chapter>

      {/* 04 — client experience */}
      <Chapter
        id="clients"
        side="right"
        n={4}
        eyebrow="Client experience"
        title={["Trusted,", "Quietly"]}
        lead="Trusted with outreach for privacy-first technology brands. We protect client confidentiality by default — names, logos and project details are shown only with written approval."
      >
        <div className="glass-card rise" style={st(0)}>
          <div className="glass-card-top">
            <div>
              <p className="glass-title">{flagship.approved ? flagship.client : <><span className="redact-bar" /> AG</>}</p>
              <p className="glass-sub">Switzerland · Privacy Technology</p>
            </div>
            <span className="live-chip">Active engagement</span>
          </div>
          <div className="chips">
            {flagship.services.map((s) => (
              <span key={s}>{s}</span>
            ))}
          </div>
          {!flagship.approved && <p className="glass-note">Client name and logo are displayed after permission is confirmed.</p>}
        </div>
        <p className="industries rise" style={st(1)}>
          {INDUSTRIES.map((x) => (
            <span key={x.name}>{x.name}</span>
          ))}
        </p>
      </Chapter>

      {/* 05 — why us */}
      <Chapter id="why" side="left" n={5} eyebrow="Why choose us" title={["Every Placement,", "Verified"]} lead="The standards behind every placement — what international clients can expect from day one, and every month after." wide>
        <ul className="why-grid">
          {WHY.map((w, i) => (
            <li key={w.title} className="rise" style={st(i)}>
              <strong>{w.title}</strong>
              <p>{w.text}</p>
            </li>
          ))}
        </ul>
      </Chapter>

      {/* 06 — process */}
      <Chapter id="process" side="right" n={6} eyebrow="Our working process" title={["Brief to", "Verified"]} lead="Six steps from brief to verified placement — a transparent workflow with your approval at every stage that matters.">
        <ol className="steps">
          {PROCESS.map((p, i) => (
            <li key={p.title} className="rise" style={st(i)}>
              <span className="step-n">{i + 1}</span>
              <div>
                <strong>{p.title}</strong>
                <p>{p.text}</p>
                <span className="mono-label">→ {p.out}</span>
              </div>
            </li>
          ))}
        </ol>
      </Chapter>

      {/* 07 — markets */}
      <Chapter
        id="markets"
        side="left"
        n={7}
        eyebrow="International & multilingual"
        title={["Every Market"]}
        lead="One brand. Every market. Native visibility — with outreach and content coordinated in each publisher's own language, and links from publications trusted in each country."
      >
        <ul className="market-list">
          {BRAND.markets.map((m, i) => (
            <li key={m} className="rise" style={st(i)}>
              <span className="mono-label">{String(i + 1).padStart(2, "0")}</span> {m}
            </li>
          ))}
        </ul>
        <Link to={`/services/${intl.slug}`} className="slide-link rise" style={st(5)}>
          {intl.name} <span aria-hidden>→</span>
        </Link>
      </Chapter>

      {/* 08 — work */}
      <Chapter id="work" side="right" n={8} eyebrow="Portfolio & case studies" title={["Selected", "Work"]} lead="Real engagements, documented transparently — with client identities and figures shown only when approved.">
        <Link to={`/work/${flagship.slug}`} className="case-card rise" style={st(0)}>
          <span className="mono-label">
            {flagship.industry} · {flagship.market} · {flagship.year}
          </span>
          <strong>{flagship.approved ? flagship.client : flagship.alias}</strong>
          <p>{flagship.overview}</p>
          <div className="case-results">
            {flagship.results.map((r) => (
              <span key={r.label}>
                <em>{r.value ?? "Awaiting verification"}</em>
                {r.label}
              </span>
            ))}
          </div>
          <span className="slide-link">
            Read the case study <span aria-hidden>→</span>
          </span>
        </Link>
        <Link to="/work" className="slide-link rise" style={st(1)}>
          View all work <span aria-hidden>→</span>
        </Link>
      </Chapter>

      {/* 09 — insights */}
      <Chapter id="insights" side="left" n={9} eyebrow="Insights & blog" title={["Field", "Notes"]} lead="Notes from the outreach desk." wide>
        <ul className="post-list">
          {POSTS.map((p, i) => (
            <li key={p.slug} className="rise" style={st(i)}>
              <Link to={`/insights/${p.slug}`} className="post-row">
                <span className="mono-label">
                  {p.category} · {fmtDate(p.date)} · {p.read}
                </span>
                <strong>{p.title}</strong>
                <p>{p.excerpt}</p>
              </Link>
            </li>
          ))}
        </ul>
        <Link to="/insights" className="slide-link rise" style={st(4)}>
          All insights <span aria-hidden>→</span>
        </Link>
      </Chapter>

      {/* 10 — faq */}
      <Chapter id="faqs" side="right" n={10} eyebrow="FAQs" title={["Plain", "Answers"]} lead="Questions, answered plainly — services, outreach, reporting, timelines and what we need from you.">
        <FaqList />
      </Chapter>

      {/* 11 — contact */}
      <section id="contact" className="chapter chapter--center chapter--final" data-side="center" data-chapter>
        <div className="chapter-inner">
          <p className="chapter-eyebrow">
            <span>11</span> Start a project
          </p>
          <h2 className="slide-title chapter-title">
            <Chars lines={["Grow Upward"]} />
          </h2>
          <p className="chapter-lead rise" style={st(0)}>
            Ready to strengthen your digital authority? Share your goals and markets — a specialist will reply within one business day with a
            tailored approach.
          </p>
          <ul className="checks rise" style={st(1)}>
            {["No fixed packages — every quote is tailored", "Confidentiality respected from the first call", "Campaigns across Europe, UK, USA, Switzerland & Middle East"].map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
          <div className="cta-row rise" style={st(2)}>
            <Link to="/contact" className="contact-btn">
              Make an enquiry <span className="btn-circle" />
            </Link>
            <a href={`mailto:${BRAND.email}`} className="slide-link">
              {BRAND.email}
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
