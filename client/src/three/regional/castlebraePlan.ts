import { terrainHeight } from '@camwalk/shared'
import type { Vec2 } from '../../geo'
import { frameAt, solidQuad, type Solid } from './solidSpans'

// The tower of Castlebrae stands on arches over the drive, so walkers go through it.
export const castlebrae = 'w137995633'
/** Front of the tower from left to right, and its depth. */
export const towerFront: [Vec2, Vec2] = [
  [-146.6, -862.7],
  [-143.8, -866.6],
]
export const tower = {
  w: 4.8,
  deep: 3.75,
  /** Thickness of the walls, and the pier beside each arch on the front and on the sides. */
  wall: 0.5,
  front: 0.78,
  side: 0.7,
  ceiling: 3.72,
  top: 11.5,
}
const at = frameAt(towerFront[0], Math.atan2(towerFront[0][1] - towerFront[1][1], towerFront[1][0] - towerFront[0][0]))

/** The walls behind the arches. The map draws the tower as part of the house. */
export const castlebraeRing = (points: Vec2[]) => points.filter((_, i) => i !== 4 && i !== 5)

const pier = (id: string, l: number, r: number, front: number, back: number): Solid =>
  solidQuad(id, [at(l, back), at(l, front), at(r, front), at(r, back)], 3.6)
const { w, deep, wall, front, side } = tower
export const castlebraeEdges: Solid[] = [
  pier('castlebrae-pier-a', 0, front, 0, -wall),
  pier('castlebrae-pier-b', w - front, w, 0, -wall),
  pier('castlebrae-pier-c', 0, wall, -wall, -side),
  pier('castlebrae-pier-d', w - wall, w, -wall, -side),
  pier('castlebrae-pier-e', 0, wall, -deep + side, -deep - 0.3),
  pier('castlebrae-pier-f', w - wall, w, -deep + side, -deep - 0.1),
]
export const castlebraeCeilings = (() => {
  const floor = terrainHeight(...at(w / 2, -deep / 2))
  return [
    {
      roof: [at(0, -deep), at(0, 0), at(w, 0), at(w, -deep)],
      low: floor + tower.ceiling - 0.1,
      high: floor + tower.top,
    },
  ]
})()
