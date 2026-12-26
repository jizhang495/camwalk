import type { Feature, Vec2 } from '../../geo'
import { region } from '../../geo/region'
import { foundationLevel } from '../foundations'
import type { Kit } from '../kit'
import { panel, sheet } from './homeFinish'
import { wallTop } from './homeRoof'
import { coat, facing, heightAt, onPlan, piece, rake, slope as tiled, soffit, soldiers, wall } from './planBlocks'
import type { Bed, Plane } from './planBlocks'
import { courtFrame, porchHalf, type Bay } from './winstanleyPlan'

// Shared parts of Winstanley Court, flats of about 2000 round two lawns off Cromwell Road.
// Yellow brick with red bands, red flat arches and a dark red foot, white casements, grey slate-like
// tiles and white boards with a post and a tie in every gable. Seen in estate agents' photographs,
// which were only looked at:
// https://www.rightmove.co.uk/properties/160221818 (October 2026: the four-storey range from the car
//   park, and the corner of the south lawn)
// https://www.rightmove.co.uk/properties/164542589 (listed 15 July 2025: tower, porch, brick diamond)
// https://www.rightmove.co.uk/properties/88292148 (September 2026: gables, path and railing)
// No photograph was found of the faces towards Cromwell Road and of the low south-east end.
// They repeat the west face and are an estimate.
// The scans have old, uneven bricks. A finer size and paler tints bring them near the even ones of the court.
const fine = (finish: string) => ({ ...coat(finish), scale: coat(finish).scale * 1.45 })
export const brick = fine('gault:#d8bc88'),
  red = fine('brick:#935f4b')
export const slates = 'slate:#6f7276',
  white = '#eeede8',
  black = 'metal:#1f2224'
const stone = '#bcb5a5'
/** Floor to floor, and the sill, height and band of each floor. */
export const storey = 2.6
const sill = 0.92,
  tall = 1.2,
  over = 0.35

/** Ground floors of the ranges. The land falls by 0.7 m from the car park to Cromwell Road. */
export type Range = 'west' | 'south' | 'east'
const anchors: Record<Range, [id: string, raise: number]> = {
  west: ['w132630026', 0],
  south: ['w132630019', 0.03],
  east: ['w132630014', 0],
}
const datums = new Map<Range, number>()
function datum(range: Range) {
  let level = datums.get(range)
  if (level === undefined) {
    const [id, raise] = anchors[range]
    level = foundationLevel(region.buildings.find((b) => b.id === id) as Feature) + raise
    datums.set(range, level)
  }
  return level
}
/** Paint in the frame of the court, at the ground floor of a range, so that its roof runs on over a party wall. */
export function onCourt(k: Kit, site: Feature, range: Range, eaves: number, paint: (bed: Bed) => void) {
  const level = k.scope === 'building' ? 0 : datum(range)
  const shift = k.scope === 'building' ? 0 : level - foundationLevel(site)
  k.at(0, shift, 0, 0, () => onPlan(k, site, courtFrame, eaves, (bed) => paint({ ...bed, level })))
}

/** Wide window of three lights, usual one of two, small one of two, narrow one. */
export type Kind = 'W' | 'T' | 'S' | 'N'
const widths: Record<Kind, number> = { W: 1.75, T: 1.3, S: 1.05, N: 0.58 }
export type Window = { x: number; kind: Kind; low: number; top: number }
/** Windows above each other on the floors named, counted from the ground. */
export const column = (x: number, kind: Kind, floors: number[], raise = 0): Window[] =>
  floors.map((n) => ({ x, kind, low: sill + n * storey + raise, top: sill + n * storey + raise + tall }))
export const all3 = [0, 1, 2],
  all4 = [0, 1, 2, 3]

const rooms = ['glass:#3c4852', 'glass:#465460', 'glass:#53606a', 'glass:#8d9498', 'glass:#a9aba6']
function casement(k: Kit, { x, kind, low, top }: Window) {
  const w = widths[kind],
    y = (low + top) / 2,
    h = top - low,
    z = -0.07,
    f = 0.055
  const seed = Math.abs(Math.round(x * 7.3 + low * 11.7))
  sheet(k, x - w / 2 + 0.02, x + w / 2 - 0.02, low + 0.02, top - 0.02, z, rooms[seed % rooms.length])
  for (const s of [-1, 1]) {
    k.box(x + s * (w / 2 - f / 2), y, z + 0.035, f, h, 0.07, white)
    k.box(x, y + s * (h / 2 - f / 2), z + 0.035, w - 2 * f, f, 0.07, white)
  }
  // A bar runs right across a little over the middle, below the lights which open.
  k.box(x, low + h * 0.54, z + 0.03, w - 2 * f, 0.055, 0.06, white)
  const posts = kind === 'N' ? [] : kind === 'W' ? [-0.24, 0.24] : [0]
  for (const p of posts) k.box(x + p * w, y, z + 0.033, 0.075, h - 2 * f, 0.066, white)
  k.box(x, low - 0.045, 0.03, w + 0.2, 0.09, 0.16, stone)
}
/** Red bricks on end over an opening, with a pale key in a wide one. */
function arch(k: Kit, x: number, w: number, y: number, key = false) {
  soldiers(k, x - w / 2 - 0.07, x + w / 2 + 0.07, y, y + 0.235, red, 0.012)
  if (key) {
    k.box(x, y + 0.135, 0.02, 0.1, 0.27, 0.03, stone)
    k.box(x, y + 0.24, 0.022, 0.15, 0.06, 0.034, stone)
  }
}
/** Small diamond of red bricks, `n` steps from its middle to its points. */
export function diamond(k: Kit, x: number, y: number, n = 2, z = 0.012) {
  const [w, h] = [0.112, 0.075]
  const at = (i: number, j: number) => panel(k, x + (i - 0.62) * w, x + (i + 0.62) * w, y + (j - 0.5) * h, y + (j + 0.5) * h, z, red)
  for (let j = -n; j <= n; j++) {
    const i = n - Math.abs(j)
    at(i, j)
    if (i) at(-i, j)
  }
}

export type Face = {
  under: Plane[] | number
  foot?: number
  windows?: Window[]
  /** Heights of the red bands. Those of the usual floors if left out. */
  bands?: number[]
  plinth?: boolean
  /** Stretches of wall behind a tower or a gable. */
  behind?: Vec2[]
  doors?: { x: number; w: number; top: number; low?: number }[]
  pipes?: number[]
  phase?: number
  detail?: (w: number) => void
}
export const bandsOf = (floors: number) => Array.from({ length: floors - 1 }, (_, i) => (i + 1) * storey + 0.24)

/** A brick wall of the court with its windows, bands and foot. */
export function brickFace(bed: Bed, p: Vec2, q: Vec2, face: Face) {
  const { k } = bed
  const { under, foot, windows = [], bands = foot === undefined ? bandsOf(3) : [], plinth = foot === undefined, behind = [], doors = [], pipes = [], phase, detail } = face
  const top = (x: number) => {
    if (typeof under === 'number') return under
    const d = Math.hypot(q[0] - p[0], q[1] - p[1])
    const at: Vec2 = [p[0] + ((q[0] - p[0]) * x) / d, p[1] + ((q[1] - p[1]) * x) / d]
    return Math.min(...under.map((plane) => heightAt(plane, at)))
  }
  wall(bed, p, q, {
    brick,
    under,
    foot,
    phase,
    openings: [
      ...windows.map(({ x, kind, low, top }) => ({ x, w: widths[kind], low, top, deep: 0.08 })),
      ...doors.map(({ x, w, top, low = 0.02 }) => ({ x, w, low, top, deep: 0.12 })),
    ],
    detail: (w) => {
      for (const one of windows) {
        casement(k, one)
        if (top(one.x) - one.top > 0.5) arch(k, one.x, widths[one.kind], one.top, one.kind === 'W')
      }
      for (const d of doors) arch(k, d.x, d.w, d.top)
      // Bands and foot stop at openings and behind what stands in front of the wall.
      const stops = (low: number, high: number): Vec2[] =>
        [
          ...behind,
          ...windows.filter((o) => o.low < high && o.top > low).map(({ x, kind }): Vec2 => [x - widths[kind] / 2, x + widths[kind] / 2]),
          ...doors.filter((d) => (d.low ?? 0) < high && d.top > low).map(({ x, w }): Vec2 => [x - w / 2, x + w / 2]),
        ].sort((a, b) => a[0] - b[0])
      const run = (low: number, high: number, z: number) => {
        let from = 0
        for (const [a, b] of [...stops(low, high), [w, w] as Vec2]) {
          if (a - from > 0.02) panel(k, from, a, low, high, z, red)
          from = Math.max(from, b)
        }
      }
      for (const y of bands) run(y, y + 0.225, 0.012)
      if (plinth) {
        run(k.scope === 'building' ? -0.12 : -1, 0.72, 0.014)
      }
      for (const x of pipes) pipe(k, x, top(x) - 0.72)
      detail?.(w)
    },
  })
}
export function pipe(k: Kit, x: number, top: number, foot = -0.1) {
  k.cyl(x, (top + foot) / 2, 0.075, 0.042, 0.042, top - foot, black, 8)
  // The neck runs out under the white eaves to the gutter.
  k.rod(x, top, 0.075, x, top + 0.25, over + 0.055, 0.042, black, 6)
  k.rod(x, top + 0.25, over + 0.055, x, top + 0.45, over + 0.055, 0.042, black, 6)
}
/** Boxed eaves: white fascia and underside, black gutter. `y` is the height of the roof over the wall. */
export function eaves(bed: Bed, p: Vec2, q: Vec2, y: number, fall: number, ends: Vec2 = [0, 0], out = over) {
  const { k } = bed
  const edge = y - fall * out
  facing(bed, p, q, (w) => {
    const [a, b] = [-ends[0], w + ends[1]],
      x = (a + b) / 2
    k.box(x, edge - 0.1, out - 0.015, b - a, 0.2, 0.03, white)
    k.box(x, edge - 0.185, out / 2 - 0.01, b - a, 0.03, out - 0.02, white)
    k.rod(a, edge - 0.03, out + 0.055, b, edge - 0.03, out + 0.055, 0.06, black, 6)
  })
}
/** White boards along a gable in the plane `z` in front of the wall, with a tie and a post. */
export function gableBoards(k: Kit, left: Vec2, apex: Vec2, right: Vec2, z: number, cross = true) {
  rake(k, left, apex, 0.24, z - 0.045, z, white)
  rake(k, apex, right, 0.24, z - 0.045, z, white)
  k.box(apex[0], apex[1] - 0.17, z + 0.004, 0.2, 0.22, 0.05, white)
  if (!cross) return
  const rise = apex[1] - left[1],
    slant = (apex[0] - left[0]) / rise
  const y = left[1] + rise * 0.36,
    half = (apex[1] - 0.2 - y) * slant
  k.box(apex[0], y, z - 0.03, 2 * half, 0.11, 0.07, white)
  k.box(apex[0], (y - 0.2 + apex[1] - 0.2) / 2, z - 0.028, 0.12, apex[1] - y, 0.074, white)
}
export const rect = (u0: number, u1: number, v0: number, v1: number): Vec2[] => [
  [u0, v0],
  [u1, v0],
  [u1, v1],
  [u0, v1],
]
/** Slates on one slope. The corners may run either way round. */
export function slope(bed: Bed, ring: Vec2[], plane: Plane, cover: string) {
  const area = ring.reduce((sum, [u, v], i) => {
    const [s, t] = ring[(i + 1) % ring.length]
    return sum + u * t - s * v
  }, 0)
  tiled(bed, area > 0 ? ring : ring.slice().reverse(), plane, cover)
}
/** Ridge or hip tiles from one point of the plan to another. */
export function crest({ k }: Bed, a: Vec2, b: Vec2, from: number, to = from) {
  k.rod(a[0], from + 0.015, -a[1], b[0], to + 0.015, -b[1], 0.075, 'slate:#5d6064', 6)
}

type Front = {
  eaves: number
  pitch: number
  /** Slope of the main roof behind. */
  main: number
  windows: Window[]
  bands: number[]
  cross?: boolean
  plinth?: boolean
  roof?: string
  /** Wall and gable in front of the usual face of the wall. */
  from?: number
  doors?: Face['doors']
  detail?: () => void
  side?: Window[]
}
/** A gabled part in front of the wall from P to Q: returns, face, both slopes and boards. */
export function gabled(bed: Bed, { p, q, at }: Bay, half: number, out: number, front: Front) {
  const { k } = bed
  const { eaves: e, pitch, main, windows, bands, cross = true, plinth = true, roof = slates, from = 0, doors, detail, side = [] } = front
  facing(bed, p, q, () => {
    const sub: Bed = { k, level: bed.level, eaves: e, frame: { x: 0, z: 0, dx: 1, dz: 0 } }
    const [l, r, f] = [at - half, at + half, -out]
    const foot = k.scope === 'building' ? -0.12 : -0.4
    const left: Plane = [pitch, 0, e - pitch * l],
      right: Plane = [-pitch, 0, e + pitch * r]
    const apex = e + pitch * half
    const shared = { foot, bands, plinth }
    brickFace(sub, [l, -from], [l, f], { ...shared, under: e, windows: side })
    brickFace(sub, [l, f], [r, f], { ...shared, under: [left, right], windows, doors })
    brickFace(sub, [r, f], [r, -from], { ...shared, under: e, windows: side.map((s) => ({ ...s, x: out - from - s.x })) })
    const back = main ? (apex - e) / main + 0.3 : -from,
      eave = main ? 0.3 : 0.22,
      verge = main ? 0.32 : 0.24
    const [a, b] = [l - eave, r + eave],
      y = e - pitch * eave
    const [halfLeft, halfRight] = [rect(a, at, f - verge, back), rect(at, b, f - verge, back)]
    slope(sub, halfLeft, left, roof)
    slope(sub, halfRight, right, roof)
    // White underside in front of the face and beside the returns.
    soffit(sub, rect(a, at, f - verge, f), left, 0.06, white)
    soffit(sub, rect(at, b, f - verge, f), right, 0.06, white)
    soffit(sub, rect(a, l, f, -from), left, 0.06, white)
    soffit(sub, rect(r, b, f, -from), right, 0.06, white)
    const mid = (out + verge + from) / 2,
      long = out + verge - from
    for (const [s, x] of [
      [-1, a],
      [1, b],
    ]) {
      k.box(x + s * 0.012, y - 0.09, mid, 0.03, 0.2, long, white)
      k.rod(x + s * 0.075, y - 0.03, from, x + s * 0.075, y - 0.03, out + verge - 0.03, 0.05, black, 6)
    }
    crest(sub, [at, f - verge], [at, back], apex)
    k.at(0, 0, 0, 0, () => gableBoards(k, [a, y], [at, apex], [b, y], out + verge + 0.02, cross))
    k.at(0, 0, out, 0, () => detail?.())
  })
}
/** Broad gable of the outer faces with two wide windows on each floor. */
export function broadGable(bed: Bed, bay: Bay, floors: number, e: number, main: number) {
  const list = Array.from({ length: floors }, (_, i) => i)
  const shift = bay.half * 0.47
  // Positions count from the left end of the face of the gable.
  gabled(bed, bay, bay.half, bay.out, {
    eaves: e,
    pitch: 0.82,
    main,
    windows: [...column(bay.half - shift, 'W', list), ...column(bay.half + shift, 'W', list)],
    bands: bandsOf(floors),
  })
}
/** Stair tower with one window under its gable, and the gabled porch at its foot. */
export function stairTower(bed: Bed, bay: Bay & { porch: number }, e: number, main: number) {
  gabled(bed, bay, bay.half, bay.out, {
    eaves: e + 0.35,
    pitch: 0.85,
    main,
    windows: column(bay.half, 'S', [2]),
    bands: [...bandsOf(3)],
  })
  const { k } = bed
  gabled(bed, bay, porchHalf, bay.porch, {
    eaves: 2.42,
    pitch: 1.05,
    main: 0,
    from: bay.out,
    roof: 'slate:#55575a',
    windows: [{ x: porchHalf + 0.72, kind: 'N', low: 0.95, top: 2.02 }],
    bands: [0.7],
    plinth: false,
    cross: false,
    doors: [{ x: porchHalf - 0.3, w: 1, top: 2.1 }],
    detail: () => {
      k.at(bay.at - 0.3, 0, 0, 0, () => whiteDoor(k, 1, 2.1))
      diamond(k, bay.at, 2.98)
      k.box(bay.at + 0.34, 1.62, 0.02, 0.16, 0.3, 0.03, '#d9d6cb')
      k.box(bay.at + 0.34, 1.98, 0.04, 0.13, 0.2, 0.09, '#d8d3bd')
    },
  })
}
/** White half-glazed door with two tall panes, `z` 0 at the face of the wall. */
export function whiteDoor(k: Kit, w: number, top: number, low = 0.02) {
  const z = -0.09
  sheet(k, -w / 2, w / 2, low, top, z, white)
  for (const s of [-1, 1]) {
    k.box(s * (w / 2 - 0.035), (low + top) / 2, z + 0.045, 0.07, top - low, 0.09, white)
    k.box(s * w * 0.19, top - 0.68, z + 0.018, w * 0.2, 0.95, 0.012, 'glass:#39444d')
    k.box(s * w * 0.19, low + 0.42, z + 0.016, w * 0.24, 0.55, 0.014, '#dfded8')
  }
  k.box(0, top - 0.035, z + 0.045, w - 0.14, 0.07, 0.09, white)
  k.box(w * 0.36, low + 1, z + 0.05, 0.035, 0.16, 0.05, 'metal:#8f9294')
  k.box(0, low - 0.05, 0.02, w + 0.1, 0.1, 0.24, 'stone:#a9a498')
}
/** Tiled lean-to over a door in a corner, from one wall to the other. */
export function cornerHood(k: Kit, x0: number, x1: number, back: number, out = 1.15) {
  const front = back - 0.42
  const frame = { x: 0, z: 0, dx: 1, dz: 0 }
  const bed: Bed = { k, frame, level: 0, eaves: front }
  const plane: Plane = [0, (back - front) / out, back]
  slope(bed, rect(x0, x1, -out, 0), plane, 'slate:#4f5154')
  sheet(k, x0, x1, front - 0.17, front, out + 0.004, white)
  k.box((x0 + x1) / 2, front - 0.17, out / 2, x1 - x0 - 0.004, 0.03, out, white)
  k.rod(x0, front - 0.03, out + 0.05, x1, front - 0.03, out + 0.05, 0.045, black, 6)
}
export { heightAt, piece, wallTop }
export type { Bed, Plane }
