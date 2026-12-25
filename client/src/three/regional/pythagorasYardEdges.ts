import type { Vec2 } from '../../geo'
import { solidLine, type Solid } from './solidSpans'

// The pink screen wall that leaves the east corner of 32 Northampton Street
// towards the footway. The painter in blocks/w158932430.ts and the route planner
// share its size. Its height was scaled from the views of 2016 and 2018.
// https://www.geograph.org.uk/photo/6822872
// https://www.geograph.org.uk/photo/5711614
export const screen = { thick: 0.24, out: 2.12, high: 3.62, low: 3 }
const corner: Vec2 = [-356.8, -674.9],
  along: Vec2 = [-0.78, 0.6258]
const onMap = (x: number, z: number): Vec2 => [
  corner[0] + along[0] * x - along[1] * z,
  corner[1] + along[1] * x + along[0] * z,
]
export const pythagorasYardEdges: Solid[] = solidLine(
  'northampton-screen',
  [onMap(screen.thick / 2, 0), onMap(screen.thick / 2, screen.out)],
  screen.thick,
  screen.low
)
