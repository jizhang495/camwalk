import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { plot } from '../../yardPlan'

// Christ's Pieces w147488008, towards the Diana Memorial Garden w1039574068.
// N Chadwick, 28 July 2023, https://www.geograph.org.uk/photo/7866473
// The 1 m EA last returns on TL4555 locate the beds, but don't resolve
// the ironwork. Estimate one open arch across the photographed approach.
// The other arms of the ring and the path through its middle stay open.
const along = Math.atan2(33.3, 37.4)
export const arch: Vec2 = [488.4, -245.07]
export const yaw = along - Math.PI / 2
export const span = 1.4
export const depth = 0.64
export const bin: Vec2 = [454.2, -217]

// The leaning tree at the edge of the long grass and the broad crown on
// the far side of w37779395 get their own forks and leaf colours. Keep
// their trunks out of the general tree list to avoid a second crown.
export const leaning: Vec2 = [439.8, -231.3]
export const lean: Vec2 = [1.65, 1.4]
export const shade: Vec2 = [466.1, -211.2]

const solids: NonNullable<PlacePlan['solids']> = [
  ['bin', plot(bin, 0, 0.59, 0.59), 0.88],
  // Include the first metre of horizontal reach up to head height.
  [
    'leaning',
    plot([leaning[0] + lean[0] / 4, leaning[1] + lean[1] / 4], -Math.atan2(lean[1], lean[0]), 1.56, 0.5),
    2.2,
  ],
  ['shade', plot(shade, 0, 0.78, 0.78), 3.4],
]
for (const s of [-1, 1]) {
  const at: Vec2 = [arch[0] + s * span * Math.cos(yaw), arch[1] - s * span * Math.sin(yaw)]
  solids.push(['arch-' + s, plot(at, yaw, 0.15, depth + 0.06), 2.1])
}

export default {
  bounds: [432, -262, 506, -198],
  // Leaf-off crown peaks east of the lawn. Summer spreads are estimates.
  // The trees by the courts themselves already belong to miltonsWalk.
  trees: [
    [437, -239.7, 22.3, 15.5],
    [460.7, -270.9, 11, 10],
    [518.2, -252.2, 15.8, 17.8],
    [527.5, -295, 11.6, 11.1],
    [528.7, -235.9, 24.7, 16.4],
    [532, -242.8, 21.4, 14.3],
    [535.2, -250.7, 13.1, 9.8],
    [540.8, -270.6, 13.9, 13.5],
    [544.4, -258.5, 22.6, 15.2],
    [546.6, -265.4, 24.2, 15.9],
  ],
  solids,
} satisfies PlacePlan
