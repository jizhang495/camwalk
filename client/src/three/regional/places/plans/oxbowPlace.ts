import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { guards, offset, parked, plot, type Edge, type Yard } from '../../yardPlan'

// Plot coordinates in metres across and back from the red brick
// coach house at 3 Oxbow Place. The avenue and the two long rows
// follow their own kerbs rather than this right angle.
export const yaw = Math.atan2(-11, 5.5)
const court = frameAt([-1003.9, 4164.4], yaw)
export const at = (x: number, d: number) => court(x, -d)
type Point = (s: number, r: number) => Vec2
function kerb(a: Vec2, b: Vec2): Point {
  return (s, r) => offset([a, b], s, r)
}
const lane = kerb([-1031, 4190.6], [-1055.7, 4132.1])
const avenue = kerb([-956.3, 4178.5], [-982.4, 4131.5])
const green = kerb([-987.3, 4201.7], [-1018.2, 4217.9])
export const paths = kerb([-960.8, 4187.3], [-987.3, 4201.7])

export const villas = [
  'w953104315',
  'w953104316',
  'w953104317',
  'w953104318',
  'w953104319',
  'w953104320',
  'w953104321',
  'w860629821',
  'w860629824',
]
export const coaches = ['w860629826', 'w953103447', 'w860629825']
export const garages = ['w995663271', 'w995663272', 'w995663273']
export const flats = 'w995663269'
export const houses: [id: string, n: number, face: number, left: boolean, start: number, end: number][] = [
  ['w860629817', 174, 1, true, 25.154, 29.272],
  ['w860629816', 172, 1, false, 29.272, 33.303],
  ['w860629819', 170, 1, true, 36.11, 40.141],
  ['w860629818', 168, 1, false, 40.141, 44.172],
  ['w860629822', 166, 1, true, 46.231, 50.262],
  ['w860629820', 164, 1, false, 50.262, 54.244],
  ['w694358304', 175, 3, false, 31.86, 37.503],
  ['w1030362345', 173, 3, true, 37.503, 43.146],
  ['w694358305', 171, 2, true, -2.168, 3.829],
  ['w995663264', 200, 0, false, 3.2, 7.452],
  ['w995663265', 202, 0, true, 7.452, 11.793],
  ['w995663266', 204, 0, false, 14.269, 19.998],
  ['w995663270', 206, 0, true, 19.998, 25.815],
]

const edges: Edge[] = []
export const low: Edge[] = []
const paving: NonNullable<Yard['paving']> = []
const bins: NonNullable<Yard['bins']> = []
const shrubs: NonNullable<Yard['shrubs']> = []
const flags = 'flags:#c8c1af'
const gault = 'gault:#cfac76'
const red = 'brick:#a65b46'
const board = '#94724f'
const greenBed = 'grass:#829450'

function strip(p: Point, a: number, b: number, l: number, r: number, finish = flags, y = -0.032) {
  paving.push({ ring: [p(a, l), p(b, l), p(b, r), p(a, r)], finish, y })
}

function fence(a: Vec2, b: Vec2, kind: Edge['kind'], height: number, tint: string, depth?: number) {
  edges.push({ line: [a, b], kind, height, tint, depth, coping: kind === 'wall' ? tint : 'gault:#c6b08b' })
}

function boundary(p: Point, a: number, b: number, r: number, hedge: boolean) {
  if (b - a < 0.23) return
  if (p === green || p === paths)
    low.push({ line: [p(a, r), p(b, r)], kind: 'rails', height: 1.011, tint: gault })
  else fence(p(a, r), p(b, r), 'rails', 1.011, gault)
  if (hedge && b - a > 0.773)
    fence(
      p(a + 0.062, r + 0.497 * Math.sign(r)),
      p(b - 0.062, r + 0.497 * Math.sign(r)),
      'privet',
      0.667,
      '#5c7131'
    )
}

function forester() {
  // The seven staggered houses have private parking alongside them.
  // Keep the last 3 m of each drive behind its gate.
  const plots = [
    [58.878, 55.293, 4.784],
    [50.22, 46.675, 3.92],
    [42.625, 39.079, 2.864],
    [33.355, 29.81, 2.977],
    [25.609, 22.024, 3.103],
    [17.27, 13.725, 3.012],
    [8.363, 4.725, 4.585],
  ]
  for (const [i, [a, b, r]] of plots.entries()) {
    if (r > 3.296) strip(lane, b, a, 3.033, r + 0.257, flags)
    strip(lane, b - 0.323, a + 0.39, r + 9.581, r + 11.154, 'flags:#b2a48c')
    if (i) {
      const end = plots[i - 1][1] - 0.159
      const gate = r + 6.842
      strip(lane, a, end, 3.018, gate, 'herringbone:#c3b9a4')
      fence(lane(a - 0.111, gate), lane(end - 0.015, gate), 'board', 1.784, board)
      const middle = (a + end) / 2
      fence(lane(middle, gate), lane(middle, i < 4 ? 18.621 : 15.957), 'board', 1.763, '#977b59')
      for (const d of [4.194, 4.552, 4.906]) shrubs.push([...lane(a + 0.297, d), 0.414, '#667647'])
    }
    if ([1, 2, 4].includes(i)) {
      for (const [j, tint] of ['#44474a', '#3d5874', '#424e47'].entries())
        bins.push([...lane(b - 0.654, r + 1.713 + j * 0.744), yaw - Math.PI / 2, tint])
    }
  }
  // The French doors look onto a short lawn enclosed by a red wall.
  fence(lane(35.998, 18.621), lane(52.598, 18.621), 'wall', 1.84, red)
  // The street turns at the glazed short end of each of the
  // broader houses on Forester Road.
  strip(at, -34.649, -28.295, 6.811, 8.162)
  strip(at, -39.412, -35.275, -2.96, -1.605)
  fence(at(-29.226, 7.462), at(-24.858, 4.917), 'board', 1.802, board)
  fence(at(-34.822, -2.357), at(-30.915, -4.618), 'board', 1.743, board)
}

function backs() {
  strip(at, -20.756, 12.359, -1.905, 0.104, 'herringbone:#a49d91')
  strip(at, -3.46, -0.032, 0.104, 6.343, 'herringbone:#a49d91')
  strip(at, -8.152, 2.121, -11.122, -9.032, flags)
  strip(at, 14.688, 16.299, -29.75, -5.097, 'herringbone:#a89e89')
  // The high garden wall on the left is stepped twice at its end.
  fence(at(7.154, -21.421), at(7.097, -16.843), 'wall', 1.878, red)
  fence(at(7.097, -16.843), at(6.984, -11.366), 'wall', 1.707, red)
  fence(at(6.984, -11.366), at(1.883, -11.124), 'wall', 1.56, red)
  fence(at(-8.14, -10.742), at(-20.924, -10.812), 'wall', 1.811, gault)
  fence(at(-20.924, -10.812), at(-26.053, -8.51), 'wall', 1.811, gault)
  fence(at(-7.715, 6.313), at(0.144, 6.376), 'board', 1.809, board)
  for (const x of [-15.451, -10.988, -5.888, -1.02, 4.365, 8.908]) {
    fence(at(x, 6.536), at(x, 14.729), 'board', 1.723, board)
  }
  // Narrow strips of lawn join the back doors to the garages.
  for (const d of [-9.462, -14.378, -21.982, -27.438]) {
    fence(at(d < -27 ? 21.984 : 21.629, d), at(d > -14 ? 29.226 : 30.492, d + 0.352), 'board', 1.778, board)
  }
  for (const [x, d] of [
    [14.112, -0.013],
    [13.415, -0.053],
    [12.728, -0.058],
  ]) {
    bins.push([...at(x, d), yaw, x === 13.415 ? '#395776' : '#424e53'])
  }
  for (const x of [16.412, 17.207]) bins.push([...at(x, -22.763), yaw - Math.PI / 2, '#464c49'])
}

function frontage() {
  strip(avenue, 2.157, 54.493, -7.177, -4.376, greenBed)
  strip(avenue, 2.157, 54.493, -8.449, -7.177, 'flags:#c8bca6')
  strip(avenue, 23.856, 54.493, -10.183, -8.449, 'flags:#c8bca6')
  strip(avenue, 28.804, 44.477, 4.367, 6.316, greenBed)
  strip(avenue, 28.804, 44.477, 6.316, 8.244)
  const turn = kerb([-983.7, 4126.2], [-980.1, 4079.9])
  for (const [, n, face, left, a, b] of houses) {
    const p = face === 2 ? turn : face === 0 ? green : avenue
    const rail = [1.098, -10.184, 9.563, 8.27][face]
    const door = a + (b - a) * (left === (face === 1) ? 0.314 : 0.686)
    const front = face === 0 ? (n <= 202 ? 3.454 : 2.364) : [-1, -12.627, 12.349, 10.814][face]
    strip(p, door - 0.744, door + 0.744, rail, front, 'flags:#d2c7b2', -0.029)
    const hedge = face !== 0 && n !== 171
    boundary(p, a + 0.023, door - 0.759, rail, hedge)
    boundary(p, door + 0.759, b - 0.023, rail, hedge)
    if (face === 1) strip(p, a + 0.157, b - 0.12, -19.514, -21.337, 'flags:#bcad96')
    if (face === 0) strip(p, a + 0.057, b - 0.105, front + 8.017, front + 9.398, 'flags:#beae96')
  }
  // The stepped return on the avenue has a central lift entrance
  // and a service cupboard at the far end. Keep both approaches clear.
  strip(avenue, 5.641, 9.039, -8.427, -9.242)
  strip(avenue, 16.675, 19.51, -8.427, -9.242)
  boundary(avenue, 9.288, 16.45, -7.496, true)
  for (const [a, b] of [
    [20.981, 29.13],
    [11.323, 15.542],
  ]) {
    boundary(paths, a, b, 1.043, false)
  }
  strip(paths, 17.51, 20.968, 1.027, 2.402, flags)
  // Low shrubs between the cycleway and the parallel walk.
  for (const s of [5.501, 6.312, 7.014, 7.796, 15.319, 16.205, 21.844, 22.719, 23.314])
    shrubs.push([...paths(s, -2.731), 0.481, '#7b6d40'])
  for (let s = 3.18; s < 23.84; s += 0.623) {
    if (s > 11.801 && s < 13.347) continue
    shrubs.push([...green(s, -2.491), 0.391 + 0.091 * Math.cos(s * 1.732), s % 3 > 1 ? '#6d8038' : '#857e38'])
  }
}

forester()
backs()
frontage()

export const yards: Yard = {
  edges,
  paving,
  bins,
  shrubs,
  cars: [
    parked(lane(52.023, 7.513), lane(52.023, 2.65), 2, 0.942),
    parked(at(-1.621, 2.026), at(-1.621, -2.116), 4, 0.971),
  ],
  sheds: [
    {
      at: lane(39.209, 17.443),
      yaw: yaw + Math.PI,
      size: [1.746, 1.371, 1.892, 2.174],
      walls: 'matte:' + board,
      roof: 'metal:#6a6a61',
      door: '#886445',
    },
  ],
}
export const signs = [at(6.719, -31.86), at(15.978, -31.5)]
export const lamp = at(7.242, -10.443)
export const bench = at(52.922, -3.186)
export const cycle = paths(16.538, 1.31)
export const planting = [
  paths(3.182, -2.415),
  paths(12.174, -2.375),
  paths(24.662, -2.532),
  green(6.773, -2.564),
  green(16.653, -2.429),
  green(24.441, -2.625),
  avenue(32.373, -5.683),
  avenue(49.38, -5.621),
  at(57.412, 8.535),
  at(56.465, -18.477),
].map((centre, i) => ({ centre, h: 3.796 + (i % 4) * 0.571, w: 1.124 + (i % 3) * 0.189 }))

const { solids, walls } = guards({ ...yards, edges: [...edges, ...low] })
solids.push(['lamp', plot(lamp, yaw, 0.174, 0.174), 5.811])
for (const [j, p] of signs.entries()) solids.push(['plate-' + j, plot(p, yaw, 1.343, 0.096), 0.946])
solids.push(['cycle', plot(cycle, yaw, 0.101, 0.81), 0.803])
solids.push(['bench', plot(bench, yaw, 2.611, 0.556), 0.492])

export default {
  bounds: [-1052, 4122, -960, 4225],
  homes: [...villas, ...coaches, ...garages, flats, ...houses.map(([id]) => id)],
  walls,
  solids,
  trees: planting.map(({ centre: [x, z], h, w }) => [x, z, h, w]),
} satisfies PlacePlan
