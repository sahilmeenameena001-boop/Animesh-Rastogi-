import './style.css';

import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { MorphSVGPlugin } from 'gsap/MorphSVGPlugin';
import Lenis from 'lenis';
import { AR_SERIF, AR_PEAK, AR_LINES } from './marks.js';
import { HERITAGE, PORTRAIT, applyHeritageVars } from './visual-config.js';

gsap.registerPlugin(ScrollTrigger, SplitText, MorphSVGPlugin);

const $ = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => [...c.querySelectorAll(s)];
const html = document.documentElement;
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
const mm = gsap.matchMedia();
applyHeritageVars();
const SHAPES = { serif: AR_SERIF, peak: AR_PEAK, lines: AR_LINES };
const ORDER = ['peak', 'lines', 'serif'];

/* ---------------- Smooth scroll (Lenis drives ScrollTrigger) ---------------- */
let lenis = null;
if (!reduced) {
  lenis = new Lenis({ lerp: 0.085, smoothWheel: true });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((t) => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
}
const lock = (on) => {
  if (lenis) on ? lenis.stop() : lenis.start();
  html.style.overflow = on ? 'hidden' : '';
};
document.addEventListener('click', (e) => {
  const a = e.target.closest('a[href^="#"]');
  if (!a || a.getAttribute('href').length < 2) return;
  const t = $(a.getAttribute('href'));
  if (!t) return;
  e.preventDefault();
  lenis ? lenis.scrollTo(t, { offset: -100, duration: 1.4 }) : t.scrollIntoView({ behavior: 'smooth' });
});

/* ---------------- Marks ---------------- */
// Morph a mark <svg data-mark> to one of the three identity directions.
function morph(svg, to, duration = 0.9) {
  const path = $('path:not(mask path)', svg);
  const maskId = svg.dataset.mask || 'ld-cuts';
  path.removeAttribute('mask');
  svg.dataset.state = to;
  return gsap.to(path, {
    morphSVG: { shape: SHAPES[to], shapeIndex: 'auto' },
    duration,
    ease: 'expo.inOut',
    overwrite: true,
    onComplete: () => to === 'serif' && svg.dataset.state === 'serif' && path.setAttribute('mask', `url(#${maskId})`),
  });
}
function bindMarks() {
  $$('.brand').forEach((b) => {
    const svg = $('[data-mark]', b);
    if (!svg) return;
    b.addEventListener('mouseenter', () => morph(svg, ORDER[(ORDER.indexOf(svg.dataset.state || 'peak') + 1) % 3], 0.8));
    gsap.set($$('.wm-name .g', b), { transformOrigin: '50% 50%' });
    b.addEventListener('mouseenter', () => gsap.fromTo($$('.wm-name .g', b), { yPercent: 0 }, { keyframes: { yPercent: [0, -40, 0] }, duration: 0.6, ease: 'power2.inOut', stagger: 0.025, overwrite: true }));
  });
  if (reduced) return;
  // Slow loop through the three directions on large decorative marks.
  $$('.ph-mark-svg, .nf-mark').forEach((svg) => {
    const tl = gsap.timeline({ repeat: -1, repeatDelay: 1.2, delay: 1.5 });
    ['lines', 'serif', 'peak'].forEach((s) => tl.add(() => morph(svg, s, 1.4)).to({}, { duration: 2.8 }));
  });
}

/* ---------------- Loader and transitions ---------------- */
// The curtain is an upward arrowhead (the peak of the mark) that rises through the screen.
const arrow = (y) => `polygon(50% ${y}%, 350% ${y + 300}%, 50% ${y + 200}%, -250% ${y + 300}%)`;

function loader() {
  const el = $('.loader');
  if (!el || !html.classList.contains('first-visit')) {
    el?.remove();
    return Promise.resolve();
  }
  sessionStorage.setItem('ar-loaded', '1');
  if (reduced) {
    el.remove();
    html.classList.remove('first-visit');
    return Promise.resolve();
  }
  lock(true);
  const count = $('[data-ld-count]', el);
  const path = $('.ld-path', el);
  const n = { v: 0 };
  return new Promise((done) => {
    gsap
      .timeline({
        onComplete: () => {
          el.remove();
          html.classList.remove('first-visit');
          lock(false);
        },
      })
      .set(el, { clipPath: arrow(-100) })
      .from('.ld-mark svg', { scale: 0.7, opacity: 0, duration: 0.9, ease: 'expo.out' })
      .to(n, { v: 100, duration: 2.3, ease: 'power2.inOut', onUpdate: () => (count.textContent = String(Math.round(n.v)).padStart(3, '0')) }, 0)
      .to('.ld-bar i', { scaleX: 1, duration: 2.3, ease: 'power2.inOut' }, 0)
      .add(() => path.removeAttribute('mask'), 0.8)
      .to(path, { morphSVG: { shape: AR_LINES, shapeIndex: 'auto' }, duration: 0.75, ease: 'expo.inOut' }, 0.8)
      .to(path, { morphSVG: { shape: AR_PEAK, shapeIndex: 'auto' }, duration: 0.75, ease: 'expo.inOut' }, 1.6)
      .to('.ld-foot, .ld-bar', { opacity: 0, duration: 0.4 }, 2.35)
      .to('.ld-mark', { scale: 0.4, yPercent: -40, duration: 0.9, ease: 'expo.inOut' }, 2.35)
      .add(done, 2.7)
      .to(el, { clipPath: arrow(-232), duration: 1.2, ease: 'expo.inOut' }, 2.45);
  });
}

function arrive() {
  const c = $('.curtain');
  if (!html.classList.contains('arriving') || !c) return Promise.resolve();
  sessionStorage.removeItem('ar-leave');
  return new Promise((done) => {
    gsap
      .timeline({
        onComplete: () => {
          html.classList.remove('arriving');
          gsap.set([c, $('.curtain-mark', c)], { clearProps: 'all' });
        },
      })
      .to($('.curtain-mark', c), { opacity: 0, y: -40, duration: 0.45, ease: 'power2.in' }, 0.05)
      .fromTo(c, { clipPath: arrow(-100) }, { clipPath: arrow(-232), duration: 1.1, ease: 'expo.inOut' }, 0.15)
      .add(done, 0.45);
  });
}

function bindLeave() {
  const c = $('.curtain');
  if (!c || reduced) return;
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href]');
    if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    const url = new URL(a.href, location.href);
    if (a.target === '_blank' || url.origin !== location.origin || /^(mailto|tel):/.test(a.href)) return;
    if (url.pathname === location.pathname && (url.hash || url.href === location.href)) return;
    e.preventDefault();
    sessionStorage.setItem('ar-leave', '1');
    gsap
      .timeline({ onComplete: () => (location.href = url.href) })
      .fromTo(c, { clipPath: arrow(100) }, { clipPath: arrow(-100), duration: 0.9, ease: 'expo.inOut' })
      .fromTo($('.curtain-mark', c), { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.5, ease: 'expo.out' }, 0.45);
  });
  addEventListener('pageshow', (e) => {
    if (!e.persisted) return;
    gsap.set([c, $('.curtain-mark', c)], { clearProps: 'all' });
    html.classList.remove('arriving');
  });
}

/* ---------------- Header, menu, disclaimer ---------------- */
let headerUpdate = () => {};
function bindHeader() {
  const h = $('[data-header]');
  if (!h) return;
  let last = 0;
  const update = () => {
    const y = scrollY;
    h.classList.toggle('is-scrolled', y > 60);
    if (y > 500 && y > last + 3 && !html.classList.contains('menu-open')) h.classList.add('is-hidden');
    else if (y < last - 3 || y < 500) h.classList.remove('is-hidden');
    last = y;
    const r = h.getBoundingClientRect();
    const under = document.elementsFromPoint(innerWidth / 2, r.top + r.height / 2).find((n) => !h.contains(n));
    h.classList.toggle('on-dark', !!(under && under.closest('[data-dark]')));
  };
  ScrollTrigger.create({ start: 0, end: 'max', onUpdate: update, onRefresh: update });
  update();
  headerUpdate = update;

  const btn = $('[data-burger]'), menu = $('[data-menu]');
  if (!btn || !menu) return;
  const tl = gsap
    .timeline({ paused: true })
    .set(menu, { visibility: 'visible' })
    .fromTo($('.menu-bg', menu), { clipPath: 'polygon(50% 0%, 50% 0%, 50% 0%)' }, { clipPath: 'polygon(50% -250%, 400% 300%, -300% 300%)', duration: 0.9, ease: 'expo.inOut' })
    .from($$('.menu-links a', menu), { yPercent: 105, duration: 0.9, ease: 'expo.out', stagger: 0.06 }, 0.35)
    .from($('.menu-foot', menu), { opacity: 0, y: 20, duration: 0.5 }, 0.65);
  btn.addEventListener('click', () => {
    const open = !html.classList.contains('menu-open');
    html.classList.toggle('menu-open', open);
    btn.setAttribute('aria-expanded', open);
    btn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    menu.setAttribute('aria-hidden', !open);
    lock(open);
    open ? tl.timeScale(1).play() : tl.timeScale(1.6).reverse();
  });
}

function disclaimer() {
  const m = $('[data-disclaimer]');
  let agreed = false;
  try { agreed = !!localStorage.getItem('ar-disclaimer'); } catch { /* storage blocked */ }
  if (!m || agreed) return;
  m.hidden = false;
  lock(true);
  gsap.fromTo(m, { opacity: 0 }, { opacity: 1, duration: 0.5 });
  gsap.from($('.dc-card', m), { yPercent: 40, opacity: 0, duration: 1, ease: 'expo.out', delay: 0.1 });
  $('[data-agree]', m).addEventListener('click', () => {
    try { localStorage.setItem('ar-disclaimer', '1'); } catch { /* ignore */ }
    gsap.to($('.dc-card', m), { yPercent: 30, opacity: 0, duration: 0.5, ease: 'power2.in' });
    gsap.to(m, { opacity: 0, duration: 0.5, delay: 0.15, onComplete: () => { m.hidden = true; lock(false); } });
  });
}

/* ---------------- Home hero ---------------- */
function hero() {
  const el = $('[data-hero]');
  if (!el) return null;
  const canvas = $('[data-particles]', el);
  const glyphs = $$('.hero-display .g', el);
  const title = $('[data-hero-title]', el);
  const fades = $$('[data-hero-fade]', el);
  let particles = null;
  let started = false;

  const startParticles = () => {
    if (!particles || !started) return;
    if (reduced) { particles.uniforms.uIntro.value = 1; particles.render(); return; }
    gsap.to(particles.uniforms.uIntro, { value: 1, duration: 3, ease: 'power3.out' });
  };
  if (canvas)
    import('./particles.js').then(async ({ initParticles }) => {
      particles = await initParticles(canvas, { reduced });
      if (!particles) {
        // No WebGL (or the maps failed): show the authentic portrait, still, in the same place.
        const still = new Image();
        still.className = 'hero-static';
        still.src = PORTRAIT.staticImage;
        still.alt = '';
        still.setAttribute('aria-hidden', 'true');
        canvas.replaceWith(still);
        return;
      }
      startParticles();
      ScrollTrigger.create({
        trigger: el,
        start: 'top top',
        end: 'bottom top',
        scrub: true,
        onUpdate: (self) => (particles.uniforms.uGrid.value = self.progress),
      });
    });

  // The court drifts with restrained depth as the hero scrolls away, and fades before the ivory section.
  const heritage = $('[data-heritage]', el);
  if (heritage && !reduced)
    gsap.to(heritage, { yPercent: HERITAGE.hero.parallax, opacity: 0, ease: 'none', scrollTrigger: { trigger: el, start: 'top top', end: 'bottom top', scrub: true } });

  const split = SplitText.create(title, { type: 'lines', mask: 'lines', linesClass: 'split-line' });
  gsap.set([title, ...fades, $('.hero-display', el)], { visibility: 'visible' });
  if (reduced) return () => { started = true; startParticles(); };
  gsap.set(split.lines, { yPercent: 110 });
  gsap.set(glyphs, { yPercent: 110 });
  gsap.set(fades, { opacity: 0, y: 24 });

  // Scroll: the letters ride a gentle wave out from the centre (never clipped), the copy lifts away
  // and the particles fall into the grid.
  gsap.fromTo(glyphs, { yPercent: 0 }, { yPercent: 22, immediateRender: false, ease: 'sine.inOut', stagger: { amount: 0.8, from: 'center' }, scrollTrigger: { trigger: el, start: 'top top', end: 'bottom top', scrub: true } });
  gsap.to([title, $('.hero-bottom', el)], { y: -80, opacity: 0, ease: 'none', scrollTrigger: { trigger: el, start: 'top top', end: '70% top', scrub: true } });

  return () => {
    started = true;
    startParticles();
    gsap
      .timeline()
      .to(split.lines, { yPercent: 0, duration: 1.3, ease: 'expo.out', stagger: 0.1 }, 0.1)
      .to(glyphs, { yPercent: 0, duration: 1.5, ease: 'expo.out', stagger: 0.035 }, 0.3)
      .add(() => $('.hero-name', el).classList.add('is-open'))
      .to(fades, { opacity: 1, y: 0, duration: 1, ease: 'expo.out', stagger: 0.08 }, 0.7);
  };
}

/* ---------------- Text ---------------- */
function splits() {
  $$('[data-split]').forEach((el) => {
    gsap.set(el, { visibility: 'visible' });
    if (reduced) return;
    SplitText.create(el, {
      type: 'lines',
      mask: 'lines',
      linesClass: 'split-line',
      autoSplit: true,
      onSplit: (s) => gsap.from(s.lines, { yPercent: 110, duration: 1.2, ease: 'expo.out', stagger: 0.09, scrollTrigger: { trigger: el, start: 'top 88%', once: true } }),
    });
  });
}
function chars() {
  return $$('[data-chars]').map((el) => {
    gsap.set(el, { visibility: 'visible' });
    if (reduced) return () => {};
    const s = SplitText.create(el, { type: 'words,chars', mask: 'words', charsClass: 'ch' });
    gsap.set(s.chars, { yPercent: 115, rotation: 6 });
    return () => gsap.to(s.chars, { yPercent: 0, rotation: 0, duration: 1.2, ease: 'expo.out', stagger: 0.018 });
  });
}
function redact() {
  $$('[data-redact]').forEach((el) => {
    if (reduced) return;
    SplitText.create(el, {
      type: 'lines',
      linesClass: 'rd-line',
      autoSplit: true,
      onSplit: (s) => {
        const bars = s.lines.map((l) => {
          const b = document.createElement('span');
          b.className = 'rd-bar';
          l.appendChild(b);
          return b;
        });
        return gsap.to(bars, { scaleX: 0, ease: 'none', stagger: 0.35, scrollTrigger: { trigger: el, start: 'top 80%', end: 'bottom 42%', scrub: 0.6 } });
      },
    });
  });
}
function reveals() {
  const items = $$('[data-reveal]');
  gsap.set([...items, ...$$('[data-rise]')], { visibility: 'visible' });
  if (reduced || !items.length) return;
  gsap.set(items, { opacity: 0, y: 34 });
  ScrollTrigger.batch(items, { start: 'top 90%', once: true, onEnter: (b) => gsap.to(b, { opacity: 1, y: 0, duration: 1.1, ease: 'expo.out', stagger: 0.08 }) });
  const rise = $$('[data-rise]');
  if (!rise.length) return;
  gsap.set(rise, { visibility: 'visible' });
  gsap.set(rise, { opacity: 0, y: 70 });
  ScrollTrigger.batch(rise, { start: 'top 92%', once: true, onEnter: (b) => gsap.to(b, { opacity: 1, y: 0, duration: 1.2, ease: 'expo.out', stagger: 0.1 }) });
}
function odometers() {
  $$('[data-odometer]').forEach((el) => {
    const target = el.dataset.odometer;
    if (reduced) return;
    el.textContent = '';
    el.classList.add('odo');
    el.setAttribute('aria-label', target);
    const cols = [...target].map((d) => {
      const col = document.createElement('span');
      col.className = 'odo-col';
      const seq = [...'0123456789', ...Array.from({ length: +d + 1 }, (_, i) => i)];
      col.innerHTML = seq.map((n) => `<span aria-hidden="true">${n}</span>`).join('');
      el.appendChild(col);
      return [col, seq.length];
    });
    ScrollTrigger.create({
      trigger: el,
      start: 'top 90%',
      once: true,
      onEnter: () => cols.forEach(([col, len], i) => gsap.to(col, { yPercent: (-(len - 1) / len) * 100, duration: 2.2 + i * 0.3, ease: 'expo.inOut' })),
    });
  });
}

/* ---------------- Sections ---------------- */
function marquee() {
  const track = $('[data-marquee]');
  if (!track || reduced) return;
  const tw = gsap.to(track, { xPercent: -50, ease: 'none', duration: 34, repeat: -1 });
  let dir = 1;
  ScrollTrigger.create({
    trigger: track,
    start: 'top bottom',
    end: 'bottom top',
    onUpdate: (self) => {
      dir = self.direction;
      const boost = Math.min(Math.abs(self.getVelocity()) / 250, 7);
      gsap.to(tw, { timeScale: dir * (1 + boost), duration: 0.2, overwrite: true, onComplete: () => gsap.to(tw, { timeScale: dir, duration: 1.4, ease: 'power2.out' }) });
    },
  });
}
function blinds() {
  $$('[data-blinds]').forEach((el) => {
    if (reduced) return;
    const N = 6;
    const bars = Array.from({ length: N }, (_, i) => {
      const b = document.createElement('span');
      b.className = 'blind';
      b.style.top = `${(i * 100) / N}%`;
      b.style.height = `${100 / N + 0.5}%`;
      el.appendChild(b);
      return b;
    });
    gsap.to(bars, {
      scaleY: 0,
      duration: 1.1,
      ease: 'expo.inOut',
      stagger: 0.07,
      scrollTrigger: { trigger: el, start: 'top 82%', once: true },
      onComplete: () => bars.forEach((b) => b.remove()),
    });
    const im = $('img', el);
    if (im) gsap.from(im, { scale: 1.25, duration: 1.8, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 82%', once: true }, clearProps: 'transform' });
  });
}
function pillarsIn() {
  const row = $('[data-pillars]');
  if (!row || reduced) return;
  gsap.from($$('.pl', row), { y: 120, opacity: 0, duration: 1.3, ease: 'expo.out', stagger: 0.12, scrollTrigger: { trigger: row, start: 'top 85%', once: true } });
}
function ledgerRows() {
  $$('[data-ledger-row]').forEach((row) => {
    if (reduced) return;
    const tl = gsap.timeline({ scrollTrigger: { trigger: row, start: 'top 88%', once: true } });
    tl.fromTo(row, { '--draw': 0 }, { '--draw': 1, duration: 1.4, ease: 'expo.inOut' })
      .from($$('.lg-n, .lg-name, .lg-text, .lg-ic', row), { x: -40, opacity: 0, duration: 1, ease: 'expo.out', stagger: 0.07 }, 0.2);
  });
}
function drum() {
  const pin = $('[data-drum]');
  if (!pin) return;
  const d = $('.drum', pin);
  const cards = $$('.drum-card', d);
  const bar = $('.drum-progress i', pin);
  mm.add('(min-width: 901px) and (prefers-reduced-motion: no-preference)', () => {
    const n = cards.length;
    const step = 360 / n;
    // Radius follows the card width, which follows the window height.
    const place = () => {
      const R = Math.round(d.offsetWidth / (2 * Math.tan(Math.PI / n))) + 40;
      gsap.set(d, { transformOrigin: `50% 50% ${-R}px` });
      cards.forEach((c, i) => gsap.set(c, { rotationY: i * step, transformOrigin: `50% 50% ${-R}px` }));
    };
    place();
    ScrollTrigger.addEventListener('refreshInit', place);
    const shade = () => {
      const rot = gsap.getProperty(d, 'rotationY');
      cards.forEach((c, i) => {
        let a = (((i * step + rot) % 360) + 540) % 360 - 180;
        a = Math.abs(a);
        c.style.opacity = String(Math.max(0, 1 - a / 80));
        c.style.filter = a > 12 ? `blur(${Math.min(3, a / 25).toFixed(1)}px)` : 'none';
      });
    };
    shade();
    // Rest on each card, then turn briskly to the next, so a card always faces the reader.
    const tw = gsap.timeline({
      onUpdate: shade,
      scrollTrigger: { trigger: pin, start: 'top top', end: `+=${n * 60}%`, pin: true, scrub: 0.8, onUpdate: (s) => bar && gsap.set(bar, { scaleX: s.progress }) },
    });
    tw.to({}, { duration: 0.6 });
    for (let i = 1; i < n; i++) tw.to(d, { rotationY: -i * step, duration: 0.5, ease: 'power2.inOut' }).to({}, { duration: 0.9 });
    // The court behind the cards drifts slowly across the whole pin, like a camera easing past it.
    const bg = $('.drum-bg img', pin);
    if (bg) tw.fromTo(bg, { scale: 1.14, xPercent: 2 }, { scale: 1.04, xPercent: -2, ease: 'none', duration: tw.duration() }, 0);
    return () => {
      ScrollTrigger.removeEventListener('refreshInit', place);
      tw.scrollTrigger?.kill();
      tw.kill();
      gsap.set([d, ...cards, ...$$('.drum-bg img', pin)], { clearProps: 'all' });
      cards.forEach((c) => (c.style.filter = c.style.opacity = ''));
    };
  });
}
function focusRows() {
  mm.add('(min-width: 901px) and (prefers-reduced-motion: no-preference)', () => {
    const triggers = $$('[data-focus]').map((row) => ScrollTrigger.create({ trigger: row, start: 'top 68%', end: 'bottom 32%', toggleClass: 'is-focus' }));
    return () => triggers.forEach((t) => t.kill());
  });
}
function hoverLists() {
  if (!fine) return;
  $$('[data-hover-list]').forEach((list) => {
    const card = $('.hover-card', list);
    if (!card) return;
    const im = $('img', card);
    const xTo = gsap.quickTo(card, 'x', { duration: 0.6, ease: 'power3' });
    const yTo = gsap.quickTo(card, 'y', { duration: 0.6, ease: 'power3' });
    const rTo = gsap.quickTo(card, 'rotation', { duration: 0.8, ease: 'power3' });
    let lastX = 0;
    list.addEventListener('mousemove', (e) => {
      const r = list.getBoundingClientRect();
      const x = e.clientX - r.left - card.offsetWidth / 2;
      xTo(x);
      yTo(e.clientY - r.top - card.offsetHeight / 2);
      rTo(gsap.utils.clamp(-8, 8, (e.clientX - lastX) * 0.6));
      lastX = e.clientX;
    });
    $$('[data-hover-img]', list).forEach((row) => {
      const src = row.dataset.hoverImg;
      new Image().src = src;
      row.addEventListener('mouseenter', () => {
        if (!im.src.endsWith(src)) im.src = src;
        gsap.to(card, { opacity: 1, scale: 1, duration: 0.5, ease: 'expo.out', overwrite: 'auto' });
      });
    });
    list.addEventListener('mouseleave', () => gsap.to(card, { opacity: 0, scale: 0.85, duration: 0.4, ease: 'power2.out', overwrite: 'auto' }));
    gsap.set(card, { scale: 0.85 });
  });
}
function accordions() {
  $$('[data-accordion]').forEach((acc) => {
    const items = $$('.faq-item', acc);
    const close = (it) => {
      it.classList.remove('is-open');
      $('.faq-q', it).setAttribute('aria-expanded', 'false');
      gsap.to($('.faq-a', it), { height: 0, duration: 0.6, ease: 'expo.inOut', onComplete: () => ScrollTrigger.refresh() });
    };
    items.forEach((it) => {
      $('.faq-q', it).addEventListener('click', () => {
        const open = !it.classList.contains('is-open');
        items.forEach((o) => o !== it && o.classList.contains('is-open') && close(o));
        if (!open) return close(it);
        it.classList.add('is-open');
        $('.faq-q', it).setAttribute('aria-expanded', 'true');
        gsap.to($('.faq-a', it), { height: 'auto', duration: 0.7, ease: 'expo.inOut', onComplete: () => ScrollTrigger.refresh() });
      });
    });
  });
}
function progressLists() {
  // About page: vertical line; service pages: horizontal on desktop, vertical on mobile.
  $$('[data-progress-list], [data-steps]').forEach((list) => {
    const line = $('.pr-line i, .st4-line i', list);
    const items = $$('.pr-item, .st4-item', list);
    mm.add({ desk: '(min-width: 901px)', mob: '(max-width: 900px)' }, (ctx) => {
      const horizontal = list.matches('[data-steps]') && ctx.conditions.desk;
      gsap.set(line, { scaleX: horizontal ? 0 : 1, scaleY: horizontal ? 1 : 0 });
      const st = ScrollTrigger.create({
        trigger: list,
        start: horizontal ? 'top 75%' : 'top 70%',
        end: horizontal ? 'bottom 55%' : 'bottom 55%',
        scrub: 0.5,
        onUpdate: (s) => {
          gsap.set(line, horizontal ? { scaleX: s.progress } : { scaleY: s.progress });
          items.forEach((it, i) => it.classList.toggle('is-on', s.progress >= i / items.length + 0.02));
        },
      });
      return () => st.kill();
    });
  });
}
function clipReveals() {
  $$('[data-clip-reveal]').forEach((el) => {
    if (reduced) return;
    gsap.fromTo(el, { clipPath: 'inset(100% 0% 0% 0% round 22px)' }, { clipPath: 'inset(0% 0% 0% 0% round 22px)', duration: 1.5, ease: 'expo.inOut', scrollTrigger: { trigger: el, start: 'top 90%', once: true } });
  });
  $$('[data-parallax]').forEach((el) => {
    if (reduced) return;
    gsap.fromTo(el, { yPercent: -7 }, { yPercent: 7, ease: 'none', scrollTrigger: { trigger: el.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } });
  });
}
function rings() {
  const r = $('[data-rings]');
  if (!r || reduced) return;
  gsap
    .timeline({ scrollTrigger: { trigger: r, start: 'top 85%', end: 'center 50%', scrub: 0.8 } })
    .from($('.r1', r), { y: -70, opacity: 0.2 }, 0)
    .from($('.r2', r), { x: -80, y: 50, opacity: 0.2 }, 0)
    .from($('.r3', r), { x: 80, y: 50, opacity: 0.2 }, 0)
    .from($('.ring-core', r), { scale: 0, transformOrigin: '50% 50%', opacity: 0 }, 0.4);
}
function toc() {
  const t = $('[data-toc]');
  if (!t) return;
  const links = $$('a', t);
  const bar = $('[data-toc-bar]', t);
  const prose = $('.prose');
  ScrollTrigger.create({ trigger: prose, start: 'top 40%', end: 'bottom 60%', onUpdate: (s) => gsap.set(bar, { scaleY: s.progress }) });
  links.forEach((a) => {
    const sec = $(a.getAttribute('href'));
    if (!sec) return;
    ScrollTrigger.create({
      trigger: sec,
      start: 'top 45%',
      end: 'bottom 45%',
      onToggle: (s) => s.isActive && links.forEach((l) => l.classList.toggle('is-active', l === a)),
    });
  });
}
function footerLetters() {
  const big = $('[data-letters]');
  if (!big) return;
  const s = SplitText.create(big, { type: 'chars', charsClass: 'lt' });
  if (reduced || !fine) return;
  const setters = s.chars.map((c) => ({ c, y: gsap.quickTo(c, 'yPercent', { duration: 0.6, ease: 'power3' }), sy: gsap.quickTo(c, 'scaleY', { duration: 0.6, ease: 'power3' }) }));
  const zone = big.closest('.ft-cta');
  zone.addEventListener('mousemove', (e) => {
    setters.forEach(({ c, y, sy }) => {
      const r = c.getBoundingClientRect();
      const d = Math.abs(e.clientX - (r.left + r.width / 2));
      const f = Math.max(0, 1 - d / 260);
      y(-f * 12);
      sy(1 + f * 0.18);
    });
  });
  zone.addEventListener('mouseleave', () => setters.forEach(({ y, sy }) => (y(0), sy(1))));
}
function magnetic() {
  if (!fine || reduced) return;
  $$('[data-magnetic]').forEach((el) => {
    const xTo = gsap.quickTo(el, 'x', { duration: 0.5, ease: 'power3' });
    const yTo = gsap.quickTo(el, 'y', { duration: 0.5, ease: 'power3' });
    el.addEventListener('mousemove', (e) => {
      const r = el.getBoundingClientRect();
      xTo((e.clientX - r.left - r.width / 2) * 0.25);
      yTo((e.clientY - r.top - r.height / 2) * 0.35);
    });
    el.addEventListener('mouseleave', () => (xTo(0), yTo(0)));
  });
}
function gridLines() {
  if (reduced) return;
  gsap.from('.grid-lines i', { scaleY: 0, duration: 1.8, ease: 'expo.inOut', stagger: 0.08 });
}
function forms() {
  $$('[data-form]').forEach((f) => {
    const status = $('[data-form-status]', f);
    const { endpoint, email } = f.dataset;
    f.addEventListener('submit', async (e) => {
      e.preventDefault();
      const missing = $$('[required]', f).filter((i) => !i.value.trim());
      if (missing.length) {
        status.textContent = 'Please fill in your name, email and a short description of the matter.';
        missing[0].focus();
        return;
      }
      if (!endpoint) {
        status.textContent = email
          ? `Thank you. The online form is being connected; for now, please write to ${email}.`
          : 'Thank you. The online form is being connected and will be available shortly.';
        return;
      }
      status.textContent = 'Sending…';
      try {
        const res = await fetch(endpoint, { method: 'POST', body: new FormData(f), headers: { Accept: 'application/json' } });
        if (!res.ok) throw new Error(res.statusText);
        f.reset();
        status.textContent = 'Thank you. The chambers will be in touch shortly.';
      } catch {
        status.textContent = 'Something went wrong. Please try again in a moment.';
      }
    });
  });
}

function deck() {
  const sec = $('[data-deck]');
  if (!sec) return;
  const track = $('.deck-track', sec);
  const slides = $$('.slide', sec);
  const now = $('[data-deck-now]', sec);
  const bar = $('.deck-bar i', sec);
  mm.add('(min-width: 901px) and (prefers-reduced-motion: no-preference)', () => {
    const dist = () => track.scrollWidth - innerWidth;
    const tw = gsap.to(track, {
      x: () => -dist(),
      ease: 'none',
      scrollTrigger: {
        trigger: sec,
        start: 'top top',
        end: () => `+=${dist()}`,
        pin: true,
        scrub: 1,
        invalidateOnRefresh: true,
        onUpdate: (s) => {
          gsap.set(bar, { scaleX: s.progress });
          const k = Math.min(slides.length - 1, Math.round(s.progress * (slides.length - 1)));
          now.textContent = String(k + 1).padStart(2, '0');
          slides.forEach((sl, j) => sl.classList.toggle('is-active', j === k));
        },
      },
    });
    slides[0].classList.add('is-active');
    return () => {
      tw.scrollTrigger?.kill();
      tw.kill();
      gsap.set(track, { clearProps: 'all' });
    };
  });
  mm.add('(max-width: 900px), (prefers-reduced-motion: reduce)', () => slides.forEach((sl) => sl.classList.add('is-active')));
}

/* ---------------- Boot ---------------- */
async function boot() {
  const entering = Promise.all([loader(), arrive()]);
  bindLeave();
  bindHeader();
  bindMarks();
  const playHero = hero();
  await Promise.race([document.fonts.ready, new Promise((r) => setTimeout(r, 2500))]);
  const playChars = chars();
  splits();
  redact();
  reveals();
  odometers();
  marquee();
  blinds();
  pillarsIn();
  ledgerRows();
  drum();
  deck();
  focusRows();
  hoverLists();
  accordions();
  progressLists();
  clipReveals();
  rings();
  toc();
  footerLetters();
  magnetic();
  forms();
  ScrollTrigger.refresh();
  await entering;
  headerUpdate();
  setTimeout(headerUpdate, 1300); // after the loader or curtain has fully cleared
  gridLines();
  playHero?.();
  playChars.forEach((p) => p());
  disclaimer();
}
boot();
// Safety net: never leave content hidden if something above fails.
setTimeout(() => html.classList.add('is-ready'), 5000);
