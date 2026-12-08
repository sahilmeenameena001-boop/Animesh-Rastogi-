// Hero particles: thousands of points gather into a portrait of Animesh Rastogi, drift gently, give way to
// the pointer, and on scroll fall into an even grid, the ruled lines of a ledger. One draw call, all motion
// in the shader. Every setting comes from src/visual-config.js.
//
// Sampling and colour are driven by maps measured from the authentic photograph (scripts/particle-portrait.py):
// density, contour strength, a face mask, a depth proxy, equalised luminance and local shadow. The face is
// sampled more densely and with smaller, anchored points than the clothing; colour follows luminance through
// the brand palette (emerald > jade > gold > ivory on the face, emerald > jade > aqua > ivory on the clothing),
// deepened in shadow, with aqua and champagne kept to a few contours and occasional lit particles.
import { WebGLRenderer, Scene, OrthographicCamera, BufferGeometry, BufferAttribute, ShaderMaterial, Points, NormalBlending, Vector2 } from 'three';
import { PORTRAIT as CFG } from './visual-config.js';

const vert = /* glsl */ `
uniform float uTime, uIntro, uGrid, uSizeMin, uSizeMax, uPR, uMarkScale;
uniform float uDriftFace, uDriftPeri, uPointerR, uPush, uFacePush, uParallax;
uniform vec2 uRes, uMouse, uMarkPos, uPointerN;
attribute vec2 aMark, aScatter, aGrid;
attribute float aSeed, aDetail, aDepth, aAccent, aEdge;
attribute vec3 aColor;
varying float vAlpha, vLum, vAccent, vEdge, vShift, vBody;
varying vec3 vColor;
void main() {
  // Idle drift: barely any on the face (features stay where the photograph put them), more at the edges.
  float amp = mix(uDriftPeri, uDriftFace, aDetail) * (0.6 + aSeed * 0.8);
  vec2 mark = uMarkPos + aMark * uMarkScale;
  mark += vec2(sin(uTime * 0.55 + aSeed * 40.0), cos(uTime * 0.45 + aSeed * 31.0)) * amp;
  // Depth parallax: nearer planes (face centre) move a little further with the pointer than receding ones.
  mark += uPointerN * uParallax * (aDepth - 0.5) * 2.0;

  vec2 scatter = aScatter * uRes;
  float t = smoothstep(0.0, 1.0, clamp(uIntro * 1.4 - aSeed * 0.4, 0.0, 1.0));
  vec2 p = mix(scatter, mark, t);
  // Scroll: the periphery disperses into the grid first, the face last.
  vec2 grid = (aGrid - 0.5) * uRes;
  float g = smoothstep(0.0, 1.0, clamp(uGrid * 1.7 - aSeed * 0.3 - aDetail * 0.45, 0.0, 1.0));
  p = mix(p, grid, g);
  // Pointer: a soft give, much weaker on the face so it never loses its features.
  vec2 d = p - uMouse;
  float push = smoothstep(uPointerR, 0.0, length(d)) * (1.0 - g) * mix(1.0, uFacePush, aDetail);
  p += normalize(d + 0.0001) * push * uPush;

  gl_Position = vec4(p / (uRes * 0.5), 0.0, 1.0);
  gl_PointSize = mix(uSizeMax, uSizeMin, aDetail) * (0.85 + aSeed * 0.3) * uPR * mix(1.0, 0.75, g);

  vColor = aColor;
  vEdge = aEdge;
  vBody = 1.0 - aDetail;
  vAlpha = mix(0.25, 1.0, t) * (1.0 - uGrid * 0.35);
  vLum = 0.92 + 0.08 * sin(uTime * 0.7 + aSeed * 60.0);                 // slow luminance breathing
  vAccent = aAccent * pow(max(0.0, sin(uTime * 0.4 + aSeed * 90.0)), 14.0); // occasional gold light
  vShift = 0.5 + 0.5 * sin(uTime * 0.22 + aSeed * 6.0 + aMark.y * 4.0);  // slow jade/emerald drift
}`;

const frag = /* glsl */ `
precision mediump float;
varying float vAlpha, vLum, vAccent, vEdge, vShift, vBody;
varying vec3 vColor;
uniform vec3 uJade, uEmerald, uChampagne;
uniform float uDim, uGlow, uEdgeGlow;
void main() {
  vec2 c = gl_PointCoord - 0.5;
  float r = length(c);
  if (r > 0.5) discard;
  float core = 1.0 - smoothstep(0.4, 0.5, r); // crisp: small facial points must stay solid
  float halo = smoothstep(0.5, 0.0, r) * 0.6;
  float a = mix(core, max(core, halo), uGlow) * vAlpha;
  vec3 col = vColor * vLum * (1.0 + uEdgeGlow * vEdge);
  col = mix(col, mix(uEmerald, uJade, vShift), vBody * 0.12);          // clothing breathes within the greens
  col = mix(col, uChampagne * 1.08, vAccent);
  gl_FragColor = vec4(col, a * 0.9 * uDim * (1.0 + vAccent * 0.4));
}`;

// Palette values stay in sRGB: the shader writes them straight out, so no colour-space conversion.
const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255);
const mix3 = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
const clamp01 = (v) => (v < 0 ? 0 : v > 1 ? 1 : v);
// Piecewise ramp through colour stops at given luminance positions.
const ramp = (stops, v) => {
  for (let i = 1; i < stops.length; i++) {
    if (v <= stops[i][0]) return mix3(stops[i - 1][1], stops[i][1], (v - stops[i - 1][0]) / (stops[i][0] - stops[i - 1][0]));
  }
  return stops[stops.length - 1][1];
};

function loadImage(src) {
  return new Promise((res, rej) => {
    const im = new Image();
    im.onload = () => res(im);
    im.onerror = rej;
    im.src = src;
  });
}

const readPixels = (im) => {
  const cv = document.createElement('canvas');
  cv.width = im.naturalWidth;
  cv.height = im.naturalHeight;
  const ctx = cv.getContext('2d', { willReadFrequently: true });
  ctx.drawImage(im, 0, 0);
  return ctx.getImageData(0, 0, cv.width, cv.height).data;
};

async function samplePortrait(count) {
  const [mapsImg, colourImg] = await Promise.all([loadImage(CFG.maps), loadImage(CFG.colour)]);
  const W = colourImg.naturalWidth, H = colourImg.naturalHeight; // maps: two panels of W x H side by side
  const maps = readPixels(mapsImg), photo = readPixels(colourImg);

  const P = Object.fromEntries(Object.entries(CFG.palette).map(([k, v]) => [k, hex(v)]));
  const faceRamp = [[0, P.emerald], [0.2, P.jade], [0.42, P.gold], [0.75, P.ivory], [1, P.ivory]];
  const bodyRamp = [[0, P.emerald], [0.5, P.jade], [0.8, P.aqua], [0.95, P.ivory], [1, P.ivory]];
  const bodyWeight = 1 / CFG.faceDensity;

  const points = new Float32Array(count * 2);
  const colors = new Float32Array(count * 3);
  const detail = new Float32Array(count);
  const depth = new Float32Array(count);
  const accent = new Float32Array(count);
  const edges = new Float32Array(count);
  let n = 0;
  for (let guard = 0; n < count && guard < count * 600; guard++) {
    const x = Math.random() * W, y = Math.random() * H;
    const yi = y | 0, xi = x | 0;
    const i1 = (yi * W + xi) * 4, i2 = (yi * W * 2 + xi) * 4, i3 = i2 + W * 4;
    const dens = maps[i2] / 255, edge = maps[i2 + 1] / 255, face = maps[i2 + 2] / 255;
    // Adaptive sampling: full weight on the face, reduced on clothing, extra on facial contours.
    const lumMap = maps[i3 + 1] / 255;
    // Contour boost only on lit contours: dark features (frames, pupils, beard shadow) stay as gaps,
    // which is what draws them.
    const w = dens * (bodyWeight + (1 - bodyWeight) * face) + CFG.edgeDensity * edge * face * dens * lumMap;
    if (Math.random() >= Math.min(1, Math.pow(w, CFG.contrast))) continue;

    const lum = lumMap, shadow = maps[i3 + 2] / 255;
    let c = mix3(ramp(bodyRamp, lum), ramp(faceRamp, lum), face);
    c = mix3(c, P.emerald, shadow * 0.35); // deepen local shadow
    if (edge > 0.6 && Math.random() < 0.1) c = face > 0.5 ? P.champagne : P.aqua; // a few contours only
    const tint = [photo[i1] / 255, photo[i1 + 1] / 255, photo[i1 + 2] / 255].map((v) => Math.max(Math.pow(v, 0.75) * 1.15, 0.12));
    c = mix3(c, tint, CFG.photoColour);

    points[n * 2] = (x - W / 2) / H;
    points[n * 2 + 1] = 0.5 - y / H;
    colors.set(c, n * 3);
    detail[n] = clamp01(face * 0.75 + edge * face * 0.5);
    depth[n] = maps[i3] / 255;
    edges[n] = edge * face;
    accent[n] = Math.random() < CFG.accentShare ? 1 : 0;
    n++;
  }
  return { points, colors, detail, depth, accent, edges, aspect: W / H };
}

export async function initParticles(canvas, { reduced = false } = {}) {
  let renderer;
  try {
    renderer = new WebGLRenderer({ canvas, antialias: false, alpha: true, powerPreference: 'high-performance' });
  } catch {
    return null;
  }
  const small = innerWidth < 900;
  const lowPower = (navigator.deviceMemory && navigator.deviceMemory <= 2) || (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 2);
  const COUNT = lowPower ? CFG.count.lowPower : small ? CFG.count.mobile : CFG.count.desktop;
  const pr = Math.min(devicePixelRatio, CFG.maxPixelRatio);
  renderer.setPixelRatio(pr);
  renderer.setClearColor(0x000000, 0);

  let portrait;
  try {
    portrait = await samplePortrait(COUNT);
  } catch {
    renderer.dispose();
    return null;
  }
  const geo = new BufferGeometry();
  const scatter = new Float32Array(COUNT * 2);
  const grid = new Float32Array(COUNT * 2);
  const seed = new Float32Array(COUNT);
  const cols = small ? 26 : 64;
  const rows = small ? 48 : 36;
  for (let i = 0; i < COUNT; i++) {
    scatter[i * 2] = (Math.random() - 0.5) * 1.6;
    scatter[i * 2 + 1] = (Math.random() - 0.5) * 1.6;
    const cell = i % (cols * rows);
    grid[i * 2] = ((cell % cols) + 0.5) / cols;
    grid[i * 2 + 1] = (((cell / cols) | 0) + 0.5) / rows;
    seed[i] = Math.random();
  }
  geo.setAttribute('position', new BufferAttribute(new Float32Array(COUNT * 3), 3));
  geo.setAttribute('aMark', new BufferAttribute(portrait.points, 2));
  geo.setAttribute('aScatter', new BufferAttribute(scatter, 2));
  geo.setAttribute('aGrid', new BufferAttribute(grid, 2));
  geo.setAttribute('aSeed', new BufferAttribute(seed, 1));
  geo.setAttribute('aColor', new BufferAttribute(portrait.colors, 3));
  geo.setAttribute('aDetail', new BufferAttribute(portrait.detail, 1));
  geo.setAttribute('aDepth', new BufferAttribute(portrait.depth, 1));
  geo.setAttribute('aAccent', new BufferAttribute(portrait.accent, 1));
  geo.setAttribute('aEdge', new BufferAttribute(portrait.edges, 1));

  const uniforms = {
    uTime: { value: 0 },
    uIntro: { value: reduced ? 1 : 0 },
    uGrid: { value: 0 },
    uSizeMin: { value: CFG.sizeRange[0] },
    uSizeMax: { value: CFG.sizeRange[1] },
    uPR: { value: pr },
    uRes: { value: new Vector2(1, 1) },
    uMouse: { value: new Vector2(9999, 9999) },
    uPointerN: { value: new Vector2(0, 0) },
    uMarkPos: { value: new Vector2(0, 0) },
    uMarkScale: { value: 400 },
    uDriftFace: { value: CFG.drift.face },
    uDriftPeri: { value: CFG.drift.periphery },
    uPointerR: { value: CFG.pointer.radius },
    uPush: { value: CFG.pointer.push },
    uFacePush: { value: CFG.pointer.facePush },
    uParallax: { value: reduced ? 0 : CFG.parallax },
    uGlow: { value: CFG.glow },
    uEdgeGlow: { value: CFG.edgeGlow },
    uJade: { value: hex(CFG.palette.jade) },
    uEmerald: { value: hex(CFG.palette.emerald) },
    uChampagne: { value: hex(CFG.palette.champagne) },
    uDim: { value: 1 },
  };
  const mat = new ShaderMaterial({ uniforms, vertexShader: vert, fragmentShader: frag, transparent: true, depthWrite: false, blending: NormalBlending });
  const scene = new Scene();
  scene.add(new Points(geo, mat));
  const camera = new OrthographicCamera(-1, 1, 1, -1, 0, 1);

  const size = () => {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    renderer.setSize(w, h, false);
    uniforms.uRes.value.set(w, h);
    // The scale is the portrait's height in pixels; it stands on a line above the display name.
    if (w < 900) {
      const sc = Math.min(h * 0.62, (w * 1.05) / portrait.aspect);
      uniforms.uMarkScale.value = sc;
      uniforms.uMarkPos.value.set(w * 0.12, -h * 0.5 + h * 0.2 + sc / 2);
      uniforms.uDim.value = CFG.dim.mobile; // a watermark behind the headline on small screens
    } else {
      uniforms.uDim.value = CFG.dim.desktop;
      const sc = Math.min(h * 0.74, (w * 0.42) / portrait.aspect);
      uniforms.uMarkScale.value = sc;
      uniforms.uMarkPos.value.set(w / 2 - (sc * portrait.aspect) / 2 - w * 0.1, -h * 0.5 + h * 0.2 + sc / 2);
    }
  };
  size();
  addEventListener('resize', size);

  const target = new Vector2(9999, 9999);
  const targetN = new Vector2(0, 0);
  addEventListener('pointermove', (e) => {
    const r = canvas.getBoundingClientRect();
    target.set(e.clientX - r.left - r.width / 2, r.height / 2 - (e.clientY - r.top));
    targetN.set(target.x / (r.width / 2), target.y / (r.height / 2));
  }, { passive: true });
  canvas.closest('section')?.addEventListener('pointerleave', () => {
    target.set(9999, 9999);
    targetN.set(0, 0);
  });

  let visible = true;
  new IntersectionObserver(([e]) => (visible = e.isIntersecting)).observe(canvas);
  const start = performance.now();
  const frame = (now) => {
    if (visible) {
      uniforms.uTime.value = ((now - start) / 1000) * CFG.speed;
      const m = uniforms.uMouse.value;
      if (target.x > 5000) m.set(9999, 9999);
      else if (m.x > 5000) m.copy(target);
      else m.lerp(target, 0.12);
      uniforms.uPointerN.value.lerp(targetN, 0.05);
      renderer.render(scene, camera);
    }
    if (!reduced) requestAnimationFrame(frame);
  };
  requestAnimationFrame(frame);
  return { uniforms, render: () => renderer.render(scene, camera) };
}
