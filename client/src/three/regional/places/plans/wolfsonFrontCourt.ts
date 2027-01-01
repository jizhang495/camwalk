import { boxAt, ruler, solids, type ParkedCar, type Thing } from '../../laidStreet'
import type { PlacePlan } from '../../places'

// North along the face of W staircase, then east along the approach.
// The bell stands directly below the projecting tower’s stair lights.
// The bollards leave the diagonal link w117300020 open on the left.
// https://www.geograph.org.uk/photo/8138689
// https://www.cambridge-colleges.co.uk/wp-content/uploads/2020/12/IMG_3762-1024x683.jpg
export const drive = ruler([
  [-1219.2, 640.9],
  [-1217.9, 632.5],
])
const { at } = drive
export const yaw = drive.yaw(0)
export const bell = at(10.326, 3.14)
export const posts = [7.724, 9.304, 10.884, 12.464].map((x) => at(x, 4.364))
export const mirror = at(13.04, 3.958)
const stands = [0.758, 1.593, 2.428, 3.263]
export const rails = stands.map((x) => at(x, 19.24))
export const cycles: Thing[] = stands.slice(0, 3).map((x, i) => ({
  at: at(x + 0.267, 19.14 + (i % 2) * 0.267),
  yaw: yaw + (i % 2 ? 1 : -1) * (Math.PI / 2),
  kind: [1, 3, 0][i],
}))

// The west drive photographs show cars parked beyond the mirror on
// the north side. One hatchback leaves the access to W clear.
export const cars: ParkedCar[] = [{ at: at(15.891, 13.57), yaw, paint: 3, body: 'hatch' }]

export const drum = ruler([
  [-1255.4, 635.6],
  [-1219.2, 640.9],
])
export const seat = drum.at(25.374, 0.913)
export const pots = [drum.at(14.607, 4.08), drum.at(19.983, 4.047)]
export const cross = ruler([
  [-1145.5, 623.1],
  [-1119, 627.6],
])

export default {
  bounds: [-1243, 621, -1127, 645],
  solids: [
    ['seat', boxAt(seat, drum.yaw(0), 1.713, 0.611), 0.933],
    ...solids.posts('flowers', pots, 0.514, 0.693),
    ['bell', boxAt(at(10.326, 3.213), yaw, 1.551, 1.699), 2.06],
    ...solids.posts('bollard', posts, 0.101, 0.998),
    ['mirror', boxAt(mirror, yaw, 0.174, 0.174), 1.805],
    ...rails.map((p, i): NonNullable<PlacePlan['solids']>[number] => [
      'stand' + i,
      boxAt(p, yaw, 0.061, 0.776),
      0.799,
    ]),
    ...solids.bikes(cycles),
    ...solids.cars(cars),
  ],
} satisfies PlacePlan
