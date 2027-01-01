import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { guards, offset, parked, plot, post, type Edge, type Quad, type Yard } from '../../yardPlan'

export const pairs: [string, number, number, boolean][] = [
  ['w995663268', 208, 2, false],
  ['w995663267', 210, 2, true],
  ['w995663263', 212, 2, false],
  ['w995663262', 214, 2, true],
  ['w995663258', 240, 1, true],
  ['w995663256', 242, 1, false],
  ['w995663257', 244, 1, true],
  ['w995663255', 246, 1, false],
]
export const lowerFlats = ['w1201814950', 'w1255736754']
export const avenueFlats = ['w995663245', 'w1087794828', 'w1087794829', 'w1087794832']
export const garages = ['w995663249', 'w995663250', 'w995663254']

// The two photographs from Nos. 226 and 240 show a 2.92 m step in
// the long elevation. Leave the narrow gap to the detached house.
// https://www.rightmove.co.uk/house-prices/details/d77f24cd-f376-44bf-8a4c-2780c5759439
export const ospreyCorner: Quad[] = [
  [
    [-940.012, 4235.055],
    [-948.791, 4218.934],
    [-955.156, 4222.4],
    [-946.378, 4238.521],
  ],
  [
    [-946.23, 4217.539],
    [-949.9, 4210.8],
    [-956.1, 4214.2],
    [-952.4, 4220.9],
  ],
]

// On the east end of 290–304, the blank return is set back from
// the neighbouring gable by the width of a low brick store. The two
// oblique views put its width close to 4.8 m and its depth near 3.6 m.
// https://www.onthemarket.com/details/18630241/
export const avenueEnd: Vec2[] = [
  [-878.1, 4313.5],
  [-871.2, 4303.8],
  [-856.715, 4314.136],
  [-851.915, 4307.536],
  [-873.3, 4292.3],
  [-885, 4308.6],
]
export const link: Quad = [
  [-850.243, 4313.329],
  [-854.102, 4310.543],
  [-856.213, 4313.445],
  [-852.356, 4316.23],
]
export const gate: Quad = [
  [-825.045, 4326.028],
  [-827.873, 4323.986],
  [-828.649, 4325.062],
  [-825.821, 4327.104],
]
export const lamp: Vec2 = [-952.018, 4198.914]
export const posts: Vec2[] = [
  [-949.137, 4194.211],
  [-947.114, 4197.848],
  [-944.61, 4203.758],
  [-942.663, 4210.025],
]
const east: Vec2[] = [
  [-800.7, 4334.1],
  [-872.2, 4280],
]
const west: Vec2[] = [east[1], [-912.2, 4250.5]]
const bend: Vec2[] = [west[1], [-921.7, 4242]]
const north: Vec2[] = [bend[1], [-939.8, 4208.1]]
const green: Vec2[] = [
  [-1007, 4237.5],
  [-948.2, 4206],
]
const court: Vec2[] = [
  [-962.8, 4248.9],
  [-987.8, 4263.9],
]
const side: Vec2[] = [east[1], [-892, 4307.7]]
const cycle: Vec2[] = [east[0], [-814.8, 4380.8]]
const asphalt = 'asphalt:#776e6b'
const grass = 'grass:#929954'
const brick = 'gault:#d3b586:#e2d0ac'
const stone = 'flags:#c8b698'
const blocks = 'herringbone:#b8ad9c'
const paving: NonNullable<Yard['paving']> = []
const shrubs: NonNullable<Yard['shrubs']> = []
const edges: Edge[] = []
const cars: NonNullable<Yard['cars']> = []
export const rails: Edge[] = []
export const trees: [number, number, number, number][] = []

function surface(ring: Vec2[], finish: string, y = -0.033) {
  paving.push({ ring, finish, y })
}
function strip(line: Vec2[], from: number, to: number, r: number, end: number, finish: string, y = -0.033) {
  surface(
    [offset(line, from, r), offset(line, to, r), offset(line, to, end), offset(line, from, end)],
    finish,
    y
  )
}
function boundary(line: Vec2[], a: number, b: number, d: number, low = false) {
  const target = low ? rails : edges
  target.push({
    kind: 'rails',
    height: low ? 1.034 : 1.096,
    tint: brick,
    coping: 'castConcrete:#dfceaa',
    line: [offset(line, a, d), offset(line, b, d)],
  })
}
type Cut = (offset: number) => Vec2
function path(start: Cut, end: Cut, outer = -7.31) {
  function band(a: number, b: number, tint: string, y: number) {
    surface([start(a), end(a), end(b), start(b)], tint, y)
  }
  band(-4.416, -5.459, grass, -0.033)
  band(-5.459, -5.571, 'castConcrete:#c8bdb1', -0.022)
  band(-5.571, outer + 0.099, asphalt, -0.027)
  band(outer + 0.099, outer, 'castConcrete:#c9bbb0', -0.021)
}
function yard(
  line: Vec2[],
  a: number,
  b: number,
  d: number,
  depth: number,
  x: number,
  half: number,
  low = false
) {
  const direction = Math.sign(d)
  strip(line, a, b, d, depth, grass, -0.037)
  strip(line, x - half, x + half, d - direction * 0.212, depth + direction * 0.186, stone, -0.014)
  boundary(line, a, x - half - 0.058, d, low)
  boundary(line, x + half + 0.058, b, d, low)
  for (const [i, u] of [a + 0.716, b - 0.746].entries())
    if (Math.abs(u - x) > half + 0.477) {
      shrubs.push([...offset(line, u, d + direction * 0.632), 0.559 + 0.08 * i, i ? '#738344' : '#707d43'])
    }
}
function tree(line: Vec2[], s: number, d: number, h: number, w: number) {
  trees.push([...offset(line, s, d), h, w])
}

// The trunk positions agree in the near view of the entrance and
// the long view from the approach. The spacing increases past the bend.
// https://www.geograph.org.uk/photo/8065741
function avenue() {
  // Cut each band just under the return pavement. The roads
  // meet obliquely, so a square end leaves grass across the walk.
  path(
    (r) => offset(east, -0.659, r),
    (r) => offset(east, 85.27 + 0.027 * r, r)
  )
  path(
    (r) => offset(west, 4.389 + 0.015 * r, r),
    (r) => offset(west, 45.312 - 0.009 * r, r)
  )
  yard(east, 27.986, 52.117, -7.487, -10.175, 38.31, 1.294)
  yard(east, 56.855, 82.981, -7.491, -10.239, 69.989, 1.317)
  yard(west, 7.318, 42.248, -7.492, -10.718, 24.128, 1.501)
  strip(east, 52.117, 56.855, -7.314, -13.338, blocks, -0.023)
  strip(east, 23.923, 27.986, -7.31, -8.493, stone, -0.026)
  strip(side, 10.729, 30.702, -4.391, -6.302, grass)
  boundary(side, 10.734, 30.511, -4.947)
  for (const [s, d, h, w] of [
    [29.836, -4.326, 5.181, 2.244],
    [53.521, -4.463, 7.273, 2.954],
    [63.83, -4.058, 6.041, 2.649],
    [74.771, -4.224, 5.263, 2.481],
    [82.245, -4.137, 5.484, 2.531],
  ])
    tree(east, s, d, h, w)
  for (const [s, d, h, w] of [
    [9.368, -4.196, 5.672, 2.627],
    [25.637, -4.287, 5.714, 2.609],
    [38.208, -4.133, 5.884, 2.488],
  ])
    tree(west, s, d, h, w)
  for (const [line, a, b] of [
    [east, 40.331, 51.62],
    [east, 57.315, 67.338],
    [west, 26.119, 41.434],
  ] as const) {
    edges.push({
      kind: 'privet',
      height: 0.881,
      tint: '#596d3b',
      depth: 0.531,
      line: [offset(line, a, -8.049), offset(line, b, -8.049)],
    })
  }
  // The private wall and gate behind the return stop short of
  // the service lane. The separately mapped cycle path stays open.
  edges.push({
    kind: 'wall',
    height: 1.965,
    line: [[-825.6, 4334.6], [-822.309, 4331.014], [-826.474, 4328.007], gate[3]],
    tint: brick,
  })
  boundary(east, 18.67, 23.914, -7.512)
  yard(cycle, 8.848, 26.816, 2.33, 5.136, 18.066, 1.369, true)
  strip(cycle, 8.801, 26.824, 1.384, 2.212, stone, -0.024)
}

function corner() {
  const joint = (r: number) => offset(bend, 12.747549 - r * 0.177056, r)
  path((r) => offset(bend, 4.405 + 0.085 * r, r), joint, -7.812)
  path(joint, (r) => offset(north, 33.12, r), -7.812)
  yard(bend, 5.106, 11.435, -8.011, -11.866, 9.011, 0.588)
  strip(bend, 11.435, 14.421, -8.024, -11.838, grass)
  strip(bend, 13.237, 14.515, -7.778, -11.963, stone, -0.013)
  boundary(bend, 11.47, 13.16, -8.024)
  boundary(north, -0.844, 1.209, -8.024)
  yard(north, 1.23, 6.492, -8.019, -12.613, 5.359, 0.584)
  yard(north, 8.201, 13.473, -8.032, -13.183, 9.947, 0.58)
  yard(north, 14.844, 32.954, -8.04, -12.988, 25.043, 1.372)
  edges.push({
    kind: 'board',
    height: 1.769,
    tint: '#86654a',
    line: [
      [-938.702, 4244.541],
      [-940.409, 4242.783],
    ],
  })
  tree(north, 12.889, -4.648, 4.302, 2.093)
  tree(north, 36.883, -6.021, 5.155, 2.724)
  // Low shrubs mark the edge of the square and the openings
  // onto the lower flats, clear of the two through paths.
  strip(north, 33.131, 38.416, -4.413, -9.947, blocks, -0.017)
  boundary(north, 33.237, 40.701, -9.344, true)
  strip(green, 8.153, 63.096, 0.767, 1.323, stone, -0.024)
  for (const [a, b, x, d] of [
    [8.35, 13.417, 9.881, 5.294],
    [13.517, 18.637, 16.996, 5.227],
    [22.294, 26.538, 23.54, 4.932],
    [26.599, 30.857, 29.47, 4.869],
  ])
    yard(green, a, b, 1.558, d, x, 0.606, true)
  yard(green, 35.68, 55.881, 1.512, 3.677, 51.923, 1.047, true)
  boundary(green, 55.94, 62.865, 1.568, true)
  for (let i = 0; i < 7; i++)
    shrubs.push([
      ...offset(green, 56.534 + i * 0.88, 2.301),
      0.547 + 0.082 * (i % 3),
      i % 2 ? '#7e964a' : '#65783e',
    ])
  strip(court, 3.023, 25.49, 1.775, 4.653, blocks, -0.026)
  surface(
    [
      [-958.212, 4246.02],
      [-955.116, 4251.014],
      [-955.182, 4252.051],
      [-951.5, 4257.6],
      [-956.4, 4261.7],
      [-959.275, 4256.629],
      [-959.27, 4255.421],
      [-963.022, 4249.015],
    ],
    blocks,
    -0.023
  )
}

// The flats have allocated parking behind the service doors.
// The spaces face the mapped service lane w1165498599. Estimate
// their positions between the lane and the back of the galleries.
// https://www.onthemarket.com/details/18630241/
// https://democracy.cambridge.gov.uk/documents/s38187/Phases%2010%2011%20S-2646-16-RM%2016-1769-REM.pdf#page=17
function parkingCourt() {
  const first: Vec2[] = [
    [-831.7, 4338.7],
    [-865.9, 4327.9],
  ]
  const second: Vec2[] = [first[1], [-892, 4307.7]]
  const joint = offset(first, 35.549, 1.763)
  const point = offset(second, 0.244, 14.41)
  surface([offset(first, 1.368, 1.763), joint, point, offset(first, 1.368, 3.319)], blocks, -0.03)
  surface([joint, offset(second, 17.091, 1.763), offset(second, 17.091, 14.122), point], blocks, -0.03)
  // A pale strip of blocks separates consecutive bays.
  for (const [line, start, n, used] of [
    [first, 12.812, 8, [0, 5]],
    [second, 1.008, 6, [1, 4]],
  ] as const) {
    const bay = 2.513
    for (let i = 0; i <= n; i++) {
      const x = start + bay * i
      strip(line, x - 0.047, x + 0.047, 2.016, 6.839, 'castConcrete:#d8c9ac', -0.012)
    }
    for (const i of used) {
      const x = start + bay * (0.5 + i)
      cars.push(parked(offset(line, x, 4.646), offset(line, x, i % 2 ? 2.516 : 6.731), i + 1, 0.931))
    }
  }
}

avenue()
corner()
parkingCourt()
export const yards: Yard = { paving, edges, shrubs, cars }
const { walls, solids } = guards({ ...yards, edges: [...edges, ...rails] })
solids.push(['link', link, 3.143], ['store', gate, 3.101], ['lamp', plot(lamp, 0, 0.164, 0.164), 7.478])
for (const [i, p] of posts.entries()) solids.push(['post-' + i, post(p, 0.153), 0.959])
export default {
  bounds: [-1000, 4193, -802, 4360],
  homes: [...pairs.map((p) => p[0]), ...lowerFlats, ...avenueFlats, ...garages, 'w1201814949'],
  trees,
  walls,
  solids,
} satisfies PlacePlan
