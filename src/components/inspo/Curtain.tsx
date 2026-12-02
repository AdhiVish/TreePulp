import { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router";
import { Mark } from "./PillHeader";

/*
 * Page-change transition: a dark curtain rises from the bottom carrying the
 * name of the page you're going to, with a drift of glowing dots; it holds for
 * a beat, then lifts away upward to reveal the new page.
 */

const NAMES: [RegExp, string][] = [
  [/^\/$/, "Tree Pulp & Co"],
  [/^\/about/, "About us"],
  [/^\/services\/.+/, "Service"],
  [/^\/services/, "Services"],
  [/^\/insights\/.+/, "Article"],
  [/^\/insights/, "Insights"],
  [/^\/contact/, "Contact"],
  [/^\/privacy/, "Privacy"],
];
const nameFor = (p: string) => NAMES.find(([r]) => r.test(p))?.[1] ?? "Tree Pulp & Co";

// a fixed scatter of dots, so every curtain looks the same
const DOTS = Array.from({ length: 46 }, (_, i) => {
  const r = (n: number) => ((Math.sin(i * 12.9898 + n * 78.233) * 43758.5453) % 1 + 1) % 1;
  return { x: r(1) * 100, y: r(2) * 100, s: 2 + r(3) * 4, d: r(4) * 0.6 };
});

export function Curtain() {
  const { pathname } = useLocation();
  const first = useRef(true);
  const reduced = typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  // first visit: the curtain doubles as the loader, showing the brand
  const [phase, setPhase] = useState<"idle" | "in" | "out">(reduced ? "idle" : "in");
  const [label, setLabel] = useState("Tree Pulp & Co");

  useEffect(() => {
    if (first.current) {
      first.current = false;
      if (reduced) return;
      const t1 = window.setTimeout(() => setPhase("out"), 1300);
      const t2 = window.setTimeout(() => setPhase("idle"), 2400);
      return () => {
        clearTimeout(t1);
        clearTimeout(t2);
      };
    }
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setLabel(nameFor(pathname));
    setPhase("in");
    const t1 = window.setTimeout(() => setPhase("out"), 700);
    const t2 = window.setTimeout(() => setPhase("idle"), 1700);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [pathname]);

  return (
    <div className={`curtain curtain--${phase}`} aria-hidden>
      <div className="curtain-dots">
        {DOTS.map((d, i) => (
          <span key={i} style={{ left: `${d.x}%`, top: `${d.y}%`, width: d.s, height: d.s, animationDelay: `${d.d}s` }} />
        ))}
      </div>
      <div className="curtain-label">
        <Mark className="curtain-mark" />
        <span>{label}</span>
      </div>
    </div>
  );
}
