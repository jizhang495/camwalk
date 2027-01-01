import type { Kit } from '../../kit'
import { rigid } from '../../kit'
import { fenceBoards } from '../../materials'
import { foliage, leafCard } from '../../plants'
import type { Place } from '../placePainters'
import { alongParts, gardenWall, pave, shrub } from '../placeParts'
import { house } from '../yHouseParts'
import { boundary, fenceHeight, field, pines, west } from './plans/yHouse'

// The photographs show the living room raised above the lawn, with
// broad timber steps and three pale slabs over a dark rectangular bed.
// The guard follows the outside of the step. No public stairs or entry.
// https://cdcstudio.co.uk/projects/y-house/
function terrace(k: Kit) {
  const light = 'paintedStock:#e0d6c2'
  k.box(3.433, 0.194, 2.012, 6.864, 0.758, 4.05, '#775238')
  for (let i = 0; i < 34; i++)
    k.box(0.105 + i * 0.202, 0.575, 2.041, 0.197, 0.076, 4.129, i % 3 === 0 ? '#c09061' : '#cea372')
  for (let i = 0; i < 4; i++) {
    const y = 0.47 - 0.13 * i,
      z = 4.295 + 0.421 * i
    k.box(3.433, (y - 0.27) / 2, z, 6.861, y + 0.188, 0.42, '#825637')
    k.box(3.433, y - 0.041, z, 6.878, 0.083, 0.426, '#ba8959')
  }
  k.box(0.151, 0.361, 2.053, 0.242, 1.373, 4.178, light)
  k.box(0.151, 1.052, 2.053, 0.273, 0.078, 4.182, 'stone:#ebe6d7')

  k.box(7.66, 0.057, 1.523, 1.616, 0.651, 5.193, '#292723')
  k.box(7.686, 0.376, 1.522, 1.562, 0.037, 5.091, 'glass:#22262c')
  for (const x of [6.932, 8.384]) k.box(x, 0.214, 1.519, 0.186, 0.929, 5.266, light)
  k.box(7.647, 0.203, 4.073, 1.463, 0.951, 0.171, light)
  for (const x of [7.217, 7.643, 8.069]) {
    k.box(x, 0.493, 0.679, 0.334, 0.204, 0.673, '#282624')
    k.box(x, 0.61, 0.679, 0.387, 0.042, 0.742, 'stone:#e9e6df')
  }
}

// Upright close boards face the path. Put the rails inside. Each bay
// has its own run of the timber grain used by the street garden kit.
// https://www.cambridge2000.com/cambridge2000/html/2019/P31116076m.html
function* fence(k: Kit) {
  const high = fenceHeight
  yield* alongParts(k, field, 1.84, (w, i, last) => {
    const finish = 'fence:' + ['#c7b4a1', '#cdbfae', '#cbbbab'][i % 3]
    const end = w / 2
    for (const dir of [1, -1]) {
      const l = -dir * end,
        r = dir * end,
        z = dir * 0.012
      const u = ((i * 5 + (dir < 0 ? 1 : 0)) % fenceBoards) / fenceBoards
      const v = u + Math.round(w / 0.129) / fenceBoards
      k.tri([l, -0.125, z], [r, -0.125, z], [r, high, z], finish, [
        [u, 0],
        [v, 0],
        [v, 1],
      ])
      k.tri([l, -0.125, z], [r, high, z], [l, high, z], finish, [
        [u, 0],
        [v, 1],
        [u, 1],
      ])
    }
    for (const x of last ? [-end, end] : [-end]) k.box(x, 0.708, -0.047, 0.079, 1.652, 0.064, '#97816e')
    for (const y of [0.298, 1.268]) k.box(0, y, -0.032, w, 0.073, 0.036, '#ab9984')
  })
}

// Ivy thickens round the lower stems and trails across the fence in
// distinct patches. Keep the shared Pinus trunks in their measured row.
function ivy(k: Kit, u: number, d: number, h: number, width: number) {
  const [x, z] = west.at(u, d)
  const leaves = foliage('#587338')
  rigid(k, k.ground(x, z), () =>
    k.at(x, 0, z, west.yaw(u), () => {
      // Leaves climb three twisting stems and trail along the boards.
      for (let i = 0; i < 3; i++) {
        const start = width * (i - 1) * 0.22
        let last: [number, number, number] = [start, -0.061, 0]
        for (let j = 1; j <= 5; j++) {
          const a = u + i * 2.37 + j * 1.217
          const end: [number, number, number] = [
            start + width * 0.154 * Math.sin(a),
            h * j * (0.196 + 0.023 * Math.cos(u + i)),
            0.049 + 0.057 * Math.cos(a),
          ]
          k.rod(...last, ...end, 0.011, '#51452d', 4)
          for (let n = 0; n < 5; n++) {
            const f = n * 0.2,
              run = 0.269 + 0.096 * Math.sin(a + n * 1.828)
            const side = (n % 2 === 1 ? 1 : -1) * run
            const reach = 0.131 + 0.052 * Math.cos(n + u)
            leafCard(
              k,
              (s, v) => [
                last[0] + f * (end[0] - last[0]) + side * (v - 0.193),
                last[1] + f * (end[1] - last[1]) + run * (v * 0.659 + s * 0.334),
                last[2] + f * (end[2] - last[2]) + reach * (v - 0.092 * s),
              ],
              leaves.tints[(n + i) % 4],
              [0.643, 1.128]
            )
          }
          last = end
        }
      }
    })
  )
}

export default {
  homes: {
    w1050828643(k) {
      const [x, z] = west.at(0, 0)
      k.at(x, 0, z, west.yaw(0), () => {
        house(k)
        terrace(k)
      })
    },
  },
  *paint(k) {
    // The existing goughNorthDrives apron and private service road
    // cover the approach on the east. Only the garden is drawn here.
    yield* fence(k)
    for (const [u, h, w] of [
      [1.292, 1.647, 0.642],
      [4.741, 1.523, 0.563],
      [5.239, 1.791, 0.892],
      [5.877, 0.897, 0.664],
      [8.691, 1.763, 0.657],
      [10.67, 1.862, 0.736],
      [21.218, 1.481, 0.716],
    ])
      ivy(k, u, 15.394, h, w)
    for (const [i, h, w] of [
      [2, 2.063, 0.61],
      [3, 3.106, 0.798],
    ]) {
      const [u, d] = pines[i]
      ivy(k, u, d, h, w)
    }
    yield
    gardenWall(k, boundary, 1.736, 'paintedStock:#dbd4bf', 'stone:#ded9c9', 0.198)
    const at = west.at
    pave(
      k,
      [
        at(7.633, -6.391),
        at(10.422, -7.072),
        at(10.571, -8.85),
        at(11.307, -8.93),
        at(10.41, -14.41),
        at(14.64, -14.464),
        at(14.659, -6.224),
      ],
      -0.015,
      'flags:#b4b0a7'
    )
    yield
    for (const [u, w] of [
      [-0.71, 0.43],
      [0.13, 0.629],
      [1.629, 0.38],
      [3.918, 0.53],
      [5.374, 0.518],
      [5.841, 0.594],
      [6.331, 0.437],
      [6.77, 0.715],
      [7.401, 0.325],
      [8.465, 0.537],
      [9.233, 0.722],
      [10.078, 0.28],
      [11.07, 0.594],
      [13.971, 0.631],
      [16.948, 0.414],
      [19.563, 0.738],
      [22.336, 0.739],
    ]) {
      const [x, z] = west.at(u, 15.76)
      shrub(k, x, z, w, u % 1 > 0.5 ? '#666f3c' : '#73734d')
    }
  },
} satisfies Place
