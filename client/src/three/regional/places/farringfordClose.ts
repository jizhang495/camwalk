import type { Vec2 } from '../../../geo'
import { rigid, type Kit } from '../../kit'
import { foliage, leafyShrub } from '../../plants'
import { blockPlans } from '../homeBlockPlan'
import { sheet } from '../homeFinish'
import { homePlans, toWorld, type Frame } from '../homePlan'
import { lamp } from '../kerbPosts'
import type { Place } from '../placePainters'
import { pave } from '../placeParts'
import { gardenLamp } from './plans/farringfordClose'

// The builder's photograph shows slim lapped boards between the brick
// piers, over a pair of dark aluminium doors. They remain closed.
// https://prestigebuildingandbrickwork.co.uk/project/carisbrooke-road-extension/
function extension(k: Kit) {
  const { frame, datum } = homePlans.get('w163129690')![0]
  rigid(k, datum, () =>
    k.at(frame.x, 0, frame.z, Math.atan2(-frame.dz, frame.dx), () => {
      const left = 7.673,
        right = 10.731,
        peak = 9.185
      const cream = '#e1dbce'
      const limit = (y: number) => Math.min(right - peak, (6.26 - y) * 1.279)
      for (let i = 0; i < 27; i++) {
        const y = 2.17 + i * 0.151,
          top = y + 0.151
        // End each lap at the bargeboard. The left jamb of the casement
        // is in line with the inner edge of the facing brick.
        const a = limit(y),
          b = limit(top)
        const l = i >= 8 && i < 16 ? 9.598 : Math.max(left, peak - a)
        const u = i >= 8 && i < 16 ? 9.598 : Math.max(left, peak - b)
        const r = peak + a,
          v = peak + b
        k.tri([l, y, 0.033], [r, y, 0.033], [v, top, 0.012], cream)
        k.tri([l, y, 0.033], [v, top, 0.012], [u, top, 0.012], cream)
        k.tri([l, y, 0.012], [r, y, 0.012], [r, y, 0.033], '#9c9585')
        k.tri([l, y, 0.012], [r, y, 0.033], [l, y, 0.033], '#9c9585')
      }
      const dark = 'metal:#24252b'
      for (const sign of [-1, 1]) {
        const x = 8.782 + sign * 0.403
        sheet(k, x - 0.398, x + 0.398, 0.099, 2.117, 0.005, dark)
        k.box(x + sign * 0.035, 1.103, 0.008, 0.219, 1.732, 0.026, 'metal:#33353b')
        sheet(k, x + sign * 0.035 - 0.085, x + sign * 0.035 + 0.085, 0.29, 1.91, 0.023, 'glass:#434b54')
        k.box(x - sign * 0.296, 1.112, 0.057, 0.029, 1.869, 0.042, 'metal:#a9a697')
      }
      for (const x of [7.944, 9.62]) k.box(x, 1.117, 0.014, 0.06, 2.112, 0.036, '#e3e1d8')
      k.box(8.782, 0.06, 0.032, 1.73, 0.082, 0.131, '#e7e2d3')
    })
  )
}

function bed(
  k: Kit,
  frame: Frame,
  plants: [u: number, v: number, width: number, height: number, colour?: string][]
) {
  for (const [u, v, w, h, colour] of plants) {
    const [x, z] = toWorld(frame, [u, v])
    rigid(k, k.ground(x, z), () =>
      leafyShrub(k, [x, 0, z], w, h, foliage(colour ?? '#516a35'), {
        seed: Math.round(u * 67 + v * 101),
        cards: h > 1 ? 34 : 22,
      })
    )
  }
}
function surface(k: Kit, frame: Frame, ring: Vec2[], finish = 'asphalt:#afa79a', h = 0.025) {
  pave(
    k,
    ring.map((p) => toWorld(frame, p)),
    h,
    finish
  )
}

// No. 9 retains a lower glazed room across the full back of the
// house. The archive plan places the entrance to the left of the
// high service window. Its rear elevation shows one dark panel
// beneath the bedroom, with a cream return to the left.
// https://www.rightmove.co.uk/house-prices/details/61839fd8-c2c6-489f-8f10-23f9e36317c6
function conservatory(k: Kit) {
  const { frame, datum } = homePlans.get('w163129701')![0]
  const [x, z] = toWorld(frame, [7.3, 7.44])
  rigid(k, datum, () =>
    k.at(x, 0, z, Math.atan2(frame.dz, -frame.dx), () => {
      const cream = '#e7e1d3'
      sheet(k, 0.13, 7.16, 2.89, 3.55, 0.024, cream)
      sheet(k, 3.54, 6.16, 2.86, 3.53, 0.033, '#6c453b')
      sheet(k, 0.13, 0.48, 3.55, 4.78, 0.024, cream)
      sheet(k, 1.67, 3.55, 3.55, 4.78, 0.024, cream)
      sheet(k, 6.14, 7.16, 3.55, 4.78, 0.024, cream)
      sheet(k, 0.13, 7.16, 4.78, 5.04, 0.024, cream)

      // Pair of glazed leaves on the outer face of the lean-to.
      for (const centre of [1.782, 2.467]) {
        k.box(centre, 1.117, 2.663, 0.68, 2.04, 0.042, 'board:#835441')
        sheet(k, centre - 0.273, centre + 0.273, 1.01, 2.075, 2.687, 'glass:#777471')
        k.box(centre < 2 ? 2.063 : 2.186, 0.978, 2.719, 0.036, 0.173, 0.05, '#4e453a')
      }
    })
  )

  // Paving wraps around the grass along the planted edge. Bed depths
  // are estimates from the same undated view into the private garden.
  surface(
    k,
    frame,
    [
      [-0.98, 10.09],
      [7.28, 10.09],
      [7.28, 11.71],
      [-0.32, 11.71],
      [-0.32, 20.89],
      [-0.98, 20.89],
    ],
    'asphalt:#aa9c85'
  )
  bed(k, frame, [
    [9.11, 12.65, 1.23, 1.26],
    [6.53, 10.73, 0.98, 0.49, '#877333'],
    [2.82, 11.22, 1.68, 1.62, '#567334'],
    [1.75, 10.75, 1.01, 0.74, '#784534'],
    [-1.54, 12.86, 1.48, 1.58, '#466229'],
    [-1.61, 14.57, 1.91, 1.92, '#687337'],
    [-1.65, 16.58, 1.99, 1.89],
    [-1.54, 18.32, 1.29, 0.94, '#506526'],
    [10.57, 14.32, 3.16, 2.81, '#3c5929'],
    [10.21, 17.21, 3.86, 4.14, '#375527'],
    [9.81, 20.07, 2.75, 2.83, '#334d29'],
  ])
}

// Concrete access to each detached house, with a narrower branch
// to the recessed front door. The visible two drives guide the
// estimated widths on the neighbouring plots.
function drives(k: Kit) {
  const corner = homePlans.get('w163129707')![0].frame
  surface(k, corner, [
    [-4.93, -3.98],
    [-1.93, -7.38],
    [-1.93, 5.26],
    [-4.93, 5.26],
  ])
  const three = homePlans.get('w163129727')![0].frame
  surface(
    k,
    three,
    [
      [0.14, -8.04],
      [3.18, -8.8],
      [3.18, -3.43],
      [6.34, -3.43],
      [6.34, 0],
      [5.17, 0],
      [5.17, -2.39],
      [3.18, -2.39],
      [3.18, -1.42],
      [0.14, -1.42],
    ],
    'asphalt:#b1ad9f'
  )
  bed(k, three, [[3.82, -0.39, 0.59, 1.09, '#495b30']])
  for (const [id, side, end, start, out] of [
    ['w163129709', 7.57, 4.37, -9.08, 11.11],
    ['w163129690', 7.32, 0, -8.77, 11.03],
    ['w163129701', 7.3, 4.68, -7.39, 10.86],
  ] as const) {
    const { frame } = homePlans.get(id)![0]
    surface(
      k,
      frame,
      [
        [side, start],
        [out, start + 0.09],
        [out, end],
        [side, end],
      ],
      'asphalt:#ab9d87'
    )
    const porch = id === 'w163129701' ? 3.87 : 4.54
    surface(
      k,
      frame,
      [
        [porch, -1.67],
        [side, -1.67],
        [side, 0],
        [porch, 0],
      ],
      'asphalt:#ab9d87'
    )
    if (id === 'w163129690') {
      bed(k, frame, [
        [0.07, -7.34, 1.83, 1.43],
        [1.28, -7.57, 1.54, 1.24],
        [2.96, -7.81, 2.11, 1.04, '#40572c'],
        [4.62, -7.86, 1.58, 1.59],
        [5.61, -7.31, 1.52, 1.24, '#485b2e'],
      ])
      for (let i = 0; i < 8; i++) {
        const v = start + 0.12 + 0.82 * i
        surface(
          k,
          frame,
          [
            [6.65, v],
            [7.24, v],
            [7.24, v + 0.64],
            [6.65, v + 0.64],
          ],
          'asphalt:#cab593'
        )
      }
    }
  }
}

// The existing mapped walks reach both sides of each little entrance
// wing. The slab apron on this side broadens between door and garage.
// https://www.rightmove.co.uk/house-prices/details/baec0404-f301-4d5a-9fbe-bdd3f956ccf3
function flats(k: Kit) {
  const west = blockPlans.get('w1005437544')!.frame
  bed(k, west, [
    [1.24, -5.56, 2.14, 1.84, '#4f572c'],
    [3.62, -5.47, 2.37, 1.97, '#714337'],
    [6.23, -5.49, 2.39, 1.89, '#414b2a'],
    [8.23, -5.62, 2.01, 1.78, '#6b4a35'],
  ])
  const garden = blockPlans.get('w1005437545')!.frame
  const apron: Vec2[] = [
    [-4.84, 9.25],
    [-0.12, 9.25],
    [-0.12, 11.76],
    [-4.84, 11.76],
  ]
  surface(k, garden, apron, 'asphalt:#a49c8d', 0.031)
  for (let i = 1; i <= 7; i++) {
    const u = -4.84 + 0.59 * i
    surface(
      k,
      garden,
      [
        [u, 9.27],
        [u + 0.016, 9.27],
        [u + 0.016, 11.75],
        [u, 11.75],
      ],
      '#776f5c',
      0.035
    )
  }
  for (let i = 1; i <= 3; i++) {
    const v = 9.25 + 0.627 * i
    surface(
      k,
      garden,
      [
        [-4.83, v],
        [-0.13, v],
        [-0.13, v + 0.018],
        [-4.83, v + 0.018],
      ],
      '#776f5c',
      0.035
    )
  }
  bed(k, garden, [
    [0.26, 11.85, 0.89, 1.19],
    [6.11, 11.7, 1.56, 1.33],
    [0.13, -6.1, 2.08, 1.59],
    [1.45, -4.83, 1.68, 0.88],
    [3.72, -4.74, 2.19, 1.63, '#667746'],
  ])
  const east = blockPlans.get('w1005437547')!.frame
  surface(
    k,
    east,
    [
      [-2.37, -6.1],
      [2.69, -6.1],
      [2.69, -5.99],
      [-2.37, -5.99],
    ],
    'asphalt:#aea798',
    0.043
  )
  bed(k, east, [
    [-1.28, -3.81, 1.02, 0.62],
    [0.26, -4.35, 0.75, 1.31, '#667d37'],
    [1.5, -5.26, 1.14, 0.66],
    [2.07, -5.51, 0.84, 0.81, '#9a814e'],
  ])
}
export default {
  *paint(k) {
    extension(k)
    conservatory(k)
    drives(k)
    yield
    flats(k)
    rigid(k, k.ground(...gardenLamp), () =>
      k.at(gardenLamp[0], 0, gardenLamp[1], Math.atan2(-31.5, 44.7), () =>
        lamp(k, { side: 1, kind: 'lamp', height: 5.32 })
      )
    )
    yield
  },
} satisfies Place
