import type { Vec2 } from '../../../../geo'
import { solids, type Thing } from '../../laidStreet'
import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'

// West frontage on w3997882. Stations increase south from the centre
// of Newnham Croft Street. Looking at the houses, north is on the right.
// Start the red row at the north gable picked up in the EA 1 m composite
// (2022). The last stone bay of the run meets its partner on w174752215.
const yaw = Math.atan2(82.9, 7.8)
const at = frameAt([-585.3, 881.6], yaw)
type Form = 'battlement' | 'parapet' | 'apricot' | 'plain' | 'gable' | 'tall' | 'stone'
type Unit = [to: number, form: Form, door: 'left' | 'right']
type Plot = {
  id: string
  corners: number
  north: number
  southWing?: [number, number]
  front: number
  rear: number
  units: Unit[]
  // Stations of the returns and their distances from the centre line.
  wings: [number, number, number][]
}

const plots: Plot[] = [
  {
    id: 'w174752188',
    corners: 27,
    north: -25.44,
    front: 6.17,
    rear: 13.82,
    units: [
      [-21.03, 'battlement', 'left'],
      [-16.79, 'battlement', 'right'],
      [-12.58, 'battlement', 'left'],
      [-6.37, 'battlement', 'right'],
      [-0.57, 'battlement', 'left'],
      [5.42, 'battlement', 'right'],
      [12.18, 'apricot', 'left'],
      [16.43, 'parapet', 'left'],
      [20.43, 'parapet', 'right'],
      [24.43, 'parapet', 'left'],
    ],
    wings: [
      [-24.07, -21.11, 18.5],
      [-16.06, -10.29, 19.2],
      [-5.62, -0.26, 18.14],
      [4.97, 10.34, 18.43],
      [13.14, 17.91, 18.72],
      [20.77, 23.84, 19.23],
    ],
  },
  {
    id: 'w174752215',
    corners: 4,
    north: 24.43,
    front: 6.17,
    rear: 13.82,
    units: [[28.96, 'parapet', 'right']],
    wings: [[24.88, 27.72, 17.45]],
  },
  {
    id: 'w174752189',
    corners: 8,
    north: 30.87,
    front: 5.041,
    rear: 13.1,
    units: [
      [35.87, 'plain', 'right'],
      [41.09, 'plain', 'left'],
    ],
    wings: [[32.78, 39.48, 17.72]],
  },
  {
    id: 'w174752187',
    corners: 8,
    north: 41.92,
    front: 5.61,
    rear: 12.98,
    units: [
      [47.59, 'gable', 'right'],
      [54.71, 'stone', 'left'],
    ],
    wings: [
      [42.28, 46.57, 18.42],
      [50.36, 54.28, 16.28],
    ],
  },
  {
    id: 'w174752216',
    corners: 8,
    north: 55.24,
    front: 5.56,
    rear: 12.54,
    units: [
      [61.41, 'stone', 'left'],
      [65.39, 'plain', 'right'],
    ],
    wings: [[58.08, 63.21, 17.43]],
  },
  {
    id: 'w174752194',
    corners: 6,
    north: 66.36,
    front: 5.67,
    rear: 13.52,
    units: [[70.91, 'plain', 'left']],
    wings: [[67.05, 70.7, 18.34]],
  },
  {
    id: 'w174752217',
    corners: 6,
    north: 72.18,
    front: 6.37,
    rear: 16.91,
    units: [[78.45, 'tall', 'left']],
    wings: [],
    southWing: [4.57, 6.94],
  },
]

// A projecting bay is part of the same solid as its cottage, including
// both splayed sides. Keep the solid and the three sashes on the same lines.
function layout(plot: Plot) {
  const { front, north, rear, units, wings } = plot
  const south = units[units.length - 1][0]
  const width = south - north,
    depth = rear - front
  const map = ([x, z]: Vec2) => at(x - south, z - front)
  const homes = units.map(([to, form, door], i) => {
    const l = south - to,
      r = south - (i ? units[i - 1][0] : north)
    const w = r - l,
      left = door === 'left'
    const inset = form === 'battlement' || form === 'parapet' ? 0.833 : 1.015
    const gate = left ? inset : w - inset
    const shift = form === 'battlement' ? 0.75 : w * 0.187
    const centre = w / 2 + (left ? shift : -shift)
    const tall = form === 'tall'
    const wide = Math.min(w * 0.583, tall ? 2.85 : 2.691)
    const out = tall ? 0.923 : 0.711,
      turn = out * 0.801
    const bay: Vec2[] =
      form === 'plain' || form === 'gable'
        ? []
        : [
            [centre - wide / 2, 0],
            [centre - wide / 2 + turn, out],
            [centre + wide / 2 - turn, out],
            [centre + wide / 2, 0],
          ]
    return { i, form, l, r, w, gate, centre, wide, out, bay }
  })
  const ground: Vec2[] = [[0, 0]]
  for (const { l, bay } of homes.slice().reverse()) for (const [x, z] of bay) ground.push([l + x, z])
  ground.push([width, 0], [width, -depth])
  for (const [a, b, far] of wings) {
    ground.push([south - a, -depth], [south - a, front - far], [south - b, front - far], [south - b, -depth])
  }
  ground.push([0, -depth])
  if (plot.southWing) {
    const [span, face] = plot.southWing
    ground.push([-span, -depth], [-span, front - face], [0, front - face])
  }
  const points = ground.map(map)
  const main = [map([0, 0]), map([width, 0]), map([width, -depth]), map([0, -depth])]
  return { ...plot, main, points, homes, width, depth, south }
}

export const ranges = plots.map(layout)
export type Range = (typeof ranges)[number]
export type Home = Range['homes'][number]
export const hardwickWestWalls = Object.fromEntries(
  ranges.map(({ id, corners, points }) => [id, { corners, ring: points.flat() }])
)
// Very low garden walls between each pair of doorways. The doors sit
// about one metre in from the party walls. Leave the paths clear.
const walls: NonNullable<PlacePlan['walls']> = []
for (const range of ranges) {
  if (range.id !== 'w174752188' && range.id !== 'w174752215') continue
  for (const { i, l, w, gate } of range.homes) {
    const point = (x: number) => {
      const station = l + x - range.south
      // The carriageway turns slightly towards the northern gardens.
      return at(station, -4.882 - Math.max(station, 0) * 0.0114)
    }
    const left = gate < w / 2
    const line = [point(left ? gate + 0.746 : 0.046), point(left ? w - 0.046 : gate - 0.746)]
    walls.push([range.id + '-' + i, line, 0.157, 0.379])
  }
}

// Two bicycles tucked inside the red row's low walls, beside the canted
// bays. These positions leave both pairs of arched doorways open.
// https://www.geograph.org.uk/photo/7937199
export const cycles: Thing[] = [
  { at: at(10.437, -5.318), yaw: yaw + Math.PI, kind: 0 },
  { at: at(6.035, -5.313), yaw: yaw + Math.PI, kind: 5 },
]
export default {
  homes: ranges.map(({ id }) => id),
  bounds: [-595, 855, -586, 912],
  walls,
  solids: solids.bikes(cycles),
} satisfies PlacePlan
