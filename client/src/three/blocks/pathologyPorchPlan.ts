import { city, type Vec2 } from '../../geo'
import { boundarySpan } from '../regional/boundarySpan'

// The two entrance piers are clear of the mapped D017-A step axis.
// As in facadeRing, join edges 2 and 3 across the door node.
export const porchPost = { x: 1.267, z: 0.78, foot: 0.36 }
const points = city.buildings.find((b) => b.id === 'w28364196')!.points
const [a, b] = [points[2], points[4]]
const dx = b[0] - a[0],
  dz = b[1] - a[1],
  length = Math.hypot(dx, dz)
const at = (u: number): Vec2 => [
  (a[0] + b[0]) / 2 + (u * dx - porchPost.z * dz) / length,
  (a[1] + b[1]) / 2 + (u * dz + porchPost.z * dx) / length,
]
export const pathologyColumns = [-1, 1].map((side) => {
  const x = side * porchPost.x
  return {
    ...boundarySpan(at(x - porchPost.foot / 2), at(x + porchPost.foot / 2), 'square'),
    id: 'w28364196-column-' + (side < 0 ? 'north' : 'south'),
    height: 3.4,
  }
})
