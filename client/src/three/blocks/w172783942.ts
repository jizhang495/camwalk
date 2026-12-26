import type { Vec2 } from '../../geo'
import { foundationLevel, wallProfile } from '../foundations'
import { absolute, terrain, type Kit } from '../kit'
import { walkHeight } from '../walkHeight'
import { spread } from '../regional/estateFlats'
import { coat, face, flat, panel, shaded, sheet, type Coat, type Point } from '../regional/homeFinish'
import { casement, paintWall, type Hole } from '../regional/homeFronts'
import { clip, heightAt, toWorld, type HomePlan, type Plane } from '../regional/homePlan'
import { alongEdge, creases, tiles, wallTop, type Slope } from '../regional/homeRoof'
import { parkedCar } from '../regional/parking'
import { hedge } from '../regional/placeParts'
import {
  car,
  frame,
  front,
  gates,
  hall,
  hallPlanes,
  hallRing,
  hedges,
  middle,
  pier,
  porch,
  porchPlanes,
  porchRing,
  rearRing,
  yard,
} from '../regional/quranicCentrePlan'
import type { BuildingDetail } from './types'

// A meeting room with a room in its big roof, its gable to the road. The porch with the
// green bargeboards and red door was allowed on 16 February 2016 (15/1499/FUL).
// Officer report on 17/0798/S73, October 2017:
// https://democracy.cambridge.gov.uk/documents/s40001/170798S73%20-%20Report.pdf
// John Sutton, 27 January 2017, CC BY-SA 2.0, seen from the south-west:
// https://www.geograph.org.uk/photo/5264660
// The photograph has the hall roof with one roof light, both gables, the piers with
// their finials and red discs, the baskets, both windows of the porch, the right half
// of the door, the green boards beside the garage of 1a, the brown hedge, the blue car,
// and the red brick piers with their pale metal gates in front of the porch. Sight lines
// from the gables of 1 to 7 put these gates before the hall and not before No. 1. A dark
// hedge left of them is missing, because the mapped drive runs there.
// Heights come from the survey of 11 December 2019. A birch hides the middle of the
// porch, so the left half of the door mirrors the right one. The green board over the
// door and the yellow plate cannot be read and stay blank. Everything behind the front
// is an estimate: windows and doors of the long walls and of the low rear building.
const brick = coat('brick:#ab8863'),
  orange = coat('brick:#b4835a'),
  arch = coat('brick:#a26346'),
  redBrick = coat('brick:#a4553c')
const cover = 'plain:#5a4438',
  crest = '#54402f'
const green = '#2f7d57',
  red = '#a3262b',
  white = '#efeee8',
  dark = '#2b2927',
  steel = 'metal:#c3c7c9'

/** The shared tiler only needs the frame and the eaves of a home. */
const base = { frame, eaves: hall.eaves } as HomePlan
const between = ([a, b]: Vec2, [c, d]: Vec2, t: number): Vec2 => [a + t * (c - a), b + t * (d - b)]

/** Wall below the given slopes, with X from P to Q and +Z outdoors. */
function wall(
  k: Kit,
  level: number,
  p: Vec2,
  q: Vec2,
  top: Plane[],
  { holes = [], paint = brick }: { holes?: Hole[]; paint?: Coat } = {},
  finish?: (w: number, foot: number) => void
) {
  const w = Math.hypot(q[0] - p[0], q[1] - p[1])
  const foot =
    k.scope === 'district' ? wallProfile(toWorld(frame, p), toWorld(frame, q), level, -0.12).base : -0.12
  alongEdge(k, p, q, () => {
    paintWall(k, { w, base: foot, tops: wallTop(top, { p, q }), holes, paint: () => paint, phase: p[0] + p[1] })
    for (const [i, { kind, x, w: wide, low, top: high, deep, lights }] of holes.entries()) {
      if (kind !== 'window') continue
      casement(k, x, low, wide, high - low, -deep, lights, 'plain', white, i + 1)
      k.box(x, low - 0.03, 0.01, wide + 0.1, 0.06, deep + 0.1, white)
      panel(
        k,
        x - wide / 2 - 0.1,
        x + wide / 2 + 0.1,
        high,
        high + 0.215,
        0.008,
        { ...arch, turn: Math.PI / 2 },
        x
      )
    }
    finish?.(w, foot)
  })
}
/** Gutter and dark board along the eaves. */
function eaves(k: Kit, p: Vec2, q: Vec2, y: number, out: number) {
  alongEdge(k, p, q, (w) => {
    k.box(w / 2, y - 0.17, out - 0.05, w, 0.16, 0.03, dark)
    k.box(w / 2, y - 0.13, out + 0.03, w, 0.09, 0.11, dark)
    k.box(w / 2, y - 0.25, out / 2, w, 0.02, out, '#d6d4cb')
  })
}
/** Boards up both slopes of a gable: a green edge, then white or green below it, with a pale soffit behind. */
function verge(k: Kit, p: Vec2, q: Vec2, planes: Plane[], out: number, boards: [tint: string, high: number][]) {
  const tops = wallTop(planes, { p, q })
  alongEdge(k, p, q, () => {
    for (let i = 1; i < tops.length; i++) {
      const [[x, y], [X, Y]] = [tops[i - 1], tops[i]]
      const d = Math.hypot(X - x, Y - y),
        turn = Math.atan2(Y - y, X - x)
      // Boards reach a little past the apex, where both meet.
      const [mx, my] = [(x + X) / 2, (y + Y) / 2]
      const down = (by: number): Vec2 => [mx + by * Math.sin(turn), my - by * Math.cos(turn)]
      let from = 0.02
      for (const [tint, high] of boards) {
        const [u, v] = down(from + high / 2)
        k.box(u, v, 0, d + 0.05, high - 0.006, 0.045, tint, 0, 0, turn)
        from += high
      }
      const [u, v] = down(0.1)
      k.box(u, v, -out / 2, d, 0.03, out, '#e2e1da', 0, 0, turn)
    }
  })
}
function roof(k: Kit, ring: Vec2[], planes: Plane[]) {
  // Each slope covers the part of the outline where it is the lowest.
  const parts = planes.flatMap((plane): Slope[] => {
    let piece = ring
    for (const [a, b, c] of planes)
      if (piece.length) piece = clip(piece, [a - plane[0], b - plane[1], c - plane[2]])
    return piece.length > 2 ? [{ ring: piece, plane }] : []
  })
  for (const part of parts) tiles(k, base, part, cover)
  for (const { p, q } of creases(parts)) k.rod(p[0], p[1] + 0.01, p[2], q[0], q[1] + 0.01, q[2], 0.1, crest, 7)
}

function paintDoor(k: Kit, x: number, step: number) {
  const { wide, spring, rise, deep } = door
  const z = -deep
  // Fill the corners over the flat arch and lay a ring of bricks on it.
  const steps = 8
  const at = (i: number, out = 0): Vec2 => {
    const t = (2 * i) / steps - 1
    return [x + t * (wide / 2 + out * 0.6), spring + rise * (1 - t * t) + out]
  }
  for (let i = 0; i < steps; i++) {
    const [a, b] = [at(i), at(i + 1)]
    const top = spring + rise
    const ring: Vec2[] = [a, b, [b[0], top], [a[0], top]]
    const on = (p: Vec2, z: number): Point => [p[0], p[1], z]
    face(
      k,
      ring.map((p) => on(p, 0)),
      orange,
      ring
    )
    face(k, [on(b, 0.012), on(a, 0.012), on(a, z), on(b, z)], shaded(arch, 0.5), [
      [0, 0],
      [0, 0.2],
      [deep, 0.2],
      [deep, 0],
    ])
    const [c, d] = [at(i + 1, 0.22), at(i, 0.22)]
    face(k, [on(a, 0.012), on(b, 0.012), on(c, 0.012), on(d, 0.012)], shaded(arch, i % 2 ? 0.93 : 1.03), [
      [0, i * 0.17],
      [0, (i + 1) * 0.17],
      [0.22, (i + 1) * 0.17],
      [0.22, i * 0.17],
    ])
  }
  // Two leaves with a tall light each, below a dark fanlight.
  const head = 2.28
  const high = head - step
  sheet(k, x - wide / 2, x + wide / 2, head, spring + rise, z, 'glass:#2c3238')
  // Dark rebate behind the joint of the leaves.
  sheet(k, x - wide / 2, x + wide / 2, step - 0.05, head, z + 0.004, '#641418')
  k.box(x, head, z + 0.05, wide, 0.09, 0.1, red)
  k.box(x, step - 0.03, z + 0.12, wide, 0.06, 0.34, '#8f8b82')
  for (const s of [-1, 1]) {
    k.box(x + s * (wide / 2 - 0.035), step + high / 2, z + 0.05, 0.07, high, 0.1, red)
    const c = x + s * (wide / 4 - 0.02),
      w = wide / 2 - 0.05
    k.box(c, step + high / 2, z + 0.03, w - 0.03, high - 0.04, 0.045, red)
    // Raised rails round the two panels of each leaf.
    for (const [low, up] of [
      [step + 0.2, step + 0.82],
      [step + 1, head - 0.22],
    ])
      for (const y of [low, up]) k.box(c, y, z + 0.056, w - 0.16, 0.025, 0.012, '#8a1d22')
    k.box(x + s * 0.17, step + 1.4, z + 0.057, 0.16, 0.86, 0.014, white)
    sheet(k, x + s * 0.17 - 0.055, x + s * 0.17 + 0.055, step + 1, step + 1.8, z + 0.066, 'glass:#a9b8bd')
    k.box(x + s * 0.055, step + 1.02, z + 0.09, 0.03, 0.3, 0.05, steel)
  }
}
const door = { wide: 1.3, spring: 2.5, rise: 0.26, deep: 0.16 }

/** Slim brick pier with a stone cap and a turned finial, and a red disc on its right. */
function paintPier(k: Kit, u: number, foot: number) {
  const { wide, high } = pier
  k.at(u, 0, porch.out + 0.02, 0, () => {
    const h = high - foot
    for (let i = 0; i < 4; i++)
      k.at(0, 0, 0, (i * Math.PI) / 2, () =>
        panel(k, -wide / 2, wide / 2, foot, foot + h, wide / 2, orange, i * wide, 0.85, 1)
      )
    k.box(0, high + 0.04, 0, wide + 0.1, 0.08, wide + 0.1, '#b9a58b')
    k.box(0, high + 0.11, 0, wide - 0.06, 0.07, wide - 0.06, '#b9a58b')
    k.cyl(0, high + 0.19, 0, 0.07, 0.15, 0.1, steel, 10)
    k.cyl(0, high + 0.27, 0, 0.17, 0.09, 0.07, steel, 12)
    k.ball(0, high + 0.4, 0, 0.13, 0.12, 0.13, steel)
    k.cyl(0, high + 0.56, 0, 0.022, 0.06, 0.1, steel, 8)
    k.ball(0, high + 0.65, 0, 0.055, 0.055, 0.055, steel)
    k.cyl(0, high + 0.78, 0, 0.004, 0.02, 0.22, steel, 6)
    k.box(wide / 2 + 0.04, 2.7, 0.1, 0.1, 0.05, 0.05, dark)
    k.cyl(wide / 2 + 0.17, 2.7, 0.1, 0.15, 0.15, 0.07, '#b3201f', 16, Math.PI / 2)
    k.ball(wide / 2 + 0.17, 2.7, 0.14, 0.12, 0.12, 0.05, '#cf2b26')
  })
}
/** Hanging basket on a bracket, bare in January. */
function basket(k: Kit, x: number, z: number) {
  k.rod(x, 2.42, z - 0.3, x, 2.42, z + 0.02, 0.012, dark, 5)
  k.rod(x, 2.42, z, x, 2.12, z, 0.008, dark, 4)
  k.cyl(x, 2.02, z, 0.17, 0.08, 0.18, '#3b3024', 10)
  for (const [i, [u, y, w]] of [
    [-0.13, 2.08, 0.11],
    [0.14, 2.06, 0.12],
    [-0.05, 2.15, 0.12],
    [0.07, 2.17, 0.1],
    [0.02, 2.02, 0.17],
  ].entries())
    k.ball(x + u, y, z + (i % 2 ? 0.04 : -0.03), w, w * 0.8, w, 'foliage:' + (i % 2 ? '#4d5a35' : '#66673f'))
}

function paintHall(k: Kit, level: number) {
  const [a, b, c, d] = hallRing
  const high = (x: number, w = 1.4, lights = 2): Hole => ({
    kind: 'window',
    x,
    w,
    low: 1.28,
    top: 2.1,
    deep: 0.08,
    lights,
  })
  wall(k, level, a, b, hallPlanes.slice(0, 2))
  wall(k, level, b, c, hallPlanes, { holes: [5, 9.5, 14].map((x) => high(x)) })
  wall(k, level, d, a, hallPlanes, { holes: [3.2, 6.9, 10.6, 14.4].map((x) => high(x)) })
  const out = 0.32,
    front = 0.42
  const ring = spread(hallRing, [front, out, 0, out])
  roof(k, ring, hallPlanes)
  eaves(k, ring[1], ring[2], heightAt(hallPlanes[1], ring[1]) + 0.16, 0)
  eaves(k, ring[3], ring[0], heightAt(hallPlanes[0], ring[0]) + 0.16, 0)
  verge(k, ring[0], ring[1], hallPlanes.slice(0, 2), front, [
    [green, 0.09],
    [white, 0.2],
  ])
  // One roof light in the left slope.
  const [plane] = hallPlanes
  const v = 4.9,
    u = hall.left + 0.52 * (middle - hall.left),
    slope = Math.atan(plane[0])
  k.at(u, heightAt(plane, [u, v]), -v, 0, () => {
    const lift = (n: number): Vec2 => [-n * Math.sin(slope), n * Math.cos(slope)]
    const [x, y] = lift(0.05)
    k.box(x, y, 0, 1.18, 0.12, 0.98, '#4a4c4d', 0, 0, slope)
    const [X, Y] = lift(0.113)
    k.box(X, Y, 0, 1, 0.02, 0.8, 'plateGlass:#8fa9ba', 0, 0, slope)
    // Lead apron below it.
    const [s, t] = lift(0.012)
    const down = 0.72
    k.box(s - down * Math.cos(slope), t - down * Math.sin(slope), 0, 0.26, 0.025, 1.12, '#a6a7a4', 0, 0, slope)
  })
}

function paintPorch(k: Kit, level: number, ground: (p: Vec2) => number) {
  const [a, b, c, d] = porchRing
  const mid = porch.wide / 2
  const step = ground([middle, -porch.out - 0.3]) + 0.03
  const { spring, rise, wide, deep } = door
  const holes: Hole[] = [
    ...[-1.45, 1.45].map(
      (x): Hole => ({ kind: 'window', x: mid + x, w: 0.56, low: 1.5, top: 2.18, deep: 0.07, lights: 1 })
    ),
    { kind: 'window', x: mid, w: 0.42, low: 3.86, top: 4.46, deep: 0.06, lights: 1 },
    { kind: 'door', x: mid, w: wide, low: step, top: spring + rise, deep, lights: 0 },
  ]
  wall(k, level, a, b, porchPlanes, { holes, paint: orange }, () => {
    paintDoor(k, mid, step)
    // Green board over the door. No photograph shows what is on it.
    k.box(mid, 3.28, 0.03, 0.62, 0.62, 0.05, green)
    k.box(mid, 3.28, 0.058, 0.54, 0.54, 0.008, '#3b8c65')
    for (const s of [-1, 1]) {
      k.box(mid + s * 0.93, 2.12, 0.05, 0.07, 0.17, 0.1, dark)
      basket(k, mid + s * (s < 0 ? 1.83 : 2.12), 0.3)
    }
    k.box(mid + 1, 1.42, 0.008, 0.2, 0.26, 0.014, '#d8b23a')
    k.box(mid - 0.98, 1.5, 0.06, 0.3, 0.36, 0.12, dark)
  })
  const side = [porchPlanes[0], porchPlanes[1]]
  wall(k, level, b, c, side)
  wall(k, level, d, a, side)
  const front = 0.16,
    out = 0.26
  const ring = spread(porchRing, [front, out, 0, out])
  roof(k, ring, porchPlanes)
  eaves(k, ring[1], ring[2], heightAt(porchPlanes[1], ring[1]) + 0.16, 0)
  eaves(k, ring[3], ring[0], heightAt(porchPlanes[0], ring[0]) + 0.16, 0)
  // The boards end at the piers.
  const inner = pier.u - pier.wide / 2
  verge(k, [middle - inner, ring[0][1]], [middle + inner, ring[0][1]], porchPlanes, front, [[green, 0.18]])
  for (const s of [-1, 1]) {
    const u = middle + s * pier.u
    paintPier(k, u, Math.min(-0.1, ground([u, -porch.out]) - 0.15))
  }
}

/** Low building with a flat roof. The survey has it at 2.6 m. Its walls are estimates. */
function paintRear(k: Kit, level: number, ground: (p: Vec2) => number) {
  const top = 2.62
  const lid: Plane = [0, 0, top]
  rearRing.forEach((p, i) => {
    const q = rearRing[(i + 1) % rearRing.length]
    // The side against the hall is hidden.
    if (Math.max(p[1], q[1]) < hall.back + 0.1) return
    const w = Math.hypot(q[0] - p[0], q[1] - p[1])
    const west = p[0] < middle && q[0] < middle,
      back = Math.min(p[1], q[1]) > hall.back + 2
    const step = ground([p[0] - 0.4, p[1] - 3.6]) + 0.02
    const holes: Hole[] = west
      ? [
          { kind: 'window', x: 1.3, w: 1.2, low: 1.1, top: 2.1, deep: 0.08, lights: 2 },
          { kind: 'door', x: w - 1.5, w: 0.95, low: step, top: step + 2.05, deep: 0.08, lights: 0 },
        ]
      : back
        ? [2, w - 2].map(
            (x): Hole => ({ kind: 'window', x, w: 1.4, low: 1.1, top: 2.1, deep: 0.08, lights: 2 })
          )
        : []
    wall(k, level, p, q, [lid], { holes }, () => {
      const o = holes.find((h) => h.kind === 'door')
      if (!o) return
      const h = o.top - o.low
      k.box(o.x, o.low + h / 2, -0.06, o.w, h, 0.05, white)
      k.box(o.x, o.low + h / 2 - 0.02, -0.04, o.w - 0.12, h - 0.1, 0.05, green)
      k.box(o.x + 0.33, o.low + 1, -0.005, 0.03, 0.14, 0.04, steel)
    })
    alongEdge(k, p, q, () => k.box(w / 2, top - 0.05, 0.03, w + 0.12, 0.22, 0.07, '#3f3b37'))
  })
  tiles(k, base, { ring: rearRing, plane: [0, 0, top + 0.04] }, 'felt:#5a5a58')
}

/** Gates and piers along the pavement, on the ground. */
function paintGates(k: Kit) {
  const { v, piers, pier: w, high, gate, small, wall } = front
  const pale = 'metal:#b4baba',
    cap = '#a5573f'
  const post = redBrick.tint
  for (const u of piers) {
    k.box(u, high / 2 - 0.05, -v, w, high + 0.1, w, post)
    k.box(u, high + 0.035, -v, w + 0.07, 0.07, w + 0.07, cap)
  }
  const [a, b] = wall
  k.box((a + b) / 2, 0.42, -v, b - a, 1, 0.22, post)
  k.box((a + b) / 2, 0.95, -v, b - a, 0.07, 0.27, cap)
  // Each leaf rises in a curve to the middle of the pair.
  const middle = (gate[0] + gate[1]) / 2,
    half = (gate[1] - gate[0]) / 2 - 0.03
  const top = (t: number) => 1.12 + 0.42 * Math.sin((t * Math.PI) / 2) ** 1.5
  const n = 17
  for (const s of [-1, 1]) {
    const at = (t: number) => middle + s * (half * (1 - t) + 0.03)
    for (let i = 0; i <= n; i++) {
      const t = i / n,
        h = top(t),
        edge = i === 0 || i === n
      k.box(at(t), h / 2 + 0.05, -v, edge ? 0.05 : 0.022, h, edge ? 0.05 : 0.022, pale)
      // Closer bars below the middle rail.
      if (i < n) k.box(at(t + 0.5 / n), 0.33, -v, 0.022, 0.52, 0.022, pale)
      if (i) k.rod(at((i - 1) / n), top((i - 1) / n) + 0.05, -v, at(t), h + 0.05, -v, 0.021, pale, 5)
    }
    for (const y of [0.09, 0.6]) k.box((at(0) + at(1)) / 2, y, -v, half, 0.045, 0.035, pale)
  }
  // The small gate is swung in against the inner pier.
  k.at(small[0], 0, -v, Math.PI / 2, () => {
    for (let i = 0; i <= 9; i++) k.box(0.06 + i * 0.112, 0.68, 0, i % 9 ? 0.022 : 0.04, 1.26, 0.03, pale)
    for (const y of [0.1, 0.62, 1.3]) k.box(0.565, y, 0, 1.05, 0.045, 0.035, pale)
  })
}

function grounds(k: Kit) {
  terrain(k, () => k.at(frame.x, 0, frame.z, Math.atan2(-frame.dz, frame.dx), () => paintGates(k)))
  terrain(k, () => {
    k.at(frame.x, 0, frame.z, Math.atan2(-frame.dz, frame.dx), () => {
      for (const [i, ring] of yard.entries())
        k.convexGround(
          ring.map(([u, v]): [number, number] => [u, -v]),
          -0.014 - i * 0.004,
          'asphalt:#8f8b86'
        )
    })
  })
  for (const { from, to, high, deep, tint } of hedges)
    hedge(
      k,
      [from, to].map((p) => toWorld(frame, p)),
      high,
      deep,
      tint
    )
  // Upright green boards. The right leaf stands open against the hall.
  const leaf = (p: Vec2, q: Vec2) => {
    const [a, b] = [toWorld(frame, p), toWorld(frame, q)]
    const [x, z] = between(a, b, 0.5)
    const w = Math.hypot(b[0] - a[0], b[1] - a[1])
    absolute(k, () =>
      k.at(x, k.ground(x, z), z, Math.atan2(a[1] - b[1], b[0] - a[0]), () => {
        const n = Math.round(w / 0.14)
        for (let i = 0; i < n; i++) {
          const tint = [green, '#2b7350', '#33855e'][(i * 5) % 3]
          k.box(((i + 0.5) / n - 0.5) * w, gates.high / 2 + 0.04, 0, w / n - 0.008, gates.high, 0.022, tint)
        }
        for (const y of [0.35, gates.high - 0.25]) k.box(0, y, -0.03, w, 0.09, 0.035, '#2b7350')
      })
    )
  }
  leaf([gates.from, gates.v], [gates.to, gates.v])
  leaf([hall.left - 0.09, gates.open[1]], [hall.left - 0.09, gates.open[0]])
  for (const u of [gates.from, gates.to + 0.05]) {
    const [x, z] = toWorld(frame, [u, gates.v + 0.08])
    absolute(k, () => k.box(x, k.ground(x, z) + 0.95, z, 0.1, 1.95, 0.1, '#24573f'))
  }
  parkedCar(k, {
    centre: toWorld(frame, [car.u, car.v]),
    yaw: Math.atan2(-frame.dz, frame.dx) - car.yaw,
    scale: 0.98,
    height: 1.12,
    paint: 1,
  })
}

const model: BuildingDetail = {
  id: 'w172783942',
  name: 'Cambridge Quranic Centre',
  aliases: ['Brethren Meeting Room'],
  view: [2069.3, 1233.3, 2075.5, 1224.8, 2.7],
  eaves: hall.eaves,
  roofRise: hall.ridge - hall.eaves,
  mass(k, site) {
    const level = foundationLevel(site)
    const ground = (p: Vec2) => (k.scope === 'district' ? walkHeight(...toWorld(frame, p)) - level : 0)
    k.at(frame.x, 0, frame.z, Math.atan2(-frame.dz, frame.dx), () => {
      paintHall(k, level)
      paintPorch(k, level, ground)
      paintRear(k, level, ground)
    })
    if (k.scope === 'district') grounds(k)
    return true
  },
}
export default model
