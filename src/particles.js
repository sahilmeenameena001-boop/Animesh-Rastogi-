// Hero particles: thousands of points gather into the AR "peak" mark, drift away from the pointer,
// and on scroll fall into an even grid, the ruled lines of a ledger. One draw call, all motion in the shader.
import { WebGLRenderer, Scene, OrthographicCamera, BufferGeometry, BufferAttribute, ShaderMaterial, Points, AdditiveBlending, Vector2 } from 'three';
import { AR_PEAK } from './marks.js';

const vert = /* glsl */ `
uniform float uTime, uIntro, uGrid, uSize, uPR;
uniform vec2 uRes, uMouse, uMarkPos;
uniform float uMarkScale;
attribute vec2 aMark, aScatter, aGrid;
attribute float aSeed;
varying float vSeed, vAlpha;
void main() {
  vec2 mark = uMarkPos + aMark * uMarkScale;
  mark += vec2(sin(uTime * 0.6 + aSeed * 40.0), cos(uTime * 0.5 + aSeed * 31.0)) * (1.2 + aSeed * 1.6);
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
  vAlpha = mix(0.25, 1.0, t) * (1.0 - uGrid * 0.35);
}`;

const frag = /* glsl */ `
precision mediump float;
varying float vSeed, vAlpha;
uniform vec3 uA, uB;
uniform float uDim;
void main() {
  vec2 c = gl_PointCoord - 0.5;
  float r = length(c);
  if (r > 0.5) discard;
  float a = smoothstep(0.5, 0.1, r) * vAlpha;
  vec3 col = mix(uA, uB, step(0.86, vSeed));
  gl_FragColor = vec4(col, a * 0.9 * uDim);
}`;

// Sample points from the filled shape of the mark (rasterised once on a 2D canvas).
function sampleMark(count) {
  const S = 360;
  const cv = document.createElement('canvas');
  cv.width = cv.height = S;
  const ctx = cv.getContext('2d');
  ctx.scale(S / 60, S / 60);
  ctx.fill(new Path2D(AR_PEAK), 'evenodd');
  const data = ctx.getImageData(0, 0, S, S).data;
  const filled = [];
  for (let y = 0; y < S; y += 2) for (let x = 0; x < S; x += 2) if (data[(y * S + x) * 4 + 3] > 128) filled.push(x, y);
  const out = new Float32Array(count * 2);
  for (let i = 0; i < count; i++) {
    const k = (Math.random() * (filled.length / 2)) | 0;
    out[i * 2] = (filled[k * 2] + Math.random() * 2) / S - 0.5; // -0.5..0.5
    out[i * 2 + 1] = 0.5 - (filled[k * 2 + 1] + Math.random() * 2) / S;
  }
  return out;
}

export function initParticles(canvas, { reduced = false } = {}) {
  let renderer;
  try {
    renderer = new WebGLRenderer({ canvas, antialias: false, alpha: true, powerPreference: 'high-performance' });
  } catch {
    return null;
  }
  const small = innerWidth < 900;
  const COUNT = small ? 2600 : 7000;
  const pr = Math.min(devicePixelRatio, 1.75);
  renderer.setPixelRatio(pr);
  renderer.setClearColor(0x000000, 0);

  const geo = new BufferGeometry();
  const mark = sampleMark(COUNT);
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

  const uniforms = {
    uTime: { value: 0 },
    uIntro: { value: reduced ? 1 : 0 },
    uGrid: { value: 0 },
    uSize: { value: small ? 2.6 : 2.4 },
    uPR: { value: pr },
    uRes: { value: new Vector2(1, 1) },
    uMouse: { value: new Vector2(9999, 9999) },
    uMarkPos: { value: new Vector2(0, 0) },
    uMarkScale: { value: 400 },
    uA: { value: [0.925, 0.918, 0.89] },
    uB: { value: [0.76, 0.647, 0.498] },
    uDim: { value: 1 },
  };
  const mat = new ShaderMaterial({ uniforms, vertexShader: vert, fragmentShader: frag, transparent: true, depthWrite: false, blending: AdditiveBlending });
  const scene = new Scene();
  scene.add(new Points(geo, mat));
  const camera = new OrthographicCamera(-1, 1, 1, -1, 0, 1);

  const size = () => {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    renderer.setSize(w, h, false);
    uniforms.uRes.value.set(w, h);
    if (w < 900) {
      uniforms.uMarkScale.value = Math.min(w * 0.82, h * 0.44);
      uniforms.uMarkPos.value.set(w * 0.14, h * 0.1);
      uniforms.uDim.value = 0.42; // a watermark behind the headline on small screens
    } else {
      uniforms.uDim.value = 1;
      const sc = Math.min(h * 0.58, w * 0.33);
      uniforms.uMarkScale.value = sc;
      uniforms.uMarkPos.value.set(w / 2 - sc / 2 - w * 0.05, h * 0.07);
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
