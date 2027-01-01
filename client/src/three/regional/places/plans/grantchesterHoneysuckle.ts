import { avenueTree, stem } from '../../avenuePlan'
import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { bushes, guards, offset, parked, type Yard } from '../../yardPlan'

// Grantchester, south to north from the eastern corner of No. 38.
// The gate and large hedge are in the lead photograph of the 2014 sale.
// AccessAble's High Street to Mill Way walk on 24 August 2022, photos
// 2–10, shows spaced pickets and several smaller openings farther north.
// https://www.accessable.co.uk/cambridgeshire/cambridgeshire-county-council/access-guides/grantchester
export const yaw = Math.atan2(19.4, -2.5)
export const row = frameAt([-1551.2, 2727.7], yaw)
export const wing = [row(-3.32, -7.16), row(0.12, -7.16), row(0.12, -0.89), row(-3.32, -0.89)] as const

// Front gardens are private. The pavement stays outside the gates, with
// the independent drive w1256896951 and the footpath to its south clear.
export const wickets = [
  { left: -1.99, right: -0.88, door: 1.17, top: 0.91 },
  { left: 10.97, right: 12.03, door: 11.46, top: 1.12 },
  { left: 17.49, right: 18.56, door: 18.01, top: 0.98 },
]
export const front = (u: number) => row(u, 7.14 - 0.009 * u)
export const pickets = [
  [5.87, 10.97],
  [12.03, 17.49],
  [18.56, 19.67],
] as const
const side = (u: number) => [row(u, -0.12), row(u, 4.64), front(u)]
const end = [front(-14.11), front(-8.5), front(-4.21), front(wickets[0].left)]
// The parked row beside No. 38 appears in the cottage photograph, in
// Geograph 6472385 (13 May 2020) and in the council walk. Positions are
// illustrative. On w48654407 segment 6 leave a break at the wicket, the
// drive to the south and the whole raised footway clear.
const space = (s: number) =>
  offset(
    [
      [-1535.6, 2737.3],
      [-1542, 2690.7],
    ],
    s,
    -1.96
  )
export const gardens: Yard = {
  edges: [
    { kind: 'leaves', line: end, height: 2.23, depth: 1.14, tint: '#697b48', sprays: 3.5 },
    // The hedge dips below the lower casement on the north side of the wicket.
    {
      kind: 'leaves',
      line: [front(wickets[0].right), front(-0.21)],
      height: 1.77,
      depth: 0.91,
      tint: '#75864d',
      sprays: 2.8,
    },
    {
      kind: 'leaves',
      line: [front(-0.21), front(1.44)],
      height: 0.76,
      depth: 0.82,
      tint: '#7f8e53',
      sprays: 1.9,
    },
    {
      kind: 'leaves',
      line: [front(1.44), front(2.34)],
      height: 1.51,
      depth: 0.91,
      tint: '#79874a',
      sprays: 2.7,
    },
    {
      kind: 'leaves',
      line: [front(2.34), front(5.87)],
      height: 2.06,
      depth: 1.08,
      tint: '#76864d',
      sprays: 3.3,
    },
    {
      kind: 'privet',
      line: [row(-14.11, -3.17), row(-14.11, 4.32), end[0]],
      height: 1.87,
      depth: 0.76,
      tint: '#5d713f',
    },
    {
      kind: 'leaves',
      line: [row(-3.41, -0.81), row(-3.58, 2.41), front(-4.21)],
      height: 1.47,
      depth: 0.74,
      tint: '#78874b',
    },
    { kind: 'hedge', line: side(6.7), height: 1.24, depth: 0.66, tint: '#71814c' },
    { kind: 'palings', line: side(12.86), height: 1.25, tint: '#807259' },
    {
      kind: 'hedge',
      line: [front(19.67), row(23.11, 6.82), row(27, 6.73)],
      height: 1.68,
      depth: 0.85,
      tint: '#5d7643',
    },
    { kind: 'palings', line: side(19.67), height: 1.43, tint: '#6d6456' },
    { kind: 'leaves', line: [row(7.21, 6.39), row(9.89, 6.37)], height: 1.43, depth: 0.81, tint: '#809155' },
    { kind: 'leaves', line: [row(13.02, 6.47), row(15.66, 6.38)], height: 1.59, depth: 0.75, tint: '#879558' },
  ],
  cars: [
    parked(space(4.68), space(5.68), 4),
    parked(space(11.58), space(10.58), 3, 0.94),
    parked(space(17.62), space(18.62), 0, 0.97),
  ],
  shrubs: [
    [...row(0.65, 6.15), 0.68, '#859a54'],
    [...row(3.71, 4.91), 1.28, '#8b9858'],
    [...row(5.67, 5.85), 1.97, '#647743'],
    [...row(7.82, 2.03), 1.18, '#89975b'],
    [...row(9.02, 5.97), 1.45, '#8a9954'],
    [...row(14.22, 5.64), 1.74, '#728949'],
    [...row(16.68, 6.51), 0.92, '#857a51'],
    [...row(-11.27, 5.96), 1.92, '#7a914c'],
  ],
  paving: wickets.map(({ left, right, door }) => ({
    ring: [front(left), front(right), row(door + 0.47, -0.26), row(door - 0.47, -0.26)],
    finish: 'aggregate:#9b8d77',
    y: 0.011,
  })),
}

// EA TL4055 first returns, 2022. The northern pair overhangs the road
// in John Sutton's view of 13 May 2020, Geograph 6472385. Place each
// trunk in the garden behind the pavement. Widths and species estimated.
export const shade = [
  avenueTree([-1548.25, 2700.34], 16.6, 9.38, 'forked'),
  avenueTree([-1546.92, 2706.58], 14.3, 8.61, 'forked'),
  avenueTree([-1544.34, 2736.85], 12.8, 10.51, 'forked'),
  // Smaller crown in front of the yellow wing, left of the wicket.
  avenueTree(row(-4.33, 4.73), 6.58, 5.5, 'forked'),
]
const yard = guards(gardens)
type Wall = NonNullable<PlacePlan['walls']>[number]
type Solid = NonNullable<PlacePlan['solids']>[number]
export default {
  bounds: [-1555, 2695, -1536, 2743],
  homes: ['w201277397', 'w201277398', 'w201277399', 'w179316465'],
  walls: [
    ...yard.walls,
    ...wickets.map(({ left, right, top }, i): Wall => ['wicket-' + i, [front(left), front(right)], 0.093, top]),
    ...pickets.map(([a, b], i): Wall => ['rail-' + i, [front(a), front(b)], 0.102, 1.31]),
  ],
  solids: [
    ...yard.solids,
    ...bushes(gardens),
    ...shade.map((tree, i): Solid => ['shade-' + i, stem(tree), tree.h]),
    ['south-wing', [...wing], 7.48],
  ],
} satisfies PlacePlan
