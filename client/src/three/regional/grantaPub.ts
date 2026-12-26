import type { Feature, Vec2 } from '../../geo'
import { elevation, type Point } from '../blocks/botolphMasonry'
import type { Kit } from '../kit'
import { walkHeight } from '../walkHeight'
import {
  arc,
  arched,
  basket,
  brickwork,
  hole,
  iron,
  ledge,
  pipe,
  sill,
  surround,
  trim,
  white,
  type Hole,
} from './grantaParts'
import {
  bankEast,
  bankWest,
  flight,
  floorAt,
  landing,
  long,
  northEast,
  northWest,
  onFront,
  porch,
  porchEnd,
  pubLevel,
  rearEast,
  rearNorth,
  sideStair,
  southEast,
  southWest,
  verandah,
} from './grantaPlan'
import { coat, face } from './homeFinish'
import { flat } from './maltingHouse'
import { sillPots } from './maltingLaneParts'

// The Granta, 14 Newnham Terrace, Newnham Road. Inn and brewery opened in 1865. Views on
// Geograph under CC BY-SA 2.0: road side 5426559 (JThomas, 10 June 2017), 6438338 (John
// Sutton, 10 April 2020, with the letters and the picture sign of today) and 4124303
// (N Chadwick, 28 May 2014). Pond side 2700959 and 2701041 (Roger Kidd, 17 November 2011),
// 5414784 (Mat Fascione, 28 May 2017), 6474041 (15 May 2020), 6740718 (28 January 2021)
// and 7000395 (25 October 2021), all John Sutton, and 7498554 (Mark Percy, 23 May 2023).
// Bays and storeys without planting: https://capturingcambridge.org/newnham/newnham-road/
// 14-newnham-road-granta-hotel-inn/ (1925). Heights are from the 1 m laser survey.
const pale = coat('gault:#cbc19b'),
  worn = coat('gault:#b5a884'),
  river = coat('gault:#ab8c68'),
  back = coat('gault:#a89b7a'),
  slates = 'slate:#8f9498',
  lead = 'metal:#b5bfc6',
  coping = '#988c74',
  timber = '#dbdacf',
  boards = '#cfcfc5',
  sheet = 'metal:#9a9b97',
  dark = '#3b454e',
  up: Point = [0, 1, 0]
/** The figures below are heights over the pavement by the gable. */
const road = 0.2
const bands: [number, typeof pale][] = [
  [4.66 + road, worn],
  [99, pale],
]
const wallTop = 8.1 + road,
  ridge = 11.2 + road,
  rearTop = 7.25 + road

/** South slope from the wall top to the break and the ridge: metres in from the wall, then height. */
const mansard: Vec2[] = [
  [0.4, wallTop],
  [0.55, wallTop + 0.68],
  [0.76, wallTop + 1.24],
  [1.05, wallTop + 1.62],
  [2.42, ridge],
]
const deep = 4.86
/** A place on the plan of the front house: along from the road, in from the south wall. */
function spot(u: number, v: number, y: number): Point {
  const [s, t] = [u / long, v / deep],
    lerp = (i: 0 | 1) => {
      const a = southWest[i] + (southEast[i] - southWest[i]) * s,
        b = northWest[i] + (northEast[i] - northWest[i]) * s
      return a + (b - a) * t
    }
  return [lerp(0), y, lerp(1)]
}

const line = (k: Kit, w: number, y: number, tint = '#aca183') => k.box(0, y, 0.012, w + 0.03, 0.07, 0.045, tint)

/** Gable to the road with four arched openings over one another. */
function roadGable(k: Kit, site: Feature) {
  elevation(k, site, northWest, southWest, (w, base) => {
    const cellar = hole(0.02, 0.74, base + 0.02, 0.9 + road, 0.37, 0.16),
      ground = hole(0.02, 0.8, 1.68 + road, 3.57 + road, 0.38),
      first = hole(0, 0.78, 4.84 + road, 6.66 + road, 0.36),
      attic = hole(-0.02, 0.66, 7.78 + road, 9.36 + road, 0.33)
    const half = w / 2
    const sides = mansard.map(([v, y]): Vec2 => [half - v, y])
    const line0: Vec2[] = [
      [half, wallTop],
      ...sides.slice(0, -1),
      [0, ridge + 0.05],
      ...sides
        .slice(0, -1)
        .reverse()
        .map(([x, y]): Vec2 => [-x, y]),
      [-half, wallTop],
    ]
    const top = (x: number) => {
      const u = Math.abs(x)
      if (u >= half - mansard[0][0]) return wallTop
      for (let i = 1; i < line0.length; i++) {
        const [[a, y], [b, z]] = [line0[i - 1], line0[i]]
        if (u <= a + 1e-6 && u >= b - 1e-6) return a === b ? z : y + ((z - y) * (a - u)) / (a - b)
      }
      return wallTop
    }
    brickwork(k, w, {
      low: base,
      top,
      bends: line0.map(([x]) => x),
      bands,
      holes: [cellar, ground, first, attic],
    })
    surround(k, cellar, { peak: 0, blocks: false, wide: 0.19 })
    surround(k, ground, { peak: 0.1 })
    surround(k, first, { peak: 0.08 })
    surround(k, attic, { peak: 0.1, legs: 1.2, blocks: false, wide: 0.19 })
    // The cellar has a boarded hatch.
    k.box(cellar.x, (base + cellar.head) / 2, -0.13, cellar.w, cellar.head - base, 0.03, '#2e3a3b')
    arched(k, ground, { cols: 3, lower: 1, fan: true })
    arched(k, first, { cols: 2, pane: 'glass:#2b3036', tint: '#5a5650' })
    arched(k, attic, { cols: 2 })
    for (const o of [ground, first, attic]) ledge(k, o, '#3d3a35', 0.08)
    line(k, w, 4.66 + road)
    line(k, w, 7.2 + road)
    // Raised coping along the gambrel, 0.32 m thick, and the back of the wall behind it.
    for (let i = 1; i < line0.length; i++) {
      const [a, b] = [line0[i - 1], line0[i]],
        d = Math.hypot(b[0] - a[0], b[1] - a[1])
      if (d < 1e-4) continue
      k.box((a[0] + b[0]) / 2, (a[1] + b[1]) / 2 + 0.035, -0.13, d + 0.05, 0.09, 0.42, coping, 0, 0, Math.atan2(a[1] - b[1], a[0] - b[0])) // prettier-ignore
    }
    const rear = line0.map(([x, y]): Point => [x, y, -0.3])
    face(k, [[-half, rearTop - 0.3, -0.3], [half, rearTop - 0.3, -0.3], ...rear], pale, [[-half, 7], [half, 7], ...line0]) // prettier-ignore

    // Black letters under the first floor, and the picture on its bracket by the corner.
    k.sign(-0.02, 4.33 + road, 0.05, 3.1, 0.5, 'THE GRANTA', 'transparent', '#14120f', 0, {
      border: false,
      font: 'Optima, "Gill Sans", Georgia, serif',
      weight: 700,
      height: 0.92,
      pixelsPerMetre: 330,
    })
    k.at(half - 0.4, 0, 0, Math.PI / 2, () => pictureSign(k))
    for (const x of [-1.32, 1.22]) basket(k, x, 2.62 + road)
    // Menu board, with lines too small to read.
    const [mx, my] = [1.72, 1.6 + road]
    k.box(mx, my, 0.025, 0.56, 0.92, 0.04, '#191a1a')
    for (let i = 0; i < 7; i++)
      k.box(
        mx,
        my + 0.34 - i * 0.11,
        0.048,
        i ? 0.2 + 0.05 * ((i * 3) % 4) : 0.26,
        i ? 0.022 : 0.05,
        0.006,
        '#c9c7bf'
      )
    k.box(-1.45, 3.06 + road, 0.02, 0.17, 0.24, 0.03, '#9aa39c')
    pipe(k, -half + 0.1, base, wallTop - 0.4, 0.07)
  })
}
/** In the plane across the wall: local X runs into the building. */
function pictureSign(k: Kit) {
  const [out, y, w, h] = [-0.95, 5.85 + road, 0.98, 0.78]
  k.rod(0, y + h / 2 + 0.08, 0, out - w / 2 - 0.1, y + h / 2 + 0.08, 0, 0.022, iron, 6)
  k.rod(0, y - 0.95, 0, out + 0.1, y - h / 2 - 0.12, 0, 0.02, iron, 6)
  k.box(out, y, 0, w, h, 0.04, iron)
  const bow = arc({ x: out, w, sill: 0, head: y + h / 2 + 0.42, depth: 0, rise: 0.26 }, 0, 8)
  for (let i = 1; i < bow.length; i++) {
    const [a, b] = [bow[i - 1], bow[i]]
    k.rod(...a, 0, ...b, 0, 0.03, iron, 5)
  }
  k.box(out, y + h / 2 + 0.21, 0, w * 0.8, 0.2, 0.025, '#20342b')
  for (const s of [-1, 1])
    k.at(out, y, 0, s > 0 ? 0 : Math.PI, () => {
      // Plain brown and cream picture. The horses of 2020 are only hinted at.
      k.box(0, 0.08, 0.022, w - 0.08, h - 0.24, 0.01, '#7d5136')
      k.box(0, 0.22, 0.028, w - 0.1, 0.17, 0.006, '#d9c6a4')
      k.box(0, -0.1, 0.028, w - 0.1, 0.1, 0.006, '#5b3a28')
      for (const [x, l] of [
        [-0.2, 0.26],
        [0.17, 0.3],
      ]) {
        k.box(x, 0.06, 0.031, l, 0.13, 0.006, '#92603d')
        k.box(x + l / 2, 0.14, 0.031, 0.08, 0.13, 0.006, '#92603d', 0, 0, -0.5)
        for (const f of [-0.4, 0.4]) k.box(x + f * l, -0.05, 0.034, 0.03, 0.14, 0.006, '#6d452e')
      }
      k.sign(0, -h / 2 + 0.085, 0.024, w - 0.1, 0.15, 'THE GRANTA', '#17211d', '#e9dfc4', 0, {
        border: false,
        weight: 700,
        height: 0.74,
        pixelsPerMetre: 420,
      })
    })
}

const bays = [1.95, 4.5, 7.05, 9.6]
const attics = [2.83, 5.55, 8.27]
function southFront(k: Kit, site: Feature) {
  elevation(k, site, southWest, southEast, (w, base) => {
    const at = (u: number) => u - w / 2
    const first = bays.map((u) => hole(at(u), 0.96, 4.9 + road, 6.52 + road, 0.27)),
      ground = [0, 2, 3].map((i) => hole(at(bays[i]), 1.02, 1.22 + road, 3.38 + road, 0.27)),
      door = hole(at(porch.u), 1.3, floorAt, 3.3 + road, 0, 0.3)
    // Shallow sunk panels under the eaves.
    const count = 9,
      panels = Array.from({ length: count }, (_, i) =>
        hole(
          (((i + 0.5) / count) * (w - 0.3) - (w - 0.3) / 2) as number,
          0.88,
          7.42 + road,
          7.96 + road,
          0,
          0.035
        )
      )
    brickwork(k, w, { low: base, top: wallTop, bands, holes: [...first, ...ground, door, ...panels] })
    for (const p of panels)
      face(
        k,
        ([[-1, p.sill], [1, p.sill], [1, p.head], [-1, p.head]] as Vec2[]).map(([s, y]): Point => [p.x + (s * p.w) / 2, y, -p.depth]), // prettier-ignore
        pale,
        ([[-1, p.sill], [1, p.sill], [1, p.head], [-1, p.head]] as Vec2[]).map(([s, y]): [number, number] => [p.x + (s * p.w) / 2, y]) // prettier-ignore
      )
    for (const o of first) {
      arched(k, o, { cols: 2 })
      surround(k, o, { peak: 0.07, wide: 0.19 })
      ledge(k, o)
    }
    for (const o of ground) {
      arched(k, o, { cols: 2 })
      surround(k, o, { peak: 0.05, wide: 0.19 })
      ledge(k, o)
    }
    // Painted band which once carried the name.
    for (const [a, b] of [
      [bays[0] + 0.86, bays[1] - 0.52],
      [bays[1] + 0.52, bays[2] - 0.52],
      [bays[2] + 0.52, 8.75],
    ])
      k.box(at((a + b) / 2), 5.75 + road, 0.006, b - a, 0.56, 0.02, trim)
    line(k, w, 4.66 + road)
    line(k, w, 7.2 + road)
    k.box(0, wallTop - 0.02, -0.16, w + 0.12, 0.1, 0.5, coping)
    pipe(k, at(5.62), base, wallTop - 0.1)
    pipe(k, at(10.45), 4.4, wallTop - 0.7)
    k.cyl(at(10.45), wallTop - 0.62, 0.1, 0.13, 0.08, 0.2, iron, 8)
    // Dark timber doors with a light over them.
    const z = -door.depth
    k.box(door.x, (door.sill + door.head) / 2, z + 0.01, door.w, door.head - door.sill, 0.02, '#1f2326')
    for (const s of [-1, 1]) {
      k.box(door.x + s * 0.61, (door.sill + door.head) / 2, z + 0.06, 0.09, door.head - door.sill, 0.1, white)
      k.box(door.x + s * 0.28, door.sill + 1.02, z + 0.04, 0.54, 2.04, 0.05, '#2f3a3e')
      k.box(door.x + s * 0.28, door.sill + 1.36, z + 0.068, 0.36, 0.98, 0.012, 'glass:#39424a')
      k.box(door.x + s * 0.08, door.sill + 1, z + 0.085, 0.03, 0.3, 0.04, 'metal:#b39a5c')
    }
    k.box(door.x, door.sill + 2.09, z + 0.06, 1.13, 0.08, 0.1, white)
    k.box(door.x, door.head - 0.04, z + 0.06, 1.13, 0.08, 0.1, white)
    for (const u of [3.05, 5.98]) basket(k, at(u), 2.75 + road)

    k.at(at(porch.u), 0, 0, 0, () => columns(k, base))
    dormers(k, at)
  })
}
/** White porch: columns on tall blocks, a deep plain head and a lead top. */
function columns(k: Kit, base: number) {
  const { column: c, out } = porch,
    low = 3.36 + road,
    high = 3.88 + road,
    block = floorAt + 0.62
  for (const s of [-1, 1]) {
    k.box(s * c, (base + block) / 2, out - 0.2, 0.36, block - base, 0.36, trim)
    k.box(s * c, block - 0.02, out - 0.2, 0.42, 0.08, 0.42, trim)
    k.box(s * c, (base + floorAt + 0.42) / 2, (out - 0.38) / 2, 0.16, floorAt + 0.42 - base, out - 0.38, trim)
    k.cyl(s * c, block + 0.07, out - 0.2, 0.165, 0.175, 0.1, trim, 12)
    k.cyl(s * c, (block + low) / 2, out - 0.2, 0.115, 0.145, low - block, trim, 12)
    k.cyl(s * c, low - 0.13, out - 0.2, 0.15, 0.12, 0.06, trim, 12)
    k.box(s * c, low - 0.05, out - 0.2, 0.34, 0.1, 0.34, trim)
    k.box(s * c, (floorAt + 0.42 + low) / 2, 0.06, 0.26, low - floorAt - 0.42, 0.12, trim)
  }
  k.box(0, (low + high) / 2, out / 2, 2 * c + 0.36, high - low, out, trim)
  k.box(0, high + 0.03, out / 2 + 0.04, 2 * c + 0.56, 0.1, out + 0.16, trim)
  k.box(0, high + 0.11, out / 2 + 0.02, 2 * c + 0.48, 0.06, out + 0.1, 'metal:#59605f')
  k.box(0, low - 0.012, out / 2, 0.24, 0.04, 0.24, '#f7eccb')
}
/** Three sashes in boxes on the steep slope. */
function dormers(k: Kit, at: (u: number) => number) {
  for (const u of attics) {
    const [x, low, high, z] = [at(u), wallTop + 0.05, wallTop + 1.66, -0.32]
    k.box(x, (low + high) / 2, z - 0.42, 1.14, high - low, 0.84, '#cbc7b9')
    k.box(x, high + 0.035, z - 0.42, 1.28, 0.07, 1.02, lead)
    const o: Hole = { x, w: 0.96, sill: low + 0.12, head: high - 0.08, depth: -0.003, rise: 0 }
    arched(k, o, { cols: 3, rows: 2 })
    k.box(x, low + 0.07, z + 0.05, 1.14, 0.09, 0.14, white)
  }
}

function eastGable(k: Kit, site: Feature) {
  elevation(k, site, southEast, northEast, (w) => {
    const half = w / 2,
      peak = 2.42 - half,
      pts: Vec2[] = [[-half, wallTop], ...mansard.map(([v, y]): Vec2 => [v - half, y]), [half, rearTop]]
    const top = (x: number) => {
      if (x <= pts[1][0]) return wallTop
      for (let i = 2; i < pts.length; i++)
        if (x <= pts[i][0] + 1e-6) {
          const [[a, y], [b, z]] = [pts[i - 1], pts[i]]
          return y + ((z - y) * (x - a)) / (b - a)
        }
      return rearTop
    }
    const attic = hole(peak + 0.02, 1.02, 8.38 + road, 9.44 + road, 0, 0.1)
    brickwork(k, w, {
      low: 1,
      top,
      bends: [...pts.map(([x]) => x), pts[1][0] + 1e-3],
      bands: [
        [7.1 + road, worn],
        [99, back],
      ],
      holes: [attic],
      damp: false,
    })
    arched(k, attic, { cols: 2 })
    ledge(k, attic, white)
    k.box(attic.x, attic.head + 0.06, -0.01, 1.3, 0.11, 0.08, '#3d3a35')
    k.box(-0.05, 7.12 + road, 0.02, w, 0.13, 0.05, lead)
    // Thin edge of slates and mortar along the slopes.
    for (let i = 1; i < pts.length; i++) {
      const [a, b] = [pts[i - 1], pts[i]],
        d = Math.hypot(b[0] - a[0], b[1] - a[1])
      if (i > 1) k.box((a[0] + b[0]) / 2, (a[1] + b[1]) / 2 + 0.01, -0.02, d + 0.03, 0.07, 0.12, 'stone:#8b8578', 0, 0, Math.atan2(b[1] - a[1], b[0] - a[0])) // prettier-ignore
    }
    // Dark board of 2021 and later. Only the name can be read.
    k.box(0.05, 5.75 + road, 0.02, 0.92, 0.86, 0.04, '#1c2735')
    k.sign(0.05, 5.75 + road, 0.045, 0.8, 0.17, 'THE GRANTA', '#1c2735', '#e6e4da', 0, {
      border: false,
      weight: 600,
      height: 0.7,
      pixelsPerMetre: 420,
    })
    pipe(k, half - 0.12, 4.2, rearTop - 0.2)
  })
}

function northWall(k: Kit, site: Feature) {
  elevation(k, site, northEast, northWest, (w, base) => {
    const x = (u: number) => w / 2 - u
    // Plain back, mostly hidden. Its three windows are an estimate.
    const holes = [hole(x(6.9), 0.9, 4.9 + road, 6.4 + road), hole(x(9.2), 0.9, 4.9 + road, 6.4 + road), hole(x(7.4), 0.9, 1.6 + road, 3.2 + road)] // prettier-ignore
    brickwork(k, w, { low: base, top: rearTop, bands: [[99, back]], holes })
    for (const o of holes) {
      arched(k, o, { cols: 2 })
      ledge(k, o)
      k.box(o.x, o.head + 0.11, 0, o.w + 0.24, 0.22, 0.03, 'stock:#b9ad90')
    }
    k.rod(-w / 2, rearTop - 0.12, 0.2, w / 2, rearTop - 0.12, 0.2, 0.06, iron, 6)
    pipe(k, x(8.1), base, rearTop - 0.1)
  })
}

function roof(k: Kit) {
  const [l, r] = [0.3, long + 0.04]
  // From the flat top of the wall up to the ridge.
  for (let i = 1; i < mansard.length; i++) {
    const [[v, y], [t, z]] = [mansard[i - 1], mansard[i]]
    flat(k, [spot(l, v, y), spot(r, v, y), spot(r, t, z), spot(l, t, z)], i < 4 ? slates : 'slate:#80827f', [0.3, 1, 0.9], y) // prettier-ignore
  }
  const [v, y] = mansard[4],
    low = rearTop - 0.24
  flat(k, [spot(r, deep + 0.16, low), spot(l, deep + 0.16, low), spot(l, v, y), spot(r, v, y)], 'slate:#80827f', [-0.3, 1, -0.9]) // prettier-ignore
  k.rod(...spot(l, v, y + 0.03), ...spot(r, v, y + 0.03), 0.09, 'matte:#5f5d59', 6)
  const [b, h] = mansard[3]
  k.rod(...spot(l, b - 0.02, h + 0.02), ...spot(r, b - 0.02, h + 0.02), 0.07, lead, 6)
  // White flue of the kitchen behind the ridge.
  const [fx, , fz] = spot(9.1, 3.35, 0)
  k.cyl(fx, 11.2, fz, 0.15, 0.15, 5.2, '#eceeec', 12)
  k.cyl(fx, 13.83, fz, 0.17, 0.17, 0.12, '#cfd3d2', 12)
  k.cyl(fx, 9.75, fz, 0.24, 0.3, 0.3, lead, 10)
}

// ---------------------------------------------------------------- verandah over the pond
const deck = floorAt,
  eave = verandah.face + 0.45,
  slope = 0.262,
  peakY = deck + 3.52
const roofAt = (z: number) => peakY - Math.abs(z - verandah.ridge) * slope
const post = (k: Kit, x: number, z: number, h: number, along: 'x' | 'z' = 'x') => {
  for (const s of [-1, 1])
    k.box(
      x + (along === 'x' ? s * 0.055 : 0),
      deck + h / 2,
      z + (along === 'z' ? s * 0.055 : 0),
      0.075,
      h,
      0.1,
      timber
    )
}
/** Rails of three broad boards with an iron bar on top. */
function balustrade(k: Kit, l: number, r: number, z: number) {
  const [x, w] = [(l + r) / 2, r - l]
  for (const y of [0.2, 0.5, 0.8]) k.box(x, deck + y, z, w, 0.17, 0.035, timber)
  k.box(x, deck + 0.94, z, w, 0.05, 0.1, timber)
  k.rod(l, deck + 1.1, z, r, deck + 1.1, z, 0.016, iron, 5)
}
/** Curved brackets from a post to the beam. */
function braces(k: Kit, x: number, z: number, sides: number[]) {
  for (const s of sides) {
    let from: Vec2 = [x + s * 0.09, deck + 1.72]
    for (let i = 1; i <= 3; i++) {
      const a = (i / 3) * (Math.PI / 2),
        to: Vec2 = [x + s * (0.09 + 0.42 * (1 - Math.cos(a))), deck + 1.72 + 0.44 * Math.sin(a)]
      const d = Math.hypot(to[0] - from[0], to[1] - from[1])
      k.box((from[0] + to[0]) / 2, (from[1] + to[1]) / 2, z, d + 0.03, 0.06, 0.07, timber, 0, 0, Math.atan2(to[1] - from[1], to[0] - from[0])) // prettier-ignore
      from = to
    }
  }
}
/** Boarded triangle under the roof at one end. `at` gives the depth of a place along the wall. */
function gableBoards(k: Kit, w: number, at: (x: number) => number, z = 0.02) {
  const low = deck + 2.14,
    top = (x: number) => roofAt(at(x)) - 0.03
  const apex = [-w / 2, w / 2].map((x) => at(x)),
    m = -w / 2 + (w * (verandah.ridge - apex[0])) / (apex[1] - apex[0])
  const ring: Point[] = [[-w / 2, low, z], [w / 2, low, z], [w / 2, top(w / 2), z], [m, top(m), z], [-w / 2, top(-w / 2), z]] // prettier-ignore
  flat(k, ring, boards, [0, 0, 1])
  k.box(0, low + 0.05, z, w + 0.06, 0.2, 0.12, timber)
  for (let y = low + 0.3; y < peakY - 0.1; y += 0.16) {
    // Shadow under each board, cut to the slope.
    const reach = (peakY - 0.03 - y) / slope,
      l = Math.max(-w / 2, m - reach),
      r = Math.min(w / 2, m + reach)
    k.box((l + r) / 2, y, z + 0.004, r - l, 0.018, 0.012, '#a7a79e')
  }
  for (const [a, b] of [
    [-w / 2 - (at(-w / 2) > at(w / 2) ? 0.45 + verandah.face : 0.02), m],
    [m, w / 2 + (at(w / 2) > at(-w / 2) ? 0.45 + verandah.face : 0.02)],
  ]) {
    const [y0, y1] = [top(a), top(b)]
    k.box((a + b) / 2, (y0 + y1) / 2 - 0.05, 0.26, Math.hypot(b - a, y1 - y0) + 0.02, 0.2, 0.04, timber, 0, 0, Math.atan2(y1 - y0, b - a)) // prettier-ignore
  }
}

function overPond(k: Kit, site: Feature) {
  const { half, deep: d, face: out, ridge: rz } = verandah
  elevation(k, site, bankWest, bankEast, (w) => {
    // Brown brick wall of the old boathouse, from the water to the deck.
    k.at(0, 0, out, 0, () => {
      const hatch = hole(-2.75, 1.36, -0.12, 0.62, 0, 0.09),
        store = hole(3.75, 1.5, -0.14, deck - 0.22, 0, 0.09)
      const foot = -pubLevel - 0.5
      brickwork(k, w + 0.1, { low: foot, top: deck - 0.1, bands: [[99, river]], holes: [hatch, store] })
      for (const o of [hatch, store]) {
        for (const s of [-1, 1]) {
          k.box(
            o.x + (s * o.w) / 4,
            (o.sill + o.head) / 2,
            -0.05,
            o.w / 2 - 0.03,
            o.head - o.sill - 0.04,
            0.05,
            dark
          )
          k.box(o.x + (s * o.w) / 2, (o.sill + o.head) / 2, -0.02, 0.07, o.head - o.sill + 0.06, 0.09, dark)
        }
        k.box(o.x, o.head, -0.02, o.w + 0.1, 0.07, 0.09, dark)
        k.box(o.x, o.sill, -0.02, o.w + 0.1, 0.07, 0.09, dark)
      }
      for (const x of [-4.55, 4.62]) k.cyl(x, (foot + deck) / 2, 0.08, 0.045, 0.045, deck - foot, iron, 8)
      // Life ring, in the views of 2020 and 2021.
      for (let i = 0; i < 12; i++) {
        const [a, b] = [(i / 6) * Math.PI, ((i + 1) / 6) * Math.PI],
          [cx, cy, r] = [1.75, 0.05, 0.28]
        k.rod(cx + r * Math.cos(a), cy + r * Math.sin(a), 0.09, cx + r * Math.cos(b), cy + r * Math.sin(b), 0.09, 0.055, i % 3 ? '#d9572c' : '#eeeae0', 6) // prettier-ignore
      }
      // Light tubes under the deck.
      for (const x of [-1.9, 0.3]) k.box(x, deck - 0.17, 0.1, 1.5, 0.06, 0.07, '#dfe0d2')
      for (const s of [-1, 1])
        k.at((s * (w + 0.1)) / 2, 0, -0.55, (s * Math.PI) / 2, () =>
          brickwork(k, 1.1, { low: foot, top: deck - 0.1, bands: [[99, river]] })
        )
    })
    // Deck with its broad white edge.
    k.box(0, deck - 0.06, (out + 0.12 - d) / 2, w + 0.16, 0.1, d + out + 0.12, 'wood:#8d7f6b')
    k.box(0, deck - 0.09, out + 0.15, w + 0.24, 0.25, 0.05, timber)
    const step = (w - 0.2) / 5
    for (let i = 0; i <= 5; i++) {
      const x = -w / 2 + 0.1 + i * step
      post(k, x, out, 2.26)
      braces(k, x, out, i === 0 ? [1] : i === 5 ? [-1] : [-1, 1])
      if (i === 5) continue
      balustrade(k, x + 0.09, x + step - 0.09, out)
      k.at(0, 0, out + 0.08, 0, () => sillPots(k, x + step / 2, deck + 0.98, 0.78, '#8a7a62', i + 3))
    }
    k.box(0, deck + 2.25, out, w + 0.1, 0.17, 0.13, timber)
    // Glazed wall behind the open front, dark inside.
    const screen = -3.05
    k.box(0, deck + 0.45, screen, w - 0.1, 0.9, 0.06, '#8b8e86')
    k.box(0, deck + 1.62, screen - 0.02, w - 0.1, 1.5, 0.03, 'glass:#2a3036')
    k.box(0, deck + 2.42, screen, w - 0.1, 0.24, 0.08, boards)
    for (let i = 0; i <= 8; i++)
      k.box(-w / 2 + 0.1 + ((w - 0.2) * i) / 8, deck + 1.25, screen + 0.02, 0.08, 2.5, 0.1, boards)
    k.box(0, deck + 0.92, screen + 0.03, w - 0.1, 0.07, 0.12, boards)
    // Tables and seats along the rail.
    for (let i = 0; i < 4; i++) {
      const x = -3.6 + i * 2.4
      k.box(x, deck + 0.74, -0.75, 0.8, 0.04, 0.8, '#6d5641')
      k.cyl(x, deck + 0.36, -0.75, 0.035, 0.05, 0.74, iron, 6)
      for (const s of [-1, 1]) {
        k.box(x + s * 0.68, deck + 0.45, -0.75, 0.4, 0.04, 0.4, '#4b4038')
        k.box(x + s * 0.87, deck + 0.68, -0.75, 0.035, 0.45, 0.4, '#4b4038')
        for (const t of [-1, 1])
          k.box(x + s * 0.68, deck + 0.22, -0.75 + t * 0.16, 0.34, 0.44, 0.035, '#4b4038')
      }
    }
    // Low roof of grey sheets with raised seams.
    const [l, r, back] = [-w / 2 - 0.28, w / 2 + 0.28, -d - 0.05],
      edge = roofAt(eave)
    flat(
      k,
      [
        [l, edge, eave],
        [r, edge, eave],
        [r, peakY, rz],
        [l, peakY, rz],
      ],
      sheet,
      up
    )
    flat(
      k,
      [
        [r, roofAt(back), back],
        [l, roofAt(back), back],
        [l, peakY, rz],
        [r, peakY, rz],
      ],
      sheet,
      up
    )
    flat(k, [[l, edge - 0.05, eave], [r, edge - 0.05, eave], [r, peakY - 0.05, rz], [l, peakY - 0.05, rz]], '#b9b8ad', [0, -1, 0]) // prettier-ignore
    k.box(0, edge - 0.03, eave, r - l, 0.09, 0.05, 'metal:#6f716e')
    const run = eave - rz,
      n = 21
    for (let i = 0; i <= n; i++) {
      const x = l + 0.03 + ((r - l - 0.06) * i) / n
      k.box(x, (edge + peakY) / 2 + 0.02, (eave + rz) / 2, 0.035, 0.05, Math.hypot(run, peakY - edge), 'metal:#87898a', Math.atan2(peakY - edge, run)) // prettier-ignore
      const run2 = rz - back,
        low = roofAt(back)
      if (i % 3 === 0)
        k.box(x, (low + peakY) / 2 + 0.02, (back + rz) / 2, 0.035, 0.05, Math.hypot(run2, peakY - low), 'metal:#87898a', -Math.atan2(peakY - low, run2)) // prettier-ignore
    }
    k.box(0, peakY + 0.03, rz, r - l, 0.06, 0.24, 'metal:#87898a')
  })
  // West end: open beside the pond, with the way in from the landing and a boarded wall behind.
  const west: Vec2 = porchEnd
  elevation(k, site, west, bankWest, (w) => {
    const depth = (x: number) => x - w / 2
    gableBoards(k, w, depth)
    const inner = w / 2 - 3.05
    for (const x of [w / 2 - 1.55, inner]) {
      post(k, x, 0, 2.2, 'z')
      braces(k, x, 0, [1])
    }
    balustrade(k, -w / 2 + 1.95, w / 2 - 0.05, 0.02)
    k.box((-w / 2 + inner) / 2 + 0.9, deck + 1.1, -0.05, inner + w / 2 - 1.8, 2.2, 0.06, boards)
    k.box((-w / 2 + inner) / 2 + 1, deck + 1.45, 0, 1, 1, 0.03, 'glass:#2a3036')
    k.box(-w / 2 + 0.95, deck + 1.05, -0.08, 1.7, 2.1, 0.05, 'glass:#2a3036')
    for (const x of [-w / 2 + 0.08, -w / 2 + 0.95, -w / 2 + 1.82])
      k.box(x, deck + 1.1, -0.02, 0.1, 2.2, 0.12, timber)
    k.box(-w / 2 + 0.95, deck + 2.1, -0.02, 1.8, 0.12, 0.12, timber)
    k.box(0.2, deck - 0.09, 0.05, w - 0.3, 0.25, 0.05, timber)
    // The brick base carries on along the yard.
    const [l, r] = [-w / 2 + landing.out - 0.1, w / 2 - 0.02]
    k.at((l + r) / 2, 0, 0, 0, () => brickwork(k, r - l, { low: -0.6, top: deck - 0.1, bands: [[99, river]] }))
  })
  // East end to the terrace: one open bay, then a glazed wall and a boarded gable.
  const e: Vec2 = [(rearEast[0] - bankEast[0]) / 5.14, (rearEast[1] - bankEast[1]) / 5.14],
    far: Vec2 = [bankEast[0] + e[0] * d, bankEast[1] + e[1] * d]
  elevation(k, site, bankEast, far, (w) => {
    gableBoards(k, w, (x) => -x - w / 2)
    const at = (v: number) => v - w / 2
    for (const v of [0.05, 1.9]) post(k, at(v), 0, 2.2, 'z')
    braces(k, at(0.05), 0, [1])
    k.box(at(1), deck + 0.45, 0, 1.7, 0.9, 0.05, boards)
    k.box(at(1), deck + 0.92, 0, 1.8, 0.06, 0.12, timber)
    const [l, r] = [at(1.95), at(5.4)]
    k.box((l + r) / 2, deck + 0.42, -0.02, r - l, 0.84, 0.06, boards)
    k.box((l + r) / 2, deck + 1.5, -0.04, r - l, 1.35, 0.03, 'glass:#2f373d')
    for (let i = 0; i <= 4; i++) k.box(l + ((r - l) * i) / 4, deck + 1.1, 0, 0.09, 2.2, 0.1, timber)
    for (const y of [0.88, 1.74]) k.box((l + r) / 2, deck + y, 0, r - l, 0.07, 0.09, timber)
    // Door to the terrace in the third light.
    k.box(l + (r - l) * 0.625, deck + 1.02, 0.01, 0.78, 2.04, 0.05, '#4c5559')
    k.box(l + (r - l) * 0.625, deck + 1.35, 0.04, 0.54, 1.1, 0.012, 'glass:#39424a')
    k.box(0, deck - 0.09, 0.05, w, 0.25, 0.05, timber)
  })
}

/** Low kitchen behind the verandah with a hipped slate roof. */
function kitchen(k: Kit, site: Feature) {
  const top = 2.95,
    peak = 4.25
  elevation(k, site, rearEast, rearNorth, (w, base) => {
    const o = hole(0.6, 1, 1.5, 2.6, 0, 0.1)
    brickwork(k, w, { low: base, top, bands: [[99, back]], holes: [o] })
    arched(k, o, { cols: 2 })
    ledge(k, o)
  })
  elevation(k, site, rearNorth, northEast, (w, base) => {
    const door = hole(-2.2, 0.95, base + 0.1, 2.15, 0, 0.12),
      lights = [-0.3, 2.3].map((x) => hole(x, 1.1, 1.05, 2.25, 0, 0.1))
    brickwork(k, w, { low: base, top, bands: [[99, back]], holes: [door, ...lights] })
    for (const o of lights) {
      arched(k, o, { cols: 2 })
      ledge(k, o)
    }
    k.box(door.x, (door.sill + door.head) / 2, -0.09, door.w, door.head - door.sill, 0.05, dark)
  })
  const [a, b, c, d2] = [rearEast, rearNorth, northEast, southEast],
    side = (p: Vec2, q: Vec2, t: number, y: number): Point => [
      p[0] + (q[0] - p[0]) * t,
      y,
      p[1] + (q[1] - p[1]) * t,
    ]
  // Ridge from the wall of the front house to the hip.
  const inner = side(d2, c, 0.5, peak),
    m = side(a, b, 0.5, peak),
    hip = side([m[0], m[2]], [inner[0], inner[2]], 0.26, peak)
  const p = (v: Vec2, out: Vec2 = [0, 0]): Point => [v[0] + out[0], top - 0.03, v[1] + out[1]]
  const [ea, eb] = [p(a, [0.17, 0]), p(b, [0.12, -0.16])],
    [nc, sd] = [p(c, [-0.06, -0.18]), p(d2)]
  flat(k, [eb, nc, inner, hip], slates, up)
  flat(k, [ea, eb, hip], slates, up)
  flat(k, [sd, ea, hip, inner], slates, up)
  k.rod(...inner, ...hip, 0.07, 'matte:#6f6a66', 6)
  for (const q of [ea, eb]) k.rod(...q, ...hip, 0.055, lead, 5)
  k.rod(...eb, ...nc, 0.055, iron, 6)
  k.rod(...ea, ...eb, 0.055, iron, 6)
}

/** Flight to the porch, and the landing with its stair at the west end of the verandah. */
function stairs(k: Kit) {
  const ground = (u: number, v: number) => walkHeight(...onFront(u, v)) - pubLevel
  const yaw = Math.atan2(southWest[1] - southEast[1], southEast[0] - southWest[0]),
    [x, z] = onFront(porch.u, 0),
    york = '#b3ad9e'
  k.at(x, 0, z, yaw, () => {
    const low = ground(porch.u, flight.landing + flight.run + 0.3),
      n = flight.risers,
      rise = (floorAt - low) / n,
      tread = flight.run / (n - 1)
    k.box(
      0,
      (floorAt + low) / 2 - 0.1,
      flight.landing / 2,
      2 * flight.half,
      floorAt - low + 0.18,
      flight.landing,
      york
    )
    for (let i = 1; i < n; i++) {
      const y = floorAt - i * rise,
        v = flight.landing + (i - 0.5) * tread
      k.box(0, (y + low) / 2 - 0.1, v, 2 * flight.half, y - low + 0.2, tread, i % 2 ? '#a9a293' : york)
    }
    for (const s of [-1, 1]) {
      const sx = s * (flight.half + 0.05),
        [a, b] = [porch.out, flight.landing + flight.run]
      const y = (v: number) => floorAt - ((v - flight.landing) / flight.run) * (floorAt - low)
      k.box(sx, (y(a) + low) / 2, (a + b) / 2, 0.09, 0.02 + y(a) - low, b - a, trim)
      k.rod(sx, y(a) + 0.88, a, sx, low + 0.92, b, 0.02, iron, 6)
      for (const v of [a + 0.03, b]) k.rod(sx, low, v, sx, y(v) + 0.9, v, 0.018, iron, 6)
    }
  })
  const [lx, lz] = onFront(landing.from, 0)
  k.at(lx, 0, lz, yaw, () => {
    const n = sideStair.risers,
      [near, far] = sideStair.lane,
      mid = (near + far) / 2,
      wide = far - near,
      run = landing.from - sideStair.from,
      low = ground(sideStair.from - 0.4, mid),
      rise = (floorAt - low) / n,
      tread = run / (n - 1),
      right = 10.4 - landing.from
    // The verandah splays away from the front, so its deck covers the far corner.
    k.box(
      right / 2,
      (floorAt + low) / 2 - 0.12,
      landing.out / 2,
      right,
      floorAt - low + 0.18,
      landing.out,
      'stock:#efe4c6'
    )
    k.box(right / 2, floorAt - 0.01, landing.out / 2, right + 0.04, 0.05, landing.out + 0.06, york)
    for (let i = 1; i < n; i++) {
      const y = floorAt - i * rise
      k.box(-(i - 0.5) * tread, (y + low) / 2 - 0.1, mid, tread, y - low + 0.2, wide, i % 2 ? '#a9a293' : york)
    }
    const line: [number, number][] = [
      [-run, low + 0.95],
      [0, floorAt + 0.95],
      [right, floorAt + 0.95],
    ]
    for (let i = 1; i < 3; i++) {
      const [p, q] = [line[i - 1], line[i]]
      for (const d of [0, 0.45]) k.rod(p[0], p[1] - d, far, q[0], q[1] - d, far, 0.02, iron, 6)
      k.rod(p[0], p[1] - 0.95, far, ...p, far, 0.022, iron, 6)
    }
  })
}

export function grantaPub(k: Kit, site: Feature) {
  roadGable(k, site)
  southFront(k, site)
  eastGable(k, site)
  northWall(k, site)
  roof(k)
  kitchen(k, site)
  overPond(k, site)
  stairs(k)
}
