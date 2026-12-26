import type { Vec2 } from '../../../../geo'
import { onHouse } from '../../mertonPlan'
import type { PlacePlan } from '../../places'
import { plot } from '../../yardPlan'

// Front gardens of 32 to 38 Northampton Street, and the garden and drive of Merton
// House behind its listed wall. The painter in places/mertonGarden.ts lists the
// photographs.
//
// The line of the front wall and the trees come from the Environment Agency 1 m
// height survey of 2022, to about half a metre. The real gardens lie up to 1.1 m
// below the street, but the ground of the map is level here. Crown widths in the
// wood, and every genus but birch, are estimates.

/** Metres along the front of 32 to 38 from the west corner of 38, then towards the street. */
export const range = (s: number, out: number): Vec2 => [
  -380.6 + 0.7798 * s - 0.6258 * out,
  -655.8 - 0.6258 * s - 0.7798 * out,
]
/** Metres along the back of 32 to 36 from the east corner, then into the garden. */
export const rear = (s: number, back: number): Vec2 => [
  -350.2 - 0.7764 * s + 0.6303 * back,
  -667.3 + 0.6303 * s + 0.7764 * back,
]

/** Plain wall before 37 and 38, with an opening beside the corner of the house. */
export const whiteWall: Vec2[] = [range(-0.95, 1.65), range(-2.3, 7.3), range(8.6, 7)]
/** Wall with hoop railings before 32 to 36, up to the small gate beside the screen wall. */
export const pinkWall: Vec2[] = [
  range(8.6, 7),
  range(10.2, 6.35),
  range(20, 5.7),
  range(26, 3.85),
  range(28.5, 3.2),
]
export const gateHinge = range(28.62, 3.1)
export const gateTip = range(28.35, 2.2)
/** Ivy over a low wall between 36 and 37. It leaves the path along the houses open. */
export const ivyWall: Vec2[] = [range(9.05, 1.75), range(9.05, 6.5)]

/** Low hedges behind the yards of 32 to 36, open opposite each back door. */
export const backHedges: Vec2[][] = [
  [0.6, 5.8],
  [7.6, 9.8],
  [11.6, 17.6],
  [19.4, 21.4],
].map(([from, to]) => [rear(from, 2.7), rear(to, 2.7)])
export const thicketLine: Vec2[] = [
  [-350.4, -678.5],
  [-353.2, -677.4],
  [-356.7, -676.2],
]

/** Large shrubs with their width in metres: beside the porch, then the mass on the lawn to the east. */
export const shrubs: [x: number, z: number, size: number, tint: string][] = [
  [...onHouse(18.6, -1.7), 2.1, '#3f5a38'],
  [...onHouse(20.4, -0.6), 2.5, '#38512f'],
  [...onHouse(20.9, 1.7), 2.3, '#435e3b'],
  [-356.4, -644, 2.5, '#5b7743'],
  [-358.6, -645.6, 2.9, '#4f6b3c'],
  [-360.6, -646.6, 2.3, '#65804a'],
  [-360, -640.2, 2.4, '#5b7743'],
]

/** Bed of tall plants beside the front of Merton House, up to the yard wall north of its corner. */
export const bed: Vec2[] = [
  [-7.4, 0.3],
  [-7.4, -2.4],
  [3.4, -2.4],
  [3.4, -0.9],
  [-0.3, -0.9],
  [-0.1, 0.5],
]
const inBed = (l: number, r: number, from: number, to: number) =>
  [
    [l, from],
    [r, from],
    [r, to],
    [l, to],
  ].map(([u, v]) => onHouse(u, v)) as [Vec2, Vec2, Vec2, Vec2]
/** Leggy roses in an uneven row behind the hoops, with their height. */
export const roses: [at: Vec2, h: number][] = Array.from({ length: 22 }, (_, i) => {
  const u = 10.1 + i * 0.77 + 0.2 * Math.sin(i * 4.1),
    line = u < 20 ? 5.75 - (u - 10) * 0.075 : 5 - (u - 20) * 0.29
  return [range(u, line - 0.3 * ((i * 5) % 3) - 0.25), 0.75 + ((i * 7) % 5) * 0.09]
})

const plan: PlacePlan = {
  bounds: [-420, -681, -347, -617],
  trees: [
    // Birches inside the listed wall and beside the drive, fitted to the views of
    // 2026 and 2021, the small leaning tree, and the large crown over the east end
    // of number 32. The mapped tree at (-396.1, -635.1) stands for a third birch.
    [-404.6, -637.6, 11, 5.6, 'Betula'],
    [-389.3, -643.2, 10, 5.6, 'Betula'],
    [...onHouse(-1.8, -3.4), 4.4, 3.4],
    [-353.5, -674.6, 14, 12],
    [-381.5, -652.9, 10.4, 4],
    // South of Merton House.
    [-397, -623.2, 11.6, 6],
    [-401, -616.5, 9, 5],
    [-395.8, -618, 8.5, 4.5],
    [-389.5, -615.5, 7.6, 4.5],
    [-397.5, -610.4, 15.2, 7.5],
    [-411, -613, 10.5, 6],
    [-420.4, -612.4, 9.7, 7.5],
    // The wood between the houses and the Scholars' Garden.
    [-346.5, -642, 8.8, 7.5],
    [-347, -634, 13.6, 6.5],
    [-349.5, -653.5, 8.1, 5],
    [-346, -660, 6.5, 4.5],
    [-345, -616, 13.9, 10],
    [-356, -611, 12.9, 6.5],
    [-363.2, -610, 9.2, 7.5],
    [-371.5, -607.5, 10.8, 5],
    [-377.2, -607.2, 14.9, 7.5],
    [-350, -602.5, 5.4, 4.5],
    [-348, -571.4, 14.2, 6],
    [-355.5, -573.4, 10.6, 5],
    [-363, -575.5, 14.5, 6.5],
    [-372, -576.8, 12.4, 6],
    [-379.8, -578.6, 14.2, 6.5],
    [-387.5, -581, 12.2, 5.5],
    [-389.5, -589, 6.6, 5],
    [-402, -585.5, 10, 5.5],
  ],
  walls: [
    ['white', whiteWall, 0.26, 0.8],
    ['pink', pinkWall, 0.26, 1.2],
    ['front-gate', [gateHinge, gateTip], 0.08, 1.15],
    ['ivy', ivyWall, 0.6, 1.15],
    ...backHedges.map((line, i): NonNullable<PlacePlan['walls']>[number] => ['back-' + i, line, 0.55, 1.15]),
    // Its leaves stand out round the line, up to the screen wall.
    ['thicket', [...thicketLine, [-357.1, -676.05]], 1.25, 2.3],
  ],
  solids: [
    ...shrubs.map(([x, z, size], i): NonNullable<PlacePlan['solids']>[number] => [
      'shrub-' + i,
      plot([x, z], 0, 0.6 * size, 0.6 * size),
      size,
    ]),
    ...roses.map(([at, h], i): NonNullable<PlacePlan['solids']>[number] => [
      'rose-' + i,
      plot(at, 0, 0.45, 0.45),
      h,
    ]),
    // The paved edge along the front stays open beside the bed.
    ['bed-north', inBed(bed[0][0] + 0.1, bed[4][0], bed[1][1] + 0.1, 0.35), 1],
    ['bed-front', inBed(bed[4][0], bed[2][0], bed[2][1] + 0.1, bed[3][1]), 1],
  ],
}
export default plan
