type Redwood = { x: number; width: number; base: number; fillClass: string; barkLines: boolean }
type Elm = { x: number; base: number; height: number; spread: number }
type Flicker = { cx: number; cy: number; rx: number; ry: number; duration: number; delay: number }

type Palette = {
  skyTop: string
  skyMid: string
  skyBottom: string
  glow: string
  beam: string
  mist: string
  barkNearA: string
  barkNearB: string
  barkNearC: string
  barkMidA: string
  barkMidB: string
  floorTop: string
  floorBottom: string
  far: string
  canopy1: string
  canopy2: string
  canopy3: string
  elm1: string
  elm2: string
  elm3: string
  elm4: string
  elmWood: string
  barkLine: string
  gap: string
  dapple: string
  ground: string
  mote: string
  wash: string
  washOpacity: number
}

const DAY: Palette = {
  skyTop: '#fbf3c8',
  skyMid: '#e3ecc2',
  skyBottom: '#c8deaa',
  glow: '#fffbe0',
  beam: '#fff2b0',
  mist: '#f6f4e0',
  barkNearA: '#5a2c1e',
  barkNearB: '#874632',
  barkNearC: '#b8704c',
  barkMidA: '#9a6650',
  barkMidB: '#cf9a78',
  floorTop: '#8fb86e',
  floorBottom: '#5d8c48',
  far: '#cdb59c',
  canopy1: '#2c5a33',
  canopy2: '#3b6e3c',
  canopy3: '#55904b',
  elm1: '#3b6e3c',
  elm2: '#467f45',
  elm3: '#5a9450',
  elm4: '#86bc66',
  elmWood: '#6a5238',
  barkLine: '#4a2418',
  gap: '#fffbd8',
  dapple: '#ffe7a8',
  ground: '#fff0b0',
  mote: '#fff8d0',
  wash: '#f7f5e6',
  washOpacity: 0.3,
}

const NIGHT: Palette = {
  skyTop: '#0b1a2e',
  skyMid: '#0f2630',
  skyBottom: '#12302c',
  glow: '#5d7fa8',
  beam: '#7f9fd0',
  mist: '#1a3340',
  barkNearA: '#1c1210',
  barkNearB: '#3a221a',
  barkNearC: '#5a3a2c',
  barkMidA: '#2c2220',
  barkMidB: '#4a3a36',
  floorTop: '#1d3a2c',
  floorBottom: '#0f2219',
  far: '#2a3a44',
  canopy1: '#0a1a14',
  canopy2: '#10261c',
  canopy3: '#1a3826',
  elm1: '#10261c',
  elm2: '#163022',
  elm3: '#1d3b29',
  elm4: '#2c5238',
  elmWood: '#2e261f',
  barkLine: '#120a08',
  gap: '#dbe8ff',
  dapple: '#9fb8e6',
  ground: '#7f9cc9',
  mote: '#e2f58a',
  wash: '#0b1622',
  washOpacity: 0.3,
}

const STOP_KEYS = ['skyTop', 'skyMid', 'skyBottom', 'glow', 'beam', 'mist', 'barkNearA', 'barkNearB', 'barkNearC', 'barkMidA', 'barkMidB', 'floorTop', 'floorBottom'] as const
const FILL_KEYS = ['far', 'canopy1', 'canopy2', 'canopy3', 'elm1', 'elm2', 'elm3', 'elm4', 'elmWood', 'gap', 'dapple', 'ground', 'mote', 'wash'] as const

const paletteCss = (palette: Palette): string =>
  [
    ...STOP_KEYS.map(key => `.k-${key}{stop-color:${palette[key]}}`),
    ...FILL_KEYS.map(key => `.f-${key}{fill:${palette[key]}}`),
    `.s-elmWood{stroke:${palette.elmWood}}`,
    `.s-barkLine{stroke:${palette.barkLine}}`,
    `.wash{opacity:${palette.washOpacity}}`,
  ].join('')

let seed = 23
const random = (): number => {
  seed = (seed * 16807) % 2147483647
  return seed / 2147483647
}
const round = (value: number): number => Math.round(value)
const between = (low: number, high: number): number => low + random() * (high - low)

const circle = (cx: number, cy: number, r: number, fillClass: string): string =>
  `<circle class="${fillClass}" cx="${round(cx)}" cy="${round(cy)}" r="${round(r)}"/>`

const flicker = (spot: Flicker): string =>
  `<ellipse class="flick" cx="${round(spot.cx)}" cy="${round(spot.cy)}" rx="${round(spot.rx)}" ry="${round(spot.ry)}" opacity="0.6" style="animation-duration:${spot.duration.toFixed(1)}s;animation-delay:-${spot.delay.toFixed(1)}s"/>`

const redwood = (tree: Redwood): string => {
  const half = tree.width / 2
  const trunk = `<path class="${tree.fillClass}" d="M${round(tree.x - half * 1.45)} ${tree.base}Q${round(tree.x - half)} ${tree.base - 50} ${round(tree.x - half)} ${tree.base - 170}L${round(tree.x - half * 0.78)} -20L${round(tree.x + half * 0.78)} -20L${round(tree.x + half)} ${tree.base - 170}Q${round(tree.x + half)} ${tree.base - 50} ${round(tree.x + half * 1.45)} ${tree.base}Z"/>`
  if (!tree.barkLines) {
    return trunk
  }
  const lines = Array.from({ length: 5 }, (_, index) => {
    const offset = (index / 4 - 0.5) * tree.width * 0.75 + between(-4, 4)
    const sway = between(-6, 6)
    return `<path class="s-barkLine" d="M${round(tree.x + offset * 1.2)} ${tree.base - 10}Q${round(tree.x + offset + sway)} ${round(tree.base / 2)} ${round(tree.x + offset * 0.8)} -20" stroke-width="${round(between(2, 5))}" fill="none" opacity="0.35"/>`
  }).join('')
  const dapples = Array.from({ length: 4 }, () =>
    flicker({
      cx: tree.x + between(0.05, 0.35) * tree.width,
      cy: between(260, tree.base - 120),
      rx: between(5, 10),
      ry: between(14, 30),
      duration: between(4, 8),
      delay: between(0, 8),
    }),
  ).join('')
  return `${trunk}${lines}<g class="f-dapple">${dapples}</g>`
}

const elm = (tree: Elm): string => {
  const fork = tree.base - tree.height * 0.38
  const crownY = tree.base - tree.height * 0.78
  const trunk = `<path class="f-elmWood" d="M${tree.x - 26} ${tree.base}Q${tree.x - 14} ${round((tree.base + fork) / 2)} ${tree.x - 12} ${round(fork)}L${tree.x + 12} ${round(fork)}Q${tree.x + 14} ${round((tree.base + fork) / 2)} ${tree.x + 26} ${tree.base}Z"/>`
  const limbs = [-0.4, -0.22, -0.06, 0.08, 0.24, 0.4]
    .map(
      lean =>
        `<path class="s-elmWood" d="M${tree.x} ${round(fork + 10)}C${round(tree.x + lean * tree.spread * 0.08)} ${round(fork - tree.height * 0.2)} ${round(tree.x + lean * tree.spread * 0.6)} ${round(crownY + tree.height * 0.08)} ${round(tree.x + lean * tree.spread * 0.85)} ${round(crownY - 10 + Math.abs(lean) * 30)}" stroke-width="${round(15 - Math.abs(lean) * 16)}" stroke-linecap="round" fill="none"/>`,
    )
    .join('')
  const umbrella = (count: number, fillClass: string, lift: number, size: number, width: number, shift: number): string =>
    Array.from({ length: count }, (_, index) => {
      const t = index / (count - 1)
      const bx = tree.x + (t - 0.5) * tree.spread * width + between(-18, 18) + shift
      const by = crownY - Math.sin(t * Math.PI) * tree.height * 0.1 - lift + between(-18, 18)
      return circle(bx, by, tree.spread * between(size, size * 1.3), fillClass)
    }).join('')
  const crown =
    umbrella(12, 'f-elm1', 0, 0.085, 1.05, 0) +
    umbrella(10, 'f-elm2', 50, 0.085, 0.85, 8) +
    umbrella(8, 'f-elm3', 95, 0.075, 0.6, 16) +
    umbrella(7, 'f-elm4', 85, 0.05, 0.7, 50)
  const gaps = Array.from({ length: 6 }, () =>
    flicker({
      cx: tree.x + between(-0.4, 0.4) * tree.spread,
      cy: crownY + between(-60, 20),
      rx: between(4, 9),
      ry: between(4, 9),
      duration: between(3.5, 7),
      delay: between(0, 7),
    }),
  ).join('')
  return `${trunk}${limbs}<g class="sway">${crown}</g><g class="f-gap">${gaps}</g>`
}

const canopy = (): string => {
  const layers = [
    { fillClass: 'f-canopy1', y: 40, size: 70, count: 22 },
    { fillClass: 'f-canopy2', y: 90, size: 58, count: 24 },
    { fillClass: 'f-canopy3', y: 130, size: 42, count: 22 },
  ]
  const leaves = layers
    .map(layer =>
      Array.from({ length: layer.count }, (_, index) =>
        circle(
          (index / (layer.count - 1)) * 1700 - 50 + between(-30, 30),
          layer.y + between(-40, 40),
          layer.size * between(0.75, 1.3),
          layer.fillClass,
        ),
      ).join(''),
    )
    .join('')
  const gaps = Array.from({ length: 26 }, () =>
    flicker({
      cx: between(40, 1560),
      cy: between(20, 170),
      rx: between(5, 13),
      ry: between(5, 13),
      duration: between(3, 7),
      delay: between(0, 7),
    }),
  ).join('')
  return `<g class="sway">${leaves}</g><g class="f-gap">${gaps}</g>`
}

const FAR_REDWOODS: Redwood[] = Array.from({ length: 16 }, (_, index) => ({
  x: 30 + index * 102 + between(-20, 20),
  width: between(18, 36),
  base: 880,
  fillClass: 'f-far',
  barkLines: false,
}))

const MID_REDWOODS: Redwood[] = [
  { x: 520, width: 62, base: 905, fillClass: 'bark-mid', barkLines: false },
  { x: 700, width: 48, base: 900, fillClass: 'bark-mid', barkLines: false },
  { x: 980, width: 70, base: 910, fillClass: 'bark-mid', barkLines: false },
  { x: 1120, width: 44, base: 900, fillClass: 'bark-mid', barkLines: false },
]

const NEAR_REDWOODS: Redwood[] = [
  { x: 90, width: 220, base: 1010, fillClass: 'bark-near', barkLines: true },
  { x: 1330, width: 120, base: 1000, fillClass: 'bark-near', barkLines: true },
  { x: 1550, width: 200, base: 1010, fillClass: 'bark-near', barkLines: true },
]

const ELMS: Elm[] = [
  { x: 330, base: 915, height: 560, spread: 440 },
  { x: 1210, base: 915, height: 540, spread: 420 },
]

const GROUND_DAPPLES = Array.from({ length: 12 }, () =>
  flicker({
    cx: between(200, 1450),
    cy: between(925, 985),
    rx: between(30, 80),
    ry: between(6, 12),
    duration: between(4, 9),
    delay: between(0, 9),
  }),
).join('')

const MOTES = [
  { x: 260, y: 820, r: 4, duration: 26, delay: 0 },
  { x: 430, y: 700, r: 3, duration: 32, delay: 8 },
  { x: 620, y: 900, r: 5, duration: 28, delay: 14 },
  { x: 800, y: 760, r: 3, duration: 34, delay: 4 },
  { x: 980, y: 880, r: 4, duration: 30, delay: 18 },
  { x: 1140, y: 720, r: 3, duration: 36, delay: 10 },
  { x: 1320, y: 860, r: 5, duration: 27, delay: 22 },
  { x: 700, y: 640, r: 3, duration: 33, delay: 6 },
  { x: 1060, y: 600, r: 3, duration: 31, delay: 16 },
]

const moteMarkup = MOTES.map(
  mote =>
    `<g class="mote" style="animation-duration:${mote.duration}s;animation-delay:-${mote.delay}s"><circle class="f-mote" cx="${mote.x}" cy="${mote.y}" r="${mote.r}"/></g>`,
).join('')

export const SCENE = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice">
<style>
.mote{animation-name:rise;animation-timing-function:ease-in-out;animation-iteration-count:infinite}
.flick{animation-name:flick;animation-timing-function:ease-in-out;animation-iteration-count:infinite}
.ray{animation:shimmer 16s ease-in-out infinite}
.ray2{animation:shimmer 22s ease-in-out infinite;animation-delay:-8s}
.sway{transform-box:fill-box;transform-origin:50% 100%;animation:sway 14s ease-in-out infinite}
.bark-near{fill:url(#barkNear)}
.bark-mid{fill:url(#barkMid)}
${paletteCss(DAY)}
@media (prefers-color-scheme: dark){${paletteCss(NIGHT)}}
@keyframes rise{0%{transform:translate(0px,0px);opacity:0}15%{opacity:0.9}50%{transform:translate(40px,-260px);opacity:0.7}85%{opacity:0.9}100%{transform:translate(-20px,-560px);opacity:0}}
@keyframes flick{0%{opacity:0.3}50%{opacity:0.75}100%{opacity:0.3}}
@keyframes shimmer{0%{opacity:0.35}50%{opacity:0.85}100%{opacity:0.35}}
@keyframes sway{0%{transform:rotate(-0.4deg)}50%{transform:rotate(0.4deg)}100%{transform:rotate(-0.4deg)}}
</style>
<defs>
<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop class="k-skyTop" offset="0"/><stop class="k-skyMid" offset="0.55"/><stop class="k-skyBottom" offset="1"/></linearGradient>
<radialGradient id="sun" cx="0.75" cy="0.1" r="0.6"><stop class="k-glow" offset="0" stop-opacity="1"/><stop class="k-glow" offset="1" stop-opacity="0"/></radialGradient>
<linearGradient id="beam" x1="0" y1="0" x2="0.4" y2="1"><stop class="k-beam" offset="0" stop-opacity="0.8"/><stop class="k-beam" offset="1" stop-opacity="0"/></linearGradient>
<linearGradient id="mist" x1="0" y1="0" x2="0" y2="1"><stop class="k-mist" offset="0" stop-opacity="0"/><stop class="k-mist" offset="1" stop-opacity="0.75"/></linearGradient>
<linearGradient id="barkNear" x1="0" y1="0" x2="1" y2="0"><stop class="k-barkNearA" offset="0"/><stop class="k-barkNearB" offset="0.55"/><stop class="k-barkNearC" offset="1"/></linearGradient>
<linearGradient id="barkMid" x1="0" y1="0" x2="1" y2="0"><stop class="k-barkMidA" offset="0"/><stop class="k-barkMidB" offset="1"/></linearGradient>
<linearGradient id="floor" x1="0" y1="0" x2="0" y2="1"><stop class="k-floorTop" offset="0"/><stop class="k-floorBottom" offset="1"/></linearGradient>
</defs>
<rect width="1600" height="1000" fill="url(#sky)"/>
<rect width="1600" height="1000" fill="url(#sun)"/>
<g opacity="0.55">${FAR_REDWOODS.map(redwood).join('')}</g>
<rect y="380" width="1600" height="520" fill="url(#mist)"/>
<path d="M0 900C320 880 560 915 820 900C1090 885 1330 915 1600 895L1600 1000L0 1000Z" fill="url(#floor)"/>
${MID_REDWOODS.map(redwood).join('')}
${ELMS.map(elm).join('')}
<g class="ray"><polygon points="1180,0 1290,0 760,1000 580,1000" fill="url(#beam)"/><polygon points="1010,0 1070,0 440,1000 330,1000" fill="url(#beam)"/></g>
<g class="ray2"><polygon points="1320,0 1420,0 1160,1000 980,1000" fill="url(#beam)"/><polygon points="830,0 880,0 250,1000 140,1000" fill="url(#beam)"/></g>
<g class="f-ground">${GROUND_DAPPLES}</g>
${NEAR_REDWOODS.map(redwood).join('')}
${canopy()}
<rect class="f-wash wash" width="1600" height="1000"/>
${moteMarkup}
</svg>`
