import type { Feature } from '../../../geo'
import { chimney, luardRoad } from '../../blocks/luardRoad'
import type { Kit } from '../../kit'
import { coat } from '../homeFinish'
import { casement, onFacet } from '../homeFronts'
import type { Place } from '../placePainters'
import { hedge, pave, pitched } from '../placeParts'
import { front, garageLeft, garageRight, projection, sideHedges } from './plans/longRoadCorner'

// D06 B784-07. The public listing shows white render, narrow red
// panels, a round light above a curved doorcase and paired dormers.
// Sale 25 July 2025. Exposure unknown. Use the EA 2022 heights
// as a check on the silhouette. The rear and drive are estimates.
// https://www.rightmove.co.uk/house-prices/cb2-8pp.html
const form = { wall: 'render:#edece1', roof: 'agedClay:#645644', eaves: 6.16, roofRise: 2.68 }
const red = 'brick:#a85639'
const cream = '#eeebd9'
const brown = 'metal:#382f2b'

function entrance(k: Kit) {
  // The round light sits between two brick panels. Keep its metal
  // glazing bars fine against the projecting white surround.
  const centre = 5.708
  for (const x of [4.11, 7.306]) {
    k.box(x, 4.26, 0.014, 1.062, 3.56, 0.06, red)
    k.box(x, 2.578, 0.078, 1.147, 0.107, 0.151, cream)
  }
  k.cyl(centre, 4.912, 0.029, 0.557, 0.557, 0.137, red, 24, Math.PI / 2)
  k.cyl(centre, 4.912, 0.111, 0.464, 0.464, 0.067, cream, 24, Math.PI / 2)
  k.cyl(centre, 4.912, 0.149, 0.401, 0.401, 0.043, 'glass:#54626b', 24, Math.PI / 2)
  k.box(centre, 4.912, 0.176, 0.033, 0.814, 0.034, cream)
  k.box(centre, 4.912, 0.176, 0.814, 0.033, 0.034, cream)
  // Shallow arch with paired jambs and a projecting key.
  for (const s of [-1, 1]) {
    k.box(centre + s * 0.739, 1.316, 0.058, 0.18, 2.365, 0.214, cream)
    k.box(centre + s * 0.739, 2.473, 0.1, 0.3, 0.135, 0.262, 'stone:#ddd2b9')
  }
  for (let j = 0; j < 15; j++) {
    const r = 0.756,
      a = ((j + 0.5) * Math.PI) / 15
    k.box(
      centre + Math.cos(a) * r,
      2.496 + Math.sin(a) * r,
      0.112,
      0.183,
      0.163,
      0.24,
      j % 2 ? 'stone:#dbcdba' : 'stone:#e5d7c6',
      0,
      0,
      a
    )
  }
  k.box(centre, 3.273, 0.152, 0.21, 0.295, 0.279, cream)
  k.box(centre, 2.524, 0.106, 1.31, 0.129, 0.218, cream)
}

function dormer(k: Kit, x: number) {
  const slate = 'slate:#655b52'
  k.box(x, 7.311, -1.536, 1.71, 1.456, 1.994, slate)
  casement(k, x, 6.833, 1.43, 1.073, -0.513, 2, 'bars', cream)
  k.box(x, 6.791, -0.502, 1.62, 0.095, 0.198, cream)
  k.box(x, 8.046, -1.353, 1.939, 0.112, 1.913, 'metal:#655a53', 0.058)
  k.box(x, 7.997, -0.386, 1.963, 0.122, 0.085, cream)
}

function garage(k: Kit) {
  const w = garageRight - garageLeft,
    x = garageLeft + w / 2
  // The flat roof continues over the roofed link on the east.
  const d = projection + 6.246
  k.box(x, 2.617, projection - d / 2, w + 0.31, 0.167, d + 0.22, brown)
  k.box(x, 2.49, projection + 0.08, w + 0.255, 0.152, 0.12, cream)
  k.box(x, 1.067, projection - 0.09, w, 2.948, 0.18, 'render:#e8e6d7')
  k.box(x, 1.206, projection + 0.032, w - 0.426, 2.29, 0.085, 'matte:#c8beab')
  for (let i = 0; i < 4; i++)
    for (let j = 0; j < 3; j++)
      k.box(
        x + ((i - 1.5) * (w - 0.573)) / 4,
        0.509 + j * 0.69,
        projection + 0.089,
        (w - 0.86) / 4,
        0.597,
        0.038,
        'matte:#ddd5c6'
      )
  k.box(x, 1.211, projection + 0.133, 0.138, 0.035, 0.056, brown)
  k.box(garageLeft + 0.076, 1.052, projection / 2, 0.152, 2.996, projection, 'render:#e8e6d7')
  k.box(garageRight - 0.073, 1.052, projection / 2, 0.146, 2.996, projection, 'render:#e8e6d7')
}

function corner(k: Kit, b: Feature) {
  const { wall, crest } = luardRoad(k, b, form)
  wall(0, 0.72, {
    pipe: 0.224,
    door: [5.708, 0.062, cream],
    windows: [
      [2.025, 0.861, 2.675, 1.513, 4],
      [2.025, 4.17, 2.675, 1.562, 4],
      [4.11, 0.994, 0.921, 1.372, 2],
      [7.306, 0.994, 0.921, 1.372, 2],
      [9.49, 0.861, 2.636, 1.513, 4],
      [9.49, 4.17, 2.636, 1.562, 4],
    ],
    more: () => entrance(k),
  })
  wall(0.72, 2.28, { from: 2.47, windows: [[4.496, 4.136, 1.172, 1.4, 2]] })
  wall(2.28, 3, {
    pipe: 0.215,
    windows: [
      [1.94, 0.872, 2.164, 1.517, 3],
      [5.47, 0.944, 1.672, 1.36, 2],
      [9.59, 0.875, 2.41, 1.513, 3],
      [1.94, 4.103, 2.164, 1.452, 3],
      [5.47, 4.141, 1.672, 1.413, 2],
      [9.59, 4.103, 2.41, 1.452, 3],
    ],
  })
  wall(3, 4, {
    windows: [
      [1.516, 1.243, 1.249, 1.072, 2],
      [1.516, 4.27, 1.249, 1.091, 2],
    ],
  })
  wall(1, 2, { h: 2.554 })
  wall(2, 2.28, { h: 2.554, windows: [[1.97, 1.267, 1.52, 0.87, 2]] })
  onFacet(k, b.points[0], b.points[1], () => {
    k.at(5.978, 0, -3.133, 0, () =>
      pitched(k, {
        w: 5.978,
        d: 3.133,
        eaves: form.eaves,
        ridge: crest,
        hips: [3.13, 3.13],
        finish: coat(form.roof).tint,
        wall: coat(form.wall).tint,
        trim: brown,
        over: 0.265,
      })
    )
    for (const x of [4.271, 7.153]) dormer(k, x)
    chimney(k, 0.37, -3.09, 5.92, 8.421, red)
    chimney(k, 7.026, -3.352, 8.21, 9.676, red)
    chimney(k, 11.77, -2.31, 2.483, 9.363, red)
    garage(k)
  })
}

const drive = 'looseGravel:#aa987b'
function* grounds(k: Kit) {
  // The gravel forks towards the door and garage. Leave a grass
  // island on the west and follow the angle of the footway.
  pave(
    k,
    [
      front(4.74, 0.011),
      front(6.72, 0.011),
      front(6.85, 2.23),
      front(5.19, 3.31),
      front(3.14, 3.52),
      front(1.627, 3.216),
      front(-0.33, 2.432),
      front(-0.34, 1.262),
      front(3.74, 1.618),
    ],
    -0.021,
    drive
  )
  pave(
    k,
    [
      front(6.85, 2.23),
      front(8.975, 4.15),
      front(10.8, 5.41),
      front(16.59, 5.41),
      front(16.51, 9.98),
      front(15.37, 14.128),
      front(15.22, 20.458),
      front(15.64, 27.53),
      front(11.72, 25.42),
      front(11.65, 16.51),
      front(10.36, 11.26),
      front(8.52, 7.313),
      front(6.09, 4.363),
      front(5.19, 3.31),
    ],
    -0.021,
    drive
  )
  yield
  for (const line of sideHedges) hedge(k, line, 2.325, 0.79, '#496432')
}

export default { homes: { w172266355: corner }, paint: grounds } satisfies Place
