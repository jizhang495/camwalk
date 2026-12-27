import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import {
  inside,
  jlApproach,
  jlDisplays,
  jlEntrance as ground,
  jlHead,
  jlLintel,
  jlPassage,
  jlTurns,
  jlUpperEntrance,
} from './jlApproach'
import { beauty, beautyWall } from './jlBeauty'
import { electricalWall } from './jlElectrical'
import { fashionWall } from './jlFashion'
import { jlLift } from './jlPlan'
import { jlSpot } from './jlShell'
import { first, second, type Slab, type Wall } from './levels'
import { print } from './lionShops'
import { galleryPaving } from './mallGallery'

// The ground fascia belongs to the atrium. Both bridges end in open
// portals, with a smaller version of the lightbox above the same free path.
const ivory = '#f3ede2'
const silver = 'metal:#bcb7ae'
const oak = '#b88c60'
const lamp = '!#fff8ec'
const glow = '!#ffe6ac'
const brass = 'metal:#edb776'
const bronze = '#614130'
const ink = '#22232a'
// M·A·C faces the atrium. Inside, Lancôme leads to Home Fragrance.
const windows = [(k: Kit, bay: number) => beautyWall(k, bay ? 2 : 0), fashionWall, electricalWall]

function edge(k: Kit, a: Vec2, b: Vec2, paint: (width: number) => void) {
  const dx = b[0] - a[0],
    ds = b[1] - a[1]
  k.at((a[0] + b[0]) / 2, 0, -(a[1] + b[1]) / 2, Math.atan2(ds, dx), () => paint(Math.hypot(dx, ds)))
}

function arcadeSign(k: Kit, y: number, z: number, yaw: number) {
  k.sign(0, y, z, 1.94, 0.258, 'Grand Arcade', 'transparent', '#fff8ec', yaw, {
    font: 'Arial',
    weight: 500,
    height: 0.88,
  })
}

// The entrance is hidden around the return bend until the last few steps.
function directions(k: Kit, level: number) {
  k.box(0, 1.64, 0.018, 3.2, 0.684, 0.04, silver)
  k.box(0, 1.64, 0.044, 3.16, 0.644, 0.02, '#29433f')
  k.sign(-1.285, 1.64, 0.064, 0.41, 0.41, jlLift.labels[level + 1], '#29433f', '#fffcf7', 0, { font: 'Arial' })
  arcadeSign(k, 1.64, 0.064, 0)
  k.box(1.25, 1.64, 0.061, 0.336, 0.033, 0.01, lamp)
  for (const side of [-1, 1])
    k.box(1.36, 1.64 + side * 0.06, 0.063, 0.18, 0.033, 0.01, lamp, 0, 0, (-side * Math.PI) / 4)
}

function opening(k: Kit, level: number) {
  const [a, b] = level ? jlUpperEntrance : ground
  const head = jlHead[level],
    h = jlLintel[level]
  edge(k, a, b, (w) => {
    if (level) {
      for (const side of [-1, 1]) {
        k.box(side * (w / 2 + 0.04), h / 2, -0.09, 0.08, h, 0.18, silver)
        k.box(side * (w / 2 - 0.13), 0.56, -0.035, 0.07, 1.12, 0.07, 'metal:#333943')
      }
      k.box(0, (h + head) / 2, -0.124, w + 0.16, head - h, 0.212, ivory)
      k.box(0, h + 0.22, -0.002, w + 0.16, 0.44, 0.038, lamp)
      k.sign(0, h + 0.294, 0.027, 2.22, 0.204, 'JOHN LEWIS', 'transparent', ink, 0, {
        font: 'Arial',
        weight: 600,
        tracking: 0.248,
        height: 0.88,
      })
      k.sign(0, h + 0.112, 0.027, 1.24, 0.124, '& PARTNERS', 'transparent', ink, 0, {
        font: 'Arial',
        weight: 600,
        tracking: 0.224,
        height: 0.94,
      })
    }
    const back = level ? -0.23 : -1.02
    k.box(0, h + 0.209, back - 0.021, w, 0.418, 0.04, '#29433f')
    arcadeSign(k, h + 0.207, back - 0.052, Math.PI)
  })
}

// The open hall in the Cambridge photo has dark cosmetics counters,
// pin lights and opal pendants. Keep all merchandise behind the wall line.
// https://www.retail-week.com/health-and-beauty/watch-inside-john-lewis-new-beauty-studio-concept/7030557.article
function perfumeCase(k: Kit, w: number, rose: boolean) {
  const colours = rose ? ['#db9b66', '#ab3a51', '#f3bda0'] : ['#b57438', '#427979', '#dbbf67']
  k.box(0, 1.515, -0.53, w, 3.03, 0.06, rose ? '#58212d' : '#203b40')
  k.box(0, 0.353, -0.265, w, 0.706, 0.51, ink)
  k.box(0, 2.793, -0.265, w, 0.474, 0.51, ink)
  for (const y of [0.122, 0.636, 2.606, 2.948]) print(k, 0, y, -0.006, w, 0.022, brass)
  for (const side of [-1, 1]) {
    k.box(side * (w / 2 - 0.038), 1.515, -0.258, 0.076, 3.03, 0.516, bronze)
    k.box(side * (w / 2 - 0.13), 1.631, -0.144, 0.033, 1.851, 0.033, glow)
  }
  for (let row = 0; row < 3; row++) {
    const y = 0.79 + row * 0.605
    k.box(0, y - 0.045, -0.268, w - 0.152, 0.09, 0.468, bronze)
    print(k, 0, y - 0.036, -0.03, w - 0.185, 0.035, glow)
    for (let i = -2; i <= 2; i++) {
      const x = i * (w - 0.58) * 0.22
      const h = (i % 2 ? 0.169 : 0.244) + row * 0.019
      k.box(x, y + h / 2, -0.239, 0.186, h, 0.125, colours[(row + Math.abs(i)) % 3])
      k.box(x, y + h + 0.038, -0.239, 0.103, 0.076, 0.091, brass)
      print(k, x, y + h * 0.55, -0.172, 0.125, 0.088, ivory)
      print(k, x - 0.077, y + h / 2, -0.172, 0.009, h * 0.88, glow)
    }
  }
}

function pendants(k: Kit, head: number) {
  k.box(0, head - 0.035, 0, 5.39, 0.07, 0.123, bronze)
  k.box(0, head - 0.076, 0, 5.29, 0.013, 0.058, glow)
  for (const x of [-2.24, 0, 2.24]) {
    const y = x ? 3.42 : 3.61
    k.box(x, (head + y) / 2, 0, 0.017, head - y, 0.017, bronze)
    k.cyl(x, y + 0.144, 0, 0.039, 0.075, 0.094, brass, 8)
    k.cyl(x, y, 0, 0.069, 0.122, 0.229, glow, 8)
    k.cyl(x, y - 0.152, 0, 0.122, 0.089, 0.076, lamp, 8)
  }
}

// A deeper bay at the second bend lets the rounded beauty counter read
// from both sides of the approach without projecting into the aisle.
function makeupBay(k: Kit) {
  k.box(0, 1.515, -3.125, 5.72, 3.03, 0.05, bronze)
  k.box(0, -0.025, -1.55, 5.72, 0.05, 3.1, '#b8a38a')
  k.box(0, 2.997, -1.55, 5.72, 0.066, 3.1, '#ebd5b6')
  for (const side of [-1, 1]) {
    k.box(side * 2.819, 1.515, -1.55, 0.082, 3.03, 3.1, bronze)
    k.box(side * 2.814, 1.515, 0.005, 0.031, 2.91, 0.014, brass)
    k.box(side * 1.77, 2.946, -1.55, 0.077, 0.036, 2.76, glow)
    print(k, side * 1.39, 1.67, -3.093, 2.703, 2.452, '#c58d6f')
  }
  k.at(0, 0, -1.54, 0, () => k.later(() => beauty(k, 0)))
}

// Original folded strips inspired by the metal ribbon in the perfumery.
// Keep both sweeps entirely inside the 160 mm wall lining.
// https://www.workplaceart.co.uk/projects/retail/john-lewis-cambridge/
function ribbon(k: Kit, span: number, reverse: boolean) {
  const width = span - 0.64
  const panel = '#ebdac1'
  k.box(0, 1.61, -0.146, width, 1.72, 0.038, reverse ? '#58212d' : '#203b40')
  k.box(0, 0.375, -0.085, span + 0.018, 0.75, 0.16, panel)
  k.box(0, 2.75, -0.085, span + 0.018, 0.56, 0.16, panel)
  for (const side of [-1, 1]) {
    k.box(side * (width / 2 + 0.16), 1.61, -0.085, 0.338, 1.72, 0.16, panel)
    k.box(side * (width / 2 - 0.016), 1.61, -0.065, 0.032, 1.72, 0.13, brass)
    k.box(0, 1.61 + side * 0.844, -0.065, width - 0.064, 0.032, 0.13, brass)
  }

  type Point = [number, number, number]
  for (const side of [-1, 1]) {
    const metal = side > 0 ? brass : silver
    function section(t: number) {
      const a = Math.PI * (reverse ? 1.76 * t - 0.43 : 2.4 * t + 0.11)
      const x = (t - 0.5) * (width - 0.32)
      const sweep = 0.234 * Math.sin(a + (reverse ? 1.84 : 0.96)) - 0.118 * Math.cos(1.83 * a)
      const y = 1.61 + sweep + side * 0.33 * Math.sin(a)
      // The bands swap depth at their widest separation.
      const z = -0.072 + side * 0.037 * Math.cos(a)
      const twist = Math.sin(1.5 * a + side * 0.55)
      const radius = 0.009 + Math.sin(Math.PI * t) * (0.056 + 0.118 * twist * twist)
      const lower: Point = [x, y - radius, z - 0.014 * twist]
      const upper: Point = [x, y + radius, z + 0.014 * twist]
      return { lower, upper, light: 1.06 + 0.73 * Math.cos(3 * a) }
    }
    let p = section(0)
    for (let i = 1; i <= 24; i++) {
      const q = section(i / 24)
      k.tri(p.lower, q.lower, q.upper, metal, undefined, [0.33 * p.light, 0.33 * q.light, q.light])
      k.tri(p.lower, q.upper, p.upper, metal, undefined, [0.33 * p.light, q.light, p.light])
      p = q
    }
  }
}

// The displays are estimates. Reuse the adjacent department's furniture,
// set back into the wall so the whole concourse stays clear.
function lining(k: Kit, wall: Wall, level: number) {
  const display = jlDisplays.get(wall)
  const head = jlHead[level],
    h = 3.03
  edge(k, wall.a, wall.b, (w) => {
    const feature = wall.a === jlPassage[0]
    const timber = !level && wall.a === jlTurns[0]
    function panelling(l: number, r: number) {
      const centre = (l + r) / 2,
        span = r - l
      k.box(centre, 0.069, -0.001, span, 0.138, 0.012, silver)
      print(k, centre, 0.166, 0.001, span, 0.024, brass)
      if (!level && !timber && span > 4) return k.at(centre, 0, 0, 0, () => ribbon(k, span, feature))
      k.box(centre, h / 2, -0.085, span + 0.018, h, 0.16, timber ? '#946544' : '#ebdac1')
      const count = Math.max(1, Math.round(span / (timber ? 0.39 : 1.24)))
      for (let i = 1; i < count; i++) {
        print(k, l + (i * span) / count, 1.59, 0.002, timber ? 0.021 : 0.012, 2.86, timber ? bronze : '#baa58c')
      }
    }
    k.box(0, (h + head) / 2, -0.085, w + 0.018, head - h, 0.16, '#dfcdb5')
    k.box(0, h + 0.041, 0.008, w, 0.082, 0.029, oak)
    k.box(0, h + 0.098, 0.003, w, 0.026, 0.018, lamp)
    if (wall.a === jlTurns[level]) directions(k, level)
    if (wall.a === inside) {
      panelling(-w / 2, -w / 2 + 0.3)
      k.at(-w / 2 + 1.25, 0, 0, 0, () => perfumeCase(k, 1.9, false))
      return panelling(-w / 2 + 2.2, w / 2)
    }
    if (wall.b === jlPassage[0]) {
      panelling(-w / 2, -2.86)
      makeupBay(k)
      return panelling(2.86, w / 2)
    }
    if (!display) return panelling(-w / 2, w / 2)
    const { kind, offset } = display
    panelling(-w / 2, offset - 2.86)
    if (feature) {
      const width = w / 2 - offset - 2.86
      k.at(w / 2 - width / 2, 0, 0, 0, () => perfumeCase(k, width, true))
      k.at(offset + 0.4, 0, 0.9, 0, () => pendants(k, head))
    } else panelling(offset + 2.86, w / 2)
    k.at(offset, 0, -0.405, 0, () => {
      k.box(0, h / 2, -0.411, 5.72, h, 0.036, '#61534b')
      for (const side of [-1, 1]) k.box(side * 2.832, h / 2, 0, 0.062, h, 0.84, oak)
      k.box(0, h - 0.016, 0, 5.6, 0.032, 0.814, lamp)
      k.box(0, 0.012, 0, 5.6, 0.024, 0.814, silver)
      k.later(() => windows[level](k, kind))
    })
  })
}

// Bilinear grid keeps the shop's twin downlights centred even on skew bays.
function ceiling(k: Kit, [a, b, c, d]: Slab['points'], head: number) {
  type Point = [number, number, number]
  const steps = (p: Vec2, q: Vec2) => Math.max(1, Math.round(Math.hypot(p[0] - q[0], p[1] - q[1]) / 2.85))
  const cols = steps(a, b),
    rows = steps(b, c)
  function at(i: number, j: number): Point {
    const u = i / cols,
      v = j / rows
    const coord = (n: number) => (1 - v) * ((1 - u) * a[n] + u * b[n]) + v * ((1 - u) * d[n] + u * c[n])
    return [coord(0), head, -coord(1)]
  }
  for (let i = 0; i < cols; i++)
    for (let j = 0; j < rows; j++) {
      const centre = at(i + 0.5, j + 0.5)
      const corners = [at(i, j), at(i, j + 1), at(i + 1, j + 1), at(i + 1, j)]
      for (let n = 0; n < 4; n++)
        k.tri(centre, corners[n], corners[(n + 1) % 4], '!#c5bfb7', undefined, [1.07, 0.95, 0.95])
      jlSpot(k, centre[0], -centre[2], head, false)
    }
}

export function jlEntrance(k: Kit, level: number) {
  const y = [0, first, second][level]
  if (y === undefined) return
  k.at(0, y, 0, 0, () => {
    for (const slab of jlApproach.slabs)
      if (!slab.ceiling && slab.y === y) {
        k.later(() => galleryPaving(k, slab.points, 0))
        k.later(() => ceiling(k, slab.points, jlHead[level]))
      }
    for (const wall of jlApproach.walls) if (wall.base === y) lining(k, wall, level)
    opening(k, level)
  })
}
