import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { plot, type Quad } from '../../yardPlan'

// Parallel to the long rear edge of the north Ashcroft wing, with the
// central tree at (17.32, 17.34). Positions from the university's view of
// 12 July 2022. Keep the diagonal from the west passage to the café clear.
// https://commons.wikimedia.org/wiki/File:Lord_Ashcroft_Building_at_ARU_Cambridge.jpg
export const yaw = Math.atan2(-16.5, 45.9)
const c = Math.cos(yaw),
  s = Math.sin(yaw)
export const court = (x: number, z: number): Vec2 => [
  1174.9 + (x - 45) * c + (z + 23) * s,
  -2.3 - (x - 45) * s + (z + 23) * c,
]
export const bench = court(25.31, 34.21)
export const tables = [court(25.1, 22.61), court(25.1, 26.1), court(25.1, 29.6), court(28.58, 27.47)]
export const planters: [Vec2, number, boolean][] = [
  [court(22.9, 33.03), 0.524, true],
  ...[17.51, 19.63, 21.94, 23.88, 25.77, 28.21, 30.37].map((z, i): [Vec2, number, boolean] => [
    court(22.9, z),
    0.52,
    i === 5,
  ]),
  [court(24.94, 33.02), 0.997, false],
  [court(27.52, 33.02), 0.997, false],
  [court(32.99, 27.07), 0.973, false],
]

// Laboratory window and benches in Other Fabrications' photograph
// https://otherfabrications.com/annie-cattrell-transformation/
export const labYaw = Math.atan2(-11.4, -5.2)
export const lab = (x: number, z: number): Vec2 => [
  1205.6 + x * Math.cos(labYaw) + z * Math.sin(labYaw),
  46.1 - x * Math.sin(labYaw) + z * Math.cos(labYaw),
]
export const labPosts = [5.048, 6.52, 7.992, 9.464].map((x) => lab(x, 2.55))
export const ledge = lab(6.191, 0.709)
export const seat = lab(6.281, 1.798)

// Minor court off Willis Road, 14 May 2016. Low angled retaining wall,
// clipped hedge and a timber screen set across the service court.
// https://woodvineblog.wordpress.com/locations/
const sin = Math.atan2(-3.2, 5.5)
export const works = (x: number, z: number): Vec2 => [
  1093.4 + x * Math.cos(sin) + z * Math.sin(sin),
  141.8 - x * Math.sin(sin) + z * Math.cos(sin),
]
export const screen = [works(17.981, -7.076), works(23.732, -7.879)]
export const garden = [works(19.963, -4.372), works(17.795, -4.38), works(17.981, -7.076)]
export const clipped = [works(17.591, -5.949), works(17.33, -3.426), works(19.977, -3.279)]

// Swinhoe House. The two beds take the feet of the blue canopy.
// Keep the gap on axis with the closed hall door. EA TL4555 (2022)
// shows two small crowns to the east and one above the western bed.
// https://www.aru.ac.uk/student-life/accommodation/accommodation-in-cambridge/swinhoe-hall
export const swinhoeYaw = Math.atan2(15.1, -29.7)
export const passage = (x: number, z: number): Vec2 => [
  1160.5 + x * Math.cos(swinhoeYaw) + z * Math.sin(swinhoeYaw),
  117.6 - x * Math.sin(swinhoeYaw) + z * Math.cos(swinhoeYaw),
]
export const porch = [passage(14.646, 2.352), passage(18.36, 2.352)]
export const blueBin = passage(13.488, 3.724)
export const border = passage(7.283, 1.271)
export const shrubs = passage(24.86, 1.291)
export const saplings: [number, number, number, number][] = [
  [...passage(7.742, 1.64), 6.425, 3.805],
  [...passage(11.386, 1.68), 7.132, 3.569],
  [...passage(25.192, 2.417), 5.812, 4.367],
]

// The low Ruskin entrance sits between the mapped studio front and the
// service drive. 2022 TL4555 puts the eaves of the flat range approx.
// 6.6 m above the pavement. The historic photo shows the raised walk.
// https://www.cambridge2000.com/cambridge2000/html/0005/P5160924.html
export const ruskinAxis = 18.712
export const ruskinSpan = 16.493
export const ruskinDepth = 4.483
const driveYaw = Math.atan2(-12.9, 25.2)
const south = (z: number): Vec2 => [
  1180.3 + ruskinAxis * Math.cos(driveYaw) + z * Math.sin(driveYaw),
  143.6 - ruskinAxis * Math.sin(driveYaw) + z * Math.cos(driveYaw),
]

type Solid = [string, Quad, number]
export default {
  bounds: [1098, -3, 1206, 160],
  // EA TL4555, 2022 1 m first returns up to 16.06 m OD, ground
  // about 6.9 m. Keep the mapped trunk. The canopy is asymmetric
  // towards the east, so allow a metre either way on its spread.
  trees: [[1135.2, 26.3, 9.16, 6.97], ...saplings],
  walls: [
    ['timber', screen, 0.218, 2.034],
    ['low-wall', garden, 0.23, 0.602],
    ['hedge', clipped, 0.943, 1.956],
  ],
  solids: [
    ['ruskin-entrance', plot(south(ruskinDepth / 2), driveYaw, ruskinSpan, ruskinDepth), 7.25],
    ['ruskin-rail', plot(south(ruskinDepth + 0.541), driveYaw, 11.596, 1.164), 1.297],
    ['door-projection', plot(passage(16.504, 0.612), swinhoeYaw, 5.772, 1.224), 11.26],
    ...porch.map((p, i): Solid => ['porch-' + i, plot(p, swinhoeYaw, 1.444, 2.222), 1.899]),
    ['passage-bin', plot(blueBin, swinhoeYaw, 0.487, 0.487), 0.997],
    ['border', plot(border, swinhoeYaw, 11.978, 2.442), 0.95],
    ['shrubs', plot(passage(24.742, 1.866), swinhoeYaw, 8.251, 0.816), 0.475],
    ['lab-ledge', plot(ledge, labYaw, 11.572, 1.398), 0.544],
    ['lab-seat', plot(seat, labYaw, 7.878, 0.783), 0.402],
    ...labPosts.map((p, i): Solid => ['post-' + i, plot(p, labYaw, 0.19, 0.19), 0.83]),
    ['seat', plot(bench, yaw, 3.746, 0.503), 0.464],
    ...tables.map((at, i): Solid => ['table-' + i, plot(at, yaw, 1.472, 1.541), 0.844]),
    ...planters.map(([at, w, tree], i): Solid => ['pot-' + i, plot(at, yaw, w, 0.519), tree ? 2.065 : 1.046]),
  ],
} satisfies PlacePlan
