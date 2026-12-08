// Visual configuration for the hero portrait and the judicial heritage layers.
// Every value the hero and the heritage treatment use lives here, so the same engine can be
// re-skinned for another chambers: swap the portrait maps, the heritage image and the palette.

export const PORTRAIT = {
  // Maps built from the authentic portrait by scripts/particle-portrait.py (nothing is redrawn).
  maps: '/images/ar-particles.webp', // lossless measurement maps
  colour: '/images/ar-particles-colour.webp', // the photo's own colour, same size
  // Shown in place of the particles when WebGL is unavailable.
  staticImage: '/images/ar-portrait-static.webp',

  palette: {
    ivory: '#EAE7D9', // lit facial planes
    gold: '#C3A475', // warm mid-tones of the face
    jade: '#65A99B', // half-shadow, clothing mid-tones
    emerald: '#34766C', // deep shadow, the gown
    aqua: '#A6D9D2', // a few contours only
    champagne: '#E7C88C', // occasional illuminated particles
  },
  // How much of the photograph's true colour is kept under the palette grade (0 = palette only).
  photoColour: 0.3,

  count: { desktop: 60000, mobile: 20000, lowPower: 10000 },
  contrast: 1.35, // >1 sharpens the gap between lit planes (dense) and shadow (sparse)
  faceDensity: 2.4, // face particles relative to clothing
  edgeDensity: 0.9, // extra density on contours (eyes, brows, spectacles, beard)
  sizeRange: [1.5, 2.4], // px: detailed facial particles at the small end, periphery at the large end
  edgeGlow: 0.35, // brightness lift on contour particles
  glow: 0.25, // soft halo on each point (0 = crisp dots); the only "bloom", kept restrained
  accentShare: 0.035, // share of particles that occasionally light up in champagne gold

  speed: 1, // global animation speed
  drift: { face: 0.25, periphery: 1.8 }, // px of idle drift: the face stays anchored
  pointer: { radius: 140, push: 30, facePush: 0.18 }, // cursor displacement; facePush scales it on the face
  parallax: 10, // px of depth parallax following the pointer
  dim: { desktop: 0.92, mobile: 0.42 },
  maxPixelRatio: 1.75,
};

export const HERITAGE = {
  // Bombay High Court, Mumbai. Photograph: A.Savin, Wikimedia Commons, Free Art License 1.3.
  // https://commons.wikimedia.org/wiki/File:Mumbai_03-2016_40_Bombay_High_Court.jpg
  hero: {
    image: '/images/heritage/bombay-hc.webp',
    focal: '50% 22%', // object-position: keeps the central tower and spires in frame
    opacity: 0.2, // peak opacity, reached around the portrait; the mask lowers it elsewhere
    headlineOpacity: 0.04, // effective opacity behind the headline
    mask: 0.85, // 0..1, how strongly the edges dissolve
    grain: 0.07, // archival grain opacity
    parallax: 12, // % the architecture drifts while the hero scrolls away
    mobileOpacity: 0.1,
  },
  chambers: {
    image: '/images/heritage/bombay-hc-arcade.webp',
    opacity: 0.06,
  },
};

// Applies the heritage values as CSS custom properties, so the stylesheet stays declarative.
export function applyHeritageVars(root = document.documentElement) {
  const h = HERITAGE.hero;
  const set = (k, v) => root.style.setProperty(k, String(v));
  set('--heritage-opacity', h.opacity);
  set('--heritage-opacity-mobile', h.mobileOpacity);
  set('--heritage-headline', h.headlineOpacity / h.opacity);
  set('--heritage-mask', h.mask);
  set('--heritage-focal', h.focal);
  set('--heritage-grain', h.grain);
  set('--chambers-watermark', HERITAGE.chambers.opacity);
}
