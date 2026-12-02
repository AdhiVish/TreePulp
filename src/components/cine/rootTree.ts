import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";

/*
 * A tree made entirely of roots, built in code (no model file).
 *
 * Sixteen root strands arch up out of the ground, braid together into a
 * twisted trunk, then fan out again into a crown of branches. Every strand
 * sprouts smaller roots near the ground and twigs near the top. All tubes are
 * tapered and merged into ONE geometry (one draw call), with a vertex colour
 * running from deep violet at the roots to pale lilac in the crown.
 */

/** Small seeded random, so the tree is identical on every visit. */
function seeded(seed: number) {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => (s = (s * 16807) % 2147483647) / 2147483647;
}

/** A tube along `curve` whose radius follows `radius(t)` (t = 0..1 along the curve). */
function taperedTube(curve: THREE.Curve<THREE.Vector3>, segments: number, radial: number, radius: (t: number) => number) {
  const frames = curve.computeFrenetFrames(segments, false);
  const pos: number[] = [];
  const nor: number[] = [];
  const idx: number[] = [];
  const p = new THREE.Vector3();
  const n = new THREE.Vector3();
  for (let i = 0; i <= segments; i++) {
    const t = i / segments;
    curve.getPointAt(t, p);
    const r = radius(t);
    const N = frames.normals[i];
    const B = frames.binormals[i];
    for (let j = 0; j <= radial; j++) {
      const v = (j / radial) * Math.PI * 2;
      const c = -Math.cos(v);
      const s = Math.sin(v);
      n.set(c * N.x + s * B.x, c * N.y + s * B.y, c * N.z + s * B.z).normalize();
      pos.push(p.x + r * n.x, p.y + r * n.y, p.z + r * n.z);
      nor.push(n.x, n.y, n.z);
    }
  }
  for (let i = 0; i < segments; i++) {
    for (let j = 0; j < radial; j++) {
      const a = i * (radial + 1) + j;
      const b = (i + 1) * (radial + 1) + j;
      idx.push(a, b, a + 1, b, b + 1, a + 1);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute("normal", new THREE.Float32BufferAttribute(nor, 3));
  g.setIndex(idx);
  return g;
}

const polar = (r: number, a: number, y: number) => new THREE.Vector3(r * Math.cos(a), y, r * Math.sin(a));

export function buildRootTree({ lite = false } = {}) {
  const rand = seeded(20261202);
  const jit = (k: number) => (rand() - 0.5) * k;
  const parts: THREE.BufferGeometry[] = [];
  const STRANDS = 16;
  const SEG = lite ? 110 : 170;
  const RAD = lite ? 6 : 8;

  for (let i = 0; i < STRANDS; i++) {
    const a = (i / STRANDS) * Math.PI * 2 + jit(0.25);
    const twist = Math.PI * (1.1 + jit(0.3)); // how far the strand winds round the trunk
    const lean = jit(0.5); // crown direction varies per strand
    const rootR = 1.35 + rand() * 0.75;
    const crownR = 1.1 + rand() * 0.6;
    const tr = 0.17 + rand() * 0.08; // trunk braid radius

    const pts = [
      polar(rootR, a, -1.95 + jit(0.08)), // root tip, on the ground
      polar(rootR * 0.78, a + 0.08, -1.72 + jit(0.1)),
      polar(rootR * 0.55, a + 0.16, -1.45 + jit(0.12)), // the arch: roots climb above the ground
      polar(0.42 + rand() * 0.1, a + 0.3, -1.22),
      polar(tr * 1.3, a + 0.55, -0.95),
    ];
    // braided trunk: wind round the centre while climbing
    const turns = 7;
    for (let k = 1; k <= turns; k++) {
      const f = k / turns;
      pts.push(polar(tr * (1 - 0.15 * Math.sin(f * Math.PI)), a + 0.55 + twist * f, -0.95 + f * 1.55));
    }
    const top = a + 0.55 + twist + lean;
    pts.push(
      polar(0.38 + rand() * 0.12, top + 0.1, 0.92 + jit(0.08)),
      polar(crownR * 0.6, top + 0.2, 1.3 + jit(0.15)),
      polar(crownR * 0.92, top + 0.3, 1.62 + jit(0.15)),
      polar(crownR * 1.15, top + 0.38, 1.66 + jit(0.2)), // tips droop a little
    );
    const curve = new THREE.CatmullRomCurve3(pts, false, "catmullrom", 0.5);
    const thick = 0.05 + rand() * 0.025;
    parts.push(taperedTube(curve, SEG, RAD, (t) => 0.006 + thick * Math.pow(Math.sin(Math.PI * Math.min(1, t * 1.08)), 0.55)));

    // offshoots: small roots near the ground, twigs in the crown
    const kids = [
      { t: 0.1 + rand() * 0.06, down: true },
      { t: 0.17 + rand() * 0.05, down: true },
      { t: 0.86 + rand() * 0.04, down: false },
      { t: 0.92 + rand() * 0.04, down: false },
      { t: 0.8 + rand() * 0.04, down: false },
    ];
    for (const kid of kids) {
      const o = curve.getPointAt(kid.t);
      const out = new THREE.Vector3(o.x, 0, o.z).normalize();
      const side = new THREE.Vector3(-out.z, 0, out.x).multiplyScalar(jit(1.2));
      const len = kid.down ? 0.5 + rand() * 0.45 : 0.45 + rand() * 0.4;
      const dir = out.clone().add(side).normalize();
      const p1 = o.clone().addScaledVector(dir, len * 0.4).add(new THREE.Vector3(0, kid.down ? -0.05 : 0.18, 0));
      const p2 = o.clone().addScaledVector(dir, len * 0.75).add(new THREE.Vector3(jit(0.1), kid.down ? -0.22 : 0.3 + jit(0.15), jit(0.1)));
      const p3 = o.clone().addScaledVector(dir, len).add(new THREE.Vector3(jit(0.15), kid.down ? -0.4 : 0.32 + jit(0.25), jit(0.15)));
      if (kid.down) p3.y = Math.max(p3.y, -1.98);
      const c = new THREE.CatmullRomCurve3([o, p1, p2, p3]);
      const r0 = kid.down ? 0.022 : 0.016;
      parts.push(taperedTube(c, lite ? 22 : 34, lite ? 5 : 6, (t) => 0.003 + r0 * (1 - t)));

      // a few hair roots / fine twigs off each offshoot
      if (!lite) {
        for (let h = 0; h < 2; h++) {
          const ht = 0.45 + rand() * 0.35;
          const ho = c.getPointAt(ht);
          const hd = dir.clone().add(new THREE.Vector3(jit(1.4), 0, jit(1.4))).normalize();
          const hy = kid.down ? -0.12 - rand() * 0.15 : 0.1 + rand() * 0.2;
          const h1 = ho.clone().addScaledVector(hd, 0.12).add(new THREE.Vector3(0, hy * 0.5, 0));
          const h2 = ho.clone().addScaledVector(hd, 0.26).add(new THREE.Vector3(jit(0.05), hy, jit(0.05)));
          parts.push(taperedTube(new THREE.CatmullRomCurve3([ho, h1, h2]), 14, 4, (t) => 0.002 + 0.006 * (1 - t)));
        }
      }
    }
  }

  const geo = mergeGeometries(parts, false)!;
  parts.forEach((g) => g.dispose());

  // colour by height: deep violet roots → brand violet trunk → pale lilac crown
  const lo = new THREE.Color("#3b2a9c");
  const mid = new THREE.Color("#7958f5");
  const hi = new THREE.Color("#d9d2ff");
  const posA = geo.getAttribute("position");
  const cols = new Float32Array(posA.count * 3);
  const c = new THREE.Color();
  for (let i = 0; i < posA.count; i++) {
    const t = THREE.MathUtils.clamp((posA.getY(i) + 2) / 3.8, 0, 1);
    if (t < 0.5) c.copy(lo).lerp(mid, t / 0.5);
    else c.copy(mid).lerp(hi, (t - 0.5) / 0.5);
    cols[i * 3] = c.r;
    cols[i * 3 + 1] = c.g;
    cols[i * 3 + 2] = c.b;
  }
  geo.setAttribute("color", new THREE.BufferAttribute(cols, 3));
  geo.computeBoundingBox();
  return geo;
}
