import * as THREE from "three";
import { buildParticleTree } from "./particleTree";

/*
 * The cinematic home stage.
 *
 * A tree made of ~40k points of light (particleTree.ts) on a black stage,
 * a slow liquid-metal wave shader behind it (violet at the top of the page →
 * deep navy at the bottom) and drifting spores. Scroll drives one value,
 * `p` (0 → 1 over the page), smoothed in the render loop:
 *
 *   load      points fly in from scattered dust and assemble, roots first
 *   always    light pulses climb from the roots to the crown (scroll pushes them)
 *   ch. 1     tree on the right of the text, camera low
 *   ch. 2     camera swings round, tree moves left of the text
 *   ch. 3     canopy breathes outward into a halo of nodes, then re-forms
 *   ch. 4     camera rises and looks down on the tree, centred
 *
 * The same loop drives the HTML overlay (slides, progress dashes, grid dots).
 */

type Opts = { canvas: HTMLCanvasElement; root: HTMLElement };

const SPORES = 260;

/* ---------- background: liquid-metal waves ---------- */
const bgFragment = /* glsl */ `
  uniform float uTime;
  uniform vec2 uResolution;
  uniform vec2 uMouse;
  uniform float uScroll;

  void main() {
    vec2 uv = (gl_FragCoord.xy - 0.5 * uResolution.xy) / uResolution.y;
    float aspect = uResolution.x / uResolution.y;
    float time = uTime * 0.08;
    float scroll = uScroll;

    vec2 w = uv;
    float sd = scroll * 5.0;
    w.x += sin(uv.y * 2.5 + time * 0.2 + sd) * 0.35;
    w.y += cos(uv.x * 2.5 - time * 0.15 - sd * 0.8) * 0.35;
    w.x += sin(uv.y * 1.2 - time * 0.1 - sd * 1.5) * 0.25;
    w.y += cos(uv.x * 1.2 + time * 0.18 + sd * 1.2) * 0.25;
    w += vec2(scroll * 0.04, -scroll * 0.02) + vec2(uMouse.x * aspect * 0.05, uMouse.y * 0.05);

    float w1 = sin(dot(w, vec2(cos(0.6), sin(0.6))) * 2.4 + time);
    float w2 = cos(dot(w, vec2(cos(-0.7), sin(-0.7))) * 3.2 - time * 1.4 + w1 * 0.4);
    float w3 = sin(dot(w, vec2(cos(1.2), sin(1.2))) * 4.0 + time * 1.8 + w2 * 0.5);
    float field = w1 * 0.50 + w2 * 0.35 + w3 * 0.15;

    float sheen = pow(max(0.0, 1.0 - abs(field - 0.1)), 2.5);
    float spec = pow(max(0.0, 1.0 - abs(field - 0.15)), 8.0);
    float crest = sheen * 0.5 + spec * 0.9;

    // violet (top of page) → navy (bottom of page); kept low so the tree is the light source
    float t = smoothstep(0.0, 1.0, scroll);
    vec3 shadow = mix(vec3(0.0005, 0.0004, 0.0010), vec3(0.0004, 0.0005, 0.0009), t);
    vec3 wave2  = mix(vec3(0.014, 0.009, 0.034), vec3(0.006, 0.009, 0.024), t);
    vec3 wave1  = mix(vec3(0.026, 0.017, 0.058), vec3(0.011, 0.016, 0.040), t);
    vec3 crestC = mix(vec3(0.12, 0.095, 0.25), vec3(0.08, 0.09, 0.20), t);

    vec3 color = shadow;
    color = mix(color, wave2, smoothstep(-0.6, 0.2, field));
    color = mix(color, wave1, smoothstep(0.0, 0.8, field));
    color += crestC * crest * 1.4;
    color *= 1.0 - dot(uv, uv) * 0.12;
    gl_FragColor = vec4(color, 1.0);
  }
`;

/* ---------- the tree: all motion on the GPU ---------- */
const treeVertex = /* glsl */ `
  attribute vec3 aScatter;
  attribute vec3 aColor;
  attribute float aType;
  attribute float aH;
  attribute float aRand;
  uniform float uTime;
  uniform float uForm;      // 0 → 1 entrance
  uniform float uProgress;  // smoothed page scroll 0 → 1
  uniform float uPulse;     // pulse phase (time + scroll)
  uniform float uScale;     // px per world unit at distance 1 (phones: boosted, fewer points)
  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    // entrance: roots settle first, the crown last
    float f = smoothstep(aH * 0.55, aH * 0.55 + 0.45, uForm);
    f = f * f * (3.0 - 2.0 * f);
    vec3 p = mix(aScatter, position, f);

    float canopy = step(1.5, aType);
    // leaves shimmer gently
    p += canopy * vec3(
      sin(uTime * 0.7 + aRand * 31.0),
      cos(uTime * 0.6 + aRand * 17.0),
      sin(uTime * 0.8 + aRand * 23.0)) * 0.018;

    // chapter 3: the canopy breathes out into a halo of nodes, then re-forms
    float halo = smoothstep(0.44, 0.6, uProgress) * (1.0 - smoothstep(0.68, 0.84, uProgress));
    vec3 fromCrown = p - vec3(0.0, 1.6, 0.0);
    p += canopy * normalize(fromCrown + 1e-4) * halo * (0.25 + aRand * 0.9);

    // light pulses climbing from the roots to the crown (two, half a cycle apart)
    float d1 = aH - fract(uPulse);
    float d2 = aH - fract(uPulse + 0.5);
    float glow = exp(-d1 * d1 * 180.0) + exp(-d2 * d2 * 180.0);
    glow *= (1.0 - canopy * 0.45);

    vColor = aColor * (0.85 + glow * 2.2) + vec3(0.25, 0.22, 0.4) * halo * canopy * aRand;

    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    float base = canopy > 0.5 ? 0.020 : (aType > 0.5 ? 0.016 : 0.014);
    gl_PointSize = base * (0.55 + aRand * 0.9) * (1.0 + glow * 0.8) * uScale / -mv.z;

    float twinkle = 0.75 + 0.25 * sin(uTime * (1.5 + aRand * 2.0) + aRand * 40.0);
    float a = canopy > 0.5 ? 0.42 : 0.7;
    vAlpha = a * twinkle * smoothstep(0.0, 0.35, f) * (0.6 + aRand * 0.4);
  }
`;
const treeFragment = /* glsl */ `
  varying vec3 vColor;
  varying float vAlpha;
  void main() {
    vec2 c = gl_PointCoord - 0.5;
    float d = length(c);
    float a = smoothstep(0.5, 0.0, d);
    a *= a;
    gl_FragColor = vec4(vColor, a * vAlpha);
  }
`;

function sporeTexture() {
  const c = document.createElement("canvas");
  c.width = c.height = 16;
  const ctx = c.getContext("2d")!;
  const g = ctx.createRadialGradient(8, 8, 0, 8, 8, 8);
  g.addColorStop(0, "rgba(255,255,255,1)");
  g.addColorStop(0.25, "rgba(255,255,255,0.85)");
  g.addColorStop(0.6, "rgba(255,255,255,0.3)");
  g.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 16, 16);
  return new THREE.CanvasTexture(c);
}

const smooth = (a: number, b: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

/** Where the tree sits on screen (fraction of width, + = right) for each chapter. */
function treeShift(p: number) {
  // ch1 right · ch2 left · ch3 right · ch4 centre
  const a = 0.2;
  let s = a;
  s += (-a - a) * smooth(0.14, 0.3, p);
  s += (a + a) * smooth(0.4, 0.56, p);
  s += (0 - a) * smooth(0.66, 0.82, p);
  return s;
}

export function startStage({ canvas, root }: Opts) {
  const phone = window.matchMedia("(max-width: 900px)").matches;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const size = { w: window.innerWidth, h: window.innerHeight };
  const clock = new THREE.Clock();
  const maxDpr = phone ? 1.5 : 2;

  const scene = new THREE.Scene();
  scene.background = new THREE.Color("#000000");

  const camera = new THREE.PerspectiveCamera(45, size.w / size.h, 0.1, 100);
  camera.position.set(0, 0.4, 6.5);
  scene.add(camera);

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, alpha: false, powerPreference: "high-performance" });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, maxDpr));
  renderer.setSize(size.w, size.h);

  /* background plane, fixed to the camera */
  const bgUniforms = {
    uTime: { value: 0 },
    uResolution: { value: new THREE.Vector2(size.w * renderer.getPixelRatio(), size.h * renderer.getPixelRatio()) },
    uMouse: { value: new THREE.Vector2() },
    uScroll: { value: 0 },
  };
  const bgMat = new THREE.ShaderMaterial({
    vertexShader: `void main(){ gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
    fragmentShader: bgFragment,
    uniforms: bgUniforms,
    depthWrite: false,
    depthTest: false,
  });
  const bg = new THREE.Mesh(new THREE.PlaneGeometry(40, 40), bgMat);
  bg.position.z = -10;
  bg.renderOrder = -10;
  camera.add(bg);

  /* the tree */
  const treeGeo = buildParticleTree(phone ? 22000 : 42000);
  const treeUniforms = {
    uTime: { value: 0 },
    uForm: { value: reduced ? 1 : 0 },
    uProgress: { value: 0 },
    uPulse: { value: 0 },
    uScale: { value: 1 },
  };
  const treeMat = new THREE.ShaderMaterial({
    vertexShader: treeVertex,
    fragmentShader: treeFragment,
    uniforms: treeUniforms,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
  const tree = new THREE.Points(treeGeo, treeMat);
  const pivot = new THREE.Group();
  pivot.add(tree);
  scene.add(pivot);

  /* drifting spores around it */
  const sporeData: { sx: number; sy: number; sz: number; sw: number; sr: number; ph: number }[] = [];
  const sp = new Float32Array(SPORES * 3);
  const sc = new Float32Array(SPORES * 3);
  for (let i = 0; i < SPORES; i++) {
    sp[i * 3] = (Math.random() - 0.5) * 7;
    sp[i * 3 + 1] = (Math.random() - 0.5) * 5 - 0.3;
    sp[i * 3 + 2] = (Math.random() - 0.5) * 7;
    const lil = Math.random() < 0.4;
    sc[i * 3] = lil ? 0.8 : 0.5;
    sc[i * 3 + 1] = lil ? 0.76 : 0.38;
    sc[i * 3 + 2] = 1;
    sporeData.push({
      sx: (Math.random() - 0.5) * 0.3,
      sy: 0.1 + Math.random() * 0.22,
      sz: (Math.random() - 0.5) * 0.3,
      sw: 0.5 + Math.random() * 1.5,
      sr: 0.05 + Math.random() * 0.15,
      ph: Math.random() * Math.PI * 2,
    });
  }
  const sporeGeo = new THREE.BufferGeometry();
  sporeGeo.setAttribute("position", new THREE.BufferAttribute(sp, 3));
  sporeGeo.setAttribute("color", new THREE.BufferAttribute(sc, 3));
  const sporeTex = sporeTexture();
  const sporeMat = new THREE.PointsMaterial({
    size: 0.03,
    vertexColors: true,
    transparent: true,
    opacity: 0.7,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    map: sporeTex,
  });
  scene.add(new THREE.Points(sporeGeo, sporeMat));

  /* overlay elements driven by the loop */
  const slides = [1, 2, 3, 4].map((i) => root.querySelector<HTMLElement>(`#slide-${i}`));
  const slide2Img = root.querySelector<HTMLElement>("#slide-2-img");
  const fills = [1, 2, 3, 4].map((i) => root.querySelector<HTMLElement>(`#dash-fill-${i}`));
  const dots = Array.from(root.querySelectorAll<HTMLElement>(".grid-dot"));
  // chapters overlap the scroll generously, so there is always something to read
  const ranges: [number, number][] = [[-0.1, 0.17], [0.23, 0.45], [0.51, 0.71], [0.77, 1.1]];
  const active = [false, false, false, false];

  const updateScale = () => {
    // pixels per world unit at distance 1 (point sizes are given in world units)
    treeUniforms.uScale.value = ((phone ? 1.7 : 1) * size.h * renderer.getPixelRatio()) / (2 * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)));
  };

  const onResize = () => {
    size.w = window.innerWidth;
    size.h = window.innerHeight;
    camera.aspect = size.w / size.h;
    camera.updateProjectionMatrix();
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, maxDpr));
    renderer.setSize(size.w, size.h);
    bgUniforms.uResolution.value.set(size.w * renderer.getPixelRatio(), size.h * renderer.getPixelRatio());
    updateScale();
  };
  updateScale();

  let current = 0;
  let mouseX = 0, mouseY = 0, tmx = 0, tmy = 0;
  let pulse = 0;
  let lastP = 0;
  const onMove = (e: PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    tmx = (e.clientX / window.innerWidth) * 2 - 1;
    tmy = (e.clientY / window.innerHeight) * 2 - 1;
  };
  window.addEventListener("pointermove", onMove, { passive: true });
  window.addEventListener("resize", onResize);

  const look = new THREE.Vector3();
  let raf = 0;
  let running = true;

  const frame = () => {
    if (!running) return;
    raf = requestAnimationFrame(frame);
    const dt = Math.min(clock.getDelta(), 0.1);
    const time = clock.getElapsedTime();

    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const target = maxScroll > 0 ? Math.min(1, window.scrollY / maxScroll) : 0;
    // light, frame-rate independent smoothing: follows the scroll closely without feeling laggy
    current += (target - current) * (reduced ? 1 : 1 - Math.exp(-dt * 7));
    const k = 1 - Math.exp(-dt * 3);
    mouseX += (tmx - mouseX) * k;
    mouseY += (tmy - mouseY) * k;

    // entrance + pulses (scrolling pushes the pulses up the tree)
    if (treeUniforms.uForm.value < 1) treeUniforms.uForm.value = Math.min(1, treeUniforms.uForm.value + dt / 2.6);
    pulse += dt * 0.12 + Math.abs(current - lastP) * 2.2;
    lastP = current;
    treeUniforms.uTime.value = time;
    treeUniforms.uPulse.value = pulse;
    treeUniforms.uProgress.value = current;

    pivot.rotation.y = time * 0.05 + mouseX * 0.2;
    pivot.rotation.x = mouseY * 0.06;

    // camera: swings ~220° round the tree, rising to look down for the finale
    const p = current;
    const ang = -0.35 + p * Math.PI * 1.2;
    const rise = smooth(0.66, 1, p);
    const radius = (phone ? 8.6 : 6.6) + rise * 0.7;
    const y = 0.35 + rise * 2.4;
    camera.position.set(Math.sin(ang) * radius, y, Math.cos(ang) * radius);
    look.set(0, 0.25 - rise * 0.25, 0);
    camera.lookAt(look);

    // slide the tree to the side opposite the text (phones: centred and raised above the text)
    if (phone) camera.setViewOffset(size.w, size.h, 0, size.h * 0.09, size.w, size.h);
    // finale: lift the tree so its roots clear the closing text
    else camera.setViewOffset(size.w, size.h, -treeShift(p) * size.w, rise * size.h * 0.1, size.w, size.h);

    // spores
    const vel = Math.abs(target - current);
    const speed = 1 + vel * 6;
    for (let i = 0; i < SPORES; i++) {
      const j = i * 3;
      const d = sporeData[i];
      sp[j] += d.sx * dt * speed;
      sp[j + 1] += d.sy * dt * speed;
      sp[j + 2] += d.sz * dt * speed;
      sp[j] += Math.sin(time * d.sw + d.ph) * d.sr * dt;
      sp[j + 2] += Math.cos(time * d.sw + d.ph) * d.sr * dt;
      if (sp[j + 1] > 3 || Math.abs(sp[j]) > 3.8 || Math.abs(sp[j + 2]) > 3.8) {
        sp[j + 1] = -2.2;
        sp[j] = (Math.random() - 0.5) * 3.5;
        sp[j + 2] = (Math.random() - 0.5) * 3.5;
      }
    }
    sporeGeo.attributes.position.needsUpdate = true;

    bgUniforms.uTime.value = time;
    bgUniforms.uMouse.value.set(mouseX, -mouseY);
    bgUniforms.uScroll.value = current;

    // overlay: progress dashes, slides, grid dots
    for (let i = 0; i < 4; i++) {
      const fEl = fills[i];
      if (fEl) fEl.style.height = `${Math.max(0, Math.min(1, (current - i * 0.25) / 0.25)) * 100}%`;
      const on = current >= ranges[i][0] && current <= ranges[i][1];
      if (on !== active[i]) {
        active[i] = on;
        slides[i]?.classList.toggle("active", on);
        if (i === 1) slide2Img?.classList.toggle("active", on);
      }
    }
    dots.forEach((dot, i) => {
      const startY = ((i * 17) % 80) + 10;
      let s = 90 + ((i * 55) % 180);
      if (i % 2 === 0) s = -s;
      const yy = (((startY + current * s) % 100) + 100) % 100;
      dot.style.top = `${yy}%`;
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
    window.removeEventListener("pointermove", onMove);
    window.removeEventListener("resize", onResize);
    document.removeEventListener("visibilitychange", onVis);
    treeGeo.dispose();
    treeMat.dispose();
    sporeGeo.dispose();
    sporeMat.dispose();
    sporeTex.dispose();
    bgMat.dispose();
    bg.geometry.dispose();
    renderer.dispose();
  };
}
