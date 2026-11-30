import { motion } from "motion/react";

/**
 * Placeholder brand mark until the client supplies a logo:
 * a tree drawn as a link graph — one root, a trunk, branches ending in nodes
 * (authority that grows from earned connections).
 */
export function Mark({ size = 34, animate = false, mono }: { size?: number; animate?: boolean; mono?: boolean }) {
  const stroke = mono ? "currentColor" : "url(#tpg)";
  const draw = animate
    ? { initial: { pathLength: 0 }, animate: { pathLength: 1 }, transition: { duration: 0.9, ease: [0.6, 0, 0.2, 1] as const } }
    : {};
  const pop = (d: number) =>
    animate ? { initial: { scale: 0 }, animate: { scale: 1 }, transition: { delay: 0.5 + d, type: "spring" as const, stiffness: 400, damping: 18 } } : {};
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" fill="none" aria-hidden>
      <defs>
        <linearGradient id="tpg" x1="6" y1="36" x2="34" y2="4" gradientUnits="userSpaceOnUse">
          <stop stopColor="#7958F5" />
          <stop offset="1" stopColor="#C9C0FF" />
        </linearGradient>
      </defs>
      <motion.path d="M20 35V17M20 23 10.5 13.5M20 20l9.5-9.5M20 17V6.5" stroke={stroke} strokeWidth="3.2" strokeLinecap="round" {...draw} />
      <motion.circle cx="20" cy="6" r="3.6" fill={mono ? "currentColor" : "#C9C0FF"} style={{ transformOrigin: "20px 6px" }} {...pop(0)} />
      <motion.circle cx="10" cy="13" r="3.6" fill={mono ? "currentColor" : "#A99BFF"} style={{ transformOrigin: "10px 13px" }} {...pop(0.08)} />
      <motion.circle cx="30" cy="10" r="3.6" fill={mono ? "currentColor" : "#A99BFF"} style={{ transformOrigin: "30px 10px" }} {...pop(0.16)} />
      <motion.circle cx="20" cy="35" r="2.4" fill={mono ? "currentColor" : "#7958F5"} style={{ transformOrigin: "20px 35px" }} {...pop(0.24)} />
    </svg>
  );
}

export function Logo({ dark = true, size = 32 }: { dark?: boolean; size?: number }) {
  return (
    <span className="inline-flex items-center gap-2.5">
      <Mark size={size} />
      <span
        className="font-h text-[17px] leading-none font-extrabold tracking-[-0.02em]"
        style={{ color: dark ? "#fff" : "var(--ink)" }}
      >
        TREE PULP <span className="text-lilac" style={{ color: dark ? undefined : "var(--violet)" }}>&amp; CO</span>
      </span>
    </span>
  );
}
