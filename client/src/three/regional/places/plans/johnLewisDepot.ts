import type { OpenFloor } from '../../homePlan'
import type { PlacePlan } from '../../places'
import { guards, plot, post, type Yard } from '../../yardPlan'
import { axis } from './ansteyFarm'

// John Lewis, Hauxton Road. The mapped outline includes the open
// canopy and misses the projecting silver corner of the warehouse.
export const depot = axis([-717.6, 3856.2], -0.318)
const p = depot.at
export const left = 1.604,
  corner = 56.961,
  right = 71.161,
  rear = -95.881,
  front = -5.86
export const eave = -1.86,
  colonnade = -3.81
export const posts = Array.from({ length: 9 }, (_, i) => left + (i * (corner - left)) / 8)
export const tall = [60.628, 67.735, right]
export const stops = [61.877, 63.626, 66.179, 68.749]
const width = right - left,
  mid = (right + left) / 2

export const johnLewisDepotGround = new Map<string, OpenFloor>([
  [
    'w4079950',
    {
      solid: [plot(p(mid, (front + rear) / 2), depot.yaw, width, front - rear)],
      ceilings: [plot(p(mid, (front + eave) / 2), depot.yaw, width, eave - front)],
      walks: [],
    },
  ],
])

export const bays = Array.from({ length: 23 }, (_, i) => 4.95 + 2.653 * i)
export const collection: Yard = {
  cars: [
    [6, 2],
    [7, 0],
    [14, 5],
    [16, 3],
    [20, 1],
    [21, 4],
  ].map(([i, paint]) => ({
    at: p(bays[i], 0.96),
    yaw: depot.yaw + (i % 3 === 0 ? 0 : Math.PI),
    scale: 0.971,
    paint,
  })),
}
export const sign = p(54.137, 10.35)
export const giveWay = p(71.157, 4.14)
export const gate = p(72.98, -8.13)
const solids: NonNullable<PlacePlan['solids']> = [
  ...guards(collection).solids,
  ['barrier', plot(gate, depot.yaw, 0.931, 0.439), 4.871],
  ['directory', plot(sign, depot.yaw + 0.785, 1.338, 0.264), 3.257],
  ['post', post(giveWay, 0.096), 3.448],
]
for (const [i, x] of posts.concat(tall).entries())
  solids.push(['column-' + i, post(p(x, colonnade), 0.204), x > corner ? 10.781 : 8.728])
for (const [i, x] of stops.entries()) solids.push(['bollard-' + i, post(p(x, -2.696), 0.166), 0.941])

export default { bounds: [-720, 3844, -643, 3886], solids } satisfies PlacePlan
