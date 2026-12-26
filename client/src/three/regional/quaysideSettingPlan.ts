import type { Vec2 } from '../../geo'
import { region } from '../../geo/region'
import { office, officeSide } from './bridgeLanePlan'
import { frameAt, frameOf, solidBox, solidLine, type Solid } from './solidSpans'

// Parts of the houses round Quayside that stand outside the mapped outline where
// people can walk. The sizes are those of the models. Nothing here draws anything.
const ring = (id: string) => region.buildings.find((b) => b.id === id)?.points ?? []

/** The entrance side of the Master's Lodge, as blocks/w158913946.ts draws it. */
const lodge = (at: Vec2) => frameAt(at, Math.atan2(12.2, -23.2))
const cottage = ring('w217861585')

export const quaysideSettingSolids: Solid[] = [
  // The long range behind 27–28 Bridge Street bends less than the map says.
  ...(ring('w191541529').length === 5
    ? [
        [9.6, 19],
        [19.01, 24.39],
      ].flatMap((run, i) =>
        solidLine('bridge-street-27-range-' + i, run.map((d) => office().map([officeSide(d) - 0.1, d])), 0.4, 6)
      )
    : []),
  // Chimney breast of the old cottage at the mouth of Thompson's Lane.
  ...(cottage.length === 4
    ? [
        solidBox(
          'cottage-breast',
          frameOf(cottage[1], cottage[2]),
          7.2 - Math.hypot(cottage[2][0] - cottage[1][0], cottage[2][1] - cottage[1][1]) / 2,
          0.12,
          3.5,
          0.5,
          6.5
        ),
      ]
    : []),
  solidBox('lodge-breast', lodge([-60.7, -578.9]), 0, 0, 1.5, 0.74, 8),
  solidBox('lodge-porch', lodge([-43.3, -571.6]), 0, 0, 0.5, 0.3, 3),
]
