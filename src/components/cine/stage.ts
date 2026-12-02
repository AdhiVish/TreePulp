import * as THREE from "three";
import { buildWorldTree } from "./worldTree";

/*
 * The cinematic home stage.
 *
 * A dark world-tree (worldTree.ts) lit from inside, standing in a drifting
 * violet nebula with smoke. The page is a stack of chapter <section>s; each has
 * its own camera "shot" (SHOTS below). As you scroll, the camera glides from
 * shot to shot (eased, so it settles while you read), and the tree slides to
 * the side opposite the chapter's text (data-side on each section).
 *
 *   load     the tree grows: roots spread, trunk rises, branches reach out,
 *            then the leaf-lights and canopy mist bloom
 *   always   light pulses flow from the base out through roots and branches
 *   shots    per chapter: angle, height, distance, look-at, inner glow, canopy halo
 */

type Opts = { canvas: HTMLCanvasElement; root: HTMLElement; sections: HTMLElement[] };

type Shot = { ang: number; y: number; r: number; look: number; glow: number; halo: number };
// one per chapter, in page order (extra chapters reuse the last shots)
const SHOTS: Shot[] = [
  { ang: -0.3, y: 0.3, r: 7.6, look: 0.45, glow: 1.0, halo: 0 }, // hero: the whole tree, big and centred
  { ang: 0.45, y: 1.0, r: 6.9, look: 0.6, glow: 0.95, halo: 0 }, // about
  { ang: 1.15, y: 2.2, r: 6.2, look: 1.2, glow: 1.0, halo: 0 }, // services: up into the canopy
  { ang: 1.85, y: -0.9, r: 5.6, look: -0.7, glow: 1.2, halo: 0 }, // clients: low, among the roots
  { ang: 2.5, y: 0.6, r: 7.0, look: 0.45, glow: 1.0, halo: 0 }, // why
  { ang: 3.15, y: -0.4, r: 4.8, look: -0.5, glow: 1.15, halo: 0 }, // process: close on the glowing trunk
  { ang: 3.85, y: 1.2, r: 9.0, look: 0.6, glow: 1.1, halo: 1 }, // markets: wide, canopy halo
  { ang: 4.5, y: 0.7, r: 7.0, look: 0.5, glow: 1.0, halo: 0 }, // work
  { ang: 5.1, y: 2.4, r: 6.8, look: 1.0, glow: 0.95, halo: 0 }, // insights
  { ang: 5.7, y: 0.3, r: 7.4, look: 0.4, glow: 1.0, halo: 0 }, // faq
  { ang: 6.5, y: 1.6, r: 10.5, look: 0.7, glow: 1.25, halo: 0.35 }, // contact: pulled back, tree lifted above the text
];

/* ---------- background: nebula + smoke ---------- */
const bgFragment = (oct: number) => /* glsl */ `
  uniform float uTime;
  uniform vec2 uResolution;
  uniform vec2 uCore;
  uniform float uGlow;
  uniform float uScroll;
  uniform vec2 uMouse;

  float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float noise(vec2 p) {
    vec2 i = floor(p), f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
  }
  float fbm(vec2 p) {
    float v = 0.0, a = 0.5;
    for (int i = 0; i < ${oct}; i++) { v += a * noise(p); p = p * 2.03 + vec2(1.7, 9.2); a *= 0.5; }
    return v;
  }

  void main() {
    vec2 uv = gl_FragCoord.xy / uResolution.y;
    vec2 c = uCore / uResolution.y;
    float t = uTime * 0.025;
    vec2 drift = vec2(uScroll * 0.9, -uScroll * 0.35) + uMouse * 0.03;
    vec2 q = vec2(fbm(uv * 1.3 + t + drift), fbm(uv * 1.3 - t + vec2(3.1, 1.7) + drift));
    float n = fbm(uv * 2.0 + q * 1.7 + drift);
    float d = distance(uv, c);
    float core = exp(-d * d * 2.6);

    vec3 navy = vec3(0.008, 0.010, 0.028);
    vec3 violet = vec3(0.17, 0.11, 0.42);
    vec3 lilac = vec3(0.60, 0.53, 0.98);

    vec3 col = navy;
    col = mix(col, violet * 0.6, smoothstep(0.32, 0.82, n) * (0.28 + core * 0.95));
    col += lilac * pow(smoothstep(0.45, 0.95, n), 2.0) * core * 0.85 * uGlow;
    col += lilac * core * core * 0.28 * uGlow;

    // drifting dark smoke, thinner near the light
    float s = fbm(uv * 1.6 - q * 1.2 + vec2(-t * 1.6, t));
    col *= 1.0 - smoothstep(0.52, 0.78, s) * 0.88 * (1.0 - core * 0.75);

    vec2 vv = gl_FragCoord.xy / uResolution - 0.5;
    col *= 1.0 - dot(vv, vv) * 0.95;
    gl_FragColor = vec4(col, 1.0);
  }
`;

/* ---------- the tree's wood: dark silhouette, lit from inside ---------- */
const woodVertex = /* glsl */ `
  attribute vec3 aCenter;
  attribute float aGrow;
  attribute float aLevel;
  uniform float uGrow;
  uniform float uTime;
  varying vec3 vN;
  varying vec3 vW;
  varying float vG;
  varying float vLevel;
  varying float vInner;
  varying float vFront;
  void main() {
    // growth: until the front passes, vertices sit on the branch spine (invisible)
    float k = smoothstep(aGrow - 0.035, aGrow, uGrow);
    vec3 p = mix(aCenter, position, k);
    // a slow sway, stronger towards the twigs
    float sway = smoothstep(0.45, 1.0, aGrow) * (1.0 - step(3.5, aLevel));
    p.x += sin(uTime * 0.45 + p.y * 1.3) * 0.03 * sway;
    p.z += cos(uTime * 0.38 + p.x * 1.1) * 0.03 * sway;
    vec4 w = modelMatrix * vec4(p, 1.0);
    vW = w.xyz;
    vN = normalize(mat3(modelMatrix) * normal);
    vG = aGrow;
    vLevel = aLevel;
    // trunk strands glow on the faces that turn inward (light between the braids)
    vec2 radial = normalize(position.xz + 1e-4);
    vInner = aLevel < 0.5 ? max(0.0, -dot(normalize(normal.xz + 1e-4), radial)) : 0.0;
    vFront = exp(-pow((aGrow - uGrow) * 28.0, 2.0)) * step(uGrow, 1.02);
    gl_Position = projectionMatrix * viewMatrix * w;
  }
`;
const woodFragment = /* glsl */ `
  uniform vec3 uCam;
  uniform float uPulse;
  uniform float uGlow;
  uniform float uCoreY;
  uniform float uTransit;
  varying vec3 vN;
  varying vec3 vW;
  varying float vG;
  varying float vLevel;
  varying float vInner;
  varying float vFront;
  void main() {
    vec3 V = normalize(uCam - vW);
    vec3 N = normalize(vN);
    float fres = pow(1.0 - abs(dot(N, V)), 2.4);
    vec3 col = vec3(0.016, 0.014, 0.04);
    col += vec3(0.5, 0.44, 0.98) * fres * 0.75;
    // the glowing heart of the trunk
    float trunk = 1.0 - step(0.5, vLevel);
    float band = exp(-pow((vW.y - uCoreY) * 0.8, 2.0));
    col += vec3(0.78, 0.72, 1.0) * trunk * (0.14 + vInner * 1.2) * band * uGlow;
    // light pulses travelling out from the base
    float d1 = vG - fract(uPulse);
    float d2 = vG - fract(uPulse + 0.5);
    float pulse = exp(-d1 * d1 * 420.0) + exp(-d2 * d2 * 420.0);
    col += vec3(0.64, 0.57, 1.0) * pulse * 0.85 * uGlow;
    // the bright growing tips while the tree grows
    col += vec3(0.85, 0.8, 1.0) * vFront * 1.6;
    gl_FragColor = vec4(col, 0.9 * (1.0 - uTransit * 0.85));
  }
`;

/* ---------- particles: glowing bark + full canopy ---------- */
const leafVertex = /* glsl */ `
  attribute vec3 aColor;
  attribute float aRand;
  attribute float aGrow;
  attribute float aType;    // 0 bark · 1 canopy
  uniform float uTime;
  uniform float uGrow;
  uniform float uPulse;
  uniform float uHalo;
  uniform float uTransit;   // 0 → 1 → 0 between chapters: the tree dissolves into a swirl and re-forms
  uniform float uDensity;   // brightness per particle, scaled to the particle count
  uniform float uScale;
  varying vec3 vColor;
  varying float vAlpha;
  void main() {
    vec3 p = position;
    float canopy = aType;
    // canopy shimmer
    p += canopy * vec3(sin(uTime * 0.7 + aRand * 31.0), cos(uTime * 0.6 + aRand * 17.0), sin(uTime * 0.8 + aRand * 23.0)) * 0.025;
    // markets: the crown breathes outward
    vec3 fromCrown = normalize(p - vec3(0.0, 0.9, 0.0) + 1e-4);
    p += canopy * fromCrown * uHalo * (0.3 + aRand * 1.2);
    // chapter transition: drift outward and swirl round the trunk, then settle back
    float tr = uTransit * (0.35 + aRand * 0.9);
    vec3 outward = normalize(vec3(p.x, p.y * 0.4, p.z) + 1e-4);
    p += outward * tr * (0.6 + canopy * 0.9);
    p.y += tr * (aRand - 0.3) * 0.8;
    float ang = tr * (1.2 + aRand * 1.4);
    float c = cos(ang), s = sin(ang);
    p.xz = mat2(c, -s, s, c) * p.xz;

    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;

    // grows in with the tree: bark lights up as the growth front passes, the crown blooms last
    float on = smoothstep(aGrow - 0.02, aGrow + 0.03 + aRand * 0.05, uGrow);
    // light pulses travelling out through the bark
    float d1 = aGrow - fract(uPulse);
    float d2 = aGrow - fract(uPulse + 0.5);
    float pulse = (exp(-d1 * d1 * 380.0) + exp(-d2 * d2 * 380.0)) * (1.0 - canopy * 0.6);

    float size = mix(0.010 + aRand * 0.012, 0.012 + aRand * 0.02, canopy);
    gl_PointSize = size * (1.0 + pulse * 0.8 + tr * 0.6) * uScale / -mv.z * on;
    float tw = 0.6 + 0.4 * sin(uTime * (1.2 + aRand * 2.5) + aRand * 50.0);
    vColor = aColor * (1.0 + pulse * 1.8 + uHalo * canopy * 0.3);
    vAlpha = on * tw * uDensity * mix(0.75, 0.55, canopy) * (1.0 + tr * 0.4);
  }
`;
const softFragment = /* glsl */ `
  varying vec3 vColor;
  varying float vAlpha;
  void main() {
    float d = length(gl_PointCoord - 0.5);
    float a = smoothstep(0.5, 0.0, d);
    gl_FragColor = vec4(vColor, a * a * vAlpha);
  }
`;
/* ---------- canopy mist + the core glow ---------- */
const mistVertex = /* glsl */ `
  attribute float aRand;
  uniform float uTime;
  uniform float uGrow;
  uniform float uGlow;
  uniform float uScale;
  varying vec3 vColor;
  varying float vAlpha;
  void main() {
    vec3 p = position + vec3(sin(uTime * 0.1 + aRand * 20.0), 0.0, cos(uTime * 0.12 + aRand * 13.0)) * 0.25;
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = (0.9 + aRand * 1.1) * uScale / -mv.z;
    vColor = mix(vec3(0.42, 0.3, 0.95), vec3(0.75, 0.68, 1.0), aRand);
    vAlpha = 0.03 * uGlow * smoothstep(0.7, 1.0, uGrow);
  }
`;
const coreVertex = /* glsl */ `
  uniform float uGlow;
  uniform float uScale;
  uniform float uTime;
  varying vec3 vColor;
  varying float vAlpha;
  void main() {
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = 4.2 * uScale / -mv.z;
    vColor = vec3(0.72, 0.66, 1.0);
    vAlpha = (0.32 + 0.05 * sin(uTime * 1.3)) * uGlow;
  }
`;

const smooth = (a: number, b: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

export function startStage({ canvas, root, sections }: Opts) {
  const phone = window.matchMedia("(max-width: 900px)").matches;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const size = { w: window.innerWidth, h: window.innerHeight };
  const clock = new THREE.Clock();
  const maxDpr = phone ? 1.25 : 1.25;

  const scene = new THREE.Scene();
  scene.background = new THREE.Color("#000000");
  const camera = new THREE.PerspectiveCamera(45, size.w / size.h, 0.1, 100);
  camera.position.set(0, 0.2, 9.4);
  scene.add(camera);

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: !phone, alpha: false, powerPreference: "high-performance" });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, maxDpr));
  renderer.setSize(size.w, size.h);

  /* background */
  const bgU = {
    uTime: { value: 0 },
    uResolution: { value: new THREE.Vector2() },
    uCore: { value: new THREE.Vector2() },
    uGlow: { value: 1 },
    uScroll: { value: 0 },
    uMouse: { value: new THREE.Vector2() },
  };
  const bgMat = new THREE.ShaderMaterial({
    vertexShader: `void main(){ gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
    fragmentShader: bgFragment(phone ? 4 : 5),
    uniforms: bgU,
    depthWrite: false,
    depthTest: false,
  });
  const bg = new THREE.Mesh(new THREE.PlaneGeometry(60, 60), bgMat);
  bg.position.z = -20;
  bg.renderOrder = -10;
  camera.add(bg);

  /* the tree */
  const { wood, leaves, mist, coreY, count } = buildWorldTree({ lite: phone });
  const treeU = {
    uTime: { value: 0 },
    uGrow: { value: reduced ? 1.05 : -0.02 },
    uPulse: { value: 0 },
    uGlow: { value: 1 },
    uHalo: { value: 0 },
    uScale: { value: 1 },
    uCam: { value: new THREE.Vector3() },
    uCoreY: { value: coreY },
    uTransit: { value: 0 },
    // a million particles need far less light each than fifty thousand
    uDensity: { value: Math.min(1, Math.pow(50000 / count, 0.55)) },
  };
  const woodMat = new THREE.ShaderMaterial({ vertexShader: woodVertex, fragmentShader: woodFragment, uniforms: treeU, transparent: true });
  const leafMat = new THREE.ShaderMaterial({
    vertexShader: leafVertex, fragmentShader: softFragment, uniforms: treeU,
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
  });
  const mistMat = new THREE.ShaderMaterial({
    vertexShader: mistVertex, fragmentShader: softFragment, uniforms: treeU,
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
  });
  const coreMat = new THREE.ShaderMaterial({
    vertexShader: coreVertex, fragmentShader: softFragment, uniforms: treeU,
    transparent: true, depthWrite: false, depthTest: false, blending: THREE.AdditiveBlending,
  });
  const coreGeo = new THREE.BufferGeometry().setAttribute("position", new THREE.Float32BufferAttribute([0, coreY, 0], 3));

  const pivot = new THREE.Group();
  const coreGlow = new THREE.Points(coreGeo, coreMat);
  coreGlow.renderOrder = -5; // behind the wood, so the trunk reads as lit from within
  pivot.add(coreGlow, new THREE.Mesh(wood, woodMat), new THREE.Points(mist, mistMat), new THREE.Points(leaves, leafMat));
  // safety net: if this device can't hold a smooth frame rate once the tree has grown,
  // draw fewer particles (they're shuffled, so the tree looks the same, just less dense)
  let drawn = count;
  canvas.dataset.particles = String(count);
  let fpsT = 0;
  let fpsN = 0;
  const adapt = (dt: number) => {
    if (treeU.uGrow.value < 1.05 || drawn <= count * 0.3) return;
    fpsT += dt;
    fpsN++;
    if (fpsT < 1.5) return;
    const fps = fpsN / fpsT;
    fpsT = 0;
    fpsN = 0;
    if (fps < 48) {
      drawn = Math.round(drawn * 0.7);
      leaves.setDrawRange(0, drawn);
      canvas.dataset.particles = String(drawn);
      treeU.uDensity.value = Math.min(1, Math.pow(50000 / drawn, 0.55));
    }
  };
  pivot.position.y = -0.25;
  scene.add(pivot);

  /* drifting spores */
  const SPORES = phone ? 140 : 240;
  const sp = new Float32Array(SPORES * 3);
  const sv: number[] = [];
  for (let i = 0; i < SPORES; i++) {
    sp[i * 3] = (Math.random() - 0.5) * 10;
    sp[i * 3 + 1] = (Math.random() - 0.5) * 7;
    sp[i * 3 + 2] = (Math.random() - 0.5) * 10;
    sv.push(0.08 + Math.random() * 0.2, Math.random() * Math.PI * 2);
  }
  const sporeGeo = new THREE.BufferGeometry().setAttribute("position", new THREE.BufferAttribute(sp, 3));
  const sporeMat = new THREE.PointsMaterial({ size: 0.035, color: "#b9adff", transparent: true, opacity: 0.55, blending: THREE.AdditiveBlending, depthWrite: false });
  scene.add(new THREE.Points(sporeGeo, sporeMat));

  /* overlay bits driven by the loop */
  const fills = Array.from(root.querySelectorAll<HTMLElement>(".story-dash-fill"));
  const inners = sections.map((s) => s.querySelector<HTMLElement>(".chapter-inner")!);
  const lastV = sections.map(() => 9);
  const dots = Array.from(root.querySelectorAll<HTMLElement>(".grid-dot"));

  /* chapter positions: the scroll value at which each chapter is centred */
  let centres: number[] = [];
  let sides: number[] = [];
  const measure = () => {
    const vh = window.innerHeight;
    centres = sections.map((s) => {
      const r = s.getBoundingClientRect();
      const top = r.top + window.scrollY;
      // tall chapters: "arrive" when their top part fills the screen
      return Math.max(0, top + Math.min(r.height, vh * 1.2) / 2 - vh / 2);
    });
    sides = sections.map((s) => (s.dataset.side === "right" ? -1 : s.dataset.side === "center" ? 0 : 1));
  };

  const updateSizes = () => {
    const pr = renderer.getPixelRatio();
    bgU.uResolution.value.set(size.w * pr, size.h * pr);
    treeU.uScale.value = (size.h * pr) / (2 * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)));
  };
  const onResize = () => {
    size.w = window.innerWidth;
    size.h = window.innerHeight;
    camera.aspect = size.w / size.h;
    camera.updateProjectionMatrix();
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, maxDpr));
    renderer.setSize(size.w, size.h);
    updateSizes();
    measure();
  };
  updateSizes();
  measure();
  const ro = new ResizeObserver(() => measure());
  ro.observe(document.body);

  let f = 0; // smoothed chapter position (0 = first chapter, 1 = second, …)
  let mouseX = 0, mouseY = 0, tmx = 0, tmy = 0;
  let pulse = 0;
  let lastF = 0;
  let shift = 1;
  const onMove = (e: PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    tmx = (e.clientX / window.innerWidth) * 2 - 1;
    tmy = (e.clientY / window.innerHeight) * 2 - 1;
  };
  window.addEventListener("pointermove", onMove, { passive: true });
  window.addEventListener("resize", onResize);

  const look = new THREE.Vector3();
  const coreW = new THREE.Vector3();
  const shotAt = (i: number) => SHOTS[Math.min(i, SHOTS.length - 1)];
  let raf = 0;
  let running = true;

  const frame = () => {
    if (!running) return;
    raf = requestAnimationFrame(frame);
    const dt = Math.min(clock.getDelta(), 0.1);
    const time = clock.getElapsedTime();

    // where are we between chapters?
    const s = window.scrollY;
    let target = 0;
    const n = centres.length;
    if (n > 1) {
      if (s >= centres[n - 1]) target = n - 1;
      else
        for (let i = 0; i < n - 1; i++) {
          if (s < centres[i + 1]) {
            target = i + Math.max(0, (s - centres[i]) / Math.max(1, centres[i + 1] - centres[i]));
            break;
          }
        }
    }
    f += (target - f) * (reduced ? 1 : 1 - Math.exp(-dt * 4.5));
    const k = 1 - Math.exp(-dt * 3);
    mouseX += (tmx - mouseX) * k;
    mouseY += (tmy - mouseY) * k;

    // blend the two nearest shots; ease so the camera settles while you read
    const i0 = Math.floor(f);
    const e = smooth(0, 1, f - i0);
    const A = shotAt(i0), B = shotAt(i0 + 1);
    const ang = lerp(A.ang, B.ang, e);
    const camY = lerp(A.y, B.y, e);
    const r = lerp(A.r, B.r, e) * (phone ? 1.3 : 1);
    const lookY = lerp(A.look, B.look, e);
    const glow = lerp(A.glow, B.glow, e);
    const halo = lerp(A.halo, B.halo, e);
    const sideT = lerp(sides[i0] ?? 1, sides[Math.min(i0 + 1, n - 1)] ?? 1, e);
    shift += (sideT - shift) * Math.min(1, k * 1.5);

    camera.position.set(Math.sin(ang) * r, camY, Math.cos(ang) * r);
    look.set(0, lookY, 0);
    camera.lookAt(look);
    if (phone) camera.setViewOffset(size.w, size.h, 0, size.h * 0.08, size.w, size.h);
    // centred chapters (the finale): lift the tree into the upper half, above the text
    else camera.setViewOffset(size.w, size.h, -shift * 0.12 * size.w, (1 - Math.abs(shift)) * 0.16 * size.h, size.w, size.h);

    // tree: growth on load, pulses (pushed along by scrolling), gentle turn + mouse tilt
    if (treeU.uGrow.value < 1.05) treeU.uGrow.value = Math.min(1.05, treeU.uGrow.value + dt / 3.2);
    else if (!document.hidden) adapt(dt);
    pulse += dt * 0.11 + Math.abs(f - lastF) * 0.35;
    lastF = f;
    treeU.uTime.value = time;
    treeU.uPulse.value = pulse;
    treeU.uGlow.value = glow;
    treeU.uHalo.value = halo;
    // between chapters the tree dissolves and re-forms (peaks half-way between two shots)
    const fr = f - i0;
    treeU.uTransit.value = reduced ? 0 : Math.pow(Math.sin(Math.PI * fr), 2) * (n > 1 ? 1 : 0);

    // chapter text: rises and fades as it leaves, rises in as the next arrives
    const vh = size.h;
    // read every position first, then write (no layout thrash)
    const rects = sections.map((sec) => sec.getBoundingClientRect());
    for (let i = 0; i < inners.length; i++) {
      const rect = rects[i];
      let v = 0;
      if (rect.top > 0) v = Math.min(1, rect.top / (vh * 0.85));
      else if (rect.bottom < vh) v = Math.max(-1, (rect.bottom - vh) / (vh * 0.85));
      if (Math.abs(v - lastV[i]) < 0.002) continue;
      lastV[i] = v;
      const a = Math.abs(v);
      const el = inners[i];
      el.style.opacity = String(Math.max(0, 1 - Math.pow(a, 1.6) * 1.15));
      el.style.transform = `translate3d(0, ${v * 90}px, 0) scale(${1 - a * 0.05})`;
    }
    treeU.uCam.value.copy(camera.position);
    pivot.rotation.y = time * 0.03 + mouseX * 0.18;
    pivot.rotation.x = mouseY * 0.05;

    // nebula follows the tree's glowing heart on screen
    pivot.updateMatrixWorld();
    coreW.set(0, coreY + 0.6, 0).applyMatrix4(pivot.matrixWorld).project(camera);
    const pr = renderer.getPixelRatio();
    bgU.uCore.value.set((coreW.x * 0.5 + 0.5) * size.w * pr, (coreW.y * 0.5 + 0.5) * size.h * pr);
    bgU.uTime.value = time;
    bgU.uGlow.value = glow * smooth(-0.02, 0.5, treeU.uGrow.value);
    bgU.uScroll.value = n > 1 ? f / (n - 1) : 0;
    bgU.uMouse.value.set(mouseX, -mouseY);

    // spores
    for (let i = 0; i < SPORES; i++) {
      const j = i * 3;
      sp[j + 1] += sv[i * 2] * dt;
      sp[j] += Math.sin(time * 0.6 + sv[i * 2 + 1]) * 0.1 * dt;
      if (sp[j + 1] > 4) sp[j + 1] = -3.5;
    }
    sporeGeo.attributes.position.needsUpdate = true;

    // overlay: chapter progress dashes + drifting grid dots
    for (let i = 0; i < fills.length; i++) fills[i].style.height = `${Math.max(0, Math.min(1, f - i + 1)) * 100}%`;
    const pg = n > 1 ? f / (n - 1) : 0;
    dots.forEach((dot, i) => {
      const startY = ((i * 17) % 80) + 10;
      let sp2 = 90 + ((i * 55) % 180);
      if (i % 2 === 0) sp2 = -sp2;
      dot.style.top = `${(((startY + pg * sp2) % 100) + 100) % 100}%`;
    });

    renderer.render(scene, camera);
  };

  const onVis = () => {
    if (document.hidden) {
      running = false;
      cancelAnimationFrame(raf);
    } else if (!running) {
      running = true;
      clock.getDelta();
      frame();
    }
  };
  document.addEventListener("visibilitychange", onVis);
  frame();

  return () => {
    running = false;
    cancelAnimationFrame(raf);
    ro.disconnect();
    window.removeEventListener("pointermove", onMove);
    window.removeEventListener("resize", onResize);
    document.removeEventListener("visibilitychange", onVis);
    [wood, leaves, mist, coreGeo, sporeGeo, bg.geometry].forEach((g) => g.dispose());
    [woodMat, leafMat, mistMat, coreMat, sporeMat, bgMat].forEach((m) => m.dispose());
    renderer.dispose();
  };
}
