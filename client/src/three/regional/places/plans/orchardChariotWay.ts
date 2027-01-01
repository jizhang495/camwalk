import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { bushes, guards, type Yard } from '../../yardPlan'

// Eight successive chords span the bend. The shared points describe
// the cream wall, back wall and line of ironwork beside the footway.
const front: Vec2[] = [
  [11.311, -3242.704],
  [13.547, -3248.072],
  [15.429, -3252.045],
  [17.756, -3256.091],
  [20.689, -3260.036],
  [24.33, -3264.081],
  [28.27, -3267.415],
  [31.896, -3270.135],
  [36.211, -3272.944],
]
const rear: Vec2[] = [
  [3.4, -3245],
  [5.7, -3250.8],
  [7.8, -3255.7],
  [10.4, -3260.2],
  [14.2, -3264.8],
  [18.1, -3269.2],
  [22.4, -3273.4],
  [27.4, -3277.1],
  [32.6, -3279.8],
]
const verge: Vec2[] = [
  [13.871, -3241.637],
  [16.085, -3246.95],
  [17.893, -3250.764],
  [20.08, -3254.567],
  [22.838, -3258.277],
  [26.266, -3262.085],
  [29.999, -3265.244],
  [33.487, -3267.86],
  [37.724, -3270.62],
]
const back: Vec2[] = [
  [-1.74, -3246.62],
  [-2.768, -3253.583],
  [0.139, -3259.15],
  [3.243, -3264.009],
  [7.976, -3270.062],
  [12.616, -3275.517],
  [18.422, -3279.741],
  [24.754, -3283.473],
  [31.418, -3285.258],
]
const ids = [
  'w262206624',
  'w262206625',
  'w262206626',
  'w262206627',
  'w262206628',
  'w262206629',
  'w262206630',
  'w262206632',
]
const paving: NonNullable<Yard['paving']> = []
const edges: NonNullable<Yard['edges']> = []
const shrubs: NonNullable<Yard['shrubs']> = []
export const rails: Vec2[][] = []
export const jamb = 1.103,
  gap = 0.762,
  hood = 0.756,
  head = 2.356
function fence(...line: Vec2[]) {
  edges.push({ kind: 'board', line, height: 1.796, tint: '#816048' })
}
function cover(ring: Vec2[], finish = 'herringbone:#a59d8b', y = -0.018) {
  paving.push({ ring, finish, y })
}

function home(i: number) {
  const a = front[i],
    b = front[i + 1],
    c = rear[i + 1],
    d = rear[i]
  const f = frameAt(a, Math.atan2(a[1] - b[1], b[0] - a[0]))
  const w = Math.hypot(a[0] - b[0], a[1] - b[1])
  // Keep the lower storey cut back to the dark recessed door.
  const x = [4.638, 2.947, 3.311, 3.504, 3.791, 3.559, 2.946, 3.044][i]
  const ring = [
    a,
    f(x - jamb, 0),
    f(x - jamb, hood),
    f(x - gap, hood),
    f(x - gap, 0),
    f(x + gap, 0),
    f(x + gap, hood),
    f(x + jamb, hood),
    f(x + jamb, 0),
    b,
    c,
    d,
  ]
  const above: [number, number, number[]][] = [[head, 5.776, [ring[3], ring[6], ring[5], ring[4]].flat()]]
  const cut = { corners: 4, ring: ring.flat(), above }
  const path = 0.797
  const left = f(x - path, 2.774),
    right = f(x + path, 2.774)
  rails.push([verge[i], left], [right, verge[i + 1]])
  cover([f(x - path, -0.061), f(x + path, -0.061), right, left], 'flags:#af9f8b', -0.009)
  if (i === 2 || i === 3 || i === 6 || i === 7) {
    edges.push({
      kind: 'privet',
      line: [f(0.134, 2.528), f(x - 1.037, 2.528)],
      height: i === 3 ? 1.115 : 0.873,
      depth: 0.497,
      tint: i === 2 ? '#7b8039' : '#576d37',
    })
  } else {
    const h = [0.941, 1.427, 0, 0, 0.828, 1.093][i]
    edges.push({
      kind: 'leaves',
      line: [f(0.371, 2.113), f(x - 1.171, 2.108)],
      height: h,
      depth: 0.856,
      tint: i === 4 ? '#616938' : '#496936',
    })
  }
  shrubs.push([...f(1.26, 1.256), i === 1 ? 1.514 : 0.797, i === 2 ? '#873e3e' : '#778442'])
  if (i === 1 || i === 5) shrubs.push([...f(x - 1.335, 1.707), 0.7, '#395e2a'])
  if (i !== 0) fence(d, back[i])
  cover([f(0.132, -8.03), f(w - 0.023, -8.18), f(w - 0.17, -9.716), f(0.084, -9.627)], 'flags:#b19578')
  return { shell: [a, b, c, d], cut, i, bay: x - w / 2 }
}
export const plots = Object.fromEntries(ids.map((id, i) => [id, home(i)]))
export const orchardChariotWayWalls = Object.fromEntries(ids.map((id) => [id, plots[id].cut]))
fence(rear[0], ...back, rear[8])
fence(front[8], [38.942, -3273.838])
// Broad block paving beside the pedestrian path, with planting pits
// under the existing trees. The route stays open from end to end.
cover(
  [
    ...verge,
    [41.13, -3265.148],
    [34.932, -3261.224],
    [24.235, -3249.572],
    [20.369, -3239.973],
    [17.973, -3238.819],
    [13.17, -3239.512],
  ],
  'herringbone:#aaa697',
  -0.021
)
for (const [x, z] of [
  [18.4, -3246.1],
  [24.4, -3256.1],
  [33.4, -3264.1],
]) {
  cover(
    [
      [x - 0.72, z - 0.638],
      [x + 0.72, z - 0.638],
      [x + 0.72, z + 0.638],
      [x - 0.72, z + 0.638],
    ],
    'aggregate:#73604c',
    -0.011
  )
}
export const garden: Yard = { edges, paving, shrubs }
const { solids, walls } = guards(garden)
for (const [j, line] of rails.entries()) walls.push(['rail-' + j, line, 0.217, 1.016])
solids.push(...bushes(garden))
export default { homes: ids, solids, walls, bounds: [-5, -3287, 43, -3237] } satisfies PlacePlan
