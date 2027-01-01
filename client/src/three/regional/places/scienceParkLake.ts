import type { Vec2 } from '../../../geo'
import { rigid, type Kit } from '../../kit'
import type { Place } from '../placePainters'
import { pave, shrub } from '../placeParts'
import { picnic } from '../scienceParkParts'
import { benches, lake334, posts, tables, trees } from './plans/scienceParkLake'

const iron = 'metal:#545157',
  slat = 'wood:#b38b63'
const pavers = 'herringbone:#cfcabd',
  border = 'castConcrete:#b8b7ac'

function bench(k: Kit, x: number, z: number, a: number, side: boolean) {
  rigid(k, k.ground(x, z), () =>
    k.at(x, 0, z, a, () => {
      k.box(0, 0.224, 0, 1.737, 0.439, 0.474, iron)
      for (let j = -3; j <= 3; j++) k.box(0, 0.448, 0.079 * j, 1.816, 0.049, 0.072, slat)
      if (side) {
        for (const s of [-1, 1])
          for (let j = 0; j < 5; j++) k.box(0.896 * s, 0.091 + 0.073 * j, 0, 0.039, 0.066, 0.546, slat)
      } else
        for (const s of [-1, 1])
          for (let j = 0; j < 5; j++) k.box(0, 0.096 + 0.071 * j, 0.247 * s, 1.742, 0.064, 0.033, slat)
    })
  )
}

function planting(k: Kit, from: number, to: number) {
  for (let i = from; i < to; i++) {
    const [x, z] = trees[i],
      r = i < 8 ? 0.963 : 0.544
    const bed = Array.from(
      { length: 11 },
      (_, j): Vec2 => [
        x + r * Math.cos((2 * j * Math.PI) / 11),
        z + 0.886 * r * Math.sin((2 * j * Math.PI) / 11),
      ]
    )
    pave(k, bed, 0.056, 'aggregate:#795b49')
    rigid(k, k.ground(x, z), () => {
      const tie = 'wood:#ad835d'
      for (const s of [-1, 1]) k.box(x + 0.391 * s, 0.527, z, 0.063, 1.266, 0.068, tie)
      k.box(x, 0.903, z + 0.053, 0.866, 0.065, 0.052, tie)
      k.box(x, 0.864, z, 0.204, 0.075, 0.168, iron)
    })
    if (i < 8)
      for (let j = 0; j < 5; j++)
        shrub(
          k,
          x + 0.748 * Math.cos(j * 1.257),
          z + 0.606 * Math.sin(j * 1.257),
          0.337 + 0.067 * (j % 2),
          j % 2 ? '#879251' : '#7f6949'
        )
  }
}

// The timber seats and two groups of saplings are on opposite sides of
// the access lane. Leave the turning line in front of reception clear.
function arrival(k: Kit) {
  pave(
    k,
    [
      [0.047, -1.192],
      [12.315, -1.192],
      [12.243, 6.379],
      [29.663, 6.379],
      [29.77, 8.149],
      [12.56, 8.153],
      [11.925, 12.572],
      [0.012, 12.571],
    ],
    0.036,
    pavers
  )
  pave(
    k,
    [
      [3.272, 11.886],
      [8.975, 11.883],
      [9.162, 12.261],
      [3.103, 12.264],
    ],
    0.05,
    'flags:#c6af78'
  )
  pave(
    k,
    [
      [0.055, 12.571],
      [1.408, 12.571],
      [1.368, 19.194],
      [-0.087, 20.542],
    ],
    0.035,
    pavers
  )
  pave(
    k,
    [
      [9.747, 25.306],
      [15.804, 23.926],
      [17.868, 28.438],
      [20.87, 23.815],
      [27.765, 21.855],
      [29.614, 25.982],
      [10.398, 29.701],
    ],
    0.037,
    'flags:#b9b7ae'
  )
  for (const [x, z] of posts)
    rigid(k, k.ground(x, z), () => {
      k.cyl(x, 0.408, z, 0.069, 0.078, 0.982, iron, 8)
      k.cyl(x, 0.854, z, 0.092, 0.089, 0.061, iron, 8)
    })
  planting(k, 0, 4)
}

function garden(k: Kit) {
  pave(
    k,
    [
      [-0.216, -23.161],
      [13.289, -23.161],
      [13.448, -30.42],
      [13.528, -37.053],
      [-0.273, -37.033],
    ],
    0.034,
    pavers
  )
  pave(
    k,
    [
      [0.014, -37.022],
      [13.495, -37.022],
      [13.513, -37.197],
      [-0.046, -37.197],
    ],
    0.039,
    border
  )
  for (const [x, z, a] of tables) picnic(k, x, z, a)
  planting(k, 4, 8)
}

export default {
  *paint(k) {
    k.at(...lake334, () => arrival(k))
    yield
    k.at(...lake334, () => garden(k))
    yield
    k.at(...lake334, () => {
      pave(
        k,
        [
          [13.44, -33.026],
          [53.817, -33.342],
          [54.23, -35.263],
          [13.396, -35.137],
        ],
        0.042,
        'herringbone:#dac7a8'
      )
      planting(k, 8, trees.length)
      benches.forEach(([x, z, a], i) => bench(k, x, z, a, i >= 7))
    })
  },
} satisfies Place
