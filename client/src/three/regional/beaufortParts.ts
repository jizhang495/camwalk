import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { foliage, leafyShrub } from '../plants'
import { shaft } from './beaufortPlan'
import { pitch, plate, rect, wall, type Point } from './magdaleneRiver'

// Shared parts of Beaufort Place, flats of 1986 by Dixon Del Pozzo between Richmond Terrace and the
// river: pinkish buff brick with concrete bands at every floor, brown timber windows and oriels, lead
// caps and brown tiled roofs. Work in wall space, with +Z outdoors and Y above the shared datum.
// Storeys are scaled from the river view of 6 April 2000, ±0.15 m:
// https://cambridge2000.com/cambridge2000/html/0004/P4060545.html
export const buff = 'stock:#ffefe2',
  band = 'portland:#f1e4c8',
  lead = 'matte:#7f8689',
  brown = 'matte:#664a3a',
  teak = 'matte:#94694a',
  dark = 'matte:#2a201b',
  bronze = 'enamel:#3a2c25',
  cream = '#ddd1b0',
  white = '#e2ded1',
  tile = 'slate:#d6bba0',
  engineering = 'stock:#5f5c66',
  hollow = '#17181a',
  gutter = 'enamel:#2b2522'
const panes = ['glass:#3d4a54', 'glass:#4a5660', 'glass:#8f9694'],
  foliageTint = '#54733c'

/** One floor to the next, and the top of the stone band below the windows of the first. */
export const storey = 2.75,
  sill = (i: number) => 3.65 + storey * i,
  /** Clear height between a band and the next beam. */
  clear = 1.8,
  soffit = sill(0) - 0.97

type Panes = {
  /** Lights across, by share of the width or their number. */
  lights?: number | number[]
  transom?: number
  z?: number
  timber?: string
  seed?: number
}
/** Brown timber window in an opening. The glass lies behind its frame. */
export function glazing(
  k: Kit,
  x: number,
  y: number,
  w: number,
  h: number,
  { lights = 2, transom, z = -0.11, timber = brown, seed = 0 }: Panes = {}
) {
  const shares = typeof lights === 'number' ? Array.from({ length: lights }, () => 1 / lights) : lights
  const front = z + 0.05,
    mid = y + h / 2,
    stile = 0.075
  let from = x - w / 2
  shares.forEach((share, i) => {
    const wide = share * w
    k.box(
      from + wide / 2,
      mid,
      z,
      wide,
      h,
      0.03,
      panes[(seed * 5 + i * 3 + (seed >> 1)) % 7 < 2 ? 2 : (seed + i) % 2]
    )
    if (i) k.box(from, mid, front - 0.006, 0.065, h, 0.1, timber)
    from += wide
  })
  for (const s of [-1, 1]) {
    k.box(x + s * (w / 2 - stile / 2), mid, front, stile, h, 0.12, timber)
    k.box(x, mid + s * (h / 2 - stile / 2), front - 0.003, w, stile, 0.12, timber)
  }
  if (transom) k.box(x, y + transom, front + 0.004, w, 0.11, 0.12, timber)
}

/** Square timber oriel, stacked floor over floor between lead roofs and boarded aprons. */
export function oriel(
  k: Kit,
  x: number,
  w: number,
  floors: number,
  { out = 0.65, cap = false, timber = brown, seed = 0 } = {}
) {
  for (let i = 0; i < floors; i++) {
    const c = sill(i),
      glass = c + 0.835
    k.box(x, c - 0.49, out / 2, w + 0.06, 0.2, out + 0.05, lead)
    k.box(x, c - 0.22, out / 2, w, 0.34, out, timber)
    for (const y of [c - 0.165, c - 0.28]) k.box(x, y, out / 2, w + 0.01, 0.014, out + 0.01, dark)
    k.box(x, glass, out / 2 - 0.05, w - 0.1, 1.77, out - 0.06, panes[(seed + i) % 2])
    // Blinds and curtains behind some of the panes.
    const pale = (seed + i * 2) % 3
    if (pale < 2)
      k.box(x + (pale - 0.5) * (w / 2 - 0.05), c + 1.2, out - 0.074, w / 2 - 0.14, 1.02, 0.02, panes[2])
    for (const s of [-1, 1]) {
      k.box(x + s * (w / 2 - 0.055), glass, out - 0.055, 0.11, 1.77, 0.11, timber)
      k.box(x + s * (w / 2 - 0.03), glass, 0.05, 0.06, 1.77, 0.1, timber)
    }
    k.box(x, glass, out - 0.05, 0.075, 1.77, 0.09, timber)
    for (const [y, h] of [
      [c - 0.01, 0.08],
      [c + 0.61, 0.13],
      [c + 1.7, 0.09],
    ])
      k.box(x, y, out / 2 + 0.005, w + 0.015, h, out + 0.01, timber)
    const last = i === floors - 1
    if (last && cap) {
      k.box(x, c + 1.83, out / 2, w + 0.12, 0.17, out + 0.06, lead)
      k.box(x, c + 2.16, out / 2 - 0.03, w + 0.02, 0.52, out - 0.02, lead)
      k.box(x, c + 2.43, out / 2 - 0.03, w + 0.08, 0.05, out + 0.04, lead)
      for (const u of [-0.17, 0.18]) k.box(x + u * w, c + 2.16, out - 0.035, 0.025, 0.5, 0.02, lead)
    } else {
      // Lead slope, narrower at its head.
      const a = w / 2 + 0.08,
        b = w / 2 - 0.12,
        [low, high] = [c + 1.86, c + (last ? 2.1 : 2.2)]
      k.box(x, c + 1.8, out / 2, w + 0.16, 0.12, out + 0.08, lead)
      const [p, q, r, s]: Point[] = [
        [x - a, low, out + 0.04],
        [x + a, low, out + 0.04],
        [x + b, high, out - 0.3],
        [x - b, high, out - 0.3],
      ]
      k.tri(p, q, r, lead)
      k.tri(p, r, s, lead)
      k.tri([x - a, low, 0], p, s, lead)
      k.tri([x - a, low, 0], s, [x - b, high, 0], lead)
      k.tri(q, [x + a, low, 0], [x + b, high, 0], lead)
      k.tri(q, [x + b, high, 0], r, lead)
      k.tri(s, r, [x + b, high, 0], lead)
      k.tri(s, [x + b, high, 0], [x - b, high, 0], lead)
    }
  }
}

/** Handrail on short posts over clear panels, along the top of a parapet. */
function rail(k: Kit, a: Vec2, b: Vec2, c: number) {
  wall(k, a, b, (w) => {
    const n = Math.max(1, Math.round(w / 1.05))
    k.box(0, c + 0.6, -0.05, w + 0.03, 0.07, 0.11, teak)
    k.box(0, c + 0.3, -0.05, w - 0.04, 0.4, 0.012, 'plateGlass:#9fb0b2')
    for (let i = 0; i <= n; i++) k.box(w * (i / n - 0.5), c + 0.29, -0.05, 0.05, 0.6, 0.055, bronze)
  })
}

export type Item = {
  kind: 'pier' | 'window' | 'oriel' | 'balcony' | 'gallery'
  l: number
  r: number
  /** Ends at which a parapet comes forward on a slant. The other end is square. */
  slant?: ('left' | 'right')[]
  /** Slatted screen between two flats that share one long balcony. */
  screen?: boolean
}

function balcony(k: Kit, { kind, l, r, slant, screen }: Item, c: number, i: number) {
  const m = (l + r) / 2,
    w = r - l,
    floor = c - 0.65,
    deep = kind === 'gallery' ? 1.25 : 1.6
  const high = c + clear - floor,
    y = floor + high / 2,
    back = -0.26 - deep
  k.box(m, y, back - 0.05, w, high, 0.1, kind === 'gallery' ? cream : white)
  // A landing runs from wall to wall, so its sides reach the front.
  const lip = kind === 'gallery' ? -0.02 : -0.26
  for (const x of [l + 0.03, r - 0.03]) k.box(x, y, (back + lip) / 2, 0.06, high, lip - back, white)
  k.box(m, c + clear + 0.035, (back - 0.26) / 2, w, 0.07, deep, white)
  k.box(m, floor - 0.04, (back - 0.26) / 2, w, 0.08, deep, 'stone:#b9b2a4')
  if (kind === 'gallery') {
    // Front doors of the flats off an open landing, with a round light.
    const x = m + w * 0.2
    k.box(x, floor + 1.02, back + 0.02, 0.98, 2.06, 0.07, brown)
    k.box(x, floor + 1, back + 0.05, 0.84, 1.98, 0.04, 'matte:#b38a3c')
    k.cyl(x, floor + 1.45, back + 0.07, 0.19, 0.19, 0.03, 'glass:#59686b', 16, Math.PI / 2)
    k.cyl(x, floor + 1.45, back + 0.064, 0.225, 0.225, 0.03, brown, 16, Math.PI / 2)
    if (w > 2.6)
      glazing(k, m - w * 0.24, floor + 0.9, Math.min(1.3, w * 0.36), 1.25, { z: back + 0.03, seed: i })
  } else {
    // Glazed doors, a timber screen beside them and the pale post in front.
    const n = screen ? [-1, 1] : [0]
    for (const s of n) {
      const wide = Math.min(2.3, w / n.length - 0.95),
        x = m + (s * w) / 4 + (s || 1) * 0.3
      glazing(k, x, floor, wide, 2.18, {
        lights: wide > 1.8 ? 3 : 2,
        z: back + 0.03,
        timber: teak,
        seed: i + s + 3,
      })
      k.box(x - (s || 1) * (wide / 2 + 0.38), floor + 1.1, back + 0.05, 0.7, 2.2, 0.1, teak)
    }
    if (screen) {
      k.box(m, floor + 0.98, (back - 0.3) / 2, 0.06, 1.96, deep - 0.05, teak)
      for (let j = 0; j < 7; j++)
        k.box(m, floor + 0.2 + j * 0.27, (back - 0.3) / 2, 0.075, 0.02, deep - 0.03, dark)
    } else k.box(m + w * 0.12, c + clear / 2, -0.15, 0.13, clear, 0.13, '#d9d5c8')
  }
  if (!slant) return rail(k, [l + 0.02, 0], [r - 0.02, 0], c)
  // The parapet comes forward from the wall.
  const out = 0.55,
    run = 1.1
  const line: Vec2[] = [
    [l, 0],
    [l + (slant.includes('left') ? run : 0), out],
    [r - (slant.includes('right') ? run : 0), out],
    [r, 0],
  ]
  const bottom = i ? c - 0.86 : soffit
  line.slice(1).forEach((b, j) => {
    const a = line[j]
    wall(k, a, b, (wide) => {
      plate(k, rect(-wide / 2, bottom, wide / 2, c - 0.25), [], buff)
      k.box(0, c - 0.125, -0.1, wide + 0.05, 0.25, 0.3, band)
      k.box(0, bottom - 0.02, -0.04, wide + 0.03, 0.09, 0.14, lead)
    })
    if (j === 1 || Math.hypot(b[0] - a[0], b[1] - a[1]) > 0.7) rail(k, a, b, c)
  })
  pitch(
    k,
    line.map(([x, z]): Point => [x, bottom, z]),
    white
  )
  pitch(
    k,
    line.map(([x, z]): Point => [x, c - 0.2, z]),
    band
  )
}

/** Whole storeys of a front between its beams: piers, windows, oriels and balconies. */
export function storeys(k: Kit, items: Item[], floors: number, seed = 0) {
  const l = Math.min(...items.map((o) => o.l)),
    r = Math.max(...items.map((o) => o.r)),
    m = (l + r) / 2,
    w = r - l
  for (let i = 0; i < floors; i++) {
    const c = sill(i),
      foot = i ? c - 0.8 : soffit
    k.box(m, (foot + c - 0.25) / 2, -0.13, w, c - 0.25 - foot, 0.26, buff)
    k.box(m, c - 0.125, -0.11, w, 0.25, 0.29, band)
    k.box(m, c + clear + 0.075, -0.125, w, 0.15, 0.27, band)
    if (!i) k.box(m, soffit - 0.02, -0.1, w, 0.09, 0.28, lead)
    items.forEach((o, j) => {
      const x = (o.l + o.r) / 2,
        wide = o.r - o.l
      // Brick behind an oriel keeps the wall closed around it.
      if (o.kind === 'pier' || o.kind === 'oriel') k.box(x, c + clear / 2, -0.13, wide, clear, 0.26, buff)
      else if (o.kind === 'window')
        glazing(k, x, c, wide, clear, { transom: 0.62, z: -0.13, timber: teak, seed: seed + i * 3 + j })
      else balcony(k, o, c, seed + i)
    })
  }
  for (const [j, o] of items.entries())
    if (o.kind === 'oriel')
      oriel(k, (o.l + o.r) / 2, o.r - o.l - 0.12, floors, { out: 0.7, timber: teak, seed: seed + j })
}

/** Planted wall beside the boardwalk and the open floor behind it, below the flats. */
export function riverBase(
  k: Kit,
  l: number,
  r: number,
  foot: number,
  parts: { kind: 'pier' | 'void' | 'panel' | 'window'; l: number; r: number }[]
) {
  const m = (l + r) / 2,
    w = r - l,
    top = 1.45
  k.box(m, (foot + top - 0.25) / 2, -0.13, w, top - 0.25 - foot, 0.26, buff)
  k.box(m, top - 0.125, -0.1, w, 0.25, 0.33, band)
  // Thicker foot under a sloping course of dark bricks, on a concrete ledge.
  k.box(m, (foot + 0.38) / 2, 0.02, w, 0.38 - foot, 0.13, buff)
  k.box(m, 0.42, 0.035, w, 0.14, 0.09, engineering, -0.6)
  k.box(m, -0.12, 0.06, w, 0.2, 0.17, 'stone:#aba58f')
  k.box(m, top - 0.05, -1.05, w - 0.3, 0.06, 1.6, 'matte:#4a4034')
  k.box(m, 2.05, -1.95, w - 0.3, 1.45, 0.1, hollow)
  k.box(m, soffit + 0.05, -1.1, w - 0.3, 0.06, 1.68, white)
  for (const x of [l + 0.16, r - 0.16]) k.box(x, 2.05, -1.05, 0.16, 1.36, 1.7, buff)
  parts.forEach((o, i) => {
    const x = (o.l + o.r) / 2,
      wide = o.r - o.l,
      high = soffit - top,
      y = top + high / 2
    if (o.kind === 'pier') k.box(x, y, -0.55, wide, high, 0.9, buff)
    else if (o.kind === 'panel') k.box(x, y, -1.4, wide, high, 0.12, white)
    else if (o.kind === 'window') {
      k.box(x, y, -1.35, wide, high, 0.12, white)
      glazing(k, x, top + 0.02, wide - 0.5, high - 0.1, { lights: Math.round(wide / 0.8), z: -1.26, seed: i })
    }
    if (o.kind === 'pier') return
    // Evergreens along the coping. They hang over it in places.
    const n = Math.floor(wide / 1.9)
    for (let j = 0; j < n; j++) {
      const u = o.l + (wide * (j + 0.5)) / n + 0.3 * Math.sin(i * 2.1 + j * 3.7)
      if ((i + j) % 3 !== 2)
        leafyShrub(k, [u, top - 0.06, -0.42], 1.5 + 0.35 * Math.sin(j * 1.9 + i), 0.72, foliage(foliageTint), {
          seed: i + j,
          cards: 46,
          size: 0.34,
        })
      if ((i * 2 + j) % 4 === 1)
        for (const e of [0, 0.7])
          leafyShrub(k, [u + e - 0.35, top - 0.7 + e * 0.2, -0.24], 1.1, 0.85 - e * 0.2, foliage(foliageTint), {
            seed: i + j + e,
            cards: 26,
            size: 0.3,
          })
    }
  })
}

/** Gutter and dark boards under the edge of a roof, in front of a wall at z. */
export function eave(k: Kit, l: number, r: number, z: number, edge: number, y: number) {
  const m = (l + r) / 2,
    w = r - l
  // The boards start inside the wall.
  k.box(m, y - 0.03, (z + edge) / 2 - 0.02, w, 0.05, edge - z + 0.04, dark)
  k.box(m, y - 0.01, edge, w, 0.13, 0.12, gutter)
}

/** Brown downpipe, with a lead box at its head. */
export function pipe(k: Kit, x: number, foot: number, top: number, z = 0.07, head = true) {
  k.rod(x, foot, z, x, top, z, 0.045, bronze, 6)
  if (head) k.box(x, top + 0.12, z + 0.04, 0.3, 0.34, 0.26, lead)
}

/** Stone along the top of a brick parapet. */
export const coping = (k: Kit, x: number, top: number, w: number, z = -0.12) =>
  k.box(x, top + 0.085, z, w, 0.17, 0.42, band)

/** Dark open floor behind a hole in the wall, for cars under the flats. */
function hollowFloor(k: Kit, l: number, r: number, high: number, deep = 2) {
  const m = (l + r) / 2,
    w = r - l
  k.box(m, high / 2, -deep, w, high, 0.08, hollow)
  for (const x of [l + 0.03, r - 0.03]) k.box(x, high / 2, -deep / 2 - 0.02, 0.06, high, deep, buff)
  k.box(m, high - 0.03, -deep / 2 - 0.02, w, 0.06, deep, white)
  k.box(m, 0.03, -deep / 2 - 0.02, w, 0.24, deep, 'asphalt:#6f6d69')
}

/** Pair of barred gates across the open floor. */
function ironGate(k: Kit, l: number, r: number, top: number) {
  const m = (l + r) / 2,
    w = r - l,
    n = Math.round(w / 0.13)
  for (const y of [0.16, 1.1, top]) k.box(m, y, -0.14, w, 0.05, 0.05, bronze)
  for (let i = 0; i <= n; i++) k.box(l + (w * i) / n, (top + 0.12) / 2, -0.14, 0.024, top - 0.1, 0.024, bronze)
  for (const x of [l + 0.03, m - 0.035, m + 0.035, r - 0.03])
    k.box(x, (top + 0.1) / 2, -0.14, 0.055, top, 0.055, bronze)
}

/** Tall landing windows with a handrail behind the glass, below a stone beam. */
function landing(k: Kit, l: number, r: number, c: number, lights: number | number[], seed: number) {
  const x = (l + r) / 2,
    w = r - l
  glazing(k, x, c, w, 1.95, { lights, seed: seed * 2 + 1 })
  k.box(x, c + 0.6, -0.09, w - 0.1, 0.035, 0.02, '#c9cbc2')
  k.box(x, c - 0.125, -0.06, w + 0.14, 0.25, 0.2, band)
  k.box(x, c + 2.03, -0.06, w + 0.14, 0.17, 0.19, band)
}
const landingTop = 2.12

/** Lead box over a window at the top of the stair bay. */
function leadCap(k: Kit, l: number, r: number, y: number, back: number) {
  const x = (l + r) / 2,
    w = r - l
  k.box(x, y + 0.08, (back + 0.07) / 2, w + 0.06, 0.16, 0.07 - back, lead)
  k.box(x, y + 0.36, (back + 0.02) / 2, w, 0.44, 0.02 - back, lead)
  k.box(x, y + 0.6, (back + 0.05) / 2, w + 0.03, 0.05, 0.05 - back, lead)
  for (let i = 1; i < w / 0.8; i++) k.box(l + i * 0.8, y + 0.36, 0.025, 0.025, 0.44, 0.02, lead)
}

export const stairDepth = 1.3,
  stairWidth = 6
/** Stair bay of each block, from the left end of its wall: corner window, two shafts and the entrance. */
export function stairBay(k: Kit, w: number, floors: number, base: number, tower: number, railing = false) {
  k.at(-w / 2, 0, 0, 0, () => {
    const top = sill(floors - 1) + landingTop
    const [a, wideA] = shaft.first,
      [b, wideB] = shaft.second
    const bays: [number, number, number | number[]][] = [
      [0.1, a - wideA / 2, [0.24, 0.5, 0.26]],
      [a + wideA / 2, b - wideB / 2, [0.2, 0.57, 0.23]],
      [b + wideB / 2, 5.94, [0.3, 0.7]],
    ]
    const holes = bays.flatMap(([l, r]) =>
      Array.from({ length: floors }, (_, i) => rect(l, sill(i), r, sill(i) + 1.95))
    )
    const [, entry] = bays,
      under = rect(0.1, 0.45, bays[0][1], soffit),
      door = rect(entry[0], 0.05, entry[1], 2.5)
    plate(k, rect(0, base, stairWidth, top), [...holes, under, door], buff)
    bays.forEach(([l, r, lights], j) => {
      for (let i = 0; i < floors; i++) landing(k, l, r, sill(i), lights, i + j)
      leadCap(k, l - (j ? 0 : 0.1), r + (j > 1 ? 0.06 : 0), top, -stairDepth)
    })
    // The top light of the narrow bay is a vent.
    const c = sill(floors - 1),
      [l, r] = [bays[2][0] + 0.3, bays[2][1] - 0.06]
    for (let i = 0; i < 15; i++) k.box((l + r) / 2, c + 0.12 + i * 0.122, -0.05, r - l, 0.09, 0.05, brown, 0.5)
    k.box((l + r) / 2, c + 0.97, -0.085, r - l, 1.85, 0.02, dark)

    for (const [x, wide, high] of [
      [a, wideA, top + 0.95],
      [b, wideB, top + 0.78],
    ]) {
      k.box(x, (base + high) / 2, shaft.out / 2 - 0.1, wide, high - base, shaft.out + 0.2, buff)
      k.box(x, (top + high) / 2, -0.7, wide, high - top, 1.15, buff)
      k.box(x, high + 0.085, -0.55, wide + 0.1, 0.17, 1.7, band)
    }
    k.box((a + b) / 2, top + 0.86, 0.06, b - a, 0.17, 0.24, band)

    // Lead edge and dark parking below the corner window, behind iron bars.
    k.box(
      (under[0][0] + under[1][0]) / 2,
      soffit + 0.03,
      0.01,
      under[1][0] - under[0][0] + 0.1,
      0.1,
      0.12,
      lead
    )
    k.at(0, 0, 0, 0, () => hollowFloor(k, under[0][0], under[1][0], soffit, 1.8))
    for (let x = under[0][0] + 0.1; x < under[1][0]; x += 0.16) k.box(x, 1.15, -0.32, 0.025, 1.5, 0.025, bronze)
    k.box((under[0][0] + under[1][0]) / 2, 1.88, -0.32, under[1][0] - under[0][0], 0.05, 0.04, bronze)

    // Entrance under a lead canopy.
    const x = (entry[0] + entry[1]) / 2,
      wide = entry[1] - entry[0]
    hollowFloor(k, entry[0], entry[1], 2.5, 1)
    glazing(k, x, 0.12, wide - 0.12, 2.3, { lights: [0.32, 0.68], z: -0.86, seed: 1 })
    k.box(x + 0.02, 1.15, -0.72, 0.03, 0.5, 0.05, 'metal:#c9c3b4')
    const [y0, y1, z1] = [3.38, 2.72, 0.98]
    k.tri([entry[0] - 0.08, y1, z1], [entry[1] + 0.08, y1, z1], [entry[1] + 0.08, y0, 0.03], lead)
    k.tri([entry[0] - 0.08, y1, z1], [entry[1] + 0.08, y0, 0.03], [entry[0] - 0.08, y0, 0.03], lead)
    for (const e of [entry[0] - 0.08, entry[1] + 0.08]) k.tri([e, y1, 0.03], [e, y1, z1], [e, y0, 0.03], lead)
    for (let i = 0; i <= 4; i++) {
      const u = entry[0] - 0.08 + ((wide + 0.16) * i) / 4
      k.rod(u, y1 + 0.01, z1, u, y0 + 0.01, 0.03, 0.018, lead, 4)
    }
    k.box(x, y1 - 0.03, z1 - 0.02, wide + 0.2, 0.12, 0.06, lead)
    k.box(x, y1 - 0.01, z1 / 2, wide + 0.1, 0.03, z1 - 0.08, white)
    k.box(x, 3.42, 0.05, wide + 0.05, 0.14, 0.12, lead)

    // The stair rises behind the caps.
    wall(k, [0, -stairDepth], [stairWidth, -stairDepth], () => {
      const slits = tower - top > 3 ? [2.05, 2.75].map((u) => rect(u - 3, top + 1.7, u - 2.68, top + 2.35)) : []
      plate(k, rect(-3, top, 1.9, tower), slits, buff)
      for (const s of slits) k.box((s[0][0] + s[1][0]) / 2, top + 2.02, -0.08, 0.34, 0.67, 0.04, hollow)
      plate(k, rect(1.9, top, 3, top + 0.9), [], buff)
    })
    if (railing)
      for (const y of [0.98, 1.35, 1.7]) {
        k.rod(0.05, top + y, 0, 2.4, top + y, 0, 0.024, bronze, 6)
        k.rod(0.05, top + y, 0, 0.05, top + y, -stairDepth, 0.024, bronze, 6)
      }
    if (railing) for (const u of [0.05, 1.2, 2.4]) k.rod(u, top + 0.6, 0, u, top + 1.7, 0, 0.024, bronze, 6)
  })
}

/** Return beside the stair bay. The landing windows run round its outer corner. */
export function stairReturn(k: Kit, w: number, floors: number, base: number) {
  const r = w / 2 - 0.1,
    l = r - 0.62
  const top = sill(floors - 1) + landingTop
  plate(
    k,
    rect(-w / 2, base, w / 2, top),
    Array.from({ length: floors }, (_, i) => rect(l, sill(i), r, sill(i) + 1.95)),
    buff
  )
  for (let i = 0; i < floors; i++) landing(k, l, r, sill(i), 1, i + 2)
  k.box(w / 2 - 0.4, top + 0.31, -0.35, 0.86, 0.62, 0.72, lead)
}

export type Wing = {
  floors: number
  /** Wall height at its left and right end. */
  top: [number, number]
  /** Narrow windows: middle from the left end, and width. */
  windows?: [number, number][]
  /** Middle of the oriel from the left end. */
  oriel?: number
  /** Where a flat parapet on the left gives way to the eaves. */
  drop?: number
}
/** Brick wing on the lane with a column of narrow windows and a stack of oriels. */
export function wing(
  k: Kit,
  w: number,
  base: number,
  { floors, top, windows = [], oriel: at, drop }: Wing,
  seed = 0
) {
  const place = (x: number) => x - w / 2
  const holes = windows.flatMap(([x, wide]) =>
    Array.from({ length: floors }, (_, i) =>
      rect(place(x) - wide / 2, sill(i) - 0.1, place(x) + wide / 2, sill(i) + 1.85)
    )
  )
  const head: Vec2[] =
    drop === undefined
      ? [
          [w / 2, top[1]],
          [-w / 2, top[0]],
        ]
      : [
          [w / 2, top[1]],
          [place(drop), top[1]],
          [place(drop), top[0]],
          [-w / 2, top[0]],
        ]
  plate(k, [[-w / 2, base], [w / 2, base], ...head], holes, buff)
  for (const [j, [x, wide]] of windows.entries())
    for (let i = 0; i < floors; i++) {
      const c = sill(i)
      glazing(k, place(x), c - 0.1, wide, 1.95, { lights: [0.36, 0.64], seed: seed + i + j })
      k.box(place(x), c - 0.25, -0.02, wide + 0.04, 0.32, 0.12, brown)
      k.box(place(x), c + 1.93, -0.06, wide + 0.18, 0.17, 0.19, band)
    }
  if (at !== undefined) oriel(k, place(at), 2.2, floors, { out: 0.62, cap: true, seed })
}

/** Set-back landing between two wings, open towards the lane on every floor. */
export function landings(
  k: Kit,
  l: number,
  r: number,
  floors: number,
  base: number,
  top: [number, number],
  { open = false, cut = 0 } = {}
) {
  const m = (l + r) / 2,
    w = r - l
  storeys(k, [{ kind: 'gallery', l, r }], floors, 1)
  // Rendered wall over the top landing, up to the roof.
  const head = sill(floors - 1) + clear + 0.15
  const outline: Vec2[] = [
    [l, head],
    [r, head],
    [r, top[1]],
    [l + cut, top[1]],
  ]
  if (cut) outline.push([l, Math.max(head + 0.02, top[0])])
  plate(k, outline, [], cream, -0.02)
  if (open) {
    hollowFloor(k, l, r, soffit, 2.2)
    ironGate(k, l + 0.06, r - 0.06, soffit - 0.12)
    if (base < -0.1) k.box(m, base / 2 - 0.05, -0.1, w, -base - 0.1, 0.2, buff)
  } else {
    plate(k, rect(l, base, r, soffit), [rect(m - 0.55, 0.05, m + 0.55, 2.2)], buff)
    glazing(k, m, 0.08, 1.1, 2.1, { lights: 1, transom: 0.9, z: -0.14, seed: 4 })
  }
}

/** Rendered top floor with strips of brown windows under wide eaves. */
export function strip(k: Kit, w: number, from: number, to: number, seed = 0) {
  plate(k, rect(-w / 2, from, w / 2, to), [], cream)
  k.box(0, from + 0.1, 0.02, w, 0.2, 0.14, band)
  const n = Math.max(1, Math.round(w / 2.7)),
    each = w / n,
    wide = Math.min(1.85, each - 0.6)
  for (let i = 0; i < n; i++)
    glazing(k, each * (i + 0.5 - n / 2), to - 1.62, wide, 1.4, { z: 0.02, transom: 0.42, seed: seed + i })
}

/** Brick block with a flat lead roof inside its parapet. Its own faces stand just inside the walls. */
export function flatTop(k: Kit, l: number, r: number, front: number, back: number, from: number, top: number) {
  const [x, z] = [(l + r) / 2, (front + back) / 2],
    [w, d] = [r - l, Math.abs(front - back)]
  k.box(x, (from + top) / 2, z, w - 0.06, top - from, d - 0.06, buff)
  k.box(x, top + 0.02, z, w - 0.2, 0.04, d - 0.2, 'metal:#7f8588')
  for (const s of [-1, 1]) {
    k.box(x, top + 0.09, z + (s * (d - 0.3)) / 2, w + 0.12, 0.18, 0.42, band)
    k.box(x + (s * (w - 0.3)) / 2, top + 0.092, z, 0.42, 0.18, d - 0.3, band)
  }
}

export type Range = { l: number; r: number; edge: number }
type Twin = {
  l: number
  r: number
  /** Height of the river eave, first ridge, valley and second ridge. */
  heights: [number, number, number, number]
  ranges: Range[]
}
export const eaveOut = 0.5,
  pitchRise = 0.44,
  fall = 0.3
const ridges = [-3.9, -6, -8.7] as const
/** Height of the slope towards the lane at a depth. */
export const laneSlope = (second: number, z: number) => second + fall * (z - ridges[2])

/** Two parallel tiled ridges. The south end is a hip. The slope to the lane ends where the walls do. */
export function twinRoof(k: Kit, { l, r, heights: [y0, y1, yv, y2], ranges }: Twin) {
  const inset = (y: number) => r - (y - y0) / pitchRise
  const [a, v, b] = [inset(y1), inset(yv), inset(y2)]
  const [za, zv, zb] = ridges
  pitch(
    k,
    [
      [l, y0, eaveOut],
      [r, y0, eaveOut],
      [a, y1, za],
      [l, y1, za],
    ],
    tile
  )
  pitch(
    k,
    [
      [l, y1, za],
      [a, y1, za],
      [v, yv, zv],
      [l, yv, zv],
    ],
    tile
  )
  pitch(
    k,
    [
      [l, yv, zv],
      [v, yv, zv],
      [b, y2, zb],
      [l, y2, zb],
    ],
    tile
  )
  let last = 0
  for (const { l: x0, r: x1, edge } of ranges) {
    const y = laneSlope(y2, edge)
    if (x1 >= r) {
      const e = Math.min(r, inset(y))
      pitch(
        k,
        [
          [x0, y2, zb],
          [b, y2, zb],
          [e, y, edge],
          [x0, y, edge],
        ],
        tile
      )
      const hip: Point[] = [
        [r, y0, eaveOut],
        [a, y1, za],
        [v, yv, zv],
        [b, y2, zb],
        [e, y, edge],
      ]
      if (e < r - 0.01) hip.push([r, y0, edge])
      pitch(k, hip, tile)
      for (const [p, q] of [
        [hip[0], hip[1]],
        [hip[3], hip[4]],
      ])
        k.rod(...p, ...q, 0.075, tile, 6)
      last = e
    } else
      pitch(
        k,
        [
          [x0, y2, zb],
          [x1, y2, zb],
          [x1, y, edge],
          [x0, y, edge],
        ],
        tile
      )
    // Dark verge at the sides, where one part of the slope runs on further than the next.
    for (const x of [x0, x1]) if (x < r) k.rod(x, y - 0.02, edge, x, y2 - 0.02, zb, 0.05, gutter, 5)
  }
  k.rod(l, y1, za, a, y1, za, 0.085, tile, 6)
  k.rod(l, y2, zb, b, y2, zb, 0.085, tile, 6)
  return last
}
