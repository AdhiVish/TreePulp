import { Link, Navigate, useParams } from "react-router";
import { motion } from "motion/react";
import { ArrowRight, ArrowUpRight, Ban, Check, Clock, Globe2, Lock, Mail, MapPin, Phone, ShieldCheck } from "lucide-react";
import { BRAND, CASES, HOME_FAQS, POSTS, SERVICES, fmtDate, svc } from "@/data/site";
import { SITE_URL } from "@/data/seo";
import { BtnLink, IconTile, Reveal, SectionHead, Seo, SpotGroup } from "@/lib/ui";
import { ContactForm, CtaBand, Faq, PageHero, PostCard, PostCover, ProcessFlow } from "@/components/Blocks";
import { ServiceTiles, servicePhoto } from "@/components/inspo/ServiceTiles";
import { Mark } from "@/components/Logo";

/* ================================================================ about */

export function About() {
  return (
    <>
      <Seo title="About Us | TREE PULP & CO" description="TREE PULP & CO is a young digital marketing agency helping businesses grow online with branding, websites, SEO, social media and ads." path="/about" />
      <PageHero crumbs={[["/", "Home"], ["/about", "About Us"]]} tag="About us" title="We help businesses grow online." grad={["grow", "online."]}
        lead="TREE PULP & CO is a new, hands-on marketing team. We make your brand look great, help people find you online and turn them into customers." />

      <section className="bg-white py-24 md:py-32" data-rail="Story" data-tone="light">
        <div className="wrap grid gap-14 lg:grid-cols-2">
          <Reveal>
            <span className="tag">Our story</span>
            <h2 className="h-md mt-5">Like a tree, a good business grows from strong roots.</h2>
          </Reveal>
          <Reveal delay={0.1} className="prose-tp">
            <p>That's where our name comes from. Real growth takes time and care — there are no shortcuts. Every good link, post and happy customer is a new branch that makes the whole tree stronger.</p>
            <p>We do eight things: branding and design, SEO, backlinks, content, social media, websites, Google and Meta ads, and influencer marketing. Use one, or let us handle it all.</p>
            <p>We work with start-ups and growing businesses in Europe, the UK, the USA, Switzerland, the Middle East, Asia and Australia.</p>
          </Reveal>
        </div>
      </section>

      <section className="bg-mist py-24 md:py-32" data-rail="Principles" data-tone="light">
        <div className="wrap">
          <SectionHead tag="How we work" title="What we stand for." grad={["stand", "for."]} />
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {[
              ["shield", "Quality first", "We'd rather do one thing really well than ten things badly."],
              ["eye", "Total honesty", "You see everything we do, and you approve the big decisions first."],
              ["globe", "Local know-how", "The right language and style for every country you sell in."],
              ["msg", "Easy to reach", "Quick replies, plain English and one person to talk to."],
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
            <Reveal><span className="tag">Our promise</span></Reveal>
            <h2 className="h-md mt-5">What we will never do.</h2>
            <Reveal delay={0.1}><p className="lead mt-5 max-w-md text-mutd">Some shortcuts can get your business in trouble. We never take them.</p></Reveal>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {["Spammy or fake websites", "Buying cheap bulk links", "Fake followers or likes", "Copy-paste mass messages", "Made-up numbers or results", "Hiding anything in reports"].map((x, i) => (
              <Reveal key={x} delay={i * 0.05}><div className="glass flex items-center gap-3 p-5 text-[15px]"><Ban size={18} className="shrink-0 text-[#ff8da4]" /> {x}</div></Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-24 md:py-32" data-rail="Markets" data-tone="light">
        <div className="wrap">
          <SectionHead tag="Where we work" title="We work worldwide." grad={["worldwide."]} />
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
      <Seo title="Services | TREE PULP & CO" description="Branding, SEO, backlinks, content, social media, websites, Google & Meta ads and influencer marketing for growing businesses." path="/services" />
      <PageHero crumbs={[["/", "Home"], ["/services", "Services"]]} tag="Services" title="Everything you need to grow online." grad={["grow", "online."]}
        lead="From brand identity to backlinks — eight services that build how your business looks, ranks and grows online.">
        <BtnLink to="/contact">Get a free quote</BtnLink>
      </PageHero>
      <section className="py-24" data-rail="Services">
        <div className="wrap">
          <ServiceTiles />
        </div>
      </section>
      <CtaBand />
    </>
  );
}

/* ================================================================ service page */

export function ServicePage() {
  const { slug = "" } = useParams();
  const s = svc(slug);
  // old service addresses (before the services were refined) land on the closest new page
  const MOVED: Record<string, string> = {
    "seo-backlink-acquisition": "backlink-acquisition",
    "guest-posting-blogger-outreach": "backlink-acquisition",
    "international-multilingual-seo": "seo-optimization",
    "digital-pr-brand-mentions": "backlink-acquisition",
    "content-marketing": "content-creation",
    "seo-audits-strategy": "seo-optimization",
  };
  if (!s) return MOVED[slug] ? <Navigate to={`/services/${MOVED[slug]}`} replace /> : <NotFound />;
  const flagship = s.slug === SERVICES[0].slug;
  // the link-quality explainer + sample report belong on the backlinks page
  const links = s.slug === "backlink-acquisition";
  const others = SERVICES.filter((x) => x.slug !== s.slug).slice(0, 3);
  const ld = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "Service", name: s.name, description: s.meta.description, provider: { "@type": "Organization", name: BRAND.name, url: `${SITE_URL}/` }, areaServed: BRAND.markets },
      { "@type": "FAQPage", mainEntity: s.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
      { "@type": "BreadcrumbList", itemListElement: [["Home", "/"], ["Services", "/services"], [s.name, `/services/${s.slug}`]].map(([n, p], i) => ({ "@type": "ListItem", position: i + 1, name: n, item: SITE_URL + p })) },
    ],
  };

  return (
    <>
      <Seo title={s.meta.title} description={s.meta.description} path={`/services/${s.slug}`} jsonLd={ld} />
      <PageHero crumbs={[["/", "Home"], ["/services", "Services"], [`/services/${s.slug}`, s.name]]} tag={s.name} title={s.headline}
        grad={s.headline.split(" ").slice(-2).filter((w) => w.length > 3)} lead={s.intro}
        aside={
          <div className="glass hidden p-6 lg:block">
            <p className="mono text-[11px] tracking-[.14em] text-lilac uppercase">What you get</p>
            <ul className="mt-4 flex flex-col gap-3">
              {s.deliverables.map((d) => <li key={d} className="flex items-start gap-3 text-[14.5px] text-[#d6daea]"><Check size={16} className="mt-1 shrink-0 text-mint" />{d}</li>)}
            </ul>
          </div>
        }>
        <BtnLink to="/contact">Let's talk</BtnLink>
        <BtnLink to="/services" ghost>All services</BtnLink>
      </PageHero>

      {/* the service's photo, as a wide band that drifts with scroll */}
      <section className="svc-photo-band" data-rail="Photo">
        <div className="wrap">
          <div className="svc-photo sx">
            <img className="sx-item" src={servicePhoto(s.slug)} alt="" loading="lazy" decoding="async" />
            <span className="svc-photo-cap sx-item" style={{ ["--i" as string]: 2 }}>{s.name}</span>
          </div>
        </div>
      </section>

      {/* capabilities */}
      <section className="bg-mist py-24 md:py-32" data-rail="Capabilities" data-tone="light">
        <div className="wrap">
          <SectionHead tag="What's included" title="What we do for you." grad={["for", "you."]} />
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
                  <span className="mono text-[11px] tracking-[.14em] text-white/75 uppercase">Made for you</span>
                  <div>
                    <p className="font-h text-[22px] leading-snug font-bold tracking-[-0.03em]">Need something a little different?</p>
                    <span className="mt-4 inline-flex items-center gap-2 text-[14.5px] font-semibold">Ask us <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" /></span>
                  </div>
                </Link>
              </Reveal>
            )}
          </SpotGroup>
        </div>
      </section>

      {links && <PlacementAnatomy />}
      {links && <SampleReport />}

      <section className="dark-deep py-24 md:py-32" data-rail="Process">
        <div className="wrap">
          <SectionHead dark center tag="How it works" title="Simple steps, no surprises." grad={["no", "surprises."]} />
          <ProcessFlow />
        </div>
      </section>

      <section className="bg-white py-24 md:py-32" data-rail="Fit" data-tone="light">
        <div className="wrap grid gap-12 lg:grid-cols-2">
          <div>
            <Reveal><span className="tag">Great for</span></Reveal>
            <h2 className="h-md mt-5">Who this is for.</h2>
            <ul className="mt-8 flex flex-col gap-3">
              {s.fit.map((f) => <Reveal as="li" key={f}><div className="flex items-center gap-3 rounded-2xl border border-line bg-mist px-5 py-4 text-[15.5px] font-medium"><Check size={18} className="text-violet" /> {f}</div></Reveal>)}
            </ul>
          </div>
          <div>
            <Reveal><span className="tag">Common questions</span></Reveal>
            <div className="mt-6"><Faq items={s.faqs} /></div>
          </div>
        </div>
      </section>

      <section className="bg-mist py-20" data-tone="light">
        <div className="wrap">
          <p className="mono mb-6 text-[11px] tracking-[.14em] text-mut uppercase">You might also need</p>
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
    { t: "Related website", d: "The website is about your kind of business." },
    { t: "Inside a real article", d: "Your link sits in the text, not hidden at the bottom." },
    { t: "Natural wording", d: "The linked words read naturally in the sentence." },
    { t: "Live and checked", d: "Google can see it, and we keep checking it stays up." },
  ];
  return (
    <section className="dark relative overflow-hidden py-24 md:py-32" data-rail="Quality">
      <div className="gridlines pointer-events-none absolute inset-0" />
      <div className="wrap relative grid items-center gap-14 lg:grid-cols-[1fr_1.2fr]">
        <div>
          <Reveal><span className="tag">What a good link looks like</span></Reveal>
          <h2 className="h-md mt-5">4 things we check on every link.</h2>
          <Reveal delay={0.1}><p className="lead mt-5 text-mutd">A link only helps you if it ticks all four boxes. We check every one.</p></Reveal>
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
                <div className="flex items-center gap-2 rounded-xl bg-[rgba(94,230,184,.12)] px-3 py-2.5 text-[13px] font-semibold text-[#0f9e6e]"><ShieldCheck size={16} /> Live · checked · working</div>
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
    ["technology-news.example", "Tech", "Article", "Brand name", "Live"],
    ["security-blog.example", "Security", "Guest post", "Topic words", "Live"],
    ["software-reviews.example", "Software", "Article", "Topic words", "Live"],
    ["finance-news.example", "Finance", "News story", "Brand name", "Live"],
    ["developer-magazine.example", "Cloud", "Article", "Web address", "Checking"],
  ];
  return (
    <section className="bg-white py-24 md:py-32" data-rail="Reporting" data-tone="light">
      <div className="wrap">
        <SectionHead tag="Your report" title="See every link we get you." grad={["get", "you."]} text="This is an example of our report. Your real report lists every live link, so you can check each one yourself." />
        <Reveal>
          <div className="overflow-hidden rounded-[24px] border border-line bg-white shadow-[0_40px_80px_-50px_rgba(17,24,45,.4)]">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line bg-mist px-6 py-4">
              <p className="font-h font-bold">Link report <span className="mono ml-2 rounded-full bg-violet/10 px-2 py-1 text-[10.5px] text-violet uppercase">Example</span></p>
              <p className="mono text-[12px] text-mut">Example data only</p>
            </div>
            <div className="overflow-x-auto no-scrollbar">
              <table className="w-full min-w-[720px] text-left text-[14px]">
                <thead className="mono text-[11px] tracking-[.08em] text-mut uppercase">
                  <tr>{["Website", "Topic", "Type", "Linked words", "Checked", "Status"].map((h) => <th key={h} className="px-6 py-3 font-medium">{h}</th>)}</tr>
                </thead>
                <tbody>
                  {rows.map((r, i) => (
                    <motion.tr key={r[0]} className="border-t border-line" initial={{ opacity: 0, x: -10 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.07 }}>
                      <td className="px-6 py-4 font-medium">{r[0]}</td><td className="px-6 py-4 text-mut">{r[1]}</td><td className="px-6 py-4 text-mut">{r[2]}</td><td className="px-6 py-4 text-mut">{r[3]}</td>
                      <td className="px-6 py-4"><span className="mono rounded bg-mist px-2 py-1 text-[11.5px]">✓ yes</span></td>
                      <td className="px-6 py-4"><span className={"inline-flex items-center gap-1.5 font-semibold " + (r[4] === "Checking" ? "text-violet" : "text-[#0f9e6e]")}><span className="h-1.5 w-1.5 rounded-full bg-current" />{r[4]}</span></td>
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

/* ================================================================ insights */

export function Insights() {
  const [lead, ...rest] = POSTS;
  return (
    <>
      <Seo title="Blog | TREE PULP & CO" description="Simple tips on SEO, links, social media and growing your business online." path="/insights" />
      <PageHero crumbs={[["/", "Home"], ["/insights", "Blog"]]} tag="Blog" title="Simple tips to grow online." grad={["grow", "online."]} lead="Easy-to-read advice on getting found on Google, social media and marketing your business." />
      <section className="bg-mist py-24" data-rail="Articles" data-tone="light">
        <div className="wrap">
          <Reveal>
            <Link to={`/insights/${lead.slug}`} className="card group grid gap-3 p-3 md:grid-cols-2">
              <PostCover p={lead} tall />
              <div className="flex flex-col justify-center p-5 md:p-8">
                <p className="mono text-[11px] tracking-[.14em] text-violet uppercase">Newest · {lead.category}</p>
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
  const ld = { "@context": "https://schema.org", "@type": "BlogPosting", headline: p.title, description: p.excerpt, datePublished: p.date, author: { "@type": "Organization", name: BRAND.name }, publisher: { "@type": "Organization", name: BRAND.name }, mainEntityOfPage: `${SITE_URL}/insights/${p.slug}` };
  return (
    <>
      <Seo title={`${p.title} | TREE PULP & CO`} description={p.excerpt} path={`/insights/${p.slug}`} jsonLd={ld} />
      <PageHero crumbs={[["/", "Home"], ["/insights", "Blog"], [`/insights/${p.slug}`, p.category]]} tag={`${p.category} · ${p.read}`} title={p.title} lead={p.excerpt} />
      <article className="bg-white py-20" data-tone="light" data-rail="Article">
        <div className="wrap max-w-[780px]">
          <p className="mb-10 text-[14px] text-mut">Written {fmtDate(p.date)} by the TREE PULP &amp; CO team</p>
          <div className="prose-tp">
            {p.body.map((b, i) => b.h ? <h2 key={i}>{b.h}</h2> : b.list ? <ul key={i}>{b.list.map((l) => <li key={l}>{l}</li>)}</ul> : <p key={i}>{b.p}</p>)}
          </div>
          <div className="mt-14 rounded-[22px] bg-navy p-8 text-white">
            <p className="font-h text-[22px] font-bold tracking-[-0.03em]">Want help with this?</p>
            <p className="mt-2 text-mutd">Tell us about your business and we'll show you where you can grow.</p>
            <div className="mt-6"><BtnLink to="/contact">Let's talk</BtnLink></div>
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
      <Seo title="Contact Us | TREE PULP & CO" description="Tell us about your business. We'll reply within one working day with a plan and price made for you." path="/contact" />
      <PageHero crumbs={[["/", "Home"], ["/contact", "Contact Us"]]} tag="Contact us" title="Let's grow your business together." grad={["together."]}
        lead="Tell us a bit about your business and what you need. We'll reply within one working day." />
      <section className="bg-mist py-20 md:py-28" data-rail="Enquiry" data-tone="light">
        <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.6fr]">
          <div className="flex flex-col gap-4">
            <div className="card !transform-none p-7">
              <Mail className="text-violet" /><p className="mt-4 text-[13px] text-mut">Email us directly</p>
              <a href={`mailto:${BRAND.email}`} className="font-h mt-1 block text-[19px] font-bold break-all hover:text-violet">{BRAND.email}</a>
            </div>
            <div className="card !transform-none p-7">
              <Phone className="text-violet" /><p className="mt-4 text-[13px] text-mut">Call or WhatsApp us</p>
              <a href={BRAND.phoneHref} className="font-h mt-1 block text-[19px] font-bold hover:text-violet">{BRAND.phone}</a>
            </div>
            <div className="card !transform-none p-7">
              <MapPin className="text-violet" /><p className="mt-4 text-[13px] text-mut">Visit our office</p>
              <address className="font-h mt-1 text-[17px] leading-snug font-bold not-italic">
                {BRAND.addressLine}
              </address>
              <div className="mt-4 overflow-hidden rounded-[16px] border border-white/10" style={{ filter: "grayscale(1) invert(.92) hue-rotate(200deg)" }}>
                <iframe title="Tree Pulp & Co office on Google Maps" src={BRAND.mapEmbed} className="block h-[200px] w-full" loading="lazy" referrerPolicy="no-referrer-when-downgrade" style={{ border: 0 }} />
              </div>
              <a href={BRAND.mapUrl} target="_blank" rel="noopener" className="mt-4 inline-flex items-center gap-1.5 text-[14px] font-semibold text-violet hover:underline">Get directions <ArrowUpRight size={15} /></a>
            </div>
            <div className="card !transform-none p-7">
              <p className="font-h text-[19px] font-bold tracking-[-0.02em]">What happens next</p>
              <ol className="mt-5 flex flex-col gap-4">
                {["We read your message and look at your website", "We have a short call to understand your goals", "You get a clear plan and price"].map((x, i) => (
                  <li key={x} className="flex gap-3 text-[14.5px] text-mut"><span className="font-h grid h-7 w-7 shrink-0 place-items-center rounded-full bg-violet/10 text-[12px] font-bold text-violet">{i + 1}</span>{x}</li>
                ))}
              </ol>
            </div>
            <div className="rounded-[24px] bg-navy p-7 text-white">
              <p className="mono text-[11px] tracking-[.14em] text-lilac uppercase">Where we work</p>
              <div className="mt-4 flex flex-wrap gap-2">{BRAND.markets.map((m) => <span key={m} className="chip">{m}</span>)}</div>
            </div>
          </div>
          <Reveal><ContactForm /></Reveal>
        </div>
      </section>
      <section className="bg-white py-24" data-rail="FAQs" data-tone="light">
        <div className="wrap max-w-4xl"><SectionHead center tag="Questions" title="Good to know." grad={["know."]} /><Faq items={HOME_FAQS.slice(1, 6)} /></div>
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
          <p>TREE PULP &amp; CO ("we", "us") provides SEO and digital marketing services. For questions about this policy, contact <a href={`mailto:${BRAND.email}`}>{BRAND.email}</a> or write to us at {BRAND.addressLine}, Tamil Nadu, India.</p>
          <h2>Information we collect</h2>
          <ul><li>Details you submit through our enquiry form: name, company, email address, website, service of interest, target market and project requirements.</li><li>Technical data such as browser type and pages visited, only where you consent to analytics cookies.</li></ul>
          <h2>How we use it</h2>
          <p>We use enquiry details solely to respond to your enquiry and prepare proposals. We do not sell personal data or add you to marketing lists without consent. Enquiries sent through the form are delivered to our inbox by the form service FormSubmit (formsubmit.co).</p>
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
        <p className="font-h mt-4 text-[26px] font-bold">Oops — this page doesn't exist.</p>
        <div className="mt-8 flex justify-center gap-3"><BtnLink to="/">Back to home</BtnLink><BtnLink to="/contact" ghost>Contact us</BtnLink></div>
      </div>
    </section>
  );
}

