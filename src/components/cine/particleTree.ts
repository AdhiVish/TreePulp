import * as THREE from "three";

/*
 * A tree drawn entirely with points of light (no meshes).
 *
 * Sampled in code: a flared trunk, seven main branches with sub-branches,
 * a full canopy made of leaf clusters at the branch tips, a spread of roots,
 * and a faint disc of "soil" under it. Each point carries:
 *   position  – where it sits in the finished tree
 *   aScatter  – where it starts before the tree assembles
 *   aColor    – brand violet / lilac / off-white
 *   aType     – 0 soil & roots · 1 trunk & branches · 2 canopy
 *   aH        – height in the tree, 0 (root tips) → 1 (crown)
 *   aRand     – per-point random (size, twinkle, stagger)
 * The vertex shader in stage.ts does all the motion on the GPU.
 */

function seeded(seed: number) {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => (s = (s * 16807) % 2147483647) / 2147483647;
}

export function buildParticleTree(count: number) {
  const rand = seeded(7958);
  const jit = (k: number) => (rand() - 0.5) * k;

  const pos: number[] = [];
  const type: number[] = [];
  const col: number[] = [];

  const violet = new THREE.Color("#7958f5");
  const deep = new THREE.Color("#5b3be8");
  const lilac = new THREE.Color("#a99bff");
  const mist = new THREE.Color("#f6f8fc");
  const tmp = new THREE.Color();

  const push = (p: THREE.Vector3, t: number, c: THREE.Color) => {
    pos.push(p.x, p.y, p.z);
    type.push(t);
    col.push(c.r, c.g, c.b);
  };

  // point budget per part
  const nTrunk = Math.round(count * 0.1);
  const nBranch = Math.round(count * 0.11);
  const nCanopy = Math.round(count * 0.56);
  const nRoot = Math.round(count * 0.18);
  const nSoil = count - nTrunk - nBranch - nCanopy - nRoot;

  /* ---------- trunk ---------- */
  const trunk = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, -1.55, 0),
    new THREE.Vector3(0.06, -0.95, 0.02),
    new THREE.Vector3(-0.05, -0.35, 0),
    new THREE.Vector3(0.04, 0.25, -0.02),
    new THREE.Vector3(0, 0.75, 0),
  ]);
  const trunkR = (t: number) => 0.09 + 0.11 * (1 - t) + 0.16 * Math.exp(-t * 10);
  const p = new THREE.Vector3();
  for (let i = 0; i < nTrunk; i++) {
    const t = rand();
    trunk.getPointAt(t, p);
    const a = rand() * Math.PI * 2;
    const r = trunkR(t) * (0.85 + rand() * 0.15);
    p.x += Math.cos(a) * r;
    p.z += Math.sin(a) * r;
    tmp.copy(deep).lerp(violet, t);
    push(p.clone(), 1, tmp);
  }

  /* ---------- branches (+ where the canopy clusters go) ---------- */
  type Branch = { curve: THREE.CatmullRomCurve3; r0: number; r1: number };
  const branches: Branch[] = [];
  const clusters: { c: THREE.Vector3; r: number }[] = [];
  const MAIN = 7;
  for (let i = 0; i < MAIN; i++) {
    const t0 = 0.5 + (i / MAIN) * 0.45 + jit(0.04);
    const o = trunk.getPointAt(t0);
    const a = (i / MAIN) * Math.PI * 2 + jit(0.5);
    const d = new THREE.Vector3(Math.cos(a), 0, Math.sin(a));
    const L = 0.75 + rand() * 0.4;
    const up = 0.8 + rand() * 0.45;
    const c = new THREE.CatmullRomCurve3([
      o,
      o.clone().addScaledVector(d, L * 0.35).add(new THREE.Vector3(0, up * 0.3, 0)),
      o.clone().addScaledVector(d, L * 0.7).add(new THREE.Vector3(0, up * 0.7, 0)),
      o.clone().addScaledVector(d, L).add(new THREE.Vector3(0, up, 0)),
    ]);
    branches.push({ curve: c, r0: 0.07, r1: 0.025 });
    clusters.push({ c: c.getPointAt(1), r: 0.5 + rand() * 0.2 });
    for (let k = 0; k < 3; k++) {
      const st = 0.35 + k * 0.22 + jit(0.08);
      const so = c.getPointAt(st);
      const sa = a + (k % 2 ? 1 : -1) * (0.6 + rand() * 0.5);
      const sd = new THREE.Vector3(Math.cos(sa), 0, Math.sin(sa));
      const sl = 0.4 + rand() * 0.3;
      const sc = new THREE.CatmullRomCurve3([
        so,
        so.clone().addScaledVector(sd, sl * 0.5).add(new THREE.Vector3(0, 0.15, 0)),
        so.clone().addScaledVector(sd, sl).add(new THREE.Vector3(0, 0.32 + rand() * 0.15, 0)),
      ]);
      branches.push({ curve: sc, r0: 0.03, r1: 0.012 });
      clusters.push({ c: sc.getPointAt(1), r: 0.36 + rand() * 0.18 });
    }
  }
  // a crown cluster on top so the silhouette is full and rounded
  clusters.push({ c: new THREE.Vector3(0, 2.15, 0), r: 0.62 });
  clusters.push({ c: new THREE.Vector3(0, 1.7, 0), r: 0.8 });
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2 + 0.3;
    clusters.push({ c: new THREE.Vector3(Math.cos(a) * 0.85, 1.55 + jit(0.3), Math.sin(a) * 0.85), r: 0.55 + rand() * 0.15 });
    clusters.push({ c: new THREE.Vector3(Math.cos(a + 0.5) * 0.55, 2.0 + jit(0.2), Math.sin(a + 0.5) * 0.55), r: 0.45 });
  }

  for (let i = 0; i < nBranch; i++) {
    const b = branches[Math.floor(rand() * branches.length)];
    const t = rand();
    b.curve.getPointAt(t, p);
    const r = b.r0 + (b.r1 - b.r0) * t;
    p.x += jit(2) * r;
    p.y += jit(2) * r;
    p.z += jit(2) * r;
    tmp.copy(violet).lerp(lilac, 0.3 + t * 0.4);
    push(p.clone(), 1, tmp);
  }

  /* ---------- canopy: leaf clusters, denser towards their surface ---------- */
  const dir = new THREE.Vector3();
  for (let i = 0; i < nCanopy; i++) {
    const cl = clusters[Math.floor(rand() * clusters.length)];
    dir.set(jit(2), jit(2), jit(2));
    if (dir.lengthSq() < 1e-4) dir.set(0, 1, 0);
    dir.normalize();
    const r = cl.r * Math.pow(rand(), 0.33);
    p.copy(cl.c).addScaledVector(dir, r);
    p.y = cl.c.y + (p.y - cl.c.y) * 0.92; // very slightly flattened clusters
    const pick = rand();
    if (pick < 0.62) tmp.copy(lilac);
    else if (pick < 0.86) tmp.copy(violet);
    else tmp.copy(mist);
    push(p.clone(), 2, tmp);
  }

  /* ---------- roots ---------- */
  const roots: Branch[] = [];
  const ROOTS = 12;
  for (let i = 0; i < ROOTS; i++) {
    const a = (i / ROOTS) * Math.PI * 2 + jit(0.4);
    const d = new THREE.Vector3(Math.cos(a), 0, Math.sin(a));
    const L = 1.0 + rand() * 0.8;
    const o = new THREE.Vector3(d.x * 0.18, -1.42, d.z * 0.18);
    const c = new THREE.CatmullRomCurve3([
      o,
      o.clone().addScaledVector(d, L * 0.3).add(new THREE.Vector3(0, -0.16, 0)),
      o.clone().addScaledVector(d, L * 0.65).add(new THREE.Vector3(jit(0.2), -0.26, jit(0.2))),
      o.clone().addScaledVector(d, L).add(new THREE.Vector3(jit(0.3), -0.3 - rand() * 0.1, jit(0.3))),
    ]);
    roots.push({ curve: c, r0: 0.06, r1: 0.01 });
    for (let k = 0; k < 2; k++) {
      const so = c.getPointAt(0.35 + k * 0.3);
      const sa = a + (k ? 0.7 : -0.7) + jit(0.3);
      const sd = new THREE.Vector3(Math.cos(sa), 0, Math.sin(sa));
      const sl = 0.35 + rand() * 0.35;
      roots.push({
        curve: new THREE.CatmullRomCurve3([
          so,
          so.clone().addScaledVector(sd, sl * 0.5).add(new THREE.Vector3(0, -0.04, 0)),
          so.clone().addScaledVector(sd, sl).add(new THREE.Vector3(0, -0.08, 0)),
        ]),
        r0: 0.02,
        r1: 0.005,
      });
    }
  }
  for (let i = 0; i < nRoot; i++) {
    const b = roots[Math.floor(rand() * roots.length)];
    const t = Math.pow(rand(), 0.8);
    b.curve.getPointAt(t, p);
    const r = b.r0 + (b.r1 - b.r0) * t;
    p.x += jit(2) * r;
    p.y += jit(2) * r;
    p.z += jit(2) * r;
    tmp.copy(deep).lerp(violet, t * 0.6);
    push(p.clone(), 0, tmp);
  }

  /* ---------- soil: faint disc under the tree ---------- */
  for (let i = 0; i < nSoil; i++) {
    const a = rand() * Math.PI * 2;
    const r = 2.6 * Math.sqrt(rand());
    push(new THREE.Vector3(Math.cos(a) * r, -1.78 + jit(0.04), Math.sin(a) * r), 0, tmp.copy(deep).lerp(lilac, rand() * 0.3));
  }

  /* ---------- per-point extras ---------- */
  const n = pos.length / 3;
  let minY = Infinity;
  let maxY = -Infinity;
  for (let i = 0; i < n; i++) {
    minY = Math.min(minY, pos[i * 3 + 1]);
    maxY = Math.max(maxY, pos[i * 3 + 1]);
  }
  const hArr = new Float32Array(n);
  const rArr = new Float32Array(n);
  const scatter = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) {
    hArr[i] = (pos[i * 3 + 1] - minY) / (maxY - minY);
    rArr[i] = rand();
    // start: blown outward and upward from the finished position
    dir.set(jit(2), jit(2) + 0.4, jit(2)).normalize();
    const dist = 2.5 + rand() * 4;
    scatter[i * 3] = pos[i * 3] + dir.x * dist;
    scatter[i * 3 + 1] = pos[i * 3 + 1] + dir.y * dist;
    scatter[i * 3 + 2] = pos[i * 3 + 2] + dir.z * dist;
  }

  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute("aScatter", new THREE.BufferAttribute(scatter, 3));
  g.setAttribute("aColor", new THREE.Float32BufferAttribute(col, 3));
  g.setAttribute("aType", new THREE.Float32BufferAttribute(type, 1));
  g.setAttribute("aH", new THREE.BufferAttribute(hArr, 1));
  g.setAttribute("aRand", new THREE.BufferAttribute(rArr, 1));
  g.computeBoundingSphere();
  return g;
}
