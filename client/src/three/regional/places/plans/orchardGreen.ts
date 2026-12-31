import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { plot } from '../../yardPlan'

// Follow the arcade. The two paths w390229765 and w390229766 run down
// the sides of the green. Leave the centre open to the shops via
// w490878048 and w1524865165. None of the six cross paths are replaced.
// https://www.rightmove.co.uk/house-prices/details/0d9db894-e3e8-423c-bec7-36e9b6eab176
export const yaw = Math.atan2(11.8, 96.9)
export const at = frameAt([-15.3, -3450.8], yaw)
export const benches = [36.111, 44.61, 53.09].flatMap((d) => [
  { point: at(35.18, d), angle: yaw + Math.PI / 2 },
  { point: at(61.638, d), angle: yaw - Math.PI / 2 },
])
export const posts = [42.21, 50.91, 59.74].flatMap((d) => [at(35.61, d), at(60.841, d)])
export const columns = [at(33.83, 32.91), at(62.96, 32.32)]
export const bins = [at(83.62, 0.612), at(45.21, 37.56)]

// The October 2023 view shows hoops immediately outside the estate
// agency and the domed green bin by the food counter in Unit 7.
// https://www.rightmove.co.uk/house-prices/details/f604c22b-3784-4dbd-9236-bdb129048261
export const racks = [
  { point: at(68.17, 2.63), bikes: 1 },
  { point: at(69.32, 2.617), bikes: 1 },
  { point: at(70.44, 2.546), bikes: 0 },
]
type Solid = NonNullable<PlacePlan['solids']>[number]
const solids: Solid[] = []
function add(name: string, point: Vec2, angle: number, w: number, d: number, h: number) {
  solids.push([name, plot(point, angle, w, d), h])
}
benches.forEach(({ point, angle }, i) => add('seat-' + i, point, angle, 1.51, 0.511, 0.89))
posts.forEach((point, i) => add('blue-' + i, point, yaw, 0.188, 0.188, 0.978))
columns.forEach((point, i) => add('lamp-' + i, point, yaw, 0.16, 0.16, 6.96))
bins.forEach((point, i) => add('bin-' + i, point, yaw, 0.537, 0.537, 1.274))
racks.forEach(({ point, bikes }, i) =>
  add('hoop-' + i, point, yaw, bikes ? 0.713 : 0.057, bikes ? 1.916 : 0.782, bikes ? 1.141 : 0.79)
)

export default {
  bounds: [-15, -3488, 81, -3395],
  solids,
  trees: [
    [...at(41.89, 54.54), 5.42, 2.968],
    [...at(8.63, 11.43), 5.223, 3.347],
    [...at(33.67, 35.48), 5.9, 3.65],
    [...at(62.37, 35.05), 6.13, 3.723],
  ],
} satisfies PlacePlan
