import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { bushes, guards, plot, post, type Yard } from '../../yardPlan'

// Metres along the facade, then out towards the street. The front surveys
// differ from the map by 2–3 m. One set of stations serves the masonry,
// wall cuts, entrances and paths. Each third value gives the approach length.
type Frontage = [width: number, door: number, path: number]
function terrace(origin: Vec2, yaw: number, eaves: number, ridge: number, fronts: Frontage[]) {
  let width = 0
  const homes = fronts.map(([span, door, reach]) => {
    const x = width
    width += span
    return { x, span, door, reach }
  })
  return { origin, yaw, eaves, ridge, width, homes, at: frameAt(origin, yaw) }
}

export type Terrace = ReturnType<typeof terrace>
export const depth = 5.89

// The Redmayne Arnold & Harris brochure shows the widened east end of
// the three, a conservatory out back and a shallow barrel canopy in front.
export const turning = terrace([-1849.479, 2790.026], 2.889532, 4.882, 6.646, [
  [12.82, 8.88, 1.92],
  [8.39, 3.29, 7.64],
  [8.4, 4.33, 8.41],
])
export const extension = 4.49
export const conservatory = { left: 7.16, right: 12.159, back: -8.315 }
export const columns = [8.128, 10.061]

// Viewed across the close, there are three roofs stepping back towards
// Stulpfield. The right-hand pair has a lean-to store and a timber gable.
const east: Vec2 = [-1874.908, 2735.072]
const northYaw = -0.25239
const front = frameAt(east, northYaw)
const lower = terrace(front(-41.59, 5.222), northYaw, 4.847, 6.514, [
  [8.34, 3.1, 4.78],
  [8.35, 4.46, 4.89],
  [8.35, 3.2, 4.94],
])
export const solarPair = terrace(front(-16.55, 2.612), northYaw, 4.847, 6.514, [
  [8.28, 5.32, 5.68],
  [8.27, 3.39, 4.51],
])
export const corner = terrace(east, northYaw, 4.847, 6.514, [
  [8.11, 3.593, 5.49],
  [8.619, 3.53, 4.04],
])
export const store = { width: 8.056, out: 2.414 }
export const rearGable = { left: 0, upper: 2.172, right: 7.997, back: -9.546 }
export const porch = { left: 10.377, right: 12.897, out: 1.734, pier: 0.336 }

// The mapped garage at the east end sits farther west than the roof
// survey. Keep its wall and access intact, including a passable gap.
const south = terrace([-1883.125, 2768.456], 2.91643, 4.958, 6.609, [
  [6.644, 3.404, 13.07],
  [8.47, 4.71, 12.01],
  [8.47, 4.78, 10.87],
  [8.47, 3.38, 9.91],
  [8.47, 4.91, 8.59],
])
export const west = terrace([-1946.416, 2786.51], 1.396734, 4.978, 6.651, [
  [8.57, 5.6, 7.33],
  [8.57, 4.57, 7.14],
  [8.57, 4.67, 6.76],
  [8.57, 3.06, 6.02],
  [8.57, 4.83, 5.89],
  [8.57, 4.75, 6.07],
  [8.57, 4.29, 5.53],
])
export const stulp = terrace([-1825.533, 2685.173], -1.806511, 4.792, 6.476, [
  [8.463, 2.53, 16.69],
  [8.463, 4.81, 12.75],
  [8.463, 3.56, 10.83],
  [8.463, 4.7, 8.97],
])

export const rows = {
  w179424771: [turning],
  w179424801: [lower, solarPair, corner],
  w179424781: [south],
  w179424787: [west],
  w179424791: [stulp],
}

function outline(row: Terrace) {
  const { at, width } = row
  const ring: Vec2[] = []
  if (row === turning) ring.push(at(0, 0.15), at(extension, 0.15), at(extension, 0))
  else if (row === corner) ring.push(at(0, store.out), at(store.width, store.out), at(store.width, 0))
  else ring.push(at(0, 0))
  ring.push(at(width, 0), at(width, -depth))
  const rear = row === turning ? conservatory : row === corner ? rearGable : null
  if (rear) {
    const { left, right, back } = rear
    ring.push(at(right, -depth), at(right, back), at(left, back))
    if (left > 0) ring.push(at(left, -depth))
  }
  if (rear?.left !== 0) ring.push(at(0, -depth))
  return ring.flat()
}

export const sladwellWalls = Object.fromEntries(
  Object.entries(rows).map(([id, run]) => [
    id,
    { corners: run.length === 3 ? 12 : 4, ring: outline(run[0]), parts: run.slice(1).map(outline) },
  ])
)

// A curved edge separates the gravel sweep at No. 1 from the shrubs.
// Carry the drive just under the kerb of the turning head.
const door = turning.at
const edge: Vec2[] = [
  [-4.05, 1.67],
  [1.25, 1.3],
  [4.4, 1.47],
  [7.51, 1.59],
  [8.15, 1.91],
  [10.32, 1.91],
  [11.42, 2.79],
  [12.67, 3.82],
]
export const rim = edge.map(([u, v]) => door(u, v))
export const gravel = [...rim, door(12.67, 7.52), door(0.41, 6.82), door(-3.21, 4.65)]
export const screen = [door(-4.05, 1.67), door(0.2, 1.42)]
const paving: NonNullable<Yard['paving']> = []
for (const row of Object.values(rows).flat()) {
  const { at } = row
  for (const home of row.homes) {
    const x = home.x + home.door,
      r = home.reach
    const start = row === corner && home.x === 0 ? store.out : -0.028
    const half = row === turning && home.x === 0 ? 1.423 : 0.499
    paving.push({
      ring: [at(x - half, start), at(x + half, start), at(x + half, r), at(x - half, r)],
      finish: row === stulp ? 'asphalt:#8f877c' : 'stone:#a59988',
      y: 0.022,
    })
  }
}
// The rear photograph of the extended house shows a narrow paved terrace.
paving.push({
  ring: [door(1, -5.88), door(7.18, -5.88), door(7.18, -8.827), door(1, -8.827)],
  finish: 'stone:#a69b88',
  y: 0.019,
})
paving.push({
  ring: [door(7.17, -8.282), door(12.31, -8.282), door(12.31, -8.847), door(7.17, -8.847)],
  finish: 'stone:#a69b88',
  y: 0.018,
})
// The cover view of No. 4 shows full-width paving at the folding doors.
paving.push({
  ring: [front(0, -9.47), front(8.045, -9.47), front(8.045, -12.815), front(0, -12.815)],
  finish: 'stone:#b2ada5',
  y: 0.021,
})
// A return brings the last two houses to the end of the western lane.
paving.push({
  ring: [
    west.at(5.11, 7.29),
    west.at(6.1, 7.29),
    west.at(10.82, 6.91),
    west.at(10.82, 8.18),
    west.at(5.11, 8.29),
  ],
  finish: 'stone:#a59988',
  y: 0.02,
})

// Retain the existing garage doors and individual accesses. The road
// stops short of the cross row. Extend hardstanding to the thresholds.
const lane = frameAt([-1810.1, 2737.1], 1.306909)
const apron = (ring: Vec2[]) =>
  paving.push({
    ring: ring.map(([u, v]) => lane(u, v)),
    finish: 'asphalt:#837b72',
    y: 0.013,
  })
apron([
  [29.42, -8.295],
  [44.44, -8.817],
  [44.44, -4.35],
  [29.42, -4.35],
])
apron([
  [33.236, -4.35],
  [44.44, -4.35],
  [44.44, -8.068],
  [45.221, -8.068],
  [45.527, 6.467],
  [43.596, 6.935],
  [35.039, 7.26],
  [34.831, 3.841],
  [33.236, 3.914],
])

// Keep the brick screen behind the diagonal return of the footpath.
// The iron gate meets the front path between two wall piers.
export const gardenFront = [
  [front(8.114, 4.022), front(11.092, 3.474)],
  [front(12.151, 3.279), front(16.736, 2.435)],
]
export const gate = [gardenFront[0][1], gardenFront[1][0]]
export const lamp = front(21.291, -8.715)

// No. 4's back garden has board fences and a covered terrace beyond
// the lawn. A low roof shows in the survey at its western edge.
export const slide = { at: front(7.147, -15.604), yaw: northYaw + 1.134 }
export const seating = [
  { u: 6.156, v: -12.162, w: 2.262, d: 0.772, h: 0.708 },
  { u: 6.307, v: -10.317, w: 2.219, d: 0.766, h: 0.707 },
  { u: 5.581, v: -11.226, w: 1.663, d: 0.818, h: 0.437 },
  { u: 0.573, v: -12.459, w: 0.897, d: 2.842, h: 0.939 },
  { u: 4.321, v: -11.211, w: 0.768, d: 0.912, h: 0.724 },
]
export const gardens: Yard = {
  paving,
  edges: [
    // The measured hedge and shed group behind the last southern
    // terrace leave the agricultural opening at the west turn clear.
    {
      kind: 'hedge',
      line: [
        [-1927.441, 2792.619],
        [-1924.127, 2792.783],
        [-1921.37, 2791.336],
        [-1921.68, 2787.587],
        [-1925.49, 2786.135],
      ],
      height: 2.354,
      depth: 1.391,
      tint: '#47652c',
    },
    {
      kind: 'board',
      line: [
        [-1925.49, 2786.135],
        [-1924.39, 2773.151],
        [-1925.81, 2766.906],
      ],
      height: 1.634,
      tint: '#876846',
    },
    { kind: 'board', line: [door(12.918, -19.711), door(12.918, 6.239)], height: 1.735, tint: '#58554e' },
    {
      kind: 'board',
      line: [screen[0], door(-4.05, -19.711), door(12.918, -19.711)],
      height: 1.628,
      tint: '#59574d',
    },
    {
      kind: 'privet',
      line: [door(20.129, 0.435), door(20.129, 6.677)],
      height: 1.761,
      tint: '#4c562e',
      depth: 1.079,
    },
    { kind: 'wall', line: [front(16.736, 2.435), front(16.736, -0.08)], height: 0.614, tint: '#ae7959' },
    { kind: 'wall', line: [front(16.736, -5.76), front(16.736, -14.657)], height: 1.686, tint: '#aa7050' },
    {
      kind: 'privet',
      line: [front(16.311, -6.18), front(16.311, -14.44)],
      height: 3.144,
      tint: '#4d5224',
      depth: 1.354,
    },
    {
      kind: 'privet',
      line: [solarPair.at(6.791, 0.345), solarPair.at(6.791, 4.121)],
      height: 1.179,
      tint: '#4b6027',
    },
    {
      kind: 'privet',
      line: [west.at(17.49, 0.42), west.at(17.49, 5.77), west.at(20.92, 5.77)],
      height: 1.567,
      tint: '#49552a',
    },
    {
      kind: 'privet',
      line: [west.at(22.7, 5.67), west.at(25.19, 5.515), west.at(25.19, 0.34)],
      height: 1.742,
      tint: '#4b5926',
    },
    {
      kind: 'hedge',
      line: [west.at(50.789, 0.62), west.at(50.789, 4.83), west.at(53.31, 4.83)],
      height: 1.021,
      tint: '#567129',
    },
    { kind: 'board', line: [south.at(4.263, -7.416), south.at(4.263, -15.205)], height: 1.68, tint: '#83674f' },
    {
      kind: 'board',
      line: [front(8.103, -5.885), front(8.103, -25.974), front(0.035, -25.974), front(0.035, -9.527)],
      height: 1.729,
      tint: '#916d49',
    },
  ],
  sheds: [
    {
      at: [-1917.724, 2782.61],
      yaw: south.yaw,
      size: [3.268, 2.52, 2.337, 3.148],
      walls: 'wood:#765a42',
      door: '#4a4c42',
      roof: 'felt:#454748',
    },
    {
      at: front(1.628, -24.475),
      yaw: northYaw,
      size: [2.817, 2.742, 2.233, 2.233],
      walls: 'matte:#87613c',
      door: '#625443',
      roof: 'felt:#4f514e',
    },
  ],
  shrubs: [
    [...door(0.362, 0.564), 1.983, '#66503d'],
    [...door(1.589, 0.64), 1.14, '#4a542f'],
    [...door(2.346, 0.914), 1.761, '#536938'],
    [...door(3.52, 0.701), 2.157, '#35462b'],
    [...door(4.724, 0.739), 1.119, '#33472b'],
    [...door(5.697, 0.816), 1.499, '#4d601d'],
    [...door(6.952, 0.839), 1.431, '#586b2f'],
    [...door(7.583, 1.159), 0.59, '#6a6428'],
    [...door(11.01, 0.651), 1.547, '#456124'],
    [...door(11.638, 1.233), 1.278, '#506428'],
    [...door(12.19, 2.513), 0.98, '#626537'],
    [...door(22.7, 0.816), 1.1, '#614835'],
    [...front(6.047, 3.311), 2.257, '#436329'],
    [...front(7.261, 3.25), 2.026, '#586627'],
    [...front(9.304, 1.166), 1.288, '#525823'],
    [...front(9.427, 2.887), 1.913, '#527326'],
    [...front(15.855, 1.392), 1.958, '#44622b'],
    [...solarPair.at(13.207, 1.2), 1.139, '#535935'],
    [...south.at(1.244, 1.045), 1.274, '#587338'],
    [...south.at(28.505, 1.737), 1.204, '#544836'],
    [-1923.782, 2773.436, 2.307, '#506f33'],
    [-1922.713, 2774.617, 2.147, '#4e622e'],
    [-1921.146, 2789.103, 2.245, '#536224'],
    [...west.at(2.1, 1.231), 1.415, '#556731'],
    [...west.at(15.647, 1.597), 1.113, '#575834'],
    [...west.at(32.6, 1.459), 1.691, '#50642a'],
    [...west.at(51.6, 1.453), 1.172, '#536a34'],
    [...stulp.at(17.81, 1.243), 1.617, '#486833'],
  ],
  bins: [
    [...corner.at(14.14, -8.24), northYaw, '#36587b'],
    [...turning.at(14.18, 0.641), turning.yaw, '#474742'],
    [...west.at(14.814, 0.491), west.yaw, '#47596f'],
    [...stulp.at(15.389, 0.534), stulp.yaw, '#475047'],
  ],
}

const boundary = guards(gardens)
export default {
  bounds: [-1947, 2682, -1791, 2812],
  homes: Object.keys(rows),
  walls: [
    ...boundary.walls,
    ['screen', screen, 0.106, 1.676],
    ['gate', gate, 0.063, 0.703],
    ...gardenFront.map((line, i): NonNullable<PlacePlan['walls']>[number] => ['wall-' + i, line, 0.232, 0.692]),
  ],
  solids: [
    ...boundary.solids,
    ...bushes(gardens),
    ...columns.map((x, i): NonNullable<PlacePlan['solids']>[number] => [
      'post-' + i,
      post(door(x, 1.061), 0.081),
      2.664,
    ]),
    ...[porch.left + porch.pier / 2, porch.right - porch.pier / 2].map(
      (x, i): NonNullable<PlacePlan['solids']>[number] => [
        'pier-' + i,
        plot(front(x, porch.out / 2), northYaw, porch.pier, porch.out),
        2.236,
      ]
    ),
    ...seating.map(({ u, v, w, d, h }, i): NonNullable<PlacePlan['solids']>[number] => [
      'seat-' + i,
      plot(front(u, v), northYaw, w, d),
      h,
    ]),
    ['slide', plot(slide.at, slide.yaw, 2.513, 0.562), 1.773],
    ['lamp', post(lamp, 0.159), 5.467],
  ],
  trees: [
    [...door(-3.073, 0.247), 5.931, 5.703],
    [...door(-5.71, -10.314), 8.685, 7.821],
    [-1855, 2691.46, 10.1, 5.7],
    [-1855.15, 2696.45, 8.8, 4.98],
    [-1853.24, 2701.57, 9.8, 5.63],
    [-1891.75, 2717.4, 7.9, 5.17],
    [-1918.63, 2747.62, 10.1, 5.04],
    [-1888.85, 2755.48, 10.1, 5.16],
    [-1884.86, 2755.789, 11.3, 5.03],
    [-1865.02, 2761.17, 10.2, 5.409],
    [-1941.82, 2788.96, 11.9, 6.975],
    [-1922.56, 2789.97, 5.28, 3.819],
    [-1927.071, 2791.321, 4.307, 3.717],
    [-1914.038, 2784.194, 6.29, 3.932],
  ],
} satisfies PlacePlan
