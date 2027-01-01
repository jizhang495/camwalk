import type { Vec2 } from '../../../geo'
import { rigid, type Kit } from '../../kit'
import { foliage, leafyShrub } from '../../plants'
import { lockups } from '../carisbrookeCourts'
import { homePlans, toWorld } from '../homePlan'
import type { Place } from '../placePainters'
import { gravelUV, pave } from '../placeParts'
import { paintYard } from '../yardParts'
import { angle, green, rows, screen } from './plans/badmintonClose'

// A wheel strip, a forecourt and a short path between the end walls.
// Local metres from each left jamb of the main building. Keep the
// public portion of the three parallel paths beside the kerb clear.
function drive(k: Kit, id: string) {
  const { frame } = homePlans.get(id)![0]
  return (outline: Vec2[], finish = 'asphalt:#c1b5a4', y = 0.014) => {
    const ring = outline.map((p) => toWorld(frame, p))
    pave(k, ring, y, finish, finish.startsWith('looseGravel:') ? gravelUV : undefined)
  }
}

function east(k: Kit) {
  // No. 21. The square inspection cover is set into a weathered
  // concrete slab at the gate to the turning head. The path turns
  // sharply here. Leave both sections and the public corner open.
  const turning = drive(k, 'w190432057')
  turning(
    [
      [3.72, -0.014],
      [3.88, -5.68],
      [8.7, -5.68],
      [8.81, -0.53],
      [5.6, -0.53],
      [5.6, -0.014],
    ],
    'asphalt:#b9a88f'
  )
  turning(
    [
      [6.31, -3.91],
      [6.31, -4.71],
      [7.19, -4.71],
      [7.19, -3.91],
    ],
    'metal:#6c6254',
    0.021
  )
  turning(
    [
      [6.35, -3.95],
      [6.35, -4.67],
      [7.15, -4.67],
      [7.15, -3.95],
    ],
    'asphalt:#ad9c84',
    0.028
  )
  for (const x of [6.48, 7.02]) {
    turning(
      [
        [x - 0.045, -4.26],
        [x - 0.045, -4.36],
        [x + 0.045, -4.36],
        [x + 0.045, -4.26],
      ],
      'metal:#4b443b',
      0.034
    )
  }
  // The block paving at No. 27 meets the pebbled garden on a slight
  // diagonal. The pale gravel is visible under the neighbouring tree.
  const paving = drive(k, 'w190432067')
  paving(
    [
      [0.02, -0.03],
      [0.02, -4.59],
      [3.29, -4.59],
      [2.94, -0.03],
    ],
    'looseGravel:#b8aa88'
  )
  paving(
    [
      [2.94, -0.03],
      [3.29, -4.59],
      [8.12, -4.59],
      [8.12, -0.51],
      [5.16, -0.51],
      [5.16, -0.03],
    ],
    'herringbone:#a9816d'
  )
}

function north(k: Kit) {
  // The garage apron spreads into two wheel strips below No. 30. Small
  // precast slabs flank these on the way to the side of the door.
  const strips = drive(k, 'w163129718')
  strips(
    [
      [-2.46, -0.45],
      [-2.46, -5.97],
      [2.18, -5.89],
      [2.18, -0.012],
      [0, -0.012],
      [0, -0.45],
    ],
    'looseGravel:#b3a282'
  )
  for (const x of [-2.36, -0.93])
    strips(
      [
        [x, -0.456],
        [x, -5.96],
        [x + 0.68, -5.94],
        [x + 0.69, -0.45],
      ],
      'asphalt:#b4aa98',
      0.022
    )
  for (let j = 0; j < 9; j++) {
    const v = -0.178 - 0.634 * j
    strips(
      [
        [0.448, v],
        [0.448, v - 0.61],
        [1.18, v - 0.61],
        [1.18, v],
      ],
      j === 6 ? 'metal:#716a5d' : 'asphalt:#cec3b0',
      0.022
    )
  }
  strips(
    [
      [-2.45, -0.44],
      [-2.45, -1.48],
      [2.19, -1.44],
      [2.19, -0.02],
      [0, -0.02],
      [0, -0.44],
    ],
    'asphalt:#b1a087',
    0.031
  )
  drive(k, 'w163129706')(
    [
      [-2.76, -0.39],
      [-2.76, -5.61],
      [2.11, -6.23],
      [2.11, -0.04],
      [0, -0.04],
      [0, -0.39],
    ],
    'asphalt:#d3bda2'
  )
}

// Between the terrace and the green, a pair of narrow concrete
// strips turns into a shared footpath beside the two front lawns.
function western(k: Kit) {
  const paths: [string, number, number, number, number][] = [
    ['w190432063', 0.56, 1.51, -6.21, -0.02],
    ['w190432068', 0.41, 1.3, -8.47, -0.02],
    ['w190432065', 0.53, 1.58, -8.13, -0.02],
    ['w190432064', 2.37, 3.32, -8.92, -1.17],
    ['w190432062', 5.53, 6.28, -7.22, 5.22],
    ['w190432062', 6.39, 7.14, -7.05, 5.43],
    ['w163129689', 5.62, 6.31, -7.78, 5.27],
    ['w163129689', 6.51, 7.17, -7.83, 5.67],
    ['w190432060', -1.21, -0.1, -7.66, 4.77],
  ]
  for (const [id, l, r, start, end] of paths) {
    drive(k, id)(
      [
        [l, start],
        [r, start],
        [r, end],
        [l, end],
      ],
      'asphalt:#ad9f8e'
    )
  }
  const five = drive(k, 'w190432062')
  five(
    [
      [0.17, -0.03],
      [0.17, -5.72],
      [1.91, -5.39],
      [3.08, -4.65],
      [4.83, -3.43],
      [5.47, -0.04],
    ],
    'looseGravel:#b09b80'
  )
  // The garages are set back into a joint forecourt. From this
  // side a glazed door is visible on the return of No. 9.
  const side = drive(k, 'w163129720')
  side([
    [5.41, -3.92],
    [8.66, -3.37],
    [8.66, 4.86],
    [5.41, 4.86],
  ])
  side(
    [
      [5.48, -3.46],
      [8.02, -3.05],
      [8.02, 1.24],
      [5.48, 1.24],
    ],
    'asphalt:#989487',
    0.018
  )
  const bays: [string, number, number, number, number][] = [
    ['w190432059', -3.09, -0.07, -5.8, 4.89],
    ['w163129721', 5.48, 8.24, -5.79, 5.73],
    ['w190432054', -2.46, -0.01, -5.91, 6.78],
    ['w163129708', 5.44, 8.12, -5.48, 3.49],
    ['w190432053', -2.73, -0.02, -5.42, 2.53],
    ['w163129687', 5.74, 8.49, -5.74, 1.92],
    ['w190432051', 1.02, 2.33, -5.98, -0.07],
  ]
  for (const [id, l, r, start, end] of bays) {
    const at = drive(k, id)
    if (id === 'w190432053' || id === 'w163129687') {
      for (const edge of [l + 0.19, r - 0.92])
        at([
          [edge, start],
          [edge + 0.73, start],
          [edge + 0.73, end],
          [edge, end],
        ])
      at(
        [
          [l, end - 1.43],
          [r, end - 1.43],
          [r, end],
          [l, end],
        ],
        'asphalt:#ae9c82',
        0.022
      )
    } else
      at(
        [
          [l, start],
          [r, start],
          [r, end],
          [l, end],
        ],
        'asphalt:#b59e84'
      )
  }
}

// Existing concrete beside the footpath into Belmore Close. The
// larger slab at No. 19 is interrupted by the line of the old drive.
function court(k: Kit) {
  const a: Vec2 = [-396.8, -2293.6],
    b: Vec2 = [-386.7, -2294.5]
  const c: Vec2 = [-385.9, -2285.9],
    d: Vec2 = [-396, -2285]
  pave(k, [a, b, c, d], 0.013, 'asphalt:#aea289')
  for (let i = 1; i <= 3; i++) {
    const at = (p: Vec2, q: Vec2): Vec2 => [p[0] + ((q[0] - p[0]) * i) / 4, p[1] + ((q[1] - p[1]) * i) / 4]
    const [x, z] = at(a, b),
      [u, v] = at(d, c)
    pave(
      k,
      [
        [x, z],
        [x + 0.028, z],
        [u + 0.028, v],
        [u, v],
      ],
      0.018,
      'asphalt:#786956'
    )
  }
  const apron = drive(k, 'w163129716')
  apron(
    [
      [-0.54, -0.03],
      [-0.54, -8.4],
      [7.2, -8.35],
      [7.2, -1.92],
      [2.41, -1.92],
      [2.41, -0.03],
    ],
    'asphalt:#c3ab8c'
  )
  apron(
    [
      [6.98, -1.94],
      [7.16, -1.94],
      [7.16, -8.34],
      [6.98, -8.34],
    ],
    'herringbone:#9f856a',
    0.021
  )
  // Keep the continuation of w28621564 open on both sides.
  drive(
    k,
    'w163129713'
  )([
    [-2.45, -1.5],
    [-2.45, -7.75],
    [6.18, -7.75],
    [6.18, -4.92],
    [3.61, -4.92],
    [3.61, -0.02],
    [2.41, -0.02],
    [2.41, -1.5],
  ])
  drive(
    k,
    'w163129700'
  )([
    [-2.58, -1.91],
    [-2.58, -6.27],
    [3.66, -6.27],
    [3.66, -0.02],
    [2.45, -0.02],
    [2.45, -1.91],
  ])
}

function easternAprons(k: Kit) {
  // The staggered front of No. 22 shares a continuous paved drive
  // with the garden room at No. 23, seen in August 2018.
  drive(k, 'w163129717')(
    [
      [0.03, -4.57],
      [0.03, -9.94],
      [4.95, -9.94],
      [4.95, -0.02],
      [2.99, -0.02],
      [2.99, -4.57],
    ],
    'herringbone:#a28271'
  )
  drive(k, 'w190432049')(
    [
      [1.14, -6.85],
      [8.26, -6.32],
      [8.26, -0.56],
      [5.6, -0.56],
      [5.6, -0.02],
      [3.81, -0.02],
      [3.42, -2.13],
      [1.14, -3.15],
    ],
    'herringbone:#a28271'
  )
  drive(
    k,
    'w163129729'
  )([
    [-2.64, -0.46],
    [-2.64, -6.72],
    [2.04, -6.62],
    [2.04, -0.03],
    [0.04, -0.03],
    [0.04, -0.46],
  ])
  drive(
    k,
    'w190432048'
  )([
    [3.67, -0.75],
    [3.67, -5.44],
    [8.32, -5.4],
    [8.32, -0.02],
    [5.72, -0.02],
    [5.72, -0.75],
  ])
  const drive26 = drive(k, 'w163129688')
  drive26(
    [
      [-2.93, -0.48],
      [-2.93, -5.24],
      [0.28, -5.22],
      [0.39, -1.49],
      [2.58, -1.47],
      [2.58, -0.02],
      [0.03, -0.02],
      [0.03, -0.48],
    ],
    'asphalt:#ab997d'
  )
  drive26(
    [
      [-1.59, -3.42],
      [-1, -3.42],
      [-1, -4.01],
      [-1.6, -4.01],
    ],
    'metal:#81735e',
    0.027
  )
  drive(k, 'w163129719')(
    [
      [-3.12, -2.66],
      [-3.12, -4.99],
      [3.14, -4.46],
      [3.14, -0.018],
      [2.19, -0.018],
      [2.19, -2.66],
    ],
    'looseGravel:#c29c72'
  )
  drive(
    k,
    'w190432056'
  )([
    [3.02, -0.03],
    [3.02, -4.69],
    [7.48, -4.05],
    [7.48, -0.49],
    [5.06, -0.49],
    [5.06, -0.03],
  ])
  drive(k, 'w190432066')(
    [
      [3.97, -0.02],
      [3.97, -5.94],
      [8.45, -5.64],
      [8.45, -0.49],
      [5.93, -0.49],
      [5.93, -0.02],
    ],
    'looseGravel:#baac8d'
  )
}

// Weathered boards and the short diagonal lattice above the trough.
// https://www.rightmove.co.uk/house-prices/details/c7cb516c-c570-4e3d-aee3-636510fae1fd
function planter(k: Kit) {
  const [x, z] = screen
  const timber = 'weatheredOak:#907968'
  rigid(k, k.ground(x, z), () =>
    k.at(x, 0, z, angle, () => {
      for (const s of [-1, 1]) {
        k.box(s * 1.147, 0.796, -0.229, 0.093, 1.638, 0.094, timber)
        k.box(s * 1.167, 0.213, 0, 0.082, 0.445, 0.526, timber)
      }
      for (let j = 0; j < 4; j++)
        for (const s of [-1, 1]) k.box(0, 0.043 + j * 0.113, s * 0.243, 2.321, 0.107, 0.041, timber)
      k.box(0, 0.386, 0, 2.257, 0.097, 0.445, '#513f2f')
      k.box(0, 1.616, -0.22, 2.43, 0.078, 0.131, timber)
      for (const s of [-1, 1])
        for (let i = -3; i <= 3; i++) {
          const middle = 0.424 * i
          const l = Math.max(-1.145, middle - 0.566),
            r = Math.min(1.145, middle + 0.566)
          const m = (l + r) / 2
          k.box(
            m,
            1.01 + s * (m - middle),
            -0.219 + s * 0.016,
            (r - l) * Math.SQRT2,
            0.043,
            0.026,
            timber,
            0,
            0,
            (s * Math.PI) / 4
          )
        }
      for (let j = 0; j < 5; j++)
        leafyShrub(
          k,
          [-0.88 + 0.43 * j, 0.409, 0],
          0.511,
          0.46 + j * 0.085,
          foliage(j % 2 ? '#729043' : '#527332'),
          { seed: 91 + j, cards: 16 }
        )
    })
  )
}

// Front beds from the views on both sides of the green. Keep this
// growth well back from the gate approaches and public pavements.
function lawns(k: Kit) {
  const bed = (id: string, plants: [number, number, number, number, string?][]) => {
    const { frame } = homePlans.get(id)![0]
    for (const [u, v, w, h, colour] of plants) {
      const [x, z] = toWorld(frame, [u, v])
      rigid(k, k.ground(x, z), () =>
        leafyShrub(k, [x, 0, z], w, h, foliage(colour ?? '#557234'), {
          seed: Math.round(u * 79 - v * 123),
          cards: h < 1 ? 28 : 56,
        })
      )
    }
  }
  bed('w190432065', [
    [-1.91, -1.54, 1.49, 0.69],
    [-0.38, -1.62, 1.37, 0.57, '#58672b'],
    [6.93, -1.51, 1.12, 0.43],
  ])
  bed('w190432062', [
    [0.69, -1.21, 1.41, 1.59],
    [2.03, -1.37, 1.67, 1.02, '#567830'],
    [4.77, -2.14, 1.18, 0.68, '#804b2c'],
  ])
  bed('w163129689', [
    [1.18, -6.24, 1.91, 1.81, '#784936'],
    [2.33, -6.33, 1.87, 1.12],
    [4.16, -6.58, 1.26, 0.76],
    [4.93, -0.67, 0.66, 0.45],
  ])
  bed('w190432060', [
    [0.27, -0.76, 1.08, 2.08],
    [3.61, -2.52, 2.44, 1.22, '#416128'],
    [5.41, -3.97, 1.87, 0.92],
  ])
  bed('w190432059', [
    [1.44, -0.92, 1.54, 0.97],
    [3.47, -0.71, 1.32, 0.54, '#536532'],
    [4.45, -0.79, 1.21, 0.59],
  ])
  bed('w190432049', [
    [2.21, -1.2, 1.48, 0.79, '#485922'],
    [1.57, -2.01, 1.63, 0.58],
  ])
  bed('w190432048', [
    [1.83, -1.31, 1.54, 1.31, '#938524'],
    [2.92, -1.27, 1.29, 1.17, '#61592e'],
  ])
  bed('w190432067', [
    [0.76, -0.68, 0.93, 0.79],
    [1.95, -0.72, 1.22, 0.6, '#476125'],
  ])
}

// Low transoms cross the large casements on Nos. 28 and 31. Set
// the rails inside the reveals, just in front of the recessed glass.
// The glazed entrance of No. 19 has a matching mid-rail.
function frames(k: Kit) {
  for (const [id, x, z, y, width] of [
    ['w163129719', -1.316, 2.63, 1.08, 2.39],
    ['w163129719', 4.14, 0, 1.08, 1.94],
    ['w190432066', 2.074, 0, 1.04, 2.26],
    ['w163129716', 3.625, 1.94, 0.812, 2.28],
  ] as const) {
    const { frame, datum } = homePlans.get(id)![0]
    rigid(k, datum, () =>
      k.at(frame.x, 0, frame.z, -Math.atan2(frame.dz, frame.dx), () => {
        if (id === 'w163129716') {
          k.box(3.6, 1.05, z - 0.03, 0.69, 1.79, 0.031, 'glass:#586364')
        }
        k.box(x, y, z - 0.036, width, 0.062, 0.068, '#ece9e1')
      })
    )
  }
}

export default {
  homes: lockups(rows),
  *paint(k) {
    court(k)
    western(k)
    yield
    east(k)
    easternAprons(k)
    north(k)
    yield
    planter(k)
    frames(k)
    lawns(k)
    yield* paintYard(k, green)
  },
} satisfies Place
