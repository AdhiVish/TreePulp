import { useEffect, useRef } from "react";

/* Target-market cities (lat, lon). Hubs get a steady glow. */
const CITIES: { n: string; lat: number; lon: number; hub?: boolean }[] = [
  { n: "Zürich", lat: 47.37, lon: 8.54, hub: true },
  { n: "London", lat: 51.5, lon: -0.12, hub: true },
  { n: "New York", lat: 40.71, lon: -74.0, hub: true },
  { n: "Dubai", lat: 25.2, lon: 55.27, hub: true },
  { n: "Berlin", lat: 52.52, lon: 13.4 },
  { n: "Paris", lat: 48.85, lon: 2.35 },
  { n: "Amsterdam", lat: 52.37, lon: 4.9 },
  { n: "Stockholm", lat: 59.33, lon: 18.06 },
  { n: "Madrid", lat: 40.42, lon: -3.7 },
  { n: "Milan", lat: 45.46, lon: 9.19 },
  { n: "Geneva", lat: 46.2, lon: 6.14 },
  { n: "San Francisco", lat: 37.77, lon: -122.42 },
  { n: "Austin", lat: 30.27, lon: -97.74 },
  { n: "Toronto", lat: 43.65, lon: -79.38 },
  { n: "Riyadh", lat: 24.71, lon: 46.68 },
  { n: "Doha", lat: 25.29, lon: 51.53 },
  { n: "Tel Aviv", lat: 32.08, lon: 34.78 },
  { n: "Dublin", lat: 53.35, lon: -6.26 },
];

const KINDS = ["Editorial link", "Guest post", "Brand mention", "Publisher reply", "Placement verified"];

type V3 = [number, number, number];
const toV = (lat: number, lon: number): V3 => {
  const la = (lat * Math.PI) / 180, lo = (lon * Math.PI) / 180;
  return [Math.cos(la) * Math.sin(lo), Math.sin(la), Math.cos(la) * Math.cos(lo)];
};

/* crude continents: a handful of lat/lon ellipses so the dot field reads as Earth */
const LAND: [number, number, number, number][] = [
  // lat, lon, latRadius, lonRadius
  [50, 15, 14, 24], [62, 25, 9, 22], [40, -4, 6, 9], [44, 30, 8, 18], // Europe
  [55, 80, 18, 50], [35, 100, 16, 30], [22, 78, 10, 10], [10, 105, 9, 12], // Asia
  [25, 45, 10, 14], [32, 52, 6, 10], // Middle East
  [10, 20, 18, 22], [-10, 25, 16, 14], [-25, 25, 9, 9], // Africa
  [48, -100, 14, 30], [60, -110, 10, 30], [35, -95, 10, 20], [20, -100, 7, 9], [65, -45, 8, 14], // N. America
  [-10, -58, 16, 14], [-32, -64, 12, 7], // S. America
  [-25, 134, 10, 16], // Australia
];
const isLand = (lat: number, lon: number) =>
  LAND.some(([a, b, ra, rb]) => {
    let d = lon - b;
    if (d > 180) d -= 360;
    if (d < -180) d += 360;
    return ((lat - a) / ra) ** 2 + (d / rb) ** 2 < 1;
  });

interface Arc { a: number; b: number; t0: number; dur: number; h: number; kind: string; landed?: boolean }
interface Ping { c: number; t0: number; kind: string }

export function Globe({ className }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const cv = ref.current!;
    const ctx = cv.getContext("2d")!;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const small = window.innerWidth < 768;

    // dot field: lat/lon grid with equal spacing on the surface
    const step = small ? 3 : 2.1;
    const dots: { v: V3; land: boolean }[] = [];
    for (let lat = -78; lat <= 80; lat += step) {
      const n = Math.max(6, Math.round((360 / step) * Math.cos((lat * Math.PI) / 180)));
      for (let i = 0; i < n; i++) {
        const lon = -180 + (i * 360) / n + (lat % 2) * 0.7;
        const land = isLand(lat, lon);
        if (!land && (i + Math.round(lat / step)) % 4 !== 0) continue; // sparser ocean
        dots.push({ v: toV(lat, lon), land });
      }
    }
    const cities = CITIES.map((c) => ({ ...c, v: toV(c.lat, c.lon) }));

    let W = 0, H = 0, R = 0, cx = 0, cy = 0, dpr = 1;
    const resize = () => {
      const r = cv.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = r.width; H = r.height;
      cv.width = W * dpr; cv.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      R = Math.min(W, H) * 0.42;
      cx = W / 2; cy = H / 2;
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(cv);

    // rotation: show Europe/Atlantic first
    let rotY = 0.15, tilt = 0.7, tiltT = 0.7, spin = 0.0011, spinT = 0.0011;
    const onMove = (e: PointerEvent) => {
      const r = cv.getBoundingClientRect();
      const nx = (e.clientX - r.left) / r.width - 0.5;
      const ny = (e.clientY - r.top) / r.height - 0.5;
      spinT = 0.0011 + nx * 0.006;
      tiltT = 0.7 + ny * 0.4;
    };
    const onLeave = () => { spinT = 0.0011; tiltT = 0.7; };
    window.addEventListener("pointermove", onMove, { passive: true });
    cv.addEventListener("pointerleave", onLeave);

    let cr = 0, sr = 0, ct = 0, st = 0;
    const proj = (v: V3, k = 1) => {
      const x = v[0] * cr + v[2] * sr;
      const z1 = -v[0] * sr + v[2] * cr;
      const y = v[1] * ct - z1 * st;
      const z = v[1] * st + z1 * ct;
      return { x: cx + x * R * k, y: cy - y * R * k, z };
    };

    const arcs: Arc[] = [];
    const pings: Ping[] = [];
    let lastSpawn = 0;
    const hubs = cities.map((c, i) => (c.hub ? i : -1)).filter((i) => i >= 0);
    const spawn = (now: number) => {
      const a = Math.random() < 0.7 ? hubs[(Math.random() * hubs.length) | 0] : (Math.random() * cities.length) | 0;
      let b = (Math.random() * cities.length) | 0;
      if (b === a) b = (b + 3) % cities.length;
      const va = cities[a].v, vb = cities[b].v;
      const ang = Math.acos(Math.max(-1, Math.min(1, va[0] * vb[0] + va[1] * vb[1] + va[2] * vb[2])));
      arcs.push({ a, b, t0: now, dur: 1400 + ang * 900, h: 0.06 + ang * 0.22, kind: KINDS[(Math.random() * KINDS.length) | 0] });
    };
    const slerp = (a: V3, b: V3, t: number): V3 => {
      const d = Math.max(-1, Math.min(1, a[0] * b[0] + a[1] * b[1] + a[2] * b[2]));
      const om = Math.acos(d);
      if (om < 1e-4) return a;
      const s = Math.sin(om), p = Math.sin((1 - t) * om) / s, q = Math.sin(t * om) / s;
      return [a[0] * p + b[0] * q, a[1] * p + b[1] * q, a[2] * p + b[2] * q];
    };
    const hidden = (p: { x: number; y: number; z: number }) => p.z < 0 && Math.hypot(p.x - cx, p.y - cy) < R;

    let raf = 0, visible = true, last = performance.now();
    const frame = (now: number) => {
      const dt = Math.min(50, now - last);
      last = now;
      spin += (spinT - spin) * 0.04;
      tilt += (tiltT - tilt) * 0.04;
      rotY += spin * (dt / 16.7);
      cr = Math.cos(rotY); sr = Math.sin(rotY); ct = Math.cos(tilt * 0.5); st = Math.sin(tilt * 0.5); // north tipped towards the viewer

      ctx.clearRect(0, 0, W, H);

      // sphere body + rim light
      const g = ctx.createRadialGradient(cx - R * 0.35, cy - R * 0.45, R * 0.1, cx, cy, R * 1.02);
      g.addColorStop(0, "rgba(121,88,245,0.20)");
      g.addColorStop(0.65, "rgba(24,33,57,0.55)");
      g.addColorStop(1, "rgba(11,16,32,0.0)");
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = "rgba(169,155,255,0.22)";
      ctx.lineWidth = 1;
      ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2); ctx.stroke();

      // dots
      for (let i = 0; i < dots.length; i++) {
        const d = dots[i];
        const p = proj(d.v);
        if (p.z < -0.05) continue;
        const a = d.land ? 0.3 + p.z * 0.7 : 0.05 + p.z * 0.13;
        ctx.fillStyle = d.land ? `rgba(201,192,255,${a})` : `rgba(169,155,255,${a})`;
        const s = d.land ? 1.3 + p.z * 1.1 : 1;
        ctx.fillRect(p.x - s / 2, p.y - s / 2, s, s);
      }

      // spawn + draw arcs
      if (!reduce && now - lastSpawn > (small ? 1100 : 650) && arcs.length < 9) { spawn(now); lastSpawn = now; }
      for (let i = arcs.length - 1; i >= 0; i--) {
        const A = arcs[i];
        const t = (now - A.t0) / A.dur;
        if (t > 1.7) { arcs.splice(i, 1); continue; }
        const head = Math.min(1, t), tail = Math.max(0, Math.min(1, (t - 0.55) / 1.1));
        const va = cities[A.a].v, vb = cities[A.b].v;
        const N = 40;
        let prev: ReturnType<typeof proj> | null = null;
        for (let s = 0; s <= N; s++) {
          const u = tail + (head - tail) * (s / N);
          const k = 1 + A.h * Math.sin(Math.PI * u);
          const p = proj(slerp(va, vb, u), k);
          if (prev && !hidden(p) && !hidden(prev)) {
            const f = s / N;
            ctx.strokeStyle = `rgba(169,155,255,${0.15 + f * 0.75})`;
            ctx.lineWidth = 0.8 + f * 1.1;
            ctx.beginPath(); ctx.moveTo(prev.x, prev.y); ctx.lineTo(p.x, p.y); ctx.stroke();
          }
          prev = p;
        }
        // head spark
        if (t < 1 && prev && !hidden(prev)) {
          ctx.fillStyle = "#fff";
          ctx.shadowColor = "#a99bff"; ctx.shadowBlur = 12;
          ctx.beginPath(); ctx.arc(prev.x, prev.y, 2.2, 0, Math.PI * 2); ctx.fill();
          ctx.shadowBlur = 0;
        }
        if (t >= 1 && !A.landed) { A.landed = true; pings.push({ c: A.b, t0: now, kind: A.kind }); }
      }

      // cities
      for (let i = 0; i < cities.length; i++) {
        const c = cities[i];
        const p = proj(c.v);
        if (p.z < 0.02) continue;
        ctx.fillStyle = c.hub ? "#ffffff" : `rgba(201,192,255,${0.5 + p.z * 0.5})`;
        ctx.beginPath(); ctx.arc(p.x, p.y, c.hub ? 2.8 : 1.9, 0, Math.PI * 2); ctx.fill();
        if (c.hub) {
          ctx.strokeStyle = `rgba(169,155,255,${0.35 * p.z})`;
          ctx.beginPath(); ctx.arc(p.x, p.y, 7, 0, Math.PI * 2); ctx.stroke();
        }
      }

      // landing ripples + labels
      ctx.font = `600 11px "JetBrains Mono", monospace`;
      for (let i = pings.length - 1; i >= 0; i--) {
        const P = pings[i];
        const t = (now - P.t0) / 2200;
        if (t > 1) { pings.splice(i, 1); continue; }
        const c = cities[P.c];
        const p = proj(c.v);
        if (p.z < 0.05) continue;
        ctx.strokeStyle = `rgba(94,230,184,${(1 - t) * 0.9})`;
        ctx.lineWidth = 1.4;
        ctx.beginPath(); ctx.arc(p.x, p.y, 4 + t * 26, 0, Math.PI * 2); ctx.stroke();
        if (!small) {
          const label = `${P.kind} · ${c.n}`;
          const a = t < 0.15 ? t / 0.15 : t > 0.75 ? (1 - t) / 0.25 : 1;
          const w = ctx.measureText(label).width + 26;
          const lx = p.x + 12, ly = p.y - 30 - t * 8;
          ctx.globalAlpha = a * Math.min(1, p.z * 2);
          ctx.fillStyle = "rgba(17,24,45,0.88)";
          ctx.strokeStyle = "rgba(169,155,255,0.35)";
          ctx.lineWidth = 1;
          ctx.beginPath(); ctx.roundRect(lx, ly, w, 24, 12); ctx.fill(); ctx.stroke();
          ctx.fillStyle = "#5ee6b8";
          ctx.beginPath(); ctx.arc(lx + 11, ly + 12, 3, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = "#e7e3ff";
          ctx.fillText(label, lx + 19, ly + 16);
          ctx.globalAlpha = 1;
        }
      }

      if (!reduce && visible) raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);

    const io = new IntersectionObserver(([e]) => {
      const was = visible;
      visible = e.isIntersecting;
      if (visible && !was && !reduce) { last = performance.now(); raf = requestAnimationFrame(frame); }
    });
    io.observe(cv);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener("pointermove", onMove);
      cv.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return <canvas ref={ref} className={className} aria-hidden />;
}
