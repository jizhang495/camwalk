import type { Vec2 } from '../../geo'
import { avenue, eastern, row, studios } from './maythorpePlots'
import { frameAt, type Frame } from './solidSpans'
import { parked, type Edge, type Yard } from './yardPlan'

const paving: NonNullable<Yard['paving']> = []
const edges: Edge[] = []
const shrubs: NonNullable<Yard['shrubs']> = []
const cars: NonNullable<Yard['cars']> = []
const bins: NonNullable<Yard['bins']> = []
const sheds: NonNullable<Yard['sheds']> = []
const stone = 'herringbone:#dbc79f'
const drive = 'herringbone:#d7c9ac'
const grass = 'grass:#829451'
const brick = 'gault:#cfb489:#e3d19e'
const soil = 'aggregate:#8e795e'
export const trees: [number, number, number, number][] = []

function patch(at: Frame, x: number, r: number, z: number, d: number, finish: string, y = -0.032) {
  paving.push({ ring: [at(x, z), at(r, z), at(r, d), at(x, d)], finish, y })
}
function low(a: Vec2, b: Vec2, height = 0.632) {
  edges.push({ kind: 'wall', height, tint: brick, coping: 'castConcrete:#e0cb9c', line: [a, b] })
}
function timber(a: Vec2, b: Vec2) {
  edges.push({ kind: 'board', height: 1.784, tint: '#85715a', line: [a, b] })
}
function plants(a: Vec2, b: Vec2, h = 0.954) {
  edges.push({ kind: 'privet', height: h, depth: 0.603, tint: '#60733b', line: [a, b] })
}
function bush(a: Vec2, size: number, tint = '#748844') {
  shrubs.push([...a, size, tint])
}

// Low stock-brick walls, narrow door paths and an open pavement.
// The front bed at 281 is on the other side of the entrance.
function garden(at: Frame, a: number, b: number, right: boolean) {
  const gate = a + (b - a) * (right ? 0.672 : 0.328)
  patch(at, a, b, 0, 3.062, grass)
  patch(at, gate - 0.693, gate + 0.693, -0.057, 3.182, stone, -0.018)
  for (const [l, r] of [
    [a, gate - 0.714],
    [gate + 0.714, b],
  ]) {
    low(at(l, 2.948), at(r, 2.948))
    if (r - l > 1.33) plants(at(l + 0.139, 2.472), at(r - 0.139, 2.472))
    bush(at((l + r) / 2, 1.887), 0.658)
  }
}

function west() {
  for (const { a, b, n } of row) {
    const right = n === 271 || n === 259 || n === 263 || n === 267
    garden(avenue, a, b, right)
    patch(avenue, a, b, -11.231, -15.56, 'flags:#b6957a')
    if (n !== 271) {
      const single = n === 257 || n === 261 || n === 265 || n === 269
      if (single) timber(avenue(b, 0), avenue(b + 1.612, 0))
      timber(avenue(b, -11.234), avenue(b, -15.438))
    }
  }
  low(avenue(48.134, -11.024), studios[3], 1.796)
  low(avenue(-0.151, -11.034), studios[2], 1.796)
  patch(avenue, -0.112, 48.116, 3.072, 5.481, stone)
  patch(avenue, 3.293, 44.883, 5.499, 7.162, grass)
  for (const [x, height] of [
    [10.081, 5.782],
    [26.041, 6.223],
    [39.677, 6.884],
  ]) {
    trees.push([...avenue(x, 6.416), height, 1.681])
  }
  for (let i = 0; i < 8; i++) bush(avenue(48.514, -1.251 - i * 1.237), 0.794, i % 2 ? '#71843b' : '#69804a')
  patch(avenue, 48.161, 49.247, 0.247, -10.294, soil)
  bush(avenue(48.542, -0.401), 0.896, '#a1a14b')
}

function east() {
  for (const [i, a] of [0, 5.323, 14.076, 19.423, 28.587, 33.797, 41.461].entries()) {
    const b = a + [5.323, 5.226, 5.347, 5.357, 5.21, 5.28, 5.145][i]
    garden(eastern, a, b, i === 0 || i === 2 || i === 5 || i === 6)
    patch(eastern, a, b, -8.177, -10.187, 'flags:#c4b18e')
    if (i === 4 || i === 0 || i === 2) timber(eastern(b, -8.571), eastern(b, -15.989))
    else if (i !== 6) {
      timber(eastern(b + 0.101, -0.313), eastern(b + 0.101, -15.922))
      timber(eastern(b + 0.101, -0.301), eastern(b + (i === 5 ? 2.287 : 3.329), -0.301))
    }
  }
  low(eastern(-0.196, -8.33), eastern(-0.196, -16.147), 1.766)
  timber(eastern(46.838, -8.116), eastern(46.838, -16.33))
  patch(eastern, -0.276, 46.765, 3.097, 5.371, stone)
  patch(eastern, 1.247, 41.939, 5.373, 7.219, grass)
  for (const [x, h] of [
    [8.926, 5.174],
    [21.618, 5.371],
    [37.216, 5.448],
  ]) {
    trees.push([...eastern(x, 6.387), h, 1.448])
  }
  patch(eastern, 24.829, 32.969, 4.847, 7.321, 'asphalt:#777775', -0.018)
  cars.push(parked(eastern(28.576, 5.779), eastern(31.057, 5.779), 6, 0.964))
  const end = frameAt([-808.2, 4308.8], Math.atan2(-1, 4.2))
  for (const x of [0, 5.601]) {
    garden(end, x, x + 4.316, true)
    patch(end, x, x + 4.316, 3.083, 6.218, stone)
  }
}

// Paving follows the front lines. At the driveway beside No. 16
// the low wall continues back to the residents’ gate.
function maythorpe() {
  const at = frameAt([-850.2, 4244.3], Math.atan2(-2.3, 3))
  patch(at, -4.269, 7.504, -0.112, 0.904, stone)
  patch(at, -4.248, 0.042, -9.679, 0.047, stone)
  low(at(-4.198, -9.509), at(-1.319, -9.509), 1.682)
  timber(at(-1.319, -9.509), at(-0.251, -9.509))
  patch(at, -2.724, 7.315, -9.907, -12.066, 'flags:#b9aa8e')
  timber(at(-4.197, -9.656), at(-4.197, -19.931))
  timber(at(-4.197, -19.931), at(11.464, -19.931))
  timber(at(11.464, -19.931), at(11.464, -9.485))
  timber(at(3.482, -9.917), at(3.482, -19.889))
  sheds.push({
    at: at(-2.31, -18.682),
    yaw: Math.atan2(-2.3, 3),
    size: [2.327, 1.685, 1.756, 2.081],
    walls: 'matte:#8c7658',
    roof: 'metal:#616457',
    door: '#806d59',
  })
  bush(at(2.735, -17.262), 0.911)
  bush(at(0.739, -19.007), 0.748)
  for (const x of [0.367, 1.131, 3.212, 3.683, 6.205, 6.883])
    bush(at(x, 0.407), x > 3 ? 0.764 : 0.822, x > 3 ? '#889847' : '#67853b')
  for (const [x, r] of [
    [12.128, 16.043],
    [18.806, 27.16],
    [29.74, 38.116],
  ]) {
    patch(at, x, r, -4.873, 0.614, drive)
    for (let j = 0; j < 3; j++) bush(at(x + 0.536 + j * 0.533, -3.861), 0.563)
    patch(at, x, r, -11.764, -13.53, 'flags:#baae97')
  }
  patch(at, 7.531, 12.108, -8.629, 0.833, stone)
  patch(at, 16.057, 18.787, -8.617, 0.513, stone)
  patch(at, 27.224, 29.72, -8.611, 0.338, stone)
  patch(at, 39.849, 43.469, -0.966, 0.42, stone)
  for (const [a, b] of [
    [7.682, 11.994],
    [16.081, 18.741],
    [27.305, 29.651],
  ])
    timber(at(a, -8.52), at(b, -8.52))
  cars.push(parked(at(9.378, -5.344), at(9.378, -3.361), 6, 0.941))
  cars.push(parked(at(25.267, -1.949), at(25.267, -4.827), 4, 0.915))
  bins.push([...at(28.319, -6.91), Math.atan2(-2.3, 3), '#485451'])
  patch(at, -28.844, -16.789, 0.579, 1.767, stone)
  patch(at, -15.006, -6.203, -0.482, 1.047, stone)
  patch(at, -15.238, -5.407, -4.282, -6.225, 'flags:#b49f88')
  const first = frameAt([-879.4, 4202.3], Math.atan2(-3.8, -0.8))
  patch(first, -0.113, 7.974, -0.139, 6.547, drive)
  patch(first, 8.004, 13.599, -4.884, 6.422, stone)
  patch(first, 13.618, 17.152, 2.006, 6.187, drive)
  timber(first(8.206, -4.694), first(13.433, -4.694))
  cars.push(parked(first(11.437, 1.859), first(11.437, 4.571), 3, 0.943))
  for (let i = 0; i < 5; i++) bush(first(3.203 + i * 0.456, 0.717), 0.677)
}

west()
east()
maythorpe()
export const yards: Yard = { paving, edges, cars, shrubs, bins, sheds }
