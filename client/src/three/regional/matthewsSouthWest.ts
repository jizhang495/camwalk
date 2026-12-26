import type { Feature, Vec2 } from '../../geo'
import { roofProfiles } from '../foundations'
import { terrain, type Kit } from '../kit'
import { apart, meet, outOf, towards } from './matthewsCornerPlan'
import { brickArch, french, frenchHoles, hood, sash, soldiers, stack, streetDoor, triple } from './matthewsCornerParts'
import { bayAt, bayHalf, cornerBay, plus } from './matthewsLodgesPlan'
import { both, buff, dim, down, eaves, lead, louvres, panel, pipe, ridge, roofFace, Shell, slates, tile, trim, type Opening, type Point } from './matthewsLodgeParts'

// South-west corner of St Matthew's Gardens, built about 2000: 213 to 221, a square
// block of three storeys with a wing of two storeys to the north, and the house 211
// against its east side.
//
// No photograph of these two was found. Outlines, storeys and all roofs are measured
// in the Environment Agency survey of 11 December 2019: a hipped roof 10.7 m high over
// the square, 7.2 m over the wing and 8.1 m over the house, a low hipped store on the
// west side, a hipped bay of the wing and a bay of the house towards the loop road.
// Brick, arched heads, triple windows, doors with lead hoods and wide eaves are those of
// the corner blocks of the same estate (https://www.geograph.org.uk/photo/3551735 and
// https://www.geograph.org.uk/photo/8287743). The places of windows and doors are
// estimates throughout.

type Bay = { at: number; kind: 'sash' | 'triple' | 'french' }
type Storey = { low: number; top: number; foot: number; arched: boolean }
const storeys: Storey[] = [
  { low: 0.7, top: 2.15, foot: 0.05, arched: true },
  { low: 3.28, top: 4.75, foot: 2.72, arched: true },
  { low: 5.98, top: 7.25, foot: 5.4, arched: false },
]
/** A brick wall with one row of openings per storey, by their distance from p. */
function front(b: Shell, p: Vec2, q: Vec2, soffit: number, rows: Bay[][], extra: Opening[] = [], base = b.foot(p, q)) {
  const { k } = b
  b.wall(p, q, (w) => {
    const holes: Opening[] = [...extra],
      draw: (() => void)[] = []
    rows.forEach((row, i) => {
      const { low, top, foot, arched } = storeys[i]
      for (const { at: x, kind } of row) {
        const wide = kind === 'sash' ? 0.86 : kind === 'triple' ? 1.98 : 2.1
        if (kind === 'french') {
          const step = i ? foot : Math.min(low - 0.2, b.ground(plus(plus(p, towards(p, q), x), outOf(towards(p, q), false), 0.3)) + 0.04)
          holes.push(...frenchHoles(x, wide, low, top, step))
          draw.push(() => {
            french(k, { x, w: wide, low, top }, step, i > 0)
            soldiers(k, x, top + 0.006, wide + 0.12)
          })
          continue
        }
        const o: Opening = { x, w: wide, low, top, rise: arched ? wide * 0.095 : 0 }
        holes.push(o)
        draw.push(() => {
          if (kind === 'triple') triple(k, o)
          else sash(k, o, 2)
          if (arched) brickArch(k, o)
          else soldiers(k, x, top + 0.006, wide + 0.1)
        })
      }
    })
    b.skin([0, w], [base, soffit], holes, buff, p[0] + p[1])
    for (const paint of draw) paint()
  })
}

type Rim = { ring: Vec2[]; soffit: number; edge: number; out: number }
/** Corners of the eaves round a ring. */
function rimOf({ ring, out }: Rim): Vec2[] {
  const lines = ring.map((p, i): [Vec2, Vec2] => {
    const d = towards(p, ring[(i + 1) % ring.length])
    return [plus(p, outOf(d, false), out), d]
  })
  return ring.map((_, i) => meet(...lines[(i + ring.length - 1) % ring.length], ...lines[i]))
}
const mid = ([x, y]: Vec2, [u, v]: Vec2): Vec2 => [(x + u) / 2, (y + v) / 2]
const between = ([x, y]: Vec2, [u, v]: Vec2, t: number): Vec2 => [x + (u - x) * t, y + (v - y) * t]

const tower = { soffit: 7.72, edge: 7.84, out: 0.6, top: 10.68 },
  wing = { soffit: 5.62, edge: 5.74, out: 0.5, top: 7.2 }

export function paintFlats(k: Kit, site: Feature) {
  const b = new Shell(k, site)
  const c = site.points.map(([x, z]): Vec2 => [x, -z])
  // The square, from its south-west corner.
  const square = [c[4], c[5], c[6], c[0]]
  const [s, e, n, w] = square.map((p, i) => apart(p, square[(i + 1) % 4]))
  const three = (...row: Bay[]) => [row, row, row]
  front(b, square[0], square[1], tower.soffit, three({ at: s * 0.21, kind: 'triple' }, { at: s * 0.5, kind: 'sash' }, { at: s * 0.79, kind: 'triple' }))
  // Party wall with 211, seen above its roof.
  b.wall(square[1], square[2], (l) => b.skin([0, l], [b.foot(square[1], square[2]), tower.soffit], [], buff, e))
  front(b, square[2], square[3], tower.soffit, three({ at: 1.36, kind: 'sash' }))
  front(b, square[3], square[0], tower.soffit, [
    [{ at: w * 0.76, kind: 'sash' }],
    [
      { at: w * 0.2, kind: 'sash' },
      { at: w * 0.76, kind: 'french' },
    ],
    [
      { at: w * 0.2, kind: 'sash' },
      { at: w * 0.76, kind: 'triple' },
    ],
  ])
  const about = { ring: square, ...tower }
  const rim = rimOf(about)
  square.forEach((p, i) => {
    const j = (i + 1) % 4
    eaves(b, [p, square[j]], [rim[i], rim[j]], { ...tower, brackets: i !== 1 })
    const long = i % 2 === 0
    // The square is a little longer from west to east, which leaves a short ridge.
    const [west, east] = ends(rim)
    roofFace(
      k,
      long
        ? [
            [rim[i], tower.edge],
            [rim[j], tower.edge],
            [i ? west : east, tower.top],
            [i ? east : west, tower.top],
          ]
        : [
            [rim[i], tower.edge],
            [rim[j], tower.edge],
            [i === 1 ? east : west, tower.top],
          ],
      slates
    )
    ridge(k, rim[i], tower.edge + 0.02, i === 0 || i === 3 ? west : east, tower.top)
  })
  const [west, east] = ends(rim)
  ridge(k, west, tower.top, east, tower.top, 0.08)
  stack(k, mid(west, east), tower.top - 0.5, tower.top + 1, towards(square[1], square[2]))
  b.wall(square[0], square[1], (l) => pipe(k, l - 0.12, 0.3, tower.edge, b.foot(square[0], square[1]), 0.6))

  // Wing to the north with its hipped end, against the wall of the square.
  const inner = meet(c[10], towards(c[10], c[9]), c[6], towards(c[6], c[7]))
  const range = [c[11], c[0], inner, c[10]]
  const long = apart(c[11], c[0])
  front(b, c[11], c[0], wing.soffit, [
    [0.16, 0.5, 0.84].map((t) => ({ at: t * long, kind: 'sash' })),
    [0.16, 0.5, 0.84].map((t) => ({ at: t * long, kind: 'sash' })),
  ])
  front(b, c[10], c[11], wing.soffit, [])
  // East wall: the store of the porch, the bay and the end of the wing.
  const side = towards(c[7], c[8]),
    out = outOf(side, false),
    reach = 2.05
  const [foot, corner] = [plus(c[7], side, reach), plus(inner, side, reach)]
  front(b, c[9], c[10], wing.soffit, [[{ at: 2.05, kind: 'triple' }], [{ at: 2.05, kind: 'triple' }]])
  front(b, inner, corner, wing.soffit, [[], [{ at: reach / 2, kind: 'sash' }]], [], 3)
  const bay = apart(foot, c[8])
  front(b, foot, c[8], wing.soffit, [[{ at: bay / 2, kind: 'triple' }], [{ at: bay / 2, kind: 'french' }]])
  front(b, c[8], c[9], wing.soffit, [])
  b.wall(corner, foot, (l) => b.skin([0, l], [b.foot(corner, foot), wing.soffit], [], buff, corner[0]))
  // Porch with the street door under a lean-to roof.
  const step = b.ground(plus(plus(c[7], side, reach / 2), out, 0.35))
  const head = Math.max(2.1, step + 2.04)
  const door: Opening = { x: reach / 2, w: 0.92, low: step, top: head }
  front(b, c[7], foot, 2.62, [], [door])
  b.wall(c[7], foot, (l) => {
    streetDoor(k, l / 2, step + 0.03, head, 1)
    soldiers(k, l / 2, head + 0.004, 1.06)
    k.box(l / 2, 2.6, 0.13, l, 0.12, 0.26, trim)
    k.rod(0, 2.68, 0.3, l, 2.68, 0.3, 0.055, '#24272a', 8)
  })
  roofFace(k, [
    [plus(c[7], out, 0.3), 2.68],
    [plus(foot, out, 0.3), 2.68],
    [corner, 3.42],
    [inner, 3.42],
  ])
  b.wall(inner, corner, (l) => k.box(l / 2, 3.45, 0.02, l, 0.14, 0.05, lead))

  // Roof of the wing.
  const eave = rimOf({ ring: range, ...wing })
  const deep = apart(eave[0], eave[3]) / 2
  const start = plus(mid(eave[0], eave[3]), towards(c[11], c[0]), deep),
    end = mid(c[0], inner)
  roofFace(k, [
    [eave[0], wing.edge],
    [plus(c[0], outOf(towards(c[11], c[0]), false), wing.out), wing.edge],
    [end, wing.top],
    [start, wing.top],
  ])
  const shoulder = plus(inner, outOf(towards(inner, c[10]), false), wing.out)
  roofFace(k, [
    [shoulder, wing.edge],
    [eave[3], wing.edge],
    [start, wing.top],
    [end, wing.top],
  ])
  roofFace(k, [
    [eave[3], wing.edge],
    [eave[0], wing.edge],
    [start, wing.top],
  ])
  ridge(k, eave[0], wing.edge + 0.02, start, wing.top)
  ridge(k, eave[3], wing.edge + 0.02, start, wing.top)
  ridge(k, start, wing.top, end, wing.top, 0.08)
  const plainEaves = { ...wing, board: 0.24 }
  eaves(b, [c[11], c[0]], [eave[0], plus(c[0], outOf(towards(c[11], c[0]), false), wing.out)], plainEaves)
  eaves(b, [c[10], c[11]], [eave[3], eave[0]], { ...plainEaves, brackets: false })
  eaves(b, [c[9], c[10]], [plus(c[9], out, wing.out), eave[3]], plainEaves)
  eaves(b, [inner, corner], [shoulder, plus(corner, out, wing.out)], plainEaves)
  // Hipped roof of the bay, which runs into the slope of the wing.
  const box = [corner, foot, c[8], plus(corner, side, bay)]
  const lip = rimOf({ ring: box, ...wing })
  const half = apart(lip[1], lip[2]) / 2
  const rise = ((wing.top - wing.edge) / deep) * half
  const nose = plus(mid(lip[1], lip[2]), out, -half),
    into = plus(mid(corner, box[3]), out, wing.out - half)
  const [left, right] = [plus(corner, side, -wing.out), plus(box[3], side, wing.out)].map((p) => plus(p, out, wing.out))
  const ridgeTop = wing.edge + rise
  roofFace(k, [
    [left, wing.edge],
    [lip[1], wing.edge],
    [nose, ridgeTop],
    [into, ridgeTop],
  ])
  roofFace(k, [
    [lip[1], wing.edge],
    [lip[2], wing.edge],
    [nose, ridgeTop],
  ])
  roofFace(k, [
    [lip[2], wing.edge],
    [right, wing.edge],
    [into, ridgeTop],
    [nose, ridgeTop],
  ])
  for (const p of [lip[1], lip[2]]) ridge(k, p, wing.edge + 0.02, nose, ridgeTop)
  for (const p of [left, right]) ridge(k, p, wing.edge + 0.02, into, ridgeTop, 0.05, dim('#6c7579', 0.8))
  ridge(k, into, ridgeTop, nose, ridgeTop)
  eaves(b, [corner, foot], [left, lip[1]], { ...plainEaves, brackets: false })
  eaves(b, [foot, c[8]], [lip[1], lip[2]], plainEaves)
  eaves(b, [c[8], box[3]], [lip[2], right], { ...plainEaves, brackets: false })

  // Low store on the west side with louvred doors.
  const store = [c[1], c[2], c[3], c[0]]
  const low = { soffit: 2.4, edge: 2.5, out: 0.35, top: 3.55 }
  b.wall(c[0], c[1], (l) => b.skin([0, l], [b.foot(c[0], c[1]), low.soffit], [], buff, 1))
  b.wall(c[2], c[3], (l) => b.skin([0, l], [b.foot(c[2], c[3]), low.soffit], [], buff, 2))
  b.wall(c[1], c[2], (l) => {
    const sill = b.ground(plus(mid(c[1], c[2]), outOf(towards(c[1], c[2]), false), 0.3)) + 0.02
    const o: Opening = { x: l / 2, w: 1.9, low: sill, top: 2.06 }
    b.skin([0, l], [b.foot(c[1], c[2]), low.soffit], [o], buff, 3)
    for (const t of both) louvres(k, l / 2 + t * 0.475, 0.94, sill, o.top)
    soldiers(k, l / 2, 2.066, 2.04)
  })
  const around = rimOf({ ring: store, ...low })
  const depth = apart(around[0], around[1]) / 2
  const tip = plus(mid(around[0], around[1]), outOf(towards(c[1], c[2]), false), -depth),
    wall = mid(c[3], c[0])
  const [near, far] = [c[3], c[0]].map((p, i) => plus(p, outOf(towards(i ? c[0] : c[2], i ? c[1] : c[3]), false), low.out))
  roofFace(k, [
    [around[0], low.edge],
    [around[1], low.edge],
    [tip, low.top],
  ])
  roofFace(k, [
    [around[1], low.edge],
    [near, low.edge],
    [wall, low.top],
    [tip, low.top],
  ])
  roofFace(k, [
    [far, low.edge],
    [around[0], low.edge],
    [tip, low.top],
    [wall, low.top],
  ])
  for (const p of [around[0], around[1]]) ridge(k, p, low.edge + 0.02, tip, low.top, 0.06)
  ridge(k, tip, low.top, wall, low.top, 0.06)
  const flat = { ...low, board: 0.14, brackets: false }
  eaves(b, [c[1], c[2]], [around[0], around[1]], flat)
  eaves(b, [c[2], c[3]], [around[1], near], flat)
  eaves(b, [c[0], c[1]], [far, around[0]], flat)

  if (b.street) {
    // Way from the footway to the street door.
    const [m, o] = [0.35, 1.7].map((t) => plus(c[7], side, t))
    terrain(k, () =>
      k.convexGround(
        [m, plus(m, out, 3.4), plus(o, out, 3.4), o].map(([x, y]): Vec2 => [x, -y]),
        -0.012,
        'flags:#c3bba9'
      )
    )
    const centre = mid(square[0], square[2])
    roofProfiles.set(site, (x, z) => b.level + (apart([x, -z], centre) < 4.6 ? 9 : 6.6))
  }
  return true
}
/** Ends of the ridge over a ring whose long sides run from its first to its second corner. */
function ends(rim: Vec2[]): [Vec2, Vec2] {
  const half = (apart(rim[1], rim[2]) + apart(rim[3], rim[0])) / 4
  const [w, e] = [mid(rim[3], rim[0]), mid(rim[1], rim[2])]
  const d = towards(w, e),
    long = apart(w, e)
  const by = Math.min(half, long / 2 - 0.05)
  return [plus(w, d, by), plus(e, d, -by)]
}

const house = { soffit: 5.36, edge: 5.48, out: 0.5, top: 8.08 }
/** 211, with its front and a hipped bay towards the loop road. */
export function paintHouse(k: Kit, site: Feature) {
  const b = new Shell(k, site)
  const ring = site.points.map(([x, z]): Vec2 => [x, -z])
  const [sw, se, ne, nw] = ring
  const s = apart(sw, se)
  front(b, sw, se, house.soffit, [
    [
      { at: s * 0.3, kind: 'french' },
      { at: s * 0.78, kind: 'sash' },
    ],
    [
      { at: s * 0.27, kind: 'sash' },
      { at: s * 0.75, kind: 'sash' },
    ],
  ])
  front(b, se, ne, house.soffit, [])
  // Front: the bay at the free end, then the door.
  const d = towards(ne, nw),
    out = outOf(d, false),
    n = apart(ne, nw)
  const at = n - 1.05
  const step = b.ground(plus(plus(ne, d, at), out, 0.35)),
    head = Math.max(2.08, step + 2.04)
  const holes: Opening[] = [{ x: at, w: 0.92, low: step, top: head }]
  const bay = cornerBay()
  b.wall(ne, nw, (w) => {
    const light: Opening = { x: at, w: 0.86, low: 3.28, top: 4.75, rise: 0.08 }
    // Nothing is seen behind the bay.
    const base = b.foot(ne, nw)
    b.skin([0, bayAt - bayHalf], [base, house.soffit], [], buff, ne[0])
    b.skin([bayAt + bayHalf, w], [base, house.soffit], [...holes, light], buff, ne[0])
    streetDoor(k, at, step + 0.03, head, -1)
    hood(k, at, head + 0.02)
    sash(k, light, 2)
    brickArch(k, light)
    panel(k, bayAt - bayHalf, bayAt + bayHalf, 4.9, house.soffit, 0, buff)
  })
  const bayTop = 5.05
  for (let i = 1; i < 4; i++) {
    const [p, q] = [bay[i - 1], bay[i]],
      w = apart(p, q),
      wide = i === 2 ? 0.74 : 0.5
    const lights = storeys.slice(0, 2).map(({ low, top }): Opening => ({ x: w / 2, w: wide, low, top: top - 0.05 }))
    b.wall(p, q, (l) => {
      b.skin([0, l], [b.foot(ne, nw), bayTop], lights, buff, i)
      for (const o of lights) {
        sash(k, o, i === 2 ? 2 : 1)
        soldiers(k, o.x, o.top + 0.006, o.w + 0.06)
      }
    })
  }
  // Eaves and slates of the bay lean against the wall under the main eaves.
  const c = plus(ne, d, bayAt)
  const lip = bay.map((p, i): Vec2 => (i === 0 || i === 3 ? plus(p, d, i ? 0.22 : -0.22) : plus(plus(p, out, 0.22), d, i === 1 ? -0.1 : 0.1)))
  for (let i = 1; i < 4; i++) {
    const crest = plus(c, d, i === 1 ? -0.3 : 0.3)
    roofFace(k, [
      [lip[i - 1], bayTop + 0.06],
      [lip[i], bayTop + 0.06],
      ...((i === 2
        ? [
            [plus(c, d, 0.3), bayTop + 0.62],
            [plus(c, d, -0.3), bayTop + 0.62],
          ]
        : [[crest, bayTop + 0.62]]) as [Vec2, number][]),
    ])
    down(
      k,
      [bay[i - 1], bay[i], lip[i], lip[i - 1]].map(([x, y]): Point => [x, bayTop, -y]),
      dim(trim, 0.86)
    )
    b.wall(lip[i - 1], lip[i], (w) => {
      k.box(w / 2, bayTop + 0.01, -0.012, w, 0.13, 0.024, trim)
      k.rod(0, bayTop + 0.04, 0.04, w, bayTop + 0.04, 0.04, 0.045, '#24272a', 7)
    })
  }

  // Main roof, hipped at the free end and closed by the square block at the other.
  const rim = rimOf({ ring, ...house })
  const half = (apart(rim[1], rim[2]) / 2) * 1,
    along = towards(mid(sw, nw), mid(se, ne))
  const point = plus(mid(rim[1], rim[2]), along, -half),
    wall = mid(sw, nw)
  const [a, z] = [plus(sw, outOf(towards(sw, se), false), house.out), plus(nw, out, house.out)]
  roofFace(k, [
    [a, house.edge],
    [rim[1], house.edge],
    [point, house.top],
    [wall, house.top],
  ])
  roofFace(k, [
    [rim[1], house.edge],
    [rim[2], house.edge],
    [point, house.top],
  ])
  roofFace(k, [
    [rim[2], house.edge],
    [z, house.edge],
    [wall, house.top],
    [point, house.top],
  ])
  for (const p of [rim[1], rim[2]]) ridge(k, p, house.edge + 0.02, point, house.top)
  ridge(k, wall, house.top, point, house.top, 0.08, tile)
  const about = { ...house, board: 0.24 }
  eaves(b, [sw, se], [a, rim[1]], about)
  eaves(b, [se, ne], [rim[1], rim[2]], { ...about, brackets: false })
  eaves(b, [ne, nw], [rim[2], z], about)
  b.wall(ne, nw, (w) => pipe(k, w - 0.14, -0.2, house.edge, b.foot(ne, nw), 0.5))
  stack(k, between(wall, point, 0.75), house.top - 0.5, house.top + 0.95, towards(se, ne))

  if (b.street) {
    // Path from the footway, which the way to 213 joins.
    const [m, o] = [at - 0.6, at + 0.6].map((t) => plus(ne, d, t))
    terrain(k, () =>
      k.convexGround(
        [m, plus(m, out, 6.9), plus(o, out, 6.9), o].map(([x, y]): Vec2 => [x, -y]),
        -0.012,
        'flags:#c3bba9'
      )
    )
    roofProfiles.set(site, () => b.level + 7)
  }
  return true
}
