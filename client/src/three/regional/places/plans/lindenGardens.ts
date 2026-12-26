import type { PlacePlan } from '../../places'

// Linden Close, looking east in October 2024. Taller shrubs behind
// the palings, small garden crowns and a taller group at the green.
// https://www.google.com/maps/@?api=1&map_action=pano&pano=Zaa4Ek_-8_9egpTB6OC6fw&heading=102.28&pitch=-6.30&fov=90
// EA 1 m TL4055, P_10771 on 11 December 2019. Open returns in the
// front plots suggest heights of 2–5 m. Estimate individual plants,
// tints and stems within those patches, away from gates and drives.
// https://environment.data.gov.uk/dataset/df4e3ec3-315e-48aa-aaaf-b5ae74d7b2bb
// https://environment.data.gov.uk/dataset/9ba4d5ac-d596-445a-9056-dae3ddec0178
// https://environment.data.gov.uk/dataset/13787b9a-26a4-4775-8523-806d13af58fc
export const shrubs: [x: number, z: number, width: number, height: number, tint: string][] = [
  [-359, -1502.85, 2.1, 2.8, '#557046'],
  [-351.7, -1500.75, 1.08, 1.8, '#7a8649'],
  [-340.7, -1497.4, 2.24, 2.25, '#607d47'],
  [-332.4, -1494, 2.15, 2.4, '#507049'],
  [-329.55, -1512.2, 1.4, 1.44, '#618244'],
  [-328.85, -1494.35, 1.45, 2.3, '#617b3e'],
  [-326, -1513.35, 1.4, 1.65, '#76864d'],
  [-325.65, -1511.42, 1.85, 2.3, '#48694b'],
  [-312.75, -1509, 1.62, 1.7, '#73854d'],
]

export default {
  bounds: [-361, -1515, -311, -1492],
  trees: [
    [-363.4, -1503.3, 4.8, 2.9],
    [-344.45, -1498.6, 4.2, 3.1],
    [-329.2, -1514.8, 3.85, 3],
    [-328.2, -1496.85, 4.9, 2.4],
    // Peaks of 18 and 16 m between the paths. Trim the spreads and
    // place the eastern stem on the green side of its measured crown.
    [-295.4, -1516.7, 17.5, 7.8],
    [-283.65, -1512.4, 15.5, 6.4],
  ],
  // Guard the woody centre and leave the outer sprays soft.
  walls: shrubs.map(([x, z, width, height], i) => {
    const r = width / 4
    return [
      'shrub-' + i,
      [
        [x - r, z],
        [x + r, z],
      ],
      2 * r,
      height,
    ]
  }),
} satisfies PlacePlan
