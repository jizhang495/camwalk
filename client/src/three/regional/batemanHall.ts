import { panel } from '../blocks/botolphMasonry'
import { collegeGlazing } from '../blocks/collegeGlazing'
import type { Kit } from '../kit'
import { stack, storeys, type Skin } from './brooksideParts'
import { pantileUV, type P3 } from './placeParts'
import { deep, door, facing, wall, type Hole } from './trumpingtonFronts'
import { arc, strip } from './trumpingtonRowParts'
import { turned, type Profile } from './turnedStone'

// Freemasons' Hall, looking from Bateman Street into St Eligius Street.
// Mr Ignavy's photograph of 29 October 2016 shows the low roof in front
// of the west gable, the higher stair landing and the arched way in.
const pipe = 'enamel:#322e2a',
  weathered = 'portland:#a99e86'
// The casements sit near the face of the mullions. At the oblique angle
// from Bateman Street, deeper reveals would hide the glass on the return.
const reveal = 0.064
type Light = Hole & { count: number }
function lights(x: number, y: number, count: number, h = 1.32): Light {
  return { x, y, w: count * 0.51, h, count, d: reveal }
}

// Each stone mullion divides two independent leaded casements. Cross gables
// take a third, recessed opening above the springing of the roof.
function windows(
  k: Kit,
  width: number,
  high: number,
  skin: Skin,
  stone: string,
  openings: Light[],
  features: { entry?: Hole; gableDepth?: number } = {}
) {
  const { entry, gableDepth } = features
  const holes: Hole[] = openings.filter((o) => o.y < high)
  if (entry) holes.push(entry)
  wall(k, [0, width], [deep, high], skin.wall, holes, stone)
  for (const o of openings) {
    const { x, y, w, h, count } = o
    if (gableDepth && y > high) crossGable(k, width, gableDepth, high, o, skin, stone)
    const mid = y + h / 2,
      pitch = w / count
    for (let i = 0; i < count; i++) {
      const at = x - w / 2 + (i + 0.5) * pitch
      collegeGlazing(k, at, mid, -reveal, pitch, h, {
        style: 'leaded',
        seed: 13 * x + y + i,
        cols: 3,
        rows: 6,
        skyRows: y < 2 ? 0 : y > 7 || i === 1 ? 2 : 1,
      })
      if (i) k.box(at - pitch / 2, mid, -reveal / 2, 0.085, h, reveal, stone)
    }
    for (const sign of [-1, 1]) k.box(x + sign * (w / 2 + 0.064), mid, -0.022, 0.128, h, 0.084, stone)
    k.box(x, y + h + 0.08, -0.022, w + 0.27, 0.16, 0.084, stone)
    k.box(x, y - 0.07, 0.004, w + 0.31, 0.14, 0.148, stone)
  }
}

// A quoin turns the corner, alternating the long face of each course.
function quoin(k: Kit, x: number, v: number, bottom: number, top: number, stone: string) {
  const rows = Math.round((top - bottom) / 0.36),
    h = (top - bottom) / rows
  for (let i = 0; i < rows; i++) {
    const w = i % 2 ? 0.49 : 0.29,
      d = i % 2 ? 0.29 : 0.49
    k.box(x + w / 2 - 0.037, bottom + (i + 0.5) * h, -v - d / 2 + 0.037, w, h - 0.008, d, stone)
  }
}

const baluster: Profile = [
  [0.087, 0],
  [0.087, 0.08],
  [0.06, 0.12],
  [0.103, 0.24],
  [0.05, 0.44],
  [0.089, 0.5],
  [0.089, 0.55],
]

function porch(k: Kit, entry: Hole, stone: string) {
  const { x, y, h, w } = entry,
    spring = y + h - w / 2
  // A closed, dark door behind the stone return of the arch.
  panel(k, x, y + h / 2, -0.46, w, h, '#221f1c')
  door(k, entry, '#36271e', { frame: '#281e17', panels: 2, over: w / 2 })
  // The left pier joins the low wing. The ashlar carries round the arch
  // and up to the underside of the projecting stone rail.
  k.box(0.43, 1.36, 0.85, 0.82, 3.52, 1.7, stone)
  for (const side of [-1, 1]) {
    const at = x + side * (w / 2 + 0.12)
    panel(k, x + side * (w / 2 + 0.38), 1.36, 0.022, 0.76, 3.5, stone)
    k.box(at, (spring + deep) / 2, 0.04, 0.24, spring - deep, 0.08, stone)
    k.box(at, spring, 0.065, 0.33, 0.16, 0.13, weathered)
  }
  const intrados = arc(x, spring, w / 2, w / 2)
  strip(
    k,
    intrados,
    intrados.map(([u]) => [u, 3.12]),
    0.022,
    stone
  )
  strip(k, intrados, arc(x, spring, w / 2, w / 2, 0.235), 0.071, weathered)
  k.box(x, y + h + 0.115, 0.085, 0.2, 0.29, 0.09, weathered)
  k.box(x, 0, -0.16, w + 0.36, y * 2, 0.64, weathered)
  k.box(x, -0.06, 0.27, w + 0.4, 0.35, 0.22, weathered)
  k.box(x + 1.21, 2.92, 0.41, 0.25, 0.27, 1, weathered, -0.46)
  k.cyl(x - 0.8, 2.35, 0.24, 0.075, 0.059, 0.18, '#e9e7db', 6)
  k.box(x - 0.8, 2.47, 0.15, 0.18, 0.06, 0.34, pipe)

  // The balustrade returns along both sides, clear of the doorway below.
  k.box(x, 3.25, 0.57, 2.98, 0.28, 1.3, stone)
  k.box(x, 3.43, 0.62, 3.09, 0.11, 1.35, weathered)
  k.box(x, 4.11, 1.11, 3.02, 0.16, 0.31, weathered)
  for (let i = -3; i <= 3; i++) turned(k, baluster, x + i * 0.315, 3.48, 1.11, 1, stone, 6)
  for (const side of [-1, 1]) {
    const at = x + side * 1.33
    k.box(at, 3.75, 1.11, 0.31, 0.62, 0.31, stone)
    k.box(at, 4.11, 0.47, 0.31, 0.16, 0.96, weathered)
    for (const z of [0.17, 0.47, 0.77]) turned(k, baluster, at, 3.48, z, 1, stone, 6)
  }
}

// The high gables and the roof over the screen wall share the same
// 29 cm roll, with six courses over about two metres of slope.
function tileSlope(k: Kit, width: number, span: number, eaves: number, top: number, roof: string) {
  const count = Math.round(width / 0.29),
    length = Math.hypot(top - eaves, span)
  const point = (u: number, rise: number, high: boolean): P3 => [
    (u * width) / count,
    (high ? top : eaves) + rise,
    high ? -span : 0,
  ]
  const profile = [
    [0, 0],
    [0.46, 0],
    [0.74, 0.047],
    [1, 0],
  ]
  for (let i = 0; i < count; i++) {
    for (let j = 1; j < profile.length; j++) {
      const [l, a] = profile[j - 1],
        [r, b] = profile[j],
        u = i + l,
        v = i + r,
        p = point(u, a, false),
        q = point(v, b, false),
        s = point(v, b, true),
        t = point(u, a, true)
      k.tri(p, q, s, roof, [pantileUV(u, 0), pantileUV(v, 0), pantileUV(v, length)])
      k.tri(p, s, t, roof, [pantileUV(u, 0), pantileUV(v, length), pantileUV(u, length)])
    }
  }
  k.box(width / 2, eaves, 0.035, width, 0.12, 0.12, pipe)
}

function crossGable(k: Kit, w: number, d: number, eaves: number, attic: Light, skin: Skin, stone: string) {
  const ridge = 11.7,
    half = w / 2,
    slope = (ridge - eaves) / half,
    head = attic.y + attic.h + 0.23,
    inset = (head - eaves) / slope
  wall(k, [inset, w - inset], [eaves, head], skin.wall, [attic], stone)
  k.tri([0, eaves, 0], [inset, eaves, 0], [inset, head, 0], skin.wall)
  k.tri([w - inset, eaves, 0], [w, eaves, 0], [w - inset, head, 0], skin.wall)
  k.tri([inset, head, 0], [w - inset, head, 0], [half, ridge, 0], skin.wall)
  gableRoof(k, w, d, eaves, ridge, skin)
}

function gableRoof(k: Kit, w: number, d: number, eaves: number, ridge: number, skin: Skin) {
  const half = w / 2,
    slope = (ridge - eaves) / half,
    over = 0.18,
    drop = eaves - slope * over
  k.tri([w, eaves, -d], [0, eaves, -d], [half, ridge, -d], skin.wall)
  for (const side of [-1, 1]) {
    const edge = side < 0 ? -over : w + over
    k.at(edge, 0, side < 0 ? -d : 0, (side * Math.PI) / 2, () => {
      tileSlope(k, d, half + over, drop, ridge, skin.roof)
      k.box(d / 2, drop - 0.026, -over / 2, d, 0.075, over + 0.04, pipe)
    })
    k.box(
      (half + edge) / 2,
      (ridge + drop) / 2 + 0.04,
      0.018,
      Math.hypot(half + over, ridge - drop) + 0.11,
      0.16,
      0.24,
      weathered,
      0,
      0,
      -side * Math.atan(slope)
    )
  }
  k.rod(half, ridge + 0.04, 0, half, ridge + 0.04, -d, 0.095, skin.roof, 8)
}

function lowWing(k: Kit, skin: Skin, stone: string) {
  const width = 7.8,
    eaves = 2.78,
    top = 4.21,
    span = 1.2,
    length = Math.hypot(top - eaves, span)
  wall(k, [0, width], [deep, eaves], skin.wall)
  k.box(width / 2, 0.23, 0.018, width, 0.81, 0.065, weathered)
  k.at(width, 0, 0, Math.PI / 2, () => {
    wall(k, [0, 2.9], [deep, eaves], skin.wall)
    k.tri([0, eaves, 0], [span, eaves, 0], [span, top, 0], skin.wall)
    k.box(2.05, 2.91, -0.4, 1.7, 0.28, 0.8, stone)
  })
  k.at(7.8, 0, -span, Math.PI, () => panel(k, 0.4, 3.51, 0, 0.8, 1.4, skin.wall))
  tileSlope(k, width, span, eaves, top, skin.roof)
  // The stone end of the screen comes down to the plinth. A darker
  // course below the coping turns onto the return.
  k.box(0.08, 1.6, 0.035, 0.37, 2.2, 0.1, stone)
  k.box(0.08, 2.76, 0.044, 0.51, 0.24, 0.18, weathered)
  k.box(0.08, 2.94, 0.034, 0.47, 0.12, 0.16, stone)
  k.box(
    0.1,
    (top + eaves) / 2 + 0.06,
    -span / 2,
    0.24,
    0.17,
    length + 0.17,
    stone,
    Math.atan2(top - eaves, span)
  )
}

/** In the St Eligius frame X runs north, and negative Z runs west. */
export function batemanCorner(k: Kit, skin: Skin, stone: string) {
  // The east gutter is just above the first-floor lintels. Its line,
  // estimated from the photo, falls below the long range's eaves.
  const eaves = 6.77,
    landing = 8.57
  facing(k, [13, -0.1], [13, -9], (w) =>
    storeys(
      k,
      w,
      [deep, eaves],
      [
        ['.n', 1.1, 1.6],
        ['.n', 4.7, 1.45],
      ],
      skin
    )
  )
  k.at(3.3, 0, -0.1, 0, () => {
    windows(
      k,
      9.7,
      eaves,
      skin,
      stone,
      [
        lights(2.46, 1.26, 3),
        lights(7.22, 1.26, 3),
        lights(2.46, 4.41, 2),
        lights(7.22, 4.41, 2),
        lights(4.85, 7.69, 3, 1.16),
      ],
      { gableDepth: 8.9 }
    )
    k.box(4.85, 0.24, 0.012, 9.7, 0.9, 0.04, weathered)
  })
  quoin(k, 3.3, 0.1, 0.7, eaves, stone)
  facing(k, [3.3, -5.35], [3.3, -0.1], (w) => {
    windows(k, w, eaves, skin, stone, [lights(w / 2, 1.27, 4, 1.44), lights(w / 2, 4.46, 3)])
    k.box(w / 2, 0.24, 0.012, w, 0.9, 0.04, weathered)
    for (const x of [0.25, w - 0.7]) k.cyl(x, 3.22, 0.08, 0.065, 0.065, 6.74, pipe, 6)
  })

  // Turn to face Bateman Street. The lower roof meets the foot of the
  // coped cross gable and the three higher windows sit over the door.
  facing(k, [0, -16.6], [0, 0], () => {
    facing(k, [7, -1.2], [7, -9.3], (w) => wall(k, [0, w], [deep, 7.6], skin.wall))
    facing(k, [7, -9.3], [0, -9.3], (w) => wall(k, [0, w], [deep, 7.6], skin.wall))
    k.at(0, 0, -1.2, 0, () => {
      windows(k, 7, 7.6, skin, stone, [lights(3.5, 4.54, 4), lights(3.5, 7.76, 3)], { gableDepth: 8.1 })
      k.box(3.5, 10.48, 0.02, 0.067, 0.45, 0.045, pipe)
      k.cyl(7.07, 3.7, -0.72, 0.062, 0.062, 7.48, pipe, 6)
    })
    lowWing(k, skin, stone)
    // A short, lower gable links the landing to the tall chimney.
    k.at(11.25, 0, -2.9, Math.PI / 2, () => {
      wall(k, [0, 5.9], [deep, landing], skin.wall)
      k.tri([0, landing, 0], [5.9, landing, 0], [2.95, 11.4, 0], skin.wall)
      gableRoof(k, 5.9, 4.25, landing, 11.4, skin)
    })
    k.at(7, 0, -2.9, 0, () => {
      const entry = { x: 1.72, y: 0.23, w: 1.32, h: 2.46, d: 0.45, arch: true }
      windows(k, 4.25, landing, skin, stone, [lights(2.47, 4.5, 3), lights(2.47, 6.94, 4, 1.28)], { entry })
      porch(k, entry, stone)
    })
  })
  quoin(k, 1.2, 9.6, 3, 7.6, stone)
  quoin(k, 2.9, 5.35, 6.7, landing, stone)
  stack(k, [6.45, 5.82], [1.92, 0.7], [9.1, 13.66], skin.wall, 0)
  k.cyl(6.95, 14.11, -5.65, 0.12, 0.14, 0.93, '#8c4937', 8)
  k.cyl(6.95, 14.42, -5.65, 0.17, 0.17, 0.12, '#935542', 8)
  k.cyl(6.36, 11.98, -5.43, 0.037, 0.037, 3.38, pipe, 5)
}
