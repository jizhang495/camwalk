import type { Vec2 } from '../../../../geo'
import { region } from '../../../../geo/region'
import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { post } from '../../yardPlan'

// Hills Road Sports & Tennis Centre. The four pitches and the two
// surrounds are separate OSM features. Keep the painted courts, nets
// and the fence facing Harrison Drive on those same survey lines.
const ground = (id: string) => region.grass.find((w) => w.id === id)!.points
export const south = ground('w1430305598')
export const north = ground('w1430305597')
export const courts = ['w1430305599', 'w1430305600', 'w1430305596', 'w1430305595'].map((id) => {
  const [a, b, c] = ground(id)
  const centre: Vec2 = [(a[0] + c[0]) / 2, (a[1] + c[1]) / 2]
  const yaw = Math.atan2(a[1] - b[1], b[0] - a[0])
  const at = frameAt(centre, yaw)
  return { centre, yaw, net: [at(-6.4, 0), at(6.4, 0)] }
})

// Estimate the rail just behind the walk of segment 10. Leave a gate
// through to the footpath w386302382 and space beside each hall exit.
const drive = frameAt([1245.5, 1968.8], Math.atan2(-64, -190))
export const rails = [
  [drive(35, 4.7), drive(69.9, 4.7)],
  [drive(73.2, 4.7), drive(116, 4.7)],
]
export const westYaw = Math.atan2(south[0][1] - south[3][1], south[3][0] - south[0][0])
const west = frameAt(south[0], westYaw)
// Estimate floodlights from the April 2022 street view. Keep the
// gate centred on w1430305603, 21.25 m from the south-west corner.
export const lights = [6, 15.7, 25.4].map((s) => west(s, 0.24))
export const ends = [
  [west(19.65, 0), south[0], south[1]],
  [west(22.85, 0), south[3]],
]

export default {
  bounds: [1132, 1903, 1214, 2011],
  walls: [
    ...rails.map((line, i): [string, Vec2[], number, number] => ['rail-' + i, line, 0.07, 2.2]),
    ...ends.map((line, i): [string, Vec2[], number, number] => ['screen-' + i, line, 0.06, 3]),
    ...courts.map(({ net }, i): [string, Vec2[], number, number] => ['net-' + i, net, 0.08, 0.98]),
  ],
  solids: lights.map((p, i) => ['mast-' + i, post(p, 0.15), 10.8]),
} satisfies PlacePlan
