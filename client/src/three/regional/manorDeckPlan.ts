import { terrainHeight } from '@camwalk/shared'
import type { Vec2 } from '../../geo'
import { stairWell } from './manorPlan'
import { plot, type Floor } from './placeFloors'
import { frameOf, solidLine, solidQuad, type Solid } from './solidSpans'

// Raised brick walk along the garden side of the north block of Manor Place,
// in metres east (u) along its front and south (v) of it. The public laser
// survey shows a level surface 1.55 m above King Street, 3.5 m wide or more,
// with planting along its middle. Three flights lead down where the map has
// steps or a cross path. A ramp falls along the west end wall, as in the view
// of 24 October 2018. Walkers, routes and the painter all read these figures.
// https://www.geograph.org.uk/photo/5968937
export const walkAt = frameOf([428.2, -409.6], [509.8, -391.3])
const long = Math.hypot(509.8 - 428.2, 409.6 - 391.3)
/** From the middle of the front, which is where frameOf measures. */
export const onWalk = (u: number, v: number): Vec2 => walkAt(u - long / 2, v)
/** Metres above the Cam. The flats stand 2.83 m above it. */
export const walkTop = 4.4
/** The walk is wider beyond the lower flats on Manor Street. */
export const walkway = { from: -2.2, to: long - 0.08, inner: 3.6, outer: 4.4, wide: 10 }
/** Middle of each flight, and its size. All start at the inner line. */
export const flights = [6, 53.65, 69.5]
export const flight = { half: 0.8, treads: 8, run: 0.27 }
export const ramp = { from: walkway.from, to: -0.12, long: 12 }
/** Raised bed with shrubs beside the walk. */
export const bed = { from: 21, to: 49.5, out: 5.8, high: 0.95 }
const reach = walkway.inner + flight.treads * flight.run
const beside = (u: number, v: number) => terrainHeight(...onWalk(u, v)) + 0.012

export type Edge = { from: number; to: number; v: number }
/** Lengths of the outer edge between the flights. */
export const edges: Edge[] = (() => {
  const { from, to, inner, outer, wide } = walkway,
    [a, b, c] = flights,
    h = flight.half
  return [
    { from, to: a - h, v: inner },
    { from: a + h, to: wide, v: inner },
    { from: wide, to: b - h, v: outer },
    { from: b + h, to: c - h, v: outer },
    { from: c + h, to, v: outer },
  ]
})()

/** Corners of the six units along their garden front, from the west. */
const fronts: Vec2[] = [
  [428.2, -409.6],
  [441.9, -406.5],
  [455.8, -403.3],
  [469.4, -400.2],
  [482.6, -397.2],
  [496.6, -394],
  [509.8, -391.3],
]
/** Middle of each stair, looking out to the garden: metres to the right and forward. */
export const stairs = fronts.slice(1).map((b, i) => frameOf(fronts[i], b))
/** Landing of the stairs, and where their slope through the treads begins and ends. */
export const climb = { landing: 5.28, from: 3.02, to: 1.67 }

export const deckFloors: Floor[] = (() => {
  // The first figure runs east and the second north.
  const toMap = ([u, n]: Vec2) => onWalk(u, -n),
    way = 'manor-walk',
    { from, inner, outer } = walkway
  const main = [
    ...edges.map((e): Vec2 => [e.from, e.to]),
    ...flights.map((u): Vec2 => [u - flight.half, u + flight.half]),
  ]
  return [
    ...main.map(([a, b]) => {
      const closed = b < walkway.wide + 0.01 && edges.some((e) => e.from === a)
      return plot(toMap, way, [a, b], [-inner, -0.02], walkTop, closed ? (a === from ? 'es' : 'e') : '')
    }),
    ...edges
      .filter((e) => e.v === outer)
      .map((e) => plot(toMap, way, [e.from, e.to], [-outer, -inner], walkTop, 'ens')),
    ...flights.map((u) =>
      plot(
        toMap,
        way,
        [u - flight.half, u + flight.half],
        [-reach - flight.run / 2, -inner],
        (x, n) => (n === -inner ? walkTop : beside(x, -n)),
        'ns'
      )
    ),
    plot(
      toMap,
      way,
      [ramp.from, ramp.to],
      [-0.02, ramp.long],
      (x, n) => (n < 1 ? walkTop : beside(x, -n)),
      'ns'
    ),
    ...stairs.flatMap((frame) => {
      const on = ([x, n]: Vec2) => frame(x, -n),
        wide: Vec2 = [-stairWell.half, stairWell.half]
      return [
        plot(on, way, wide, [-0.02, climb.to], walkTop, ''),
        plot(on, way, wide, [climb.to, climb.from], (_, n) => (n === climb.to ? walkTop : climb.landing), ''),
        plot(on, way, wide, [climb.from, stairWell.deep], climb.landing, ''),
      ]
    }),
  ]
})()
export const railHigh = 1.02
/** Guard rails as [u, v] from one end to the other, all at the level of the walk. */
export const guards: [Vec2, Vec2][] = [
  ...edges.map((e): [Vec2, Vec2] => [
    [e.from + 0.08, e.v - 0.08],
    [e.to - 0.05, e.v - 0.08],
  ]),
  [
    [walkway.wide + 0.08, walkway.inner],
    [walkway.wide + 0.08, walkway.outer - 0.08],
  ],
  ...flights.slice(1).flatMap((u) =>
    [-1, 1].map((s): [Vec2, Vec2] => [
      [u + s * (flight.half + 0.05), walkway.inner],
      [u + s * (flight.half + 0.05), walkway.outer - 0.08],
    ])
  ),
]
const top = walkTop - terrainHeight(...onWalk(40, 5)) + railHigh
export const deckSolids: Solid[] = [
  ...guards.flatMap(([a, b], i) => solidLine('manor-walk-' + i, [onWalk(...a), onWalk(...b)], 0.14, top)),
  ...solidLine(
    'manor-walk-end',
    [onWalk(walkway.from + 0.08, walkway.inner), onWalk(walkway.from + 0.08, -ramp.long)],
    0.14,
    top,
    1.5
  ),
  ...flights.flatMap((u, i) =>
    [-1, 1].flatMap((s) =>
      solidLine(
        `manor-flight-${i}-${s}`,
        [onWalk(u + s * (flight.half + 0.05), walkway.inner), onWalk(u + s * (flight.half + 0.05), reach)],
        0.12,
        top,
        0.6
      )
    )
  ),
  solidQuad(
    'manor-bed',
    [
      onWalk(bed.from, walkway.outer),
      onWalk(bed.to, walkway.outer),
      onWalk(bed.to, bed.out),
      onWalk(bed.from, bed.out),
    ],
    top
  ),
]
