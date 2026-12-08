// Hero particles: thousands of points gather into a portrait of Animesh Rastogi, drift away from the pointer,
// and on scroll fall into an even grid, the ruled lines of a ledger. One draw call, all motion in the shader.
import { WebGLRenderer, Scene, OrthographicCamera, BufferGeometry, BufferAttribute, ShaderMaterial, Points, NormalBlending, Vector2 } from 'three';

const vert = /* glsl */ `
uniform float uTime, uIntro, uGrid, uSize, uPR;
uniform vec2 uRes, uMouse, uMarkPos;
uniform float uMarkScale;
attribute vec2 aMark, aScatter, aGrid;
attribute float aSeed;
attribute vec3 aColor;
varying float vSeed, vAlpha;
varying vec3 vColor;
void main() {
  vec2 mark = uMarkPos + aMark * uMarkScale;
  mark += vec2(sin(uTime * 0.6 + aSeed * 40.0), cos(uTime * 0.5 + aSeed * 31.0)) * (0.5 + aSeed * 0.9);
  vec2 scatter = aScatter * uRes;
  float t = smoothstep(0.0, 1.0, clamp(uIntro * 1.4 - aSeed * 0.4, 0.0, 1.0));
  vec2 p = mix(scatter, mark, t);
  vec2 grid = (aGrid - 0.5) * uRes;
  float g = smoothstep(0.0, 1.0, clamp(uGrid * 1.5 - aSeed * 0.5, 0.0, 1.0));
  p = mix(p, grid, g);
  vec2 d = p - uMouse;
  float len = length(d);
  float push = smoothstep(150.0, 0.0, len) * (1.0 - g);
  p += normalize(d + 0.0001) * push * 46.0;
  gl_Position = vec4(p / (uRes * 0.5), 0.0, 1.0);
  gl_PointSize = uSize * uPR * (0.7 + aSeed * 0.9) * mix(1.0, 0.75, g);
  vSeed = aSeed;
  vColor = aColor;
  vAlpha = mix(0.25, 1.0, t) * (1.0 - uGrid * 0.35);
}`;

const frag = /* glsl */ `
precision mediump float;
varying float vSeed, vAlpha;
varying vec3 vColor;
uniform vec3 uA, uB;
uniform float uDim;
void main() {
  vec2 c = gl_PointCoord - 0.5;
  float r = length(c);
  if (r > 0.5) discard;
  float a = smoothstep(0.5, 0.1, r) * vAlpha;
  // The photo's own colour, lifted so the black gown still reads on the dark green, with a
  // light dusting of the stone and bronze accents through it.
  vec3 photo = pow(vColor, vec3(0.72)) * 1.22;
  photo = max(photo, mix(uA, uB, 0.5) * 0.3);
  vec3 col = mix(photo, mix(uA, uB, step(0.5, vSeed)), step(0.93, vSeed));
  gl_FragColor = vec4(col, a * 0.85 * uDim);
}`;

// The portrait is prepared offline (scripts/particle-portrait.py) as a density map: the background is cut
// away, and brightness says how many points land there (light and edges dense, the dark suit sparse).
// Points are drawn by rejection sampling, normalised so the image's height spans -0.5..0.5.
const PORTRAIT = '/images/ar-particles.png';

function loadImage(src) {
  return new Promise((res, rej) => {
    const im = new Image();
    im.onload = () => res(im);
    im.onerror = rej;
    im.src = src;
  });
}

async function samplePortrait(count) {
  const im = await loadImage(PORTRAIT);
  const W = im.naturalWidth / 2, H = im.naturalHeight; // left half colour, right half density
  const cv = document.createElement('canvas');
  cv.width = W * 2;
  cv.height = H;
  const ctx = cv.getContext('2d', { willReadFrequently: true });
  ctx.drawImage(im, 0, 0);
  const data = ctx.getImageData(0, 0, W * 2, H).data;
  const points = new Float32Array(count * 2);
  const colors = new Float32Array(count * 3);
  let n = 0;
  for (let guard = 0; n < count && guard < count * 400; guard++) {
    const x = Math.random() * W, y = Math.random() * H;
    const row = (y | 0) * W * 2;
    if (Math.random() * 255 >= data[(row + W + (x | 0)) * 4]) continue;
    const c = (row + (x | 0)) * 4;
    points[n * 2] = (x - W / 2) / H;
    points[n * 2 + 1] = 0.5 - y / H;
    colors[n * 3] = data[c] / 255;
    colors[n * 3 + 1] = data[c + 1] / 255;
    colors[n * 3 + 2] = data[c + 2] / 255;
    n++;
  }
  return { points, colors, aspect: W / H };
}

export async function initParticles(canvas, { reduced = false } = {}) {
  let renderer;
  try {
    renderer = new WebGLRenderer({ canvas, antialias: false, alpha: true, powerPreference: 'high-performance' });
  } catch {
    return null;
  }
  const small = innerWidth < 900;
  const COUNT = small ? 14000 : 38000;
  const pr = Math.min(devicePixelRatio, 1.75);
  renderer.setPixelRatio(pr);
  renderer.setClearColor(0x000000, 0);

  const geo = new BufferGeometry();
  let portrait;
  try {
    portrait = await samplePortrait(COUNT);
  } catch {
    renderer.dispose();
    return null;
  }
  const mark = portrait.points;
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
  geo.setAttribute('aMark', new BufferAttribute(mark, 2));
  geo.setAttribute('aScatter', new BufferAttribute(scatter, 2));
  geo.setAttribute('aGrid', new BufferAttribute(grid, 2));
  geo.setAttribute('aSeed', new BufferAttribute(seed, 1));
  geo.setAttribute('aColor', new BufferAttribute(portrait.colors, 3));

  const uniforms = {
    uTime: { value: 0 },
    uIntro: { value: reduced ? 1 : 0 },
    uGrid: { value: 0 },
    uSize: { value: small ? 1.6 : 1.5 },
    uPR: { value: pr },
    uRes: { value: new Vector2(1, 1) },
    uMouse: { value: new Vector2(9999, 9999) },
    uMarkPos: { value: new Vector2(0, 0) },
    uMarkScale: { value: 400 },
    uA: { value: [0.925, 0.918, 0.89] },
    uB: { value: [0.76, 0.647, 0.498] },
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
      uniforms.uDim.value = 0.4; // a watermark behind the headline on small screens
    } else {
      uniforms.uDim.value = 0.85;
      const sc = Math.min(h * 0.74, (w * 0.42) / portrait.aspect);
      uniforms.uMarkScale.value = sc;
      uniforms.uMarkPos.value.set(w / 2 - (sc * portrait.aspect) / 2 - w * 0.1, -h * 0.5 + h * 0.2 + sc / 2);
    }
  };
  size();
  addEventListener('resize', size);

  const target = new Vector2(9999, 9999);
  addEventListener('pointermove', (e) => {
    const r = canvas.getBoundingClientRect();
    target.set(e.clientX - r.left - r.width / 2, r.height / 2 - (e.clientY - r.top));
  }, { passive: true });
  canvas.closest('section')?.addEventListener('pointerleave', () => target.set(9999, 9999));

  let visible = true;
  new IntersectionObserver(([e]) => (visible = e.isIntersecting)).observe(canvas);
  const start = performance.now();
  const frame = (now) => {
    if (visible) {
      uniforms.uTime.value = (now - start) / 1000;
      const m = uniforms.uMouse.value;
      if (target.x > 5000) m.set(9999, 9999);
      else if (m.x > 5000) m.copy(target);
      else m.lerp(target, 0.12);
      renderer.render(scene, camera);
    }
    if (!reduced) requestAnimationFrame(frame);
  };
  requestAnimationFrame(frame);
  return { uniforms, render: () => renderer.render(scene, camera) };
}
