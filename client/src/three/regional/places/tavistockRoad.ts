import type { Vec2 } from '../../../geo'
import { rigid, type Kit } from '../../kit'
import { clump, foliage, leafyShrub } from '../../plants'
import { coat, panel, sheet } from '../homeFinish'
import { casement } from '../homeFronts'
import { cladding } from '../homeModern'
import { homePlans, toWorld } from '../homePlan'
import { alongEdge } from '../homeRoof'
import type { Place } from '../placePainters'
import { gravelUV, pave } from '../placeParts'
import { gate, pairGate, rails } from './plans/tavistockRoad'

// The 2017 camera sees three sets of lights in a single long box, with
// vertical brown boarding between. The closer view from No. 40 confirms
// the outer cheek, pale shallow fascia and white stair light beside it.
// https://www.rightmove.co.uk/house-prices/details/86c76106-0c69-4022-aac8-126b1ae52a78
// https://www.zoopla.co.uk/to-rent/details/65764498/
function sharedDormer(k: Kit, west = false) {
  const house = homePlans.get(west ? 'w162797872' : 'w190443591')![0]
  const { frame, datum, wide } = house
  const timber = 'plank:#705049'
  const white = '#e5e2d7'
  const l = west ? 3.33 : 0.25,
    r = wide + 3.21
  const top = 5.19,
    low = 3.92
  const glass = (
    west
      ? [
          { x: 5.19, w: 2.94, lights: 3 },
          { x: wide + 1.814, w: 2.44, lights: 3 },
        ]
      : [
          { x: 2.61, w: 1.12, lights: 2 },
          { x: 5.27, w: 2.28, lights: 3 },
          { x: wide + 1.86, w: 2.47, lights: 3 },
        ]
  ).map((o) => ({ ...o, kind: 'window' as const, deep: 0.06, low, top }))
  rigid(k, datum, () =>
    k.at(frame.x, 0, frame.z, Math.atan2(-frame.dz, frame.dx), () => {
      cladding(k, [l, r], [3.764, 5.26], 0.04, timber, glass)
      for (const [i, g] of glass.entries()) {
        casement(k, g.x, low, g.w, top - low, -0.021, g.lights, i === 1 ? 'mixed' : 'plain', white, i + 12)
        k.box(g.x, low - 0.033, 0.064, g.w + 0.094, 0.058, 0.132, white)
      }
      for (const [a, b] of [
        [
          [l, 1.72],
          [l, -0.04],
        ],
        [
          [r, -0.04],
          [r, 1.72],
        ],
      ] as const) {
        alongEdge(k, [...a], [...b], (w) => panel(k, 0, w, 3.74, 5.287, 0, coat('zinc:#717473')))
      }
      const mid = (l + r) / 2
      k.box(mid, 5.302, -0.75, r - l + 0.281, 0.113, 1.936, 'metal:#555451')
      k.box(mid, 5.255, 0.22, r - l + 0.284, 0.113, 0.041, white)
      k.box(mid, 3.837, 0.087, r - l + 0.09, 0.048, 0.081, 'metal:#8e938d')
    })
  )
}

// The same porch has an oval upper panel facing the path and a smaller
// round pane looking sideways across the drive.
function porchGlass(k: Kit) {
  const { frame, datum } = homePlans.get('w162797872')![0]
  function oval(rx: number, ry: number) {
    const edge = (i: number, r: number): [number, number, number] => [
      (rx + r) * Math.cos((i * Math.PI) / 8),
      (ry + r) * Math.sin((i * Math.PI) / 8),
      0,
    ]
    for (let i = 0; i < 16; i++) {
      const a = edge(i, 0),
        b = edge(i + 1, 0),
        c = edge(i, 0.038),
        d = edge(i + 1, 0.038)
      k.tri([0, 0, 0], a, b, 'glass:#47535a')
      k.tri(a, c, d, '#ebe9df')
      k.tri(a, d, b, '#ebe9df')
    }
  }
  rigid(k, datum, () =>
    k.at(frame.x, 0, frame.z, Math.atan2(-frame.dz, frame.dx), () => {
      sheet(k, 0.396, 1.202, 1.208, 2.184, 1.902, '#eae7df')
      k.at(0.799, 1.702, 1.913, 0, () => oval(0.183, 0.393))
      k.at(-0.016, 1.564, 0.98, -Math.PI / 2, () => oval(0.202, 0.202))
    })
  )
}

function fence(k: Kit, [a, b]: Vec2[], boards: boolean) {
  const dx = b[0] - a[0],
    dz = b[1] - a[1]
  const width = Math.hypot(dx, dz),
    height = boards ? 1.86 : 1.12
  const wood = boards ? 'weatheredOak:#917156' : 'weatheredOak:#553d32'
  const n = boards ? 2 : 6
  for (let i = 0; i <= n; i++) {
    const x = a[0] + (dx * i) / n,
      z = a[1] + (dz * i) / n
    rigid(k, k.ground(x, z), () =>
      k.at(x, 0, z, Math.atan2(-dz, dx), () => {
        k.box(0, height / 2, 0, 0.127, height + 0.112, 0.127, wood)
        if (i === n) return
        const w = width / n
        if (boards) {
          for (let j = 0; j < 9; j++)
            k.box(((j + 0.5) * w) / 9, height / 2, 0, w / 9 - 0.008, height, 0.059, wood)
          for (const y of [0.39, 1.42]) k.box(w / 2, y, -0.044, w, 0.087, 0.053, wood)
        } else for (const y of [0.31, 0.74, 1.024]) k.box(w / 2, y, 0, w, 0.142, 0.079, wood)
      })
    )
  }
}

// Coordinates are from the left end of each front wall, with positive
// distances out towards the street. Leave the paths and driveways clear.
function garden(k: Kit, id: string, plants: [number, number, number, number, string][]) {
  const { frame } = homePlans.get(id)![0]
  for (const [i, [u, v, w, h, colour]] of plants.entries()) {
    const [x, z] = toWorld(frame, [u, -v])
    rigid(k, k.ground(x, z), () => {
      leafyShrub(k, [x, 0, z], w, h, foliage(colour), { seed: i + 71, cards: h > 0.94 ? 38 : 22 })
    })
  }
}

function* border(k: Kit) {
  const { frame } = homePlans.get('w190443591')![0]
  for (let j = 0; j < 3; j++) {
    for (let i = 0; i < 11; i++) {
      const u = 0.24 + i * 0.51,
        v = 3.94 + 0.49 * j + 0.21 * Math.sin(i * 2.54)
      const [x, z] = toWorld(frame, [u, -v])
      rigid(k, k.ground(x, z), () => {
        const h = 0.29 + 0.126 * ((j + i * 3) % 4)
        clump(k, [x, 0.02, z], h, 0.69, i % 3 ? '#527039' : '#77873d', { seed: i * 37 + j, cards: 14 })
        if ((i + j) % 3)
          clump(k, [x, h * 0.63, z], 0.203, 0.46, ['#c04122', '#de6942', '#cabbd3', '#ebb24e'][(i + j) % 4], {
            seed: j * 43 + i,
            cards: 7,
            spikes: true,
          })
      })
    }
    yield
  }
}

// The garage side of the detached group steps around the bend. Two
// plots meet the road at a steep angle. Connect their paths separately
// from the wider drives and stop at the back edge of the pavement.
function bend(k: Kit) {
  const concrete = 'asphalt:#e6dfd0',
    red = 'herringbone:#b9a493'
  pave(
    k,
    [
      [-544.62, -2407.62],
      [-542.11, -2405.87],
      [-545.66, -2399.84],
      [-548.13, -2401.31],
    ],
    0.015,
    red
  )
  pave(
    k,
    [
      [-553.27, -2413.73],
      [-552.71, -2413.32],
      [-558.01, -2406.1],
      [-558.8, -2406.19],
    ],
    0.018,
    concrete
  )
  pave(
    k,
    [
      [-567.38, -2419.66],
      [-564.64, -2418.25],
      [-566.39, -2414.84],
      [-566.91, -2406.71],
      [-570.05, -2406.9],
      [-569.13, -2416.25],
    ],
    0.015,
    red
  )
  pave(
    k,
    [
      [-573.29, -2416.93],
      [-572.38, -2416.54],
      [-573.19, -2406.64],
      [-574.28, -2406.48],
    ],
    0.015,
    red
  )
  pave(
    k,
    [
      [-586.41, -2426.52],
      [-584.52, -2428.8],
      [-578.6, -2420.2],
      [-576.16, -2406.21],
      [-579.17, -2405.68],
      [-581.46, -2418.99],
    ],
    0.015,
    'aggregate:#cdb892',
    gravelUV
  )
  pave(
    k,
    [
      [-585.87, -2419.64],
      [-585.2, -2420.39],
      [-581.12, -2416.94],
      [-580.82, -2415.42],
    ],
    0.015,
    'aggregate:#cdb892',
    gravelUV
  )
}

// The visible drive extends to the side of the rear garage even where
// the front path stops at the door.
function drive(k: Kit, id: string, outline: Vec2[], finish: string) {
  const { frame } = homePlans.get(id)![0]
  pave(
    k,
    outline.map((q) => toWorld(frame, q)),
    0.017,
    finish
  )
}

export default {
  *paint(k) {
    sharedDormer(k)
    yield
    sharedDormer(k, true)
    porchGlass(k)
    yield
    fence(k, pairGate, true)
    fence(k, gate, true)
    fence(k, rails, false)
    yield
    garden(k, 'w163129703', [
      [0.75, 1.22, 1.56, 0.99, '#70583c'],
      [3.25, 0.501, 0.72, 0.73, '#4b722f'],
      [5.81, 0.63, 1.05, 1.91, '#394d25'],
      [5.99, 1.94, 1.22, 0.92, '#536633'],
      [6.05, 3.12, 1.29, 1.04, '#49562c'],
    ])
    yield
    garden(k, 'w163129696', [
      [5.8, 1.87, 2.49, 2.34, '#817632'],
      [5.78, 3.42, 1.51, 0.89, '#576c41'],
      [6.61, 2.93, 1.15, 0.74, '#6f873d'],
      [2.92, 4.94, 1.7, 0.33, '#526733'],
    ])
    yield
    garden(k, 'w190443600', [
      [3.28, 5.33, 1.13, 0.67, '#885444'],
      [3.28, 5.42, 1.21, 0.32, '#476030'],
      [5.263, 5.95, 1.28, 0.86, '#58672f'],
      [6.12, 5.12, 1.51, 1.32, '#556a31'],
    ])
    garden(k, 'w163036868', [
      [2.5, 1.53, 1.27, 1.07, '#527130'],
      [4.27, 2.09, 1.34, 1.38, '#455b2a'],
    ])
    yield
    garden(k, 'w190443591', [
      [5.58, 2.32, 1.45, 1.18, '#445025'],
      [6.84, 3.04, 1.48, 1.96, '#384425'],
      [7.63, 2.71, 1.46, 1.94, '#8b882f'],
    ])
    yield
    garden(k, 'w162797872', [
      [1.69, 2.26, 0.43, 0.61, '#75814a'],
      [3.37, 2.21, 0.52, 0.76, '#546333'],
      [4.39, 1.63, 0.48, 0.48, '#8d9b43'],
      [5.39, 1.52, 0.42, 0.82, '#687932'],
      [6.23, 1.78, 0.63, 0.65, '#7d8f38'],
      [5.08, 4.55, 1.5, 1.31, '#764431'],
      [6.61, 5.79, 1.62, 2.06, '#603335'],
      [5.43, 6.36, 1.57, 1.51, '#4a622c'],
      [4.66, 7.31, 1.27, 1.06, '#a88439'],
      [3.45, 7.72, 1.43, 0.57, '#607d3a'],
    ])
    garden(k, 'w190443603', [
      [-0.44, 2.23, 0.89, 0.96, '#8b3540'],
      [-0.22, 4.25, 1.41, 1.29, '#456831'],
      [0.19, 5.54, 1.36, 1.26, '#5e7b35'],
    ])
    // The shared drive is a pair of narrow wheel strips at the road.
    // The concrete spreads out into an apron between the two garages.
    const concrete = 'asphalt:#d4cdbf'
    for (const u of [-2.26, -0.78])
      drive(
        k,
        'w190443590',
        [
          [u, -7.43],
          [u + 0.72, -7.5],
          [u + 0.72, 9.22],
          [u, 9.22],
        ],
        concrete
      )
    drive(
      k,
      'w190443590',
      [
        [-2.26, 9.22],
        [-0.06, 9.22],
        [-0.06, 13.36],
        [-4.69, 13.36],
      ],
      concrete
    )
    drive(
      k,
      'w190443590',
      [
        [-4.69, 13.36],
        [-3.03, 13.36],
        [-3.03, 16.67],
        [-5.8, 16.68],
      ],
      concrete
    )
    garden(k, 'w190443590', [
      [6.43, 2.11, 1.02, 1.22, '#74823a'],
      [6.98, 2.03, 1.21, 1.97, '#577231'],
      [7.42, 2.48, 1.07, 1.43, '#3d5e29'],
    ])
    yield* border(k)
    yield
    bend(k)
    yield
    drive(
      k,
      'w163129696',
      [
        [9.66, 4.21],
        [11.16, 4.21],
        [11.16, -9.3],
        [9.66, -9.46],
      ],
      'asphalt:#e6dfd0'
    )
    drive(
      k,
      'w190443603',
      [
        [7.87, -6.34],
        [10.39, -6.17],
        [10.39, 0.26],
        [9.7, 10.32],
        [7.81, 10.32],
      ],
      'asphalt:#dbd3c2'
    )
    drive(
      k,
      'w162797872',
      [
        [-2.43, -9.53],
        [0.03, -9.58],
        [0.03, 9.23],
        [-2.43, 9.23],
      ],
      'herringbone:#b9a493'
    )
    drive(
      k,
      'w190443591',
      [
        [-2.31, -7.32],
        [-0.03, -7.19],
        [-0.03, 6.84],
        [-0.44, 10.6],
        [-3.27, 10.6],
        [-1.84, 6.81],
      ],
      'asphalt:#e6dfd0'
    )
    yield
  },
} satisfies Place
