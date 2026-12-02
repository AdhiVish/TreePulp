import * as THREE from "three";

/*
 * One swarm of glowing particles that morphs into a new shape per scene:
 *   0 sphere   – a rippling shell around the hero headline
 *   1 funnel   – a spinning hourglass vortex
 *   2 helix    – a double helix with rungs (the process)
 *   3 terrain  – a rolling wave landscape
 *   4 galaxy   – a spiral disc with a bright core (the markets)
 *
 * Every particle stores its position in all five shapes; the vertex shader
 * blends between the two current shapes with a per-particle stagger and a
 * swirl, so each change reads as the swarm flowing from one form to the next.
 * Colours: lilac (#A99BFF → soft pink-lilac) on top, blue-violet (#5B3BE8) below.
 */

const SHAPES = 5;

function seeded(seed: number) {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => (s = (s * 16807) % 2147483647) / 2147483647;
}

function buildTargets(n: number) {
  const rand = seeded(424242);
  const g = () => {
    // rough gaussian
    return (rand() + rand() + rand() - 1.5) / 1.5;
  };
  const T = Array.from({ length: SHAPES }, () => new Float32Array(n * 3));
  const set = (k: number, i: number, x: number, y: number, z: number) => {
    T[k][i * 3] = x;
    T[k][i * 3 + 1] = y;
    T[k][i * 3 + 2] = z;
  };
  for (let i = 0; i < n; i++) {
    // 0 — sphere shell with flowing ripples
    {
      const u = rand() * 2 - 1;
      const th = rand() * Math.PI * 2;
      const s = Math.sqrt(1 - u * u);
      const ripple = 0.16 * Math.sin(th * 6 + u * 9) + 0.1 * Math.sin(u * 14 - th * 3);
      const r = 2.25 + ripple + g() * 0.07;
      set(0, i, s * Math.cos(th) * r, u * r, s * Math.sin(th) * r);
    }
    // 1 — funnel / hourglass vortex
    {
      const y = (rand() * 2 - 1) * 2.7;
      const rr = 0.32 + 0.33 * y * y + g() * 0.06;
      const a = rand() * Math.PI * 2;
      set(1, i, Math.cos(a) * rr, y, Math.sin(a) * rr);
    }
    // 2 — double helix (+ rungs)
    {
      const y = (rand() * 2 - 1) * 2.8;
      const a = y * 2.1;
      if (rand() < 0.14) {
        // rung between the strands
        const t = rand() * 2 - 1;
        const rungY = Math.round(y * 2.2) / 2.2;
        const ra = rungY * 2.1;
        set(2, i, Math.cos(ra) * 0.8 * t + g() * 0.03, rungY + g() * 0.03, Math.sin(ra) * 0.8 * t + g() * 0.03);
      } else {
        const strand = rand() < 0.5 ? 0 : Math.PI;
        const cloud = 0.13;
        set(2, i, Math.cos(a + strand) * 0.8 + g() * cloud, y + g() * 0.04, Math.sin(a + strand) * 0.8 + g() * cloud);
      }
    }
    // 3 — terrain grid (height animated in the shader)
    {
      const x = (rand() * 2 - 1) * 6;
      const z = (rand() * 2 - 1) * 3.2;
      set(3, i, x, -1.1, z);
    }
    // 4 — galaxy: spiral arms + dense core
    {
      if (rand() < 0.12) {
        const r = Math.pow(rand(), 2) * 0.45;
        const a = rand() * Math.PI * 2;
        set(4, i, Math.cos(a) * r, g() * 0.08, Math.sin(a) * r);
      } else {
        const arm = Math.floor(rand() * 3);
        const r = 0.35 + Math.pow(rand(), 0.7) * 3.4;
        const a = arm * ((Math.PI * 2) / 3) + r * 1.35 + g() * 0.32;
        const spread = 0.12 + r * 0.05;
        set(4, i, Math.cos(a) * r + g() * spread, g() * (0.05 + r * 0.02), Math.sin(a) * r + g() * spread);
      }
    }
  }
  return T;
}

const vertex = /* glsl */ `
  attribute vec3 aT1;
  attribute vec3 aT2;
  attribute vec3 aT3;
  attribute vec3 aT4;
  attribute float aRand;
  uniform float uMorph;     // 0 … 4, which shapes to blend
  uniform float uTime;
  uniform float uScale;
  uniform float uDensity;
  uniform vec2 uMouse;
  varying vec3 vColor;
  varying float vAlpha;

  vec3 shape(float k) {
    if (k < 0.5) return position;
    if (k < 1.5) return aT1;
    if (k < 2.5) return aT2;
    if (k < 3.5) return aT3;
    return aT4;
  }
  mat2 rot(float a) { float c = cos(a), s = sin(a); return mat2(c, -s, s, c); }

  // per-shape motion: spin, ripple, waves
  vec3 animate(vec3 p, float k) {
    if (k < 0.5) {            // sphere: slow turn + breathing ripple
      p.xz = rot(uTime * 0.12) * p.xz;
      p *= 1.0 + 0.025 * sin(uTime * 1.3 + p.y * 2.0);
    } else if (k < 1.5) {     // funnel: spins, faster towards the neck
      p.xz = rot(uTime * (0.5 + 1.2 / (0.4 + abs(p.y)))) * p.xz;
    } else if (k < 2.5) {     // helix: rotates
      p.xz = rot(uTime * 0.45) * p.xz;
    } else if (k < 3.5) {     // terrain: rolling waves
      p.y += sin(p.x * 1.1 + uTime * 0.9) * 0.28 + cos(p.z * 1.7 + uTime * 0.7) * 0.22 + sin((p.x + p.z) * 0.6 - uTime * 0.5) * 0.18;
    } else {                  // galaxy: tilted, turning disc
      p.xz = rot(uTime * 0.18 + length(p.xz) * 0.04) * p.xz;
      p.yz = rot(-1.08) * p.yz;
    }
    return p;
  }

  void main() {
    float k0 = floor(uMorph);
    float k1 = min(k0 + 1.0, 4.0);
    float f = uMorph - k0;
    // staggered: each particle leaves at its own moment
    float t = smoothstep(aRand * 0.45, aRand * 0.45 + 0.55, f);
    vec3 a = animate(shape(k0), k0);
    vec3 b = animate(shape(k1), k1);
    vec3 p = mix(a, b, t);
    // swirl while in flight
    float flight = sin(t * 3.14159);
    p.xz = rot(flight * (1.4 + aRand * 1.6)) * p.xz;
    p += normalize(p + 1e-4) * flight * (0.4 + aRand * 0.9);
    // gentle push away from the cursor
    p.xy += uMouse * 0.18 * (0.5 + aRand);

    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;

    // colour: lilac on top, blue-violet below (by height in the current view)
    float h = clamp(p.y * 0.22 + 0.5, 0.0, 1.0);
    vec3 low = vec3(0.30, 0.25, 0.95);
    vec3 high = vec3(0.86, 0.66, 1.0);
    vec3 col = mix(low, high, smoothstep(0.2, 0.85, h + (aRand - 0.5) * 0.25));
    // the galaxy's core burns bright
    float core = (k1 > 3.5 ? t : (k0 > 3.5 ? 1.0 : 0.0)) * exp(-dot(b.xz, b.xz) * 6.0);
    col = mix(col, vec3(1.0, 0.92, 0.98), core * 0.8);
    vColor = col * (1.0 + flight * 0.4);

    float size = 0.018 + aRand * 0.026 + core * 0.03;
    gl_PointSize = size * uScale / -mv.z;
    float tw = 0.7 + 0.3 * sin(uTime * (1.0 + aRand * 2.0) + aRand * 40.0);
    vAlpha = tw * uDensity * (0.55 + core * 0.6);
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

export type Swarm = { setMorph: (m: number) => void; setVisible: (v: boolean) => void; destroy: () => void };

export function startSwarm(canvas: HTMLCanvasElement): Swarm {
  const phone = window.matchMedia("(max-width: 900px)").matches;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const count = phone ? 40000 : 100000;
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, alpha: true, powerPreference: "high-performance" });
  const dpr = Math.min(window.devicePixelRatio, phone ? 1.5 : 1.5);
  renderer.setPixelRatio(dpr);
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100);
  camera.position.set(0, 0, 8.2);

  const T = buildTargets(count);
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(T[0], 3));
  geo.setAttribute("aT1", new THREE.BufferAttribute(T[1], 3));
  geo.setAttribute("aT2", new THREE.BufferAttribute(T[2], 3));
  geo.setAttribute("aT3", new THREE.BufferAttribute(T[3], 3));
  geo.setAttribute("aT4", new THREE.BufferAttribute(T[4], 3));
  const r = new Float32Array(count);
  const rnd = seeded(99);
  for (let i = 0; i < count; i++) r[i] = rnd();
  geo.setAttribute("aRand", new THREE.BufferAttribute(r, 1));
  geo.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 20);

  const uniforms = {
    uMorph: { value: 0 },
    uTime: { value: 0 },
    uScale: { value: 1 },
    uDensity: { value: Math.min(1, Math.pow(60000 / count, 0.5)) },
    uMouse: { value: new THREE.Vector2() },
  };
  const mat = new THREE.ShaderMaterial({ vertexShader: vertex, fragmentShader: fragment, uniforms, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending });
  scene.add(new THREE.Points(geo, mat));

  const resize = () => {
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    // phones: pull back so shapes fit the narrow screen
    camera.position.z = w < h ? 8.2 * Math.min(1.9, h / w * 0.9) : 8.2;
    camera.updateProjectionMatrix();
    uniforms.uScale.value = (h * dpr) / (2 * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)));
  };
  resize();
  const ro = new ResizeObserver(resize);
  ro.observe(canvas);

  let target = 0;
  let morph = 0;
  let visible = true;
  let tmx = 0, tmy = 0;
  const onMove = (e: PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    tmx = (e.clientX / window.innerWidth - 0.5) * 2;
    tmy = -(e.clientY / window.innerHeight - 0.5) * 2;
  };
  window.addEventListener("pointermove", onMove, { passive: true });

  const clock = new THREE.Clock();
  let raf = 0;
  const frame = () => {
    raf = requestAnimationFrame(frame);
    const dt = Math.min(clock.getDelta(), 0.1);
    if (!visible || document.hidden) return;
    morph += (target - morph) * (reduced ? 1 : 1 - Math.exp(-dt * 5));
    uniforms.uMorph.value = morph;
    uniforms.uTime.value += reduced ? 0 : dt;
    const m = uniforms.uMouse.value;
    m.x += (tmx - m.x) * (1 - Math.exp(-dt * 3));
    m.y += (tmy - m.y) * (1 - Math.exp(-dt * 3));
    renderer.render(scene, camera);
  };
  frame();

  return {
    setMorph: (v) => (target = Math.max(0, Math.min(SHAPES - 1, v))),
    setVisible: (v) => (visible = v),
    destroy: () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener("pointermove", onMove);
      geo.dispose();
      mat.dispose();
      renderer.dispose();
    },
  };
}
