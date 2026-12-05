import { useRef, useState, type ReactNode } from "react";
import { Link } from "react-router";
import { AnimatePresence, motion, useScroll, useTransform } from "motion/react";
import { ArrowRight, ArrowUpRight, Check, ChevronRight, Lock, Mail, MapPin, Minus, Phone, Plus, ShieldCheck } from "lucide-react";
import { BRAND, CASES, PROCESS, SERVICES, fmtDate, type CaseStudy, type Post } from "@/data/site";
import { BtnLink, Reveal, SplitWords } from "@/lib/ui";

/* ================================================================ inner-page hero */

export function PageHero({
  crumbs, tag, title, grad, lead, children, aside,
}: { crumbs: [string, string][]; tag: string; title: string; grad?: string[]; lead?: string; children?: ReactNode; aside?: ReactNode }) {
  return (
    <section className="dark relative overflow-hidden pt-44 pb-20 md:pt-48 md:pb-28" data-rail="Intro">
      <div className="gridlines pointer-events-none absolute inset-0" />
      <div className="pointer-events-none absolute -top-40 right-[-10%] h-[620px] w-[620px] rounded-full" style={{ background: "radial-gradient(circle, rgba(121,88,245,.35), transparent 65%)" }} />
      <div className="pointer-events-none absolute bottom-[-30%] left-[-10%] h-[500px] w-[500px] rounded-full" style={{ background: "radial-gradient(circle, rgba(169,155,255,.14), transparent 65%)" }} />
      <div className="wrap relative grid items-end gap-12 lg:grid-cols-[1.5fr_1fr]">
        <div>
          <nav aria-label="Breadcrumb" className="mb-8 flex flex-wrap items-center gap-1.5 text-[13px] text-mutd">
            {crumbs.map(([to, l], i) => (
              <span key={to} className="flex items-center gap-1.5">
                {i < crumbs.length - 1 ? <Link to={to} className="hover:text-white">{l}</Link> : <span className="text-white/90">{l}</span>}
                {i < crumbs.length - 1 && <ChevronRight size={13} />}
              </span>
            ))}
          </nav>
          <Reveal><span className="tag">{tag}</span></Reveal>
          <h1 className="h-xl mt-6 max-w-5xl !text-[clamp(42px,6.4vw,96px)]">
            <SplitWords text={title} grad={grad} />
          </h1>
          {lead && (
            <Reveal delay={0.25}>
              <p className="lead mt-7 max-w-2xl text-mutd">{lead}</p>
            </Reveal>
          )}
          {children && <Reveal delay={0.35}><div className="mt-10 flex flex-wrap gap-3">{children}</div></Reveal>}
        </div>
        {aside && <Reveal delay={0.3}>{aside}</Reveal>}
      </div>
    </section>
  );
}

/* ================================================================ FAQ */

export function Faq({ items }: { items: { q: string; a: string }[] }) {
  const [open, setOpen] = useState<number>(0);
  return (
    <div className="flex flex-col gap-3">
      {items.map((f, i) => {
        const on = open === i;
        return (
          <Reveal key={f.q} delay={i * 0.04}>
            <div className={"rounded-[20px] border bg-white transition-colors " + (on ? "border-[rgba(121,88,245,.35)] shadow-[0_24px_50px_-34px_rgba(121,88,245,.6)]" : "border-line")}>
              <button type="button" onClick={() => setOpen(on ? -1 : i)} aria-expanded={on} className="flex w-full items-center justify-between gap-6 p-5 text-left md:p-6">
                <span className="font-h text-[17px] font-bold tracking-[-0.02em] md:text-[18.5px]">{f.q}</span>
                <span className={"grid h-9 w-9 shrink-0 place-items-center rounded-full transition-colors " + (on ? "bg-violet text-white" : "bg-mist text-ink")}>
                  {on ? <Minus size={17} /> : <Plus size={17} />}
                </span>
              </button>
              <AnimatePresence initial={false}>
                {on && (
                  <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.35, ease: [0.2, 0.8, 0.2, 1] }} className="overflow-hidden">
                    <p className="max-w-3xl px-5 pb-6 text-[15.5px] leading-relaxed text-mut md:px-6">{f.a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </Reveal>
        );
      })}
    </div>
  );
}

/* ================================================================ process flow */

export function ProcessFlow() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 55%"] });
  const w = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
  const [hover, setHover] = useState(-1);

  return (
    <div ref={ref} className="relative">
      {/* desktop: horizontal rail */}
      <div className="relative hidden lg:block">
        <div className="absolute top-[27px] right-[8%] left-[8%] h-px bg-white/10">
          <motion.div className="h-full" style={{ width: w, background: "var(--grad)", boxShadow: "0 0 18px rgba(169,155,255,.8)" }} />
        </div>
        <ol className="grid grid-cols-6 gap-4">
          {PROCESS.map((p, i) => (
            <Reveal as="li" key={p.title} delay={i * 0.08} className="relative h-full">
              <div onMouseEnter={() => setHover(i)} onMouseLeave={() => setHover(-1)} className="flex h-full flex-col items-center text-center">
                <StepDot i={i} progress={scrollYProgress} />
                <div className={"glass mt-7 flex w-full flex-1 flex-col items-center p-5 transition-all duration-500 " + (hover === i ? "-translate-y-2 !border-[rgba(169,155,255,.4)]" : "")}>
                  <p className="font-h text-[16.5px] leading-snug font-bold tracking-[-0.02em]">{p.title}</p>
                  <p className="mt-3 mb-4 text-[13.5px] leading-relaxed text-mutd">{p.text}</p>
                  <p className="mt-auto inline-flex items-center gap-1.5 rounded-full bg-[rgba(94,230,184,.1)] px-2.5 py-1 pt-1 text-[12px] font-medium text-mint">
                    <Check size={12} /> {p.out}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>

      {/* mobile / tablet: vertical */}
      <ol className="relative flex flex-col gap-5 pl-14 lg:hidden">
        <span className="absolute top-2 bottom-2 left-[22px] w-px bg-white/10">
          <motion.span className="absolute inset-x-0 top-0 origin-top" style={{ height: w, background: "var(--grad)" }} />
        </span>
        {PROCESS.map((p, i) => (
          <Reveal as="li" key={p.title} className="relative">
            <span className="font-h absolute top-4 -left-14 grid h-11 w-11 place-items-center rounded-full bg-navy text-[14px] font-bold text-lilac shadow-[inset_0_0_0_1px_rgba(169,155,255,.35)]">
              {String(i + 1).padStart(2, "0")}
            </span>
            <div className="glass p-5">
              <p className="font-h text-[18px] font-bold tracking-[-0.02em]">{p.title}</p>
              <p className="mt-2 text-[14.5px] leading-relaxed text-mutd">{p.text}</p>
            </div>
          </Reveal>
        ))}
      </ol>
    </div>
  );
}

function StepDot({ i, progress }: { i: number; progress: import("motion/react").MotionValue<number> }) {
  const at = i / (PROCESS.length - 1);
  const bg = useTransform(progress, [at - 0.08, at], ["rgba(24,33,57,1)", "rgba(121,88,245,1)"]);
  const sh = useTransform(progress, [at - 0.08, at], ["0 0 0 0 rgba(121,88,245,0)", "0 0 0 8px rgba(121,88,245,.18)"]);
  return (
    <motion.span className="font-h relative z-10 grid h-14 w-14 place-items-center rounded-full text-[15px] font-bold text-white ring-1 ring-[rgba(169,155,255,.4)]" style={{ background: bg, boxShadow: sh }}>
      {String(i + 1).padStart(2, "0")}
    </motion.span>
  );
}

/* ================================================================ case cards */

export function caseName(c: CaseStudy) {
  return c.approved ? c.client : c.alias;
}

export function CaseCover({ c, big }: { c: CaseStudy; big?: boolean }) {
  return (
    <div className="relative h-full min-h-[300px] overflow-hidden rounded-[22px] bg-navy text-white">
      <div className="gridlines absolute inset-0" />
      <div className="absolute -top-24 -right-24 h-80 w-80 rounded-full" style={{ background: "radial-gradient(circle, rgba(121,88,245,.55), transparent 65%)" }} />
      <div className="absolute -bottom-32 -left-16 h-72 w-72 rounded-full" style={{ background: "radial-gradient(circle, rgba(94,230,184,.16), transparent 65%)" }} />
      {/* link constellation */}
      <svg className="absolute inset-0 h-full w-full opacity-70" viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" aria-hidden>
        {[[60, 70], [150, 40], [300, 60], [340, 150], [260, 230], [110, 220], [40, 170]].map(([x, y], k) => (
          <g key={k}>
            <motion.line x1="200" y1="150" x2={x} y2={y} stroke="#a99bff" strokeOpacity=".35" strokeDasharray="3 5" initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ duration: 1.2, delay: k * 0.1 }} />
            <circle cx={x} cy={y} r="4" fill="#c9c0ff" />
          </g>
        ))}
        <circle cx="200" cy="150" r="10" fill="#7958f5" />
        <circle cx="200" cy="150" r="22" fill="none" stroke="#a99bff" strokeOpacity=".4" />
      </svg>
      <div className="relative flex h-full flex-col justify-between p-6 md:p-8">
        <div className="flex flex-wrap items-center gap-2">
          <span className="chip !h-7 !border-white/15 !bg-white/5 !text-[12px] !text-white">{c.industry}</span>
          <span className="chip !h-7 !border-white/15 !bg-white/5 !text-[12px] !text-white">{c.market}</span>
        </div>
        <div>
          {!c.approved && (
            <p className="mono mb-3 inline-flex items-center gap-2 rounded-full bg-black/30 px-3 py-1.5 text-[10.5px] tracking-[.12em] text-lilac uppercase backdrop-blur-sm">
              <Lock size={12} /> Client identity confidential
            </p>
          )}
          <p className={"font-h font-extrabold tracking-[-0.04em] " + (big ? "text-[clamp(30px,3.4vw,46px)]" : "text-[28px]")}>
            {c.approved ? c.client : (<><span className="redact w-[4.2em]" /> AG</>)}
          </p>
        </div>
      </div>
    </div>
  );
}

export function CaseCard({ c }: { c: CaseStudy }) {
  return (
    <article className="card grid gap-3 p-3 md:grid-cols-[1.05fr_1fr]">
      <CaseCover c={c} big />
      <div className="flex flex-col p-4 md:p-7">
        <p className="mono text-[11px] tracking-[.14em] text-violet uppercase">Flagship engagement · {c.year}</p>
        <h3 className="font-h mt-3 text-[clamp(24px,2.4vw,32px)] leading-tight">{caseName(c)}</h3>
        <dl className="mt-6 grid grid-cols-2 gap-x-6 gap-y-4 text-[14px]">
          <div><dt className="text-mut">Industry</dt><dd className="mt-1 font-semibold">{c.industry}</dd></div>
          <div><dt className="text-mut">Market</dt><dd className="mt-1 font-semibold">{c.market}</dd></div>
          <div className="col-span-2">
            <dt className="text-mut">Services delivered</dt>
            <dd className="mt-2 flex flex-wrap gap-2">{c.services.map((s) => <span key={s} className="chip">{s}</span>)}</dd>
          </div>
        </dl>
        <p className="mt-6 text-[15px] leading-relaxed text-mut">{c.overview}</p>
        <div className="mt-6 flex items-start gap-3 rounded-2xl bg-mist p-4">
          <ShieldCheck size={20} className="mt-0.5 shrink-0 text-violet" />
          <p className="text-[13.5px] leading-relaxed text-mut">
            <strong className="text-ink">Verified results:</strong> published only once figures are confirmed and approved by the client.
          </p>
        </div>
        <div className="mt-auto pt-7">
          <BtnLink to={`/work/${c.slug}`}>View Case Study</BtnLink>
        </div>
      </div>
    </article>
  );
}

/** Dashed "next case study" slot — shows the portfolio is a growing, reusable template. */
export function CaseSlot() {
  return (
    <Link to="/contact" className="group flex min-h-[260px] flex-col justify-between rounded-[24px] border-2 border-dashed border-[rgba(121,88,245,.25)] bg-white/50 p-7 transition-colors hover:border-violet">
      <span className="mono text-[11px] tracking-[.14em] text-violet uppercase">Next case study</span>
      <div>
        <p className="font-h text-[24px] leading-tight font-bold tracking-[-0.03em]">Your growth story could be here.</p>
        <p className="mt-2 text-[14.5px] text-mut">Tell us about your markets and goals.</p>
        <span className="link-arrow mt-5">Discuss your project <ArrowRight size={16} /></span>
      </div>
    </Link>
  );
}

/* ================================================================ posts */

const POST_HUES: Record<Post["category"], [string, string]> = {
  "Link Building": ["#5b3be8", "#a99bff"],
  "International SEO": ["#303b54", "#7958f5"],
  "Digital PR": ["#7958f5", "#5ee6b8"],
  "SEO Strategy": ["#11182d", "#a99bff"],
};

export function PostCover({ p, tall }: { p: Post; tall?: boolean }) {
  const [a, b] = POST_HUES[p.category];
  const seed = p.slug.length;
  return (
    <div className={"relative overflow-hidden rounded-[18px] " + (tall ? "aspect-[16/9]" : "aspect-[16/10]")} style={{ background: `linear-gradient(140deg, #11182d 10%, ${a} 70%, ${b})` }}>
      <div className="gridlines absolute inset-0 opacity-60" />
      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 320 200" preserveAspectRatio="xMidYMid slice" aria-hidden>
        {Array.from({ length: 6 }).map((_, i) => {
          const x = 40 + ((i * 53 + seed * 17) % 250), y = 30 + ((i * 37 + seed * 11) % 140);
          return (
            <g key={i}>
              <line x1="160" y1="100" x2={x} y2={y} stroke="#fff" strokeOpacity=".22" />
              <circle cx={x} cy={y} r={3 + (i % 3)} fill="#fff" fillOpacity=".7" />
            </g>
          );
        })}
        <circle cx="160" cy="100" r="8" fill="#fff" />
      </svg>
      <span className="mono absolute top-4 left-4 rounded-full bg-black/25 px-3 py-1.5 text-[10.5px] tracking-[.12em] text-white uppercase backdrop-blur-sm">{p.category}</span>
    </div>
  );
}

export function PostCard({ p }: { p: Post }) {
  return (
    <Link to={`/insights/${p.slug}`} className="card group flex h-full flex-col p-3">
      <PostCover p={p} />
      <div className="flex flex-1 flex-col p-4">
        <p className="text-[13px] text-mut">{fmtDate(p.date)} · {p.read}</p>
        <h3 className="font-h mt-2 text-[20px] leading-snug tracking-[-0.025em] transition-colors group-hover:text-violet">{p.title}</h3>
        <p className="mt-2 line-clamp-2 text-[14.5px] leading-relaxed text-mut">{p.excerpt}</p>
        <span className="link-arrow mt-auto pt-5">Read article <ArrowUpRight size={16} /></span>
      </div>
    </Link>
  );
}

/* ================================================================ contact form */

type Fields = { name: string; company: string; email: string; website: string; service: string; market: string; message: string };
const EMPTY: Fields = { name: "", company: "", email: "", website: "", service: "", market: "", message: "" };

export function ContactForm({ dark }: { dark?: boolean }) {
  const [f, setF] = useState<Fields>(EMPTY);
  const [errs, setErrs] = useState<Partial<Record<keyof Fields | "consent", string>>>({});
  const [consent, setConsent] = useState(false);
  const [hp, setHp] = useState(""); // honeypot
  const [t0] = useState(() => Date.now());
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [errMsg, setErrMsg] = useState(""); // the form service's reason, e.g. "This form needs Activation…"

  const set = (k: keyof Fields) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => setF({ ...f, [k]: e.target.value });

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const er: typeof errs = {};
    if (f.name.trim().length < 2) er.name = "Please enter your full name.";
    if (!f.company.trim()) er.company = "Please enter your company name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email)) er.email = "Please enter a valid email.";
    if (f.website && !/^(https?:\/\/)?[\w-]+(\.[\w-]+)+/.test(f.website)) er.website = "Please enter a valid URL.";
    if (!f.service) er.service = "Please choose a service.";
    if (f.message.trim().length < 20) er.message = "Please tell us a little more (20+ characters).";
    if (!consent) er.consent = "Please tick the box to agree.";
    setErrs(er);
    if (Object.keys(er).length) return;
    // spam protection: honeypot + minimum time on page (bots submit instantly)
    if (hp || Date.now() - t0 < 3000) { setState("done"); return; }

    setState("sending");
    // FormSubmit (formsubmit.co) emails each enquiry to BRAND.email; replies go to the sender
    const payload = { ...f, _subject: `New enquiry: ${f.service} — ${f.company}`, _replyto: f.email, _template: "table", _captcha: "false" };
    try {
      if (BRAND.formEndpoint) {
        const r = await fetch(BRAND.formEndpoint, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify(payload) });
        const j = await r.json().catch(() => ({}));
        if (!r.ok || String(j.success) === "false") throw new Error(typeof j.message === "string" ? j.message : "");
      } else {
        const body = Object.entries(f).map(([k, v]) => `${k}: ${v}`).join("\n");
        window.location.href = `mailto:${BRAND.email}?subject=${encodeURIComponent(payload._subject)}&body=${encodeURIComponent(body)}`;
      }
      setState("done");
      setF(EMPTY);
    } catch (err) {
      setErrMsg(err instanceof Error ? err.message : "");
      setState("error");
    }
  };

  if (state === "done") {
    return (
      <div className={"flex min-h-[420px] flex-col items-center justify-center rounded-[26px] p-10 text-center " + (dark ? "glass" : "card")}>
        <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 300, damping: 16 }} className="grid h-16 w-16 place-items-center rounded-full bg-violet text-white">
          <Check size={30} />
        </motion.span>
        <p className="font-h mt-6 text-[26px] font-bold tracking-[-0.03em]">Thanks — we got your message!</p>
        <p className={"mt-2 max-w-sm text-[15px] " + (dark ? "text-mutd" : "text-mut")}>We'll get back to you within one working day.</p>
      </div>
    );
  }

  const E = ({ k }: { k: keyof typeof errs }) => (errs[k] ? <p className="err">{errs[k]}</p> : null);

  return (
    <form onSubmit={submit} noValidate className={"rounded-[26px] p-6 md:p-9 " + (dark ? "bg-white text-ink shadow-[0_40px_90px_-40px_rgba(0,0,0,.7)]" : "card !transform-none")}>
      <div className="grid gap-5 md:grid-cols-2">
        <div className="field"><label htmlFor="f-name">Full Name *</label><input id="f-name" autoComplete="name" value={f.name} onChange={set("name")} /><E k="name" /></div>
        <div className="field"><label htmlFor="f-company">Company Name *</label><input id="f-company" autoComplete="organization" value={f.company} onChange={set("company")} /><E k="company" /></div>
        <div className="field"><label htmlFor="f-email">Email *</label><input id="f-email" type="email" autoComplete="email" value={f.email} onChange={set("email")} /><E k="email" /></div>
        <div className="field"><label htmlFor="f-web">Website URL</label><input id="f-web" type="url" placeholder="https://" value={f.website} onChange={set("website")} /><E k="website" /></div>
        <div className="field">
          <label htmlFor="f-svc">What do you need? *</label>
          <select id="f-svc" value={f.service} onChange={set("service")}>
            <option value="">Select a service</option>
            {SERVICES.map((s) => <option key={s.slug}>{s.name}</option>)}
            <option>Not sure yet — help me choose</option>
          </select>
          <E k="service" />
        </div>
        <div className="field">
          <label htmlFor="f-mkt">Which country are your customers in?</label>
          <input id="f-mkt" list="mkts" placeholder="e.g. Germany, UK, UAE" value={f.market} onChange={set("market")} />
          <datalist id="mkts">{[...BRAND.markets, "Germany", "France", "Nordics", "DACH", "Global"].map((m) => <option key={m} value={m} />)}</datalist>
        </div>
        <div className="field md:col-span-2">
          <label htmlFor="f-msg">Tell us about your project *</label>
          <textarea id="f-msg" placeholder="What do you want to achieve? Any deadlines? Anything else we should know?" value={f.message} onChange={set("message")} />
          <E k="message" />
        </div>
      </div>
      {/* honeypot: hidden from people, filled by bots */}
      <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>Leave this field empty<input tabIndex={-1} autoComplete="off" value={hp} onChange={(e) => setHp(e.target.value)} /></label>
      </div>
      <label className="mt-6 flex cursor-pointer items-start gap-3 text-[13.5px] leading-relaxed text-mut">
        <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} className="mt-1 h-4 w-4 shrink-0 accent-[#7958f5]" />
        <span>
          I agree that TREE PULP &amp; CO can use these details to reply to me, as explained in the{" "}
          <Link to="/privacy-policy" className="font-semibold text-violet underline underline-offset-2">Privacy Policy</Link>. We never share your details or send you spam.
        </span>
      </label>
      <E k="consent" />
      <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
        <button type="submit" className="btn" disabled={state === "sending"}>
          {state === "sending" ? "Sending…" : "Send message"} <ArrowRight size={18} className="arr" />
        </button>
        <p className="flex items-center gap-2 text-[13px] text-mut"><Lock size={14} /> Safe &amp; private</p>
      </div>
      {state === "error" && <p className="err mt-4">{errMsg || "Something went wrong."} You can also email us at {BRAND.email}.</p>}
    </form>
  );
}

/* ================================================================ CTA band */

export function CtaBand({ title = "Ready to grow your business?", text = "Tell us what you need. We'll reply with a plan and price made for you — no pressure, no obligation." }: { title?: string; text?: string }) {
  return (
    <section className="dark-deep relative overflow-hidden py-24 md:py-32" data-rail="Contact">
      <div className="gridlines pointer-events-none absolute inset-0" />
      <div className="pointer-events-none absolute top-1/2 left-1/2 h-[900px] w-[900px] -translate-x-1/2 -translate-y-1/2 rounded-full" style={{ background: "radial-gradient(circle, rgba(121,88,245,.38), transparent 60%)" }} />
      <div className="wrap relative text-center">
        <Reveal><span className="tag">Let's talk</span></Reveal>
        <h2 className="h-lg mx-auto mt-6 max-w-4xl"><SplitWords text={title} grad={["your", "business?"]} /></h2>
        <Reveal delay={0.2}><p className="lead mx-auto mt-6 max-w-xl text-mutd">{text}</p></Reveal>
        <Reveal delay={0.3}>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <BtnLink to="/contact">Get a free quote</BtnLink>
            <a href={`mailto:${BRAND.email}`} className="btn-ghost"><Mail size={17} /> {BRAND.email}</a>
            <a href={BRAND.phoneHref} className="btn-ghost"><Phone size={17} /> {BRAND.phone}</a>
          </div>
          <a href={BRAND.mapUrl} target="_blank" rel="noopener" className="mt-6 inline-flex items-center gap-2 text-[14px] text-mutd hover:text-white"><MapPin size={16} /> {BRAND.addressLine}</a>
        </Reveal>
      </div>
    </section>
  );
}

export const FLAGSHIP = CASES[0];
