import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { guards, parked, plot, type Edge, type Yard } from '../../yardPlan'

// The northern arm of Osprey Drive has the paired houses, side
// entrances and rear studios. Coordinates below are metres north of
// the Hornet Road junction and east of the avenue centre line.
export const yaw = Math.atan2(77.9, 5.4)
export const at = frameAt([-980.1, 4079.9], yaw)
export const houses: [
  id: string,
  number: number,
  start: number,
  end: number,
  front: number,
  leftDoor: boolean,
][] = [
  ['w860629755', 144, 13.976, 19.89, -12.401, false],
  ['w860629756', 146, 8.169, 13.976, -12.345, true],
  ['w860629757', 140, 27.2, 31.311, -12.503, false],
  ['w860629758', 142, 23.096, 27.2, -12.469, true],
  ['w860629759', 136, 39.454, 45.267, -12.159, false],
  ['w860629760', 138, 33.547, 39.454, -12.103, true],
  ['w860629750', 151, 13.957, 19.564, 10.416, true],
  ['w860629751', 153, 8.257, 13.957, 10.558, false],
  ['w860629752', 147, 27.38, 33.087, 10.284, true],
  ['w860629753', 149, 21.78, 27.38, 10.425, false],
  ['w860629754', 145, 35.567, 42.072, 9.789, false],
]

export const flats = ['w694358306', 'w650349231']
export const westGarages = ['w694358309', 'w860629765', 'w860629764', 'w860629763', 'w860629762']
export const eastGarages = ['w860629773', 'w860629774', 'w860629775', 'w860629776', 'w650349240']

// Local heights from the 2022 composite adjusted to the eaves and
// ridge lines visible under the tiles. The corner houses have the
// same pitch as the next row despite a flatter raster section.
export const porter: [id: string, number: number, eaves: number, ridge: number][] = [
  ['w860629746', 1, 7.749, 10.332],
  ['w860629747', 3, 7.611, 10.163],
  ['w860629748', 5, 7.57, 10.101],
  ['w860629749', 7, 7.73, 10.104],
  ['w650349239', 9, 7.543, 10.243],
  ['w650349228', 4, 6.854, 9.836],
  ['w860629815', 6, 7.056, 10],
  ['w694358299', 2, 7.929, 10.247],
]

const edges: Edge[] = []
const paving: NonNullable<Yard['paving']> = []
const shrubs: NonNullable<Yard['shrubs']> = []
const brick = 'gault:#d2b27d'
const coping = 'gault:#dfc398'
const flags = 'flags:#bfb6a7'

function strip(a: number, b: number, left: number, right: number, finish = flags, y = -0.031) {
  paving.push({ ring: [at(a, left), at(b, left), at(b, right), at(a, right)], finish, y })
}
function border(a: number, b: number, z: number, kind: Edge['kind'], height: number, tint = brick) {
  if (b - a < 0.213) return
  edges.push({ kind, line: [at(a, z), at(b, z)], height, tint, coping })
}

function houseGardens() {
  // Continue the existing footways on the outer side of each grass
  // verge, then take short flagged paths through the garden walls.
  strip(6.849, 46.106, -9.837, -7.715, 'flags:#c8c0af')
  strip(6.849, 46.106, -7.715, -4.311, 'grass:#87944f', -0.036)
  strip(7.174, 42.829, 6.464, 8.207, 'flags:#b9ae96')
  strip(7.174, 42.829, 4.311, 6.464, 'grass:#8b944f', -0.036)
  strip(12.684, 22.98, 4.41, 6.517, 'herringbone:#b4aa97', -0.017)
  for (const [, n, a, b, front, left] of houses) {
    const east = n % 2 === 1
    const sign = east ? 1 : -1
    const wall = east ? 8.207 : -9.837
    const door = a + (b - a) * (n === 145 ? 0.274 : east === left ? 0.697 : 0.303)
    strip(door - 0.662, door + 0.662, wall, front + sign * 0.25, 'flags:#cfc6b3')
    // Thin steel railings stand on a plinth. On the central pair to
    // the east a much deeper hedge obscures their lower windows.
    const deep = n === 147 || n === 149
    const spans = [
      [a + 0.018, door - 0.689],
      [door + 0.689, b - 0.018],
    ]
    for (const [lo, hi] of spans) {
      border(lo, hi, wall, deep ? 'wall' : 'rails', deep ? 0.448 : 0.928)
      if (hi - lo > 1 && n !== 145)
        border(
          lo + 0.09,
          hi - 0.093,
          wall + sign * 0.562,
          'privet',
          deep ? 1.416 : (east ? 1.127 : 0.771) + (n % 4) * 0.088,
          n % 3 ? '#5c7033' : '#737a3b'
        )
    }
    const rear = east ? (n === 145 ? 17.826 : 17.49) : -20.051
    const apron = n === 146 ? 0.928 : 1.72
    const tile = n === 146 ? 'flags:#ccad72' : n % 3 ? flags : 'flags:#c8ba9e'
    strip(a + 0.04, b - 0.04, rear - sign * 0.31, rear + sign * apron, tile)
    const lane = left === east ? a + 0.741 : b - 0.741
    strip(lane - 0.446, lane + 0.446, rear + sign * apron, east ? 26.948 : -29.012, tile)
    for (const f of [1, 2, 3])
      shrubs.push([
        ...at(left === east ? b - 0.557 : a + 0.533, rear + sign * (1.83 + 1.249 * f)),
        0.557 + ((f * n) % 4) * 0.093,
        f === 1 ? '#8e7962' : '#688147',
      ])
  }
}

// The studio walls form the ends of the gardens. Timber runs connect
// the party walls to those rear buildings. Leave the two flights of
// steps clear where they rise between the studios.
function rearGardens() {
  for (const [from, to, z = -28.952] of [
    [13.946, 14.352, -33.461],
    [21.206, 21.217],
    [27.095, 27.15],
    [32.394, 32.588],
    [39.357, 39.919],
  ]) {
    edges.push({ kind: 'board', line: [at(from, -19.987), at(to, z)], height: 1.718, tint: '#8c775a' })
  }
  for (const [from, to] of [
    [14.133, 13.127],
    [20.88, 19.808],
    [27.56, 27.346],
    [34.552, 34.221],
  ]) {
    edges.push({ kind: 'board', line: [at(from, 17.371), at(to, 26.753)], height: 1.732, tint: '#866953' })
  }
  for (const [u, v, z] of [
    [20.896, -14.311, -20.019],
    [32.394, -14.366, -20.082],
    [20.88, 11.617, 17.387],
    [34.552, 11.535, 17.445],
  ]) {
    edges.push({ kind: 'board', line: [at(u, v), at(u, z)], height: 1.784, tint: '#78624f' })
  }
  // The long boundary walls on Hornet and Porter Roads drop in steps.
  const wall = (from: Vec2, to: Vec2, h: number) =>
    edges.push({ kind: 'wall', line: [from, to], height: h, tint: brick, coping })
  wall(at(8.097, -19.836), at(7.612, -23.742), 1.86)
  wall(at(7.612, -23.742), at(7.195, -28.622), 1.743)
  wall(at(8.483, 17.426), at(7.713, 21.529), 1.813)
  wall(at(7.713, 21.529), at(6.559, 27.137), 1.715)
  wall(at(45.163, -19.964), at(46.069, -28.658), 1.644)
  wall(at(42.162, 17.711), at(40.533, 26.644), 1.647)
  for (const [lo, hi, z] of [
    [12.691, 14.809, -33.461],
    [20.189, 22.519, -28.868],
    [31.954, 33.894, -28.882],
    [39.242, 40.896, -28.691],
    [12.339, 13.942, 26.824],
    [19.691, 21.169, 32.293],
    [26.881, 27.879, 26.537],
    [33.506, 34.824, 26.469],
  ]) {
    border(lo, hi, z, 'board', 1.776, '#765f49')
  }
  strip(6.122, 46.233, -35.739, -34.386, 'flags:#c4baa3')
  strip(6.117, 41.022, 32.778, 34.972, 'flags:#c4beae')
  strip(4.873, 6.624, -33.286, -10.015, 'herringbone:#b6ad9f')
  strip(4.571, 6.266, 8.207, 33.457, 'grass:#889041', -0.034)
  strip(4.531, 6.976, 9.613, 16.553, 'herringbone:#978778', -0.013)
}

function apartments() {
  strip(-40.283, -5.753, -8.605, -6.847, 'flags:#c5baaa')
  strip(-39.95, -4.967, 6.372, 7.767, 'flags:#bdb29f')
  for (const [sign, z, front] of [
    [-1, -8.647, -10.625],
    [1, 7.844, 9.632],
  ]) {
    strip(-23.837, -20.754, z, front, 'flags:#d2c2ad')
    for (const [a, b] of [
      [-39.382, -23.844],
      [-20.753, -6.658],
    ]) {
      border(a, b, z, 'wall', 0.493)
      border(a + 0.131, b - 0.133, z + sign * 0.473, 'privet', 0.805, '#647039')
    }
  }
  // The red hatchback parks in front of the western wing. Keep the
  // service road behind 148–162 and both returns clear.
  strip(-10.997, -4.431, -6.789, -4.371, 'herringbone:#958f85', -0.024)
  strip(-35.263, -5.927, -20.747, -19.051, 'aggregate:#bcb4a2')
}

function porterPlots() {
  strip(5.331, 43.082, 40.935, 42.273, 'flags:#beb299')
  strip(-8.516, -3.481, 35.178, 41.865, 'flags:#b7b3a2')
  strip(-8.241, -4.667, 45.91, 52.021, 'flags:#b7b3a2')
  strip(2.61, 5.71, 46.788, 48.334, 'flags:#b4a89d')
  for (const u of [12.053, 20.147, 28.298, 36.014]) {
    strip(u - 1.242, u + 1.251, 42.334, 48.641, 'flags:#bbb2a5')
    edges.push({
      kind: 'board',
      line: [at(u - 1.584, 48.507), at(u + 1.606, 48.473)],
      height: 1.764,
      tint: '#77624c',
    })
  }
  const two = frameAt([-945.4, 4113.2], Math.atan2(-8.4, 4.5))
  paving.push({
    ring: [two(3.945, -0.186), two(5.605, -0.186), two(5.605, 2.131), two(3.945, 2.131)],
    finish: flags,
  })
  // The garden of 2 continues beyond the gable behind a short
  // timber gate and a brick wall on the inside of the bend.
  edges.push({
    kind: 'board',
    line: [two(-0.021, -5.461), two(-0.065, -6.512)],
    height: 1.77,
    tint: '#998366',
  })
  edges.push({
    kind: 'wall',
    line: [two(-0.065, -6.512), two(-4.135, -8.91)],
    height: 1.693,
    tint: 'brick:#a36e53',
    coping: 'brick:#a3765d',
  })
  for (const x of [0.692, 1.375, 7.516, 8.251, 8.928]) shrubs.push([...two(x, 0.451), 0.812, '#637839'])
  for (const x of [0.69, 1.388, 2.058, 2.742, 3.393])
    shrubs.push([...two(-x, -5.915 - x * 0.592), 0.87, '#6c803b'])
  for (const z of [42.337, 43.431, 44.255, 45.062, 45.912, 49.317, 50.228, 51.195, 52.131])
    shrubs.push([...at(4.901, z), 0.647 + 0.132 * (z % 2), '#7f8b45'])
}

houseGardens()
rearGardens()
apartments()
porterPlots()
export const yards: Yard = {
  edges,
  paving,
  shrubs,
  cars: [
    parked(at(-7.426, -5.463), at(-4, -5.463), 0, 0.858),
    parked(at(5.715, 13.241), at(5.715, 10.379), 6, 1.001),
    parked(at(15.486, 5.537), at(11.112, 5.537), 2, 1.036),
    parked(at(20.547, 5.552), at(22.054, 5.552), 4, 0.825),
  ],
  bins: [
    [...at(22.193, -27.644), yaw, '#445742'],
    [...at(20.596, -27.661), yaw, '#424748'],
    [...at(35.021, 25.756), yaw + Math.PI, '#3f5b77'],
  ],
}

export const planting = [
  [9.169, -5.732, 5.92, 1.893],
  [30.713, -5.492, 5.134, 1.383],
  [10.422, 5.779, 5.263, 1.626],
  [30.612, 5.783, 4.361, 1.187],
].map(([u, v, h, w]) => ({ centre: at(u, v), h, w }))

export const lamps = [
  { centre: at(-4.825, -29.21), turn: yaw + Math.PI / 2, h: 5.731 },
  { centre: at(-5.177, 22.741), turn: yaw + Math.PI / 2, h: 5.768 },
  { centre: at(23.514, 5.157), turn: yaw + Math.PI, h: 7.407 },
]
export const signs = [
  { centre: at(6.816, -9.124), turn: yaw - Math.PI / 2, label: 'HORNET ROAD' },
  { centre: at(6.955, 5.018), turn: yaw + Math.PI, label: 'OSPREY DRIVE' },
  { centre: at(5.346, 32.474), turn: yaw - Math.PI / 2, label: 'PORTER ROAD' },
  { centre: at(-5.249, 25.257), turn: yaw + Math.PI / 2, label: 'PORTER ROAD' },
]
export const trellis = at(8.257, -20.922)
export const cabinet = at(6.973, -23.906)
const { solids, walls } = guards(yards)
solids.push(['lattice', plot(trellis, yaw + Math.PI / 2, 0.782, 0.066), 1.411])
solids.push(['cabinet', plot(cabinet, yaw - Math.PI / 2, 1.056, 0.439), 1.201])
for (const [i, l] of lamps.entries()) solids.push(['lamp-' + i, plot(l.centre, l.turn, 0.157, 0.157), l.h])
for (const [i, s] of signs.entries()) solids.push(['plate-' + i, plot(s.centre, s.turn, 1.343, 0.112), 0.949])

// Each stair fits between two rear buildings, rising from its own
// garden to a studio door or a roof terrace.
function stair(id: string, origin: Vec2, angle: number) {
  const step = frameAt(origin, angle)
  solids.push(['stairs-' + id, plot(step(2.365, 0.556), angle, 4.717, 1.048), 2.913])
}
stair('146', [-1007.7, 4065.1], Math.atan2(0.3, -6.3))
stair('149', [-951.9, 4060.7], Math.atan2(-0.4, 6.6))

export default {
  bounds: [-1016, 4031, -927, 4122],
  homes: [...flats, ...houses.map(([id]) => id), ...westGarages, ...eastGarages, ...porter.map(([id]) => id)],
  trees: planting.map(({ centre: [x, z], h, w }) => [x, z, h, w]),
  walls,
  solids,
} satisfies PlacePlan
