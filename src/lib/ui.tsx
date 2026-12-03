import { Fragment, useEffect, useRef, type ReactNode, type CSSProperties } from "react";
import { Link } from "react-router";
import { motion, useInView } from "motion/react";
import {
  Link2, PenLine, Globe, Megaphone, Users, FileText, ScanSearch, Search, ShieldCheck, ChartColumn, Layers,
  CircleCheck, Crosshair, MessagesSquare, Compass, Radar, Anchor, Eye, Languages, Newspaper, ArrowRight,
  type LucideIcon,
} from "lucide-react";
import type { IconKey } from "@/data/site";
import { PAGES, SITE_URL } from "@/data/seo";

declare global {
  interface Window {
    __lenis?: import("lenis").default;
  }
}

export const ICONS: Record<IconKey, LucideIcon> = {
  link: Link2, pen: PenLine, globe: Globe, mega: Megaphone, users: Users, doc: FileText, audit: ScanSearch,
  search: Search, shield: ShieldCheck, chart: ChartColumn, layers: Layers, check: CircleCheck, target: Crosshair,
  msg: MessagesSquare, compass: Compass, radar: Radar, anchor: Anchor, eye: Eye, lang: Languages, file: Newspaper,
};

export function Icon({ k, size = 22, className }: { k: IconKey; size?: number; className?: string }) {
  const C = ICONS[k];
  return <C size={size} strokeWidth={1.7} className={className} />;
}

/** Icon in a soft gradient tile. */
export function IconTile({ k, dark, size = 48 }: { k: IconKey; dark?: boolean; size?: number }) {
  return (
    <span
      className="relative grid shrink-0 place-items-center rounded-2xl"
      style={{
        width: size,
        height: size,
        background: dark
          ? "linear-gradient(145deg, rgba(169,155,255,.22), rgba(121,88,245,.06))"
          : "linear-gradient(145deg, #efebff, #f8f7ff)",
        boxShadow: dark ? "inset 0 0 0 1px rgba(169,155,255,.25)" : "inset 0 0 0 1px rgba(121,88,245,.16)",
        color: dark ? "#c8bfff" : "var(--violet)",
      }}
    >
      <Icon k={k} size={Math.round(size * 0.46)} />
    </span>
  );
}

/* --------------------------------------------------------------- SEO head */

/** Per-page title, description, canonical and optional JSON-LD (a CMS would own these). */
export function Seo({ title: t0, description: d0, path, jsonLd }: { title: string; description: string; path: string; jsonLd?: object }) {
  // keyword-mapped titles/descriptions in src/data/seo.ts win over the page's own
  const title = PAGES[path]?.title ?? t0;
  const description = PAGES[path]?.description ?? d0;
  useEffect(() => {
    document.title = title;
    const set = (sel: string, attr: string, val: string, make: () => HTMLElement) => {
      let el = document.head.querySelector(sel) as HTMLElement | null;
      if (!el) {
        el = make();
        document.head.appendChild(el);
      }
      el.setAttribute(attr, val);
    };
    const meta = (name: string, prop = false) => () => {
      const m = document.createElement("meta");
      m.setAttribute(prop ? "property" : "name", name);
      return m;
    };
    const url = SITE_URL + (path === "/" ? "/" : path);
    set('meta[name="description"]', "content", description, meta("description"));
    set('meta[property="og:title"]', "content", title, meta("og:title", true));
    set('meta[property="og:description"]', "content", description, meta("og:description", true));
    set('meta[property="og:url"]', "content", url, meta("og:url", true));
    set('link[rel="canonical"]', "href", url, () => {
      const l = document.createElement("link");
      l.rel = "canonical";
      return l;
    });
    let s: HTMLScriptElement | null = null;
    if (jsonLd) {
      s = document.createElement("script");
      s.type = "application/ld+json";
      s.dataset.page = "1";
      s.text = JSON.stringify(jsonLd);
      document.head.appendChild(s);
    }
    return () => s?.remove();
  }, [title, description, path, jsonLd]);
  return null;
}

/* --------------------------------------------------------------- motion */

const EASE = [0.2, 0.8, 0.2, 1] as const;

export function Reveal({ children, delay = 0, y = 26, className, as = "div" }: { children: ReactNode; delay?: number; y?: number; className?: string; as?: "div" | "li" | "section" }) {
  const C = motion[as];
  return (
    <C
      className={className}
      initial={{ opacity: 0, y: y + 8, scale: 0.97, filter: "blur(12px)" }}
      whileInView={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
      transition={{ duration: 1.5, delay: delay * 1.4, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </C>
  );
}

/** Headline whose words rise out of a mask, one after another. */
export function SplitWords({ text, className, delay = 0, stagger = 0.06, grad = [] as string[] }: { text: string; className?: string; delay?: number; stagger?: number; grad?: string[] }) {
  const words = text.split(" ");
  // watch the whole line: each word starts clipped out of its mask, so the words themselves never "enter" the view
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -8% 0px" });
  return (
    <span ref={ref} className={className}>
      {words.map((w, i) => (
        <Fragment key={i}>
        <span className="inline-block overflow-hidden pb-[0.22em] -mb-[0.22em] align-top">
          <motion.span
            className="inline-block origin-bottom"
            initial={{ y: "105%", rotateX: -75, opacity: 0 }}
            animate={inView ? { y: "0%", rotateX: 0, opacity: 1 } : undefined}
            transition={{ duration: 1.5, delay: delay + i * stagger * 1.5, ease: [0.16, 1, 0.3, 1] }}
            style={{ transformPerspective: 600 }}
          >
            {/* gradient on an inline child: its paint box covers descenders (an inline-block's box doesn't) */}
            {grad.includes(w) ? <span className="grad-text">{w}</span> : w}
          </motion.span>
        </span>
        {/* the space sits outside the inline-block, where it can't collapse */}
        {i < words.length - 1 && " "}
        </Fragment>
      ))}
    </span>
  );
}

/** Sets --sx/--sy on the element for the cursor-spotlight border (.spot / .spot-fill). */
export function useSpotlight<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      el.style.setProperty("--sx", e.clientX - r.left + "px");
      el.style.setProperty("--sy", e.clientY - r.top + "px");
    };
    el.addEventListener("pointermove", move);
    return () => el.removeEventListener("pointermove", move);
  }, []);
  return ref;
}

/** Applies the spotlight to every child with [data-spot] inside a container (one listener). */
export function SpotGroup({ children, className, style }: { children: ReactNode; className?: string; style?: CSSProperties }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const move = (e: PointerEvent) => {
      el.querySelectorAll<HTMLElement>("[data-spot]").forEach((c) => {
        const r = c.getBoundingClientRect();
        c.style.setProperty("--sx", e.clientX - r.left + "px");
        c.style.setProperty("--sy", e.clientY - r.top + "px");
      });
    };
    el.addEventListener("pointermove", move);
    return () => el.removeEventListener("pointermove", move);
  }, []);
  return (
    <div ref={ref} className={className} style={style}>
      {children}
    </div>
  );
}

/* --------------------------------------------------------------- shared bits */

export function SectionHead({ tag, title, text, center, dark, grad, action }: { tag: string; title: string; text?: string; center?: boolean; dark?: boolean; grad?: string[]; action?: ReactNode }) {
  return (
    <div className={"mb-12 md:mb-16 flex flex-col gap-6 " + (center ? "items-center text-center" : "md:flex-row md:items-end md:justify-between")}>
      <div className={center ? "max-w-3xl" : "max-w-3xl"}>
        <Reveal>
          <span className="tag">{tag}</span>
        </Reveal>
        <h2 className="h-lg mt-5">
          <SplitWords text={title} grad={grad} />
        </h2>
        {text && (
          <Reveal delay={0.15}>
            <p className={"lead mt-5 max-w-2xl " + (dark ? "text-mutd" : "text-mut") + (center ? " mx-auto" : "")}>{text}</p>
          </Reveal>
        )}
      </div>
      {action && <Reveal delay={0.2}>{action}</Reveal>}
    </div>
  );
}

export function BtnLink({ to, children, ghost }: { to: string; children: ReactNode; ghost?: boolean }) {
  const onMove = (e: React.PointerEvent<HTMLAnchorElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", e.clientX - r.left + "px");
    e.currentTarget.style.setProperty("--my", e.clientY - r.top + "px");
  };
  return (
    <Link to={to} className={ghost ? "btn-ghost" : "btn"} onPointerMove={ghost ? undefined : onMove}>
      {children}
      <ArrowRight size={18} className="arr" />
    </Link>
  );
}

export function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  if (window.__lenis) window.__lenis.scrollTo(el, { offset: -80, duration: 1.3 });
  else el.scrollIntoView({ behavior: "smooth" });
}
