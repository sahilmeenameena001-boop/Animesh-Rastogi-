// Generates every HTML page from src/content.mjs and BLOG/*.md, and writes pages.json for Vite.
// Run with `npm run pages` (also runs automatically before `npm run dev` and `npm run build`).
import { mkdirSync, writeFileSync, rmSync, existsSync, readdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { site, forums, pillars, mission, advantages, homeFaqs, blogMeta, credits, series } from '../src/content.mjs';
import { AR_SERIF, AR_SERIF_CUTS, AR_PEAK, AR_LINES, DISPLAY, DISPLAY_VIEWBOX, WORDMARK, WORDMARK_VIEWBOX, CHAMBERS, CHAMBERS_VIEWBOX } from '../src/marks.js';
import { loadArticles } from './blog.mjs';

const ROOT = join(import.meta.dirname, '..');
const articles = loadArticles(join(ROOT, 'BLOG'), blogMeta);
const YEAR = new Date().getFullYear();
const FONTS = 'https://api.fontshare.com/v2/css?f[]=general-sans@300,400,500,600&f[]=recia@300,400,500,600,301,401&display=swap';

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const img = (name, alt = '', extra = '') => `<img src="/images/${name}.webp" alt="${esc(alt)}" loading="lazy" decoding="async"${extra}>`;
let uid = 0;

/* ---------- marks and lettering ---------- */
const cutsMask = (id) =>
  `<defs><mask id="${id}" maskUnits="userSpaceOnUse" x="-20" y="-20" width="100" height="100"><rect x="-20" y="-20" width="100" height="100" fill="#fff"/><path fill="#000" d="${AR_SERIF_CUTS}"/></mask></defs>`;
// A morphing mark: starts as the peak; JS cycles it through the three directions.
const mark = (cls = '') => {
  const id = `cuts-${++uid}`;
  return `<svg class="mark ${cls}" viewBox="0 0 60 60" aria-hidden="true" data-mark data-mask="${id}">${cutsMask(id)}<path class="mark-path" d="${AR_PEAK}"/></svg>`;
};
const staticMark = (d, cls = '') => `<svg class="mark ${cls}" viewBox="0 0 60 60" aria-hidden="true"><path d="${d}"/></svg>`;
const serifMark = (cls = '') => {
  const id = `cuts-${++uid}`;
  return `<svg class="mark ${cls}" viewBox="0 0 60 60" aria-hidden="true">${cutsMask(id)}<path mask="url(#${id})" d="${AR_SERIF}"/></svg>`;
};
const glyphSvg = (vb, paths, cls, label) =>
  `<svg class="${cls}" viewBox="${vb}" role="img" aria-label="${esc(label)}">${paths.map((d) => `<path class="g" d="${d}"/>`).join('')}</svg>`;
const wordmark = () =>
  `<span class="wordmark">${glyphSvg(CHAMBERS_VIEWBOX, CHAMBERS, 'wm-chambers', 'Chambers of')}${glyphSvg(WORDMARK_VIEWBOX, WORDMARK, 'wm-name', site.name)}</span>`;
const displayName = (cls = '') => glyphSvg(DISPLAY_VIEWBOX, DISPLAY, `display-name ${cls}`, site.name);

const arrow = `<svg class="ic-arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>`;
const plus = `<svg class="ic-plus" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>`;
const roll = (t) => `<span class="roll"><span>${t}</span><span aria-hidden="true">${t}</span></span>`;
const btn = (href, label, variant = 'solid') => `<a class="btn btn-${variant}" href="${href}" data-magnetic>${roll(label)}<span class="btn-ic">${arrow}</span></a>`;
const eyebrow = (text, n) => `<p class="eyebrow">${n ? `<span class="eb-n">§ ${n}</span>` : ''}<span class="eb-t">${text}</span></p>`;
const stat = (num, suf, label) =>
  `<div class="stat"><p class="stat-num"><span data-odometer="${num}">${num}</span><span class="stat-suf">${suf}</span></p><p class="stat-label">${label}</p></div>`;

const NAV = [
  ['/', 'Home'],
  ['/about/', 'About'],
  ['/services/', 'Services'],
  ['/series/', 'Series'],
  ['/insights/', 'Insights'],
  ['/contact/', 'Contact'],
];
const ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI'];

/* ---------- legal procedures are written as proper nouns ---------- */
// Longest phrases first, so "Civil and Criminal Appeals" wins over "Criminal Appeals".
const PROCEDURES = [
  'civil and criminal writ petitions', 'civil and criminal appeals', 'cheque dishonour complaints', 'civil miscellaneous petitions',
  'special leave petitions', 'special leave petition', 'writ petitions', 'writ petition', 'transfer petitions', 'transfer petition',
  'review petitions', 'review petition', 'quashing petitions', 'quashing petition', 'quashing applications', 'criminal petitions',
  'miscellaneous petitions', 'criminal miscellaneous matters', 'criminal miscellaneous applications',
  'civil suits', 'civil suit', 'recovery suits', 'original suits', 'original applications', 'first appeals', 'criminal appeals', 'civil appeals',
  'commercial appeals', 'appellate challenges', 'appellate challenge', 'admission hearings', 'admission hearing', 'interim relief',
  'suspension of sentence', 'grant of leave', 'counter-affidavits', 'criminal complaints', 'complaint cases', 'criminal trials',
  'cheque dishonour', 'demand notice', 'legal demand notice', 'bail', 'injunctions', 'arbitration', 'mediation',
  'divorce', 'judicial separation', 'legal separation', 'child custody', 'maintenance', 'domestic violence',
  'incorporation', 'insolvency', 'gst registration', 'gst returns', 'gst notices', 'income tax returns', 'statutory audits', 'internal audits',
  'tax audits', 'business valuation', 'financial due diligence', 'virtual cfo',
].sort((a, b) => b.length - a.length);
const SMALL = new Set(['and', 'of', 'in', 'the', 'to', 'for', 'on', 'under']);
const proper = (m) =>
  m.replace(/[A-Za-z]+/g, (w, i) => (i > 0 && SMALL.has(w.toLowerCase()) ? w.toLowerCase() : w === w.toUpperCase() && w.length > 1 ? w : w[0].toUpperCase() + w.slice(1)));
const PROC_RE = new RegExp(String.raw`(?<![\w-])(` + PROCEDURES.map((p) => p.replace(/-/g, String.raw`\-`).replace(/ /g, String.raw`\s+`)).join('|') + String.raw`)(?![\w-])`, 'gi');
// Applies to visible text in <body> only: never to tags, attributes, scripts or SVG.
function capitaliseProcedures(html) {
  const at = html.indexOf('<body');
  let skip = 0;
  const body = html.slice(at).split(/(<[^>]+>)/).map((part) => {
    if (part.startsWith('<')) {
      if (/^<(script|style|svg)\b/i.test(part) && !part.endsWith('/>')) skip++;
      else if (/^<\/(script|style|svg)>/i.test(part)) skip = Math.max(0, skip - 1);
      return part;
    }
    return skip ? part : part.replace(PROC_RE, proper);
  });
  return html.slice(0, at) + body.join('');
}

/* ---------- shared chrome ---------- */
function head({ title, description, path }) {
  return `<!doctype html>
<html lang="en-IN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<meta name="theme-color" content="#172c29">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:type" content="website">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://api.fontshare.com">
<link rel="preconnect" href="https://cdn.fontshare.com" crossorigin>
<link rel="stylesheet" href="${FONTS}">
<script>(function(d){d.classList.add('js');try{var s=sessionStorage;if(!s.getItem('ar-loaded'))d.classList.add('first-visit');if(s.getItem('ar-leave'))d.classList.add('arriving');}catch(e){}})(document.documentElement)</script>
<script type="module" src="/src/main.js"></script>
</head>`;
}

const chrome = () => `
<div class="loader" aria-hidden="true">
  <div class="ld-mark"><svg viewBox="0 0 60 60">${cutsMask('ld-cuts')}<path class="ld-path" mask="url(#ld-cuts)" d="${AR_SERIF}"/></svg></div>
  <div class="ld-foot">
    <span class="ld-name">${esc(site.firm)}</span>
    <span class="ld-count"><span data-ld-count>000</span></span>
  </div>
  <div class="ld-bar"><i></i></div>
</div>
<div class="curtain" aria-hidden="true"><svg class="curtain-mark" viewBox="0 0 60 60"><path d="${AR_PEAK}"/></svg></div>
<div class="grid-lines" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></div>`;

function header(path) {
  const on = (href) => (href === '/' ? path === '/' : path.startsWith(href));
  return `
<header class="header" data-header>
  <div class="header-inner">
    <a class="brand" href="/" aria-label="${esc(site.firm)}, home">${mark('brand-mark')}${wordmark()}</a>
    <nav class="nav" aria-label="Main">
      ${NAV.map(([href, label]) => `<a href="${href}"${on(href) ? ' aria-current="page"' : ''}>${roll(label)}</a>`).join('')}
    </nav>
    <a class="btn btn-small header-cta" href="/contact/" data-magnetic>${roll("Let's talk")}<span class="btn-ic">${arrow}</span></a>
    <button class="burger" type="button" aria-label="Open menu" aria-expanded="false" data-burger><span></span><span></span></button>
  </div>
</header>
<div class="menu" data-menu aria-hidden="true">
  <div class="menu-bg"></div>
  <div class="menu-inner">
    <ol class="menu-links">
      ${NAV.map(([href, label], i) => `<li><a href="${href}"><span class="ml-n">0${i + 1}</span><span class="ml-t">${label}</span></a></li>`).join('')}
    </ol>
    <div class="menu-foot">
      <p>${esc(site.panel)}</p>
      <p>${esc(site.city)}</p>
    </div>
  </div>
</div>`;
}

const disclaimer = () => `
<div class="disclaimer" data-disclaimer role="dialog" aria-modal="true" aria-labelledby="dc-title" hidden>
  <div class="dc-card">
    ${staticMark(AR_PEAK, 'dc-mark')}
    <h2 id="dc-title">Disclaimer</h2>
    <p>The Bar Council of India does not permit advocates to solicit work or advertise. By clicking “I agree”, you confirm that you are seeking information about ${esc(site.firm)} of your own accord, and that there has been no advertisement, solicitation or inducement by the chambers or its members.</p>
    <p>The content of this website is for information only and is not legal advice. Reading it does not create an advocate–client relationship.</p>
    <button class="btn btn-solid" type="button" data-agree>${roll('I agree')}<span class="btn-ic">${arrow}</span></button>
  </div>
</div>`;

function footer() {
  const contact = [
    site.phone && `<a href="tel:${site.phone.replace(/\s/g, '')}">${esc(site.phone)}</a>`,
    site.email && `<a href="mailto:${site.email}">${esc(site.email)}</a>`,
    site.address && `<span>${esc(site.address)}</span>`,
  ].filter(Boolean);
  return `
<footer class="footer" data-dark>
  <div class="wrap">
    <div class="ft-cta">
      ${eyebrow('Begin here')}
      <a class="ft-big" href="/contact/" data-letters aria-label="Let's talk">Let’s talk<span class="ft-dot">.</span></a>
      <p class="ft-note">Tell the chambers about your matter. Every enquiry is read in confidence and answered with a clear next step.</p>
    </div>
    <div class="ft-grid">
      <div class="ft-brand">
        <a class="brand brand-light" href="/" aria-label="${esc(site.firm)}, home">${mark('brand-mark')}${wordmark()}</a>
        <p class="ft-quote">“Where legal mastery meets financial precision.”</p>
      </div>
      <div class="ft-col">
        <p class="ft-h">Chambers</p>
        ${NAV.map(([href, label]) => `<a href="${href}">${roll(label)}</a>`).join('')}
      </div>
      <div class="ft-col">
        <p class="ft-h">Services</p>
        ${pillars.map((p) => `<a href="/services/${p.slug}/">${roll(p.title)}</a>`).join('')}
      </div>
      <div class="ft-col">
        <p class="ft-h">Reach</p>
        ${contact.length ? contact.join('') : `<span>${esc(site.city)}</span><a href="/contact/">${roll('Schedule a consultation')}</a>`}
        ${site.linkedin ? `<a href="${site.linkedin}" target="_blank" rel="noopener">${roll('LinkedIn')}</a>` : ''}
      </div>
    </div>
    <div class="ft-bottom">
      <p>© ${YEAR} ${esc(site.firm)}. All rights reserved.</p>
      <p>As per the rules of the Bar Council of India, this website is for information only and does not seek to advertise or solicit work.</p>
      <p class="credits">${[...credits.map(([what, who, src, lic, licUrl]) => `${what}: <a href="${src}" target="_blank" rel="noopener">${who}</a>, <a href="${licUrl}" target="_blank" rel="noopener">${lic}</a>`), 'Other photographs: CC0'].join(' · ')}</p>
    </div>
  </div>
  <div class="ft-name" aria-hidden="true">${displayName('ft-display')}</div>
</footer>`;
}

function page({ path, title, description, body, cls = '' }) {
  return capitaliseProcedures(`${head({ title, description, path })}
<body class="${cls}">
<a class="skip" href="#main">Skip to content</a>
${chrome()}
${header(path)}
<main id="main">
${body}
</main>
${footer()}
${disclaimer()}
</body>
</html>
`);
}

/* ---------- reusable sections ---------- */
const faqList = (faqs) => `
<div class="faq-list" data-accordion>
  ${faqs
    .map(
      ([q, a], i) => `
  <div class="faq-item">
    <button class="faq-q" type="button" aria-expanded="false"><span class="faq-n">${String(i + 1).padStart(2, '0')}</span><span class="faq-t">${q}</span>${plus}</button>
    <div class="faq-a"><div><p>${a}</p></div></div>
  </div>`
    )
    .join('')}
</div>`;

const faqSection = (faqs, n, title = 'Common <em>questions</em>') => `
<section class="section faq">
  <div class="wrap faq-grid">
    <div class="faq-head">
      ${eyebrow('Frequently asked', n)}
      <h2 data-split>${title}</h2>
      <p class="muted" data-reveal>Short answers to start with. Every matter is different, so treat these as general information.</p>
    </div>
    ${faqList(faqs)}
  </div>
</section>`;

const ledger = (n) => `
<section class="section ledger" data-dark>
  <div class="wrap">
    <div class="sec-head">
      ${eyebrow('Forums', n)}
      <h2 data-split>Three forums. <em>One standard of preparation.</em></h2>
    </div>
    <div class="lg-table">
      ${forums
        .map(
          ([name, text], i) => `
      <div class="lg-row" data-ledger-row>
        <span class="lg-n">${ROMAN[i]}</span>
        <h3 class="lg-name">${name}</h3>
        <p class="lg-text">${text}</p>
        <span class="lg-ic">${arrow}</span>
      </div>`
        )
        .join('')}
    </div>
    <div class="lg-stats">
      ${stat(15, '+', 'Years of combined experience')}
      ${stat(3, '', 'Forums, from district court to apex court')}
      ${stat(3, '', 'Practice pillars under one brief')}
    </div>
  </div>
</section>`;

const missionSection = (n) => `
<section class="section mission">
  <div class="wrap">
    ${eyebrow('Purpose', n)}
    <div class="ms-list">
      ${mission
        .map(
          ([label, text]) => `
      <div class="ms-row" data-focus>
        <p class="ms-label">${label}</p>
        <p class="ms-text">${text}</p>
      </div>`
        )
        .join('')}
    </div>
  </div>
</section>`;

const hoverCard = `<div class="hover-card" aria-hidden="true"><div class="hc-inner"><img alt="" src="/images/sc-dome.webp"></div></div>`;

const insightRows = (list) => `
<div class="in-list" data-hover-list>
  ${list
    .map(
      (a, i) => `
  <a class="in-row" href="/insights/${a.slug}/" data-hover-img="/images/${a.image}.webp">
    <span class="in-n">${String(i + 1).padStart(2, '0')}</span>
    <span class="in-tag">${a.tags[2] || a.tags[0]}</span>
    <h3 class="in-title">${a.title}</h3>
    <span class="in-meta">${a.read}</span>
    <span class="in-ic">${arrow}</span>
  </a>`
    )
    .join('')}
  ${hoverCard}
</div>`;

const pageHero = ({ kicker, title, text, crumbs = [], aside = '' }) => `
<section class="page-hero" data-dark>
  <div class="ph-mark" aria-hidden="true">${mark('ph-mark-svg')}</div>
  <div class="wrap ph-inner">
    ${crumbs.length ? `<nav class="crumbs" aria-label="Breadcrumb">${crumbs.map(([h, t]) => (h ? `<a href="${h}">${t}</a>` : `<span>${t}</span>`)).join('<i>/</i>')}</nav>` : ''}
    ${eyebrow(kicker)}
    <h1 class="ph-title" data-chars>${title}</h1>
    ${text ? `<p class="ph-text" data-reveal>${text}</p>` : ''}
    ${aside}
  </div>
</section>`;

const portrait = (cls = '', src = 'ar-portrait', alt = `${site.name}, Advocate`) => `
<div class="portrait ${cls}" data-blinds>
  ${img(src, alt)}
</div>`;

const seriesRows = (list = series) => `
<div class="sr-list" data-hover-list>
  ${list
    .map(
      (x) => `
  <a class="sr-row" href="/series/${x.slug}/" data-hover-img="/images/${x.image}.webp">
    <span class="sr-n">${x.n}</span>
    <h3 class="sr-title">${x.title}</h3>
    <p class="sr-tag">${x.tagline}</p>
    <span class="sr-ic">${arrow}</span>
  </a>`
    )
    .join('')}
  ${hoverCard}
</div>`;

/* ---------- pages ---------- */
function home() {
  const body = `
<section class="hero" data-dark data-hero>
  <div class="hero-heritage" aria-hidden="true" data-heritage>
    <img class="hh-photo" src="/images/heritage/bombay-hc.webp" alt="" decoding="async" fetchpriority="low">
  </div>
  <div class="hh-grain" aria-hidden="true"></div>
  <canvas class="hero-canvas" data-particles aria-hidden="true"></canvas>
  <div class="hero-inner wrap">
    <div class="hero-top">
      <p class="hero-kicker" data-hero-fade><span>${site.role}</span><i></i><span>${site.city}</span></p>
      <p class="hero-panel" data-hero-fade>${site.panel}</p>
    </div>
    <h1 class="hero-title" data-hero-title>Championing your cause, <em>shaping the future.</em></h1>
    <div class="hero-bottom">
      <p class="hero-sub" data-hero-fade>${site.sub} Litigation, corporate law and financial advisory, prepared by one team and argued from the District Courts to the Supreme Court of India.</p>
      <div class="hero-ctas" data-hero-fade><a class="link-line" href="/services/">${roll('Explore services')}</a></div>
    </div>
    <div class="hero-name">${displayName('hero-display')}</div>
  </div>
  <div class="hero-scroll" aria-hidden="true"><span>Scroll</span><i></i></div>
</section>

<section class="section statement">
  <div class="st-watermark" aria-hidden="true"><img src="/images/heritage/bombay-hc-arcade.webp" alt="" loading="lazy" decoding="async"></div>
  <div class="wrap st-grid">
    <div class="st-side">
      ${eyebrow('The chambers', '01')}
      ${stat(15, '+', 'Years of combined excellence')}
    </div>
    <div class="st-main">
      <h2 class="st-title" data-redact>We don’t just practise law; we engineer solutions.</h2>
      <div class="st-cols">
        <p data-reveal>The chambers operates across the District Courts, the Delhi High Court and the Supreme Court of India, handling matters of national significance as well as deeply personal matters for individuals and families.</p>
        <p data-reveal>Advocates and chartered accountants work from one brief, so the legal answer and the financial answer arrive together, and nothing is lost in a hand-off.</p>
      </div>
      <a class="link-line" href="/about/">${roll('About the chambers')}</a>
    </div>
  </div>
</section>

<section class="values-band" aria-label="Values">
  <div class="vb-track" data-marquee>
    ${[0, 1]
      .map(
        () =>
          `<div class="vb-set">${site.values.map(([v], i) => `<span class="vb-item${i % 2 ? ' outline' : ''}">${v}</span>${staticMark(AR_PEAK, 'vb-mark')}`).join('')}</div>`
      )
      .join('')}
  </div>
</section>

<section class="section pillars">
  <div class="wrap">
    <div class="sec-head split-head">
      <div>${eyebrow('Practice areas', '02')}<h2 data-split>The power of <em>integrated</em> advocacy</h2></div>
      <p class="muted" data-reveal>Three pillars of practice, unified by a single strategic vision: complete legal and financial protection for every client.</p>
    </div>
    <div class="pl-row" data-pillars>
      ${pillars
        .map(
          (p) => `
      <a class="pl" href="/services/${p.slug}/">
        <div class="pl-media" data-blinds>${img(p.image)}</div>
        <div class="pl-body">
          <span class="pl-n">${p.n}</span>
          <h3 class="pl-title">${p.title}</h3>
          <div class="pl-more">
            <p>${p.lead}</p>
            <ul>${p.covers.slice(0, 4).map((c) => `<li>${c}</li>`).join('')}</ul>
            <span class="pl-link">${roll('Explore')} ${arrow}</span>
          </div>
        </div>
      </a>`
        )
        .join('')}
    </div>
  </div>
</section>

${ledger('03')}

<section class="section founder">
  <div class="wrap fd-grid">
    ${portrait('fd-portrait')}
    <div class="fd-text">
      ${eyebrow('Founder', '04')}
      <h2 class="fd-name" data-split>${site.name}</h2>
      <p class="fd-role" data-reveal>${site.panel}<span>Ministry of Law and Justice, Department of Legal Affairs (Judicial Section)</span></p>
      <p data-reveal>As Senior Panel Counsel for the Government of India, ${site.name} represents the Union in litigation handled by the Judicial Section of the Department of Legal Affairs. In private practice, he leads a team of advocates and chartered accountants that combines courtroom work with in-house financial expertise.</p>
      <p data-reveal>His approach is simple: read everything, choose the remedy deliberately, and explain each step in plain language.</p>
      ${btn('/about/', 'Meet the chambers', 'outline')}
    </div>
  </div>
</section>

<section class="section drum-sec">
  <div class="drum-pin" data-drum>
    <div class="drum-bg" aria-hidden="true"><img src="/images/sc-dome-stone.webp" alt="" loading="lazy" decoding="async"></div>
    <div class="wrap drum-head">
      ${eyebrow('Why the chambers', '05')}
      <h2 data-split>Our distinct <em>advantage</em></h2>
      <p class="drum-words">clarity · innovation · responsiveness · integrity</p>
    </div>
    <div class="drum-stage">
      <div class="drum">
        ${advantages
          .map(
            ([t, d], i) => `
        <article class="drum-card">
          <span class="dc-n">${String(i + 1).padStart(2, '0')}</span>
          <h3>${t}</h3>
          <p>${d}</p>
          ${staticMark([AR_PEAK, AR_LINES][i % 2], 'dc-mark')}
        </article>`
          )
          .join('')}
      </div>
    </div>
    <div class="drum-progress" aria-hidden="true"><i></i></div>
  </div>
</section>

${missionSection('06')}

<section class="section insights">
  <div class="wrap">
    <div class="sec-head split-head">
      <div>${eyebrow('Legal insights', '07')}<h2 data-split>From the <em>desk</em></h2></div>
      <a class="link-line" href="/insights/">${roll('All insights')}</a>
    </div>
    ${insightRows(articles)}
  </div>
</section>

<section class="section series-home" data-dark>
  <div class="wrap">
    <div class="sec-head split-head">
      <div>${eyebrow('Knowledge series', '08')}<h2 data-split>Learning, <em>one question at a time</em></h2></div>
      <p class="muted" data-reveal>Five series on the craft behind the case: drafting, courtroom practice, judicial reasoning, advocacy and litigation.</p>
    </div>
    ${seriesRows()}
  </div>
</section>

${faqSection(homeFaqs, '09')}`;
  return page({
    path: '/',
    title: `${site.firm} | Advocate, ${site.city}`,
    description: `${site.firm}: litigation, corporate law and financial advisory in ${site.city}, before the Supreme Court of India, the Delhi High Court and the District Courts.`,
    body,
    cls: 'page-home',
  });
}

function about() {
  const body = `
${pageHero({
  kicker: 'About the chambers',
  title: 'A practice built on <em>integrity</em>, transparency and collaboration.',
  text: `${site.firm} brings litigation, corporate law and financial advisory to one table, for individuals, families and businesses.`,
})}

<section class="section founder founder-about">
  <div class="wrap fd-grid">
    ${portrait('fd-portrait', 'ar-gown', `${site.name} in his advocate's gown`)}
    <div class="fd-text">
      ${eyebrow('Founder', '01')}
      <h2 class="fd-name" data-split>${site.name}</h2>
      <p class="fd-role" data-reveal>${site.panel}<span>Ministry of Law and Justice, Department of Legal Affairs (Judicial Section)</span></p>
      <p data-reveal>${site.name} is an advocate practising in ${site.city}. As Senior Panel Counsel for the Government of India, he represents the Union in litigation handled by the Judicial Section of the Department of Legal Affairs, and brings that experience of government litigation to his private practice.</p>
      <p data-reveal>The chambers operates across the District Courts, the Delhi High Court and the Supreme Court of India, handling matters of national significance as well as deeply personal matters for individuals and families. Advocates and chartered accountants work together on each brief, so that legal strategy and financial consequences are considered at the same time.</p>
      <div class="panel-card" data-reveal>
        ${staticMark(AR_LINES, 'panel-mark')}
        <div><p class="pc-k">Government panel</p><p class="pc-v">${site.panelFull}</p></div>
      </div>
    </div>
  </div>
</section>

<section class="section ab-photos">
  <div class="wrap ab-photo-grid">
    <figure class="ab-photo">
      <div class="ab-photo-media" data-blinds>${img('ar-speaking', `${site.name} addressing a conference at the Taj Mahal, New Delhi`)}</div>
    </figure>
    <div class="ab-photo-text">
      ${eyebrow('Beyond the courtroom')}
      <p class="ab-photo-quote" data-reveal>Addressing a conference at the Taj Mahal, New Delhi.</p>
    </div>
  </div>
</section>

<section class="section values">
  <div class="wrap">
    <div class="sec-head split-head">
      <div>${eyebrow('Values', '02')}<h2 data-split>What the chambers <em>stands on</em></h2></div>
      <p class="muted" data-reveal>Three commitments shape how every matter is run, from the first call to the final order.</p>
    </div>
    <div class="val-grid">
      ${site.values
        .map(
          ([t, d], i) => `
      <article class="val" data-rise>
        <span class="val-n">${ROMAN[i]}</span>
        ${staticMark([AR_PEAK, AR_LINES, AR_PEAK][i], 'val-mark')}
        <h3>${t}</h3>
        <p>${d}</p>
      </article>`
        )
        .join('')}
    </div>
  </div>
</section>

${missionSection('03')}

${ledger('04')}

<section class="section process">
  <div class="wrap pr-grid">
    <div class="pr-head">
      ${eyebrow('How a matter runs', '05')}
      <h2 data-split>From first call to <em>final order</em></h2>
      <p class="muted" data-reveal>A clear sequence, so you always know where your matter stands and what comes next.</p>
    </div>
    <ol class="pr-list" data-progress-list>
      <span class="pr-line" aria-hidden="true"><i></i></span>
      ${[
        ['Consultation', 'A confidential conversation about what happened, what you need and the documents you hold.'],
        ['Strategy', 'Legal and financial options set out side by side, with the risks, costs and likely timelines of each.'],
        ['Execution', 'Drafting, filing and appearances handled by the team, with updates after every date.'],
        ['Follow-through', 'Orders implemented, compliance completed and records handed back in order.'],
      ]
        .map(([t, d], i) => `<li class="pr-item"><span class="pr-dot"></span><span class="pr-n">0${i + 1}</span><h3>${t}</h3><p>${d}</p></li>`)
        .join('')}
    </ol>
  </div>
</section>`;
  return page({ path: '/about/', title: `About | ${site.firm}`, description: `About ${site.firm}: ${site.panelFull}, practising in ${site.city}.`, body });
}

function servicesIndex() {
  const body = `
${pageHero({
  kicker: 'Services & practice areas',
  title: 'Comprehensive legal & <em>financial</em> solutions.',
  text: 'Three integrated practice pillars, structured to address the full range of legal and financial challenges.',
})}

<section class="section rings-sec">
  <div class="wrap rings-grid">
    <div class="rings-text">
      ${eyebrow('The integrated model', '01')}
      <h2 data-split>Three disciplines. <em>One brief.</em></h2>
      <p data-reveal>Most clients do not have a purely legal problem or a purely financial one. A cheque dispute is also a recovery problem; a company formation is also a tax decision; a tax notice can become litigation. The chambers brings the three together from the first meeting.</p>
    </div>
    <div class="rings" data-rings aria-hidden="true">
      <svg viewBox="0 0 400 380">
        <g class="ring r1"><circle cx="200" cy="140" r="110"/><text x="200" y="88">Litigation</text></g>
        <g class="ring r2"><circle cx="140" cy="240" r="110"/><text x="98" y="285">Corporate</text></g>
        <g class="ring r3"><circle cx="260" cy="240" r="110"/><text x="302" y="285">Tax &amp; Advisory</text></g>
        <g class="ring-core"><path transform="translate(182 182) scale(.6)" d="${AR_PEAK}"/></g>
      </svg>
    </div>
  </div>
</section>

<section class="section sv-index">
  <div class="wrap">
    ${eyebrow('Practice pillars', '02')}
    <div class="sv-list" data-hover-list>
      ${pillars
        .map(
          (p) => `
      <a class="sv-row" href="/services/${p.slug}/" data-hover-img="/images/${p.image}.webp">
        <span class="sv-n">${p.n}</span>
        <h2 class="sv-title">${p.title}</h2>
        <p class="sv-lead">${p.lead}</p>
        <span class="sv-ic">${arrow}</span>
      </a>`
        )
        .join('')}
      ${hoverCard}
    </div>
  </div>
</section>

<section class="section principles" data-dark>
  <div class="wrap">
    <div class="sec-head">${eyebrow('Working principles', '03')}<h2 data-split>Speed. Strategy. <em>Secrecy.</em></h2></div>
    <div class="pp-grid">
      ${advantages
        .slice(3)
        .map(([t, d], i) => `<article class="pp" data-rise><span class="pp-n">${ROMAN[i]}</span><h3>${t}</h3><p>${d}</p></article>`)
        .join('')}
    </div>
  </div>
</section>

${faqSection(homeFaqs, '04')}`;
  return page({ path: '/services/', title: `Services | ${site.firm}`, description: `Litigation and dispute resolution, corporate and commercial law, and audit, tax and financial advisory from ${site.firm}.`, body });
}

function servicePage(p) {
  const others = pillars.filter((x) => x !== p);
  const related = articles.filter((a) => (blogMeta[a.slug]?.areas || []).includes(p.slug));
  const body = `
<section class="sv-hero">
  <div class="wrap sv-hero-grid">
    <div class="sv-hero-text">
      <nav class="crumbs" aria-label="Breadcrumb"><a href="/">Home</a><i>/</i><a href="/services/">Services</a><i>/</i><span>${p.short}</span></nav>
      <p class="sv-hero-n">${p.n}</p>
      <h1 class="ph-title" data-chars>${p.title}</h1>
      <p class="ph-text" data-reveal>${p.lead}</p>
      <div class="sv-hero-ctas" data-reveal>${btn('/contact/', 'Schedule a consultation')}</div>
    </div>
    <div class="sv-hero-media" data-clip-reveal><div class="sv-hero-img" data-parallax>${img(p.image, '', ' fetchpriority="high"').replace(' loading="lazy"', '')}</div></div>
  </div>
</section>

<section class="section sv-intro">
  <div class="wrap sv-intro-grid">
    <div>
      ${eyebrow('Overview', '01')}
      ${p.intro.map((t, i) => `<p class="${i ? '' : 'lead'}" data-reveal>${t}</p>`).join('')}
    </div>
    <div class="scope">
      <p class="scope-h">What we cover</p>
      <ul class="scope-list">
        ${p.covers.map((c, i) => `<li data-rise><span>${String(i + 1).padStart(2, '0')}</span><p>${c}</p>${staticMark(AR_PEAK, 'scope-mark')}</li>`).join('')}
      </ul>
    </div>
  </div>
</section>

<section class="section features" data-dark>
  <div class="wrap">
    <div class="sec-head">${eyebrow('Service focus', '02')}<h2 data-split>Where the work <em>makes a difference</em></h2></div>
    <div class="ft3">
      ${p.features.map(([t, d], i) => `<article class="ft3-card" data-rise><span class="ft3-n">${ROMAN[i]}</span><h3>${t}</h3><p>${d}</p><i class="ft3-line"></i></article>`).join('')}
    </div>
  </div>
</section>

<section class="section steps">
  <div class="wrap">
    <div class="sec-head split-head">
      <div>${eyebrow('Process', '03')}<h2 data-split>How it <em>moves</em></h2></div>
      <p class="muted" data-reveal>Each stage is explained before it begins, and you are updated after every step.</p>
    </div>
    <ol class="st4" data-steps>
      <span class="st4-line" aria-hidden="true"><i></i></span>
      ${p.steps.map(([t, d], i) => `<li class="st4-item"><span class="st4-dot"></span><span class="st4-n">0${i + 1}</span><h3>${t}</h3><p>${d}</p></li>`).join('')}
    </ol>
  </div>
</section>

${faqSection(p.faqs, '04')}

${
  related.length
    ? `<section class="section insights insights-related">
  <div class="wrap">
    <div class="sec-head split-head"><div>${eyebrow('Related insights', '05')}<h2 data-split>Read <em>further</em></h2></div><a class="link-line" href="/insights/">${roll('All insights')}</a></div>
    ${insightRows(related)}
  </div>
</section>`
    : ''
}

<section class="section others">
  <div class="wrap">
    ${eyebrow('Other practice areas')}
    <div class="ot-grid">
      ${others
        .map(
          (o) => `
      <a class="ot" href="/services/${o.slug}/">
        <div class="ot-media">${img(o.image)}</div>
        <div class="ot-body"><span class="ot-n">${o.n}</span><h3>${o.title}</h3><span class="ot-ic">${arrow}</span></div>
      </a>`
        )
        .join('')}
    </div>
  </div>
</section>`;
  return page({ path: `/services/${p.slug}/`, title: `${p.title} | ${site.firm}`, description: p.lead, body, cls: 'page-service' });
}

function seriesIndex() {
  const body = `
${pageHero({
  kicker: 'Knowledge series',
  title: 'The craft behind <em>the case</em>.',
  text: `Five series in which ${site.name} explores the practical side of law: how a draft is built, what happens in court, how judges reason and how advocacy changes from one stage to the next.`,
})}

<section class="section series-index">
  <div class="wrap">
    ${eyebrow('Five series', '01')}
    ${seriesRows()}
  </div>
</section>

<section class="section series-why" data-dark>
  <div class="wrap sw-grid">
    <div>${eyebrow('Why these series', '02')}<h2 data-split>Not just what the court said. <em>What we can learn from it.</em></h2></div>
    <div class="sw-text">
      <p data-reveal>Each series takes one practical question at a time, and connects judicial decisions to everyday practice.</p>
      <p data-reveal>Whether you are a law student preparing a first draft or an advocate refining your practice, there is always something worth revisiting.</p>
    </div>
  </div>
</section>`;
  return page({ path: '/series/', title: `Knowledge series | ${site.firm}`, description: `Drafting Essentials, Courtroom Practice, Judicial Insights, Appellate & Trial Advocacy and Civil & Criminal Litigation: series by ${site.name}.`, body });
}

function seriesPage(x, i) {
  const next = series[(i + 1) % series.length];
  const total = String(x.slides.length).padStart(2, '0');
  const body = `
${pageHero({
  kicker: `Series ${x.n}`,
  title: x.title.replace(/(\S+)$/, '<em>$1</em>'),
  text: `${x.tagline} ${x.intro}`,
  crumbs: [['/', 'Home'], ['/series/', 'Series'], ['', x.title]],
})}

<section class="deck-sec" data-deck>
  <div class="deck-head wrap">
    <p class="deck-k">${x.title} · Introduction</p>
    <p class="deck-count"><span data-deck-now>01</span> / ${total}</p>
  </div>
  <div class="deck-track">
    ${x.slides
      .map(
        ([h, lines, list], k) => `
    <article class="slide${k === 2 ? ' slide-reveal' : ''}">
      <span class="slide-n">${String(k + 1).padStart(2, '0')}</span>
      <h2 class="slide-h${h.length > 90 ? ' is-long' : ''}">${h}</h2>
      <div class="slide-body">
        ${lines.map((l, j) => (list && j === 1 ? `<ul>${list.map((li) => `<li>${li}</li>`).join('')}</ul>` : '') + `<p>${l}</p>`).join('')}
      </div>
      ${k === 2 ? staticMark(AR_PEAK, 'slide-mark') : ''}
    </article>`
      )
      .join('')}
  </div>
  <div class="deck-bar wrap" aria-hidden="true"><i></i></div>
</section>

<section class="section topics">
  <div class="wrap tp-grid">
    <div>${eyebrow('What the series covers', '01')}<h2 data-split>One issue. <em>One insight.</em></h2></div>
    <ol class="tp-list">
      ${x.topics.map((t, k) => `<li data-rise><span>${String(k + 1).padStart(2, '0')}</span><p>${t}</p></li>`).join('')}
    </ol>
  </div>
</section>

<section class="section next-post">
  <div class="wrap">
    <a class="np" href="/series/${next.slug}/">
      <span class="np-k">Next series</span>
      <span class="np-t">${next.title}</span>
      <span class="np-ic">${arrow}</span>
    </a>
  </div>
</section>`;
  return page({ path: `/series/${x.slug}/`, title: `${x.title} | ${site.firm}`, description: `${x.title}: ${x.tagline} ${x.intro}`, body, cls: 'page-series' });
}

function blogIndex() {
  const [first, ...rest] = articles;
  const body = `
${pageHero({
  kicker: 'Legal insights',
  title: 'From our <em>desk</em>.',
  text: 'Practical perspectives on law, compliance and financial decisions, written for clients rather than lawyers.',
})}

<section class="section feature-post">
  <div class="wrap">
    <a class="fp" href="/insights/${first.slug}/">
      <div class="fp-media" data-blinds>${img(first.image)}</div>
      <div class="fp-body">
        <p class="fp-tags">${first.tags.filter(Boolean).slice(0, 3).map((t) => `<span>${t}</span>`).join('')}</p>
        <h2 class="fp-title">${first.title}</h2>
        <p class="fp-excerpt">${first.excerpt}</p>
        <span class="link-line">${roll('Read article')}</span>
        <span class="fp-meta">${first.read}</span>
      </div>
    </a>
  </div>
</section>

<section class="section insights">
  <div class="wrap">
    ${eyebrow('More articles', '01')}
    ${insightRows(rest)}
  </div>
</section>`;
  return page({ path: '/insights/', title: `Insights | ${site.firm}`, description: 'Practical perspectives on law, compliance and financial decisions.', body });
}

function articlePage(a, i) {
  const next = articles[(i + 1) % articles.length];
  const toc = [...a.sections.map((s) => [s.id, s.h]), ...(a.faqs.length ? [['faqs', 'Frequently Asked Questions']] : []), ...(a.takeaways.length ? [['key-takeaways', 'Key Takeaways']] : [])];
  const body = `
<section class="art-hero">
  <div class="wrap">
    <nav class="crumbs" aria-label="Breadcrumb"><a href="/">Home</a><i>/</i><a href="/insights/">Insights</a><i>/</i><span>Article</span></nav>
    <p class="art-tags">${a.tags.filter(Boolean).map((t) => `<span>${t}</span>`).join('')}</p>
    <h1 class="art-title" data-chars>${a.title}</h1>
    <p class="art-excerpt" data-reveal>${a.excerpt}</p>
    <p class="art-meta" data-reveal><span>${site.firm}</span><i></i><span>${a.read}</span>${a.years ? `<i></i><span>${a.years}</span>` : ''}</p>
  </div>
</section>
<div class="wrap art-cover" data-clip-reveal><div class="art-cover-img" data-parallax>${img(a.image)}</div></div>

<section class="section art-body">
  <div class="wrap art-grid">
    <aside class="toc" data-toc>
      <p class="toc-h">On this page</p>
      <ol>${toc.map(([id, h]) => `<li><a href="#${id}">${h}</a></li>`).join('')}</ol>
      <span class="toc-bar" aria-hidden="true"><i data-toc-bar></i></span>
    </aside>
    <article class="prose">
      ${a.quote ? `<blockquote class="art-quote">${a.quote}</blockquote>` : ''}
      ${a.sections.map((s) => `<section class="art-sec" id="${s.id}"><h2>${s.h}</h2>${s.html}</section>`).join('')}
      ${a.faqs.length ? `<section class="art-sec" id="faqs"><h2>Frequently Asked Questions</h2>${faqList(a.faqs)}</section>` : ''}
      ${
        a.takeaways.length
          ? `<section class="art-sec" id="key-takeaways"><h2>Key Takeaways</h2><div class="takeaways">${a.takeaways
              .map(([t, d], k) => `<div class="takeaway"><span>${String(k + 1).padStart(2, '0')}</span><h3>${t}</h3><p>${d}</p></div>`)
              .join('')}</div></section>`
          : ''
      }
      <p class="art-note">This article is for general information only and is not legal advice. It is not advertising or solicitation of work, and reading it does not create an advocate–client relationship. Case law and statutory provisions should be checked against the current position before they are relied on.</p>
    </article>
  </div>
</section>

<section class="section next-post">
  <div class="wrap">
    <a class="np" href="/insights/${next.slug}/">
      <span class="np-k">Next article</span>
      <span class="np-t">${next.title}</span>
      <span class="np-ic">${arrow}</span>
    </a>
  </div>
</section>`;
  return page({ path: `/insights/${a.slug}/`, title: `${a.title} | ${site.firm}`, description: a.excerpt.replace(/<[^>]+>/g, ''), body, cls: 'page-article' });
}

function contact() {
  const rows = [
    site.phone && ['Phone', `<a href="tel:${site.phone.replace(/\s/g, '')}">${esc(site.phone)}</a>`],
    site.email && ['Email', `<a href="mailto:${site.email}">${esc(site.email)}</a>`],
    site.address && ['Chambers', esc(site.address)],
    ['City', esc(site.city)],
    ['Courts', forums.map(([f]) => f).join('<br>')],
  ].filter(Boolean);
  const body = `
${pageHero({
  kicker: 'Contact',
  title: 'Tell us about <em>your matter</em>.',
  text: 'Share a few details and the chambers will respond with a clear next step. Everything you send is treated in confidence.',
})}

<section class="section contact">
  <div class="wrap ct-grid">
    <form class="form" data-form data-endpoint="${esc(site.formEndpoint)}" data-email="${esc(site.email)}" action="${site.formEndpoint || '#'}" method="post" novalidate>
      <div class="field"><input id="f-name" name="name" required autocomplete="name" placeholder=" "><label for="f-name">Full name</label></div>
      <div class="field-row">
        <div class="field"><input id="f-phone" name="phone" type="tel" autocomplete="tel" placeholder=" "><label for="f-phone">Phone</label></div>
        <div class="field"><input id="f-email" name="email" type="email" required autocomplete="email" placeholder=" "><label for="f-email">Email</label></div>
      </div>
      <fieldset class="chips">
        <legend>Area of concern</legend>
        ${pillars.map((p, i) => `<label class="chip"><input type="radio" name="area" value="${esc(p.title)}"${i ? '' : ' checked'}><span>${p.short}</span></label>`).join('')}
        <label class="chip"><input type="radio" name="area" value="Other"><span>Other</span></label>
      </fieldset>
      <div class="field"><textarea id="f-msg" name="message" rows="5" required placeholder=" "></textarea><label for="f-msg">Briefly describe your matter</label></div>
      <p class="form-note">Please do not send confidential documents through this form. The chambers will ask for them once a consultation is fixed.</p>
      <button class="btn btn-solid" type="submit" data-magnetic>${roll('Send enquiry')}<span class="btn-ic">${arrow}</span></button>
      <p class="form-status" data-form-status role="status" aria-live="polite"></p>
    </form>
    <div class="ct-side">
    <figure class="ct-photo" data-blinds>${img('ar-desk', `${site.name} at his desk in chambers`)}</figure>
    <aside class="ct-card" data-dark>
      ${staticMark(AR_LINES, 'ct-mark')}
      <h2>The chambers</h2>
      <dl>${rows.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>
      <p class="ct-note">Consultations by appointment, in person or online.</p>
    </aside>
    </div>
  </div>
</section>`;
  return page({ path: '/contact/', title: `Contact | ${site.firm}`, description: `Contact ${site.firm} in ${site.city}.`, body });
}

function notFound() {
  const body = `
<section class="nf" data-dark>
  <div class="wrap nf-inner">
    ${mark('nf-mark')}
    <p class="nf-code">404</p>
    <h1 class="ph-title" data-chars>This page has been <em>set aside</em>.</h1>
    <p class="ph-text">The page you were looking for does not exist or has moved.</p>
    ${btn('/', 'Back to home', 'light')}
  </div>
</section>`;
  return page({ path: '/404', title: `Page not found | ${site.firm}`, description: 'Page not found.', body });
}

/* ---------- write ---------- */
const out = new Map([
  ['index.html', home()],
  ['about/index.html', about()],
  ['services/index.html', servicesIndex()],
  ...pillars.map((p) => [`services/${p.slug}/index.html`, servicePage(p)]),
  ['series/index.html', seriesIndex()],
  ...series.map((x, i) => [`series/${x.slug}/index.html`, seriesPage(x, i)]),
  ['insights/index.html', blogIndex()],
  ...articles.map((a, i) => [`insights/${a.slug}/index.html`, articlePage(a, i)]),
  ['contact/index.html', contact()],
  ['404.html', notFound()],
]);

// Clear the generated folders first. Never touch a folder that holds source files: on Windows
// "blog" and "BLOG" are the same folder, so the guard keeps the Markdown posts safe.
const hasSources = (dir) => readdirSync(dir, { recursive: true }).some((f) => /\.(md|mjs|js|css|py)$/i.test(String(f)));
for (const dir of ['about', 'services', 'series', 'insights', 'contact']) {
  const d = join(ROOT, dir);
  if (existsSync(d) && !hasSources(d)) rmSync(d, { recursive: true });
}
for (const [file, html] of out) {
  const dest = join(ROOT, file);
  mkdirSync(dirname(dest), { recursive: true });
  writeFileSync(dest, html);
}
writeFileSync(join(ROOT, 'pages.json'), JSON.stringify([...out.keys()], null, 2) + '\n');
console.log(`Built ${out.size} pages (${articles.length} articles).`);
