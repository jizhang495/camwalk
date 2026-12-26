import type { PlacePlan } from '../../places'
import { guards, type Edge, type Yard } from '../../yardPlan'
import { rosa, rosaPoint } from '../../yorkMarksPlan'
import { trunks } from '../../yorkPlanting'

// Ground on both sides of the north end of York Street: the gardens of Rosa Terrace as far as Abbey
// Court, planting behind 94 to 127, and the corner beside 118.
//
// The two trees, the brick pier and the boards beside 118: https://www.geograph.org.uk/photo/6334514
// (John Sutton, 2 December 2019). The trees stand to within 2 m and their kind was not named.
// The hedge along Abbey Court and all other plants are read from the Environment Agency 1 m height
// survey of 11 December 2019, moved by 1.3 m and 2.2 m as in yorkGardens.ts.
// Estimates: the fences between the gardens, which carry on the party walls.
const boards = '#7d6c56'

/** Party lines behind Rosa Terrace. Each begins at the rooms which stand across it or beside it. */
const starts = [7.5, 11.1, 7.5, 11.1, 7.5, 12.1, 9.3, 9.3]
const gardens: Edge[] = starts.map((from, i) => ({
  kind: 'board',
  line: [rosaPoint((i + 1) * rosa.home, from), rosaPoint((i + 1) * rosa.home, 23.9)],
  height: 1.65,
  tint: i % 3 ? boards : '#8a7558',
}))

export const yard: Yard = {
  edges: [
    ...gardens,
    { kind: 'board', line: [rosaPoint(38.75, 9.3), rosaPoint(38.75, 16)], height: 1.8, tint: boards },
    {
      kind: 'hedge',
      line: [rosaPoint(-0.6, 24.3), rosaPoint(18, 24.4), rosaPoint(37.3, 24.3)],
      height: 1.9,
      depth: 0.7,
      tint: '#4c6b3a',
    },
    // Beside 118: a brick pier close behind the line of the front, then boards along the end wall.
    {
      kind: 'wall',
      line: [
        [1611.75, -260.52],
        [1612.6, -260.8],
      ],
      height: 1.9,
      tint: 'gault:#a8946c',
      coping: 'gault:#94825f',
    },
    {
      kind: 'board',
      line: [
        [1612.65, -260.82],
        [1619, -262.95],
        [1619.3, -261.95],
      ],
      height: 1.8,
      tint: '#6f6351',
    },
  ],
  shrubs: [
    [1613.6, -262.4, 1.5, '#6f8a45'],
    [1617.6, -263.9, 1.7, '#5d7f45'],
    [1620.9, -264.6, 1.9, '#4f7038'],
    [1598.0, -208.5, 3.16, '#587a4c'],
    [1572.5, -201.0, 3.05, '#587a4c'],
    [1575.5, -197.0, 2.53, '#8c9a55'],
    [1574.0, -210.0, 2.53, '#5d7f45'],
    [1581.0, -208.0, 2.42, '#8c9a55'],
    [1577.5, -221.5, 2.32, '#4f7038'],
    [1579.0, -218.5, 2.32, '#7f9061'],
    [1581.0, -213.0, 2.21, '#5d7f45'],
    [1585.0, -202.0, 2.21, '#8c9a55'],
    [1584.5, -208.0, 2.11, '#7f9061'],
    [1593.0, -234.0, 2.0, '#7f9061'],
    [1582.0, -200.5, 2.0, '#5d7f45'],
    [1592.5, -222.0, 1.89, '#6f8a45'],
    [1592.5, -227.0, 1.79, '#4f7038'],
    [1587.5, -193.0, 1.47, '#7f9061'],
    [1595.5, -206.5, 1.37, '#8c9a55'],
    [1646.5, -231.0, 3.37, '#587a4c'],
    [1638.0, -233.0, 3.37, '#6f8a45'],
    [1630.0, -251.0, 3.37, '#6f8a45'],
    [1639.5, -229.5, 3.37, '#5d7f45'],
    [1649.5, -197.0, 2.74, '#8c9a55'],
    [1640.0, -225.0, 2.74, '#7f9061'],
    [1637.5, -240.5, 2.53, '#6f8a45'],
    [1645.5, -208.0, 2.53, '#5d7f45'],
    [1644.5, -211.5, 2.53, '#7f9061'],
    [1652.5, -214.0, 2.11, '#7f9061'],
    [1633.5, -252.0, 2.0, '#587a4c'],
    [1648.0, -201.0, 2.0, '#7f9061'],
    [1647.0, -205.0, 1.89, '#4f7038'],
    [1625.0, -259.5, 1.79, '#587a4c'],
    [1628.0, -261.5, 1.79, '#8c9a55'],
    [1642.5, -227.5, 1.47, '#8c9a55'],
  ],
}
const pair: NonNullable<PlacePlan['trees']> = [
  [1615.2, -264.9, 8.5, 3.6],
  [1618.4, -266.4, 9, 4],
]
const edges = guards(yard)
export default {
  bounds: [1562, -267, 1655, -182],
  trees: [
    ...pair,
    [1596.0, -215.5, 4.7, 2.4],
    [1634.0, -245.5, 10.3, 5.2],
    [1629.0, -256.0, 6.6, 3.3],
    [1638.5, -250.5, 5.3, 2.6],
    [1644.0, -217.5, 5.0, 2.5],
  ],
  ...edges,
  solids: [...edges.solids, ...trunks(yard.shrubs!)],
} satisfies PlacePlan
