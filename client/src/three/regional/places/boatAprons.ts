import type { Vec2 } from '../../../geo'
import { region } from '../../../geo/region'
import type { Kit } from '../../kit'
import { yawOf } from '../../roadPlan'
import { boatFrame } from '../belvoirBoatsPlan'
import { dim } from '../homeFinish'
import type { Place } from '../placePainters'
import { gravelUV, pave } from '../placeParts'
import { roadSection } from '../roadSection'
import { frameAt } from '../solidSpans'

// Metres along the frontage, then towards the Cam. Each line runs
// downstream. The outer concrete stops just inland of w304067419.
type Hard = {
  axis: [Vec2, Vec2]
  bend: number
  front: Vec2[]
  foot?: Vec2[]
  brow: Vec2[]
  edge: Vec2[]
  finish: string[]
  rim: string
  cuts?: number[]
  rake?: number
  crossJoint?: number
}

/** Keep the part of an open line between two joints. The inner cuts
 * can run obliquely across the slope while the outer edges stay square. */
function portion(line: Vec2[], left: number, right: number, start: number, end: number, rake: number) {
  for (const [u, dir] of [
    [left, 1],
    [right, -1],
  ]) {
    const skew = u === start || u === end ? 0 : rake
    const keep: Vec2[] = []
    let p = line[0]
    for (const q of line) {
      const a = dir * (p[0] + skew * p[1] - u)
      const b = dir * (q[0] + skew * q[1] - u)
      if (a * b < 0) {
        const t = a / (a - b)
        keep.push([p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t])
      }
      if (b >= 0) keep.push(q)
      p = q
    }
    line = keep
  }
  return line
}

/** Cast the panels, their dark joints and the lighter river lip edge
 * to edge. Split them at the actual mitres of the intervening path. */
function* apron(
  k: Kit,
  { axis, bend, front, foot, brow, edge, finish, rim, cuts = [], rake = 0, crossJoint }: Hard
) {
  const way = region.roads.find((f) => f.id === 'w668339455')!
  const yaw = yawOf(...axis),
    [x, z] = axis[0],
    at = frameAt(axis[0], yaw)
  const path = (side: number) =>
    [bend - 1, bend, bend + 1].map((i): Vec2 => {
      const section = roadSection(way, i)
      const [u, , v] = section.point(0, side * section.half, 0)
      return [
        (u - x) * Math.cos(yaw) - (v - z) * Math.sin(yaw),
        (u - x) * Math.sin(yaw) + (v - z) * Math.cos(yaw),
      ]
    })
  const inner = path(-1),
    outer = path(1)
  const start = front[0][0],
    end = front.at(-1)![0]
  // The wet outer arris and the extra cross joint follow the bank,
  // including both sides of the little inlet beside Goldie.
  const across = (t: number) =>
    brow.map(([u, v], i): Vec2 => [u + (edge[i][0] - u) * t, v + (edge[i][1] - v) * t])
  const dark = 'castConcrete:#393526'
  const arris = across(0.8)
  const stops = [start, ...cuts.flatMap((s) => [s - 0.025, s + 0.025]), end]
  for (let i = 1; i < stops.length; i++) {
    const line = (points: Vec2[]) =>
      portion(points, stops[i - 1], stops[i], start, end, rake).map(([u, v]) => at(u, v))
    const joint = i % 2 === 0
    const pour = (a: Vec2[], b: Vec2[], colour: string) => {
      const tint = joint ? dark : colour
      pave(
        k,
        [...line(a), ...line(b).reverse()],
        -0.027,
        tint,
        tint.startsWith('aggregate:') ? gravelUV : undefined
      )
    }
    const tint = finish[(i >> 1) % finish.length]
    if (foot) pour(front, foot, dim(tint, 0.87))
    pour(foot ?? front, inner, tint)
    pour(outer, brow, tint)
    if (crossJoint !== undefined && stops[i - 1] < crossJoint && crossJoint < stops[i]) {
      const near = across(0.34),
        far = across(0.43)
      pour(brow, near, rim)
      pour(near, far, dark)
      pour(far, arris, rim)
    } else pour(brow, arris, rim)
    pour(arris, edge, dim(rim, 0.73))
    yield
  }
}

export default {
  *paint(k) {
    // Stephen Craven, 23 August 2025, Geograph 8137502. Match the east
    // end of St Catharine's existing hard at u20.2. The setback is the
    // east wing of Goldie. The second turn leaves the water inlet open.
    const west = boatFrame('catharine')
    yield* apron(k, {
      axis: [west(20.2, 0), west(21.2, 0)],
      bend: 8,
      front: [
        [0, -0.6],
        [0.179, -0.28],
        [17.437, -0.702],
        [17.425, -2.702],
        [26.084, -2.873],
      ],
      foot: [
        [0, -0.43],
        [0.179, -0.11],
        [17.607, -0.536],
        [17.595, -2.535],
        [26.084, -2.703],
      ],
      brow: [
        [0, 9.7],
        [24.62, 7.96],
        [24.64, 4.22],
        [26.084, 3.95],
      ],
      edge: [
        [0, 10.24],
        [25.11, 8.45],
        [25.125, 4.65],
        [26.084, 4.48],
      ],
      cuts: [3.18, 11.52, 22.42],
      finish: ['castConcrete:#736e62', 'castConcrete:#807866', 'castConcrete:#7a7363', 'castConcrete:#807a6c'],
      rim: 'castConcrete:#8a816b',
    })
    // Keith Edkins, 20 August 2012, Geograph 3095267. Estimate the
    // compacted aggregate beside Jesus and keep the grass by the shed.
    yield* apron(k, {
      axis: [
        [933.5, -776.9],
        [955.5, -767.5],
      ],
      bend: 9,
      front: [
        [-19.1, 0.11],
        [-14, 0.92],
        [-4, 3],
        [0, 0],
        [23.924, 0],
        [25.92, 1.4],
      ],
      brow: [
        [-19.1, 7.89],
        [4.58, 11.26],
        [25.92, 10.94],
      ],
      edge: [
        [-19.1, 9.08],
        [4.58, 12.45],
        [25.92, 12.12],
      ],
      finish: ['aggregate:#d1b690'],
      rim: 'castConcrete:#908264',
    })
    // N Chadwick, 28 October 2018 and 17 February 2019, Geograph
    // 6450196 and 6566922. Both show the same skewed pours at Corpus.
    yield* apron(k, {
      axis: [
        [1002.2, -752.1],
        [1032.3, -744.4],
      ],
      bend: 11,
      front: [
        [0, 0],
        [31.069, 0],
      ],
      foot: [
        [0, 0.42],
        [31.069, 0.42],
      ],
      brow: [
        [0, 10.57],
        [3.61, 10.6],
        [31.069, 9.02],
      ],
      edge: [
        [0, 12.41],
        [3.61, 12.44],
        [31.069, 10.86],
      ],
      cuts: [2.4, 5.45, 8.58, 11.72, 14.92, 18.1, 21.22, 24.4, 27.66],
      rake: 0.071,
      crossJoint: 16.5,
      finish: ['castConcrete:#63543e', 'castConcrete:#5e4f3b', 'castConcrete:#66543f'],
      rim: 'castConcrete:#706048',
    })
  },
} satisfies Place
