import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";

/*
 * A "world tree", built in code.
 *
 *  - Silhouette mesh: a braided trunk of six twisting strands, recursive
 *    branches that sweep wide and up (3 levels), and big spreading roots.
 *    Every vertex carries:
 *      aCenter – the point on the branch's spine (used to "grow" the tree:
 *                vertices collapse onto the spine until the growth front passes)
 *      aGrow   – distance along the tree from the base, 0 (base) → 1 (twig tips);
 *                roots run 0 → ~0.45 outward. Light pulses travel along this too.
 *      aLevel  – 0 trunk · 1 main branch · 2 · 3 twigs · 4 roots
 *  - Leaf-lights: sparkle points clustered round the twig tips.
 *  - Mist: a few hundred big, faint sprites in the canopy for a volumetric glow.
 */

function seeded(seed: number) {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => (s = (s * 16807) % 2147483647) / 2147483647;
}

type Tube = { curve: THREE.Curve<THREE.Vector3>; r0: number; r1: number; g0: number; g1: number; level: number; segs: number; radial: number };

function buildTube({ curve, r0, r1, g0, g1, level, segs, radial }: Tube) {
  const frames = curve.computeFrenetFrames(segs, false);
  const pos: number[] = [], nor: number[] = [], cen: number[] = [], grow: number[] = [], lev: number[] = [];
  const idx: number[] = [];
  const P = new THREE.Vector3();
  const n = new THREE.Vector3();
  for (let i = 0; i <= segs; i++) {
    const t = i / segs;
    curve.getPointAt(t, P);
    const r = r0 + (r1 - r0) * Math.pow(t, 0.8);
    const N = frames.normals[i];
    const B = frames.binormals[i];
    for (let j = 0; j <= radial; j++) {
      const v = (j / radial) * Math.PI * 2;
      const c = -Math.cos(v), s = Math.sin(v);
      n.set(c * N.x + s * B.x, c * N.y + s * B.y, c * N.z + s * B.z).normalize();
      pos.push(P.x + r * n.x, P.y + r * n.y, P.z + r * n.z);
      nor.push(n.x, n.y, n.z);
      cen.push(P.x, P.y, P.z);
      grow.push(g0 + (g1 - g0) * t);
      lev.push(level);
    }
  }
  for (let i = 0; i < segs; i++)
    for (let j = 0; j < radial; j++) {
      const a = i * (radial + 1) + j, b = (i + 1) * (radial + 1) + j;
      idx.push(a, b, a + 1, b, b + 1, a + 1);
    }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute("normal", new THREE.Float32BufferAttribute(nor, 3));
  g.setAttribute("aCenter", new THREE.Float32BufferAttribute(cen, 3));
  g.setAttribute("aGrow", new THREE.Float32BufferAttribute(grow, 1));
  g.setAttribute("aLevel", new THREE.Float32BufferAttribute(lev, 1));
  g.setIndex(idx);
  return g;
}

export function buildWorldTree({ lite = false } = {}) {
  const rand = seeded(1182026);
  const jit = (k: number) => (rand() - 0.5) * k;
  const tubes: Tube[] = [];
  const q = lite ? 0.6 : 1; // segment quality

  const GROUND = -1.85;
  const TOP = 0.15; // trunk top
  const TRUNK_G = 0.36; // growth value at the trunk top

  /* ---------- braided trunk: six strands winding round each other ---------- */
  const STRANDS = 6;
  for (let i = 0; i < STRANDS; i++) {
    const a0 = (i / STRANDS) * Math.PI * 2;
    const pts: THREE.Vector3[] = [];
    const K = 10;
    for (let k = 0; k <= K; k++) {
      const f = k / K;
      const y = GROUND + 0.1 + f * (TOP - GROUND - 0.1);
      // wide flared base, slim waist, opening again at the top
      const rr = 0.2 + 0.32 * Math.pow(1 - f, 3) + 0.12 * Math.pow(f, 4);
      const a = a0 + f * Math.PI * 1.35;
      pts.push(new THREE.Vector3(Math.cos(a) * rr, y, Math.sin(a) * rr));
    }
    tubes.push({ curve: new THREE.CatmullRomCurve3(pts), r0: 0.16, r1: 0.09, g0: 0, g1: TRUNK_G, level: 0, segs: Math.round(90 * q), radial: lite ? 7 : 10 });
  }

  /* ---------- branches: recursive, sweeping wide and up ---------- */
  const tips: THREE.Vector3[] = [];
  const grow = (o: THREE.Vector3, dir: THREE.Vector3, len: number, r0: number, level: number, g0: number) => {
    const side = new THREE.Vector3().crossVectors(dir, new THREE.Vector3(0, 1, 0)).normalize();
    if (side.lengthSq() < 1e-4) side.set(1, 0, 0);
    const bend = level === 1 ? 0.22 : level === 2 ? 0.05 : -0.08; // mains curl up, twigs droop
    const pts = [o.clone()];
    const d = dir.clone();
    const p = o.clone();
    const K = 4;
    for (let k = 1; k <= K; k++) {
      d.y += bend;
      d.addScaledVector(side, jit(0.35));
      d.normalize();
      p.addScaledVector(d, len / K);
      pts.push(p.clone());
    }
    const curve = new THREE.CatmullRomCurve3(pts);
    const g1 = g0 + (1 - TRUNK_G) / 3;
    const r1 = r0 * 0.42;
    tubes.push({ curve, r0, r1, g0, g1, level, segs: Math.round((level === 1 ? 46 : level === 2 ? 26 : 14) * q), radial: level === 1 ? 8 : level === 2 ? 6 : 4 });
    if (level === 3) {
      tips.push(curve.getPointAt(1));
      tips.push(curve.getPointAt(0.6));
      return;
    }
    const kids = level === 1 ? 3 : 3;
    for (let c = 0; c < kids; c++) {
      const t = 0.45 + (c / kids) * 0.5 + jit(0.08);
      const co = curve.getPointAt(t);
      const tan = curve.getTangentAt(t);
      const spin = (c % 2 ? 1 : -1) * (0.5 + rand() * 0.5);
      const nd = tan.clone().applyAxisAngle(new THREE.Vector3(0, 1, 0), spin);
      nd.y = Math.max(nd.y, level === 1 ? 0.15 : -0.1);
      nd.normalize();
      grow(co, nd, len * (0.55 + rand() * 0.15), r0 * 0.45 * (1 - t * 0.3), level + 1, g0 + (g1 - g0) * t);
    }
  };
  const MAIN = 7;
  for (let i = 0; i < MAIN; i++) {
    const a = (i / MAIN) * Math.PI * 2 + jit(0.4);
    const o = new THREE.Vector3(Math.cos(a) * 0.18, TOP - 0.08 + jit(0.2), Math.sin(a) * 0.18);
    const elev = 0.45 + rand() * 0.45;
    const dir = new THREE.Vector3(Math.cos(a), elev, Math.sin(a)).normalize();
    grow(o, dir, 1.75 + rand() * 0.55, 0.11, 1, TRUNK_G - 0.02);
  }

  /* ---------- roots: big, spreading, gripping the ground ---------- */
  const ROOTS = 9;
  for (let i = 0; i < ROOTS; i++) {
    const a = (i / ROOTS) * Math.PI * 2 + jit(0.4);
    const d = new THREE.Vector3(Math.cos(a), 0, Math.sin(a));
    const L = 1.6 + rand() * 1.2;
    const o = new THREE.Vector3(d.x * 0.35, GROUND + 0.35, d.z * 0.35);
    const pts = [
      o,
      o.clone().addScaledVector(d, L * 0.25).add(new THREE.Vector3(0, -0.2, 0)),
      o.clone().addScaledVector(d, L * 0.55).add(new THREE.Vector3(jit(0.3), -0.33, jit(0.3))),
      o.clone().addScaledVector(d, L * 0.8).add(new THREE.Vector3(jit(0.4), -0.38, jit(0.4))),
      o.clone().addScaledVector(d, L).add(new THREE.Vector3(jit(0.5), -0.45 - rand() * 0.1, jit(0.5))),
    ];
    const c = new THREE.CatmullRomCurve3(pts);
    tubes.push({ curve: c, r0: 0.13, r1: 0.015, g0: 0.02, g1: 0.42, level: 4, segs: Math.round(40 * q), radial: 7 });
    for (let k = 0; k < 3; k++) {
      const t = 0.25 + k * 0.22 + jit(0.06);
      const so = c.getPointAt(t);
      const sa = a + (k % 2 ? 0.8 : -0.8) + jit(0.4);
      const sd = new THREE.Vector3(Math.cos(sa), 0, Math.sin(sa));
      const sl = 0.5 + rand() * 0.5;
      const sc = new THREE.CatmullRomCurve3([
        so,
        so.clone().addScaledVector(sd, sl * 0.5).add(new THREE.Vector3(0, -0.08, 0)),
        so.clone().addScaledVector(sd, sl).add(new THREE.Vector3(jit(0.2), -0.14, jit(0.2))),
      ]);
      tubes.push({ curve: sc, r0: 0.04, r1: 0.006, g0: 0.02 + 0.4 * t, g1: 0.02 + 0.4 * t + 0.12, level: 4, segs: Math.round(16 * q), radial: 5 });
    }
  }

  const parts = tubes.map(buildTube);
  const wood = mergeGeometries(parts, false)!;
  parts.forEach((g) => g.dispose());

  /* ---------- particles: glowing bark over every strand + a full canopy ---------- */
  // desktop 140k particles; phones a light 50k
  const nBark = lite ? 20000 : 55000;
  const nCanopy = lite ? 30000 : 85000;
  const total = nBark + nCanopy;
  const lp = new Float32Array(total * 3);
  const lc = new Float32Array(total * 3);
  const lr = new Float32Array(total);
  const lg = new Float32Array(total);
  const lt = new Float32Array(total);
  const v = new THREE.Vector3();
  const P = new THREE.Vector3();
  const col = new THREE.Color();

  // bark: spread over all tubes, weighted by how much surface each has
  const weights = tubes.map((tb) => tb.curve.getLength() * (tb.r0 + tb.r1));
  const wSum = weights.reduce((a, b) => a + b, 0);
  const cum: number[] = [];
  weights.reduce((acc, w, i) => (cum[i] = acc + w / wSum), 0);
  const pickTube = () => {
    const x = rand();
    let lo = 0;
    let hi = cum.length - 1;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (cum[mid] < x) lo = mid + 1;
      else hi = mid;
    }
    return tubes[lo];
  };
  // pre-sample every tube once (point + radius), so a million bark particles are cheap to place
  const S = 48;
  const samples = new Map<Tube, Float32Array>();
  for (const tb of tubes) {
    const arr = new Float32Array(S * 4);
    for (let k = 0; k < S; k++) {
      const t = k / (S - 1);
      tb.curve.getPointAt(t, P);
      arr[k * 4] = P.x;
      arr[k * 4 + 1] = P.y;
      arr[k * 4 + 2] = P.z;
      arr[k * 4 + 3] = tb.r0 + (tb.r1 - tb.r0) * Math.pow(t, 0.8);
    }
    samples.set(tb, arr);
  }
  const barkLo = new THREE.Color("#5b3be8");
  const barkHi = new THREE.Color("#c9b8ff");
  // canopy: dense, full crown — clusters round every twig plus a filled dome
  const palette = [
    new THREE.Color("#a99bff"), new THREE.Color("#a99bff"), new THREE.Color("#c9b8ff"),
    new THREE.Color("#7958f5"), new THREE.Color("#f6f8fc"), new THREE.Color("#e3c6ff"), new THREE.Color("#d9b8ff"),
  ];
  let crownTop = -Infinity;
  for (const tp of tips) crownTop = Math.max(crownTop, tp.y);
  const domeY = crownTop - 1.05;
  const barkShare = nBark / total;

  // bark and canopy are mixed in random order, so drawing only the first N keeps the same look
  for (let i = 0; i < total; i++) {
    if (rand() < barkShare) {
      const tb = pickTube();
      const t = rand();
      const arr = samples.get(tb)!;
      const fk = t * (S - 1);
      const k0 = Math.min(S - 2, Math.floor(fk));
      const u = fk - k0;
      const a0 = k0 * 4, a1 = a0 + 4;
      P.set(arr[a0] + (arr[a1] - arr[a0]) * u, arr[a0 + 1] + (arr[a1 + 1] - arr[a0 + 1]) * u, arr[a0 + 2] + (arr[a1 + 2] - arr[a0 + 2]) * u);
      const r = (arr[a0 + 3] + (arr[a1 + 3] - arr[a0 + 3]) * u) * (1.02 + rand() * 0.25);
      v.set(jit(2), jit(2), jit(2)).normalize();
      lp[i * 3] = P.x + v.x * r;
      lp[i * 3 + 1] = P.y + v.y * r;
      lp[i * 3 + 2] = P.z + v.z * r;
      col.copy(barkLo).lerp(barkHi, Math.min(1, rand() * 0.6 + (tb.level === 0 ? 0.35 : 0.1)));
      lg[i] = tb.g0 + (tb.g1 - tb.g0) * t;
      lt[i] = 0;
    } else {
      if (rand() < 0.68) {
        const tip = tips[Math.floor(rand() * tips.length)];
        v.set(jit(2), jit(2), jit(2));
        while (v.lengthSq() > 1) v.set(jit(2), jit(2), jit(2));
        v.multiplyScalar(0.55 + rand() * 0.45);
        P.copy(tip).add(v);
      } else {
        // a rounded dome filling the crown, soft (thinner) towards its edges and underside
        v.set(jit(2), jit(2), jit(2));
        while (v.lengthSq() > 1) v.set(jit(2), jit(2), jit(2));
        P.set(v.x * 3.0, domeY + v.y * 1.35, v.z * 3.0);
      }
      col.copy(palette[Math.floor(rand() * palette.length)]);
      lg[i] = 0.82 + rand() * 0.18;
      lt[i] = 1;
      lp[i * 3] = P.x;
      lp[i * 3 + 1] = P.y;
      lp[i * 3 + 2] = P.z;
    }
    lc[i * 3] = col.r;
    lc[i * 3 + 1] = col.g;
    lc[i * 3 + 2] = col.b;
    lr[i] = rand();
  }
  const leaves = new THREE.BufferGeometry();
  leaves.setAttribute("position", new THREE.BufferAttribute(lp, 3));
  leaves.setAttribute("aColor", new THREE.BufferAttribute(lc, 3));
  leaves.setAttribute("aRand", new THREE.BufferAttribute(lr, 1));
  leaves.setAttribute("aGrow", new THREE.BufferAttribute(lg, 1));
  leaves.setAttribute("aType", new THREE.BufferAttribute(lt, 1));

  /* ---------- canopy mist: big faint sprites ---------- */
  const nMist = lite ? 160 : 320;
  const mp = new Float32Array(nMist * 3);
  const mr = new Float32Array(nMist);
  for (let i = 0; i < nMist; i++) {
    const tip = tips[Math.floor(rand() * tips.length)];
    mp[i * 3] = tip.x * 0.85 + jit(0.8);
    mp[i * 3 + 1] = tip.y * 0.9 + jit(0.6);
    mp[i * 3 + 2] = tip.z * 0.85 + jit(0.8);
    mr[i] = rand();
  }
  const mist = new THREE.BufferGeometry();
  mist.setAttribute("position", new THREE.BufferAttribute(mp, 3));
  mist.setAttribute("aRand", new THREE.BufferAttribute(mr, 1));

  return { wood, leaves, mist, coreY: GROUND + 0.9, count: total };
}
