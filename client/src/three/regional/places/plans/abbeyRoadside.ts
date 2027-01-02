import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { guards, parallel, parked, plot, post, type Quad, type Yard } from '../../yardPlan'

// East along the north pavement, opposite the Abbey Stadium. Richard Vince,
// 3 February 2018, https://www.geograph.org.uk/photo/5690929. The shared
// path w951297733 sweeps across the wider tarmac at the ends of the bus bay.
const ditton: Vec2[] = [
  [2533.3, -1042.9],
  [2571.2, -1033.1],
  [2624.1, -1016],
]
export const bay = ditton.slice(1)
export const stop: Vec2 = [2616.19, -1026.55] // n533791106, flag only
export const marker: Vec2 = [2552.26, -1048.47]
const brick = 'brick:#9e5a42:#78432d:0.35'

export const yard: Yard = {
  paving: [
    {
      ring: [...parallel(ditton, 5.1, 95, -7.59), ...parallel(ditton, 7.65, 92.1, -10.32).reverse()],
      finish: 'asphalt:#999490',
      y: 0.019,
    },
  ],
  edges: [
    // The timber fence runs across the two drives of w430080585 and
    // w169740922, with one opening for each property.
    {
      kind: 'palings',
      line: [
        [2543.36, -1050.94],
        [2545.16, -1050.47],
      ],
      height: 0.88,
      tint: '#817971',
    },
    {
      kind: 'palings',
      line: [
        [2548.12, -1049.71],
        [2553.93, -1048.21],
      ],
      height: 0.88,
      tint: '#817971',
    },
    {
      kind: 'palings',
      line: [
        [2558.92, -1046.94],
        [2560.45, -1052.49],
      ],
      height: 0.91,
      tint: '#69584b',
    },
    {
      kind: 'wall',
      line: [
        [2563.77, -1045.78],
        [2567.21, -1044.9],
      ],
      height: 0.7,
      tint: brick,
      coping: 'brick:#7d4938',
    },
    {
      kind: 'wall',
      line: [
        [2579.57, -1041.22],
        [2584.18, -1039.73],
      ],
      height: 0.68,
      tint: brick,
    },
  ],
  // Representative parked cars. Keep a way through to each front door.
  cars: [
    parked([2555.89, -1049.73], [2556.84, -1052.87], 0, 0.81),
    parked([2574.95, -1045.85], [2575.73, -1048.21], 2, 0.94),
    parked([2586.43, -1041.08], [2587.23, -1043.53], 4, 0.9),
  ],
}

export const bushes = [
  { centre: [2550.21, -1050.76], wide: 2.62, high: 1.87, tint: '#444b31' },
  { centre: [2552.33, -1049.95], wide: 3.16, high: 2.13, tint: '#4b5337' },
  { centre: [2565.73, -1046.86], wide: 1.45, high: 1.08, tint: '#566539' },
  { centre: [2582.94, -1042.74], wide: 3.33, high: 3.46, tint: '#4c532b' },
  { centre: [2580.85, -1041.83], wide: 1.81, high: 1.23, tint: '#688143' },
] satisfies { centre: Vec2; wide: number; high: number; tint: string }[]

const { walls, solids } = guards(yard)
export default {
  bounds: [2539, -1054, 2628, -1016],
  walls,
  solids: [
    ...solids,
    ['flag', post(stop), 2.91],
    ['marker', post(marker, 0.15), 0.64],
    ...bushes.map(({ centre, wide, high }, i): [string, Quad, number] => [
      'bush-' + i,
      plot(centre, -0.3, wide * 0.66, wide * 0.66),
      high,
    ]),
  ],
} satisfies PlacePlan
