import type { Vec2 } from '../../geo'
import { frameAt, solidBox, solidQuad } from './solidSpans'

// Plan of the Chapel of St John's College in its own frame: U runs east along
// the axis from the east side of the tower, V to the south. The surveyed outline
// leaves out the stair turret and the porch in the corner of First Court. Both
// follow Diliff's view of 2014. Nothing here draws, so navigation can read it.
export const chapelOrigin: Vec2 = [1.397, -481.954]
export const chapelYaw = (-28.05 * Math.PI) / 180
export const chapelAt = frameAt(chapelOrigin, chapelYaw)

/** Outer faces of the walls. */
export const plan = {
  /** Half the width of the nave and the middle of the round end. */
  half: 6.5,
  apse: 38.1,
  west: -11.6,
  south: { front: 12.9, east: -0.35 },
  north: { front: -11.0, east: -0.5 },
  organ: { west: 21.15, east: 32, front: -10.7 },
  buttresses: [5.87, 11.35, 16.6, 21.9, 27.3, 32.85],
}
export const turret = { u: -0.75, v: 12.4, foot: 1.55, shaft: 1.36 }
export const porch = { east: 1.8, south: 11.1, north: 6.9 }

const t = turret.foot + 0.12,
  cut = t * Math.tan(Math.PI / 8)
export const chapelEdges = [
  solidBox('w158913949-turret', chapelAt, turret.u, turret.v, 2 * t, 2 * cut, 27),
  solidQuad(
    'w158913949-stair',
    [
      chapelAt(turret.u - cut, turret.v - t),
      chapelAt(turret.u + cut, turret.v - t),
      chapelAt(turret.u + cut, turret.v + t),
      chapelAt(turret.u - cut, turret.v + t),
    ],
    27
  ),
  // The doorway stays closed, so the porch is one block up to its steps.
  solidBox(
    'w158913949-porch',
    chapelAt,
    (porch.east - 0.55) / 2,
    (porch.south + porch.north) / 2,
    porch.east + 0.55,
    porch.south - porch.north,
    5
  ),
]
