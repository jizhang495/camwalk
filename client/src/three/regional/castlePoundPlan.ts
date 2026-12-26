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

export const poundRings: [string, Vec2[]][] = ironAt ? [[ironHall.id, ironRing]] : []
export const poundSolids: Solid[] = [...(corner ? missionSteps(corner) : []), ...(ironAt ? ironSteps(ironAt) : [])]
