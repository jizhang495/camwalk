import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { sheet } from '../regional/placeParts'
import { front310, stair } from '../regional/places/plans/sciencePark310'
import { panel } from '../wallPanel'
import { hall } from './sciencePark310Hall'
import { clear, ribbon } from './scienceParkOfficeParts'
import { along, glazing } from './trinityCentreParts'
import type { BuildingDetail } from './types'

const brick = 'stock:#bf9767',
  ivory = 'metal:#dedac9',
  slate = 'slate:#737172'
const grey = 'metal:#939699',
  steel = 'metal:#464951',
  screen = 'ribbedMetal:#84898b'

// The long back range rises well above the two occupied floors.
// The flue tops are visible above the louvres in the letting photograph.
function vent(k: Kit, x: number, z: number, h: number, direction: number) {
  const y = h - 1.11,
    foot = 12.071
  k.at(x, 0, z, 0, () => {
    k.box(0, (y + foot) / 2, 0, 1.331, y - foot, 3.195, grey)
    k.box(0, y - 0.442, 0, 1.369, 0.776, 3.216, screen)
    const a = h + (direction > 0 ? 0 : -0.814),
      b = h + (direction > 0 ? -0.814 : 0)
    for (const u of [-0.667, 0.667])
      sheet(
        k,
        [
          [u, y, -1.611],
          [u, y, 1.611],
          [u, b, 1.611],
          [u, a, -1.611],
        ],
        ivory
      )
    for (const [v, t] of [
      [-1.611, a],
      [1.611, b],
    ])
      k.box(0, (t + y) / 2, v, 1.332, t - y, 0.033, grey)
    sheet(
      k,
      [
        [-0.667, a, -1.611],
        [0.667, a, -1.611],
        [0.667, b, 1.611],
        [-0.667, b, 1.611],
      ],
      grey
    )
  })
}

function spine(k: Kit) {
  k.box(33.591, 3.901, -8.473, 67.016, 8.529, 16.952, brick)
  k.box(-1.728, 4.132, -10.889, 3.584, 8.896, 11.353, brick)
  k.box(31.84, 9.846, -10.618, 70.723, 3.368, 11.836, screen)
  k.box(33.524, 9.596, -2.476, 66.871, 3.982, 4.729, screen)
  for (const z of [-16.65, -0.267]) k.box(33.54, 11.731, z, 67.514, 0.198, 0.289, ivory)
  const l = -3.527,
    r = 67.168,
    cap = 14.056
  sheet(
    k,
    [
      [l, 11.778, -16.724],
      [r, 11.778, -16.724],
      [r, cap, -12.062],
      [l, cap, -12.062],
    ],
    slate
  )
  sheet(
    k,
    [
      [0.035, 11.811, -0.232],
      [r, 11.811, -0.232],
      [r, cap, -5.196],
      [0.035, cap, -5.196],
    ],
    slate
  )
  k.box(31.816, 13.697, -8.628, 70.672, 0.707, 6.896, 'metal:#a5a196')
  for (const x of [l, r]) {
    sheet(
      k,
      [
        [x, 11.435, -16.696],
        [x, 11.435, -12.062],
        [x, cap, -12.062],
        [x, 11.778, -16.696],
      ],
      ivory
    )
    k.box(x, 12.652, -8.61, 0.126, 2.778, 6.982, screen)
  }
  for (const x of [0.057, r])
    sheet(
      k,
      [
        [x, 11.451, -5.196],
        [x, 11.451, -0.232],
        [x, 11.811, -0.232],
        [x, cap, -5.196],
      ],
      ivory
    )
  for (const [x, z, h] of [
    [36.62, -13.707, 16.697],
    [21.853, -14.139, 16.134],
    [26.78, -4.303, 16.553],
    [36.624, -4.759, 15.917],
  ])
    vent(k, x, z, h, z < -10 ? -1 : 1)
  for (const x of [5.932, 18.221, 32.412]) k.box(x, 14.248, -11.072, 0.599, 4.388, 0.797, grey)
  for (let i = 0; i <= 19; i++) k.box(i * 3.521, 10.477, -16.591, 0.076, 2.225, 0.135, ivory)
  k.at(0.123, 0, 0.012, 0, () => {
    for (const h of [1.163, 5.155]) ribbon(k, 0.534, 66.441, h, h + 2.078, 42, ivory)
  })
}

// The nearer wing has paired windows set high in pale infill, then
// a row of doors facing the parking court.
function lowerWing(k: Kit) {
  k.box(15.157, 3.689, -19.697, 30.094, 8.057, 6.037, brick)
  k.at(30.229, 0, -22.768, Math.PI, () => {
    for (let i = 0; i < 9; i++) {
      const x = 0.397 + i * 3.299
      k.box(x + 1.393, 6.146, 0.018, 2.789, 2.822, 0.066, ivory)
      k.at(0, 0, 0.066, 0, () => ribbon(k, x + 0.061, x + 2.731, 5.793, 7.377, 2, ivory))
      k.box(x + 1.393, 1.512, 0.029, 2.783, 2.989, 0.079, ivory)
      for (const u of [0.714, 2.083]) panel(k, x + u, 2.161, 0.092, 1.091, 1.393, 'glass:#3c4145')
      k.box(x + 1.39, 1.511, 0.118, 0.056, 2.978, 0.102, grey)
    }
  })
  sheet(
    k,
    [
      [0.094, 7.776, -23.059],
      [30.273, 7.776, -23.059],
      [30.273, 9.186, -16.454],
      [0.094, 9.186, -16.454],
    ],
    slate
  )
  for (const x of [0.094, 30.273]) k.tri([x, 7.776, -23.059], [x, 9.186, -16.454], [x, 7.561, -16.454], brick)
}

function escape(k: Kit) {
  const finish = 'metal:#49484a'
  k.box(0, 4.209, -2.714, 2.241, 0.169, 1.317, finish)
  for (let i = 0; i < 21; i++) k.box(0, 0.123 + 0.198 * i, 3.169 - 0.255 * i, 1.236, 0.12, 0.279, finish)
  for (const x of [-0.626, 0.626]) {
    for (let i = 0; i <= 20; i += 4) k.box(x, 0.667 + i * 0.198, 3.169 - i * 0.255, 0.049, 1.062, 0.053, finish)
    for (const h of [0.08, 0.62, 1.19]) k.rod(x, h, 3.372, x, h + 4.237, -2.099, 0.034, finish, 5)
  }
  for (let j = 0; j < 6; j++) k.box(-0.956 + 0.386 * j, 4.786, -3.26, 0.049, 1.037, 0.054, finish)
  k.box(0, 5.284, -3.26, 2.171, 0.051, 0.054, finish)
}

function extension(k: Kit) {
  const ring: Vec2[] = [
    [67.099, -16.709],
    [75.185, -17.088],
    [75.28, -61.206],
    [60.732, -61.437],
    [61.01, -47.843],
    [61.057, -16.682],
  ]
  ring.slice(1, 5).forEach((b, i) =>
    along(k, ring[i], b, (w) => {
      k.box(w / 2, 4.279, -0.177, w + 0.091, 9.322, 0.253, brick)
      k.box(w / 2, 8.944, -0.023, w + 0.134, 0.176, 0.259, steel)
      const n = [1, 5, 2, 2][i]
      for (let j = 0; j < n; j++) {
        const x = ((j + 0.5) * w) / n
        ribbon(k, x - 1.027, x + 1.027, 0.693, 7.256, 2, steel)
        k.box(x, 4.113, 0.025, 2.149, 0.116, 0.105, steel)
      }
    })
  )
  sheet(
    k,
    ring
      .slice(1, 4)
      .concat([ring[5]])
      .map(([x, z]) => [x, 9.025, z]),
    'metal:#a6a5a9'
  )
  k.box(67.714, 10.379, -32.716, 4.721, 2.849, 5.516, screen)
  k.box(67.714, 11.839, -32.716, 4.885, 0.129, 5.729, ivory)
  along(k, ring[4], [48.717, -47.471], (w) => {
    glazing(k, w, 7.104, 10, clear, ivory)
    k.box(w / 2, 3.923, 0, w, 1.651, 0.119, ivory)
    k.box(w / 2, 7.732, -0.098, w, 1.362, 0.203, brick)
  })
  k.box(61.028, 4.341, -32.303, 0.178, 9.263, 31.289, brick)
  k.box(54.877, 3.548, -41.074, 12.578, 7.171, 0.124, 'render:#dedaca')
  k.box(54.859, 4.042, -44.322, 12.453, 0.264, 6.663, 'render:#c6beaf')
  for (const x of [51.274, 57.703]) k.box(x, 3.821, -44.141, 1.279, 0.061, 0.606, 'light:#f0ebd7')
  k.at(stair[0], 0, stair[1], 0, () => escape(k))
}

export default {
  id: 'w32554571',
  name: '310 Cambridge Science Park',
  view: [1477.761, -3274.04, 1516.886, -3237.206, 4.438],
  wall: brick,
  roof: '#737172',
  eaves: 8.424,
  roofRise: 5.632,
  mass(k) {
    k.at(...front310, () => {
      spine(k)
      lowerWing(k)
      hall(k)
      extension(k)
    })
    return true
  },
} satisfies BuildingDetail
