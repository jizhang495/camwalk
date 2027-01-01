import type { Vec2 } from '../../../geo'
import { rigid, type Kit } from '../../kit'
import { foliage, leafyShrub } from '../../plants'
import { coat, panel } from '../homeFinish'
import { casement } from '../homeFronts'
import { cladding } from '../homeModern'
import { alongEdge } from '../homeRoof'
import { homePlans, toWorld } from '../homePlan'
import type { Place } from '../placePainters'
import { gravelUV, pave } from '../placeParts'
import { paintYard } from '../yardParts'
import { drive as forecourt } from './plans/carisbrookeRoad'

// Garage thresholds are wider than the drives. Match the two concrete
// wheel strips and central gravel at No. 26 and the grass strip at
// No. 16. The widths farther up the road are estimates from these two.
// https://www.rightmove.co.uk/house-prices/details/c86d94a6-df21-4b46-9be8-9f7a983df35b
// https://www.rightmove.co.uk/house-prices/details/f45b8f12-b6c4-4ac2-9e2b-6c6c955521a3
function drive(k: Kit, id: string) {
  const { frame } = homePlans.get(id)![0]
  return (points: Vec2[], colour = 'asphalt:#c0b6a7', lift = 0.025) =>
    pave(
      k,
      points.map((p) => toWorld(frame, p)),
      lift,
      colour,
      colour.startsWith('looseGravel:') ? gravelUV : undefined
    )
}

function pairs(k: Kit) {
  drive(k, 'w163036867')(
    [
      [-2.63, -9.26],
      [0.16, -9.21],
      [0.16, 0],
      [-0.02, 0],
      [-0.02, 3.12],
      [-2.63, 3.12],
    ],
    'herringbone:#b79774'
  )
  const strips = drive(k, 'w189224334')
  strips(
    [
      [6.53, -8.99],
      [9.63, -8.98],
      [9.79, 10.93],
      [7.19, 10.93],
      [6.95, 8.07],
      [6.95, -0.1],
      [6.53, -0.1],
    ],
    'asphalt:#a1998d'
  )
  strips(
    [
      [7.65, -8.98],
      [8.86, -8.97],
      [8.92, 9.97],
      [7.91, 9.97],
    ],
    'looseGravel:#bca987',
    0.031
  )
  drive(
    k,
    'w189224332'
  )([
    [9.65, -10.06],
    [10.33, -10.17],
    [10.33, 4.81],
    [9.65, 4.81],
  ])
}

function singles(k: Kit) {
  const strips = drive(k, 'w163036864')
  strips([
    [7.26, -14.26],
    [8.23, -14.39],
    [8.47, 4.18],
    [7.14, 4.18],
    [7.14, -0.04],
    [5.14, -0.04],
    [5.14, -2.07],
    [7.26, -2.07],
  ])
  strips([
    [9.59, -14.42],
    [10.41, -14.58],
    [10.41, 4.21],
    [9.59, 4.21],
  ])
  strips(
    [
      [7.31, 3.51],
      [10.41, 3.51],
      [10.41, 4.17],
      [7.31, 4.17],
    ],
    'asphalt:#bbb09e',
    0.031
  )
  drive(k, 'w163036857')(
    [
      [8.01, -12.76],
      [11.68, -12.61],
      [11.68, 3.76],
      [8.01, 3.76],
      [8.01, -0.04],
      [5.68, -0.04],
      [5.68, -1.83],
      [8.01, -1.83],
    ],
    'herringbone:#bb9775'
  )
  for (const [id, inner, outer, from, to, colour] of [
    ['w163036889', 9.93, 10.49, -10.92, 5.78, 'herringbone:#b08b72'],
    ['w163036849', 9.51, 10.79, -11.12, 4.89, 'asphalt:#b8af9d'],
    ['w163036848', 9.94, 11.49, -9.28, 3.14, 'looseGravel:#a18f79'],
  ] as const)
    drive(k, id)(
      [
        [inner, from],
        [outer, from],
        [outer, to],
        [inner, to],
      ],
      colour
    )
}
// No. 28 and No. 26 share a continuous flat dormer. The centre is a
// blind boarded panel. Above the recessed door at No. 26 the rooflight
// sits on the lower roof and the soil pipes run up the exposed gable.
// https://www.rightmove.co.uk/house-prices/details/611dd8de-4f9c-4c52-9f46-b69db22d23df
function tiledPair(k: Kit) {
  const left = homePlans.get('w163036867')![0],
    right = homePlans.get('w189224334')![0]
  const pipe = 'metal:#393936',
    white = '#e5e3d9'
  rigid(k, left.datum, () =>
    k.at(left.frame.x, 0, left.frame.z, Math.atan2(-left.frame.dz, left.frame.dx), () => {
      const l = 3.39,
        r = 9.72,
        low = 3.902,
        top = 5.01
      const windows = [
        { x: 4.74, w: 2.49 },
        { x: 8.29, w: 2.59 },
      ].map((g) => ({ ...g, kind: 'window' as const, deep: 0.06, low, top, lights: 3 }))
      cladding(k, [l, r], [3.757, 5.11], 0.04, 'plank:#875540', windows)
      for (const g of windows) {
        casement(k, g.x, low, g.w, top - low, -0.021, g.lights, 'plain', white, 7)
        k.box(g.x, low - 0.037, 0.063, g.w + 0.12, 0.063, 0.14, white)
      }
      k.box(4.74, 4.642, 0.018, 0.97, 0.055, 0.065, white)
      for (const [a, b] of [
        [
          [l, 1.74],
          [l, -0.04],
        ],
        [
          [r, -0.04],
          [r, 1.74],
        ],
      ] as const)
        alongEdge(k, [...a], [...b], (w) => panel(k, 0, w, 3.72, 5.11, 0, coat('zinc:#737276')))
      const mid = (l + r) / 2
      k.box(mid, 5.134, -0.759, r - l + 0.233, 0.111, 1.91, 'metal:#504e45')
      k.box(mid, 5.079, 0.21, r - l + 0.237, 0.115, 0.055, white)
      k.box(mid, 3.824, 0.086, r - l + 0.09, 0.05, 0.079, 'metal:#777979')
      // The gable aerial, window box and return drain are visible beside
      // the brown porch in the September 2023 image.
      k.cyl(-0.242, 6.24, -3.68, 0.018, 0.023, 2.28, pipe, 6)
      k.box(-0.242, 7.21, -3.68, 0.016, 0.016, 0.98, pipe)
      for (const y of [5.34, 6.14]) k.box(-0.149, y, -3.68, 0.271, 0.042, 0.038, pipe)
      k.cyl(-0.066, 1.81, -0.134, 0.044, 0.044, 3.61, pipe, 7)
      k.cyl(3.368, 1.244, 0.957, 0.044, 0.044, 2.888, pipe, 7)
      k.box(4.97, 0.694, 1.024, 1.12, 0.189, 0.236, 'weatheredOak:#755336')
      for (let i = 0; i < 4; i++)
        leafyShrub(k, [4.56 + i * 0.274, 0.75, 1.069], 0.342, 0.152, foliage(i % 2 ? '#647137' : '#394e21'), {
          seed: 16 + i,
          cards: 12,
        })
    })
  )
  rigid(k, right.datum, () =>
    k.at(right.frame.x, 0, right.frame.z, Math.atan2(-right.frame.dz, right.frame.dx), () => {
      const tilt = Math.atan(1.09 / 0.89) - Math.PI / 2
      k.box(4.94, 3.345, 0.422, 0.797, 0.992, 0.122, pipe, tilt)
      k.box(4.94, 3.389, 0.469, 0.664, 0.857, 0.054, 'glass:#4a5b65', tilt)
      k.cyl(3.43, 1.222, 0.959, 0.045, 0.045, 2.846, pipe, 7)
      for (const [v, h] of [
        [2.22, 3.76],
        [3.38, 2.76],
        [5.43, 6.15],
      ]) {
        k.cyl(right.wide + 0.066, h / 2, -v, 0.044, 0.044, h, pipe, 7)
        for (const y of [h - 0.14, 0.58]) k.box(right.wide + 0.033, y, -v, 0.19, 0.052, 0.122, pipe)
      }
      k.cyl(right.wide + 0.17, 6.93, -4.02, 0.018, 0.019, 2.33, pipe, 6)
      k.box(right.wide + 0.17, 7.95, -4.02, 0.018, 0.018, 0.68, pipe)
      for (const y of [5.91, 6.53]) k.box(right.wide + 0.083, y, -4.02, 0.18, 0.039, 0.043, pipe)
    })
  )
}

// A drain and a small dish between the two ground-floor windows at
// No. 22. The April 2021 photograph also shows the narrow path across
// the lawn and the hedge between the drive and w217533067.
// https://www.rightmove.co.uk/house-prices/details/5e9e357e-c4d8-46be-854d-39f86971bdc7
function canopy(k: Kit) {
  const { frame, datum } = homePlans.get('w189224332')![0]
  rigid(k, datum, () =>
    k.at(frame.x, 0, frame.z, Math.atan2(-frame.dz, frame.dx), () => {
      const dark = 'metal:#393936'
      k.cyl(3.55, 1.23, 1.32, 0.041, 0.041, 2.42, dark, 7)
      k.rod(3.55, 2.42, 1.32, 3.55, 2.64, 1.43, 0.041, dark, 7)
      k.rod(3.24, 2.03, 1.26, 3.14, 2.21, 1.44, 0.021, dark, 6)
      k.rod(3.14, 2.21, 1.43, 3.13, 2.22, 1.47, 0.213, 'metal:#989892', 14)
      k.rod(3.14, 2.02, 1.43, 3.06, 2.12, 1.66, 0.012, dark, 5)
      k.rod(3.06, 2.12, 1.66, 3.07, 2.12, 1.62, 0.027, dark, 6)
      k.cyl(7.21, 6.37, -3.29, 0.022, 0.024, 2.86, dark, 6)
      for (const y of [5.13, 6.58]) k.box(7.14, y, -3.29, 0.19, 0.043, 0.044, dark)
      k.box(7.21, 7.67, -3.29, 0.65, 0.018, 0.018, dark)
    })
  )
  drive(k, 'w189224332')(
    [
      [3.89, -5.61],
      [5.46, -5.61],
      [5.46, -4.71],
      [3.89, -4.71],
    ],
    'asphalt:#948d82'
  )
}

// Vary the height through the bed at each window. Leave the break in
// front of the door and the full width of each path to the pavement.
function gardens(k: Kit) {
  const plant = (id: string, specs: [number, number, number, number, string][]) => {
    const { frame } = homePlans.get(id)![0]
    for (const [u, v, w, h, colour] of specs) {
      const [x, z] = toWorld(frame, [u, v])
      rigid(k, k.ground(x, z), () =>
        leafyShrub(k, [x, 0, z], w, h, foliage(colour), {
          seed: Math.floor(61 * u + 37 * v),
          cards: h > 0.78 ? 49 : 25,
        })
      )
    }
  }
  plant('w163036867', [
    [3.71, -1.12, 0.75, 0.62, '#607b3c'],
    [4.59, -1.27, 1.1, 0.43, '#3c5e2f'],
    [5.63, -1.26, 1.01, 0.55, '#5e6a32'],
  ])
  plant('w189224334', [
    [0.58, -1.68, 1.34, 0.73, '#607534'],
    [1.51, -1.52, 1.14, 0.58, '#805949'],
    [2.63, -1.71, 1.58, 0.77, '#4c652c'],
    [3.24, -2.37, 1.44, 0.85, '#775a69'],
    [4.13, -2.57, 1.24, 0.64, '#4c6932'],
  ])
  plant('w189224332', [
    [0.68, -7.36, 1.43, 0.84, '#526637'],
    [1.86, -7.52, 1.46, 0.72, '#5b7538'],
    [3.18, -7.38, 1.65, 0.81, '#485c30'],
    [4.41, -7.12, 1.34, 0.73, '#796134'],
  ])
  plant('w163036864', [
    [0.67, -2.24, 1.92, 1.09, '#395332'],
    [1.89, -2.97, 1.21, 1.19, '#803e35'],
    [3.38, -3.86, 2.07, 1.18, '#557233'],
    [4.4, -5.2, 1.61, 1.31, '#7e4135'],
    [5.47, -6.71, 1.31, 0.82, '#647130'],
  ])
}
export default {
  *paint(k) {
    tiledPair(k)
    yield
    pairs(k)
    yield
    singles(k)
    canopy(k)
    yield
    gardens(k)
    yield* paintYard(k, forecourt)
  },
} satisfies Place
