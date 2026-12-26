import type { Vec2 } from '../../geo'
import { walkHeight } from '../walkHeight'
import { landingDeep } from './beaulandsPlan'
import { coat, flat, panel, shaded, sheet, type Coat } from './homeFinish'
import { casement } from './homeFronts'
import { heightAt, toWorld, type Plane } from './homePlan'
import { barge, crest, roof } from './perneHouses'
import { facing, soffit, wall, type Bed } from './planBlocks'

// The six blocks of flats in Beaulands Close, at the south end of De Freville
// Avenue. Every arm of a block has a roof of its own in one shallow slope, so
// the brick ends in a rake and one roof stands a step above the next. Yellow
// brick, a course of red bricks on end over the windows of each floor, dark
// brown joinery, and open timber stairs between two arms.
// Walls and roofs of a block are data in its own file. Planes, plans and the
// winding of the walls follow planBlocks.ts.
//
// Seen on the pictures of three letting particulars, which are for looking only:
// https://www.rightmove.co.uk/properties/170761790 (summer, listed 2 January 2026)
// https://www.rightmove.co.uk/properties/149047016 (listed June 2025)
// https://www.rightmove.co.uk/properties/159139523 (listed April 2025)
// and behind the boathouses on https://www.geograph.org.uk/photo/5999889
// (N Chadwick, 28 August 2018).
export const flats = {
  brick: coat('gault:#bea06f'),
  red: { ...coat('brick:#ad6246'), turn: Math.PI / 2 },
  tiles: 'concrete:#6a574c',
  frame: '#43241c',
  boards: '#e9e8e2',
  gutter: '#262523',
  concrete: '#cfccc3',
  timber: '#7c3e2e',
  door: '#1f5a3f',
  lead: '#53585f',
}
/** Height of a storey, and of a window head above its floor. */
export const storey = 2.65
export const headOf = (floor: number) => 2.32 + storey * floor
const course = 0.225

/** Sizes of the windows. The last two stand high under the head. */
const sizes = {
  wide: { w: 1.75, h: 1.2, lights: 2 },
  pane: { w: 1.2, h: 1.2, lights: 1 },
  slot: { w: 0.46, h: 1.2, lights: 1 },
  high: { w: 1.15, h: 0.36, lights: 1 },
}
/** Windows which turn a corner: the longer part on one wall, the shorter on the next. */
const turns = { corner: 1.6, return: 0.62 }
/** Centre from the left, then the kind, then the floors that have it. */
export type Light =
  | [x: number, kind: keyof typeof sizes, floors?: string]
  | [end: 'left' | 'right', kind: keyof typeof turns, floors?: string]
export type Side = {
  from: Vec2
  to: Vec2
  /** Roof over the wall, or its height. */
  under: Plane[] | number
  floors: number
  /** Foot of a wall which stands on a lower roof. */
  foot?: number
  lights?: Light[]
  /** Gutter on a white board along a level top. */
  gutter?: boolean
  /** White boarding from this height up. */
  boarded?: number
}

type Placed = { x: number; w: number; low: number; top: number; lights: number; end?: 'left' | 'right' }
export function windowsOn({ from, to, floors, lights = [] }: Side): Placed[] {
  const long = Math.hypot(to[0] - from[0], to[1] - from[1])
  return lights.flatMap(([at, kind, only = '012']) =>
    [...only]
      .map(Number)
      .filter((n) => n < floors)
      .map((n) => {
        const top = headOf(n)
        if (typeof at === 'string') {
          const w = turns[kind as keyof typeof turns]
          return {
            x: at === 'left' ? w / 2 : long - w / 2,
            w,
            low: top - 1.2,
            top,
            lights: w > 1 ? 2 : 1,
            end: at,
          }
        }
        const { w, h, lights } = sizes[kind as keyof typeof sizes]
        return { x: at, w, low: top - h, top, lights }
      })
  )
}

export function side(bed: Bed, s: Side) {
  const { k } = bed
  const { from, to, under, floors, foot, gutter, boarded } = s
  const windows = windowsOn(s)
  const lowest = (w: number) =>
    typeof under === 'number'
      ? under
      : Math.min(
          ...[0, w].map((x) => {
            const t = x / w
            const p: Vec2 = [from[0] + (to[0] - from[0]) * t, from[1] + (to[1] - from[1]) * t]
            return Math.min(...under.map((plane) => heightAt(plane, p)))
          })
        )
  wall(bed, from, to, {
    brick: flats.brick,
    under,
    foot,
    openings: windows.map((o) => ({ ...o, deep: 0.06 })),
    phase: from[0] * 0.73 + from[1] * 0.41,
    detail: (w) => {
      for (let n = 0; n < floors; n++) {
        const y = headOf(n)
        if (y + course < lowest(w) + 1e-6 && y > (foot ?? -1)) panel(k, 0, w, y, y + course, 0.012, flats.red)
      }
      for (const o of windows) {
        casement(
          k,
          o.x,
          o.low,
          o.w,
          o.top - o.low,
          -0.06,
          o.lights,
          'plain',
          flats.frame,
          Math.round(o.x * 5 + o.top)
        )
        k.box(o.x, o.low - 0.025, 0.012, o.w + 0.05, 0.05, 0.1, flats.frame)
        // The post at the corner closes both halves.
        if (o.end)
          k.box(
            o.end === 'left' ? 0.035 : w - 0.035,
            (o.low + o.top) / 2,
            -0.03,
            0.1,
            o.top - o.low,
            0.1,
            flats.frame
          )
      }
      if (boarded !== undefined && typeof under === 'number') {
        panel(k, 0, w, boarded, under, 0.02, flat(flats.boards))
        k.box(w / 2, boarded - 0.02, 0.03, w, 0.05, 0.06, flats.gutter)
        k.box(w / 2, under + 0.02, 0.04, w, 0.09, 0.12, '#4d4039')
      }
      if (gutter && typeof under === 'number') {
        k.box(w / 2, under - 0.1, 0.035, w, 0.2, 0.07, flats.boards)
        k.box(w / 2, under - 0.02, 0.12, w + 0.1, 0.1, 0.11, flats.gutter)
      }
    },
  })
}

/** One tiled roof over a convex ring. The outer edges run a little beyond the brick. */
export function cover(
  { k }: Bed,
  ring: Vec2[],
  planes: Plane[],
  verges: [Vec2, Vec2][] = [],
  ridge?: [Vec2, Vec2]
) {
  roof(k, planes, ring, flats.tiles, 5)
  for (const [p, q] of verges) {
    const n = Math.hypot(q[0] - p[0], q[1] - p[1])
    const out: Vec2 = [((q[1] - p[1]) / n) * 0.03, ((p[0] - q[0]) / n) * 0.03]
    barge(k, [p[0] + out[0], p[1] + out[1]], [q[0] + out[0], q[1] + out[1]], planes, 0.1, '#5a4a41')
  }
  if (ridge) {
    const y = (p: Vec2) => Math.min(...planes.map((plane) => heightAt(plane, p)))
    const [p, q] = ridge
    crest(k, [p[0], y(p), p[1]], [q[0], y(q), q[1]], '#584840', 0.09)
  }
}
/** Height of a roof over a place. */
export const at = (plane: Plane, u: number, v: number) => heightAt(plane, [u, v])
export const rect = (u0: number, u1: number, v0: number, v1: number): Vec2[] => [
  [u0, v0],
  [u1, v0],
  [u1, v1],
  [u0, v1],
]

/** Rainwater pipe down a wall. */
export function pipe(bed: Bed, p: Vec2, q: Vec2, x: number, top: number) {
  facing(bed, p, q, () => bed.k.cyl(x, top / 2, 0.06, 0.04, 0.04, top, flats.gutter, 8))
}

/** Box window in grey lead, which breaks through the eaves. */
export function oriel(bed: Bed, p: Vec2, q: Vec2, x: number, floor: number, eaves: number) {
  const { k } = bed
  const wide = 1.9,
    out = 0.42,
    top = Math.max(headOf(floor) + 0.32, eaves + 0.12),
    low = headOf(floor) - 1.45
  facing(bed, p, q, () => {
    k.box(x, (low + top) / 2, out / 2 - 0.2, wide, top - low, out + 0.4, flats.lead)
    k.box(x, top + 0.03, out / 2 - 0.6, wide + 0.14, 0.07, out + 1.3, '#474c52')
    casement(k, x, headOf(floor) - 1.2, 1.5, 1.2, out + 0.006, 2, 'plain', flats.frame, 3)
    for (const s of [-1, 1])
      k.box(x + s * (wide / 2 - 0.02), (low + top) / 2, out, 0.05, top - low, 0.05, '#5e646b')
  })
}

export type Stair = {
  /** Mouth of the recess, from left to right as seen from outside. */
  from: Vec2
  to: Vec2
  depth: number
  /** Width of the flights, and the side on which they stand. */
  flight: number
  /** Width of the brick store under them. Mapped paths run to the doors beside it. */
  store: number
  hand: 'left' | 'right'
  floors: number
  /** Roof over the top landing: its height at the back and the front. */
  hood: Vec2
}
const slab = 0.17
/** Five boards between two points, on posts at both ends. */
function rails({ k }: Bed, a: [number, number, number], b: [number, number, number], posts = true) {
  const flatRun = Math.hypot(b[0] - a[0], b[2] - a[2]),
    run = Math.hypot(flatRun, b[1] - a[1])
  k.at((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2, Math.atan2(a[2] - b[2], b[0] - a[0]), () => {
    const tilt = Math.atan2(b[1] - a[1], flatRun)
    for (let i = 0; i < 4; i++)
      k.box(0, 0.2 + i * 0.26, 0, run, 0.15 * Math.cos(tilt), 0.035, flats.timber, 0, 0, tilt)
  })
  if (posts) for (const [x, y, z] of [a, b]) k.box(x, y + 0.56, z, 0.1, 1.12, 0.1, flats.timber)
}
/** Green front door with two slots of glass, in the space of its wall. */
function door({ k }: Bed, x: number, floor: number) {
  k.box(x, floor + 1.04, 0.01, 1, 2.12, 0.07, flats.frame)
  k.box(x, floor + 1.03, 0.035, 0.84, 2, 0.05, flats.door)
  for (const y of [0.58, 1.48])
    sheet(k, x - 0.05, x + 0.1, floor + y - 0.3, floor + y + 0.3, 0.064, 'glass:#8d9a9c')
  k.box(x + 0.02, floor + 1.04, 0.064, 0.25, 0.05, 0.012, 'metal:#cfd0cc')
}
/** Open stairs with concrete landings between two arms. */
export function stairs(bed: Bed, s: Stair) {
  const { k, frame, level } = bed
  const { from, to, depth, flight, store, hand, floors, hood } = s
  const wide = Math.hypot(to[0] - from[0], to[1] - from[1])
  const back = landingDeep,
    half = 1.1,
    run = depth - back - half
  const inner = hand === 'left' ? flight : wide - flight,
    outer = hand === 'left' ? 0 : wide,
    dir = hand === 'left' ? -1 : 1
  const middle = (inner + outer) / 2,
    landing = hand === 'left' ? [flight, wide] : [0, wide - flight]
  const at = toWorld(frame, [(from[0] + to[0]) / 2, (from[1] + to[1]) / 2])
  const ground = k.scope === 'building' ? 0 : Math.max(-0.4, Math.min(0.4, walkHeight(...at) - level))
  const plate = (x0: number, x1: number, z0: number, z1: number, y: number) =>
    k.box((x0 + x1) / 2, y - slab / 2, (z0 + z1) / 2, x1 - x0 - 0.02, slab, z1 - z0, flats.concrete)
  const front = -0.85
  facing(bed, from, to, () => {
    // The floor ends behind the brick of the store.
    k.box(wide / 2, ground - 0.1, -depth / 2 - 0.01, wide - 0.02, 0.22, depth - 0.02, '#b9b6ac')
    for (let n = 0; n < floors - 1; n++) {
      const low = n ? storey * n : ground + 0.01,
        mid = storey * n + storey / 2,
        high = storey * (n + 1)
      const near = -half,
        far = -half - run
      // Out along the wall to the half landing, and back beside the first flight.
      const lanes = [
        { x: (outer + middle) / 2, y0: low, y1: mid, z0: far, z1: near },
        { x: (inner + middle) / 2, y0: mid, y1: high, z0: near, z1: far },
      ]
      for (const { x, y0, y1, z0, z1 } of lanes) {
        const steps = 7,
          w = flight / 2 - 0.04
        for (let i = 1; i < steps; i++) {
          const y = y0 + ((y1 - y0) * i) / steps,
            z = z0 + ((z1 - z0) * (i - 0.5)) / (steps - 1)
          k.box(x, y - 0.03, z, w, 0.06, Math.abs(run) / (steps - 1) + 0.03, flats.concrete)
        }
        for (const e of [-1, 1])
          k.box(
            x + e * (w / 2),
            (y0 + y1) / 2 - 0.12,
            (z0 + z1) / 2,
            0.05,
            0.26,
            Math.hypot(run, y1 - y0),
            flats.timber,
            Math.atan2(y1 - y0, Math.abs(run)) * (z1 > z0 ? -1 : 1)
          )
      }
      const [x0, x1] = [Math.min(inner, outer), Math.max(inner, outer)]
      plate(x0, x1, near, 0.02, mid)
      plate(x0, x1, -depth, far, high)
      plate(landing[0], landing[1], -depth, front, high)
      rails(bed, [x0 + 0.06, mid, -0.05], [x1 - 0.06, mid, -0.05])
      rails(bed, [landing[0] + 0.06, high, front - 0.05], [landing[1] - 0.06, high, front - 0.05])
      // The boards slope beside the flight that is seen from the front.
      rails(bed, [inner - dir * 0.03, mid, near], [inner - dir * 0.03, high, far], false)
      rails(bed, [middle, low, far], [middle, mid, near], false)
      if (n + 2 < floors) continue
      // The well of the top floor has its own guard.
      rails(bed, [inner - dir * 0.03, high, far], [inner - dir * 0.03, high, front - 0.05])
      rails(bed, [inner, high, far + 0.03], [outer - dir * 0.05, high, far + 0.03])
    }
    // Brick store under the first half landing.
    const top = storey / 2 - slab
    k.at(outer - (dir * store) / 2, 0, 0, 0, () => {
      const w = store
      panel(k, -w / 2, w / 2, ground - 0.2, top, 0, flats.brick)
      k.at((-dir * w) / 2, 0, -half / 2, (-dir * Math.PI) / 2, () =>
        panel(k, -half / 2, half / 2, ground - 0.2, top, 0, shaded(flats.brick, 0.85))
      )
      k.box(
        dir * Math.min(0.2 * w, w / 2 - 0.36),
        (ground + top) / 2,
        0.01,
        0.62,
        top - ground - 0.06,
        0.05,
        '#2a2a2b'
      )
    })
    for (let n = 0; n < floors; n++)
      k.at(0, 0, -depth, 0, () => {
        const y = n ? storey * n : ground + 0.01
        const x = (landing[0] + landing[1]) / 2
        door(bed, x - dir * 0.08, y)
        k.box(x + dir * 0.72, y + 1.35, 0.05, 0.4, 1.1, 0.09, '#23695b')
      })
    // The second door of every landing is in the side wall.
    const wallAt = hand === 'left' ? wide : 0
    k.at(wallAt, 0, -depth, (dir * Math.PI) / 2, () => {
      for (let n = 0; n < floors; n++) door(bed, -dir * 0.72, n ? storey * n : ground + 0.01)
    })
  })
  // Lean-to roof over the top landing, with a white ceiling between dark beams.
  const u: Vec2 = [(to[0] - from[0]) / wide, (to[1] - from[1]) / wide],
    n: Vec2 = [-u[1], u[0]]
  const place = (x: number, d: number): Vec2 => [from[0] + u[0] * x + n[0] * d, from[1] + u[1] * x + n[1] * d]
  const lip = 0.35
  const rise = (hood[0] - hood[1]) / (depth - lip)
  const start = from[0] * n[0] + from[1] * n[1]
  const plane: Plane = [rise * n[0], rise * n[1], hood[1] - rise * (start + lip)]
  const ring = [place(0.01, lip), place(wide - 0.01, lip), place(wide - 0.01, depth), place(0.01, depth)]
  roof(k, [plane], ring, flats.tiles, 5)
  soffit(bed, ring, plane, 0.13, '#d9d8d2')
  facing(bed, place(0, lip), place(wide, lip), () => {
    k.box(wide / 2, hood[1] - 0.09, 0.02, wide - 0.02, 0.18, 0.05, flats.frame)
    k.box(wide / 2, hood[1] - 0.01, 0.09, wide - 0.02, 0.09, 0.1, flats.gutter)
  })
}

export type Flight = {
  foot: Vec2
  head: Vec2
  wide: number
  /** Landing at the first floor: left, right, front and back, then the lines of its open sides. */
  landing: [u0: number, u1: number, v0: number, v1: number]
  guards: [Vec2, Vec2][]
  /** Posts below the free corners. */
  posts: Vec2[]
}
/** One flight in the open to a landing before the doors of the first floor. */
export function flight(bed: Bed, { foot, head, wide, landing, guards, posts }: Flight) {
  const { k, frame, level } = bed
  const ground =
    k.scope === 'building' ? 0 : Math.max(-0.4, Math.min(0.4, walkHeight(...toWorld(frame, foot)) - level))
  const run = Math.hypot(head[0] - foot[0], head[1] - foot[1]),
    rise = storey - ground,
    steps = 13
  facing(bed, foot, head, () => {
    for (let i = 1; i < steps; i++)
      k.box(
        ((i - 0.5) * run) / (steps - 1),
        ground + (rise * i) / steps - 0.03,
        0,
        run / (steps - 1) + 0.03,
        0.06,
        wide - 0.04,
        flats.concrete
      )
    for (const e of [-1, 1]) {
      const z = (e * wide) / 2
      k.box(
        run / 2,
        ground + rise / 2 - 0.1,
        z,
        Math.hypot(run, rise),
        0.26,
        0.05,
        flats.timber,
        0,
        0,
        Math.atan2(rise, run)
      )
      rails(bed, [0.05, ground, z], [run, storey, z])
    }
  })
  const [u0, u1, v0, v1] = landing
  k.box((u0 + u1) / 2, storey - slab / 2, -(v0 + v1) / 2, u1 - u0, slab, v1 - v0, flats.concrete)
  for (const [p, q] of guards) rails(bed, [p[0], storey, -p[1]], [q[0], storey, -q[1]])
  for (const [u, v] of posts)
    k.box(u, (ground + storey - slab) / 2 - 0.05, -v, 0.12, storey - slab - ground + 0.1, 0.12, flats.timber)
}
/** Front door in a wall from P to Q. */
export const doorOn = (bed: Bed, p: Vec2, q: Vec2, x: number, floor: number) =>
  facing(bed, p, q, () => door(bed, x, floor ? storey * floor : 0.05))
export type { Bed, Coat }
