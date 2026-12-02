import { useRef, type CSSProperties, type PointerEvent } from "react";
import { Link } from "react-router";
import { SERVICES } from "@/data/site";

/*
 * Photo tiles for the seven services (home "What we do" + the Services page).
 * Bento layout: the core service is a large tile, then four squares and two
 * wide tiles. Each tile shows its stock photo dimmed in mono; on hover the
 * tile tilts towards the cursor and a spotlight circle follows it, revealing
 * the photo in full colour underneath.
 */

const base = import.meta.env.BASE_URL;
export const servicePhoto = (slug: string) => `${base}services/${slug}.webp`;

function Tile({ s, i }: { s: (typeof SERVICES)[number]; i: number }) {
  const ref = useRef<HTMLAnchorElement>(null);
  const move = (e: PointerEvent<HTMLAnchorElement>) => {
    if (e.pointerType !== "mouse") return;
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    el.style.setProperty("--mx", `${x * 100}%`);
    el.style.setProperty("--my", `${y * 100}%`);
    el.style.setProperty("--rx", `${(0.5 - y) * 7}deg`);
    el.style.setProperty("--ry", `${(x - 0.5) * 9}deg`);
  };
  const leave = () => {
    ref.current?.style.setProperty("--rx", "0deg");
    ref.current?.style.setProperty("--ry", "0deg");
  };
  return (
    <Link
      ref={ref}
      to={`/services/${s.slug}`}
      className={`tile tile--${i} sx-item`}
      style={{ "--i": i } as CSSProperties}
      onPointerMove={move}
      onPointerLeave={leave}
    >
      <img className="tile-img tile-img--mono" src={servicePhoto(s.slug)} alt="" loading="lazy" decoding="async" />
      <img className="tile-img tile-img--color" src={servicePhoto(s.slug)} alt="" loading="lazy" decoding="async" />
      <span className="tile-shade" aria-hidden />
      <span className="tile-top">
        <span className="tile-n">{String(i + 1).padStart(2, "0")}</span>
        {i === 0 && <span className="tile-badge">Core service</span>}
      </span>
      <span className="tile-body">
        <span className="tile-name">{s.name}</span>
        <span className="tile-text">{s.short}</span>
        {i === 0 && (
          <span className="tile-chips">
            {s.includes.slice(0, 5).map((x) => (
              <span key={x.title}>{x.title}</span>
            ))}
          </span>
        )}
      </span>
      <span className="tile-go" aria-hidden>
        →
      </span>
    </Link>
  );
}

export function ServiceTiles() {
  return (
    <div className="tiles sx">
      {SERVICES.map((s, i) => (
        <Tile key={s.slug} s={s} i={i} />
      ))}
    </div>
  );
}
