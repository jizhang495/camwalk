import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { bushes, guards, plot, type Yard } from '../../yardPlan'
import { axis } from './ansteyFarm'
import { entry, estateRails, gardenFronts, range, type House, type Range } from './avalonMeadows'

// Local X follows Charger Road towards the green. The fronts are
// measured against the two street plates, gables and one-metre survey.
export const street = axis([-819.4, 3630.1], -0.41)
const p = street.at
const y = street.yaw
const west = y - Math.PI / 2
const east = y + Math.PI / 2
const north = y + Math.PI
const front = -5.83
const middle = front - 4.58
const left = range(p(4.487, middle), west, 9.16, 6.584, 5.738, 9.042, -0.093)
// The green-side gable is compressed to preserve the mapped footpath.
const right = range(p(22.211, middle), east, 9.16, 5.208, 5.964, 9.096, 0.134)
const garageA = range(p(12.566, front), y, 2.99, 5.974, 5.534, 8.312, -0.093)
const garageB = range(p(15.532, front), y, 2.942, 5.974, 5.971, 8.729, 0.134)
const porchA = entry(left, 0.137, -1, 2.157, 0.653)
const porchB = entry(right, 0.094, 1, 2.208, 0.464)

function house(body: Range, door: ReturnType<typeof entry>, bay: number): House {
  return { roofs: [body], doors: [door], projections: [plot(body.at(bay, 0.192), body.yaw, 1.571, 0.421)] }
}

// Four adjoining fronts at the bend. The 2026 parcel plan of No 24
// distinguishes these from the three lower carports to their east.
const hinge = street.at(-42.622, -6.114)
const end = axis(hinge, y - 0.309)
const turn = axis(hinge, y - 0.022)
const a = range(end.at(-6.951, 0), end.yaw, 4.634, 9.571, 5.649, 10.531, -0.086)
const b = range(end.at(-2.317, 0), end.yaw, 4.634, 9.571, 5.649, 10.531, -0.086)
const c = range(turn.at(2.889, 0), turn.yaw, 5.778, 9.523, 5.822, 10.606)
const d = range(turn.at(8.125, 0), turn.yaw, 4.694, 9.523, 5.822, 10.606)
const bend: House = {
  roofs: [a, b, c, d],
  doors: [
    entry(a, -1.103, -1, 1.809, 0.779),
    entry(b, -1.187, -1, 1.825, 0.791),
    entry(c, 1.492, 1, 2.542, 1.081),
    entry(d, 1.199, 1, 2.121, 0.989),
  ],
}

// The detached houses at Nos 9 and 11 have a low garage to their west.
// No 7 has its small drive on the east side, clear of Carmine Road.
function villa(x: number, width: number, garage: number, ridge: number): House {
  const wall = range(p(x, 8.063), north, width, 9.126, 5.318, ridge)
  const side = Math.sign(garage)
  const wing = range(
    wall.at((side * (width + Math.abs(garage))) / 2, -0.161),
    north,
    Math.abs(garage),
    5.716,
    2.768,
    4.682
  )
  const body = house(wall, entry(wall, -side * 1.152, -side, 2.151, 0.985), side * 1.347)
  body.roofs.push(wing)
  return body
}
const seven = villa(16.343, 6.351, -3.251, 9.016)
const nine = villa(0.042, 6.146, 2.889, 8.864)
const eleven = villa(-8.936, 5.852, 3.018, 8.643)

// The long range to the west is one footprint. Leave the three open
// parking bays clear beneath the rooms and stop at the garden gates.
const courts = [0, 1, 2].map((i) => {
  const centre = -27.403 + i * 8.846
  // Step the entrances with the lane, retaining one continuous ridge.
  const lift = -0.238 + 0.147 * i
  const body = range(p(centre + 1.716, -5.774), y, 5.414, 5.958, 5.321 - lift, 7.794 - lift, lift)
  const wing = range(p(centre + 1.716, -11.732), y, 5.411, 4.586, 5.321 - lift, 7.717 - lift, lift)
  const bay = range(p(centre - 2.707, -5.774), y, 3.432, 5.958, 5.321 - lift, 7.794 - lift, lift)
  return { body, wing, bay, door: entry(body, -1.562, 1, 1.979, 0.491) }
})
export const bank = courts.map((c) => c.bay)
const terrace: House = {
  roofs: courts.flatMap(({ body, wing }) => [body, wing]),
  doors: courts.map((c) => c.door),
  projections: courts.map((c) => plot(c.bay.at(-1.605, -2.979), y, 0.222, 5.958)),
}
// A separate footprint starts at the fifth gable. Keep its party
// wall in the surveyed roof valley and its door on One Tree Road.
const peaks = [0, 1, 2, 3].map((i) =>
  range(p(29.184 + 4.747 * i, -17.277), y, 4.747, 9.253, 8.168, 10.653, 0.106 * (i - 2))
)
const row: House = {
  roofs: peaks,
  doors: peaks.map((wall) => entry(wall, -1.022, -1, 2.283, 0.912)),
}
// This plot's foundation is 0.298 m higher than the adjoining row.
const last = range(p(48.172, -17.277), y, 4.747, 9.253, 8.168, 10.653, -0.086)
const endDoor = {
  ...axis(last.at(last.width / 2, -7.143), east),
  lift: last.lift,
  side: -1,
  width: 2.326,
  reach: 1.044,
}
const oneTree: House = { roofs: [last], doors: [endDoor] }

export const houses = {
  w389554568: house(left, porchA, -2.826),
  w389556891: house(right, porchB, 2.826),
  w453551416: nine,
  w453551423: eleven,
  w389556987: seven,
  w453551412: bend,
  w453551418: terrace,
  w389556894: row,
  w1030536970: oneTree,
}
export const garages = [garageA, garageB]
export const chargerCornerGround = gardenFronts(houses)
function bayFloor(bay: Range) {
  return plot(bay.at(0, -bay.depth / 2), bay.yaw, bay.width, bay.depth)
}
for (const [id, garage] of [
  ['w389554568', garageA],
  ['w389556891', garageB],
] as const) {
  const floor = chargerCornerGround.get(id)!
  floor.solid.push(plot(garage.at(0, -0.086), y, garage.width, 0.172))
  floor.solid.push(plot(garage.at(-garage.width / 2 + 0.088, -garage.depth / 2), y, 0.176, garage.depth))
  floor.ceilings.push(bayFloor(garage))
}
const floor = chargerCornerGround.get('w453551418')!
for (const garage of bank) {
  floor.ceilings.push(bayFloor(garage))
}

// A gap at either entry and both drives. The corner carries one
// street plate in each direction on the same rail as the planting.
export const rails: Vec2[][] = [
  [p(3.968, -15.173), p(3.904, -11.295)],
  [p(3.866, -9.706), p(3.929, -4.926), p(10.827, -4.926)],
  [p(17.567, -4.977), p(22.443, -4.977), p(22.517, -9.416)],
  [p(22.614, -11.322), p(22.663, -14.717)],
  [a.at(-0.598, 0.926), b.at(-2.033, 0.926)],
  [b.at(-0.434, 0.931), end.at(-0.08, 0.931), turn.at(3.576, 0.955)],
  [turn.at(5.046, 0.953), d.at(0.436, 0.953)],
  [d.at(1.965, 0.951), d.at(2.324, 0.951)],
]
export const plates: [Vec2, number, string][] = [
  [p(3.826, -5.476), west, 'HEREWARD ROAD'],
  [p(6.614, -4.821), y, 'CHARGER ROAD'],
  [c.at(-0.601, 1.058), c.yaw, 'CHARGER ROAD'],
]
export const yards: Yard = {
  paving: [
    ...[...row.doors, endDoor].map((d) => ({
      ring: plot(d.at(0, 1.985), d.yaw, 1.193, 4.213),
      finish: 'flags:#afa694',
      y: 0.011,
    })),
    ...[houses.w453551416, houses.w453551423, houses.w389556987].map(({ roofs: [, wing] }) => ({
      ring: plot(wing.at(0, 1.889), wing.yaw, wing.width, 3.965),
      finish: 'herringbone:#aca397',
      y: 0.008,
    })),
    { ring: plot(p(14.073, -8.151), y, 5.967, 7.305), finish: 'herringbone:#a5978a', y: 0.011 },
    { ring: plot(p(3.946, -10.486), west, 1.244, 1.271), finish: 'flags:#a99e92', y: 0.012 },
    ...bank.map((w) => ({
      ring: plot(w.at(0, -2.51), y, w.width, 7.614),
      finish: 'herringbone:#8f8883',
      y: 0.009,
    })),
    ...bend.doors.map((d) => ({
      ring: plot(d.at(0, 0.926), d.yaw, 1.213, 1.934),
      finish: 'flags:#a5a293',
      y: 0.008,
    })),
  ],
  edges: [
    {
      kind: 'wall',
      line: [p(14.071, -5.744), p(14.071, -4.738)],
      height: 0.449,
      depth: 0.226,
      tint: '#b99267',
      coping: '#ac9274',
    },
    ...[0, 1, 2, 3].map((i) => ({
      kind: 'wall' as const,
      line: [p(28.842 + i * 4.747, -15.093), p(31.778 + i * 4.747, -15.093)],
      height: 0.412,
      depth: 0.257,
      tint: '#dbbf8f',
      coping: '#cbbb98',
    })),
    ...bank.map((w) => ({
      kind: 'board' as const,
      line: [w.at(-w.width / 2, -w.depth), w.at(w.width / 2, -w.depth)],
      height: 1.895,
      tint: '#855c39',
    })),
    {
      kind: 'wall',
      line: [p(4.521, -14.928), p(5.256, -21.016), p(12.371, -21.263)],
      height: 1.779,
      tint: '#d0ac78',
      coping: '#9d896d',
    },
    {
      kind: 'board',
      line: [p(12.371, -21.263), p(14.116, -21.253), p(14.116, -11.784)],
      height: 1.814,
      tint: '#97754f',
    },
    {
      kind: 'board',
      line: [p(14.116, -21.253), p(22.214, -21.264), p(22.214, -14.973)],
      height: 1.782,
      tint: '#95734f',
    },
  ],
  shrubs: [
    // At the bend the current silver shrubs nearly hide the steel rails.
    ...[-0.194, 0.548, 1.336, 2.071].map(
      (x, i) => [...a.at(x, 0.674), 0.741 + 0.073 * (i % 2), '#718270'] as [number, number, number, string]
    ),
    ...[-0.134, 0.586, 1.352, 2.047].map(
      (x, i) => [...b.at(x, 0.637), 0.689 + 0.071 * (i % 2), '#79836c'] as [number, number, number, string]
    ),
    ...[-2.401, -1.614, 0.208, 2.373].map(
      (x) => [...c.at(x, 0.654), 0.519, '#6e764a'] as [number, number, number, string]
    ),
    [...a.at(-2.147, 0.621), 0.687, '#6f8269'],
    [...b.at(-1.831, 0.718), 0.679, '#7b8772'],
    // A low planted strip along the green, broken into clumps as in
    // the March 2016 view. Preserve the paved path at each end.
    ...Array.from({ length: 19 }, (_, i): [number, number, number, string] => [
      ...p(29.184 + i * 1.186, -4.575 + 0.117 * Math.cos(i)),
      0.396 + 0.087 * Math.sin(i * 3.88),
      i % 3 ? '#64713d' : '#536031',
    ]),
    ...[27.186, 31.892, 36.673, 41.384, 46.125, 50.956].map(
      (x) => [...p(x, -14.134), 0.523, '#587735'] as [number, number, number, string]
    ),
    ...[0, 1, 2, 3].flatMap((i) =>
      [-0.778, 0, 0.793].map(
        (dx) => [...p(30.115 + i * 4.747 + dx, -15.612), 0.486, '#6c7341'] as [number, number, number, string]
      )
    ),
    ...[-14.82, -14.13, -13.42, -12.661, -11.918, -9.231, -8.494, -7.781, -7.062, -6.307].map(
      (z) => [...p(4.081, z), 0.551, '#798244'] as [number, number, number, string]
    ),
    ...[
      4.378, 5.137, 5.861, 6.615, 7.376, 8.103, 8.829, 9.532, 10.291, 17.914, 18.627, 19.387, 20.096, 20.857,
      21.633,
    ].map((x) => [...p(x, -5.412), 0.603, '#7c853e'] as [number, number, number, string]),
  ],
}
const { walls, solids } = guards(yards)
export default {
  bounds: [-865, 3601, -759, 3648],
  homes: [...chargerCornerGround.keys()],
  walls: [...walls, ...estateRails(rails)],
  solids: [
    ...solids,
    ...bushes(yards),
    ...plates.map(([at, yaw], i): NonNullable<PlacePlan['solids']>[number] => [
      'plate-' + i,
      plot(at, yaw, 1.171, 0.096),
      1.018,
    ]),
  ],
} satisfies PlacePlan
