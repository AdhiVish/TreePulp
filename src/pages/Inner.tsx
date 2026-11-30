import { Link, useParams } from "react-router";
import { motion } from "motion/react";
import { ArrowRight, ArrowUpRight, Ban, Check, Clock, Globe2, Lock, Mail, ShieldCheck } from "lucide-react";
import { BRAND, CASES, HOME_FAQS, POSTS, SERVICES, fmtDate, svc } from "@/data/site";
import { BtnLink, IconTile, Reveal, SectionHead, Seo, SpotGroup } from "@/lib/ui";
import { CaseCard, CaseCover, CaseSlot, ContactForm, CtaBand, Faq, PageHero, PostCard, PostCover, ProcessFlow, caseName } from "@/components/Blocks";
import { Mark } from "@/components/Logo";

/* ================================================================ about */

export function About() {
  return (
    <>
      <Seo title="About Us | TREE PULP & CO" description="TREE PULP & CO is an international SEO and digital marketing agency focused on editorial link building, search visibility and digital authority for technology and B2B brands." path="/about" />
      <PageHero crumbs={[["/", "Home"], ["/about", "About Us"]]} tag="About us" title="Authority is earned. We help you earn it." grad={["earn", "it."]}
        lead="TREE PULP & CO is a digital services agency helping international businesses improve online authority, search visibility and digital presence."
        aside={<div className="hidden justify-end lg:flex"><div className="relative"><div className="absolute inset-0 -m-10 rounded-full" style={{ background: "radial-gradient(circle, rgba(121,88,245,.45), transparent 65%)" }} /><Mark size={260} animate /></div></div>} />

      <section className="bg-white py-24 md:py-32" data-rail="Story" data-tone="light">
        <div className="wrap grid gap-14 lg:grid-cols-2">
          <Reveal>
            <span className="tag">Our story</span>
            <h2 className="h-md mt-5">Like a tree, authority grows from strong roots and genuine connections.</h2>
          </Reveal>
          <Reveal delay={0.1} className="prose-tp">
            <p>Our name reflects how we think about search: lasting visibility is grown, not manufactured. Every relevant publication that references your brand is a branch; every trustworthy connection strengthens the whole.</p>
            <p>We specialise in SEO and backlink acquisition — editorial link building, guest posting, blogger outreach and international link building — supported by digital PR, content and SEO strategy.</p>
            <p>We work primarily with technology, SaaS, cybersecurity, VPN, privacy technology and fintech businesses in Europe, the UK, the USA, Switzerland and the Middle East.</p>
          </Reveal>
        </div>
      </section>

      <section className="bg-mist py-24 md:py-32" data-rail="Principles" data-tone="light">
        <div className="wrap">
          <SectionHead tag="How we work" title="Principles we don't compromise on." grad={["don't", "compromise", "on."]} />
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {[
              ["shield", "Quality over volume", "We would rather secure one relevant editorial link than ten that carry risk."],
              ["eye", "Radical transparency", "You see every publisher, URL, anchor and status — and approve shortlists first."],
              ["globe", "Local nuance", "Market-specific publishers, languages and expectations in every campaign."],
              ["msg", "Clear communication", "Professional English, responsive updates and a single point of contact."],
            ].map(([k, t, d], i) => (
              <Reveal key={t} delay={i * 0.06}>
                <div className="card h-full p-7"><IconTile k={k as never} /><p className="font-h mt-5 text-[20px] font-bold tracking-[-0.03em]">{t}</p><p className="mt-2 text-[14.5px] leading-relaxed text-mut">{d}</p></div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="dark py-24 md:py-32" data-rail="Won't do">
        <div className="wrap grid gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <Reveal><span className="tag">Our commitments</span></Reveal>
            <h2 className="h-md mt-5">What we will never do.</h2>
            <Reveal delay={0.1}><p className="lead mt-5 max-w-md text-mutd">The shortcuts that put brands at risk have no place in our work.</p></Reveal>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {["Private blog networks (PBNs)", "Link farms or link exchanges", "Hacked or injected links", "Automated, mass outreach", "Fake testimonials or metrics", "Hidden placements in reports"].map((x, i) => (
              <Reveal key={x} delay={i * 0.05}><div className="glass flex items-center gap-3 p-5 text-[15px]"><Ban size={18} className="shrink-0 text-[#ff8da4]" /> {x}</div></Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-24 md:py-32" data-rail="Markets" data-tone="light">
        <div className="wrap">
          <SectionHead tag="Where we work" title="International from day one." grad={["day", "one."]} />
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {BRAND.markets.map((m, i) => (
              <Reveal key={m} delay={i * 0.05}><div className="card flex h-full flex-col justify-between gap-10 p-6"><Globe2 className="text-violet" /><p className="font-h text-[20px] font-bold tracking-[-0.03em]">{m}</p></div></Reveal>
            ))}
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}

/* ================================================================ services index */

export function ServicesIndex() {
  return (
    <>
      <Seo title="Services | SEO, Link Building & Digital PR | TREE PULP & CO" description="SEO and backlink acquisition, guest posting, international SEO, digital PR, influencer marketing, content marketing and SEO audits for international B2B brands." path="/services" />
      <PageHero crumbs={[["/", "Home"], ["/services", "Services"]]} tag="Services" title="Everything that builds search authority." grad={["search", "authority."]}
        lead="Backlink acquisition is our core. Every other service exists to make your authority stronger, faster and more international.">
        <BtnLink to="/contact">Request a Quote</BtnLink>
      </PageHero>
      <section className="bg-mist py-24" data-rail="Services" data-tone="light">
        <SpotGroup className="wrap grid gap-4 md:grid-cols-2">
          {SERVICES.map((s, i) => {
            const core = s.tier === "core";
            const hero = i === 0;
            return (
              <Reveal key={s.slug} delay={(i % 2) * 0.06} className={hero ? "md:col-span-2" : ""}>
                <Link to={`/services/${s.slug}`} data-spot className={"group relative flex h-full flex-col overflow-hidden rounded-[26px] p-7 md:p-9 " + (hero ? "spot bg-navy text-white" : "card spot-fill")}>
                  {hero && <div className="gridlines absolute inset-0" />}
                  <div className="relative flex items-start justify-between">
                    <IconTile k={s.icon} dark={hero} size={54} />
                    <span className={"mono rounded-full px-3 py-1.5 text-[10.5px] tracking-[.12em] uppercase " + (hero ? "bg-violet" : core ? "bg-violet/10 text-violet" : "bg-mist text-mut")}>
                      {hero ? "Primary expertise" : core ? "Core service" : "Growth service"}
                    </span>
                  </div>
                  <h2 className={"font-h relative mt-8 tracking-[-0.035em] " + (hero ? "text-[clamp(30px,3.6vw,50px)]" : "text-[26px]")}>{s.name}</h2>
                  <p className={"relative mt-3 max-w-2xl text-[15.5px] leading-relaxed " + (hero ? "text-mutd" : "text-mut")}>{s.short}</p>
                  <div className="relative mt-6 flex flex-wrap gap-2">
                    {s.includes.slice(0, hero ? 6 : 3).map((x) => <span key={x.title} className="chip">{x.title}</span>)}
                  </div>
                  <span className="link-arrow relative mt-auto pt-7">Learn More <ArrowRight size={16} /></span>
                </Link>
              </Reveal>
            );
          })}
        </SpotGroup>
      </section>
      <CtaBand />
    </>
  );
}

/* ================================================================ service page */

export function ServicePage() {
  const { slug = "" } = useParams();
  const s = svc(slug);
  if (!s) return <NotFound />;
  const flagship = s.slug === SERVICES[0].slug;
  const others = SERVICES.filter((x) => x.slug !== s.slug).slice(0, 3);
  const ld = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "Service", name: s.name, description: s.meta.description, provider: { "@type": "Organization", name: BRAND.name, url: BRAND.domain }, areaServed: BRAND.markets },
      { "@type": "FAQPage", mainEntity: s.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
      { "@type": "BreadcrumbList", itemListElement: [["Home", "/"], ["Services", "/services"], [s.name, `/services/${s.slug}`]].map(([n, p], i) => ({ "@type": "ListItem", position: i + 1, name: n, item: BRAND.domain + p })) },
    ],
  };

  return (
    <>
      <Seo title={s.meta.title} description={s.meta.description} path={`/services/${s.slug}`} jsonLd={ld} />
      <PageHero crumbs={[["/", "Home"], ["/services", "Services"], [`/services/${s.slug}`, s.name]]} tag={flagship ? "Primary expertise" : s.name} title={s.headline}
        grad={s.headline.split(" ").slice(-2).filter((w) => w.length > 3)} lead={s.intro}
        aside={
          <div className="glass hidden p-6 lg:block">
            <p className="mono text-[11px] tracking-[.14em] text-lilac uppercase">What you receive</p>
            <ul className="mt-4 flex flex-col gap-3">
              {s.deliverables.map((d) => <li key={d} className="flex items-start gap-3 text-[14.5px] text-[#d6daea]"><Check size={16} className="mt-1 shrink-0 text-mint" />{d}</li>)}
            </ul>
          </div>
        }>
        <BtnLink to="/contact">Discuss Your Project</BtnLink>
        <BtnLink to="/work" ghost>See our work</BtnLink>
      </PageHero>

      {/* capabilities */}
      <section className="bg-mist py-24 md:py-32" data-rail="Capabilities" data-tone="light">
        <div className="wrap">
          <SectionHead tag={flagship ? "Full capability" : "What's included"} title={flagship ? "Every part of link acquisition, handled." : "What's included."} grad={flagship ? ["handled."] : ["included."]}
            text={flagship ? "From competitor research to live-link monitoring — one accountable team." : undefined} />
          <SpotGroup className={"grid gap-4 md:grid-cols-2 " + (flagship ? "lg:grid-cols-3" : "lg:grid-cols-4")}>
            {s.includes.map((x, i) => (
              <Reveal key={x.title} delay={(i % 3) * 0.06}>
                <div data-spot className="card spot-fill h-full p-7">
                  <div className="flex items-center justify-between"><IconTile k={x.icon} /><span className="mono text-[12px] text-[#b5bbcc]">{String(i + 1).padStart(2, "0")}</span></div>
                  <h3 className="font-h mt-6 text-[20px] leading-snug tracking-[-0.03em]">{x.title}</h3>
                  <p className="mt-2 text-[14.5px] leading-relaxed text-mut">{x.text}</p>
                </div>
              </Reveal>
            ))}
            {flagship && (
              <Reveal delay={0.12}>
                <Link to="/contact" className="group flex h-full min-h-[220px] flex-col justify-between rounded-[24px] p-7 text-white" style={{ background: "var(--grad-deep)" }}>
                  <span className="mono text-[11px] tracking-[.14em] text-white/75 uppercase">Tailored scope</span>
                  <div>
                    <p className="font-h text-[22px] leading-snug font-bold tracking-[-0.03em]">Need a specific mix of markets and placements?</p>
                    <span className="mt-4 inline-flex items-center gap-2 text-[14.5px] font-semibold">Request a Quote <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" /></span>
                  </div>
                </Link>
              </Reveal>
            )}
          </SpotGroup>
        </div>
      </section>

      {flagship && <PlacementAnatomy />}
      {flagship && <SampleReport />}

      <section className="dark-deep py-24 md:py-32" data-rail="Process">
        <div className="wrap">
          <SectionHead dark center tag="How it works" title="A transparent, approval-led process." grad={["approval-led", "process."]} />
          <ProcessFlow />
        </div>
      </section>

      <section className="bg-white py-24 md:py-32" data-rail="Fit" data-tone="light">
        <div className="wrap grid gap-12 lg:grid-cols-2">
          <div>
            <Reveal><span className="tag">Best suited for</span></Reveal>
            <h2 className="h-md mt-5">Built for ambitious, international brands.</h2>
            <ul className="mt-8 flex flex-col gap-3">
              {s.fit.map((f) => <Reveal as="li" key={f}><div className="flex items-center gap-3 rounded-2xl border border-line bg-mist px-5 py-4 text-[15.5px] font-medium"><Check size={18} className="text-violet" /> {f}</div></Reveal>)}
            </ul>
          </div>
          <div>
            <Reveal><span className="tag">Questions</span></Reveal>
            <div className="mt-6"><Faq items={s.faqs} /></div>
          </div>
        </div>
      </section>

      <section className="bg-mist py-20" data-tone="light">
        <div className="wrap">
          <p className="mono mb-6 text-[11px] tracking-[.14em] text-mut uppercase">Related services</p>
          <div className="grid gap-4 md:grid-cols-3">
            {others.map((o) => (
              <Link key={o.slug} to={`/services/${o.slug}`} className="card group flex items-center gap-4 p-5">
                <IconTile k={o.icon} /><span className="font-h flex-1 text-[17px] font-bold tracking-[-0.02em]">{o.name}</span><ArrowUpRight className="text-mut group-hover:text-violet" size={18} />
              </Link>
            ))}
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}

function PlacementAnatomy() {
  const pins = [
    { t: "Relevant publication", d: "Topically aligned with your category and audience." },
    { t: "Contextual placement", d: "Inside body copy, surrounded by supporting content." },
    { t: "Natural anchor text", d: "Planned for a healthy profile; verified on publish." },
    { t: "Indexed & monitored", d: "Checked for indexation, status and attribute changes." },
  ];
  return (
    <section className="dark relative overflow-hidden py-24 md:py-32" data-rail="Quality">
      <div className="gridlines pointer-events-none absolute inset-0" />
      <div className="wrap relative grid items-center gap-14 lg:grid-cols-[1fr_1.2fr]">
        <div>
          <Reveal><span className="tag">Anatomy of a quality placement</span></Reveal>
          <h2 className="h-md mt-5">What we check before a link reaches your report.</h2>
          <Reveal delay={0.1}><p className="lead mt-5 text-mutd">A link only counts when it is relevant, contextual, accurate and live. We verify all four.</p></Reveal>
          <ul className="mt-8 flex flex-col gap-4">
            {pins.map((p, i) => (
              <Reveal as="li" key={p.t} delay={i * 0.06}>
                <div className="flex gap-4"><span className="font-h grid h-9 w-9 shrink-0 place-items-center rounded-full bg-violet text-[13px] font-bold">{i + 1}</span><div><p className="font-semibold">{p.t}</p><p className="text-[14.5px] text-mutd">{p.d}</p></div></div>
              </Reveal>
            ))}
          </ul>
        </div>
        <Reveal delay={0.1}>
          <div className="relative rounded-[24px] bg-white py-6 pr-6 pl-14 text-ink shadow-[0_50px_100px_-40px_rgba(0,0,0,.8)] md:py-8 md:pr-8 md:pl-16">
            <Row n={1}>
              <div className="flex items-center gap-2 border-b border-line pb-4">
                <span className="h-2.5 w-2.5 rounded-full bg-[#ff6b81]" /><span className="h-2.5 w-2.5 rounded-full bg-[#ffc861]" /><span className="h-2.5 w-2.5 rounded-full bg-mint" />
                <span className="mono ml-3 flex-1 truncate rounded-full bg-mist px-3 py-1.5 text-[11.5px] text-mut"><Lock size={10} className="mr-1 inline" />technology-publication.example/insights/privacy</span>
              </div>
            </Row>
            <p className="mono mt-5 text-[11px] text-violet uppercase">Security · Analysis</p>
            <p className="font-h mt-2 text-[24px] leading-tight font-bold tracking-[-0.03em]">How privacy-first tools are changing business security</p>
            <div className="mt-5 space-y-3 text-[14.5px] leading-relaxed text-mut">
              <p className="pb-4">Organisations are rethinking how they protect data in transit and at rest. Encryption, once a specialist concern, is now a board-level priority…</p>
              <Row n={2}>
                <p className="rounded-xl bg-violet/[.05] p-3 ring-1 ring-violet/15">For teams evaluating options, <Row n={3} inline><span className="rounded bg-violet/12 px-1 font-semibold text-violet underline decoration-2 underline-offset-4">end-to-end encrypted email</span></Row> has become a practical first step, alongside clear internal policies…</p>
              </Row>
              <div className="h-2.5 w-[86%] rounded-full bg-[#eceef5]" />
              <Row n={4}>
                <div className="flex items-center gap-2 rounded-xl bg-[rgba(94,230,184,.12)] px-3 py-2.5 text-[13px] font-semibold text-[#0f9e6e]"><ShieldCheck size={16} /> Indexed · live · attributes verified</div>
              </Row>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Row({ n, inline, children }: { n: number; inline?: boolean; children: React.ReactNode }) {
  const pin = (
    <motion.span className={"font-h grid h-7 w-7 place-items-center rounded-full bg-violet text-[12px] font-bold text-white shadow-[0_0_0_5px_rgba(121,88,245,.18)] " + (inline ? "absolute -top-8 left-1/2 -translate-x-1/2" : "absolute top-1/2 -left-11 -translate-y-1/2 md:-left-12")}
      initial={{ scale: 0 }} whileInView={{ scale: 1 }} viewport={{ once: true }} transition={{ delay: 0.3 + n * 0.15, type: "spring", stiffness: 300, damping: 14 }}>
      {n}
    </motion.span>
  );
  return inline ? <span className="relative">{pin}{children}</span> : <div className="relative">{pin}{children}</div>;
}

function SampleReport() {
  const rows = [
    ["technology-publication.example", "Privacy", "Editorial", "Branded", "Live"],
    ["security-journal.example", "Security", "Guest post", "Partial match", "Live"],
    ["saas-review.example", "SaaS", "Contextual", "Topical", "Live"],
    ["fintech-news.example", "Fintech", "Digital PR", "Branded", "Published"],
    ["developer-magazine.example", "Cloud", "Editorial", "URL", "In review"],
  ];
  return (
    <section className="bg-white py-24 md:py-32" data-rail="Reporting" data-tone="light">
      <div className="wrap">
        <SectionHead tag="Campaign reporting" title="Every placement, accounted for." grad={["accounted", "for."]} text="An illustration of our report layout. Real reports list every live URL so you can audit each placement yourself." />
        <Reveal>
          <div className="overflow-hidden rounded-[24px] border border-line bg-white shadow-[0_40px_80px_-50px_rgba(17,24,45,.4)]">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line bg-mist px-6 py-4">
              <p className="font-h font-bold">Placement report <span className="mono ml-2 rounded-full bg-violet/10 px-2 py-1 text-[10.5px] text-violet uppercase">Sample layout</span></p>
              <p className="mono text-[12px] text-mut">Illustrative data only</p>
            </div>
            <div className="overflow-x-auto no-scrollbar">
              <table className="w-full min-w-[720px] text-left text-[14px]">
                <thead className="mono text-[11px] tracking-[.08em] text-mut uppercase">
                  <tr>{["Publication", "Niche", "Type", "Anchor", "Attributes", "Status"].map((h) => <th key={h} className="px-6 py-3 font-medium">{h}</th>)}</tr>
                </thead>
                <tbody>
                  {rows.map((r, i) => (
                    <motion.tr key={r[0]} className="border-t border-line" initial={{ opacity: 0, x: -10 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.07 }}>
                      <td className="px-6 py-4 font-medium">{r[0]}</td><td className="px-6 py-4 text-mut">{r[1]}</td><td className="px-6 py-4 text-mut">{r[2]}</td><td className="px-6 py-4 text-mut">{r[3]}</td>
                      <td className="px-6 py-4"><span className="mono rounded bg-mist px-2 py-1 text-[11.5px]">verified</span></td>
                      <td className="px-6 py-4"><span className={"inline-flex items-center gap-1.5 font-semibold " + (r[4] === "In review" ? "text-violet" : "text-[#0f9e6e]")}><span className="h-1.5 w-1.5 rounded-full bg-current" />{r[4]}</span></td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ================================================================ work */

export function Work() {
  return (
    <>
      <Seo title="Our Work | Case Studies | TREE PULP & CO" description="Case studies in SEO backlink acquisition, editorial outreach and international link building for technology and privacy brands." path="/work" />
      <PageHero crumbs={[["/", "Home"], ["/work", "Our Work"]]} tag="Our work" title="Case studies, with nothing inflated." grad={["nothing", "inflated."]}
        lead="We document engagements in detail, share client identities only with approval, and publish only results that have been verified." />
      <section className="bg-mist py-24" data-rail="Case studies" data-tone="light">
        <div className="wrap flex flex-col gap-4">
          {CASES.map((c) => <Reveal key={c.slug}><CaseCard c={c} /></Reveal>)}
          <div className="grid gap-4 md:grid-cols-[1fr_1.4fr]">
            <Reveal><CaseSlot /></Reveal>
            <Reveal delay={0.06}>
              <div className="flex h-full flex-col justify-center rounded-[24px] border border-line bg-white p-7">
                <p className="mono text-[11px] tracking-[.14em] text-violet uppercase">More case studies in preparation</p>
                <p className="font-h mt-3 text-[22px] leading-snug font-bold tracking-[-0.03em]">Further engagements across SaaS, cybersecurity and fintech will be published as clients approve them.</p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
      <CtaBand title="Want to be our next case study?" />
    </>
  );
}

export function CaseStudyPage() {
  const { slug = "" } = useParams();
  const c = CASES.find((x) => x.slug === slug);
  if (!c) return <NotFound />;
  const name = caseName(c);
  return (
    <>
      <Seo title={`${name} — Case Study | TREE PULP & CO`} description={c.overview} path={`/work/${c.slug}`} />
      <PageHero crumbs={[["/", "Home"], ["/work", "Our Work"], [`/work/${c.slug}`, name]]} tag={`Case study · ${c.industry}`} title={c.approved ? `${c.client}: editorial link acquisition` : "Editorial link acquisition for a Swiss privacy leader"}
        grad={["link", "acquisition", "privacy", "leader"]} lead={c.overview} />

      <section className="bg-white py-16" data-rail="Overview" data-tone="light">
        <div className="wrap grid gap-4 md:grid-cols-4">
          {[["Client", c.approved ? c.client : "Confidential"], ["Industry", c.industry], ["Market", c.market], ["Engagement", c.year]].map(([k, v]) => (
            <div key={k} className="rounded-2xl border border-line bg-mist p-5"><p className="text-[13px] text-mut">{k}</p><p className="font-h mt-1 text-[18px] font-bold tracking-[-0.02em]">{v}</p></div>
          ))}
        </div>
      </section>

      <section className="bg-white pb-24" data-tone="light">
        <div className="wrap grid gap-14 lg:grid-cols-[1fr_2fr]">
          <aside className="lg:sticky lg:top-28 lg:h-fit">
            <div className="h-[340px]"><CaseCover c={c} /></div>
            <p className="mono mt-6 text-[11px] tracking-[.14em] text-mut uppercase">Services provided</p>
            <div className="mt-3 flex flex-wrap gap-2">{c.services.map((s) => <span key={s} className="chip">{s}</span>)}</div>
          </aside>
          <div className="flex flex-col gap-16">
            <Block n="01" t="Project requirements">
              <ul className="grid gap-3">{c.requirements.map((r) => <li key={r} className="flex gap-3 text-[16px] text-slate"><Check size={18} className="mt-1 shrink-0 text-violet" />{r}</li>)}</ul>
            </Block>
            <Block n="02" t="Strategy & execution">
              <div className="grid gap-4 md:grid-cols-2">{c.strategy.map((s, i) => (
                <div key={s.title} className="rounded-[20px] border border-line bg-mist p-6"><span className="mono text-[12px] text-violet">Phase {i + 1}</span><p className="font-h mt-2 text-[19px] font-bold tracking-[-0.025em]">{s.title}</p><p className="mt-2 text-[14.5px] leading-relaxed text-mut">{s.text}</p></div>
              ))}</div>
            </Block>
            <Block n="03" t="Deliverables">
              <div className="flex flex-wrap gap-2">{c.deliverables.map((d) => <span key={d} className="chip !h-10 !px-4 !text-[14px]"><Check size={14} className="text-violet" />{d}</span>)}</div>
            </Block>
            <Block n="04" t="Verified campaign results">
              <div className="grid gap-4 sm:grid-cols-3">{c.results.map((r) => (
                <div key={r.label} className="rounded-[20px] bg-navy p-6 text-white">
                  {r.value ? <p className="font-h grad-text text-[40px] font-extrabold tracking-[-0.04em]">{r.value}</p>
                    : <p className="mono flex items-center gap-2 text-[12px] tracking-[.08em] text-lilac uppercase"><Clock size={14} /> Awaiting verification</p>}
                  <p className="mt-3 text-[14.5px] text-mutd">{r.label}</p>
                </div>
              ))}</div>
              <p className="mt-4 flex items-start gap-2 text-[14px] text-mut"><ShieldCheck size={17} className="mt-0.5 shrink-0 text-violet" />We publish figures only after they are verified and approved by the client.</p>
            </Block>
            <Block n="05" t="Conclusion"><p className="text-[18px] leading-relaxed text-slate">{c.conclusion}</p></Block>
          </div>
        </div>
      </section>
      <CtaBand title="Planning a similar campaign?" />
    </>
  );
}

function Block({ n, t, children }: { n: string; t: string; children: React.ReactNode }) {
  return (
    <Reveal>
      <div className="flex items-baseline gap-4 border-b border-line pb-4"><span className="mono text-[13px] text-violet">{n}</span><h2 className="font-h text-[clamp(26px,2.6vw,36px)] tracking-[-0.035em]">{t}</h2></div>
      <div className="mt-7">{children}</div>
    </Reveal>
  );
}

/* ================================================================ insights */

export function Insights() {
  const [lead, ...rest] = POSTS;
  return (
    <>
      <Seo title="Insights | SEO & Link Building Blog | TREE PULP & CO" description="Articles on SEO, link building, digital PR and international digital marketing from the TREE PULP & CO team." path="/insights" />
      <PageHero crumbs={[["/", "Home"], ["/insights", "Insights"]]} tag="Insights" title="Thinking on search, links and growth." grad={["links", "and", "growth."]} lead="Practical perspectives on SEO, link building, digital PR and international digital marketing." />
      <section className="bg-mist py-24" data-rail="Articles" data-tone="light">
        <div className="wrap">
          <Reveal>
            <Link to={`/insights/${lead.slug}`} className="card group grid gap-3 p-3 md:grid-cols-2">
              <PostCover p={lead} tall />
              <div className="flex flex-col justify-center p-5 md:p-8">
                <p className="mono text-[11px] tracking-[.14em] text-violet uppercase">Latest · {lead.category}</p>
                <h2 className="font-h mt-3 text-[clamp(26px,2.8vw,38px)] leading-tight tracking-[-0.035em] group-hover:text-violet">{lead.title}</h2>
                <p className="mt-4 text-[15.5px] leading-relaxed text-mut">{lead.excerpt}</p>
                <p className="mt-5 text-[13.5px] text-mut">{fmtDate(lead.date)} · {lead.read}</p>
              </div>
            </Link>
          </Reveal>
          <div className="mt-4 grid gap-4 md:grid-cols-3">
            {rest.map((p, i) => <Reveal key={p.slug} delay={i * 0.06}><PostCard p={p} /></Reveal>)}
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}

export function PostPage() {
  const { slug = "" } = useParams();
  const p = POSTS.find((x) => x.slug === slug);
  if (!p) return <NotFound />;
  const ld = { "@context": "https://schema.org", "@type": "BlogPosting", headline: p.title, description: p.excerpt, datePublished: p.date, author: { "@type": "Organization", name: BRAND.name }, publisher: { "@type": "Organization", name: BRAND.name }, mainEntityOfPage: `${BRAND.domain}/insights/${p.slug}` };
  return (
    <>
      <Seo title={`${p.title} | TREE PULP & CO`} description={p.excerpt} path={`/insights/${p.slug}`} jsonLd={ld} />
      <PageHero crumbs={[["/", "Home"], ["/insights", "Insights"], [`/insights/${p.slug}`, p.category]]} tag={`${p.category} · ${p.read}`} title={p.title} lead={p.excerpt} />
      <article className="bg-white py-20" data-tone="light" data-rail="Article">
        <div className="wrap max-w-[780px]">
          <p className="mb-10 text-[14px] text-mut">Published {fmtDate(p.date)} by the TREE PULP &amp; CO team</p>
          <div className="prose-tp">
            {p.body.map((b, i) => b.h ? <h2 key={i}>{b.h}</h2> : b.list ? <ul key={i}>{b.list.map((l) => <li key={l}>{l}</li>)}</ul> : <p key={i}>{b.p}</p>)}
          </div>
          <div className="mt-14 rounded-[22px] bg-navy p-8 text-white">
            <p className="font-h text-[22px] font-bold tracking-[-0.03em]">Want this applied to your brand?</p>
            <p className="mt-2 text-mutd">We'll review your backlink profile and share where the opportunities are.</p>
            <div className="mt-6"><BtnLink to="/contact">Discuss Your Project</BtnLink></div>
          </div>
        </div>
      </article>
      <section className="bg-mist py-20" data-tone="light">
        <div className="wrap grid gap-4 md:grid-cols-3">{POSTS.filter((x) => x.slug !== p.slug).slice(0, 3).map((x) => <PostCard key={x.slug} p={x} />)}</div>
      </section>
    </>
  );
}

/* ================================================================ contact */

export function ContactPage() {
  return (
    <>
      <Seo title="Contact Us | Discuss Your Project | TREE PULP & CO" description="Tell us about your SEO, link building or digital PR project. Tailored proposals for international businesses — no fixed packages." path="/contact" />
      <PageHero crumbs={[["/", "Home"], ["/contact", "Contact Us"]]} tag="Contact us" title="Let's build your authority, together." grad={["authority,", "together."]}
        lead="Share your goals, markets and requirements. A specialist will reply within one business day with a tailored approach." />
      <section className="bg-mist py-20 md:py-28" data-rail="Enquiry" data-tone="light">
        <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.6fr]">
          <div className="flex flex-col gap-4">
            <div className="card !transform-none p-7">
              <Mail className="text-violet" /><p className="mt-4 text-[13px] text-mut">Email us directly</p>
              <a href={`mailto:${BRAND.email}`} className="font-h mt-1 block text-[19px] font-bold break-all hover:text-violet">{BRAND.email}</a>
            </div>
            <div className="card !transform-none p-7">
              <p className="font-h text-[19px] font-bold tracking-[-0.02em]">What happens next</p>
              <ol className="mt-5 flex flex-col gap-4">
                {["We review your enquiry and website", "A short discovery call to understand goals", "You receive a tailored proposal and quote"].map((x, i) => (
                  <li key={x} className="flex gap-3 text-[14.5px] text-mut"><span className="font-h grid h-7 w-7 shrink-0 place-items-center rounded-full bg-violet/10 text-[12px] font-bold text-violet">{i + 1}</span>{x}</li>
                ))}
              </ol>
            </div>
            <div className="rounded-[24px] bg-navy p-7 text-white">
              <p className="mono text-[11px] tracking-[.14em] text-lilac uppercase">Markets we serve</p>
              <div className="mt-4 flex flex-wrap gap-2">{BRAND.markets.map((m) => <span key={m} className="chip">{m}</span>)}</div>
            </div>
          </div>
          <Reveal><ContactForm /></Reveal>
        </div>
      </section>
      <section className="bg-white py-24" data-rail="FAQs" data-tone="light">
        <div className="wrap max-w-4xl"><SectionHead center tag="Before you ask" title="Common questions." grad={["questions."]} /><Faq items={HOME_FAQS.slice(1, 6)} /></div>
      </section>
    </>
  );
}

/* ================================================================ legal */

export function Privacy() {
  return (
    <>
      <Seo title="Privacy & Cookie Policy | TREE PULP & CO" description="How TREE PULP & CO collects, uses and protects personal data, and how we use cookies." path="/privacy-policy" />
      <PageHero crumbs={[["/", "Home"], ["/privacy-policy", "Privacy Policy"]]} tag="Legal" title="Privacy & Cookie Policy" lead="Draft for review by the client's legal adviser before launch." />
      <section className="bg-white py-20" data-tone="light">
        <div className="wrap prose-tp max-w-[780px]">
          <p><strong>Last updated:</strong> {fmtDate("2026-11-30")}</p>
          <h2>Who we are</h2>
          <p>TREE PULP &amp; CO ("we", "us") provides SEO and digital marketing services. For questions about this policy, contact <a href={`mailto:${BRAND.email}`}>{BRAND.email}</a>.</p>
          <h2>Information we collect</h2>
          <ul><li>Details you submit through our enquiry form: name, company, business email, website, service of interest, target market and project requirements.</li><li>Technical data such as browser type and pages visited, only where you consent to analytics cookies.</li></ul>
          <h2>How we use it</h2>
          <p>We use enquiry details solely to respond to your enquiry and prepare proposals. We do not sell personal data or add you to marketing lists without consent.</p>
          <h2>Legal basis</h2>
          <p>We process enquiry data on the basis of legitimate interest and steps taken at your request prior to entering a contract (GDPR / UK GDPR / Swiss FADP), and analytics data on the basis of consent.</p>
          <h2>Retention</h2>
          <p>Enquiry data is retained for up to 24 months unless a business relationship follows, and is then deleted.</p>
          <h2>Your rights</h2>
          <p>You may request access, correction, deletion or restriction of your data, object to processing, or withdraw consent at any time by emailing us.</p>
          <h2 id="cookies">Cookies</h2>
          <p>Essential cookies keep the site working and remember your cookie choice. Analytics cookies are only set if you accept them in the cookie banner, and you can change your choice at any time via "Cookie settings" in the footer.</p>
        </div>
      </section>
    </>
  );
}

export function NotFound() {
  return (
    <section className="dark-deep relative grid min-h-[90svh] place-items-center overflow-hidden px-6 text-center">
      <Seo title="Page not found | TREE PULP & CO" description="The page you were looking for could not be found." path="/404" />
      <div className="gridlines absolute inset-0" />
      <div className="relative">
        <p className="font-h grad-text text-[clamp(100px,20vw,240px)] leading-none font-extrabold tracking-[-0.06em]">404</p>
        <p className="font-h mt-4 text-[26px] font-bold">This link is broken — and we'd never report it as live.</p>
        <div className="mt-8 flex justify-center gap-3"><BtnLink to="/">Back to home</BtnLink><BtnLink to="/contact" ghost>Contact us</BtnLink></div>
      </div>
    </section>
  );
}

