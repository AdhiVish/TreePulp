import * as THREE from "three";
import { isLand } from "./landmask";

/*
 * One swarm of glowing particles that can take any of nine shapes:
 *   0 sphere   1 funnel   2 orbit ring   3 double helix   4 wave terrain
 *   5 lattice  6 galaxy   7 atom         8 bloom
 *
 * Every particle stores its position in all nine shapes (attributes). The
 * shader blends between two of them (uA → uB by uT) with a per-particle
 * stagger and a soft swirl, so a change reads as the swarm flowing from one
 * form into the next. Colours: lilac on top, blue-violet below.
 */

/** 0-8 are stored per particle; 9-24 are drawn procedurally in the shader. */
export const SHAPE_COUNT = 9;
export const SHAPE_TOTAL = 28;

function seeded(seed: number) {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => (s = (s * 16807) % 2147483647) / 2147483647;
}

function buildTargets(n: number) {
  const rand = seeded(424242);
  const g = () => (rand() + rand() + rand() - 1.5) / 1.5;
  const T = Array.from({ length: SHAPE_COUNT }, () => new Float32Array(n * 3));
  const set = (k: number, i: number, x: number, y: number, z: number) => {
    T[k][i * 3] = x;
    T[k][i * 3 + 1] = y;
    T[k][i * 3 + 2] = z;
  };
  // fixed ray directions for the bloom
  const rays = Array.from({ length: 140 }, () => {
    const u = rand() * 2 - 1;
    const th = rand() * Math.PI * 2;
    const s = Math.sqrt(1 - u * u);
    return [s * Math.cos(th), u, s * Math.sin(th)];
  });
  for (let i = 0; i < n; i++) {
    // 0 sphere shell with ripples
    {
      const u = rand() * 2 - 1, th = rand() * Math.PI * 2, s = Math.sqrt(1 - u * u);
      const r = 2.25 + 0.16 * Math.sin(th * 6 + u * 9) + 0.1 * Math.sin(u * 14 - th * 3) + g() * 0.07;
      set(0, i, s * Math.cos(th) * r, u * r, s * Math.sin(th) * r);
    }
    // 1 funnel / hourglass
    {
      const y = (rand() * 2 - 1) * 2.7, rr = 0.32 + 0.33 * y * y + g() * 0.06, a = rand() * Math.PI * 2;
      set(1, i, Math.cos(a) * rr, y, Math.sin(a) * rr);
    }
    // 2 orbit ring (torus) + a sparse halo
    {
      const a = rand() * Math.PI * 2, b = rand() * Math.PI * 2;
      if (rand() < 0.85) {
        const R = 2.1, r = 0.42 + g() * 0.06;
        set(2, i, (R + r * Math.cos(b)) * Math.cos(a), r * Math.sin(b), (R + r * Math.cos(b)) * Math.sin(a));
      } else {
        const R = 2.9 + g() * 0.25;
        set(2, i, R * Math.cos(a), g() * 0.08, R * Math.sin(a));
      }
    }
    // 3 double helix with rungs
    {
      const y = (rand() * 2 - 1) * 2.8;
      if (rand() < 0.14) {
        const t = rand() * 2 - 1, ry = Math.round(y * 2.2) / 2.2, ra = ry * 2.1;
        set(3, i, Math.cos(ra) * 0.8 * t + g() * 0.03, ry + g() * 0.03, Math.sin(ra) * 0.8 * t + g() * 0.03);
      } else {
        const a = y * 2.1 + (rand() < 0.5 ? 0 : Math.PI);
        set(3, i, Math.cos(a) * 0.8 + g() * 0.13, y + g() * 0.04, Math.sin(a) * 0.8 + g() * 0.13);
      }
    }
    // 4 wave terrain (height animated in the shader)
    set(4, i, (rand() * 2 - 1) * 6, -1.1, (rand() * 2 - 1) * 3.2);
    // 5 lattice: a network of nodes and the links between them
    {
      const N = 5, sp = 0.95, h = ((N - 1) * sp) / 2;
      const nx = Math.floor(rand() * N), ny = Math.floor(rand() * N), nz = Math.floor(rand() * N);
      let x = nx * sp - h, y = ny * sp - h, z = nz * sp - h;
      if (rand() < 0.45) {
        x += g() * 0.05; y += g() * 0.05; z += g() * 0.05; // node
      } else {
        const t = rand() * sp, ax = Math.floor(rand() * 3); // link
        if (ax === 0 && nx < N - 1) x += t;
        else if (ax === 1 && ny < N - 1) y += t;
        else if (nz < N - 1) z += t;
        x += g() * 0.015; y += g() * 0.015; z += g() * 0.015;
      }
      set(5, i, x, y, z);
    }
    // 6 galaxy
    {
      if (rand() < 0.12) {
        const r = Math.pow(rand(), 2) * 0.45, a = rand() * Math.PI * 2;
        set(6, i, Math.cos(a) * r, g() * 0.08, Math.sin(a) * r);
      } else {
        const arm = Math.floor(rand() * 3), r = 0.35 + Math.pow(rand(), 0.7) * 3.4;
        const a = arm * ((Math.PI * 2) / 3) + r * 1.35 + g() * 0.32, sp = 0.12 + r * 0.05;
        set(6, i, Math.cos(a) * r + g() * sp, g() * (0.05 + r * 0.02), Math.sin(a) * r + g() * sp);
      }
    }
    // 7 atom: three tilted orbits + nucleus
    {
      if (rand() < 0.16) {
        const u = rand() * 2 - 1, th = rand() * Math.PI * 2, s = Math.sqrt(1 - u * u), r = Math.pow(rand(), 0.5) * 0.45;
        set(7, i, s * Math.cos(th) * r, u * r, s * Math.sin(th) * r);
      } else {
        const k = Math.floor(rand() * 3), a = rand() * Math.PI * 2, R = 2.3 + g() * 0.05;
        let x = Math.cos(a) * R, y = g() * 0.04, z = Math.sin(a) * R * 0.38;
        const tilt = (k * Math.PI) / 3;
        const c = Math.cos(tilt), s = Math.sin(tilt);
        [x, y] = [x * c - y * s, x * s + y * c];
        set(7, i, x, y, z);
      }
    }
    // 8 bloom: rays bursting from a bright core
    {
      const d = rays[Math.floor(rand() * rays.length)], r = Math.pow(rand(), 0.6) * 2.9;
      set(8, i, d[0] * r + g() * 0.03, d[1] * r + g() * 0.03, d[2] * r + g() * 0.03);
    }
  }
  return T;
}

/** The globe: particles on the continents (Natural Earth land mask) plus a few
 *  faint latitude/longitude lines so the sphere still reads over the oceans. */
function buildGlobe(n: number) {
  const rand = seeded(777);
  const out = new Float32Array(n * 3);
  const R = 2.35;
  const put = (i: number, lon: number, lat: number, r: number) => {
    const la = (lat * Math.PI) / 180, lo = (lon * Math.PI) / 180;
    out[i * 3] = Math.cos(la) * Math.cos(lo) * r;
    out[i * 3 + 1] = Math.sin(la) * r;
    out[i * 3 + 2] = -Math.cos(la) * Math.sin(lo) * r;
  };
  for (let i = 0; i < n; i++) {
    const pick = rand();
    if (pick < 0.8) {
      // a random land point, uniform on the sphere (Antarctica left out)
      let lon = 0, lat = 0;
      for (let k = 0; k < 40; k++) {
        lon = rand() * 360 - 180;
        lat = (Math.asin(rand() * 2 - 1) * 180) / Math.PI;
        if (lat > -58 && isLand(lon, lat)) break;
      }
      put(i, lon, lat, R * (1 + (rand() - 0.5) * 0.012));
    } else if (pick < 0.92) {
      // latitude lines every 30 degrees
      const lat = (Math.floor(rand() * 5) - 2) * 30;
      put(i, rand() * 360 - 180, lat + (rand() - 0.5) * 0.6, R * 1.004);
    } else {
      // meridians every 30 degrees
      const lon = Math.floor(rand() * 12) * 30 - 180;
      put(i, lon + (rand() - 0.5) * 0.6, rand() * 180 - 90, R * 1.004);
    }
  }
  return out;
}

const vertex = /* glsl */ `
  attribute vec3 aS1; attribute vec3 aS2; attribute vec3 aS3; attribute vec3 aS4;
  attribute vec3 aS5; attribute vec3 aS6; attribute vec3 aS7; attribute vec3 aS8;
  attribute float aRand;
  attribute vec3 aSeed;
  attribute vec3 aGlobe;    // shape 11: the globe with continents     // three randoms per particle, for the procedural shapes (9+)
  uniform float uA;       // shape we're leaving
  uniform float uB;       // shape we're going to
  uniform float uT;       // 0 → 1 between them
  uniform float uTime;
  uniform float uScale;
  uniform float uDensity;
  uniform float uBright;
  uniform vec2 uMouse;      // gentle parallax (-1..1)
  uniform vec2 uPointer;    // cursor in normalised device coords
  uniform vec2 uVel;        // cursor velocity (NDC per second, smoothed)
  uniform float uHover;     // 0 → 1 while the cursor is over the page
  uniform float uAspect;
  uniform vec2 uWave;       // click position (NDC)
  uniform float uWaveT;     // seconds since the click (large = none)
  uniform float uScrollV;   // scroll speed (screens per second, signed, smoothed)
  uniform float uSpin;      // turn of the shape driven by how far you've scrolled
  varying vec3 vColor;
  varying float vAlpha;


  const float PI = 3.14159265;
  const float TAU = 6.2831853;
  // small per-particle scatter, so lines read as glowing strands, not hairlines
  vec3 jit(float k) {
    return fract(sin(vec3(aSeed.x * 91.7 + k, aSeed.y * 57.3 + k * 2.0, aSeed.z * 33.1 + k * 3.0)) * 43758.5453) - 0.5;
  }
  vec3 sph(float a, float b) { float u = a * 2.0 - 1.0; float th = b * TAU; float s = sqrt(1.0 - u * u); return vec3(s * cos(th), u, s * sin(th)); }

  /* procedural shapes, one per subpage (see SwarmBackground PAGES) */
  vec3 proc(float k) {
    vec3 s = aSeed;
    if (k < 9.5) {                       // 9 chain of interlocking links: SEO & backlinks
      float i = floor(s.x * 5.0);
      float u = s.y * TAU, v = s.z * TAU;
      float R = 0.62, r = 0.11 + jit(1.0).x * 0.05;
      vec3 q = vec3((R + r * cos(v)) * cos(u), (R + r * cos(v)) * sin(u), r * sin(v));
      if (mod(i, 2.0) > 0.5) q = vec3(q.x, q.z, q.y);
      q.x += (i - 2.0) * 0.98;
      return q;
    }
    if (k < 10.5) {                      // 10 torus knot: About
      float t = s.x * TAU;
      vec3 c = vec3((cos(3.0 * t) + 2.0) * cos(2.0 * t), -sin(3.0 * t), (cos(3.0 * t) + 2.0) * sin(2.0 * t)) * 0.66;
      return c + sph(s.y, s.z) * (0.2 * sqrt(fract(s.x * 37.0)));
    }
    if (k < 11.5) {                      // 11 globe of latitude/longitude lines: International SEO
      float R = 1.55;
      if (s.z < 0.5) {
        float lat = (floor(s.y * 9.0) - 4.0) / 9.0 * PI;
        float lon = s.x * TAU;
        return vec3(cos(lat) * cos(lon), sin(lat), cos(lat) * sin(lon)) * R + jit(2.0) * 0.05;
      }
      float lon2 = floor(s.y * 12.0) / 12.0 * TAU;
      float lat2 = (s.x - 0.5) * PI;
      return vec3(cos(lat2) * cos(lon2), sin(lat2), cos(lat2) * sin(lon2)) * R + jit(3.0) * 0.05;
    }
    if (k < 12.5) {                      // 12 eight orbs around a core: Services (one per service)
      if (s.z < 0.22) return sph(s.x, s.y) * (0.55 * pow(fract(s.x * 13.0), 0.33));
      float i = floor(s.x * 8.0);
      float a = i / 8.0 * TAU;
      return vec3(cos(a) * 1.95, sin(i * 1.7) * 0.32, sin(a) * 1.95) + sph(fract(s.y * 3.1), s.z) * 0.32;
    }
    if (k < 13.5) {                      // 13 infinity loop: Guest posting & outreach
      float t = s.x * TAU;
      float d = 1.0 + sin(t) * sin(t);
      vec3 c = vec3(2.7 * cos(t) / d, sin(t * 2.0) * 0.25, 2.7 * sin(t) * cos(t) / d);
      return c + sph(s.y, s.z) * 0.17;
    }
    if (k < 14.5) {                      // 14 tornado: Digital PR
      float y = (s.x * 2.0 - 1.0) * 2.6;
      float a = s.y * TAU;
      float r = (0.18 + (y + 2.6) * 0.42) * (1.0 + 0.16 * sin(a * 3.0 + y * 3.5));
      return vec3(cos(a) * r, y, sin(a) * r) + jit(4.0) * 0.08;
    }
    if (k < 15.5) {                      // 15 rose: Influencer marketing
      if (s.z < 0.1) return sph(s.x, s.y) * 0.35;
      float th = s.x * TAU;
      float r = 2.5 * abs(cos(2.5 * th));
      float z = (s.y - 0.5) * 0.5 * (1.0 - r / 2.6);
      return vec3(cos(th) * r, sin(th) * r, z) + jit(5.0) * 0.06;
    }
    if (k < 16.5) {                      // 16 ripple disc of rings: Content marketing
      float i = floor(s.x * 9.0);
      float r = 0.3 + i * 0.33;
      float a = s.y * TAU;
      return vec3(cos(a) * r, 0.0, sin(a) * r) + jit(6.0) * 0.05;
    }
    if (k < 17.5) {                      // 17 octahedron crystal: SEO audits
      if (s.z < 0.12) return sph(s.y, fract(s.z * 8.0)) * 0.45;
      vec3 V0 = vec3(0.0, 2.4, 0.0), V1 = vec3(0.0, -2.4, 0.0);
      float e = floor(s.x * 12.0);
      float j = mod(e, 4.0);
      vec3 ring = vec3(cos(j * PI * 0.5), 0.0, sin(j * PI * 0.5)) * 1.75;
      vec3 ring2 = vec3(cos((j + 1.0) * PI * 0.5), 0.0, sin((j + 1.0) * PI * 0.5)) * 1.75;
      vec3 a = e < 4.0 ? V0 : (e < 8.0 ? V1 : ring);
      vec3 b = e < 8.0 ? ring : ring2;
      return mix(a, b, s.y) + jit(7.0) * 0.06;
    }
    if (k < 18.5) {                      // 18 cube within a cube: Our work
      float h = s.z < 0.35 ? 0.7 : 1.4;
      float e = floor(s.x * 12.0);
      float t = s.y * 2.0 - 1.0;
      float sa = mod(e, 2.0) < 0.5 ? -1.0 : 1.0;
      float sb = mod(floor(e / 2.0), 2.0) < 0.5 ? -1.0 : 1.0;
      vec3 c;
      if (e < 4.0) c = vec3(t, sa, sb);
      else if (e < 8.0) c = vec3(sa, t, sb);
      else c = vec3(sa, sb, t);
      return c * h + jit(8.0) * 0.05;
    }
    if (k < 19.5) {                      // 19 two spheres joined by a stream: Contact
      if (s.z < 0.16) return vec3(mix(-1.35, 1.35, s.x), sin(s.x * PI) * 0.45, 0.0) + jit(9.0) * 0.12;
      float side = s.x < 0.5 ? -1.0 : 1.0;
      return vec3(side * 1.55, 0.0, 0.0) + sph(fract(s.x * 2.0), s.y) * (0.95 + jit(10.0).x * 0.08);
    }
    if (k < 20.5) {                      // 20 Moebius strip: Insights
      float u = s.x * TAU, v = (s.y * 2.0 - 1.0) * 0.55;
      return vec3((1.0 + v * cos(u * 0.5)) * cos(u), v * sin(u * 0.5), (1.0 + v * cos(u * 0.5)) * sin(u)) * 2.0 + jit(11.0) * 0.04;
    }
    if (k < 21.5) {                      // 21 shield dome: Privacy
      float R = 2.3;
      if (s.z < 0.2) { float a = s.x * TAU; return vec3(cos(a) * R, -0.9, sin(a) * R) + jit(12.0) * 0.06; }
      if (s.z < 0.6) {
        float lat = floor(s.y * 6.0) / 6.0 * PI * 0.5;
        float lon = s.x * TAU;
        return vec3(cos(lat) * cos(lon) * R, sin(lat) * R * 1.05 - 0.9, cos(lat) * sin(lon) * R) + jit(13.0) * 0.04;
      }
      float lon3 = floor(s.y * 10.0) / 10.0 * TAU;
      float lat3 = s.x * PI * 0.5;
      return vec3(cos(lat3) * cos(lon3) * R, sin(lat3) * R * 1.05 - 0.9, cos(lat3) * sin(lon3) * R) + jit(14.0) * 0.04;
    }
    if (k < 22.5) {                      // 22 drifting dust cloud: not found
      return sph(s.x, s.y) * 3.2 * pow(s.z, 0.45);
    }
    if (k < 23.5) {                      // 23 tower of stacked rings: Case study
      float i = floor(s.x * 10.0);
      float y = (i - 4.5) * 0.5;
      float r = 1.35 - abs(y) * 0.12;
      float a = s.y * TAU + i * 0.3;
      return vec3(cos(a) * r, y, sin(a) * r) + jit(15.0) * 0.06;
    }
    if (k < 24.5) {                      // 24 a rippling sheet of paper: Article
      return vec3((s.x * 2.0 - 1.0) * 2.2, (s.y * 2.0 - 1.0) * 2.8, 0.0) + jit(16.0) * 0.02;
    }
    if (k < 25.5) {                      // 25 a camera, drawn in glowing outlines; the lens zooms
      float part = s.z;
      float t = s.x * TAU;
      vec2 se = vec2(sign(cos(t)) * pow(abs(cos(t)), 0.35), sign(sin(t)) * pow(abs(sin(t)), 0.35));  // rounded rectangle
      float zoom = 1.0 + 0.3 * sin(uTime * 0.6);
      if (part < 0.24) {                 // body outline, front and back
        float z = fract(s.y * 7.0) < 0.5 ? 0.55 : -0.55;
        return vec3(se.x * 2.7, se.y * 1.55, z) + jit(17.0) * 0.025;
      }
      if (part < 0.28) {                 // depth edges at the four corners
        vec2 c = vec2(fract(s.y * 3.0) < 0.5 ? -2.55 : 2.55, fract(s.y * 5.0) < 0.5 ? -1.42 : 1.42);
        return vec3(c, (s.x * 2.0 - 1.0) * 0.55) + jit(18.0) * 0.025;
      }
      if (part < 0.36) {                 // the grip on the right
        vec2 g = vec2(sign(cos(t)) * pow(abs(cos(t)), 0.5) * 0.45, sign(sin(t)) * pow(abs(sin(t)), 0.5) * 1.35);
        return vec3(2.05 + g.x, g.y - 0.08, 0.72) + jit(19.0) * 0.025;
      }
      if (part < 0.46) {                 // viewfinder hump + hot shoe on top
        float u = s.y * 2.0 - 1.0;
        vec2 q = fract(s.x * 3.0) < 0.62
          ? vec2(u * mix(0.95, 0.6, step(0.0, 0.0)) , 1.55 + (1.0 - abs(u)) * 0.0)
          : vec2(u * 0.6, 2.25);
        if (fract(s.x * 7.0) < 0.3) q = vec2(mix(0.95, 0.6, s.y) * (fract(s.x * 11.0) < 0.5 ? -1.0 : 1.0), mix(1.55, 2.25, s.y));
        return vec3(q, 0.0) + jit(20.0) * vec3(0.02, 0.02, 0.4);
      }
      if (part < 0.51) {                 // shutter button + mode dial
        vec2 c = fract(s.y * 3.0) < 0.5 ? vec2(1.75, 1.72) : vec2(-1.75, 1.72);
        float r = fract(s.y * 3.0) < 0.5 ? 0.28 : 0.4;
        return vec3(c.x + cos(t) * r, c.y + abs(sin(t)) * 0.12, sin(t) * r * 0.5) + jit(21.0) * 0.02;
      }
      if (part < 0.8) {                  // lens barrel: rings stepping forward
        float ring = floor(s.y * 7.0);
        float r = 1.32 - ring * 0.04 - (ring > 5.5 ? 0.12 : 0.0);
        float z = 0.55 + ring / 6.0 * 1.25 * zoom;
        return vec3(cos(t) * r, sin(t) * r - 0.05, z) + jit(22.0) * 0.02;
      }
      if (part < 0.97) {                 // front glass: concentric rings, bright centre
        float r = pow(fract(s.y * 1.0), 0.8) * 1.1;
        r = floor(r * 6.0) / 6.0 * 1.1 + 0.05;
        return vec3(cos(t) * r, sin(t) * r - 0.05, 0.55 + 1.25 * zoom) + jit(23.0) * 0.015;
      }
      float a2 = t;                      // the little AF lamp
      return vec3(-2.05 + cos(a2) * 0.12, 0.95 + sin(a2) * 0.12, 0.58);
    }
    if (k < 26.5) {                      // 26 a laptop, its lid gently opening and closing: how we work
      float lid = radians(102.0 + 16.0 * sin(uTime * 0.55));
      if (s.z < 0.4) {                   // base, with a grid of keys and a trackpad
        float x = s.x * 2.0 - 1.0, z = s.y * 2.0 - 1.0;
        if (fract(s.z * 11.0) < 0.55) { // snap to key rows / columns
          if (z < 0.35) {
            if (fract(s.z * 23.0) < 0.5) z = (floor(z * 6.0) + 0.5) / 6.0;
            else x = (floor(x * 12.0) + 0.5) / 12.0;
          } else { x *= 0.32; z = 0.35 + (z - 0.35); }
        }
        return vec3(x * 1.75, -0.9, z * 1.15) + jit(22.0) * vec3(0.02, 0.01, 0.02);
      }
      // the screen: a frame plus lines of content, hinged at the back edge
      float u = s.x * 2.0 - 1.0, v = s.y;
      if (s.z < 0.62) { if (fract(s.z * 7.0) < 0.5) u = sign(u) * 1.0; else v = fract(s.z * 13.0) < 0.5 ? 0.0 : 1.0; }
      else if (s.z < 0.9) { v = 0.12 + floor(v * 7.0) / 7.0 * 0.8; u = -0.85 + (u + 1.0) * 0.5 * (0.6 + fract(v * 9.0) * 1.0); }
      vec3 q = vec3(u * 1.7, v * 2.2 * sin(lid), -1.15 + v * 2.2 * cos(lid));
      q.y -= 0.9;
      return q + jit(23.0) * 0.025;
    }
    // 27 two speech bubbles, one with "typing" dots: client reviews
    {
      bool big = s.z < 0.6;
      vec2 c = big ? vec2(-0.5, 0.55) : vec2(1.15, -1.0);
      vec2 r = big ? vec2(1.75, 1.0) : vec2(1.25, 0.72);
      c.y += sin(uTime * 0.9 + (big ? 0.0 : 2.0)) * 0.12;
      float t = s.x * TAU;
      float cx = cos(t), sy = sin(t);
      vec2 rim = vec2(sign(cx) * pow(abs(cx), 0.5), sign(sy) * pow(abs(sy), 0.5)) * r;   // rounded rectangle
      float w = fract(s.z * 9.0);
      vec2 q;
      if (w < 0.62) q = rim;                                   // outline
      else if (w < 0.78) {                                     // tail
        float f = s.y;
        vec2 a = big ? vec2(-0.6, -r.y + 0.05) : vec2(0.5, -r.y + 0.05);
        vec2 tip = big ? vec2(-1.2, -r.y - 0.6) : vec2(1.1, -r.y - 0.5);
        vec2 b2 = a + (big ? vec2(0.55, 0.0) : vec2(-0.5, 0.0));
        q = fract(s.x * 5.0) < 0.5 ? mix(a, tip, f) : mix(b2, tip, f);
      } else if (big) {                                        // three lines of text
        float line = floor(s.y * 3.0);
        q = vec2(-r.x * 0.7 + s.x * r.x * (line > 1.5 ? 0.9 : 1.4), 0.35 - line * 0.35);
      } else {                                                 // typing dots that pulse in turn
        float i = floor(s.y * 3.0);
        float pulse = 0.12 + 0.05 * sin(uTime * 3.0 - i * 1.2);
        q = vec2((i - 1.0) * 0.45, 0.0) + vec2(cos(t), sin(t)) * pulse * sqrt(fract(s.x * 7.0));
      }
      return vec3(c + q, 0.0) + jit(24.0) * vec3(0.03, 0.03, 0.12);
    }

  }

  vec3 shape(float k) {
    if (abs(k - 11.0) < 0.5) return aGlobe;
    if (k > 8.5) return proc(k);
    if (k < 0.5) return position;
    if (k < 1.5) return aS1;
    if (k < 2.5) return aS2;
    if (k < 3.5) return aS3;
    if (k < 4.5) return aS4;
    if (k < 5.5) return aS5;
    if (k < 6.5) return aS6;
    if (k < 7.5) return aS7;
    return aS8;
  }
  mat2 rot(float a) { float c = cos(a), s = sin(a); return mat2(c, -s, s, c); }

  vec3 animate(vec3 p, float k) {
    float t = uTime;
    if (k < 0.5) { p.xz = rot(t * 0.1) * p.xz; p *= 1.0 + 0.025 * sin(t * 1.2 + p.y * 2.0); }
    else if (k < 1.5) { p.xz = rot(t * (0.4 + 1.0 / (0.4 + abs(p.y)))) * p.xz; }
    else if (k < 2.5) { p.xz = rot(t * 0.22) * p.xz; p.yz = rot(1.15) * p.yz; p.xy = rot(0.3) * p.xy; }
    else if (k < 3.5) { p.xz = rot(t * 0.4) * p.xz; }
    else if (k < 4.5) { p.y += sin(p.x * 1.1 + t * 0.8) * 0.28 + cos(p.z * 1.7 + t * 0.6) * 0.22 + sin((p.x + p.z) * 0.6 - t * 0.45) * 0.18; }
    else if (k < 5.5) { p.xz = rot(t * 0.12 + 0.6) * p.xz; p.yz = rot(0.45 + sin(t * 0.2) * 0.1) * p.yz; }
    else if (k < 6.5) { p.xz = rot(t * 0.16 + length(p.xz) * 0.04) * p.xz; p.yz = rot(-1.08) * p.yz; }
    else if (k < 7.5) { p.xz = rot(t * 0.35) * p.xz; p.yz = rot(0.35) * p.yz; }
    else if (k < 8.5) { p *= 1.0 + 0.07 * sin(t * 1.6 - length(p) * 2.5); p.xz = rot(t * 0.08) * p.xz; }
    // procedural shapes: each with its own slow motion
    else if (k < 9.5) { p.xy = rot(0.25) * p.xy; p.yz = rot(t * 0.2) * p.yz; p.xz = rot(0.35) * p.xz; }
    else if (k < 10.5) { p.xz = rot(t * 0.18) * p.xz; p.yz = rot(0.5) * p.yz; }
    else if (k < 11.5) { p.xz = rot(t * 0.09 + 1.2) * p.xz; p.yz = rot(0.32) * p.yz; }
    else if (k < 12.5) { p.xz = rot(t * 0.25) * p.xz; p.yz = rot(0.42) * p.yz; }
    else if (k < 13.5) { p.yz = rot(0.9 + sin(t * 0.3) * 0.15) * p.yz; p.xy = rot(sin(t * 0.2) * 0.2) * p.xy; }
    else if (k < 14.5) { p.xz = rot(t * (0.6 + 1.2 / (1.0 + p.y + 2.6))) * p.xz; p.x += sin(p.y * 1.2 + t) * 0.15; }
    else if (k < 15.5) { p.xy = rot(t * 0.12) * p.xy; p.yz = rot(0.55) * p.yz; }
    else if (k < 16.5) { p.y += sin(length(p.xz) * 4.0 - t * 2.0) * 0.18; p.yz = rot(0.55) * p.yz; }
    else if (k < 17.5) { p.xz = rot(t * 0.3) * p.xz; p.xy = rot(0.2) * p.xy; }
    else if (k < 18.5) { p.xz = rot(t * 0.2) * p.xz; p.yz = rot(0.55) * p.yz; }
    else if (k < 19.5) { p.xz = rot(t * 0.35) * p.xz; p.yz = rot(0.3) * p.yz; }
    else if (k < 20.5) { p.xz = rot(t * 0.2) * p.xz; p.yz = rot(0.6) * p.yz; p.y = -p.y; } // Moebius, shown upside down
    else if (k < 21.5) { p.xz = rot(t * 0.1) * p.xz; p.yz = rot(0.28) * p.yz; }
    else if (k < 22.5) { p.xz = rot(t * 0.05) * p.xz; p += sin(p.yzx * 1.3 + t * 0.4) * 0.12; }
    else if (k < 23.5) { p.xz = rot(t * 0.22) * p.xz; p.yz = rot(0.18) * p.yz; }
    else if (k < 24.5) { p.z += sin(p.x * 1.4 + t * 0.9) * 0.35 + cos(p.y * 1.1 + t * 0.6) * 0.2; p.xz = rot(0.5 + sin(t * 0.2) * 0.15) * p.xz; p.xy = rot(-0.12) * p.xy; }
    else if (k < 25.5) { p.xz = rot(-0.42 + sin(t * 0.3) * 0.32) * p.xz; p.yz = rot(-0.12 + sin(t * 0.45) * 0.05) * p.yz; p.y += sin(t * 0.7) * 0.06; p *= 1.32; }  // camera pans, big
    else if (k < 26.5) { p.xz = rot(sin(t * 0.3) * 0.22) * p.xz; p.yz = rot(-0.62) * p.yz; p.y -= 0.35; }  // laptop: front-on, seen from above
    else { p.xz = rot(sin(t * 0.4) * 0.35) * p.xz; p.yz = rot(0.12) * p.yz; }  // bubbles sway
    return p;
  }

  void main() {
    float t = smoothstep(aRand * 0.35, aRand * 0.35 + 0.65, uT);
    t = t * t * (3.0 - 2.0 * t);
    vec3 a = animate(shape(uA), uA);
    vec3 b = animate(shape(uB), uB);
    vec3 p = mix(a, b, t);
    float flight = sin(t * 3.14159) * step(0.5, abs(uA - uB));
    p.xz = rot(flight * (0.9 + aRand * 1.1)) * p.xz;
    p += normalize(p + 1e-4) * flight * (0.25 + aRand * 0.6);
    p.y += flight * sin(aRand * 40.0 + uTime) * 0.25;
    p.xy += uMouse * 0.16 * (0.5 + aRand);

    // --- scroll: the page position turns the shape, the scroll speed blows it about ---
    p.xz = rot(uSpin) * p.xz;
    float sv = clamp(uScrollV, -3.0, 3.0);
    float sp = abs(sv);
    // each particle lags behind by its own amount -> streaks / rain trailing the scroll
    p.y += sv * (0.25 + aRand * aRand * 2.4);
    // the cloud loosens and swirls while you scroll fast
    p.xz = rot(sv * (aRand - 0.5) * 1.6) * p.xz;
    p *= 1.0 + sp * (0.06 + aRand * 0.22);

    vec4 mv = modelViewMatrix * vec4(p, 1.0);

    // --- the cursor: particles are blown away from it and fly off, each at its own
    //     speed and angle, then drift back once the cursor leaves (uHover fades) ---
    vec4 clip = projectionMatrix * mv;
    vec2 ndc = clip.xy / clip.w;
    vec2 d = (ndc - uPointer) * vec2(uAspect, 1.0);
    float dist = length(d);
    float q = dist / 0.2;
    float field = uHover / ((1.0 + q * q) * (1.0 + q * q));   // strong near, long soft tail
    vec2 dir = d / max(dist, 1e-4);
    // scatter the direction a little per particle, so they burst rather than form a clean hole
    float spread = (aRand - 0.5) * 1.1;
    dir = mat2(cos(spread), -sin(spread), sin(spread), cos(spread)) * dir;
    vec2 push = dir * field * (0.8 + aRand * 2.2);
    // the cursor's movement acts like wind: nearby particles are flung along with it
    float wind = exp(-dist * dist / 0.06) * uHover;
    push += uVel * wind * (0.12 + aRand * 0.35);
    // and they lift toward the viewer a touch, so the burst feels 3D
    mv.z += field * (0.3 + aRand * 1.2);
    // --- click shockwave: a ring expanding from where you clicked ---
    vec2 dw = (ndc - uWave) * vec2(uAspect, 1.0);
    float rw = length(dw);
    float ring = exp(-pow((rw - uWaveT * 1.6) * 9.0, 2.0)) * exp(-uWaveT * 1.8);
    push += (dw / max(rw, 1e-4)) * ring * 0.9;
    mv.xy += push * (-mv.z) * 0.2;
    gl_Position = projectionMatrix * mv;
    float glowNear = field + ring;

    float h = clamp(p.y * 0.22 + 0.5, 0.0, 1.0);
    vec3 col = mix(vec3(0.30, 0.25, 0.95), vec3(0.86, 0.66, 1.0), smoothstep(0.2, 0.85, h + (aRand - 0.5) * 0.25));
    // bright cores: galaxy (6) and bloom (8)
    float wa = (abs(uA - 6.0) < 0.5 || abs(uA - 8.0) < 0.5) ? 1.0 - t : 0.0;
    float wb = (abs(uB - 6.0) < 0.5 || abs(uB - 8.0) < 0.5) ? t : 0.0;
    float core = (wa + wb) * exp(-dot(p, p) * 2.2);
    col = mix(col, vec3(1.0, 0.92, 0.98), core * 0.8);
    vColor = col * (1.0 + flight * 0.35 + min(sp, 2.0) * 0.35) + vec3(0.35, 0.3, 0.55) * glowNear;

    gl_PointSize = (0.018 + aRand * 0.026 + core * 0.03) * (1.0 + glowNear * 0.9) * uScale / -mv.z;
    float tw = 0.7 + 0.3 * sin(uTime * (1.0 + aRand * 2.0) + aRand * 40.0);
    // near the cursor even the dimmed swarm wakes up
    vAlpha = tw * uDensity * (0.55 + core * 0.6) * mix(uBright, 1.0, min(1.0, glowNear + sp * 0.35) * 0.7);
  }
`;
const fragment = /* glsl */ `
  varying vec3 vColor;
  varying float vAlpha;
  void main() {
    float d = length(gl_PointCoord - 0.5);
    float a = smoothstep(0.5, 0.0, d);
    gl_FragColor = vec4(vColor, a * a * vAlpha);
  }
`;

export type SwarmState = { a: number; b: number; t: number; side: number; bright: number; vel?: number; spin?: number };
export type Swarm = { set: (s: SwarmState) => void; destroy: () => void };

export function startSwarm(canvas: HTMLCanvasElement): Swarm {
  const phone = window.matchMedia("(max-width: 900px)").matches;
  const count = phone ? 40000 : 100000;
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, alpha: true, powerPreference: "high-performance" });
  const dpr = Math.min(window.devicePixelRatio, 1.5);
  renderer.setPixelRatio(dpr);
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100);
  camera.position.set(0, 0, 8.2);

  const T = buildTargets(count);
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(T[0], 3));
  for (let k = 1; k < SHAPE_COUNT; k++) geo.setAttribute(`aS${k}`, new THREE.BufferAttribute(T[k], 3));
  const r = new Float32Array(count);
  const rnd = seeded(99);
  for (let i = 0; i < count; i++) r[i] = rnd();
  geo.setAttribute("aRand", new THREE.BufferAttribute(r, 1));
  geo.setAttribute("aGlobe", new THREE.BufferAttribute(buildGlobe(count), 3));
  const seeds = new Float32Array(count * 3);
  for (let i = 0; i < seeds.length; i++) seeds[i] = rnd();
  geo.setAttribute("aSeed", new THREE.BufferAttribute(seeds, 3));
  geo.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 20);

  const uniforms = {
    uA: { value: 0 },
    uB: { value: 0 },
    uT: { value: 0 },
    uTime: { value: 0 },
    uScale: { value: 1 },
    uDensity: { value: Math.min(1, Math.pow(60000 / count, 0.5)) },
    uBright: { value: 0 },
    uMouse: { value: new THREE.Vector2() },
    uPointer: { value: new THREE.Vector2(9, 9) },
    uVel: { value: new THREE.Vector2() },
    uHover: { value: 0 },
    uAspect: { value: 1 },
    uWave: { value: new THREE.Vector2(9, 9) },
    uWaveT: { value: 99 },
    uScrollV: { value: 0 },
    uSpin: { value: 0 },
  };
  const mat = new THREE.ShaderMaterial({ vertexShader: vertex, fragmentShader: fragment, uniforms, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending });
  scene.add(new THREE.Points(geo, mat));

  const size = { w: 1, h: 1 };
  let baseZ = 8.2;
  let fly = 0;
  const resize = () => {
    size.w = canvas.clientWidth;
    size.h = canvas.clientHeight;
    renderer.setSize(size.w, size.h, false);
    camera.aspect = size.w / size.h;
    baseZ = size.w < size.h ? 8.2 * Math.min(1.9, (size.h / size.w) * 0.9) : 8.2;
    camera.position.z = baseZ;
    camera.updateProjectionMatrix();
    uniforms.uAspect.value = size.w / size.h;
    uniforms.uScale.value = (size.h * dpr) / (2 * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)));
  };
  resize();
  const ro = new ResizeObserver(resize);
  ro.observe(canvas);

  let target: SwarmState = { a: 0, b: 0, t: 0, side: 0, bright: 1 };
  let side = 0;
  let bright = 0;
  let tmx = 0, tmy = 0;
  // pointer in NDC (smoothed so the swarm "follows" with a little lag), and whether it's active
  let px = 9, py = 9, tpx = 9, tpy = 9, hover = 0, active = false;
  let touchTimer = 0;
  const toNdc = (e: PointerEvent) => [(e.clientX / window.innerWidth) * 2 - 1, -((e.clientY / window.innerHeight) * 2 - 1)];
  const onMove = (e: PointerEvent) => {
    const [x, y] = toNdc(e);
    if (px > 5) { px = x; py = y; }
    tpx = x; tpy = y;
    active = true;
    if (e.pointerType === "mouse") {
      tmx = (e.clientX / window.innerWidth - 0.5) * 2;
      tmy = -(e.clientY / window.innerHeight - 0.5) * 2;
    } else {
      // a finger: stay active briefly after it stops moving
      clearTimeout(touchTimer);
      touchTimer = window.setTimeout(() => (active = false), 600);
    }
  };
  const onLeave = () => (active = false);
  const onDown = (e: PointerEvent) => {
    const [x, y] = toNdc(e);
    uniforms.uWave.value.set(x, y);
    uniforms.uWaveT.value = 0;
  };
  window.addEventListener("pointermove", onMove, { passive: true });
  window.addEventListener("pointerdown", onDown, { passive: true });
  document.documentElement.addEventListener("pointerleave", onLeave);
  window.addEventListener("blur", onLeave);

  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const clock = new THREE.Clock();
  let raf = 0;
  const frame = () => {
    raf = requestAnimationFrame(frame);
    const dt = Math.min(clock.getDelta(), 0.1);
    if (document.hidden) return;
    const k = 1 - Math.exp(-dt * 1.6);
    uniforms.uA.value = target.a;
    uniforms.uB.value = target.b;
    uniforms.uT.value = target.t;
    side += (target.side - side) * k;
    bright += (target.bright - bright) * (1 - Math.exp(-dt * 1.2));
    uniforms.uBright.value = bright;
    uniforms.uTime.value += reduced ? 0 : dt;
    const opx = px, opy = py;
    px += (tpx - px) * (1 - Math.exp(-dt * 10));
    py += (tpy - py) * (1 - Math.exp(-dt * 10));
    // velocity of the cursor, smoothed and capped
    if (dt > 0 && opx < 5) {
      const vel = uniforms.uVel.value;
      const vx = Math.max(-6, Math.min(6, (px - opx) / dt));
      const vy = Math.max(-6, Math.min(6, (py - opy) / dt));
      vel.x += (vx - vel.x) * (1 - Math.exp(-dt * 6));
      vel.y += (vy - vel.y) * (1 - Math.exp(-dt * 6));
      vel.multiplyScalar(Math.exp(-dt * 2.5)); // the wind dies down when you stop
    }
    // fly out quickly, drift back slowly once the cursor has gone
    hover += ((active ? 1 : 0) - hover) * (1 - Math.exp(-dt * (active ? 5 : 1.4)));
    uniforms.uPointer.value.set(px, py);
    uniforms.uHover.value = hover;
    uniforms.uWaveT.value += dt;
    const m = uniforms.uMouse.value;
    m.x += (tmx - m.x) * (1 - Math.exp(-dt * 2.5));
    m.y += (tmy - m.y) * (1 - Math.exp(-dt * 2.5));
    // scroll speed + scroll-driven turn
    const sv = reduced ? 0 : target.vel ?? 0;
    uniforms.uScrollV.value += (sv - uniforms.uScrollV.value) * (1 - Math.exp(-dt * 4));
    uniforms.uSpin.value += ((reduced ? 0 : target.spin ?? 0) - uniforms.uSpin.value) * (1 - Math.exp(-dt * 5));
    // between two different shapes the camera flies into the cloud and out the other side
    const flyT = target.a !== target.b && !reduced ? Math.sin(Math.PI * target.t) : 0;
    fly += (flyT - fly) * (1 - Math.exp(-dt * 6));
    camera.position.z = baseZ * (1 - 0.5 * fly);
    // slide the swarm to one side of the screen (+1 right, -1 left)
    camera.setViewOffset(size.w, size.h, -side * 0.28 * size.w, 0, size.w, size.h);
    renderer.render(scene, camera);
  };
  frame();

  return {
    set: (s) => (target = s),
    destroy: () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("blur", onLeave);
      clearTimeout(touchTimer);
      geo.dispose();
      mat.dispose();
      renderer.dispose();
    },
  };
}
