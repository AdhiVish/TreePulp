import { useEffect, useRef, useState, type CSSProperties } from "react";
import { Link } from "react-router";
import { BRAND, CASES, HOME_FAQS, INDUSTRIES, POSTS, PROCESS, SERVICES, WHY, fmtDate } from "@/data/site";
import { Seo } from "@/lib/ui";
import { startSwarm, type Swarm } from "@/components/inspo/swarm";
import { Mark } from "@/components/inspo/PillHeader";

/*
 * Home.
 *  1. A dark, pinned stage: one particle swarm morphs per scene as you scroll
 *     (sphere → funnel → helix → terrain → galaxy), with the copy for each
 *     scene fading/blurring in beside it. At the end the dark stage folds up
 *     into a rounded card and reveals the light page underneath.
 *  2. Light sections: services, standards (rows with sliding glass pills),
 *     process, a 3D card stack that fans out (work + insights), FAQ, and a
 *     finale with giant sliding two-tone type and a word-by-word reveal.
 */

const flagship = CASES[0];
const SCENES = 5;
const FUNNEL_WORDS = ["Editorial", "International", "Verified"];
const ABOUT_TEXT =
  "TREE PULP & CO is a digital services agency helping international businesses strengthen online authority, search visibility and digital presence — through editorial relationships, careful strategy and complete transparency.";

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const ease = (t: number) => t * t * (3 - 2 * t);
const st = (i: number) => ({ "--i": i }) as CSSProperties;

function Faq() {
  const [open, setOpen] = useState(0);
  return (
    <div className="l-faq">
      {HOME_FAQS.map((f, i) => (
        <div key={f.q} className={`l-faq-item ${open === i ? "is-open" : ""}`}>
          <button type="button" aria-expanded={open === i} onClick={() => setOpen(open === i ? -1 : i)}>
            <span>{f.q}</span>
            <span className="l-faq-sign" aria-hidden />
          </button>
          <div className="l-faq-a">
            <p>{f.a}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

export default function Home() {
  const stageRef = useRef<HTMLElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [scene, setScene] = useState(0);
  const [word, setWord] = useState(0);
  const standardsRef = useRef<HTMLDivElement>(null);
  const fanRef = useRef<HTMLElement>(null);
  const marqueeRef = useRef<HTMLDivElement>(null);
  const revealRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    document.documentElement.classList.add("ins-home");
    let swarm: Swarm | null = null;
    if (canvasRef.current) swarm = startSwarm(canvasRef.current);

    // in-view reveals for the light sections
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && e.target.classList.add("in")), { rootMargin: "0px 0px -12% 0px" });
    document.querySelectorAll(".l-reveal").forEach((el) => io.observe(el));

    const words = revealRef.current ? Array.from(revealRef.current.querySelectorAll<HTMLElement>("span")) : [];
    let raf = 0;
    let lastScene = -1;
    let lastWord = -1;

    const update = () => {
      raf = 0;
      const vh = window.innerHeight;

      /* --- dark stage: scene, morph, collapse --- */
      const stage = stageRef.current;
      if (stage) {
        const r = stage.getBoundingClientRect();
        const span = r.height - vh;
        const p = clamp(-r.top / span);
        const total = SCENES + 1; // five scenes + the fold
        const sf = Math.min(p * total, SCENES - 0.0001);
        const i = Math.floor(sf);
        const fr = sf - i;
        // morph late in each scene, so the copy has time to be read
        const m = i + (i < SCENES - 1 ? ease(clamp((fr - 0.58) / 0.42)) : 0);
        swarm?.setMorph(m);
        swarm?.setVisible(r.bottom > 0 && r.top < vh);
        const s = clamp(Math.floor(sf + 0.22), 0, SCENES - 1);
        if (s !== lastScene) {
          lastScene = s;
          setScene(s);
        }
        if (i === 1) {
          const w = clamp(Math.floor(fr * 3.2), 0, 2);
          if (w !== lastWord) {
            lastWord = w;
            setWord(w);
          }
        }
        // the fold: dark stage collapses up into a rounded card
        const c = ease(clamp((p - SCENES / total) * total));
        stickyRef.current?.style.setProperty("--c", c.toFixed(4));
      }

      /* --- standards: knobs glide along their glass tracks --- */
      standardsRef.current?.querySelectorAll<HTMLElement>(".l-row").forEach((row) => {
        const rr = row.getBoundingClientRect();
        const k = clamp((vh * 0.92 - rr.top) / (vh * 0.6));
        row.style.setProperty("--k", ease(k).toFixed(3));
      });

      /* --- card stack fans out --- */
      const fan = fanRef.current;
      if (fan) {
        const fr2 = fan.getBoundingClientRect();
        const q = clamp(-fr2.top / (fr2.height - vh));
        fan.style.setProperty("--q", ease(clamp(q / 0.75)).toFixed(4));
      }

      /* --- finale: giant type slides, words darken --- */
      const mq = marqueeRef.current;
      if (mq) {
        const mr = mq.getBoundingClientRect();
        const t = clamp((vh - mr.top) / (vh + mr.height));
        mq.style.setProperty("--x", t.toFixed(4));
      }
      const rv = revealRef.current;
      if (rv && words.length) {
        const rr = rv.getBoundingClientRect();
        const t = clamp((vh * 0.85 - rr.top) / (rr.height + vh * 0.35));
        const n = Math.round(t * words.length);
        words.forEach((w, idx) => w.classList.toggle("on", idx < n));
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
      io.disconnect();
      swarm?.destroy();
      document.documentElement.classList.remove("ins-home");
    };
  }, []);

  const cards = [
    { kind: "Case study", title: flagship.approved ? flagship.client : flagship.alias, meta: `${flagship.industry} · ${flagship.market}`, to: `/work/${flagship.slug}`, text: flagship.overview },
    ...POSTS.map((p) => ({ kind: p.category, title: p.title, meta: `${fmtDate(p.date)} · ${p.read}`, to: `/insights/${p.slug}`, text: p.excerpt })),
  ];

  return (
    <div className="ins">
      <Seo title="TREE PULP & CO | International SEO & Editorial Link Building Agency" description={BRAND.tagline} path="/" />

      {/* ================= dark, pinned stage ================= */}
      <section ref={stageRef} className="ds" aria-label="Introduction">
        <div ref={stickyRef} className="ds-sticky" data-dark>
          <canvas ref={canvasRef} className="ds-canvas" aria-hidden />

          {/* 0 — hero */}
          <div className={`ds-scene ds-hero ${scene === 0 ? "is-on" : ""}`}>
            <p className="ds-chip">
              <span className="ds-chip-dot" /> International SEO &amp; Link Building Agency
            </p>
            <h1 className="ds-h1">
              <span className="w">Authority that</span> <span className="w ds-dim">grows from the roots</span>
            </h1>
            <p className="ds-sub">{BRAND.tagline}</p>
            <div className="ds-ctas">
              <Link to="/contact" className="btn-pill btn-pill--light">
                Discuss your project <span className="btn-pill-dot" />
              </Link>
              <a href="#services" className="btn-ghost-link">
                Explore our services
              </a>
            </div>
            <div className="ds-foot">
              <p>
                <span className="ds-foot-label">Editorial-first</span>
                Backlinks earned on real, relevant publications — never link farms or networks.
              </p>
              <div className="ds-pills">
                {["Link building", "Digital PR", "International SEO"].map((x) => (
                  <span key={x}>{x}</span>
                ))}
              </div>
            </div>
          </div>

          {/* 1 — funnel: one spaced word swapping */}
          <div className={`ds-scene ds-funnel ${scene === 1 ? "is-on" : ""}`}>
            <p className="ds-spaced" key={word}>
              {FUNNEL_WORDS[word]}
            </p>
            <p className="ds-note">
              <span className="ds-foot-label">How we earn links</span>
              Every placement is researched, pitched by hand and verified after it goes live — on publications your buyers already read.
            </p>
          </div>

          {/* 2 — helix: the process, with true counts either side */}
          <div className={`ds-scene ds-helix ${scene === 2 ? "is-on" : ""}`}>
            <div className="ds-stat ds-stat--l">
              <p className="ds-stat-label">Our working process</p>
              <p className="ds-num">0{PROCESS.length}</p>
              <ol className="ds-steps">
                {PROCESS.map((p, i) => (
                  <li key={p.title} style={st(i)}>
                    <span>{i + 1}</span> {p.title}
                  </li>
                ))}
              </ol>
            </div>
            <div className="ds-stat ds-stat--r">
              <p className="ds-stat-label">Services</p>
              <p className="ds-num">0{SERVICES.length}</p>
              <p className="ds-stat-label">Markets</p>
              <p className="ds-num">0{BRAND.markets.length}</p>
              <p className="ds-small">Six steps from brief to verified placement, with your approval at every stage that matters.</p>
            </div>
          </div>

          {/* 3 — terrain */}
          <div className={`ds-scene ds-terrain ${scene === 3 ? "is-on" : ""}`}>
            <div>
              <p className="ds-chip">
                <span className="ds-chip-dot" /> Why choose us
              </p>
              <h2 className="ds-h2">
                Everything revolves <span className="ds-dim">around relevance</span>
              </h2>
            </div>
            <div className="ds-terrain-side">
              <p>We pursue publications your buyers read, judged on relevance and real audiences — then prove every placement in a transparent report.</p>
              <div className="ds-ctas">
                <a href="#standards" className="btn-pill btn-pill--light">
                  Our standards <span className="btn-pill-dot" />
                </a>
              </div>
            </div>
          </div>

          {/* 4 — galaxy */}
          <div className={`ds-scene ds-galaxy ${scene === 4 ? "is-on" : ""}`}>
            <p className="ds-chip">
              <span className="ds-chip-dot" /> International &amp; multilingual
            </p>
            <h2 className="ds-h2">
              One brand. <span className="ds-dim">Every market.</span>
            </h2>
            <div className="ds-galaxy-low">
              <p>Outreach and content coordinated in each publisher's own language, with links from publications trusted in every country.</p>
              <div className="ds-pills ds-pills--center">
                {BRAND.markets.map((m) => (
                  <span key={m}>{m}</span>
                ))}
              </div>
            </div>
          </div>

          <div className="ds-progress" aria-hidden>
            {Array.from({ length: SCENES }, (_, i) => (
              <span key={i} className={i === scene ? "on" : ""} />
            ))}
          </div>
        </div>
      </section>

      {/* ================= light page ================= */}
      <div className="lp">
        {/* services */}
        <section id="services" className="l-sec">
          <div className="l-wrap">
            <p className="l-eyebrow l-reveal">What we do</p>
            <h2 className="l-h2 l-reveal">
              What we grow, <span className="l-dim">for ambitious brands</span>
            </h2>
            <p className="l-lead l-reveal">Backlink acquisition is our core. Every other service exists to make your authority stronger, faster and more international.</p>
            <ul className="l-svc">
              {SERVICES.map((s, i) => (
                <li key={s.slug} className="l-reveal" style={st(i)}>
                  <Link to={`/services/${s.slug}`} className="l-svc-row">
                    <span className="l-svc-n">{String(i + 1).padStart(2, "0")}</span>
                    <span className="l-svc-name">
                      {s.name}
                      {i === 0 && <em>Core</em>}
                    </span>
                    <span className="l-svc-text">{s.short}</span>
                    <span className="l-svc-go" aria-hidden>
                      →
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* standards: rows with sliding glass pills */}
        <section id="standards" className="l-sec">
          <div className="l-wrap">
            <p className="l-eyebrow l-reveal">Why choose us</p>
            <h2 className="l-h2 l-reveal">
              The standards <span className="l-dim">behind every placement</span>
            </h2>
            <div ref={standardsRef} className="l-rows">
              {WHY.map((w, i) => (
                <div key={w.title} className="l-row">
                  <div className="l-row-head">
                    <span className="l-row-n">{String(i + 1).padStart(2, "0")}</span>
                    <div>
                      <p className="l-row-title">{w.title}</p>
                      <p className="l-row-text">{w.text}</p>
                    </div>
                  </div>
                  <div className={`l-track l-track--${i % 3}`} aria-hidden>
                    <span className="l-knob" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* process */}
        <section className="l-sec">
          <div className="l-wrap">
            <p className="l-eyebrow l-reveal">Our working process</p>
            <h2 className="l-h2 l-reveal">
              Brief to verified, <span className="l-dim">in six steps</span>
            </h2>
            <ol className="l-steps">
              {PROCESS.map((p, i) => (
                <li key={p.title} className="l-reveal" style={st(i)}>
                  <span className="l-step-n">{String(i + 1).padStart(2, "0")}</span>
                  <p className="l-step-title">{p.title}</p>
                  <p className="l-step-text">{p.text}</p>
                  <span className="l-step-out">{p.out}</span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* work + insights: a stack that fans out */}
        <section ref={fanRef} className="l-fan" aria-label="Selected work and insights">
          <div className="l-fan-sticky">
            <p className="l-eyebrow">Portfolio &amp; insights</p>
            <h2 className="l-h2 l-h2--center">
              Selected work, <span className="l-dim">told with care</span>
            </h2>
            <div className="l-cards">
              {cards.map((c, i) => (
                <Link key={c.to} to={c.to} className="l-card" style={{ "--n": i, "--m": cards.length } as CSSProperties}>
                  <span className="l-card-kind">{c.kind}</span>
                  <strong>{c.title}</strong>
                  <span className="l-card-meta">{c.meta}</span>
                </Link>
              ))}
            </div>
            <p className="l-confidential">Client identities and figures are shown only with written approval.</p>
            <div className="l-industries">
              {INDUSTRIES.map((x) => (
                <span key={x.name}>{x.name}</span>
              ))}
            </div>
          </div>
        </section>

        {/* faq */}
        <section className="l-sec">
          <div className="l-wrap l-faq-grid">
            <div>
              <p className="l-eyebrow l-reveal">FAQs</p>
              <h2 className="l-h2 l-reveal">
                Questions, <span className="l-dim">answered plainly</span>
              </h2>
              <Link to="/contact" className="btn-pill btn-pill--dark l-reveal">
                Ask us anything <span className="btn-pill-dot" />
              </Link>
            </div>
            <Faq />
          </div>
        </section>

        {/* finale */}
        <section className="l-final">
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
              <Link to="/about" className="btn-ghost-link btn-ghost-link--dark">
                More about us
              </Link>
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
          <div className="l-wrap l-bottom">
            <span>© {new Date().getFullYear()} {BRAND.name}</span>
            <Mark className="l-bottom-mark" />
            <span className="l-bottom-links">
              <Link to="/privacy-policy">Privacy</Link>
              <button type="button" onClick={() => window.dispatchEvent(new Event("tp:cookies"))}>
                Cookie settings
              </button>
            </span>
          </div>
        </section>
      </div>
    </div>
  );
}
