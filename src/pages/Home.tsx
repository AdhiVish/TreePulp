import { useEffect, useRef, useState } from "react";
import { Link } from "react-router";
import { AnimatePresence, motion, useScroll, useTransform } from "motion/react";
import { ArrowDown, ArrowRight, ArrowUpRight, Check, Lock } from "lucide-react";
import { BRAND, HOME_FAQS, INDUSTRIES, POSTS, SERVICES, WHY } from "@/data/site";
import { BtnLink, Icon, IconTile, Reveal, SectionHead, Seo, SplitWords, SpotGroup, scrollToId } from "@/lib/ui";
import { Globe } from "@/components/Globe";
import { Mark } from "@/components/Logo";
import { CaseCard, CaseSlot, ContactForm, Faq, FLAGSHIP, PostCard, ProcessFlow } from "@/components/Blocks";

const ORG_LD = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: BRAND.name,
  url: BRAND.domain,
  email: BRAND.email,
  description: BRAND.tagline,
  areaServed: BRAND.markets,
  knowsAbout: ["SEO", "Link building", "Guest posting", "Digital PR", "International SEO"],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Services",
    itemListElement: SERVICES.map((s) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: s.name, url: `${BRAND.domain}/services/${s.slug}` } })),
  },
};

export default function Home() {
  return (
    <>
      <Seo
        title="TREE PULP & CO | International SEO & Editorial Link Building Agency"
        description="International SEO, editorial link building, guest posting and digital PR for SaaS, cybersecurity, VPN, privacy technology and fintech brands across Europe, the UK, the USA, Switzerland and the Middle East."
        path="/"
        jsonLd={ORG_LD}
      />
      <Hero />
      <Clients />
      <Services />
      <About />
      <Why />
      <Portfolio />
      <Process />
      <Industries />
      <Insights />
      <Faqs />
      <Contact />
    </>
  );
}

/* ---------------------------------------------------------------- 1 hero */

function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const gy = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const go = useTransform(scrollYProgress, [0, 0.8], [1, 0.3]);
  const lines = [
    ["Build", "Authority."],
    ["Earn", "Visibility."],
    ["Grow", "Globally."],
  ];
  return (
    <section ref={ref} className="dark-deep relative min-h-[100svh] overflow-hidden" data-rail="Home">
      <div className="gridlines pointer-events-none absolute inset-0" />
      <div className="pointer-events-none absolute top-[10%] right-[-15%] h-[900px] w-[900px] rounded-full" style={{ background: "radial-gradient(circle, rgba(121,88,245,.30), transparent 62%)" }} />

      {/* globe: right on desktop, behind text on phones */}
      <motion.div style={{ y: gy, opacity: go }} className="absolute top-[58%] right-[-40%] aspect-square w-[130vw] opacity-40 sm:top-[12%] sm:right-[-25%] sm:w-[90vw] lg:top-1/2 lg:right-[-3%] lg:w-[min(54vw,860px)] lg:-translate-y-[46%] lg:opacity-100">
        <Globe className="h-full w-full" />
      </motion.div>

      <div className="wrap relative flex min-h-[100svh] flex-col justify-center pt-44 pb-16 md:pt-36">
        <motion.p initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.8 }} className="chip w-fit !h-9 !px-4 !text-[13px]">
          <span className="pulse-dot h-2 w-2 rounded-full bg-mint" /> International SEO &amp; Link Building Agency
        </motion.p>

        <h1 className="h-xl mt-7 max-w-[13ch]">
          {lines.map(([a, b], i) => (
            <span key={a} className="block overflow-hidden pb-[0.16em] -mb-[0.08em]">
              <motion.span className="block origin-bottom" style={{ transformPerspective: 900 }} initial={{ y: "100%", rotateX: -60, opacity: 0 }} animate={{ y: 0, rotateX: 0, opacity: 1 }} transition={{ delay: 0.35 + i * 0.13, duration: 1.2, ease: [0.2, 0.8, 0.2, 1] }}>
                {a} <span className="grad-text">{b}</span>
              </motion.span>
            </span>
          ))}
        </h1>

        <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.85, duration: 0.9 }} className="lead mt-8 max-w-[34rem] text-[#c3c8dc]">
          {BRAND.tagline}
        </motion.p>

        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1, duration: 0.9 }} className="mt-10 flex flex-wrap gap-3">
          <button type="button" className="btn" onClick={() => scrollToId("services")}>
            Explore Our Services <ArrowDown size={18} className="arr" />
          </button>
          <BtnLink to="/contact" ghost>Discuss Your Project</BtnLink>
        </motion.div>

        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.3, duration: 1 }} className="mt-16 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-white/10 pt-6 md:mt-24">
          <span className="mono text-[11px] tracking-[.14em] text-mutd uppercase">Campaigns across</span>
          {BRAND.markets.map((m) => (
            <span key={m} className="flex items-center gap-2 text-[14px] font-medium text-white/85">
              <span className="h-1.5 w-1.5 rounded-full bg-lilac" /> {m}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- 2 clients */

function Clients() {
  const ind = ["SaaS", "Cybersecurity", "VPN", "Privacy Technology", "Cloud Software", "Fintech", "B2B Technology", "E-commerce"];
  return (
    <section className="dark-deep relative border-t border-white/6 py-16 md:py-20" data-rail="Clients">
      <div className="wrap grid items-center gap-10 lg:grid-cols-[1fr_1.35fr]">
        <Reveal>
          <span className="tag">Client experience</span>
          <h2 className="font-h mt-4 text-[clamp(26px,2.6vw,36px)] leading-tight tracking-[-0.035em]">
            Trusted with outreach for <span className="grad-text">privacy-first</span> technology brands.
          </h2>
          <p className="mt-4 max-w-md text-[15px] leading-relaxed text-mutd">
            We protect client confidentiality by default. Names, logos and project details are shown only with written approval.
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="glass spot relative overflow-hidden p-6 md:p-7">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="flex items-center gap-4">
                <span className="grid h-14 w-14 place-items-center rounded-2xl bg-white/6 ring-1 ring-white/10">
                  <Lock size={22} className="text-lilac" />
                </span>
                <div>
                  <p className="font-h text-[22px] font-extrabold tracking-[-0.03em]">
                    {FLAGSHIP.approved ? FLAGSHIP.client : (<><span className="redact w-[5.2em]" /> AG</>)}
                  </p>
                  <p className="text-[13.5px] text-mutd">Switzerland · Privacy Technology</p>
                </div>
              </div>
              <span className="mono rounded-full bg-[rgba(94,230,184,.1)] px-3 py-1.5 text-[10.5px] tracking-[.1em] text-mint uppercase">Active engagement</span>
            </div>
            <div className="mt-6 flex flex-wrap gap-2">
              {FLAGSHIP.services.map((s) => <span key={s} className="chip">{s}</span>)}
            </div>
            {!FLAGSHIP.approved && (
              <p className="mono mt-5 text-[11px] tracking-[.06em] text-mutd">Client name and logo are displayed after permission is confirmed.</p>
            )}
          </div>
        </Reveal>
      </div>

      <div className="relative mt-14 overflow-hidden" style={{ maskImage: "linear-gradient(90deg,transparent,#000 12%,#000 88%,transparent)" }}>
        <div className="marquee gap-4">
          {[...ind, ...ind].map((x, i) => (
            <span key={i} className="font-h flex items-center gap-4 text-[clamp(24px,3vw,40px)] font-bold tracking-[-0.03em] whitespace-nowrap text-white/[.18]">
              {x} <Mark size={22} mono />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- 3 services */

function Services() {
  const [seo, guest, intl, pr, ...growth] = SERVICES;
  return (
    <section id="services" className="relative bg-mist py-24 md:py-32" data-rail="Services" data-tone="light">
      <div className="wrap">
        <SectionHead
          tag="What we do"
          title="Authority, engineered link by link."
          grad={["link", "by", "link."]}
          text="SEO and backlink acquisition is our primary expertise, supported by complementary services that compound your visibility."
          action={<BtnLink to="/services" ghost>All services</BtnLink>}
        />

        <SpotGroup className="grid gap-4 lg:grid-cols-12">
          {/* flagship */}
          <Reveal className="lg:col-span-7 lg:row-span-2">
            <Link to={`/services/${seo.slug}`} data-spot className="spot group relative flex h-full min-h-[520px] flex-col overflow-hidden rounded-[28px] bg-navy p-7 text-white md:p-10">
              <div className="gridlines absolute inset-0 opacity-70" />
              <div className="relative flex items-center justify-between">
                <span className="mono rounded-full bg-violet px-3 py-1.5 text-[10.5px] tracking-[.14em] uppercase">Primary expertise</span>
                <ArrowUpRight className="text-white/50 transition-all group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-white" />
              </div>
              <LinkGraph />
              <div className="relative mt-auto">
                <h3 className="font-h text-[clamp(30px,3.2vw,44px)] leading-[1.02] tracking-[-0.04em]">{seo.name}</h3>
                <p className="mt-4 max-w-lg text-[15.5px] leading-relaxed text-mutd">{seo.short}</p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {["Editorial links", "Contextual placements", "Multilingual outreach", "Live-link QA"].map((c) => <span key={c} className="chip">{c}</span>)}
                </div>
                <span className="link-arrow mt-7">Learn More <ArrowRight size={16} /></span>
              </div>
            </Link>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-5">
            <SvcCard s={guest} visual={<ArticleMock />} />
          </Reveal>
          <Reveal delay={0.16} className="lg:col-span-5">
            <SvcCard s={intl} visual={<LangRow />} />
          </Reveal>

          <Reveal className="lg:col-span-5">
            <SvcCard s={pr} visual={<QuoteMock />} />
          </Reveal>
          <Reveal delay={0.08} className="lg:col-span-7">
            <div className="card h-full p-7 md:p-8">
              <p className="mono text-[11px] tracking-[.14em] text-mut uppercase">Complementary services</p>
              <div className="mt-4 flex flex-col">
                {growth.map((s) => (
                  <Link key={s.slug} to={`/services/${s.slug}`} className="group flex items-center gap-5 border-b border-line py-5 last:border-0">
                    <IconTile k={s.icon} size={46} />
                    <div className="flex-1">
                      <p className="font-h text-[18.5px] font-bold tracking-[-0.025em]">{s.name}</p>
                      <p className="mt-1 text-[14px] leading-relaxed text-mut">{s.short}</p>
                    </div>
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-line transition-all group-hover:border-violet group-hover:bg-violet group-hover:text-white">
                      <ArrowUpRight size={17} />
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </Reveal>
        </SpotGroup>
      </div>
    </section>
  );
}

function SvcCard({ s, visual }: { s: (typeof SERVICES)[number]; visual: React.ReactNode }) {
  return (
    <Link to={`/services/${s.slug}`} data-spot className="card spot-fill group flex h-full flex-col overflow-hidden p-7 md:p-8">
      <div className="flex items-start justify-between">
        <IconTile k={s.icon} />
        <ArrowUpRight className="text-mut transition-all group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-violet" />
      </div>
      <div className="relative my-6">{visual}</div>
      <h3 className="font-h mt-auto text-[23px] leading-tight tracking-[-0.03em]">{s.name}</h3>
      <p className="mt-2.5 text-[14.5px] leading-relaxed text-mut">{s.short}</p>
      <span className="link-arrow mt-5">Learn More <ArrowRight size={16} /></span>
    </Link>
  );
}

/** Your site in the middle, publishers around it, links drawing in. */
function LinkGraph() {
  const pubs = [
    { x: 14, y: 22, l: "Tech publication" }, { x: 50, y: 8, l: "Security journal" }, { x: 84, y: 22, l: "Privacy blog" },
    { x: 90, y: 62, l: "SaaS review site" }, { x: 66, y: 88, l: "Fintech news" }, { x: 26, y: 86, l: "Developer magazine" }, { x: 8, y: 58, l: "Industry blog" },
  ];
  return (
    <div className="relative mx-auto my-6 aspect-[16/10] w-full max-w-[560px]">
      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden>
        {pubs.map((p, i) => (
          <motion.line key={i} x1={p.x} y1={p.y} x2="50" y2="50" stroke="url(#lg)" strokeWidth=".35" vectorEffect="non-scaling-stroke"
            initial={{ pathLength: 0, opacity: 0 }} whileInView={{ pathLength: 1, opacity: 1 }} viewport={{ once: true }} transition={{ duration: 1, delay: 0.3 + i * 0.12 }} />
        ))}
        <defs>
          <linearGradient id="lg" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#a99bff" stopOpacity=".2" /><stop offset="1" stopColor="#a99bff" /></linearGradient>
        </defs>
      </svg>
      {pubs.map((p, i) => (
        <motion.span key={p.l} className="absolute flex -translate-x-1/2 -translate-y-1/2 items-center gap-1.5 rounded-full bg-[rgba(17,24,45,.9)] px-2.5 py-1.5 text-[11px] font-medium whitespace-nowrap text-[#dcd7ff] ring-1 ring-[rgba(169,155,255,.25)]"
          style={{ left: p.x + "%", top: p.y + "%" }}
          initial={{ opacity: 0, scale: 0.6 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: 0.2 + i * 0.12, type: "spring", stiffness: 260, damping: 20 }}>
          <Check size={11} className="text-mint" /> <span className="hidden sm:inline">{p.l}</span>
        </motion.span>
      ))}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
        <span className="absolute inset-0 -m-6 animate-ping rounded-full bg-violet/20 [animation-duration:2.6s]" />
        <span className="relative flex items-center gap-2 rounded-2xl bg-violet px-4 py-3 text-[13px] font-semibold shadow-[0_0_50px_rgba(121,88,245,.8)]">
          <Mark size={18} mono /> yourbrand.com
        </span>
      </div>
    </div>
  );
}

function ArticleMock() {
  return (
    <div className="rounded-2xl border border-line bg-mist p-4">
      <div className="mb-3 flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-[#d9dcea]" /><span className="h-2 w-2 rounded-full bg-[#d9dcea]" /><span className="h-2 w-16 rounded-full bg-[#d9dcea]" /></div>
      <div className="space-y-2">
        <div className="h-2.5 w-[92%] rounded-full bg-[#e3e6f0]" />
        <div className="flex gap-1.5"><div className="h-2.5 w-[38%] rounded-full bg-[#e3e6f0]" /><motion.div className="h-2.5 w-[26%] rounded-full bg-violet" initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ delay: 0.5, duration: 0.7 }} style={{ originX: 0 }} /><div className="h-2.5 w-[24%] rounded-full bg-[#e3e6f0]" /></div>
        <div className="h-2.5 w-[80%] rounded-full bg-[#e3e6f0]" />
      </div>
      <p className="mono mt-3 text-[10.5px] tracking-[.06em] text-violet">↳ contextual link · anchor verified</p>
    </div>
  );
}

function LangRow() {
  const langs = ["EN", "DE", "FR", "IT", "ES", "NL", "SV", "AR"];
  return (
    <div className="flex flex-wrap gap-2">
      {langs.map((l, i) => (
        <motion.span key={l} className="mono grid h-10 min-w-12 place-items-center rounded-xl border border-line bg-mist px-3 text-[13px] font-semibold text-slate"
          initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.06 }}
          whileHover={{ y: -3, backgroundColor: "#7958f5", color: "#fff" }}>
          {l}
        </motion.span>
      ))}
    </div>
  );
}

function QuoteMock() {
  return (
    <div className="rounded-2xl border border-line bg-mist p-4">
      <p className="font-h text-[34px] leading-none text-lilac">“</p>
      <p className="-mt-2 text-[14px] leading-relaxed text-slate">…according to new research from <span className="rounded bg-violet/12 px-1 font-semibold text-violet">Your Brand</span>, privacy concerns are reshaping…</p>
    </div>
  );
}

/* ---------------------------------------------------------------- 4 about */

function About() {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 85%", "end 45%"] });
  const text =
    "TREE PULP & CO is a digital services agency helping international businesses strengthen online authority, search visibility and digital presence — through editorial relationships, careful strategy and complete transparency.";
  const words = text.split(" ");
  return (
    <section className="relative overflow-hidden bg-white py-24 md:py-36" data-rail="About" data-tone="light">
      <div className="dots-light pointer-events-none absolute inset-0 opacity-50 [mask-image:radial-gradient(ellipse_at_80%_20%,#000,transparent_60%)]" />
      <div className="wrap relative">
        <Reveal><span className="tag">About TREE PULP &amp; CO</span></Reveal>
        <p ref={ref} className="font-h mt-8 max-w-6xl text-[clamp(28px,4vw,58px)] leading-[1.12] font-bold tracking-[-0.04em]">
          {words.map((w, i) => (
            <Word key={i} w={w} i={i} n={words.length} p={scrollYProgress} />
          ))}
        </p>
        <div className="mt-16 grid gap-4 md:grid-cols-3">
          {[
            ["Editorial-first", "We earn placements on real publications through relevance and quality content."],
            ["International by design", "Campaigns coordinated across Europe, the UK, the USA, Switzerland and the Middle East."],
            ["Transparent always", "Every placement, anchor and status is visible to you — nothing is hidden."],
          ].map(([t, d], i) => (
            <Reveal key={t} delay={i * 0.08}>
              <div className="h-full rounded-[22px] border border-line bg-mist p-7">
                <span className="mono text-[12px] text-violet">0{i + 1}</span>
                <p className="font-h mt-3 text-[21px] font-bold tracking-[-0.03em]">{t}</p>
                <p className="mt-2 text-[14.5px] leading-relaxed text-mut">{d}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal delay={0.2}><div className="mt-10"><BtnLink to="/about">Learn More</BtnLink></div></Reveal>
      </div>
    </section>
  );
}

function Word({ w, i, n, p }: { w: string; i: number; n: number; p: import("motion/react").MotionValue<number> }) {
  const s = i / n;
  const o = useTransform(p, [s - 0.05, s + 0.05], [0.14, 1]);
  const hl = ["authority,", "search", "visibility", "transparency."].includes(w);
  return (
    <motion.span style={{ opacity: o }} className={hl ? "grad-text-deep" : ""}>
      {w}{" "}
    </motion.span>
  );
}

/* ---------------------------------------------------------------- 5 why */

function Why() {
  const [tailored, outreach, intl, verify, report, comms, custom] = WHY;
  return (
    <section className="dark relative overflow-hidden py-24 md:py-32" data-rail="Why us">
      <div className="gridlines pointer-events-none absolute inset-0" />
      <div className="wrap relative">
        <SectionHead dark tag="Why choose us" title="The standards behind every placement." grad={["every", "placement."]} text="What international clients can expect from day one — and every month after." />
        <SpotGroup className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Reveal className="md:col-span-2 lg:row-span-2">
            <div data-spot className="glass spot spot-fill flex h-full flex-col p-7 md:p-9">
              <IconTile k={verify.icon} dark size={52} />
              <h3 className="font-h mt-6 text-[clamp(24px,2.4vw,32px)] leading-tight tracking-[-0.035em]">{verify.title}</h3>
              <p className="mt-3 max-w-md text-[15px] leading-relaxed text-mutd">{verify.text}</p>
              <VerifyList />
            </div>
          </Reveal>
          <Reveal delay={0.06} className="md:col-span-2">
            <div data-spot className="glass spot spot-fill h-full p-7">
              <div className="flex items-center gap-4"><IconTile k={report.icon} dark /><h3 className="font-h text-[21px] tracking-[-0.03em]">{report.title}</h3></div>
              <p className="mt-3 text-[14.5px] leading-relaxed text-mutd">{report.text}</p>
              <ReportMini />
            </div>
          </Reveal>
          {[tailored, outreach].map((w, i) => (
            <Reveal key={w.title} delay={0.1 + i * 0.06}><WhyCell w={w} /></Reveal>
          ))}
          <Reveal className="md:col-span-2">
            <div data-spot className="glass spot spot-fill h-full p-7">
              <div className="flex items-center gap-4"><IconTile k={intl.icon} dark /><h3 className="font-h text-[21px] tracking-[-0.03em]">{intl.title}</h3></div>
              <p className="mt-3 text-[14.5px] leading-relaxed text-mutd">{intl.text}</p>
              <Clocks />
            </div>
          </Reveal>
          {[comms, custom].map((w, i) => (
            <Reveal key={w.title} delay={0.06 + i * 0.06}><WhyCell w={w} /></Reveal>
          ))}
        </SpotGroup>
      </div>
    </section>
  );
}

function WhyCell({ w }: { w: (typeof WHY)[number] }) {
  return (
    <div data-spot className="glass spot spot-fill h-full p-7">
      <IconTile k={w.icon} dark />
      <h3 className="font-h mt-5 text-[19px] leading-snug tracking-[-0.025em]">{w.title}</h3>
      <p className="mt-2 text-[14px] leading-relaxed text-mutd">{w.text}</p>
    </div>
  );
}

function VerifyList() {
  const checks = ["Topical relevance of publication", "Genuine organic audience", "Contextual, in-content placement", "Anchor text matches brief", "Link attributes confirmed", "Indexed & monitored live"];
  return (
    <ul className="mt-8 flex flex-col gap-2.5">
      {checks.map((c, i) => (
        <motion.li key={c} className="flex items-center gap-3 rounded-xl bg-white/[.04] px-4 py-3 text-[14.5px] ring-1 ring-white/6"
          initial={{ opacity: 0, x: -14 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 + i * 0.1 }}>
          <motion.span className="grid h-6 w-6 place-items-center rounded-full bg-mint text-navy" initial={{ scale: 0 }} whileInView={{ scale: 1 }} viewport={{ once: true }} transition={{ delay: 0.45 + i * 0.1, type: "spring", stiffness: 400, damping: 15 }}>
            <Check size={14} strokeWidth={3} />
          </motion.span>
          {c}
        </motion.li>
      ))}
    </ul>
  );
}

function ReportMini() {
  const rows = [["techpublication.example", "Live"], ["privacyblog.example", "Live"], ["securityjournal.example", "In review"]];
  return (
    <div className="mono mt-5 overflow-hidden rounded-xl text-[11.5px] ring-1 ring-white/8">
      <div className="grid grid-cols-[1.6fr_1fr_.8fr] bg-white/5 px-4 py-2.5 text-mutd uppercase"><span>Publication</span><span>Anchor</span><span>Status</span></div>
      {rows.map(([p, s]) => (
        <div key={p} className="grid grid-cols-[1.6fr_1fr_.8fr] border-t border-white/6 px-4 py-2.5 text-white/85">
          <span className="truncate">{p}</span><span className="text-white/50">branded</span>
          <span className={s === "Live" ? "text-mint" : "text-lilac"}>● {s}</span>
        </div>
      ))}
    </div>
  );
}

function Clocks() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => { const t = setInterval(() => setNow(new Date()), 30000); return () => clearInterval(t); }, []);
  const zones = [["New York", "America/New_York"], ["London", "Europe/London"], ["Zürich", "Europe/Zurich"], ["Dubai", "Asia/Dubai"]];
  return (
    <div className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-4">
      {zones.map(([c, z]) => (
        <div key={c} className="rounded-xl bg-white/[.04] px-3 py-3 ring-1 ring-white/6">
          <p className="mono text-[18px] font-semibold text-white">{now.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: z })}</p>
          <p className="text-[12px] text-mutd">{c}</p>
        </div>
      ))}
    </div>
  );
}

/* ---------------------------------------------------------------- 6 portfolio */

function Portfolio() {
  return (
    <section className="bg-mist py-24 md:py-32" data-rail="Work" data-tone="light">
      <div className="wrap">
        <SectionHead tag="Portfolio & case studies" title="Selected work, told with care." grad={["with", "care."]} text="Real engagements, documented transparently — with client identities and figures shown only when approved." action={<BtnLink to="/work" ghost>View all work</BtnLink>} />
        <Reveal><CaseCard c={FLAGSHIP} /></Reveal>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          <Reveal><CaseSlot /></Reveal>
          <Reveal delay={0.08}>
            <div className="flex h-full min-h-[260px] flex-col justify-between rounded-[24px] bg-navy p-7 text-white">
              <span className="mono text-[11px] tracking-[.14em] text-lilac uppercase">Every case study includes</span>
              <ul className="mt-5 grid grid-cols-2 gap-x-4 gap-y-2.5 text-[14px] text-[#cfd4e6]">
                {["Project overview", "Industry & market", "Requirements", "Services provided", "Strategy & execution", "Deliverables", "Verified results", "Conclusion"].map((x) => (
                  <li key={x} className="flex items-center gap-2"><Check size={14} className="text-mint" /> {x}</li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- 7 process */

function Process() {
  return (
    <section id="process" className="dark-deep relative overflow-hidden py-24 md:py-32" data-rail="Process">
      <div className="pointer-events-none absolute top-0 left-1/2 h-[600px] w-[1100px] -translate-x-1/2 rounded-full" style={{ background: "radial-gradient(ellipse, rgba(121,88,245,.22), transparent 65%)" }} />
      <div className="wrap relative">
        <SectionHead dark center tag="Our working process" title="Six steps from brief to verified placement." grad={["verified", "placement."]} text="A transparent workflow with your approval at every stage that matters." />
        <ProcessFlow />
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- 8 industries */

function Industries() {
  const [a, setA] = useState(0);
  const [hold, setHold] = useState(false);
  useEffect(() => {
    if (hold) return;
    const t = setInterval(() => setA((x) => (x + 1) % INDUSTRIES.length), 3200);
    return () => clearInterval(t);
  }, [hold]);
  const cur = INDUSTRIES[a];
  return (
    <section className="bg-white py-24 md:py-32" data-rail="Industries" data-tone="light">
      <div className="wrap">
        <SectionHead tag="Industries we serve" title="Specialists in technology that earns trust." grad={["earns", "trust."]} />
        <div className="grid gap-10 lg:grid-cols-[1.15fr_1fr]" onMouseEnter={() => setHold(true)} onMouseLeave={() => setHold(false)}>
          <ul className="flex flex-col">
            {INDUSTRIES.map((ind, i) => (
              <li key={ind.name}>
                <button type="button" onMouseEnter={() => setA(i)} onFocus={() => setA(i)} onClick={() => setA(i)}
                  className="group flex w-full items-center justify-between border-b border-line py-4 text-left md:py-5">
                  <span className={"font-h text-[clamp(26px,3.4vw,46px)] font-bold tracking-[-0.04em] transition-all duration-500 " + (i === a ? "translate-x-3 text-ink" : "text-[#c3c8d8]")}>
                    {ind.name}
                  </span>
                  <span className={"mono text-[12px] transition-colors " + (i === a ? "text-violet" : "text-[#c3c8d8]")}>{String(i + 1).padStart(2, "0")}</span>
                </button>
              </li>
            ))}
          </ul>
          <div className="lg:sticky lg:top-28 lg:h-fit">
            <div className="relative overflow-hidden rounded-[28px] bg-navy p-8 text-white md:p-10">
              <div className="gridlines absolute inset-0" />
              <div className="absolute -top-20 -right-20 h-72 w-72 rounded-full" style={{ background: "radial-gradient(circle, rgba(121,88,245,.55), transparent 65%)" }} />
              <AnimatePresence mode="wait">
                <motion.div key={cur.name} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -14 }} transition={{ duration: 0.4 }} className="relative min-h-[300px]">
                  <IndustryGlyph i={a} />
                  <p className="mono mt-8 text-[11px] tracking-[.14em] text-lilac uppercase">Industry focus</p>
                  <p className="font-h mt-3 text-[34px] font-extrabold tracking-[-0.04em]">{cur.name}</p>
                  <p className="mt-3 max-w-md text-[15.5px] leading-relaxed text-mutd">{cur.text}</p>
                </motion.div>
              </AnimatePresence>
              <div className="relative mt-8 flex gap-1.5">
                {INDUSTRIES.map((_, i) => <span key={i} className="h-1 flex-1 overflow-hidden rounded-full bg-white/10"><span className={"block h-full bg-lilac transition-all duration-500 " + (i === a ? "w-full" : "w-0")} /></span>)}
              </div>
              <Link to="/contact" className="link-arrow relative mt-8">Discuss a campaign in your industry <ArrowRight size={16} /></Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function IndustryGlyph({ i }: { i: number }) {
  const keys = ["layers", "shield", "lock", "eye", "chart", "chart", "target", "globe"] as const;
  const k = keys[i] === "lock" ? "shield" : keys[i];
  return (
    <div className="relative h-24 w-24">
      <motion.span className="absolute inset-0 rounded-[28px] bg-[rgba(169,155,255,.14)] ring-1 ring-[rgba(169,155,255,.3)]" initial={{ rotate: -12, scale: 0.8 }} animate={{ rotate: 6, scale: 1 }} transition={{ type: "spring", stiffness: 120, damping: 12 }} />
      <span className="absolute inset-0 grid place-items-center text-lilac"><Icon k={k} size={40} /></span>
    </div>
  );
}

/* ---------------------------------------------------------------- 9 insights */

function Insights() {
  return (
    <section className="bg-mist py-24 md:py-32" data-rail="Insights" data-tone="light">
      <div className="wrap">
        <SectionHead tag="Insights & blog" title="Notes from the outreach desk." grad={["outreach", "desk."]} action={<BtnLink to="/insights" ghost>All insights</BtnLink>} />
        <div className="grid gap-4 md:grid-cols-3">
          {POSTS.slice(0, 3).map((p, i) => (
            <Reveal key={p.slug} delay={i * 0.08}><PostCard p={p} /></Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- 10 faq */

function Faqs() {
  return (
    <section className="bg-white py-24 md:py-32" data-rail="FAQs" data-tone="light">
      <div className="wrap grid gap-12 lg:grid-cols-[1fr_1.5fr]">
        <div className="lg:sticky lg:top-28 lg:h-fit">
          <Reveal><span className="tag">FAQs</span></Reveal>
          <h2 className="h-lg mt-5"><SplitWords text="Questions, answered plainly." grad={["answered", "plainly."]} /></h2>
          <Reveal delay={0.15}>
            <p className="lead mt-5 text-mut">Services, outreach, reporting, timelines and what we need from you.</p>
            <div className="mt-8"><BtnLink to="/contact">Ask us anything</BtnLink></div>
          </Reveal>
        </div>
        <Faq items={HOME_FAQS} />
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- 11 contact */

function Contact() {
  return (
    <section id="contact" className="dark-deep relative overflow-hidden py-24 md:py-32" data-rail="Contact">
      <div className="gridlines pointer-events-none absolute inset-0" />
      <div className="pointer-events-none absolute top-[20%] left-[-10%] h-[800px] w-[800px] rounded-full" style={{ background: "radial-gradient(circle, rgba(121,88,245,.32), transparent 62%)" }} />
      <div className="wrap relative grid gap-12 lg:grid-cols-[1fr_1.25fr] lg:items-center">
        <div>
          <Reveal><span className="tag">Start a project</span></Reveal>
          <h2 className="h-lg mt-6"><SplitWords text="Ready to Strengthen Your Digital Authority?" grad={["Digital", "Authority?"]} /></h2>
          <Reveal delay={0.2}>
            <p className="lead mt-6 max-w-md text-mutd">Share your goals and markets. A specialist will reply within one business day with a tailored approach.</p>
            <ul className="mt-8 flex flex-col gap-3 text-[15px] text-[#cfd4e6]">
              {["No fixed packages — every quote is tailored", "Confidentiality respected from the first call", "Campaigns across Europe, UK, USA, Switzerland & Middle East"].map((x) => (
                <li key={x} className="flex items-center gap-3"><span className="grid h-6 w-6 place-items-center rounded-full bg-violet/30 text-lilac"><Check size={14} /></span>{x}</li>
              ))}
            </ul>
            <Link to="/contact" className="btn mt-10">Make an Enquiry <ArrowRight size={18} className="arr" /></Link>
          </Reveal>
        </div>
        <Reveal delay={0.15}><ContactForm dark /></Reveal>
      </div>
    </section>
  );
}
