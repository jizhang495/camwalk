import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'

// River Lane w1570733956. Metres along the two straights either side of
// The Mallards w3875518, then to the right, using the December 2026 map.
function straight([x, z]: Vec2, [a, b]: Vec2) {
  const length = Math.hypot(a - x, b - z),
    dx = (a - x) / length,
    dz = (b - z) / length
  return (s: number, r: number): Vec2 => [x + s * dx - r * dz, z + s * dz + r * dx]
}
const entrance: Vec2 = [1629.7, -788.9]
export const north = straight([1615.4, -814.2], entrance)
export const south = straight(entrance, [1689.2, -710.2])

// October 2024. Rounded shrubs on the lawns beside the brick blocks and
// a dark fence opposite. Estimate the groups, sizes and timber return.
// https://www.google.com/maps/@?api=1&map_action=pano&pano=wHPxBXfpql3cnCV_kDM1xQ&heading=150.55&pitch=-6.30&fov=90
export const shrubs: [centre: Vec2, width: number, height: number, tint: string][] = [
  [north(9.8, -6.01), 1.72, 1.28, '#6b7b40'],
  [north(11.94, -6.38), 2.2, 1.65, '#516c38'],
  [north(14.1, -6.22), 1.9, 1.36, '#647a41'],
  [north(15.88, -6.78), 1.45, 1.11, '#788446'],
  [north(18.63, -6.54), 2.26, 1.57, '#526935'],
  [north(20.69, -6.08), 1.8, 1.36, '#607d43'],
  [north(22.41, -6.55), 1.44, 1.03, '#728242'],
  // Beyond the private drive, clear of the return to w136009687.
  [south(6.3, -6.63), 1.7, 1.2, '#738445'],
  [south(8.33, -6.36), 2.14, 1.52, '#546c3a'],
  [south(10.58, -6.82), 1.94, 1.42, '#647d44'],
]

export default {
  bounds: [1612, -810, 1645, -774],
  // Stop short of the paved frontage at w67560332.
  walls: [['boards', [north(19.55, 6.68), north(19.3, 4.75), north(3.35, 4.75)], 0.1, 1.64]],
  solids: shrubs.map(([[x, z], width, height], i): NonNullable<PlacePlan['solids']>[number] => {
    const r = width * 0.31
    return [
      'shrub-' + i,
      [
        [x - r, z - r],
        [x - r, z + r],
        [x + r, z + r],
        [x + r, z - r],
      ],
      height,
    ]
  }),
} satisfies PlacePlan
