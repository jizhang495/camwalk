import { terrainHeight } from '@camwalk/shared'
import type { Vec2 } from '../../geo'
import { plot, type Floor } from './placeFloors'
import { frameAt, solidLine, solidQuad, type Solid } from './solidSpans'

// Merton House in the plan of its front to Queen's Road: u metres along the front
// from its north corner, v metres behind it. Walkers, routes and the painters in
// blocks/w158932436.ts all read these figures. They were measured from the
// photographs named there and from the Environment Agency survey of 2022.
const front: [Vec2, Vec2] = [
  [-379.4, -637.3],
  [-388.6, -626.4],
]
const yaw = Math.atan2(front[0][1] - front[1][1], front[1][0] - front[0][0])
const frame = frameAt(front[0], yaw)
export const onHouse = (u: number, v: number) => frame(u, -v)
/** Ground floor of the house, in metres above the Cam and above its foundation. */
export const foundation = 2.958
export const floor = 2

/**
 * Two flights to doors on the ground floor. They start at a wall at depth v and fall
 * away from the house. `sides` is half the width of the landing, `half` that of the steps.
 */
export type Flight = {
  u: number
  v: number
  half: number
  sides: Vec2
  landing: number
  treads: number
  run: number
}
export const flights = {
  front: { u: 7.1, v: 0, half: 0.64, sides: [0.88, 0.88], landing: 0.95, treads: 8, run: 0.25 },
  porch: { u: 14.95, v: 1.93, half: 0.64, sides: [0.64, 0.64], landing: 0.75, treads: 8, run: 0.27 },
} satisfies Record<string, Flight>
/** Middle of the iron rails inside the edge of the steps and of the landing. */
export const railIn = 0.03
export const reach = (f: Flight) => f.landing + f.treads * f.run

/** Both flights as walking floors, listed in `placedFloors` in bridgeDecks.ts. */
export const mertonFloors: Floor[] = Object.entries(flights).flatMap(([name, f]) => {
  const toMap = ([out, along]: Vec2) => onHouse(f.u + along, f.v - out)
  const top = foundation + floor,
    far = reach(f) + f.run / 2,
    way = 'merton-' + name
  const foot = terrainHeight(...toMap([far, 0]))
  return [
    plot(toMap, way, [0, f.landing], [-f.sides[0], f.sides[1]], top, 'ews'),
    plot(toMap, way, [f.landing, far], [-f.half, f.half], (out) => (out === far ? foot : top), 'ew'),
  ]
})

/**
 * Listed garden wall along Queen's Road, from north to south with the road on its
 * right. The survey of 2022 shows its top at both ends and once between them.
 */
export const gardenWall: Vec2[] = [
  [-391, -656],
  [-400.6, -646],
  [-405.3, -640.3],
  [-411.2, -632],
  [-413.9, -627.6],
  [-417, -621],
]
/** Height north and south of the ramp, and how far along the wall the ramp begins and ends. */
export const wallTop = { high: 1.84, low: 1.53, from: 32.1, to: 32.55, deep: 0.34 }

/** Plain wall that hides the yard from the lawn, from the store to the house. */
export const yardWall: Vec2[] = [onHouse(-8.74, 1), onHouse(-0.02, 0.45)]
export const yardTop = 1.82

/** The lean-to between the house and the coach house. */
export const link = { u: [-3.17, 0] as Vec2, v: [6.2, 9.68] as Vec2, low: 2.05, high: 3.25 }

const [west, east] = link.u,
  [near, far] = link.v
/** The rails on both sides of each flight, in short pieces that follow the steps. */
const railSolids = Object.entries(flights).flatMap(([name, f]) =>
  [-1, 1].flatMap((s) => {
    const at = (along: number, out: number) => onHouse(f.u + s * along, f.v - out)
    const outer = f.sides[s < 0 ? 0 : 1] - railIn,
      inner = f.half - railIn,
      edge = f.landing - railIn
    const id = `merton-${name}-rail${s}`
    return [
      ...solidLine(id + '-landing', [at(outer, 0.02), at(outer, edge)], 0.05, 0.9),
      ...(outer > inner + 0.05 ? solidLine(id + '-turn', [at(outer, edge), at(inner, edge)], 0.05, 0.9) : []),
      ...solidLine(id, [at(inner, edge), at(inner, reach(f) - 0.05)], 0.05, 0.9, 0.6),
    ]
  })
)

export const mertonSolids: Solid[] = [
  ...railSolids,
  ...solidLine('merton-garden', gardenWall, wallTop.deep, wallTop.high),
  ...solidLine('merton-yard', yardWall, 0.3, yardTop),
  solidQuad(
    'merton-link',
    [onHouse(west, near), onHouse(east, near), onHouse(east, far), onHouse(west, far)],
    link.high
  ),
]
