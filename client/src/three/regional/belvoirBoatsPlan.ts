import type { Vec2 } from '../../geo'
import { yawOf } from '../roadPlan'
import { frameAt, solidBox, solidLine, solidPost, type Frame, type Solid } from './solidSpans'

// The boathouses of First and Third Trinity and of St Catharine’s stand side by
// side below Beaulands Close. Points are (u, v) in the plan of a front: along
// it from its left end seen from the river, then into the building. The river
// path runs one to three metres in front of the outlines, so both fronts stand
// a little behind them. This also matches the height survey, which finds the
// walls about two metres further from the water than the map does.
const fronts = {
  trinity: [
    [856.3, -829.9],
    [873.7, -817.1],
  ],
  catharine: [
    [877.8, -812.8],
    [888.6, -804.6],
  ],
  // The north side of the flats at 29 to 37 Beaulands Close, close by.
  flats: [
    [1006.8, -817.5],
    [1015.2, -816.6],
  ],
} satisfies Record<string, [Vec2, Vec2]>
type Front = keyof typeof fronts
export const boatFrame = (id: Front): Frame => {
  const [a, b] = fronts[id] as [Vec2, Vec2]
  const at = frameAt(a, yawOf(a, b))
  return (u, v) => at(u, -v)
}

/** Main block, then the lower wing to its right, and the lines of the front and the rear. */
export const trinity = { l: 1.1, m: 18.4, r: 22.3, face: 1.65, back: 22 }
export const catharine = { l: 1.4, m: 10.05, r: 13.5, face: 1.5, joint: 11.05, back: 20.9 }
/** The iron stair of St Catharine’s with its concrete step. */
export const catharineSpiral = { u: 9.06, v: 0.5, r: 0.9 }
/** Flagpole, steel post and the timber fence beside the lane to the right. */
export const catharinePole: Vec2 = [14.1, 0.5]
export const catharineFence = { u: 14.85, v: [0.15, 13.2] as Vec2 }

/** Outside stairs of the first boathouse, up from v to v at one place along the front. */
export const trinityStairs = {
  /** To the door in the left wall, with a landing behind it. */
  left: { u: 0.55, wide: 0.96, foot: 3.1, head: 8.55, end: 10.6 },
  /** From the terrace of the wing down to the grass at its side. */
  right: { u: 23.6, wide: 1, foot: 9.4, head: 5.05, landing: { u: 24.15, v: [2.85, 5.05] as Vec2 } },
}

/** Lower walls of both boathouses. The outlines of the map reach further, over the hard before the doors. */
export const belvoirRings = (
  [
    ['w13988443', 'trinity', trinity],
    ['w13988468', 'catharine', catharine],
  ] as const
).map(([id, front, { l, r, face, back }]): [string, Vec2[]] => {
  const at = boatFrame(front)
  return [id, [at(l, face), at(r, face), at(r, back), at(l, back)]]
})

const river = boatFrame('trinity')
/** A straight stair up to where there is room for a head under it. */
const stairFoot = (name: string, { u, wide, foot, head }: Record<'u' | 'wide' | 'foot' | 'head', number>) => {
  const run = (head - foot) * 0.68
  return solidBox('trinity-' + name, river, u, foot + run / 2, wide, Math.abs(run), 2)
}
const at = boatFrame('catharine')
/** Width of the lower flight in the recess of the flats. The mapped path w882173868 ends beside it. */
export const flight = 1.15
export const belvoirBoatSolids: Solid[] = [
  stairFoot('left-stair', trinityStairs.left),
  stairFoot('right-stair', trinityStairs.right),
  // Posts below both landings.
  ...[
    [0.1, trinityStairs.left.head + 0.1],
    [0.1, trinityStairs.left.end - 0.1],
    ...trinityStairs.right.landing.v.map((v, i) => [
      trinityStairs.right.landing.u - 0.08,
      v + (i ? -0.08 : 0.08),
    ]),
  ].map(([u, v], i) => solidPost('trinity-post-' + i, river(u, v), 0.1, 2.4)),
  solidBox('catharine-step', at, catharineSpiral.u, 0.6, 1.8, 2, 2),
  solidPost('catharine-pole', at(...catharinePole), 0.2, 2),
  ...solidLine(
    'catharine-fence',
    catharineFence.v.map((v) => at(catharineFence.u, v)),
    0.18,
    1
  ),
  solidBox('beaulands-east-flight', boatFrame('flats'), -flight / 2, -1.7, flight, 3.4, 1.3),
]
