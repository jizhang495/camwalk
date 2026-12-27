import type { Kit } from '../kit'
import type { ShopFixture } from './retailLayout'
import type { Shop } from './retailTypes'
import { shopTill } from './shopTill'

type Point = [number, number, number]
type Range = 'knits' | 'denim' | 'shirt' | 'dress' | 'coat' | 'kids' | 'trainer' | 'boot' | 'glasses'
type Look = [range: Range, frame: string, lining: string, ...stock: string[]]
const ink = '#242631'
const ivory = '#fcf6e9'
const oak = '#c29465'
const walnut = '#79503c'
const steel = '#a6a9ad'
const brass = '#c79e65'
const led = '!#fff4d7'
const sides = [-1, 1]

// Window colours carry into the sales floor. Shelf runs, season and stock
// are illustrative. The branch photos show the black rails and timber denim
// shelves at Levi's, and the mix of shirt pigeonholes and suits at Tyrwhitt.
// https://www.grandarcade.co.uk/stores/levis/
// https://www.charlestyrwhitt.com/uk/stores?StoreID=cambridge
// https://www.mapquest.com/gb/cambridgeshire/schuh-669385062
const looks: Record<string, Look> = {
  UNIQLO: [
    'knits',
    ivory,
    '#dfd8cd',
    '#db343c',
    '#a23845',
    '#e99357',
    '#d8bd96',
    ivory,
    '#829682',
    '#234851',
    '#2d3649',
  ],
  'Nobody’s Child': ['dress', walnut, '#f2dfce', '#78283d', '#df876d', '#597f65', '#efd5b7', '#a4bfa4'],
  Hollister: ['knits', walnut, '#c5ae95', '#455770', '#eeaf80', ivory, '#a84e50', '#93b8ac'],
  'The North Face': ['coat', ink, '#938e87', '#ff6519', ink, '#bbce3e', '#707045', '#5a8caa'],
  GANT: ['shirt', oak, '#3c4861', ivory, '#b9cfdf', '#ad433b', '#41608a', '#c19b7a'],
  Hobbs: ['dress', ink, '#e4cfbc', '#235a60', '#b74653', '#dda879', ink, ivory],
  'Oliver Bonas': ['dress', oak, '#e7b7a7', '#bd5541', '#f5bd57', '#63a9a7', '#e6a0bb', ink],
  Mango: ['dress', ivory, '#d7c6af', '#3d57a1', '#f4ebdc', ink, '#d5436d', '#9a6955'],
  'Charles Tyrwhitt': ['shirt', walnut, '#273044', ivory, '#aac9db', '#d2b4b9', '#788cb4', '#e6dcd4'],
  'Levi’s': ['denim', ink, oak, '#28384e', '#597ba1', '#344865', '#adc2cd', '#1f293a', '#415572'],
  'Phase Eight': ['dress', brass, ivory, '#4e2e58', '#b97887', '#38695d', '#6f99b0', '#862e46'],
  'Rigby & Peller': ['knits', brass, '#ebd9da', '#493141', '#c79899', '#ebc8a8', ivory, '#a64550'],
  'Ann Summers': ['knits', ink, '#e6bfca', '#8c203a', '#312236', '#e993a9', ivory, '#983b59'],
  'Polarn O. Pyret': ['kids', ivory, '#d9dbc9', '#c43136', '#224988', '#e8b12b', '#5c9a7b', '#a8d9ed'],
  'Ellis Brigham': ['coat', oak, ink, '#316578', '#dc7746', '#c8ca80', '#b3373a', '#5365a1'],
  'New Look': ['dress', ivory, '#d2b3b2', '#523646', '#9c4c62', '#dba67d', ink, '#517495'],
  'Sports Direct': ['coat', '#273656', '#c8cdd3', '#bc2b32', '#22589b', ivory, '#4e5e6d', '#8cbc41'],
  'Sunglass Hut': ['glasses', ink, ivory, '#382732', '#364957', '#a8603a', '#355660', '#704653'],
  'Dr. Martens': ['boot', ink, '#be9670', '#241f22', '#70333b', '#4f4035', '#222428', '#884e38'],
  'JD Sports': ['trainer', ink, '#534f4e', ivory, '#e4be3b', '#42948f', '#dc6636', ink],
  Office: ['trainer', oak, ivory, '#c77975', '#354462', '#789ba5', '#d7ba8f', '#3b3333'],
  schuh: ['trainer', steel, '#f2eee4', ink, '#e6b52a', '#8aa1b4', '#e85932', ivory],
  Skechers: ['trainer', ink, '#425377', '#4381bd', '#94d9d9', '#ca797f', ivory, '#24283f'],
  Hotter: ['trainer', oak, '#ebd7c9', '#785143', '#3b4356', '#e49787', '#6c866b', '#614352'],
}

function face(k: Kit, x: number, y: number, z: number, w: number, h: number, tint: string, shade = 1) {
  const a: Point = [x - w / 2, y - h / 2, z]
  const b: Point = [x + w / 2, y + h / 2, z]
  k.tri(a, [b[0], a[1], z], b, tint, undefined, [shade, shade, 1])
  k.tri(a, b, [a[0], b[1], z], tint, undefined, [shade, 1, 1])
}

// From the short end of the tables the two sides and back of every fold
// are exposed. Stagger the pressed edges, darken the joint between layers
// and turn the top over a shallow bevel into the creased shoulder.
function tableStack(k: Kit, x: number, y: number, w: number, h: number, n: number, tint: string, cut: Range) {
  const ring = (level: number, shift: number, inset: number): Point[] => {
    const r = w / 2 - inset
    const d = 0.149 - inset
    return [
      [x - r + shift, level, -d],
      [x - r, level, d - shift],
      [x + r + shift, level, d],
      [x + r, level, -d - shift],
    ]
  }
  const top = y + h
  let lower = ring(y, 0, 0.006)
  for (let i = 1; i <= n + 1; i++) {
    const lip = i > n
    const upper = lip ? ring(top, 0, 0.02) : ring(y + ((h - 0.013) * i) / n, i % 2 ? 0.008 : -0.006, 0.006)
    for (let j = 0; j < 4; j++) {
      const next = (j + 1) % 4
      const shadow = lip ? 0.87 : 0.28
      k.tri(lower[j], upper[j], lower[next], tint, undefined, [shadow, 1.12, shadow])
      k.tri(lower[next], upper[j], upper[next], tint, undefined, [shadow, 1.12, 0.96])
    }
    lower = upper
  }
  k.tri(lower[0], lower[1], lower[2], tint, undefined, [0.79, 1, 1.08])
  k.tri(lower[0], lower[2], lower[3], tint, undefined, [0.79, 1.08, 0.91])
  if (cut === 'shirt' || cut === 'denim') return
  const neck: Point = [x, top + 0.003, -0.026]
  const back: Point = [x, top + 0.003, -0.111]
  for (const s of sides) {
    const edge: Point = [x + 0.082 * s, top + 0.003, -0.103]
    k.tri(back, neck, edge, tint, undefined, [0.16, 0.57, 0.43])
    k.tri(edge, neck, [x, top + 0.005, -0.008], tint, undefined, [1.15, 0.49, 1.09])
    k.tri(edge, [x + s * w * 0.304, top + 0.006, 0.057], lower[s < 0 ? 0 : 3], tint, undefined, [1, 0.69, 1.15])
  }
  k.tri([x - 0.023, top + 0.006, -0.11], [x, top + 0.006, -0.078], [x + 0.023, top + 0.006, -0.11], ivory)
}

// The backing and uprights hide the rear folds on shelves.
function stack(
  k: Kit,
  x: number,
  y: number,
  w: number,
  h: number,
  tint: string,
  cut: Range,
  freestanding = false
) {
  const d = 0.149
  const n = Math.round(h / 0.065)
  if (freestanding) tableStack(k, x, y, w, h, n, tint, cut)
  else {
    for (let i = 0; i < n; i++) face(k, x, y + ((i + 0.5) * h) / n, d, w, h / n, tint, 0.42)
    const p = (s: number, z: number): Point => [x + (s * w) / 2, y + h, z]
    for (const s of sides) {
      const a = p(s, d)
      const b = p(s, -d)
      const c: Point = [a[0], y, d]
      k.tri(a, c, b, tint, undefined, [1, 0.5, 0.74])
      k.tri(c, [a[0], y, -d], b, tint, undefined, [0.5, 0.43, 0.74])
    }
    k.tri(p(-1, d), p(1, d), p(1, -d), tint)
    k.tri(p(-1, d), p(1, -d), p(-1, -d), tint)
  }
  if (cut === 'shirt')
    for (const s of sides)
      k.tri([x + s * 0.09, y + h, -0.095], [x, y + h + 0.042, -0.104], [x + s * 0.044, y + h, 0.019], ivory)
  if (cut === 'denim') face(k, x + 0.23 * w, y + h - 0.035, d + 0.003, 0.069, 0.043, oak)
}

// A row seen from the end of the hangers. Fold the near sleeve over the
// shoulder. Both sides are closed on the free-standing rails.
function rail(k: Kit, w: number, top: number, bottom: number, cut: Range, colour: (i: number) => string) {
  k.box(0, top, 0, w, 0.028, 0.028, steel)
  const count = Math.floor(w / (cut === 'coat' ? 0.172 : 0.138))
  for (let i = 0; i < count; i++) {
    const x = ((i + 0.5) / count - 0.5) * w
    const y = top - 0.173
    const h = cut === 'dress' ? 1.117 : cut === 'kids' ? 0.486 : cut === 'denim' ? 0.853 : 0.73
    const hem = Math.max(bottom, y - h - (Math.floor(i / 3) % 3) * 0.061 - (i % 2) * 0.016)
    const cloth = colour(Math.floor(i / 3))
    const hook: Point = [x, top - 0.065, 0]
    k.tri([x - 0.012, top, 0], hook, [x + 0.012, top, 0], steel)
    const fold = (u: number, z: number, v: number): Point[] => [
      [x - u, v, -z],
      [x - u * 0.75, v, z],
      [x + u, v, z * 0.87],
      [x + u * 0.72, v, -z],
    ]
    const shoulder = fold(0.048, 0.164, y)
    const edge = fold(0.061, 0.182, hem)
    for (let j = 0; j < 4; j++) {
      const m = (j + 1) % 4
      k.tri(hook, shoulder[j], shoulder[m], cloth)
      k.tri(shoulder[j], edge[j], shoulder[m], cloth, undefined, [0.72, 0.53, 1.25])
      k.tri(shoulder[m], edge[j], edge[m], cloth, undefined, [1.25, 0.53, 0.85])
    }
    if (cut !== 'denim')
      k.tri(
        shoulder[1],
        [x - 0.02, y + 0.64 * (hem - y), 0.191],
        shoulder[2],
        cloth,
        undefined,
        [1.61, 0.55, 1.23]
      )
  }
}

// A face-out piece for the break between two rails. The V below the
// hanger, turned sleeves, waist and pleats give each cut its silhouette.
function sample(k: Kit, cut: Range, tint: string, trim: string) {
  const dress = cut === 'dress'
  const jacket = cut === 'coat'
  const scale = cut === 'kids' ? 0.76 : 1
  const hem = dress ? 1.15 : 0.706
  const p = (x: number, y: number, z: number): Point => [x * scale, -y * scale, z]
  face(k, 0, -0.052 * scale, 0, 0.013, 0.104 * scale, steel)
  if (cut === 'denim') {
    face(k, 0, -0.109, 0, 0.423, 0.023, walnut)
    face(k, 0, -0.149, 0.017, 0.39, 0.068, tint)
    face(k, 0.113, -0.147, 0.022, 0.089, 0.056, oak)
    for (const s of sides) {
      const side = p(s * 0.195, 0.183, 0.017)
      const inner = p(s * 0.039, 1.098, 0.059)
      const outer = p(s * 0.189, 1.098, 0.072)
      k.tri(side, p(0, 0.183, 0.017), p(0, 0.4, 0.044), tint)
      k.tri(side, p(0, 0.4, 0.044), inner, tint, undefined, [1, 0.47, 0.66])
      k.tri(side, inner, outer, tint, undefined, [1, 0.66, 1.17])
      face(k, s * 0.114, -1.067, 0.077, 0.15, 0.063, tint, 1.42)
    }
    return
  }
  for (const s of sides) {
    const neck = p(s * 0.075, 0.118, 0.033)
    const shoulder = p(s * 0.205, 0.176, 0.028)
    const waist = p(s * (dress ? 0.14 : 0.196), 0.467, 0.049)
    const mid = p(0, 0.46, 0.078)
    const lapel = p(0, 0.226, 0.065)
    const corner = p(s * (dress ? 0.283 : 0.19), hem, 0.069)
    const fold = p(s * (dress ? 0.156 : 0.11), hem + 0.014, 0.092)
    k.tri(p(0, 0.087, 0), neck, shoulder, oak)
    k.tri(p(0, 0.087, 0), neck, lapel, ink)
    k.tri(neck, lapel, shoulder, jacket ? ink : tint, undefined, [1.33, 0.81, 1])
    k.tri(shoulder, lapel, waist, tint, undefined, [1.2, 0.95, 0.72])
    k.tri(lapel, mid, waist, tint)
    k.tri(waist, corner, fold, tint, undefined, [0.72, 0.54, 1.32])
    k.tri(waist, fold, mid, tint, undefined, [0.72, 1.32, 1])
    k.tri(mid, fold, p(0, hem, 0.061), tint, undefined, [1, 1.32, 0.74])
    const cuff = dress ? 0.331 : 0.647
    const outer = p(s * 0.307, cuff, 0.039)
    const inner = p(s * 0.214, cuff - 0.013, 0.088)
    k.tri(shoulder, inner, outer, jacket ? ink : tint, undefined, [1.24, 0.71, 0.93])
    k.tri(shoulder, dress ? p(s * 0.158, 0.301, 0.047) : waist, inner, tint, undefined, [1.21, 0.49, 0.71])
    if (cut === 'shirt') k.tri(neck, lapel, p(s * 0.108, 0.205, 0.079), ivory)
    if (jacket) k.tri(p(s * 0.156, 0.479, 0.072), p(s * 0.16, 0.505, 0.076), p(s * 0.094, 0.592, 0.081), ink)
  }
  if (jacket || cut === 'shirt') face(k, 0, -0.466, 0.082, 0.009, 0.467, trim)
  if (dress) face(k, 0, -0.465, 0.082, 0.292, 0.026, brass)
  if (cut === 'kids') for (let i = 0; i < 4; i++) face(k, 0, -0.226 - 0.061 * i, 0.084, 0.282, 0.023, trim)
}

// A low running shoe and a high leather boot share a tapered toe.
// Stitching along the welt picks out the heavy dark sole on the boots.
function shoe(k: Kit, boot: boolean, tint: string, close = false) {
  const ankle = boot ? 0.241 : 0.128
  const sole = boot ? ink : close && tint === ivory ? '#917455' : ivory
  const trim = boot ? brass : tint === ivory ? ink : ivory
  const edge = (s: number): Point[] => [
    [-0.152, 0.034, 0.059 * s],
    [0.156, 0.034, (close ? 0.034 : 0.048) * s],
    [0.131, 0.072, (close ? 0.042 : 0.053) * s],
    boot ? [0.01, 0.116, 0.057 * s] : [0.054, 0.089, 0.057 * s],
    [-0.023, ankle + 0.009, 0.054 * s],
    [-0.141, ankle, 0.051 * s],
  ]
  const front = edge(1)
  const back = edge(-1)
  for (let i = 1; i < front.length; i++) {
    const j = (i + 1) % front.length
    if (j) {
      k.tri(front[0], front[i], front[j], tint, undefined, [0.62, 1, 1])
      k.tri(back[0], back[j], back[i], tint)
    }
    k.tri(front[j], front[i], back[i], tint)
    k.tri(front[j], back[i], back[j], tint)
  }
  const rim = [front[0], front[1], back[1], back[0]]
  for (let i = 0; i < rim.length; i++) {
    const a = rim[i]
    const b = rim[(i + 1) % rim.length]
    k.tri([a[0], 0, a[2]], [b[0], 0, b[2]], b, sole)
    k.tri([a[0], 0, a[2]], b, a, sole)
  }
  if (boot) {
    face(k, 0, 0.034, 0.06, 0.293, 0.008, '#efc22b')
    face(k, -0.041, 0.172, 0.057, 0.012, 0.097, ink)
  } else k.tri([-0.092, 0.036, 0.06], [0.001, 0.103, 0.06], [0.034, 0.095, 0.06], trim)
  if (close) {
    // Inset collar and lacing over the inclined tongue. Keep the two
    // ribbons at slightly different heights where they cross.
    const heel = (s: number): Point => [-0.127, ankle + 0.004, s * 0.031]
    const toe = (s: number): Point => [-0.048, ankle + 0.011, s * 0.022]
    k.tri(heel(1), heel(-1), toe(1), ink)
    k.tri(heel(-1), toe(-1), toe(1), ink)
    const lace = (t: number, s: number, lift: number): Point => [
      front[3][0] + t * (front[4][0] - front[3][0]) + 0.003,
      front[3][1] + t * (front[4][1] - front[3][1]) + lift,
      s * 0.044,
    ]
    for (const s of sides) {
      const lift = s > 0 ? 0.005 : 0.002
      for (const t of [0.025, 0.492])
        k.tri(lace(t, s, lift), lace(t + 0.413, -s, lift), lace(t + 0.182, s, lift), trim)
    }
    const tab = (s: number, t: number): Point => [-0.144 - 0.006 * t, ankle - 0.046 * t, 0.015 * s]
    k.tri(tab(1, 0), tab(1, 1), tab(-1, 1), trim)
    k.tri(tab(-1, 1), tab(-1, 0), tab(1, 0), trim)
  }
}

function sunglasses(k: Kit, x: number, y: number, z: number, tint: string) {
  face(k, x, y + 0.053, z, 0.19, 0.009, ink)
  for (const side of sides) {
    const p = (u: number, v: number): Point => [x + u * side, y + v, z + 0.003]
    k.tri(p(0.014, 0.053), p(0.021, 0.013), p(0.081, 0.009), tint, undefined, [1.39, 0.52, 0.44])
    k.tri(p(0.014, 0.053), p(0.081, 0.009), p(0.091, 0.053), tint, undefined, [1.39, 0.44, 1.53])
    k.tri(p(0.086, 0.053), [x + side * 0.084, y, z - 0.147], p(0.093, 0.048), ink)
    k.tri(
      [x + side * 0.044, y + 0.047, z + 0.005],
      [x + side * 0.064, y + 0.047, z + 0.005],
      [x + side * 0.026, y + 0.018, z + 0.005],
      '#a5b9b9'
    )
  }
}

type Colour = (i: number) => string

// One continuous block for a tightly packed run. A dark seam, lid edge
// and paper size sticker separate adjacent shoeboxes.
function cartons(k: Kit, w: number, y: number, colour: Colour) {
  const n = Math.max(1, Math.round(w / 0.399))
  const pitch = (w - 0.075) / n
  k.box(0, y + 0.091, 0, pitch * n, 0.182, 0.261, ink)
  for (let i = 0; i < n; i++) {
    const x = (i + 0.5 - n / 2) * pitch
    face(k, x, y + 0.071, 0.134, pitch - 0.008, 0.142, colour(i), 0.53)
    face(k, x, y + 0.165, 0.136, pitch - 0.008, 0.034, colour(i))
    face(k, x - 0.083, y + 0.072, 0.138, 0.109, 0.056, ivory)
  }
}

function shelving(k: Kit, w: number, cut: Range, frame: string, colour: Colour) {
  const optics = cut === 'glasses'
  const shoes = cut === 'trainer' || cut === 'boot'
  const rows = optics ? 6 : shoes ? 4 : 5
  const step = 1.72 / rows
  const columns = Math.max(1, Math.floor(w / (optics ? 0.302 : shoes ? 0.501 : 0.426)))
  if (cut === 'shirt')
    for (let i = 1; i < columns; i++) {
      const x = (i / columns - 0.5) * w
      k.box(x, 1.154, 0, 0.017, 1.776, 0.382, frame)
    }
  for (let j = 0; j < rows; j++) {
    const y = 0.307 + step * j
    k.box(0, y - 0.018, 0, w, 0.036, 0.376, frame)
    if ((shoes && j > 0) || optics) face(k, 0, y - 0.02, 0.192, w - 0.052, 0.012, led)
    if (shoes && j === 0) {
      cartons(k, w, y, colour)
      continue
    }
    for (let i = 0; i < columns; i++) {
      const x = ((i + 0.5) / columns - 0.5) * w
      const tint = colour(i + j * (optics ? 2 : 1))
      if (optics) sunglasses(k, x, y, 0.119, tint)
      else if (shoes) k.at(x, y, 0.024, (j % 2 ? -1 : 1) * 0.29, () => shoe(k, cut === 'boot', tint))
      else stack(k, x, y, Math.min(0.405, w / columns - 0.033), 0.239 - (i % 2) * 0.057, tint, cut)
    }
  }
}

function wardrobe(k: Kit, f: ShopFixture, look: Look, index: number, sports: boolean) {
  const [cut, frame, lining, ...stock] = look
  const w = f.width - 0.018
  const h = f.height - 0.016
  const sections = Math.max(1, Math.round(w / 1.97))
  const pitch = (w - 0.039) / sections
  const width = pitch - 0.038
  face(k, 0, h / 2, -0.186, w, h, lining, 0.74)
  k.box(0, 0.119, 0, w, 0.238, 0.414, frame)
  k.box(0, h - 0.071, 0, w, 0.142, 0.413, frame)
  face(k, 0, h - 0.112, 0.21, w - 0.11, 0.019, led)
  for (let i = 0; i <= sections; i++)
    k.box((i - sections / 2) * pitch, h / 2, 0, 0.038, h - 0.065, 0.389, frame)
  for (let i = 0; i < sections; i++) {
    const n = index + i
    const colour = (j: number) => stock[(n + j) % stock.length]
    const style = sports && n % 3 === 1 ? 'trainer' : cut
    const accessories = style === 'trainer' || style === 'boot' || style === 'glasses'
    const folded = cut === 'knits' || cut === 'denim' || cut === 'shirt'
    k.at((i + 0.5 - sections / 2) * pitch, 0, 0, 0, () => {
      if (accessories || (folded && n % 2 === 0))
        return shelving(k, width, style, cut === 'denim' ? oak : frame, colour)
      const faceOut = cut === 'dress' ? n % 2 === 1 : folded ? n % 4 === 1 : n % 3 === 1
      if (faceOut) {
        k.box(0, 1.843, 0, width, 0.033, 0.031, steel)
        const count = Math.max(1, Math.floor(width / 0.647))
        for (let j = 0; j < count; j++) {
          const x = ((j + 0.5) / count - 0.5) * width
          k.at(x, 1.843, 0, 0, () => sample(k, cut, colour(j), ivory))
        }
      } else rail(k, width, 1.843, 0.463, cut, colour)
      if (cut === 'kids') {
        k.box(0, 0.677, 0, width, 0.032, 0.376, frame)
        for (const s of sides) stack(k, s * 0.239 * width, 0.693, 0.367, 0.191, colour(s + 3), cut)
      }
      const count = Math.max(1, Math.floor(width / 0.492))
      for (let j = 0; j < count; j++)
        stack(k, ((j + 0.5) / count - 0.5) * width, 0.238, 0.416, 0.188, colour(j + 2), cut)
    })
  }
}

// Turn the longer axis of each island across the work plane. Present a
// row to each aisle, or put a low try-on bench beside the shoe podium.
function island(k: Kit, w: number, d: number, h: number, look: Look, index: number, sports: boolean) {
  const [range, frame, lining, ...stock] = look
  const cut = sports && index % 3 === 0 ? 'trainer' : range
  const shoes = cut === 'trainer' || cut === 'boot'
  const optics = cut === 'glasses'
  const rack = !shoes && !optics && (index % 3 === 0 || (cut === 'dress' && index % 2))
  k.box(0, 0.043, 0, w - 0.118, 0.086, d - 0.104, ink)
  k.box(0, 0.11, 0, w, 0.048, d, frame)
  if (shoes && index % 3 === 1) {
    const x = w / 2 - 0.219
    k.box(x, 0.39, 0, 0.411, 0.512, d - 0.032, lining)
    k.box(x, 0.665, 0, 0.422, 0.038, d - 0.016, frame)
    k.box(-0.212, 0.236, 0, w - 0.475, 0.204, d - 0.084, frame)
    for (const s of sides) {
      k.box(-0.212, 0.406, s * d * 0.248, w - 0.455, 0.136, d * 0.482, stock[1])
      k.at(x, 0.684, s * d * 0.222, s < 0 ? Math.PI : 0, () => shoe(k, cut === 'boot', stock[2], true))
    }
    return
  }
  if (rack) {
    const top = h - 0.066
    for (const s of sides) {
      const z = (s * d) / 4
      k.at(0, 0, z, s < 0 ? Math.PI : 0, () => {
        rail(k, w - 0.125, top, 0.181, cut, (i) => stock[(i + index + s + 1) % stock.length])
        for (const j of sides) k.box(j * (w / 2 - 0.056), (top + 0.148) / 2, 0, 0.032, top - 0.12, 0.032, frame)
      })
    }
    return
  }
  const top = optics ? 1.079 : shoes ? 1.012 : 0.919
  const lower = shoes ? 0.469 : 0.411
  for (const side of sides)
    k.box(side * (w / 2 - 0.087), (top + 0.085) / 2, 0, 0.05, top - 0.183, d - 0.1, frame)
  k.box(0, top - 0.025, 0, w, 0.05, d, frame)
  k.box(0, lower - 0.019, 0, w - 0.22, 0.038, d - 0.077, frame)
  k.box(0, (lower + top - 0.05) / 2, 0, w - 0.228, top - 0.05 - lower, 0.036, lining)
  for (const s of sides)
    k.at(0, 0, 0, s < 0 ? Math.PI : 0, () => {
      face(k, 0, top - 0.032, d / 2 + 0.003, w - 0.093, 0.012, led)
      for (const y of [lower, top]) {
        const span = w - (y === top ? 0.044 : 0.238)
        if (shoes && y === lower) {
          k.at(0, 0, d / 4, 0, () => cartons(k, span, lower, (i) => stock[(index + i) % stock.length]))
          continue
        }
        const n = Math.max(1, Math.floor(span / (shoes ? 0.37 : optics ? 0.278 : 0.433)))
        for (let i = 0; i < n; i++) {
          const x = ((i + 0.5) / n - 0.5) * span
          const tint = stock[(index + i + s + (y === top ? 1 : 3)) % stock.length]
          if (optics) sunglasses(k, x, y, 0.317 * d, tint)
          else if (shoes) k.at(x, y, d / 4, -0.36, () => shoe(k, cut === 'boot', tint, true))
          else
            k.at(x, y, d / 4, y === top ? (i - 1) * 0.059 : 0, () =>
              stack(k, 0, 0, 0.39, i % 2 ? 0.245 : 0.19, tint, cut, y === top)
            )
        }
      }
    })
}

function till(k: Kit, f: ShopFixture, look: Look) {
  const [cut, frame, lining, accent] = look
  const y = f.height - 0.29
  const w = f.width - 0.016
  const d = f.depth - 0.016
  k.box(0, 0.046, 0, w - 0.132, 0.092, d - 0.119, ink)
  k.box(0, (y + 0.03) / 2, 0, w - 0.051, y - 0.154, d - 0.068, lining)
  k.box(0, y - 0.031, 0, w, 0.062, d, frame)
  face(k, 0, y - 0.085, d / 2 - 0.031, w - 0.073, 0.022, led)
  for (const s of sides) face(k, s * w * 0.331, 0.509, d / 2 - 0.029, 0.018, 0.813, frame)
  shopTill(k, f)
  if (w < 1.13) return
  if (cut === 'boot' || cut === 'trainer')
    k.at(-0.3 * w, y, 0, 0.15, () => shoe(k, cut === 'boot', accent, true))
  else if (cut === 'glasses') sunglasses(k, -0.31 * w, y, 0.095, accent)
  else stack(k, -0.288 * w, y, 0.322, 0.119, accent, cut, true)
  // Paper shopping bag with two folded cord handles.
  const x = w * 0.316
  k.box(x, y + 0.091, 0, 0.244, 0.182, 0.113, frame)
  face(k, x, y + 0.091, 0.06, 0.093, 0.052, accent)
  for (const s of sides) {
    const z = 0.048 * s
    for (const j of sides) face(k, x + j * 0.047, y + 0.219, z, 0.009, 0.074, ink)
    face(k, x, y + 0.258, z, 0.102, 0.009, ink)
  }
}

export function shopFashion(k: Kit, shop: Shop, f: ShopFixture, index: number) {
  const look = looks[shop.name] ?? (shop.kind === 'shoes' ? looks.Office : looks['Ellis Brigham'])
  const sports = shop.name === 'Sports Direct'
  if (f.kind === 'counter') return till(k, f, look)
  if (f.kind === 'wall') return wardrobe(k, f, look, index, sports)
  if (f.kind === 'island') {
    const w = Math.max(f.width, f.depth) - 0.018
    const d = Math.min(f.width, f.depth) - 0.018
    k.at(0, 0, 0, f.depth > f.width ? Math.PI / 2 : 0, () => island(k, w, d, f.height, look, index, sports))
  }
}
