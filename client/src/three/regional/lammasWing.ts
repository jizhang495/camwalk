import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { length } from '../streetPlan'
import {
  along,
  door,
  eavesBoard,
  lights,
  opening,
  pipe,
  pitch,
  ridge,
  room,
  sill,
  slope,
  verge,
  wall,
  type Bands,
  type Opening,
  type Site,
} from './gwydirParts'
import { coat, flat, type Point } from './homeFinish'

// Lammas Court and the attached house at 16 Grantchester Street. The EA
// profile shows one continuous crest above both and lower projecting rooms.
// https://www.greatercambridgeplanning.org/media/qmdhk1wj/south-newnham-evidence-base-for-development-policies.pdf#page=36
const brick = 'gault:#ae9679:#beab92:.62'
export const tile = 'concrete:#756b61'
export const masonry: Bands = [[10, coat(brick)]]
const timber = '#443734',
  trim = '#393434',
  frame = '#dfded9'
const boarded: Bands = [
  [3.152, coat(brick)],
  [5.339, flat(timber)],
  [10, coat(brick)],
]
const peak = 7.703
const pane = (x: number, width: number, upper = false) =>
  upper ? opening(x, width, 3.614, 4.635, 0.119) : opening(x, width, 0.771, 2.112, 0.123)

function casement(k: Kit, o: Opening) {
  lights(k, o, {
    frame,
    parts: o.w > 1.88 ? 3 : o.w > 1.22 ? 2 : 1,
    glass: room(o.x + o.low),
    transom: o.top - 0.32,
  })
  sill(k, o, '#806e60', 0.064, 0.055, 0.042)
}

export function wallAtDepth([x, z]: Vec2, [u, v]: Vec2, depth: number): Vec2 {
  return [x + ((u - x) * (depth - z)) / (v - z), depth]
}

// At either end the gable follows the slant of the surveyed party line.
// Extend the same line to the gutter to close the corners of the roof.
export function wing(k: Kit, s: Site, a: Vec2, b: Vec2, c: Vec2, d: Vec2, crest: number) {
  const point = ([x, z]: Vec2): Point => [x, peak - 0.412 * Math.abs(z - crest), z]
  const left = point(wallAtDepth(a, d, crest)),
    right = point(wallAtDepth(b, c, crest))
  const side = (p: Vec2, q: Vec2, m: Point) => {
    const line: Vec2[] = [
      [0, point(p)[1]],
      [length(p, [m[0], m[2]]), peak],
      [length(p, q), point(q)[1]],
    ]
    wall(k, s, p, q, { tops: line, bands: masonry }, () => verge(k, line, 0.014, trim, 0.118, 0.055))
  }
  side(b, c, right)
  side(d, a, left)
  const cover = (z: number, front: boolean) => {
    const p = wallAtDepth(a, d, z),
      q = wallAtDepth(b, c, z),
      eaves = point(p)[1]
    slope(k, s, [point(p), point(q), right, left], coat(tile), eaves)
    const inset = front ? Math.min(a[1], b[1]) : Math.max(c[1], d[1])
    const out = Math.abs(inset - z)
    const l = wallAtDepth(a, d, inset),
      r = wallAtDepth(b, c, inset)
    eavesBoard(k, front ? l : r, front ? r : l, eaves, { out, trim, drop: 0 })
  }
  cover(Math.max(a[1], b[1]) + 0.225, true)
  cover(Math.min(c[1], d[1]) - 0.225, false)
  ridge(k, left, right, trim, 0.085)

  // Recesses behind the projecting rooms differ by up to half a metre.
  // Cut each face to the same pitched plane.
  const elevation = (p: Vec2, q: Vec2, ops: Opening[], bands: Bands, paint: () => void) => {
    const tops: Vec2[] = [
      [0, point(p)[1]],
      [length(p, q), point(q)[1]],
    ]
    wall(k, s, p, q, { tops, ops, bands }, paint)
  }

  const step = (p: Vec2, q: Vec2, x: number) => s.grade(...along(p, q, x)) + 0.068

  function windows(p: Vec2, q: Vec2, front = false) {
    const w = length(p, q)
    const ops = [pane(w * 0.49, Math.min(1.63, w - 0.75))]
    if (front && w > 3.5) ops.push(pane(w * 0.208, 0.881, true), pane(w * 0.786, 0.773, true))
    else ops.push(pane(w * 0.5, front ? 0.879 : 1.397, true))
    elevation(p, q, ops, front ? boarded : masonry, () => {
      for (const o of ops) casement(k, o)
      pipe(k, w - 0.151, -0.098, 4.984, 0.06, trim, 0.039)
    })
  }

  // The entrance has a deeper glazed strip and a box window set into
  // the upper pitch. The rear garden rooms have the same lean-to roofs.
  function projection(p: Vec2, l: Vec2, r: Vec2, q: Vec2, kind: 'entry' | 'front' | 'garden' = 'garden') {
    const w = length(p, q),
      entry = kind === 'entry',
      front = kind !== 'garden'
    const high = [pane(w * 0.717, front ? 0.951 : 1.615, true)]
    if (entry) high.push(pane(w * 0.917, 0.562, true))
    else high.push(pane(w * 0.265, 1.614, true))
    elevation(p, q, high, front ? boarded : masonry, () => {
      for (const o of high) casement(k, o)
      if (entry) boxWindow(k)
    })
    const side = (u: Vec2, v: Vec2, inside: boolean) => {
      const wide = length(u, v),
        eaves = 2.288,
        top = eaves + wide * 0.329
      const line: Vec2[] = [
        [0, inside ? top : eaves],
        [wide, inside ? eaves : top],
      ]
      wall(k, s, u, v, { tops: line, bands: masonry }, () => verge(k, line, 0.02, trim, 0.121, 0.062))
    }
    side(p, l, true)
    side(r, q, false)
    const wide = length(l, r)
    const x = entry ? 3.314 : wide * 0.74
    const leaf = opening(x, 1.072, step(l, r, x), 2.107, 0.263)
    const glass = entry ? opening(5.448, 2.945, leaf.low + 0.176, 2.118, 0.124) : pane(wide * 0.316, 2.333)
    wall(k, s, l, r, { tops: 2.288, bands: masonry, ops: [leaf, glass] }, () => {
      door(k, leaf, { kind: 'glazed', paint: entry ? '#633a3c' : '#50514c', frame: trim, glass: room(8) })
      if (entry) {
        lights(k, glass, { parts: 5, frame: timber, glass: 'glass:#788589' })
        sill(k, glass, '#75675a')
        k.box(2.591, 1.306, 0.035, 0.157, 0.351, 0.07, 'metal:#524d46')
      } else casement(k, glass)
      pipe(k, 0.147, -0.066, 2.166, 0.062, trim, 0.041)
    })
    const run = Math.max(length(p, l), length(r, q)) + 0.14
    pitch(k, s, l, r, {
      eaves: 2.288,
      run,
      rise: run * 0.329,
      out: 0.241,
      ends: [0.117, 0.117],
      paint: coat(tile),
      trim,
    })
  }

  function house(p: Vec2, q: Vec2, street: boolean) {
    const w = length(p, q)
    const x = w * 0.173
    const leaf = opening(x, 1.016, step(p, q, x), 2.111, 0.199)
    const ops = [
      pane(w * 0.357, 0.984),
      pane(w * 0.756, 1.937),
      pane(w * 0.323, 1.188, true),
      pane(w * 0.746, 1.918, true),
    ]
    elevation(p, q, [leaf, ...ops], masonry, () => {
      door(k, leaf, { paint: street ? '#334947' : '#474542', kind: 'glazed', glass: room(1) })
      for (const o of ops) casement(k, o)
      pipe(k, w - 0.139, -0.068, 4.94, 0.067, trim, 0.04)
    })
  }
  return { windows, projection, house }
}

// Dark cheeks, a pale three-light face and a thin projecting cap above
// the main entrance. Its depth is estimated from the appraisal photograph.
function boxWindow(k: Kit) {
  const x = 2.084
  k.box(x, 4.437, -0.211, 2.177, 1.77, 2.57, timber)
  k.box(x, 5.372, -0.179, 2.346, 0.117, 3.105, trim)
  k.at(x, 0, 1.192, 0, () => {
    const window = opening(0, 1.777, 3.739, 5.192, 0.09)
    lights(k, window, { parts: 3, frame: trim, glass: 'glass:#798286' })
    sill(k, window, '#413530')
  })
}
