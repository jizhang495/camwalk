import { rng } from '../../../art/pixel'
import type { Vec2 } from '../../../geo'
import { absolute, type Kit } from '../../kit'
import { clump, foliage, leafSprays, leafyShrub } from '../../plants'
import { regionalDeck } from '../bridgeDecks'
import type { Place } from '../placePainters'
import { gravelUV, pave, sheet, type P3 } from '../placeParts'
import {
  bridgeEnd,
  bridgeLength,
  bridgeYaw,
  gardenLength,
  gardenStart,
  gardenYaw,
  gateway,
  onBridge,
  parapetLine,
  returned,
} from './plans/kitchenBridge'

// The Kitchen Bridge of St John's College, called the Wren Bridge on the map,
// and the gateway at its east end. Weldon stone, 1709 to 1712, by Robert
// Grumbold with carving by Francis Woodward.
// Description and plates 244, 247 and 56, read 25 December 2026:
// https://www.british-history.ac.uk/rchme/cambs/pp187-202
// https://historicengland.org.uk/listing/the-list/list-entry/1125486 and /1125489
// River side, 23 May 2026:
// https://commons.wikimedia.org/wiki/File:1332216_I_ST_JOHN%27S_COLLEGE,_THE_BUILDINGS_SURROUNDING_THE_THIRD_COURT_Cambridge_20260523_0002.jpg
// Balustrade and gravel, 22 December 2011: https://www.geograph.org.uk/photo/2741271
// and https://www.geograph.org.uk/photo/2741270
// West bank looking northeast, Sandy Gerrard, 3 April 2023, CC BY-SA 2.0:
// https://www.geograph.org.uk/photo/7513070. The sweep of the brick coping,
// width of gravel, cord, notice and weather marks are estimated from this view.
// The photograph of 2026 shows the carving of the south side and the gate piers. On
// the north side the published plate shows a rose and a portcullis in the other
// order and figures over the piers, too small to name. Spans and panels are
// measured from both. The height follows the surveyed deck. The pattern of the
// ironwork, the swing of its leaves, the figures of the north side and the south
// return on the west bank are estimates.
const stone = 'stone:#dcdbd6',
  pale = 'stone:#ebe8e0',
  worn = 'stone:#c0bdb4',
  joint = 'stone:#87827a',
  shade = 'stone:#a8a397',
  gravel = 'aggregate:#baa382',
  iron = 'metal:#24282a',
  gilt = 'metal:#b08d3c'

type Arch = { s: number; half: number; rise: number; elliptical?: boolean; blocks: number }
// Half widths and crowns are over the water.
const arches: Arch[] = [
  { s: 3.1, half: 2.02, rise: 1.6, blocks: 15 },
  { s: 9.2, half: 2.68, rise: 2.12, elliptical: true, blocks: 19 },
  { s: 15.78, half: 2.16, rise: 1.65, blocks: 15 },
]
const piers = [
  [5.12, 6.52],
  [11.88, 13.62],
]
const face = parapetLine - 0.02,
  low = -0.2

/** Deck level along the centre line, continued level past both ends. */
function deckLevels(f: Parameters<NonNullable<Place['ribbon']>>[1], index: number) {
  const knots = regionalDeck(f, index)!.flatMap(({ a, d, start, end }, i, all) =>
    i < all.length - 1
      ? [[start, a[1]]]
      : [
          [start, a[1]],
          [end, d[1]],
        ]
  )
  return (s: number) => {
    const i = Math.max(
      1,
      knots.findIndex(([at]) => at >= s)
    )
    if (s <= 0) return knots[0][1]
    if (s >= knots.at(-1)![0]) return knots.at(-1)![1]
    const [a, y] = knots[i - 1],
      [b, z] = knots[i]
    return y + ((z - y) * (s - a)) / (b - a)
  }
}
type Level = ReturnType<typeof deckLevels>

/** Centre of an arch and the point where a ray at this angle meets it. */
function curve({ s, half, rise, elliptical }: Arch) {
  if (elliptical) {
    const cy = -0.25,
      b = rise - cy,
      a = half / Math.sqrt(1 - (cy / b) ** 2)
    return { cy, at: (t: number): [number, number] => [s - a * Math.cos(t), cy + b * Math.sin(t)] }
  }
  const r = (half * half + rise * rise) / (2 * rise),
    cy = rise - r
  return { cy, at: (t: number): [number, number] => [s - r * Math.cos(t), cy + r * Math.sin(t)] }
}

function quad(k: Kit, a: P3, b: P3, c: P3, d: P3, finish: string) {
  k.tri(a, b, c, finish)
  k.tri(a, c, d, finish)
}

/** Wedge-shaped blocks that run from an arch up to the cornice or the pier, with sunk joints. */
function voussoirs(k: Kit, arch: Arch, left: number, right: number, top: (s: number) => number) {
  const { cy, at } = curve(arch)
  // Leave the springing under the water out.
  const first = Math.asin(Math.min(1, Math.max(0, (low - cy) / (arch.rise - cy)))),
    span = Math.PI - 2 * first,
    n = arch.blocks
  const reach = (t: number): { p: [number, number]; edge: number } => {
    const [u, v] = at(t),
      dx = u - arch.s,
      dy = v - cy,
      length = Math.hypot(dx, dy)
    let best = { p: [u, v] as [number, number], edge: 0 }
    for (let r = 0; r < 6; r += 0.02) {
      const s = u + (dx / length) * r,
        y = v + (dy / length) * r
      const edge = s <= left ? 1 : s >= right ? 3 : y >= top(s) ? 2 : 0
      best = { p: [Math.min(right, Math.max(left, s)), Math.min(top(s), y)], edge }
      if (edge) break
    }
    return best
  }
  for (let i = 0; i < n; i++) {
    const t = first + (span * i) / n,
      u = first + (span * (i + 1)) / n,
      middle = i === (n - 1) / 2,
      key = Math.abs(i - (n - 1) / 2) <= 1
    const p = reach(t),
      q = reach(u)
    const outline: [number, number][] = [at(t), at((t + u) / 2), at(u), q.p]
    if (p.edge === 1 && q.edge === 2) outline.push([left, top(left)])
    if (p.edge === 2 && q.edge === 3) outline.push([right, top(right)])
    outline.push(p.p)
    const mid: [number, number] = [0, 1].map(
      (axis) => outline.reduce((sum, corner) => sum + corner[axis], 0) / outline.length
    ) as [number, number]
    const out = middle ? 0.15 : key ? 0.1 : 0.05
    const finish = i % 3 ? stone : pale
    for (const side of [-1, 1]) {
      const back = outline.map(([s, y]): P3 => [s, y, side * face])
      const front = outline.map(([s, y]): P3 => {
        const length = Math.hypot(s - mid[0], y - mid[1]),
          inset = Math.min(0.9, 0.015 / length)
        return [s + (mid[0] - s) * inset, y + (mid[1] - y) * inset, side * (face + out)]
      })
      const centre: P3 = [mid[0], mid[1], side * (face + out)]
      for (let j = 0; j < outline.length; j++) {
        const l = (j + 1) % outline.length
        const [a, b, c, d] = side > 0 ? [j, l, l, j] : [l, j, j, l]
        k.tri(centre, front[a], front[b], finish)
        quad(k, front[b], front[a], back[d], back[c], joint)
      }
    }
  }
}

/** The vault of an arch from side to side. */
function vault(k: Kit, arch: Arch) {
  const { cy, at } = curve(arch),
    first = Math.asin(Math.max(0, (low - cy) / (arch.rise - cy)))
  // Carry the stone courses along the barrel. Projecting a vertical part
  // onto the arch face would stretch a single texel across the whole vault.
  const n = 18
  let along = 0
  for (let i = 0; i < n; i++) {
    const [s, y] = at(first + ((Math.PI - 2 * first) * i) / n),
      [u, v] = at(first + ((Math.PI - 2 * first) * (i + 1)) / n)
    const next = along + Math.hypot(u - s, v - y)
    const a: P3 = [s, y, -face],
      b: P3 = [u, v, -face],
      c: P3 = [u, v, face],
      d: P3 = [s, y, face]
    const tint = Math.max(y, v) < 0.46 ? 'stone:#968c72' : worn
    k.tri(a, b, c, tint, [
      [-face, along],
      [-face, next],
      [face, next],
    ])
    k.tri(a, c, d, tint, [
      [-face, along],
      [face, next],
      [face, along],
    ])
    along = next
  }
}

/** Ashlar that stands plain between the arches, with a cutwater against the stream on each side. */
function pier(k: Kit, [from, to]: number[], top: number) {
  const s = (from + to) / 2,
    w = to - from
  k.box(s, (top + low) / 2, 0, w, top - low, face * 2, worn)
  for (const side of [-1, 1]) {
    const z = side * (face + 0.09)
    const courses = 3,
      from = 1.84
    for (let i = 0; i < courses; i++) {
      const h = (top - from) / courses
      k.box(s, from + h * (i + 0.5), z, w - 0.02, h - 0.025, 0.2, i % 2 ? stone : pale)
    }
    // A triangular prism on a wider foot, cut off by one slope from its point
    // back to the face of the pier.
    const nose = side * (face + 0.98),
      back = side * face
    const quoin = (y: number, top: number, nib: number, grow: number, finish: string, foot = y) => {
      const a = s - w / 2 - grow,
        c = s + w / 2 + grow,
        tip = nose + side * grow
      const faces: [P3, P3, P3, P3][] = [
        [
          [a, y, back],
          [s, foot, tip],
          [s, nib, tip],
          [a, top, back],
        ],
        [
          [s, foot, tip],
          [c, y, back],
          [c, top, back],
          [s, nib, tip],
        ],
      ]
      for (const [p, q, u, v] of faces) sheet(k, side > 0 ? [p, q, u, v] : [q, p, v, u], finish)
      const corners: P3[] = [
        [a, top, back],
        [s, nib, tip],
        [c, top, back],
      ]
      return side > 0 ? corners : corners.reverse()
    }
    // Algae climb a little higher at the nose. Keep the two stone courses
    // above this line distinct at water level, even in the shade.
    quoin(low, 0.12, 0.19, 0.06, 'stone:#756c4c')
    quoin(0.12, 0.36, 0.36, 0.06, shade, 0.19)
    sheet(k, quoin(0.36, 0.62, 0.62, 0.06, worn), worn)
    // Measure along the inclined face. Rain darkens the centre of the
    // slope, leaving a pale margin along the two weathered arrises.
    const [a, b, c] = quoin(0.62, 1.84, 0.68, 0, stone)
    const centre: P3 = [s, (a[1] + c[1] + b[1]) / 3, (back * 2 + nose) / 3]
    const uv = (p: P3): Vec2 => [p[0], Math.hypot(p[1] - a[1], p[2] - back)]
    for (const [p, q] of [
      [a, b],
      [b, c],
      [c, a],
    ])
      k.tri(
        p,
        q,
        centre,
        'stone:#bbb6a7',
        [uv(p), uv(q), uv(centre)],
        [p === b ? 0.65 : 1, q === b ? 0.65 : 1, 0.33]
      )
  }
}

/** A bar that follows the deck between two stations. */
function band(
  k: Kit,
  level: Level,
  from: number,
  to: number,
  y: number,
  h: number,
  z: number,
  d: number,
  finish: string
) {
  const n = Math.max(1, Math.round((to - from) / 1.6))
  for (let i = 0; i < n; i++) {
    const a = from + ((to - from) * i) / n,
      b = from + ((to - from) * (i + 1)) / n
    const rise = level(b) - level(a),
      run = b - a
    k.box(
      (a + b) / 2,
      (level(a) + level(b)) / 2 + y + h / 2,
      z,
      Math.hypot(run, rise) + 0.004,
      h,
      d,
      finish,
      0,
      0,
      Math.atan2(rise, run)
    )
  }
}

/** Square vase baluster of the photographs, 0.62 m high. */
function baluster(k: Kit, x: number, y: number, z: number, finish: string) {
  k.at(x, y, z, Math.PI / 4, () => {
    const part = (from: number, to: number, bottom: number, top: number) =>
      k.cyl(0, (from + to) / 2, 0, top * Math.SQRT2, bottom * Math.SQRT2, to - from, finish, 4)
    part(0, 0.075, 0.085, 0.085)
    part(0.075, 0.125, 0.085, 0.052)
    part(0.125, 0.25, 0.052, 0.094)
    part(0.25, 0.46, 0.094, 0.05)
    part(0.46, 0.53, 0.05, 0.05)
    part(0.53, 0.62, 0.062, 0.085)
  })
}

type Carving = 'arms' | 'rose' | 'portcullis' | 'neptune' | 'cam' | 'plain'
/** Low carving in the outer panels, on a plane at local Z. */
function carve(k: Kit, kind: Carving, w: number, h: number) {
  const c = pale
  const crown = (y: number, wide: number) => {
    k.box(0, y, 0.004, wide, 0.03, 0.045, c)
    for (const x of [-0.4, 0, 0.4]) k.ball(x * wide, y + 0.045, 0.004, 0.028, 0.036, 0.025, c)
    k.ball(0, y + 0.09, 0.004, 0.016, 0.018, 0.018, c)
  }
  if (kind === 'portcullis') {
    const grid = Math.min(w * 0.8, h * 0.72)
    for (let i = 0; i < 5; i++) {
      const t = (i / 4 - 0.5) * 0.92 * grid
      k.box(t, -h * 0.1, 0, 0.026, grid, 0.035, c)
      k.box(0, t - h * 0.1, 0.006, grid, 0.026, 0.035, c)
      k.cyl(t, -h * 0.1 - grid / 2 - 0.025, 0, 0.016, 0.001, 0.05, c, 5)
    }
    crown(h * 0.34, w * 0.5)
    for (const x of [-1, 1]) k.rod(x * w * 0.44, h * 0.3, 0, x * w * 0.46, -h * 0.4, 0, 0.012, c, 4)
  } else if (kind === 'rose') {
    // Under a crown, between two sprays of leaves
    crown(h * 0.33, w * 0.42)
    for (const x of [-1, 1])
      for (let i = 0; i < 4; i++)
        k.ball(x * w * (0.33 + 0.07 * (i % 2)), h * (0.12 - 0.17 * i), 0, 0.05, 0.035, 0.02, c)
    for (let i = 0; i < 5; i++) {
      const a = Math.PI / 2 + (i * Math.PI * 2) / 5
      k.ball(Math.cos(a) * h * 0.18, Math.sin(a) * h * 0.18 - h * 0.12, 0, h * 0.13, h * 0.13, 0.035, c)
      k.ball(Math.cos(a) * h * 0.09, Math.sin(a) * h * 0.09 - h * 0.12, 0.02, h * 0.065, h * 0.065, 0.03, c)
    }
    k.ball(0, -h * 0.12, 0.035, h * 0.05, h * 0.05, 0.03, c)
  } else if (kind === 'arms') {
    k.box(0, 0, 0.005, 0.19, h * 0.42, 0.05, c)
    k.box(0, -h * 0.25, 0.005, 0.13, 0.05, 0.05, c)
    k.box(0, h * 0.34, 0.005, 0.17, 0.05, 0.05, c)
    for (const x of [-0.06, 0, 0.06]) k.ball(x, h * 0.42, 0.01, 0.026, 0.035, 0.026, c)
    for (const side of [-1, 1]) {
      k.ball(side * w * 0.3, -h * 0.06, 0, w * 0.1, h * 0.27, 0.04, c)
      k.ball(side * w * 0.31, h * 0.27, 0.01, w * 0.07, h * 0.1, 0.04, c)
    }
  } else if (kind !== 'plain') {
    // A seated river god between two attendants, or beside the college and its trees.
    k.ball(0, h * 0.02, 0.01, 0.1, h * 0.25, 0.055, c)
    k.ball(-0.01, h * 0.33, 0.02, 0.06, h * 0.1, 0.05, c)
    k.rod(0.03, -h * 0.17, 0.03, 0.22, -h * 0.12, 0.04, 0.05, c, 6)
    k.rod(0.22, -h * 0.12, 0.04, 0.26, -h * 0.4, 0.02, 0.038, c, 6)
    k.rod(0.05, h * 0.15, 0.03, 0.24, h * 0.2, 0.04, 0.032, c, 6)
    if (kind === 'neptune') {
      k.rod(-0.02, -h * 0.02, 0.03, 0.34, h * 0.34, 0.02, 0.014, c, 5)
      for (const x of [-0.36, 0.42]) {
        k.ball(x, -h * 0.08, 0, 0.075, h * 0.26, 0.045, c)
        k.ball(x + 0.02, h * 0.24, 0.01, 0.05, h * 0.09, 0.045, c)
      }
    } else {
      k.box(-0.4, h * 0.05, 0, 0.22, h * 0.62, 0.03, c)
      for (const y of [-0.12, 0.08, 0.28]) k.box(-0.4, h * y, 0.017, 0.2, 0.012, 0.012, shade)
      for (const [x, y] of [
        [0.4, 0.3],
        [0.47, 0.05],
        [0.36, -0.08],
        [-0.2, 0.3],
      ])
        k.ball(x, y * h, 0, 0.075, h * 0.13, 0.035, c)
    }
    k.box(0, -h * 0.42, 0, w * 0.86, h * 0.09, 0.04, c)
  }
}

/** A panelled pedestal between the balusters. Local Z faces the river. */
function die(k: Kit, s: number, w: number, y: number, kind: Carving, side: number) {
  const h = 0.74,
    d = 0.36
  k.at(s, y, side * parapetLine, side > 0 ? 0 : Math.PI, () => {
    k.box(0, h / 2 + 0.05, 0, w, h, d, stone)
    k.box(0, 0.09, 0, w + 0.05, 0.18, d + 0.05, stone)
    for (const [out, carving] of [
      [1, kind],
      [-1, 'plain'],
    ] as const)
      k.at(0, 0.48, (out * d) / 2, out > 0 ? 0 : Math.PI, () => {
        const inner = w - 0.17,
          tall = 0.46
        for (const x of [-1, 1]) k.box((x * (w - 0.075)) / 2, 0, 0.018, 0.075, tall + 0.13, 0.036, stone)
        for (const y of [-1, 1]) k.box(0, (y * (tall + 0.065)) / 2, 0.018, w - 0.08, 0.065, 0.036, stone)
        k.box(0, 0, 0.002, inner, tall, 0.006, carving === 'plain' ? stone : shade)
        if (carving !== 'plain') carve(k, carving, inner, tall)
      })
  })
}

// The foot of the gate pier takes the place of a pedestal at the east end.
const head = gateway.s + gateway.half
const pedestals: [s: number, w: number, north: Carving, south: Carving][] = [
  [3.1, 0.52, 'rose', 'portcullis'],
  [5.82, 1.38, 'neptune', 'cam'],
  [9.2, 0.8, 'arms', 'arms'],
  [12.75, 1.38, 'cam', 'neptune'],
  [15.78, 0.62, 'portcullis', 'rose'],
  [bridgeLength - 0.22, 0.46, 'plain', 'plain'],
]

function* balustrade(k: Kit, level: Level) {
  for (const side of [-1, 1]) {
    const z = side * parapetLine
    const cornice = (from: number, to: number, out: number, wide: number) => {
      band(k, level, from, to, -0.27, 0.09, z + side * (0.02 + out), 0.44, worn)
      band(k, level, from - wide * 0.4, to + wide * 0.4, -0.18, 0.1, z + side * (0.05 + out), 0.5, stone)
      band(k, level, from - wide, to + wide, -0.08, 0.05, z + side * (0.08 + out), 0.56, pale)
    }
    cornice(0, bridgeLength, 0, 0)
    // It breaks forward over the piers and the abutment, and a little over the keystones.
    for (const [from, to] of piers) cornice(from - 0.05, to + 0.05, 0.17, 0.07)
    cornice(0, head, 0.12, 0)
    for (const { s } of arches) cornice(s - 0.36, s + 0.36, 0.05, 0.03)
    band(k, level, head, bridgeLength, -0.03, 0.17, z, 0.36, stone)
    band(k, level, head, bridgeLength, 0.77, 0.06, z, 0.4, stone)
    band(k, level, head, bridgeLength, 0.83, 0.13, z, 0.48, pale)
    pedestals.forEach(([s, w, north, south], i) => {
      die(k, s, w, level(s), side > 0 ? north : south, side)
      // Half balusters stand against the pedestals.
      const from = i ? pedestals[i - 1][0] + pedestals[i - 1][1] / 2 : head,
        to = s - w / 2,
        n = Math.round((to - from) / 0.27)
      for (let j = 0; j <= n; j++) {
        const at = from + ((to - from) * j) / n
        baluster(k, at, level(at) + 0.14, z, j % 4 ? stone : pale)
      }
    })
    yield
    // Along the west bank, down to a last pedestal.
    const y = level(bridgeLength),
      s = bridgeLength - 0.22,
      from = side * (parapetLine + 0.23),
      to = side * (parapetLine + 0.2 + returned)
    const mid = (from + to) / 2,
      run = Math.abs(to - from)
    k.box(s, y - 0.2, mid, 0.4, 0.68, run, stone)
    k.box(s, y + 0.8, mid, 0.4, 0.06, run, stone)
    k.box(s, y + 0.895, mid, 0.48, 0.13, run + 0.1, pale)
    k.box(s, y + 0.42, to - side * 0.2, 0.36, 0.74, 0.4, stone)
    for (let j = 0; j < 5; j++) baluster(k, s, y + 0.14, from + side * (0.16 + 0.29 * j), stone)
    if (side < 0) {
      // Small red enamel plate on the outer end, just clear of the rising turf.
      k.at(s, y + 0.122, to, Math.PI, () => {
        k.box(0, 0, 0.012, 0.48, 0.224, 0.026, '#d7cba9')
        k.box(0, 0, 0.03, 0.46, 0.204, 0.016, 'enamel:#932b1e')
        const style = { border: false, weight: 700, font: 'Arial,sans-serif', height: 0.79 }
        k.sign(0, 0.043, 0.041, 0.36, 0.085, 'PRIVATE', 'transparent', '#fffbee', 0, style)
        k.sign(0, -0.043, 0.041, 0.43, 0.085, 'NO MOORING', 'transparent', '#fffbee', 0, style)
      })
    }
  }
}

/** A heraldic yale seated on a square block, with its shield. Local Z is the way it looks. */
function yale(k: Kit, tint: string) {
  k.box(0, 0.1, 0, 0.5, 0.2, 0.5, tint)
  k.at(0, 0.2, 0, 0, () => {
    k.ball(0, 0.2, -0.12, 0.18, 0.21, 0.21, tint)
    for (const x of [-0.13, 0.13]) {
      k.ball(x, 0.15, 0, 0.075, 0.14, 0.18, tint)
      k.rod(x, 0.04, 0.02, x, 0.03, 0.21, 0.045, tint, 6)
      k.rod(x * 0.9, 0.6, 0.07, x * 0.95, 0.32, 0.21, 0.042, tint, 6)
    }
    k.cyl(0, 0.44, -0.04, 0.13, 0.18, 0.48, tint, 9, 0.12)
    k.ball(0, 0.64, 0.02, 0.155, 0.15, 0.14, tint)
    k.cyl(0, 0.8, 0.02, 0.075, 0.12, 0.22, tint, 8, 0.1)
    k.ball(0, 0.95, 0.07, 0.085, 0.095, 0.11, tint)
    k.cyl(0, 0.92, 0.2, 0.038, 0.066, 0.17, tint, 7, Math.PI / 2)
    // One horn curves up and forward and the other up and back.
    for (const [x, turn] of [
      [-0.045, 1],
      [0.045, -1],
    ]) {
      const horn = [
        [1.02, 0.05],
        [1.14, 0.05 + 0.08 * turn],
        [1.25, 0.05 + 0.1 * turn],
        [1.34, 0.05 + 0.03 * turn],
      ]
      for (let i = 1; i < horn.length; i++)
        k.rod(
          x * (1 + i * 0.3),
          horn[i - 1][0],
          horn[i - 1][1],
          x * (1.3 + i * 0.3),
          horn[i][0],
          horn[i][1],
          0.026 - 0.005 * i,
          tint,
          6
        )
    }
    for (const x of [-0.1, 0.1]) k.ball(x, 1, 0.04, 0.05, 0.026, 0.02, tint)
    // The tail comes up beside the haunch.
    k.rod(0.16, 0.08, -0.25, 0.25, 0.4, -0.2, 0.024, tint, 6)
    k.rod(0.25, 0.4, -0.2, 0.17, 0.62, -0.1, 0.02, tint, 6)
    // The shield carries an eagle.
    k.box(0, 0.36, 0.26, 0.3, 0.28, 0.035, tint)
    k.cyl(0, 0.22, 0.26, 0.15, 0.15, 0.035, tint, 12, Math.PI / 2)
    k.ball(0, 0.34, 0.28, 0.03, 0.09, 0.02, tint)
    for (const x of [-0.07, 0.07]) k.ball(x, 0.37, 0.278, 0.055, 0.04, 0.018, tint)
  })
}

/** A pier of the gateway from the deck. The gate-check and the look of the yale face the way. */
function gatePier(k: Kit, side: number) {
  const { half, check } = gateway,
    w = half * 2,
    sides = [0, 1, 2, 3]
  k.box(0, 0.4, 0, w + 0.02, 0.86, w + 0.02, stone)
  k.box(0, 0.06, 0, w + 0.1, 0.2, w + 0.1, worn)
  k.box(0, 0.86, 0, w + 0.1, 0.09, w + 0.1, stone)
  k.box(0, 0.94, 0, w + 0.03, 0.07, w + 0.03, pale)
  k.box(0, 2.68, 0, w - 0.13, 3.42, w - 0.13, side < 0 ? stone : pale)
  for (const i of sides)
    k.at(0, 0, 0, (i * Math.PI) / 2, () => {
      for (const x of [-1, 1]) k.box((x * (w - 0.17)) / 2, 2.68, w / 2 - 0.055, 0.13, 3.42, 0.07, stone)
      for (const y of [1.06, 4.3]) k.box(0, y, w / 2 - 0.055, w - 0.28, 0.17, 0.07, stone)
    })
  // The west panels show a rose and a portcullis under crowns, with ribbons below them.
  k.at(w / 2 - 0.05, 0, 0, Math.PI / 2, () => {
    k.at(0, 3.9, 0, 0, () => carve(k, side < 0 ? 'portcullis' : 'rose', 0.44, 0.5))
    for (const [x, y, r] of [
      [-0.02, 3.53, 0.09],
      [0.03, 3.4, 0.07],
      [-0.03, 3.28, 0.075],
      [0.02, 3.15, 0.05],
      [0, 3.03, 0.035],
    ])
      k.ball(x, y, 0.006, r, 0.08, 0.04, pale)
  })
  for (const [y, h, grow, finish] of [
    [4.38, 0.08, 0.06, stone],
    [4.46, 0.08, 0.16, stone],
    [4.54, 0.08, 0.3, pale],
    [4.62, 0.07, 0.44, worn],
  ] as const)
    k.box(0, y + h / 2, 0, w + grow, h, w + grow, finish)
  // A cushion of leaves carries the block of the yale.
  k.cyl(0, 4.78, 0, 0.36, 0.56, 0.2, worn, 8)
  for (const i of sides)
    k.at(0, 0, 0, (i * Math.PI) / 2, () => {
      for (const x of [-0.27, -0.09, 0.09, 0.27])
        k.ball(x, 4.79, 0.37 - Math.abs(x) * 0.2, 0.085, 0.13, 0.09, worn)
    })
  k.at(0, 4.9, 0, side > 0 ? Math.PI : 0, () => yale(k, 'stone:#dbd2bd'))
  // The gate-check has a moulded capping and a scrolled bracket.
  k.at(0, 0, -side * (half + check / 2), 0, () => {
    k.box(0, 0.12, 0, 0.44, 0.28, check + 0.02, worn)
    k.box(0, 1.6, 0, 0.36, 2.76, check, stone)
    k.box(0, 3.01, 0, 0.42, 0.07, check + 0.05, pale)
    k.box(0, 3.08, 0, 0.48, 0.07, check + 0.1, stone)
    k.box(0, 3.27, side * 0.1, 0.32, 0.32, check - 0.2, pale)
    k.cyl(0, 3.24, -side * 0.02, 0.13, 0.13, 0.34, pale, 12, 0, 0, Math.PI / 2)
    k.cyl(0, 3.42, side * 0.1, 0.075, 0.075, 0.34, pale, 10, 0, 0, Math.PI / 2)
  })
}

/** Upright bars between rails in the plane of local X. */
function grille(k: Kit, from: number, to: number, top: number, step = 0.13) {
  const mid = (from + to) / 2,
    w = Math.abs(to - from)
  for (const y of [0.1, 0.95, 1.12, top - 0.24, top]) k.box(mid, y, 0, w, 0.035, 0.03, iron)
  const n = Math.max(1, Math.round(w / step))
  for (let i = 0; i <= n; i++) {
    const x = from + ((to - from) * i) / n
    k.rod(x, 0.08, 0, x, top + (i % n ? 0.1 : 0.02), 0, i % n ? 0.011 : 0.02, iron, 5)
    if (i < n && w > 0.5)
      k.rod(x + (to - from) / n / 2, 0.1, 0, x + (to - from) / n / 2, 0.95, 0, 0.009, iron, 4)
  }
}
/** A scroll of thin rods in the plane of local X. */
function scroll(k: Kit, x: number, y: number, r: number, turn: number, finish = iron) {
  let last: [number, number] | undefined
  for (let i = 0; i <= 11; i++) {
    const a = (i / 11) * Math.PI * 2.6,
      q = r * (1 - i / 15)
    const p: [number, number] = [x + turn * Math.cos(a) * q, y + Math.sin(a) * q]
    if (last) k.rod(last[0], last[1], 0, p[0], p[1], 0, 0.012, finish, 5)
    last = p
  }
}

function gate(k: Kit) {
  const { hinge, leaf, half, check } = gateway,
    jamb = parapetLine - half - check
  // Local X runs across the way here.
  for (const side of [-1, 1]) {
    grille(k, side * jamb, side * hinge, 2.75, 0.1)
    scroll(k, side * ((jamb + hinge) / 2), 2.98, 0.1, side)
    k.rod(side * hinge, 0, 0, side * hinge, 3.3, 0, 0.03, iron, 6)
    // The leaves stand open along the bridge.
    k.at(side * hinge, 0, 0, Math.PI / 2, () => {
      grille(k, 0.03, leaf, 2.35)
      for (const x of [0.25, 0.68]) scroll(k, x, 1.72, 0.12, 1)
    })
    for (const [x, y, r] of [
      [0.68, 3.16, 0.14],
      [0.42, 3.36, 0.16],
      [0.28, 3.05, 0.11],
    ])
      scroll(k, side * x, y, r, -side)
    k.rod(side * hinge, 3.26, 0, side * 0.35, 3.62, 0, 0.018, iron, 5)
    k.rod(side * 0.35, 3.62, 0, 0, 3.86, 0, 0.018, iron, 5)
  }
  k.box(0, 2.84, 0, hinge * 2, 0.05, 0.05, iron)
  k.box(0, 2.72, 0, hinge * 2, 0.03, 0.03, iron)
  // The interlaced letters of the college fill a ring at the middle.
  scroll(k, 0, 3.32, 0.15, 1, gilt)
  scroll(k, 0, 3.32, 0.12, -1, gilt)
  k.rod(0, 3.14, 0, 0, 3.98, 0, 0.014, iron, 5)
  k.ball(0, 4, 0, 0.035, 0.05, 0.035, gilt)
}

/** Grey stock brick beside the Fellows' Bowling Green. Keep the courses
 * level through the sweep, including on the garden side. */
function gardenWall(k: Kit) {
  const brick = 'mixedStock:#beb8a6:#a39a88:0.8'
  const start = -0.5,
    front = 0.04,
    back = -0.36
  const line: Vec2[] = [[start, 5.25]]
  for (let i = 0; i <= 10; i++) {
    const t = (Math.PI * i) / 20
    line.push([5.4 - 2.2 * Math.cos(t), 5.25 - 2.15 * Math.sin(t)])
  }
  line.push([gardenLength, 3.1])
  k.at(gardenStart[0], 0, gardenStart[1], gardenYaw, () => {
    // Short brick return from the edge of the mapped bank to the stone
    // gate pier. Keep it behind the pier and clear of both open gate leaves.
    k.box(-0.53, 2.51, -0.065, 0.28, 5.42, 0.55, brick)
    k.box(-0.6, 5.246, -0.065, 0.21, 0.108, 0.6, 'stone:#b9a786')
    for (let i = 1; i < line.length; i++) {
      const [x, y] = line[i - 1],
        [u, h] = line[i]
      quad(k, [x, 0.18, front], [u, 0.18, front], [u, h, front], [x, y, front], brick)
      quad(k, [u, low, back], [x, low, back], [x, y, back], [u, h, back], brick)
      k.box(
        (x + u) / 2,
        (y + h) / 2,
        -0.16,
        Math.hypot(u - x, h - y) + 0.018,
        0.108,
        0.47,
        'stone:#b9a786',
        0,
        0,
        Math.atan2(h - y, u - x)
      )
    }
    quad(
      k,
      [start, low, front],
      [gardenLength, low, front],
      [gardenLength, 0.18, front],
      [start, 0.18, front],
      'stock:#746d50'
    )
    sheet(
      k,
      [
        [start, low, back],
        [start, low, front],
        [start, 5.25, front],
        [start, 5.25, back],
      ],
      brick
    )
    sheet(
      k,
      [
        [gardenLength, low, front],
        [gardenLength, low, back],
        [gardenLength, 3.1, back],
        [gardenLength, 3.1, front],
      ],
      brick
    )
  })
}

// Two straight reaches of the west bank, south of the returned parapet.
const west = (z: number) => -137 - (z + 447.7) * (z < -447.7 ? 0.99 / 3.36 : 3.83 / 17.53)

// The tan spur from w136443034 has a worn, unkerbed edge where it meets
// the turf. Share its outline between both surfaces and the short grass.
const verge: Vec2[] = [
  [-137.15, -448.85],
  [-137.94, -448.28],
  [-138.78, -447.37],
  [-139.14, -446.91],
  [-139.18, -446.64],
  [-139.4, -446.1],
  [-139.64, -445.8],
  [-139.7, -445.36],
  [-140.06, -444.7],
  [-140.16, -444.14],
  [-140.46, -443.64],
  [-140.48, -443.32],
  [-140.81, -442.63],
  [-141.29, -442.06],
  [-141.41, -441.55],
  [-141.83, -440.89],
  [-143.71, -437.35],
  [-146.4, -433.74],
  [-150.8, -428.7],
]

/** The pale gravel flares out to the pair of parallel walks, w23502260
 * and w158913979. */
function approach(k: Kit) {
  pave(k, [...verge, [-140.83, -430.17], [-137, -447.7], [west(-449.24), -449.24]], -0.028, 'grass:#79a149')
  pave(
    k,
    [...verge, [-152.4, -429.11], [-146.2, -441.4], [-142.1, -450.5], onBridge(19, -3.95)],
    -0.009,
    'aggregate:#d6ae7a',
    gravelUV
  )
  pave(
    k,
    [
      onBridge(bridgeLength, 1.82),
      onBridge(bridgeLength, -1.82),
      onBridge(18.48, -4.08),
      verge[0],
      onBridge(21.8, -4.91),
      onBridge(24, -4.83),
      onBridge(26.2, -4.64),
      onBridge(26, 0.88),
      onBridge(23, 1.32),
      onBridge(20.4, 1.76),
    ],
    0.004,
    'looseGravel:#e0d0ac',
    gravelUV
  )
}

/** A low garden cord and tufts beside the water. Stay inside the bank
 * guard and leave the path up to the west end of the bridge open. */
function vergePlanting(k: Kit) {
  const rand = rng(7513070)
  let last: P3 | undefined
  for (let i = 0; i <= 8; i++) {
    const z = -448.72 + i * 2.24,
      x = west(z) - 0.12,
      y = k.ground(x, z)
    const p: P3 = [x, y + 0.145, z]
    k.cyl(x, y + 0.058, z, 0.013, 0.013, 0.22, iron, 6)
    if (last) k.rod(...last, ...p, 0.004, iron, 4)
    last = p
  }
  // Short blades across the clipped grass, denser at the ragged edge of
  // the path and along the cord where the mower misses a narrow strip.
  for (let i = 1; i < verge.length; i++) {
    const [a, b] = verge[i - 1],
      [c, d] = verge[i]
    const count = Math.round((d - b) * (d < -440 ? 155 : 45))
    for (let j = 0; j < count; j++) {
      const t = rand(),
        z = b + (d - b) * t
      if (z > -430.25) continue
      const path = a + (c - a) * t,
        bank = west(z) - 0.06
      const x = j % 3 === 0 ? path + rand(0.14) : j % 3 === 1 ? bank - rand(0.19) : path + rand(bank - path)
      clump(
        k,
        [x, k.ground(x, z) - 0.038, z],
        0.036 + rand(0.036),
        0.048 + rand(0.044),
        rand() < 0.7 ? '#79a344' : '#a0ad5c',
        { seed: rand(6.28), cards: 1, spikes: true }
      )
    }
  }
}

/** Lateral boughs of the three existing deciduous trees. Their projecting
 * heads follow the EA first returns, in metres above the Cam. Forks and
 * density are estimates. Leave gaps around the Third Court gables. */
function bankCrowns(k: Kit) {
  const rand = rng(26201064),
    bark = 'bark:#665d4e'
  function bough(stem: P3, fork: P3, tint: string, heads: [number, number, number, number][]) {
    k.rod(...stem, ...fork, 0.087, bark, 6)
    const leaves = foliage(tint)
    for (const [x, y, z, radius] of heads) {
      const split: P3 = [
        (fork[0] + x) / 2 + rand(0.6) - 0.3,
        (fork[1] + y) / 2,
        (fork[2] + z) / 2 + rand(0.6) - 0.3,
      ]
      k.rod(...fork, ...split, 0.055, bark, 5)
      for (let i = 0; i < 5; i++) {
        const turn = 2.4 * i + rand(0.6)
        k.rod(...split, x + 0.65 * Math.cos(turn), y - rand(0.5), z + 0.65 * Math.sin(turn), 0.018, bark, 4)
      }
      leafSprays(k, [x, y, z], radius, leaves, rand, Math.round(radius * 86))
    }
  }
  // West bank. The outermost sprays descend towards the gravel.
  const westStem: P3 = [-135.22, 4.8, -462.43]
  bough(westStem, [-136.3, 7.2, -462.1], '#90a850', [
    [-137, 9.75, -462.45, 1.6],
    [-135.75, 11.36, -462.7, 1.67],
    [-134.3, 11.04, -465.1, 1.65],
    [-136.4, 6.7, -460.64, 1.15],
  ])
  bough(westStem, [-134.2, 7.86, -461.6], '#91ab58', [
    [-132.9, 11.1, -463.04, 1.65],
    [-132.67, 9.36, -461.4, 1.42],
    [-134.48, 8.93, -460.5, 1.55],
    [-135.14, 6.3, -459.64, 1.12],
  ])
  // The two taller crowns meet over the evergreen by the bowling green.
  const eastStem: P3 = [-109.9, 5.66, -440.34]
  bough(eastStem, [-110.07, 10.88, -442.46], '#799451', [
    [-110.38, 14.5, -444.67, 1.65],
    [-107.7, 14.95, -443.16, 1.78],
    [-110.17, 15.24, -441.84, 1.78],
    [-111.68, 13.5, -442.23, 1.55],
  ])
  bough(eastStem, [-111.7, 9.57, -440.36], '#6e8849', [
    [-112.63, 13.17, -440.76, 1.9],
    [-111.83, 15.24, -439.18, 1.74],
    [-113.48, 13.27, -437.91, 1.78],
  ])
  bough([-107.86, 5.56, -435.28], [-109.56, 10.9, -435.64], '#7c994f', [
    [-111.57, 15.75, -435.93, 1.87],
    [-109.9, 14.83, -433.85, 1.83],
    [-107.04, 15.57, -433.5, 1.75],
  ])
}

export default {
  *paint(k) {
    absolute(k, () => gardenWall(k))
    yield
    approach(k)
    yield
    absolute(k, () => {
      vergePlanting(k)
      // Dark evergreen understorey visible over the low end of the sweep.
      for (const [x, z, w, h] of [
        [-115, -442, 3.5, 3.4],
        [-116.7, -438, 4.3, 4.8],
        [-116.5, -435.4, 4.4, 3.1],
      ])
        leafyShrub(k, [x, k.ground(x, z) - 0.13, z], w, h, foliage('#456338'), { seed: -x, cards: 125 })
    })
    yield
    absolute(k, () => bankCrowns(k))
  },
  ribbon(k, f, index) {
    const deck = regionalDeck(f, index)
    if (!deck) return
    const level = deckLevels(f, index)
    absolute(k, () => {
      // Rolled gravel runs from balustrade to balustrade.
      for (const { a, b, c, d } of deck) {
        const wide = ([x, y, z]: P3, [u, , w]: P3): P3 => {
          const t = 0.08 / Math.hypot(x - u, z - w)
          return [x + (x - u) * t, y, z + (z - w) * t]
        }
        quad(k, wide(a, b), wide(b, a), wide(c, d), wide(d, c), gravel)
      }
      k.at(bridgeEnd[0], 0, bridgeEnd[1], bridgeYaw, () => {
        const limits = [0.98, 5.12, 6.52, 11.88, 13.62, 18]
        arches.forEach((arch, i) => {
          vault(k, arch)
          voussoirs(k, arch, limits[i * 2], limits[i * 2 + 1], (s) => level(s) - 0.24)
        })
        for (const p of piers) pier(k, p, level((p[0] + p[1]) / 2) - 0.24)
        // Plain abutments stand on both banks.
        for (const [from, to, top] of [
          [-0.06, 0.98, level(0.4) - 0.24],
          [18, bridgeLength + 0.02, level(18) - 0.24],
        ]) {
          k.box((from + to) / 2, (top + low) / 2, 0, to - from, top - low, face * 2, worn)
          if (from < 1)
            for (const side of [-1, 1])
              for (let j = 0; j < 6; j++) {
                const h = (top - low) / 6
                k.box(
                  (from + to) / 2,
                  low + h * (j + 0.5),
                  side * (face + 0.06),
                  to - from,
                  h - 0.02,
                  0.16,
                  j % 2 ? stone : pale
                )
              }
        }
        for (const _ of balustrade(k, level));
      })
      const [x, z] = onBridge(gateway.s, 0)
      k.at(x, level(gateway.s), z, bridgeYaw, () => {
        for (const side of [-1, 1]) k.at(0, 0, side * parapetLine, 0, () => gatePier(k, side))
        k.at(0, 0, 0, -Math.PI / 2, () => gate(k))
        k.box(0, -0.015, 0, 0.4, 0.05, (parapetLine - gateway.half) * 2, worn)
      })
    })
  },
} satisfies Place
