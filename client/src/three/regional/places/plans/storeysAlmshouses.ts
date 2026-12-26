import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'

// Front edges of the mapped ranges, in street view order. Only the
// projecting porch cheeks are solid. Preserve the gap for both doors.
export const ranges = [
  {
    id: 'w147985064',
    edge: 2,
    left: [-471.7, -980],
    right: [-485.6, -943.3],
    pairs: 3,
    eaves: 7.2,
    ridge: 9.2,
  },
  {
    id: 'w147985066',
    edge: 1,
    left: [-425.3, -986.7],
    right: [-454.1, -1020.7],
    pairs: 4,
    eaves: 6,
    ridge: 7.9,
  },
]
export const pier = 1.39
export const width = 0.34
export const reach = 0.93
const solids: NonNullable<PlacePlan['solids']> = []
for (const {
  left: [x, z],
  right: [a, b],
  id,
  pairs,
} of ranges) {
  const span = Math.hypot(a - x, b - z)
  const at = (u: number, v: number): Vec2 => [
    x + ((a - x) * u - (b - z) * v) / span,
    z + ((b - z) * u + (a - x) * v) / span,
  ]
  for (let i = 0; i < pairs; i++)
    for (const s of [-1, 1]) {
      const centre = (span * (i + 0.5)) / pairs + s * pier
      const l = centre - width / 2,
        r = centre + width / 2
      solids.push([
        `${id}-porch-${i}-${s === 1 ? 'right' : 'left'}`,
        [at(l, 0), at(l, reach), at(r, reach), at(r, 0)],
        2.48,
      ])
    }
}
export default { homes: [...ranges.map((r) => r.id), 'w192259387'], solids } satisfies PlacePlan
