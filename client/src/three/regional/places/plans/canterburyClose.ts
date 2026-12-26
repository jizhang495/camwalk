import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'

// Metres along the first segment of w4076094 from Canterbury Street,
// then metres to the right of the centre of the 4.8 m carriageway.
const c = 0.80946689,
  s = 0.58716553
export const at = (u: number, v: number): Vec2 => [-599.2 + c * u - s * v, -1482.3 + s * u + c * v]

// September 2012. Buff flanks, grass by the kerbs and paired yellow
// lines giving way to a marked bay on the left.
// https://www.google.com/maps/@?api=1&map_action=pano&pano=EL0yCKyxsmcZMV7SzpGqeg&heading=125.97&pitch=-6.30&fov=90
// Environment Agency first returns less terrain, TL4055, 11 Dec 2019.
// Between 18 and 27 m the garden edges rise intermittently around -7 m
// and more continuously at +4 to +6 m. Estimate brick returns from
// w161768116 and w161768114. The survey includes planting, so keep
// the caps below the higher returns and leave both gable ends open.
// https://environment.data.gov.uk/dataset/df4e3ec3-315e-48aa-aaaf-b5ae74d7b2bb
// https://environment.data.gov.uk/dataset/13787b9a-26a4-4775-8523-806d13af58fc
const walls: NonNullable<PlacePlan['walls']> = [
  ['north', [at(16.96, -7.04), at(16.96, -6.23), at(26.55, -6.47), at(26.55, -8.64)], 0.3, 1.48],
  ['south', [at(16.12, 5.63), at(16.12, 4.7), at(27.24, 4.7), at(27.24, 6.98)], 0.3, 1.83],
]

export default {
  bounds: [-597, -1482, -571, -1459],
  walls,
} satisfies PlacePlan
