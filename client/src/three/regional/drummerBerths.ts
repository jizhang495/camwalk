import type { Vec2 } from '../../geo'
import { boxAt } from './laidStreet'
import type { PlacePlan } from './places'

// Drummer Street, N Chadwick, 3 October 2020. https://www.geograph.org.uk/photo/6922945
// Two illustrative layovers. Keep the first hatch, intervening stand and
// far turning area open. Local +Z is the nose and +X the passenger doors.
// In the station frame the front kerbside corners, including mirrors,
// are 0.35 m off the kerb at s22.425 and s34.725. The angle of 33° from
// −s towards +r keeps the rear corners over 2 m from the w3986786 axis.
const decker = { length: 10.5, width: 2.55, height: 4.2, yaw: 1.578589 }
export type DrummerBerth = typeof decker & { centre: Vec2; variant: 'blue' | 'teal' }
export const drummerBerths: DrummerBerth[] = [
  { ...decker, centre: [453.077, -140.819], variant: 'blue' },
  { ...decker, centre: [442.776, -147.541], variant: 'teal' },
]

// Reserve the full width across the mirrors on the same axes as the bodies.
export const drummerBusGuards: NonNullable<PlacePlan['solids']> = drummerBerths.map(
  ({ centre, yaw, width, length, height }, i) => [
    'bus-' + i,
    boxAt(centre, yaw, width + 2 * 0.125, length),
    height,
  ]
)
