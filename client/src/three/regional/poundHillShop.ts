import type { Feature } from '../../geo'
import type { Kit } from '../kit'
import { plate } from './bodleyMasonry'
import { coat } from './homeFinish'
import { both, mews, type Hole, type P2, type V3 } from './honeyMews'
import { paintedSash, slope } from './laneStage'
import { pitch, stack } from './magdaleneVillage'

// Corner shop at 6 Pound Hill, with a dark blue shopfront round its cut corner, a gabled
// parapet with a white plaque over the door and an oriel on the side to Pound Hill.
// https://www.geograph.org.uk/photo/5905495 (24 August 2018), corner and both fronts
// https://capturingcambridge.org/castle/pound-hill/5-pound-hill/ and the pages beside it
//   (undated), side to Pound Hill
// The roof follows the Environment Agency 1 m survey. Openings were read to about 0.15 m.
//
// The frame runs along the front to St Peter's Street from the wall of No. 8, with z towards
// that street and heights above one level of the sea.
export const bricks = coat('gault:#8f7a57').tint,
  slates = coat('slate:#6c7076').tint
const red = coat('brick:#a5513a').tint,
  navy = '#232836',
  deep = '#1a1e29',
  white = '#ebe9e3',
  stone = 'portland:#dccfae',
  iron = '#25272b',
  lead = 'metal:#9aa0a5',
  glass = 'glass:#4b5963'
const eaves = 5.5,
  knee: P2 = [-1.8, 7.3],
  crest: P2 = [-5.1, 9],
  back = 0.5
const level = (z: number) => (z > knee[0] ? eaves - z : z > crest[0] ? knee[1] + ((knee[0] - z) * 1.7) / 3.3 : crest[1] - (crest[0] - z) * back)

/** Leaded pane of blue and amber glass over the shop windows. */
function leaded(k: Kit, l: number, r: number, y0: number, y1: number, z: number) {
  const n = Math.max(3, Math.round((r - l) / 0.42)),
    w = (r - l) / n,
    h = y1 - y0
  k.box((l + r) / 2, (y0 + y1) / 2, z - 0.02, r - l, h, 0.012, '#1b1d22')
  const flat = (points: P2[], tint: string) => plate(k, points, [], z, tint)
  for (let i = 0; i < n; i++) {
    const x = l + i * w,
      tint = i % 2 ? '#9c5a2a' : '#5f8fc4',
      other = i % 2 ? '#7ba5cf' : '#a8683a',
      g = 0.012
    // Octagon in the middle of each bay, with corners of the other colour
    const [a, b, c, d] = [x + w * 0.28, x + w * 0.72, y0 + h * 0.24, y0 + h * 0.76]
    flat([[a + g, c + g], [b - g, c + g], [b - g, d - g], [a + g, d - g]], tint)
    flat([[x + g, y0 + g], [x + w - g, y0 + g], [b - g, c - g], [a + g, c - g]], '#8fa9bf')
    flat([[a + g, d + g], [b - g, d + g], [x + w - g, y1 - g], [x + g, y1 - g]], other)
    flat([[x + g, y0 + 0.04], [a - g, c + g], [a - g, d - g], [x + g, y1 - 0.04]], '#4a6f9c')
    flat([[b + g, c + g], [x + w - g, y0 + 0.04], [x + w - g, y1 - 0.04], [b + g, d - g]], '#8c5530')
  }
}
/** Shop window with a low wall, leaded lights, fascia and cornice over a width from 0 to w. */
function shopWindow(k: Kit, w: number, foot: number, [l, r]: P2, text: string, ends: [boolean, boolean]) {
  const riser = 0.92,
    sill = 0.98,
    split = 2.32,
    top = 2.84
  k.box((l + r) / 2, (foot + riser) / 2, -0.02, r - l, riser - foot, 0.1, navy)
  k.box((l + r) / 2, 0.42 + 0.18, 0.034, r - l - 0.24, 0.42, 0.012, deep)
  k.box((l + r) / 2, sill - 0.03, 0.03, r - l, 0.08, 0.2, navy)
  for (const [a, b] of [[0, l], [r, w]]) {
    k.box((a + b) / 2, (foot + 2.92) / 2, 0.0, b - a, 2.92 - foot, 0.14, navy)
    k.box((a + b) / 2, 0.5, 0.05, b - a, 0.3, 0.1, navy)
    for (let y = 0.85; y < 2.8; y += 0.15) k.box((a + b) / 2, y, 0.072, b - a - 0.05, 0.012, 0.008, deep)
  }
  // Room behind the glass, with paper and glass lamps
  const mid = (l + r) / 2,
    wide = r - l
  k.box(mid, 1.7, -1.25, wide, 1.7, 0.04, '#8b8f94')
  k.box(mid, sill, -0.65, wide, 0.05, 1.2, '#77695a')
  k.box(mid, split + 0.02, -0.65, wide, 0.05, 1.2, '#5e6064')
  for (const s of both) k.box(mid + (s * wide) / 2, 1.7, -0.65, 0.04, 1.6, 1.2, '#6f737a')
  const lamps: [number, number, number][] = [[-0.32, 1.95, 0.13], [-0.14, 2.05, 0.1], [0.05, 1.85, 0.16], [0.24, 2.02, 0.11], [0.38, 1.9, 0.12]]
  lamps.forEach(([u, y, s], i) => {
    const x = mid + u * wide,
      z = -0.45 - (i % 2) * 0.35
    k.ball(x, y, z, s, i % 2 ? s : s * 0.7, s, '#eceae0')
    k.rod(x, y, z, x, split, z, 0.006, '#2a2a2a', 4)
  })
  k.box(mid - wide * 0.2, 1.2, -0.8, 0.5, 0.42, 0.45, '#5c6a76')
  k.box(mid + wide * 0.22, 1.12, -0.7, 0.42, 0.26, 0.42, '#7a4b38')
  k.box(mid, (sill + split) / 2, -0.03, wide - 0.1, split - sill, 0.008, 'plateGlass:#a1b7be')
  for (const s of both) k.box(mid + s * (wide / 2 - 0.03), (sill + top) / 2, -0.02, 0.06, top - sill, 0.08, navy)
  k.box(mid, split, -0.01, wide, 0.07, 0.1, navy)
  leaded(k, l + 0.06, r - 0.06, split + 0.04, top - 0.02, -0.02)
  fascia(k, w, text, 0.125)
  // Scrolled consoles at the ends of the fascia
  ends.forEach((on, i) => {
    if (!on) return
    const x = i ? w - 0.12 : 0.12
    k.box(x, 3.08, 0.14, 0.24, 0.62, 0.2, navy)
    k.cyl(x, 3.4, 0.12, 0.14, 0.14, 0.24, navy, 14, 0, 0, Math.PI / 2)
    for (const y of [2.9, 3.02, 3.14]) k.box(x, y, 0.244, 0.16, 0.05, 0.012, deep)
  })
}
function fascia(k: Kit, w: number, text: string, h: number) {
  k.box(w / 2, 3.08, 0.05, w, 0.48, 0.14, navy)
  k.box(w / 2, 2.88, 0.09, w, 0.06, 0.12, deep)
  k.box(w / 2, 3.36, 0.11, w, 0.1, 0.24, navy)
  k.box(w / 2, 3.44, 0.09, w, 0.05, 0.3, navy)
  k.box(w / 2, 3.475, 0.06, w, 0.02, 0.24, lead)
  const wide = Math.min(w - 0.7, text.length * h * 1.02)
  k.sign(w / 2, 3.09, 0.126, wide, 0.26, text, navy, '#dfe2e6', 0, { font: '"Gill Sans","Gill Sans Nova",Lato,sans-serif', weight: 500, height: 0.5, tracking: 0.18 })
}

function oriel(k: Kit, x: number, top: number) {
  const low = 3.72,
    high = 5.62,
    [half, face, out] = [1.02, 0.55, 0.62]
  const ring: P2[] = [[x - half, 0], [x - face, out], [x + face, out], [x + half, 0]]
  void top
  for (let i = 0; i < 3; i++) {
    const [a, b] = [ring[i], ring[i + 1]],
      w = Math.hypot(b[0] - a[0], b[1] - a[1])
    k.at(a[0], 0, a[1], Math.atan2(a[1] - b[1], b[0] - a[0]), () => {
      plate(k, [[0, low], [w, low], [w, high], [0, high]], [[[0.12, low + 0.24], [w - 0.12, low + 0.24], [w - 0.12, high - 0.2], [0.12, high - 0.2]]], 0, white)
      paintedSash(k, { x: w / 2, y: low + 0.24, w: w - 0.24, h: high - low - 0.44 }, white, { cols: 1, sill: false, net: i === 1 ? 0.5 : 0.95, edge: 0.05 })
      k.box(w / 2, low + 0.2, 0.03, w, 0.06, 0.1, white)
      k.box(w / 2, high - 0.1, 0.04, w + 0.03, 0.08, 0.1, white)
      k.box(w / 2, high, 0.07, w + 0.08, 0.08, 0.16, white)
      k.box(w / 2, high + 0.05, 0.11, w + 0.12, 0.06, 0.1, iron)
    })
  }
  // Moulded foot, and a slate roof in three slopes with lead hips
  for (const [y, d] of [[low - 0.05, 0.0], [low - 0.14, 0.1], [low - 0.22, 0.22]])
    plateFlat(k, [[x - half + d, 0], [x - face + d * 0.6, out - d], [x + face - d * 0.6, out - d], [x + half - d, 0]], y, 0.1)
  const e: V3[] = [[x - half - 0.12, high + 0.06, 0], [x - face - 0.06, high + 0.06, out + 0.13], [x + face + 0.06, high + 0.06, out + 0.13], [x + half + 0.12, high + 0.06, 0]],
    t: V3[] = [[x - 0.5, high + 0.52, 0], [x - 0.3, high + 0.52, 0.12], [x + 0.3, high + 0.52, 0.12], [x + 0.5, high + 0.52, 0]]
  for (let i = 0; i < 3; i++) slope(k, [e[i], e[i + 1], t[i + 1], t[i]], slates)
  slope(k, t, lead)
  for (const i of [1, 2]) k.rod(...e[i], ...t[i], 0.035, lead, 5)
}
/** Prism with a level top and foot. */
function plateFlat(k: Kit, ring: P2[], y: number, h: number) {
  const at = ([x, z]: P2, v: number): V3 => [x, v, z]
  for (let i = 1; i < ring.length; i++) {
    const [a, b] = [ring[i - 1], ring[i]]
    k.tri(at(a, y), at(b, y), at(b, y + h), white)
    k.tri(at(a, y), at(b, y + h), at(a, y + h), white)
  }
  for (let i = 2; i < ring.length; i++) k.tri(at(ring[0], y), at(ring[i], y), at(ring[i - 1], y), white)
}

/** Gabled parapet over the cut corner, with the white plaque. */
function parapet(k: Kit, w: number) {
  const m = w / 2,
    shoulder = 6.65,
    top = 8.05
  const line: P2[] = [[0, 3.4], [w, 3.4], [w, shoulder], [m, top], [0, shoulder]]
  plate(k, line, [], 0.02, bricks)
  k.at(w, 0, -0.3, Math.PI, () => plate(k, line, [], 0, bricks))
  for (const t of both) k.at(t < 0 ? 0 : w, 0, t < 0 ? -0.3 : 0.02, (t * Math.PI) / 2, () => plate(k, [[0, 3.4], [0.32, 3.4], [0.32, shoulder], [0, shoulder]], [], 0, bricks))
  const run = Math.hypot(m, top - shoulder),
    lean = Math.atan2(top - shoulder, m)
  for (const t of both) {
    k.box(m + (t * m) / 2 + t * 0.03, (shoulder + top) / 2 + 0.05, -0.13, run + 0.12, 0.11, 0.42, '#7d7a74', 0, 0, -t * lean)
    // White kneeler with a small shaped foot
    k.box(m + t * (m - 0.02), shoulder - 0.02, -0.1, 0.24, 0.26, 0.4, 'portland:#efece2')
    k.box(m + t * (m - 0.06), shoulder - 0.2, -0.06, 0.18, 0.12, 0.32, 'portland:#e4e0d4')
  }
  // Red tiles in the head of the gable
  plate(k, [[m - 0.5, 6.95], [m + 0.5, 6.95], [m, 7.65]], [], 0.03, red)
  for (let i = 1; i < 5; i++) k.box(m, 6.95 + i * 0.13, 0.034, 1 - i * 0.19, 0.012, 0.006, '#6f3527')
  k.box(m, 6.88, 0.05, 1.3, 0.09, 0.08, bricks)
  // Shaped plaque
  const half: P2[] = [[0.62, 3.62], [0.62, 5.55], [0.53, 5.62], [0.53, 5.78], [0.36, 5.86], [0.3, 6.02], [0.2, 6.14], [0.08, 6.19]]
  const shape: P2[] = [...half.map(([u, v]): P2 => [m + u, v]), ...half.slice().reverse().map(([u, v]): P2 => [m - u, v])]
  plate(k, shape, [], 0.075, '#f3f3f0')
  for (let i = 0; i < shape.length; i++) {
    const [a, b] = [shape[i], shape[(i + 1) % shape.length]]
    k.tri([a[0], a[1], 0.075], [a[0], a[1], 0.02], [b[0], b[1], 0.02], '#d8d8d2')
    k.tri([a[0], a[1], 0.075], [b[0], b[1], 0.02], [b[0], b[1], 0.075], '#d8d8d2')
  }
  // Square mark of the shop: a frame with an upright and a triangle
  const [x, y, s] = [m, 4.68, 0.24]
  for (const t of both) {
    k.box(x + t * s, y, 0.085, 0.045, 2 * s + 0.045, 0.02, navy)
    k.box(x, y + t * s, 0.085, 2 * s - 0.045, 0.045, 0.02, navy)
  }
  k.box(x - 0.12, y + 0.11, 0.084, 0.2, 0.2, 0.018, navy)
  k.box(x - 0.045, y, 0.085, 0.03, 2 * s, 0.02, navy)
  for (const t of both) k.box(x + 0.1 + t * 0.05, y, 0.085, 0.032, 0.46, 0.02, navy, 0, 0, t * 0.22)
}

export function cornerShop(k: Kit, site: Feature) {
  mews(k, site, 3, 10, (s) => {
    const p = site.points.map(s.local),
      { foot } = s,
      [w] = p[4]
    // Front to St Peter's Street
    const twin: Hole[] = [2.72, 3.56].map((x) => ({ x, y: 3.85, w: 0.66, h: 1.42 }))
    s.wall({ a: p[3], b: p[4], from: 3.2, top: eaves + 0.02, tint: bricks, holes: twin }, () => {
      for (const h of twin) {
        paintedSash(k, h, white, { cols: 1, sill: false, net: 0.6, edge: 0.06 })
      }
      k.box(3.14, 4.56, 0, 0.19, 1.42, 0.14, stone)
      k.cyl(3.14, 4.5, 0.08, 0.05, 0.05, 1.2, stone, 10)
      k.box(3.14, 5.16, 0.06, 0.2, 0.12, 0.16, stone)
      k.box(3.14, 3.8, 0.05, 1.7, 0.09, 0.24, stone)
      k.box(3.14, 5.36, 0.012, 1.75, 0.17, 0.05, bricks)
      k.box(w / 2 - 0.15, eaves - 0.13, 0.03, w - 0.3, 0.18, 0.08, red)
      k.rod(0, eaves - 0.12, 0.24, w - 0.1, eaves - 0.12, 0.24, 0.055, iron, 6)
      k.rod(0.06, eaves - 0.1, 0.09, 0.06, foot, 0.09, 0.05, iron, 7)
      shopWindow(k, w, foot, [1.05, w - 0.55], 'EVE WALDRON DESIGN', [true, false])
    })
    // Cut corner with the doors
    const cut = Math.hypot(p[5][0] - p[4][0], p[5][1] - p[4][1]),
      turn = Math.atan2(p[4][1] - p[5][1], p[5][0] - p[4][0])
    k.at(p[4][0], 0, p[4][1], turn, () => {
      parapet(k, cut)
      const m = cut / 2,
        g = s.ground(p[4][0] + 0.6, p[4][1] - 0.6),
        lo = Math.max(g, 0.2)
      for (const t of both) k.box(m + t * (m - 0.15), (foot + 2.92) / 2, 0, 0.3, 2.92 - foot, 0.16, navy)
      k.box(m, (lo + 2.88) / 2, -0.22, cut - 0.6, 2.88 - lo, 0.04, deep)
      for (const t of both) {
        const x = m + t * 0.32
        for (const u of both) k.box(x + u * 0.27, lo + 1.02, -0.17, 0.08, 2.0, 0.06, navy)
        for (const y of [lo + 0.1, lo + 0.72, lo + 1.98]) k.box(x, y, -0.17, 0.46, y < lo + 0.2 ? 0.2 : 0.09, 0.06, navy)
        k.box(x, lo + 0.42, -0.19, 0.46, 0.5, 0.03, navy)
        k.box(x, lo + 1.35, -0.19, 0.46, 1.16, 0.012, glass)
      }
      k.box(m + 0.1, lo + 1.45, -0.18, 0.18, 0.1, 0.006, '#dfe0dc')
      k.box(m, lo + 2.1, -0.16, cut - 0.6, 0.1, 0.1, navy)
      k.box(m, lo + 2.4, -0.19, cut - 0.66, 0.42, 0.012, 'glass:#39424c')
      k.box(m, lo - 0.08, -0.05, cut - 0.6, 0.2, 0.36, 'portland:#a39c8c')
      fascia(k, cut, 'INTERIORS', 0.14)
    })
    // Side to Pound Hill
    const side = Math.hypot(p[6][0] - p[5][0], p[6][1] - p[5][1]),
      crown = Array.from({ length: 6 }, (_, i) => [0, 0.24, 3.57, side][i]).filter((x) => x !== undefined).map((x): P2 => [x, level(p[5][1] + ((p[6][1] - p[5][1]) * x) / side) + 0.14])
    const right: Hole[] = [
      { x: 5.6, y: 0.95, w: 1.08, h: 1.78 },
      { x: 5.5, y: 3.8, w: 1.02, h: 1.62 },
    ]
    s.wall({ a: p[5], b: p[6], top: crown, tint: bricks, holes: [...right, { x: 1.92, y: foot + 0.02, w: 3.84, h: 3.1 - foot, deep: 0 }] }, () => {
      shopWindow(k, 3.9, foot, [0.42, 3.42], 'EVE WALDRON DESIGN', [false, true])
      oriel(k, 1.95, 6)
      for (const h of right) {
        paintedSash(k, h, white, { cols: 1, sill: false, net: 0.95, edge: 0.06 })
        k.box(h.x, h.y - 0.05, 0.03, h.w + 0.24, 0.1, 0.22, stone)
        k.box(h.x + 0.02, h.y + h.h + 0.13, 0.012, h.w + 0.5, 0.26, 0.05, stone)
      }
      k.sign(6.75, 3.55, 0.03, 0.78, 0.15, 'POUND HILL', '#f0efe9', '#22242a', 0, { weight: 600, height: 0.62 })
      // Red verge over the gable, with a moulded shoulder at either end
      crown.slice(1).forEach(([x, y], i) => {
        const [u, v] = crown[i]
        plate(k, [[u, v - 0.34], [x, y - 0.34], [x, y], [u, v]], [], 0.02, red)
        k.box((u + x) / 2, (v + y) / 2 + 0.03, -0.1, Math.hypot(x - u, y - v) + 0.05, 0.09, 0.34, red, 0, 0, Math.atan2(y - v, x - u))
      })
      k.box(0.16, (5.55 + crown[0][1]) / 2, 0.02, 0.3, crown[0][1] - 5.55, 0.1, red)
      k.box(0.13, 5.5, 0.03, 0.22, 0.2, 0.14, red)
      k.box(side - 0.16, crown[crown.length - 1][1] - 0.22, 0.02, 0.32, 0.5, 0.12, red)
      k.rod(7.35, 7.2, 0.09, 7.35, foot, 0.09, 0.055, 'metal:#5d6063', 7)
      k.rod(3.05, 5.6, 0.08, 3.05, 4.4, 0.08, 0.035, iron, 6)
      k.rod(3.05, 4.4, 0.08, 3.98, 4.0, 0.08, 0.035, iron, 6)
      k.rod(3.98, 4.0, 0.08, 3.98, foot, 0.08, 0.035, iron, 6)
    })
    // Back, and the party wall with No. 8
    const slant = (a: P2, b: P2): P2[] => {
      const d = Math.hypot(b[0] - a[0], b[1] - a[1]),
        stops = [0, 1, ...[knee[0], crest[0]].map((z) => (z - a[1]) / (b[1] - a[1])).filter((t) => t > 0.02 && t < 0.98)].sort((m, n) => m - n)
      return stops.map((t): P2 => [t * d, level(a[1] + (b[1] - a[1]) * t)])
    }
    const pane: Hole = { x: 2.15, y: 3.9, w: 0.9, h: 1.45 }
    s.wall({ a: p[6], b: p[0], top: level(-9.75), tint: bricks, holes: [pane] }, () => paintedSash(k, pane, white, { cols: 1 }))
    s.wall({ a: p[0], b: p[1], top: slant(p[0], p[1]), tint: bricks })
    s.wall({ a: p[1], b: p[2], top: level(-8.3), tint: bricks })
    s.wall({ a: p[2], b: p[3], from: 2, top: slant(p[2], p[3]), tint: bricks })
    // Slates
    const edge = (z: number) => (z > p[5][1] ? w + ((p[5][0] - w) * z) / p[5][1] : p[5][0] + ((p[6][0] - p[5][0]) * (z - p[5][1])) / (p[6][1] - p[5][1])) - 0.02,
      left = (z: number) => (p[2][0] * Math.min(0, z)) / p[2][1],
      at = (x: number, z: number): V3 => [x, level(z) + 0.02, z]
    const lay = (points: V3[]) => pitch(k, points, slates, '#3b3833')
    lay([at(0, 0.24), at(w, 0.24), at(w, 0), at(edge(p[5][1]), p[5][1]), at(edge(knee[0]), knee[0]), at(left(knee[0]), knee[0])])
    lay([at(left(knee[0]), knee[0]), at(edge(knee[0]), knee[0]), at(edge(crest[0]), crest[0]), at(left(crest[0]), crest[0])])
    lay([at(left(crest[0]), crest[0]), at(edge(crest[0]), crest[0]), at(edge(-8.3), -8.3), at(left(-8.3), -8.3)])
    lay([at(p[1][0], -8.3), at(edge(-8.3), -8.3), at(edge(-9.95), -9.95), at(p[0][0] - 0.05, -9.95)])
    k.rod(left(crest[0]), crest[1] + 0.05, crest[0], edge(crest[0]), crest[1] + 0.05, crest[0], 0.07, red, 6)
    for (let x = 0.7; x < 6.8; x += 0.3) k.box(x, crest[1] + 0.13, crest[0], 0.05, 0.1, 0.04, red)
    k.rod(p[0][0], level(-9.95) - 0.04, -9.98, p[6][0], level(-9.95) - 0.04, -9.98, 0.055, iron, 6)
    // Small roof behind the parapet
    k.at((p[4][0] + p[5][0]) / 2, 0, (p[4][1] + p[5][1]) / 2, turn, () => {
      const half = cut / 2
      for (const t of both) lay([[0, 7.95, -0.25], [t * half, 6.6, -0.25], [t * half, 6.6, -2.2], [0, 7.95, -3.4]])
      for (const t of both) k.at(t * half, 0, t < 0 ? -1.6 : -0.25, (t * Math.PI) / 2, () => plate(k, [[0, 5.2], [1.35, 5.2], [1.35, 6.6], [0, 6.6]], [], 0, bricks))
      k.rod(0, 7.98, -0.2, 0, 7.98, -3.4, 0.05, lead, 5)
    })
    stack(k, 0.42, -4.4, 0.72, 1.05, 7.6, 10.35, bricks, { pots: 3, pot: '#b4482f', cap: red })
    k.box(0.42, 9.72, -4.4, 0.8, 0.09, 1.13, red)
  })
}

/** Lower wing of brown brick beyond the shop. Its openings were not seen. */
export function shopWing(k: Kit, site: Feature) {
  mews(k, site, 2, 9.85, (s) => {
    const p = site.points.map(s.local),
      { foot } = s,
      [w] = p[3],
      high = 6.15,
      ridge: P2 = [-1.3, 6.72],
      rear = 5.45
    const y = (z: number) => (z > ridge[0] ? ridge[1] + ((high - ridge[1]) * (z - ridge[0])) / -ridge[0] : ridge[1] + ((rear - ridge[1]) * (z - ridge[0])) / (-4.2 - ridge[0]))
    const upper: Hole[] = [1.3, 3.45, 5.6].map((x) => ({ x, y: 3.75, w: 0.92, h: 1.55 })),
      lower: Hole[] = [1.3, 5.6].map((x) => ({ x, y: 0.95, w: 0.95, h: 1.65 })),
      sill = s.ground(3.45, 0.2) + 0.14,
      door: Hole = { x: 3.45, y: sill, w: 0.98, h: 2.4 }
    s.wall({ a: p[2], b: p[3], top: high, tint: bricks, holes: [...upper, ...lower, door] }, () => {
      for (const h of [...upper, ...lower]) {
        paintedSash(k, h, white, { cols: 1, sill: false, net: h.y < 2 ? 0.5 : 0, edge: 0.06 })
        k.box(h.x, h.y - 0.05, 0.03, h.w + 0.2, 0.1, 0.22, stone)
        k.box(h.x, h.y + h.h + 0.11, 0.012, h.w + 0.36, 0.22, 0.05, stone)
      }
      for (const t of both) k.box(3.45 + t * 0.45, sill + 1.2, -0.06, 0.08, 2.4, 0.1, white)
      k.box(3.45, sill + 2.36, -0.06, 0.82, 0.08, 0.1, white)
      k.box(3.45, sill + 2.02, -0.06, 0.82, 0.07, 0.1, white)
      k.box(3.45, sill + 2.19, -0.09, 0.82, 0.28, 0.012, glass)
      k.box(3.45, sill + 1, -0.09, 0.82, 2, 0.05, '#26303f')
      for (const t of both) for (const [v, h] of [[0.5, 0.62], [1.42, 0.86]]) k.box(3.45 + t * 0.19, sill + v, -0.062, 0.26, h, 0.012, '#1d2532')
      k.box(3.45, sill + 2.5, 0.012, 1.35, 0.22, 0.05, stone)
      k.box(3.45, sill - 0.07, 0.1, 1.2, 0.16, 0.4, 'portland:#a39c8c')
      k.box(w / 2, high - 0.13, 0.03, w, 0.16, 0.07, red)
      k.rod(0, high - 0.02, 0.16, w, high - 0.02, 0.16, 0.055, iron, 6)
      k.rod(w - 0.12, high - 0.05, 0.08, w - 0.12, foot, 0.08, 0.045, iron, 6)
    })
    s.wall({ a: p[3], b: p[0], top: [[0, high], [-ridge[0], ridge[1]], [4.16, rear]], tint: bricks })
    s.wall({ a: p[0], b: p[1], top: rear, tint: bricks })
    s.wall({ a: p[1], b: p[2], from: 1, top: [[0, rear], [4.3 + ridge[0], ridge[1]], [4.3, high]], tint: bricks })
    const r = w + 0.12
    slope(k, [[0, y(0.2), 0.2], [r, y(0.2), 0.2], [r, ridge[1], ridge[0]], [0, ridge[1], ridge[0]]], slates)
    slope(k, [[0, ridge[1], ridge[0]], [r, ridge[1], ridge[0]], [r, y(-4.45), -4.45], [0.3, y(-4.45), -4.45]], slates)
    k.rod(0, ridge[1] + 0.02, ridge[0], r, ridge[1] + 0.02, ridge[0], 0.07, 'slate:#8b7f78', 6)
    k.rod(0.4, y(-4.4) - 0.05, -4.42, r, y(-4.4) - 0.05, -4.42, 0.05, iron, 6)
  })
}
