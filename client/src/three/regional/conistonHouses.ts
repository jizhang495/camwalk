import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { dim, face, type Coat, type Point } from './homeFinish'
import { casement } from './homeFronts'
import { heightAt, type HomePlan, type Plane } from './homePlan'
import { tiles } from './homeRoof'
import { door } from './perneHouses'
import { rake, soldiers } from './planBlocks'
import { alongEdge, eavesBoard, groundAt, hole, profile, wall, type Place } from './vineryWork'

// Walls, dormers and eaves of the newer brick houses at the end of Coniston Road and
// of the house in the yard behind Cherry Hinton Road. Each building has its own plan
// with U along its front and V to the back, as in vineryWork.ts. All of them have plain
// brick walls, tiled roofs and white windows, so a wall takes a short list of openings.

export type Look = {
  brick: Coat
  frame: string
  /** Boards along the eaves and up the gables. As the windows without. */
  board?: string
  gutter: string
  cover: string
  crest: string
}
export type Gap =
  /** Window: middle, width, sill, head and number of lights. */
  | ['window', x: number, w: number, low: number, top: number, lights: number]
  | ['door', x: number, w: number, paint: string]
  /** Glazed doors down to the ground. */
  | ['glazed', x: number, w: number, lights: number]
  | ['garage', x: number, w: number, paint: string]

const deep = 0.09,
  set = 0.2
type Over = { top?: number; under?: Plane[]; base?: number }

/** Up-and-over door of ribbed steel in a frame. */
export function garageLeaf(
  k: Kit,
  x: number,
  low: number,
  w: number,
  h: number,
  z: number,
  paint: string,
  frame: string
) {
  const f = 0.07
  for (const s of [-1, 1]) k.box(x + s * (w / 2 - f / 2), low + h / 2, z + 0.05, f, h, 0.1, frame)
  k.box(x, low + h - f / 2, z + 0.05, w - 2 * f, f, 0.1, frame)
  const [wide, high] = [w - 2 * f - 0.02, h - f - 0.03]
  k.box(x, low + 0.02 + high / 2, z + 0.015, wide, high, 0.03, dim(paint, 0.62))
  const n = Math.round(high / 0.14)
  for (let i = 0; i < n; i++)
    k.box(x, low + 0.02 + ((i + 0.5) * high) / n, z + 0.036, wide - 0.05, high / n - 0.022, 0.014, paint)
  k.box(x, low + 0.95, z + 0.055, 0.12, 0.05, 0.03, 'metal:#b9b7ae')
}

/** Brick wall from P to Q with its openings, a soldier course over each and a sill below. */
export function side(k: Kit, place: Place, p: Vec2, q: Vec2, look: Look, gaps: Gap[] = [], over: Over = {}) {
  const { brick, frame } = look
  const w = Math.hypot(q[0] - p[0], q[1] - p[1])
  const [a, b] = [(q[0] - p[0]) / w, (q[1] - p[1]) / w]
  const parts = gaps.map((gap) => {
    const [kind, x, wide] = gap
    if (kind === 'window') return { gap, low: gap[3], top: gap[4], deep }
    // Doors open at the height of the ground before them.
    const ground = groundAt(place, p[0] + a * x + b * 0.45, p[1] + b * x - a * 0.45)
    const low = ground + (kind === 'garage' ? 0.03 : 0.12)
    return {
      gap,
      low,
      top: low + (kind === 'garage' ? 2.12 : 2.08),
      deep: kind === 'garage' ? set : deep,
      wide,
    }
  })
  const line: Vec2[] = over.under
    ? profile(over.under, p, q)
    : [
        [0, over.top ?? 0],
        [w, over.top ?? 0],
      ]
  const roofAt = (x: number) => {
    const i = Math.max(
      1,
      line.findIndex(([u]) => u >= x - 1e-6)
    )
    const [[l, m], [r, n]] = [line[i - 1], line[i]]
    return m + ((n - m) * (x - l)) / (r - l || 1)
  }
  wall(
    k,
    place,
    p,
    q,
    {
      paint: () => brick,
      holes: parts.map(({ gap, low, top, deep }) => hole(gap[1], gap[2], low, top, deep)),
      ...over,
    },
    () => {
      for (const [i, { gap, low, top }] of parts.entries()) {
        const [kind, x, wide] = gap
        const [l, r] = [x - wide / 2 - 0.06, x + wide / 2 + 0.06]
        const room = Math.min(roofAt(l), roofAt(r)) - top - 0.02
        if (room > 0.1) soldiers(k, l, r, top, top + Math.min(room, 0.215), brick, 0.005)
        if (kind === 'window') {
          casement(k, x, low, wide, top - low, -deep, gap[5], 'mixed', frame, i + Math.round(p[0] * 3))
          k.box(x, low - 0.03, 0.005, wide + 0.1, 0.06, 0.17, frame)
        } else if (kind === 'garage') garageLeaf(k, x, low, wide, top - low, -set, gap[3], frame)
        else {
          k.box(x, low - 0.075, 0.13, wide + 0.3, 0.15, 0.44, 'stone:#d3cec3')
          if (kind === 'door')
            door(k, x, low, wide, top - low, -deep, { paint: gap[3], frame, glass: [1.15, 1.8] })
          else {
            casement(k, x, low, wide, top - low, -deep, gap[3], 'plain', frame, i + Math.round(p[1] * 5))
            for (let n = 1; n < gap[3]; n++)
              k.box(x - wide / 2 + (n * wide) / gap[3] + 0.05, low + 1, 0.0, 0.025, 0.2, 0.035, 'metal:#b9b7ae')
          }
        }
      }
    }
  )
}

/** Boards up a gable, `out` metres past both corners. */
export function boards(k: Kit, p: Vec2, q: Vec2, under: Plane[], tint: string, out = 0.22, high = 0.18) {
  const w = Math.hypot(q[0] - p[0], q[1] - p[1])
  const [a, b] = [((q[0] - p[0]) / w) * out, ((q[1] - p[1]) / w) * out]
  const [from, to]: Vec2[] = [
    [p[0] - a, p[1] - b],
    [q[0] + a, q[1] + b],
  ]
  alongEdge(k, from, to, () => {
    const line = profile(under, from, to).map(([x, y]): Vec2 => [x, y + 0.015])
    for (let i = 1; i < line.length; i++) rake(k, line[i - 1], line[i], high, 0.004, 0.1, tint)
  })
}

/** Board and gutter along the eaves on the wall from P to Q, `out` metres in front of it. */
export function gutter(k: Kit, p: Vec2, q: Vec2, plane: Plane, look: Look, out = 0.25, ends: Vec2 = [0, 0]) {
  const w = Math.hypot(q[0] - p[0], q[1] - p[1])
  const [a, b] = [(q[0] - p[0]) / w, (q[1] - p[1]) / w]
  const at = (t: number, s: number): Vec2 => [p[0] + a * t + b * s, p[1] + b * t - a * s]
  const [from, to] = [at(-ends[0], out), at(w + ends[1], out)]
  eavesBoard(k, from, to, heightAt(plane, from), {
    board: look.board ?? look.frame,
    gutter: look.gutter,
    high: 0.15,
    soffit: out,
  })
}
/** Round pipe on a wall from P to Q, `x` metres along it. */
export function pipe(k: Kit, place: Place, p: Vec2, q: Vec2, x: number, top: number, tint: string) {
  const w = Math.hypot(q[0] - p[0], q[1] - p[1])
  const [a, b] = [(q[0] - p[0]) / w, (q[1] - p[1]) / w]
  const low = groundAt(place, p[0] + a * x + b * 0.1, p[1] + b * x - a * 0.1)
  alongEdge(k, p, q, () => {
    k.cyl(x, (low + top) / 2, 0.06, 0.036, 0.036, top - low, tint, 7)
    k.rod(x, top - 0.02, 0.06, x, top + 0.13, 0.24, 0.036, tint, 6)
  })
}

export type Dormer = {
  u: number
  /** Place of its front on the slope. */
  v: number
  w: number
  /** Head of its walls, and the rise of its little gable. */
  plate: number
  rise: number
  hang: Coat
  lights?: number
  /** Width of the window. The hung front shows on both sides of it. */
  glazed?: number
}
/** Small gabled dormer in a slope which rises away from the front. */
export function dormer(
  k: Kit,
  { frame }: Place,
  main: Plane,
  look: Look,
  { u, v, w, plate, rise, hang, lights = 2, glazed = w - 0.24 }: Dormer
) {
  const [l, r] = [u - w / 2, u + w / 2]
  const meets = (y: number) => (y - main[2]) / main[1]
  const foot = heightAt(main, [0, v]) - 0.06
  const out = 0.12,
    lap = 0.14
  alongEdge(k, [l, v], [r, v], () => {
    const wide = glazed,
      edge = (w - glazed) / 2,
      low = foot + 0.2,
      top = plate - 0.03
    const front = (ring: Vec2[]) =>
      face(
        k,
        ring.map(([x, y]): Point => [x, y, 0]),
        hang,
        ring
      )
    const rect = (x0: number, x1: number, y0: number, y1: number) =>
      front([
        [x0, y0],
        [x1, y0],
        [x1, y1],
        [x0, y1],
      ])
    rect(0, edge, foot, plate)
    rect(w - edge, w, foot, plate)
    rect(edge, w - edge, foot, low)
    front([
      [0, top],
      [w, top],
      [w, plate],
      [w / 2, plate + rise],
      [0, plate],
    ])
    casement(k, w / 2, low, wide, top - low, -0.05, lights, 'plain', look.frame, Math.round(u))
    k.box(w / 2, low - 0.02, 0.02, wide + 0.08, 0.05, 0.12, look.frame)
    const drop = (lap * rise) / (w / 2)
    rake(
      k,
      [-lap, plate - drop + 0.02],
      [w / 2, plate + rise + 0.02],
      0.13,
      0.01,
      out + 0.02,
      look.board ?? look.frame
    )
    rake(
      k,
      [w / 2, plate + rise + 0.02],
      [w + lap, plate - drop + 0.02],
      0.13,
      0.01,
      out + 0.02,
      look.board ?? look.frame
    )
  })
  // Hung sides back to the roof.
  const far = meets(plate)
  for (const [x, s] of [
    [l, -1],
    [r, 1],
  ]) {
    const ring: Vec2[] = [
      [v, foot],
      [far, plate],
      [v, plate],
    ]
    face(
      k,
      (s > 0 ? ring : ring.slice().reverse()).map(([b, y]): Point => [x, y, -b]),
      hang,
      s > 0 ? ring : ring.slice().reverse()
    )
  }
  const slope = rise / (w / 2),
    low = plate - lap * slope
  const ridge = meets(plate + rise)
  const plan = { frame, eaves: low } as HomePlan
  tiles(
    k,
    plan,
    {
      ring: [
        [l - lap, v - out],
        [u, v - out],
        [u, ridge],
        [l - lap, meets(low)],
      ],
      plane: [slope, 0, plate - slope * l],
    },
    look.cover
  )
  tiles(
    k,
    plan,
    {
      ring: [
        [u, v - out],
        [r + lap, v - out],
        [r + lap, meets(low)],
        [u, ridge],
      ],
      plane: [-slope, 0, plate + slope * r],
    },
    look.cover
  )
  k.rod(u, plate + rise + 0.02, out - v, u, plate + rise + 0.02, -ridge, 0.07, look.crest, 6)
}

/** Small tiled roof on brackets over a door, in the space of its wall. */
export function hood(k: Kit, x: number, y: number, w: number, look: Look, out = 0.75) {
  const drop = 0.3,
    turn = Math.atan2(drop, out),
    long = Math.hypot(drop, out)
  k.box(x, y + 0.02, out / 2, w, 0.06, long, 'slate:' + look.crest, turn)
  k.box(x, y - drop / 2 - 0.03, out - 0.01, w, 0.12, 0.035, look.frame)
  for (const s of [-1, 1]) {
    const u = x + s * (w / 2 - 0.09)
    k.box(u, y - drop / 2 - 0.09, out / 2 - 0.02, 0.06, 0.07, out - 0.06, look.frame)
    k.rod(u, y - 0.75, 0.03, u, y - drop / 2 - 0.12, out - 0.2, 0.03, look.frame, 4)
  }
}
/** Window in a slope. Its long side runs uphill. */
export function rooflight(k: Kit, plane: Plane, u: number, v: number, w = 0.7, h = 1) {
  const [a, b] = plane
  k.at(u, heightAt(plane, [u, v]) + 0.03, -v, Math.atan2(-a, b), () => {
    const turn = Math.atan(Math.hypot(a, b))
    k.box(0, 0.02, 0, w, 0.08, h, '#4c4a48', turn)
    k.box(0, 0.055, 0.02, w - 0.13, 0.03, h - 0.17, 'glass:#8c9ca6', turn)
  })
}
