import type { Vec2 } from '../../geo'
import { region } from '../../geo/region'
import { yawOf } from '../roadPlan'
import { frameAt, solidBox, type Frame, type Solid } from './solidSpans'

// Porches, steps and rails of the buildings round Pound Hill and St Peter's Street, for the
// painters in blocks/ and for walkers. Metres along one mapped wall from its left end as
// seen from outside, then out of it.
const ringOf = (id: string) => region.buildings.find((b) => b.id === id)?.points ?? []
/** Frame of one wall of a building, or nothing if the map has changed. */
export function wallOf(id: string, edge: number, corners: number): Frame | undefined {
  const ring = ringOf(id)
  if (ring.length !== corners) return
  return frameAt(ring[edge], yawOf(ring[edge], ring[(edge + 1) % corners]))
}

/** Castle End Mission: level above the sea of its drawing, and the steps at the corner door. */
export const missionLevel = 10.2
export const missionDoor = {
  sill: 0.35,
  rise: 0.15,
  /** Left end of the upper step from the middle of the door, and how far each step comes out. */
  left: 1.05,
  steps: [0.34, 0.66, 0.98],
  pier: { from: 0.95, to: 1.78, out: 1.02, top: 0.5 },
  rail: 0.84,
}
const corner = wallOf('w146205315', 2, 7)
const missionSteps = (at: Frame): Solid[] => {
  const { left, steps, pier } = missionDoor,
    middle = 4.25 / 2
  return [
    solidBox('mission-steps', at, middle + (pier.from - left - 0.45) / 2, steps[2] / 2, pier.from + left + 0.45, steps[2], 1),
    solidBox('mission-pier', at, middle + (pier.from + pier.to) / 2, pier.out / 2, pier.to - pier.from, pier.out, 1),
  ]
}

/** The iron hall. Its porch is narrower than the map shows. */
export const ironHall = {
  id: 'w192248560',
  level: 9.9,
  porch: { from: 3.28, to: 4.97, out: 1.02 },
  steps: 0.62,
}
const iron = ringOf(ironHall.id),
  ironAt = wallOf(ironHall.id, 0, 8)
export const ironRing: Vec2[] = ironAt
  ? [
      iron[0],
      ironAt(ironHall.porch.from, -0.12),
      ironAt(ironHall.porch.from, ironHall.porch.out),
      ironAt(ironHall.porch.to, ironHall.porch.out),
      ironAt(ironHall.porch.to, -0.18),
      ...iron.slice(5),
    ]
  : iron
const ironSteps = (at: Frame): Solid[] => {
  const { from, to, out } = ironHall.porch
  return [solidBox('iron-hall-steps', at, (from + to) / 2, out + ironHall.steps / 2, to - from - 0.1, ironHall.steps, 1)]
}

/** Low walls before Nos. 6 to 9 Haymarket Road, in line with those of the first five houses. */
export const frontGarden: { id: string; edge: number; out: number; walls: Vec2[]; step: Vec2 }[] = [
  { id: 'w147549440', edge: 1, out: 1.32, walls: [[2.35, 5.93]], step: [1.33, 2.37] },
  { id: 'w147549442', edge: 3, out: 1.32, walls: [[0.02, 3.75]], step: [3.89, 4.83] },
  { id: 'w147549445', edge: 1, out: 1.32, walls: [[1.1, 5.45]], step: [0, 0.94] },
  { id: 'w147549438', edge: 3, out: 1.32, walls: [[0.02, 3.35]], step: [3.5, 4.5] },
]
const gardenSolids = frontGarden.flatMap(({ id, edge, out, walls }): Solid[] => {
  const at = wallOf(id, edge, 6)
  return at ? walls.map(([l, r], i) => solidBox(`${id}-front-${i}`, at, (l + r) / 2, out, r - l, 0.26, 0.6)) : []
})

export const poundRings: [string, Vec2[]][] = ironAt ? [[ironHall.id, ironRing]] : []
export const poundSolids: Solid[] = [...(corner ? missionSteps(corner) : []), ...(ironAt ? ironSteps(ironAt) : []), ...gardenSolids]
