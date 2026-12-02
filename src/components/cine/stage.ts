import * as THREE from "three";
import { buildRootTree } from "./rootTree";

/*
 * The cinematic home stage: a root tree on a black stage, a breathing
 * liquid-metal wave shader behind it (violet at the top of the page → deep
 * navy at the bottom), rising spores, and a camera that orbits 360° with
 * scroll. The same loop drives the HTML overlay (slides, progress dashes,
 * grid dots), so everything moves on one clock.
 */

type Opts = { canvas: HTMLCanvasElement; root: HTMLElement };

const SPARKS = 450;

const fragmentShader = /* glsl */ `
  varying vec2 vUv;
  uniform float uTime;
  uniform vec2 uResolution;
  uniform vec2 uMouse;
  uniform float uScroll;

  void main() {
    vec2 uv = (gl_FragCoord.xy - 0.5 * uResolution.xy) / uResolution.y;
    float aspect = uResolution.x / uResolution.y;
    float time = uTime * 0.08;
    float scroll = uScroll;

    float angle1 = 0.6;  float angle2 = -0.7; float angle3 = 1.2;
    float freq1 = 2.4;   float freq2 = 3.2;   float freq3 = 4.0;

    vec2 warpedUv = uv;
    float scrollDeform = scroll * 5.0;
    warpedUv.x += sin(uv.y * 2.5 + time * 0.2 + scrollDeform) * 0.35;
    warpedUv.y += cos(uv.x * 2.5 - time * 0.15 - scrollDeform * 0.8) * 0.35;
    warpedUv.x += sin(uv.y * 1.2 - time * 0.1 - scrollDeform * 1.5) * 0.25;
    warpedUv.y += cos(uv.x * 1.2 + time * 0.18 + scrollDeform * 1.2) * 0.25;

    vec2 scrollDrift = vec2(scroll * 0.04, -scroll * 0.02);
    vec2 mouseShift = vec2(uMouse.x * aspect * 0.05, uMouse.y * 0.05);
    warpedUv += scrollDrift + mouseShift;

    vec2 dir1 = vec2(cos(angle1), sin(angle1));
    vec2 dir2 = vec2(cos(angle2), sin(angle2));
    vec2 dir3 = vec2(cos(angle3), sin(angle3));
    float w1 = sin(dot(warpedUv, dir1) * freq1 + time * 1.0);
    float w2 = cos(dot(warpedUv, dir2) * freq2 - time * 1.4 + w1 * 0.4);
    float w3 = sin(dot(warpedUv, dir3) * freq3 + time * 1.8 + w2 * 0.5);
    float waveField = w1 * 0.50 + w2 * 0.35 + w3 * 0.15;

    float wideSheen = pow(max(0.0, 1.0 - abs(waveField - 0.1)), 2.5);
    float crispSpecular = pow(max(0.0, 1.0 - abs(waveField - 0.15)), 8.0);
    float crest = wideSheen * 0.5 + crispSpecular * 0.9;

    // top of the page: brand violet (#7958F5) metal
    vec3 c0_shadow = vec3(0.0006, 0.0004, 0.0012);
    vec3 c0_wave1  = vec3(0.034, 0.022, 0.074);
    vec3 c0_wave2  = vec3(0.019, 0.012, 0.044);
    vec3 c0_crest  = vec3(0.20, 0.155, 0.40);
    // bottom of the page: brand navy (#11182D) with lilac (#A99BFF) sheen
    vec3 c1_shadow = vec3(0.0004, 0.0005, 0.0010);
    vec3 c1_wave1  = vec3(0.013, 0.019, 0.045);
    vec3 c1_wave2  = vec3(0.007, 0.011, 0.028);
    vec3 c1_crest  = vec3(0.14, 0.15, 0.32);

    float t = smoothstep(0.0, 1.0, scroll);
    vec3 colShadow = mix(c0_shadow, c1_shadow, t);
    vec3 colWave1  = mix(c0_wave1, c1_wave1, t);
    vec3 colWave2  = mix(c0_wave2, c1_wave2, t);
    vec3 colCrest  = mix(c0_crest, c1_crest, t);

    vec3 color = colShadow;
    color = mix(color, colWave2, smoothstep(-0.6, 0.2, waveField));
    color = mix(color, colWave1, smoothstep(0.0, 0.8, waveField));
    color += colCrest * crest * 1.4;
    float vignette = 1.0 - dot(uv, uv) * 0.12;
    color *= vignette;
    gl_FragColor = vec4(color, 1.0);
  }
`;

function sparkTexture() {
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

export function startStage({ canvas, root }: Opts) {
  const phone = window.matchMedia("(max-width: 767px)").matches;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const sizes = { width: window.innerWidth, height: window.innerHeight };
  const clock = new THREE.Clock();
  const maxDpr = phone ? 1.5 : 2;

  /* ---------- scene, camera, background shader ---------- */
  const scene = new THREE.Scene();
  scene.background = new THREE.Color("#000000");
  scene.fog = new THREE.FogExp2("#000000", 0.01);

  const camera = new THREE.PerspectiveCamera(50, sizes.width / sizes.height, 0.1, 100);
  camera.position.set(0, 0.2, 3.0);
  scene.add(camera);

  const uniforms = {
    uTime: { value: 0 },
    uResolution: { value: new THREE.Vector2(sizes.width, sizes.height) },
    uMouse: { value: new THREE.Vector2(0, 0) },
    uScroll: { value: 0 },
  };
  const bgMaterial = new THREE.ShaderMaterial({
    vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
    fragmentShader,
    uniforms,
    depthWrite: false,
    depthTest: false,
  });
  const bgMesh = new THREE.Mesh(new THREE.PlaneGeometry(30, 30), bgMaterial);
  bgMesh.position.set(0, 0, -8);
  bgMesh.renderOrder = -10;
  camera.add(bgMesh);

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false, powerPreference: "high-performance" });
  renderer.setSize(sizes.width, sizes.height);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, maxDpr));
  renderer.shadowMap.enabled = !phone;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 2.2;

  /* ---------- chiaroscuro lighting ---------- */
  scene.add(new THREE.AmbientLight("#ffffff", 0.1));
  const key = new THREE.SpotLight("#ffffff", 18.0);
  key.position.set(4, 6, 3);
  key.angle = Math.PI / 4;
  key.penumbra = 0.9;
  key.castShadow = !phone;
  key.shadow.mapSize.set(2048, 2048);
  key.shadow.camera.near = 1.0;
  key.shadow.camera.far = 15;
  key.shadow.bias = -0.001;
  scene.add(key);
  const rim = new THREE.DirectionalLight("#d9d2ff", 10.0); // lilac rim defines the silhouette
  rim.position.set(-5, 3, -4);
  scene.add(rim);
  const fill = new THREE.DirectionalLight("#fff3e6", 0.8);
  fill.position.set(-2, -4, 2);
  scene.add(fill);

  /* ---------- spores (450 additive points) ---------- */
  const sparkData: { sx: number; sy: number; sz: number; sw: number; sr: number; ph: number }[] = [];
  const sparkGeo = new THREE.BufferGeometry();
  const sp = new Float32Array(SPARKS * 3);
  const sc = new Float32Array(SPARKS * 3);
  for (let i = 0; i < SPARKS; i++) {
    sp[i * 3] = (Math.random() - 0.5) * 6.5;
    sp[i * 3 + 1] = (Math.random() - 0.5) * 5.0 - 0.5;
    sp[i * 3 + 2] = (Math.random() - 0.5) * 6.5;
    if (Math.random() < 0.6) {
      // brand violet
      sc[i * 3] = 0.5 + Math.random() * 0.12;
      sc[i * 3 + 1] = 0.36 + Math.random() * 0.1;
      sc[i * 3 + 2] = 1.0;
    } else {
      // pale lilac
      sc[i * 3] = 0.78 + Math.random() * 0.12;
      sc[i * 3 + 1] = 0.74 + Math.random() * 0.12;
      sc[i * 3 + 2] = 1.0;
    }
    sparkData.push({
      sx: (Math.random() - 0.5) * 0.4,
      sy: 0.15 + Math.random() * 0.3,
      sz: (Math.random() - 0.5) * 0.4,
      sw: 0.5 + Math.random() * 1.5,
      sr: 0.05 + Math.random() * 0.15,
      ph: Math.random() * Math.PI * 2,
    });
  }
  sparkGeo.setAttribute("position", new THREE.BufferAttribute(sp, 3));
  sparkGeo.setAttribute("color", new THREE.BufferAttribute(sc, 3));
  const sparkTex = sparkTexture();
  const sparkMat = new THREE.PointsMaterial({
    size: 0.025,
    vertexColors: true,
    transparent: true,
    opacity: 0.85,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    map: sparkTex,
  });
  const sparks = new THREE.Points(sparkGeo, sparkMat);
  scene.add(sparks);

  /* ---------- the root tree ---------- */
  const treeGeo = buildRootTree({ lite: phone });
  const treeMat = new THREE.MeshStandardMaterial({
    vertexColors: true,
    roughness: 0.42,
    metalness: 0.92,
    flatShading: false,
    transparent: true,
    opacity: 0,
  });
  const tree = new THREE.Mesh(treeGeo, treeMat);
  tree.castShadow = tree.receiveShadow = !phone;
  const pivot = new THREE.Group();
  scene.add(pivot);
  pivot.add(tree);
  // scale so the largest dimension is 3.5, centre it in the pivot, then ground it
  const size = treeGeo.boundingBox!.getSize(new THREE.Vector3());
  tree.scale.setScalar(3.5 / Math.max(size.x, size.y, size.z));
  tree.updateMatrixWorld(true);
  const centre = new THREE.Box3().setFromObject(tree).getCenter(new THREE.Vector3());
  tree.position.sub(centre);
  pivot.position.y = -0.4;
  let fadeIn = 0;

  /* ---------- overlay elements driven by the loop ---------- */
  const slides = [1, 2, 3, 4].map((i) => root.querySelector<HTMLElement>(`#slide-${i}`));
  const slide2Img = root.querySelector<HTMLElement>("#slide-2-img");
  const fills = [1, 2, 3, 4].map((i) => root.querySelector<HTMLElement>(`#dash-fill-${i}`));
  const dots = Array.from(root.querySelectorAll<HTMLElement>(".grid-dot"));
  const ranges: [number, number][] = [[-0.1, 0.12], [0.28, 0.4], [0.56, 0.68], [0.84, 1.05]];
  const active = [false, false, false, false];

  /* ---------- input ---------- */
  let current = 0;
  let mouseX = 0, mouseY = 0, tmx = 0, tmy = 0;
  const onMove = (e: PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    tmx = (e.clientX / window.innerWidth) * 2 - 1;
    tmy = (e.clientY / window.innerHeight) * 2 - 1;
  };
  const onResize = () => {
    sizes.width = window.innerWidth;
    sizes.height = window.innerHeight;
    camera.aspect = sizes.width / sizes.height;
    camera.updateProjectionMatrix();
    renderer.setSize(sizes.width, sizes.height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, maxDpr));
    uniforms.uResolution.value.set(sizes.width, sizes.height);
  };
  window.addEventListener("pointermove", onMove, { passive: true });
  window.addEventListener("resize", onResize);

  const targetPos = new THREE.Vector3();
  const targetLook = new THREE.Vector3();
  let raf = 0;
  let running = true;

  const frame = () => {
    if (!running) return;
    raf = requestAnimationFrame(frame);
    const dt = Math.min(clock.getDelta(), 0.1);
    const time = clock.getElapsedTime();

    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const target = maxScroll > 0 ? window.scrollY / maxScroll : 0;
    current += (target - current) * (reduced ? 1 : 0.025);
    mouseX += (tmx - mouseX) * 0.05;
    mouseY += (tmy - mouseY) * 0.05;

    pivot.rotation.y = mouseX * 0.25;
    pivot.rotation.x = mouseY * 0.15;
    if (fadeIn < 1) {
      fadeIn = Math.min(1, fadeIn + dt / 1.6);
      treeMat.opacity = fadeIn;
      if (fadeIn === 1) {
        treeMat.transparent = false;
        treeMat.needsUpdate = true;
      }
    }

    // spores drift up, faster and more turbulent while scrolling quickly
    const vel = Math.abs(target - current);
    const speed = 1.0 + vel * 9.0;
    const turb = vel * 0.8;
    for (let i = 0; i < SPARKS; i++) {
      const k = i * 3;
      const d = sparkData[i];
      sp[k] += d.sx * dt * speed;
      sp[k + 1] += d.sy * dt * speed;
      sp[k + 2] += d.sz * dt * speed;
      const sway = d.sr * (1.0 + turb * 4.0);
      sp[k] += Math.sin(time * d.sw + d.ph) * sway * dt;
      sp[k + 2] += Math.cos(time * d.sw + d.ph) * sway * dt;
      if (sp[k + 1] > 3.0 || Math.abs(sp[k]) > 3.5 || Math.abs(sp[k + 2]) > 3.5) {
        sp[k + 1] = -2.5;
        sp[k] = (Math.random() - 0.5) * 3.0;
        sp[k + 2] = (Math.random() - 0.5) * 3.0;
      }
    }
    sparkGeo.attributes.position.needsUpdate = true;

    // camera: full 360° orbit with scroll, rising and closing in mid-way
    const phi = current * Math.PI * 2.0;
    const y = 0.35 + Math.sin(current * Math.PI) * 0.8;
    const radius = (phone ? 5.4 : 4.2) - Math.sin(current * Math.PI) * 0.6;
    targetPos.set(radius * Math.sin(phi), y, radius * Math.cos(phi));
    // first screen: framing shifted so the text columns have room (phones: text sits below, so tree goes up)
    const tp = Math.min(1.0, current / 0.28);
    const ease = (Math.cos(tp * Math.PI) + 1.0) * 0.5;
    if (phone) targetLook.set(0, -0.55, 0);
    else targetLook.set(-0.9 * ease, -0.15, 0);
    camera.position.lerp(targetPos, 0.025);
    camera.lookAt(targetLook);

    uniforms.uTime.value = time;
    uniforms.uMouse.value.set(mouseX, -mouseY);
    uniforms.uScroll.value = current;

    // overlay: progress dashes, slides, grid dots
    for (let i = 0; i < 4; i++) {
      const f = fills[i];
      if (f) f.style.height = `${Math.max(0, Math.min(1, (current - i * 0.25) / 0.25)) * 100}%`;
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
      let yy = startY + current * s;
      yy = ((yy % 100) + 100) % 100;
      dot.style.top = `${yy}%`;
    });

    renderer.render(scene, camera);
  };

  // pause the loop when the tab is hidden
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
    sparkGeo.dispose();
    sparkMat.dispose();
    sparkTex.dispose();
    bgMaterial.dispose();
    bgMesh.geometry.dispose();
    renderer.dispose();
  };
}

/** Scroll position (0..1 of the page) for each slide, used by the nav. */
export const SLIDE_SCROLL = [0.0, 0.34, 0.62, 0.94];
