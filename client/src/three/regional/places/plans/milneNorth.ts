import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'

// The frames follow the front of w1463172889 on Milne and the garden
// side of w1302322160 off Ayrton. Positive depth points towards the road
// and into the common lawn respectively, away from the houses.
export const milne = frameAt([-2185.7, -2221.4], Math.atan2(-3, 3.8))
export const garden = frameAt([-2056.7, -2184.7], Math.atan2(-4, -3.2))

// The contractor's views 28–30 show short timber returns between the
// patios and longer divisions on the outer boundary. Estimate their
// depths from the road and service lane, following each footprint step.
// https://bennettconstruction.co.uk/projects/prc-residential/project-present-made-of-eddington
export const boards: Vec2[][] = []
for (const [u, start] of [
  [76.65, 33.54],
  [81.5, 33.48],
  [88.35, 31.94],
  [95.12, 32.46],
  [101.92, 31.95],
  [108.7, 32.45],
  [115.5, 31.94],
  [122.3, 32.44],
  [129.06, 31.94],
  [135.85, 33.47],
  [140.85, 33.47],
  [145.66, 33.46],
])
  boards.push([milne(u, start), milne(u, 39.48)])

for (const [v, start] of [
  [1.28, 214.1],
  [8.31, 213.6],
  [15.32, 214.1],
  [22.34, 213.6],
  [29.4, 214.1],
  [33.43, 213.24],
  [40.41, 212.66],
  [47.43, 213.24],
  [54.51, 212.66],
  [61.53, 213.24],
  [66.52, 213.24],
  [71.33, 213.24],
])
  boards.push([milne(start, -v), milne(222.48, -v)])
boards.push([milne(222.48, -1.28), milne(222.48, -71.33)])

// The shared garden has low gates between fine slatted screens. Keep
// the central lawn continuous up to the east–west footpath w1360908053.
// https://www.apachecapital.co.uk/apache-capital-and-nuveen-real-estate-refinance-the-uks-first-purpose-built-single-family-development/
export const screens = [
  ...[
    [5.16, 0.5],
    [10.33, 0.48],
    [15.5, -0.23],
    [20.67, 0.36],
  ].map(([u, v]) => [garden(u, v), garden(u, 5.21)]),
  ...[
    [6.96, 18.63],
    [12.1, 17.85],
    [17.21, 17.85],
    [22.43, 18.17],
  ].map(([u, v]) => [garden(u, v), garden(u, 13.52)]),
]
export const gate = [garden(4.48, 6.28), garden(5.68, 6.28)]

// The planted strip runs on the road side of w906215730. Retain space
// for crossings w1458822979–82, the two junctions and the lighting columns.
// https://www.presentmade.com/neighbourhoods/eddington
export const beds = [
  [31.2, 48.9],
  [53.6, 74.9],
  [92.8, 104.9],
  [110.4, 136.9],
]
export const privet = beds.map(([a, b]) => [milne(a, 7.14), milne(b, 7.14)])
type Wall = NonNullable<PlacePlan['walls']>[number]
type Tree = NonNullable<PlacePlan['trees']>[number]

export default {
  bounds: [-2212, -2311, -1966, -2083],
  walls: [
    ...boards.map((line, i): Wall => ['board-' + i, line, 0.1, 1.72]),
    ...screens.map((line, i): Wall => ['screen-' + i, line, 0.091, 1.81]),
    ['gate', gate, 0.07, 1.12],
    ...privet.map((line, i): Wall => ['privet-' + i, line, 0.46, 0.94]),
  ],
  trees: [
    ...[33.9, 44.6, 57.2, 69.8, 98.4, 114.9, 126.4, 134.4].map(
      (u): Tree => [...milne(u, 6.58), 6.25, 3.79, 'Tilia']
    ),
    ...[3.33, 8.97, 14.68, 19.16, 24.1].map(
      (u, i): Tree => [...garden(u, 5.74), i === 0 ? 2.91 : 3.42, 0.82, 'Carpinus']
    ),
  ],
} satisfies PlacePlan
