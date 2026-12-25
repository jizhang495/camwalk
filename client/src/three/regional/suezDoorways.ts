import type { Vec2 } from '../../geo'
import { foundationLevel } from '../foundations'
import { rigid, type Kit } from '../kit'
import { coat } from './homeFinish'
import type { HomePlan } from './homePlan'
import type { P3 } from './placeParts'
import { openings } from './suburbanHome'

// Stone dressings of 21 to 41 Suez Road: a pointed hood on two corbels over each door
// and a pillar between the paired sashes. Read off
//   https://commons.wikimedia.org/wiki/File:Along_Suez_Road_-_geograph.org.uk_-_5566331.jpg
//   (11 October 2017)
// The photograph looks along the wall, so widths and the depth of the stone are estimates.

/** Half width and height above the corbels, from the foot of the hood to its tip. */
const outer: Vec2[] = [
  [0.735, 0],
  [0.72, 0.12],
  [0.67, 0.26],
  [0.56, 0.4],
  [0.43, 0.52],
  [0.29, 0.61],
  [0.16, 0.67],
  [0.1, 0.72],
  [0.085, 0.77],
  [0.11, 0.82],
  [0, 0.84],
]
/** The opening below it. It stays inside the round hole which the house has there. */
const inner: Vec2[] = [
  [0.5, 0],
  [0.475, 0.1],
  [0.42, 0.2],
  [0.34, 0.285],
  [0.24, 0.355],
  [0.14, 0.4],
  [0.06, 0.43],
  [0.055, 0.42],
  [0.05, 0.41],
  [0.03, 0.405],
  [0, 0.405],
]
const proud = 0.085
const mix = ([a, b]: Vec2, [c, d]: Vec2, t: number): Vec2 => [a + (c - a) * t, b + (d - b) * t]

/** X is the middle of the door, Y the top of the corbels and Z the face of the wall. */
function hood(k: Kit, stone: string) {
  const quad = (a: P3, b: P3, c: P3, d: P3) => {
    k.tri(a, b, c, stone)
    k.tri(a, c, d, stone)
  }
  for (const side of [1, -1]) {
    const at = ([u, y]: Vec2, z: number): P3 => [side * u, y, z]
    // Corners run anticlockwise seen from the side they face, so the left half is turned round.
    const lay = (a: P3, b: P3, c: P3, d: P3) => (side > 0 ? quad(a, b, c, d) : quad(d, c, b, a))
    for (let i = 1; i < outer.length; i++) {
      const [p, q, s, r] = [inner[i - 1], outer[i - 1], outer[i], inner[i]]
      const [e, f] = [mix(p, q, 0.42), mix(r, s, 0.42)]
      lay(at(e, proud), at(q, proud), at(s, proud), at(f, proud))
      // Splayed toward the door, then the underside back to the frame.
      lay(at(p, 0.03), at(e, proud), at(f, proud), at(r, 0.03))
      lay(at(p, -0.14), at(p, 0.03), at(r, 0.03), at(r, -0.14))
      lay(at(q, proud), at(q, -0.01), at(s, -0.01), at(s, proud))
    }
    // Corbel: a block with a sloping top which reaches a little way into the opening.
    k.box(side * 0.61, -0.075, 0.035, 0.27, 0.11, 0.17, stone)
    k.box(side * 0.6, -0.01, 0.025, 0.3, 0.05, 0.15, stone)
    k.box(side * 0.625, -0.145, 0.02, 0.2, 0.04, 0.11, stone)
  }
}

/** Pillar between two sashes, as deep as their frames, from the sill to the heads. */
function pillar(k: Kit, x: number, [low, top]: Vec2, stone: string, spire: boolean) {
  const block = (y0: number, y1: number, wide: number, out: number) =>
    k.box(x, (y0 + y1) / 2, (out - 0.11) / 2, wide, y1 - y0, out + 0.11, stone)
  block(low - 0.02, low + 0.17, 0.225, 0.045)
  block(low + 0.17, top - 0.34, 0.19, 0.02)
  block(top - 0.34, top - 0.11, 0.215, 0.035)
  block(top - 0.11, top - 0.05, 0.25, 0.06)
  if (!spire) return
  const y = top - 0.05,
    [w, z, tip] = [0.075, 0.075, top + 0.33]
  const [a, b, c, d]: P3[] = [
    [x - w, y, 0],
    [x - w, y, z],
    [x + w, y, z],
    [x + w, y, 0],
  ]
  const point: P3 = [x, tip, 0.015]
  k.tri(a, b, point, stone)
  k.tri(b, c, point, stone)
  k.tri(c, d, point, stone)
}

export type Dressing = { hood: string; pillar: string; spire: boolean }
/** Hood and pillar on the front of one home. */
export function dress(k: Kit, plan: HomePlan, stone: Dressing) {
  const front = plan.main.edges.find((e) => e.face === 'front')!
  const holes = openings(plan, plan.main, front)
  const door = holes.find((o) => o.kind === 'round')!
  const low = holes.filter((o) => o.kind === 'window' && o.top < 3)
  const { frame } = plan
  rigid(k, plan.datum || foundationLevel(plan.site), () =>
    k.at(frame.x, 0, frame.z, Math.atan2(-frame.dz, frame.dx), () => {
      // The crown of the round hole is 2.54 m over the threshold, 44 cm above the corbels.
      k.at(door.x, door.top - 0.44, 0, 0, () => hood(k, coat(stone.hood).tint))
      const x = (low[0].x + low[1].x) / 2
      pillar(k, x, [low[0].low, low[0].top], coat(stone.pillar).tint, stone.spire)
    })
  )
}
