import type { Kit } from '../kit'
import type { BuildingDetail } from './types'
import { aged, ashlar, iron, paint, panel, panes, pipe, sides, slate } from './oldPress'
import {
  basement,
  courses,
  courtEave,
  fireEscape,
  gauged,
  heights,
  hip,
  landing,
  railing,
  sash,
  sills,
  stock,
  yardBand,
} from './oldPressCourt'

// Walker's nine-bay elevation in the court behind the Pitt Building.
// https://cambridge2000.com/cambridge2000/html/0011/PB132838.html
// https://www.greatercambridgeplanning.org/media/fe1ii40k/mill-lane-historic-environment-analysis.pdf#page=48
function entrance(k: Kit, pitch: number) {
  const stone = 'portland:#d7c09d'
  const width = 3 * pitch
  const oak = 'enamel:#22334a'
  const base = -1.091
  k.box(0, 6.165, 0.023, width, 12.452, 0.094, stock)
  k.box(0, courtEave + 0.118, 0.023, width, 0.298, 0.269, aged)
  for (const s of sides) {
    for (const i of [0.5, 1.5]) {
      const x = s * i * pitch
      k.box(x, 2.056, 0.115, 0.414, 4.273, 0.176, stone)
      k.box(x, 4.084, 0.126, 0.504, 0.189, 0.213, ashlar)
      k.box(x, -0.338, 0.08, 0.523, 0.947, 0.231, aged)
    }
    k.box(s * 0.671, 1.765, 0.102, 0.162, 3.466, 0.145, ashlar)
  }
  k.box(0, 4.311, 0.104, width + 0.48, 0.367, 0.247, stone)
  k.box(0, 4.558, 0.152, width + 0.538, 0.131, 0.383, ashlar)
  k.box(0, 4.681, 0.127, width + 0.598, 0.113, 0.396, aged)
  k.box(0, 1.727, 0.108, 1.298, 3.239, 0.093, '#3d3a34')
  k.box(0, 1.288, 0.158, 1.118, 2.417, 0.04, oak)
  for (const s of sides) {
    for (const y of [0.501, 1.124]) panel(k, s * 0.261, y, 0.188, 0.429, 0.501, '#314568')
    panel(k, s * 0.26, 1.94, 0.194, 0.428, 0.751, 'glass:#414e59')
    k.box(s * 1.089, 1.468, 0.211, 0.418, 0.423, 0.035, 'metal:#84765e')
  }
  k.box(0, 2.553, 0.148, 1.261, 0.134, 0.077, ashlar)
  panel(k, 0, 2.964, 0.17, 0.972, 0.516, 'portland:#9c8c74')
  k.box(0, 2.953, 0.211, 0.247, 0.321, 0.14, iron)
  k.box(0, 2.966, 0.269, 0.177, 0.242, 0.084, paint)
  k.box(0, 3.462, 0.115, 1.586, 0.137, 0.222, aged)
  k.box(0.378, 1.158, 0.209, 0.055, 0.298, 0.065, 'metal:#d2b482')
  // The surveyed threshold lies in a dip in the terrain. Keep the
  // compact stepped nosings inside the collision allowance.
  for (let i = 0; i < 6; i++)
    k.box(0, base + 0.097 + i * 0.198, 0.112 - i * 0.013, 1.655, 0.204, 0.268 - i * 0.025, aged)
}

function roofs(k: Kit) {
  // The high ridge is parallel to the nine-bay elevation. Two shorter
  // roofs run back over the unequal wings on either side of the old yard.
  hip(
    k,
    [
      [-9.148, -0.532],
      [9.318, -0.528],
      [9.648, -7.86],
      [-9.101, -7.86],
    ],
    [
      [-5.31, -4.489],
      [5.777, -4.489],
    ],
    courtEave,
    2.384
  )
  hip(
    k,
    [
      [9.972, -8.183],
      [10.573, -22.57],
      [2.273, -23.046],
      [2.166, -8.124],
    ],
    [
      [6.217, -11.098],
      [6.51, -19.448],
    ],
    courtEave,
    1.774
  )
  hip(
    k,
    [
      [1.553, -8.122],
      [1.386, -18.713],
      [-9.071, -19.129],
      [-9.146, -8.138],
    ],
    [
      [-3.262, -10.464],
      [-3.408, -16.923],
    ],
    courtEave,
    1.566
  )
}

function main(k: Kit, w: number) {
  roofs(k)
  const pitch = (w - 0.42) / 9
  const centre = -0.054
  k.box(0, -0.568, 0.006, w, 1.761, 0.052, 'stock:#8f8169')
  k.box(0, 0.36, 0.016, w, 0.136, 0.128, gauged)
  courses(k, w)
  k.at(centre, 0, 0, 0, () => entrance(k, pitch))
  for (let i = -4; i <= 4; i++) {
    const x = centre + i * pitch
    const projection = Math.abs(i) < 2 ? 0.073 : 0
    k.at(x, 0, projection, 0, () => {
      for (let j = 0; j < 3; j++) {
        if (!j && !i) continue
        const glass = (i + j) % 3 === 0 ? 'glass:#627184' : j === 2 ? 'glass:#7a8690' : 'glass:#4b5965'
        sash(k, 0, sills[j], heights[j], glass)
      }
    })
    if (Math.abs(i) > 1) basement(k, x, 0.126)
  }
  railing(k, -6.381, 5.983, -1.31, 0.335)
  railing(k, 6.449, 5.912, -1.019, 0.326)
  pipe(k, -w / 2 + 0.19, 11.552, -1.381)
  pipe(k, w / 2 - 0.153, 11.546, -0.271)
}

function rear(k: Kit, w: number) {
  // The southern wing continues behind the 1877 extension. Its last
  // 6.4 m are now a party wall.
  const left = -w / 2,
    span = w - 6.409
  const x = left + span / 2
  for (let i = -2; i <= 2; i++)
    sash(k, x + i * 2.524, 1.174, 2.362, i % 2 ? 'glass:#4e5964' : 'glass:#67717b', 1.389)
  yardBand(k, x, 5.892, span - 0.992, 2.108, 6)
  yardBand(k, x, 9.623, span - 0.986, 2.077, 6)
  k.box(x, 11.607, 0.027, span, 0.173, 0.231, aged)
  k.box(x, courtEave, 0.013, span, 0.14, 0.263, aged)
  for (const s of sides) pipe(k, x + s * (span / 2 - 0.259), 11.535, -0.628)
  const turn = left + span
  fireEscape(k, turn - 8.554, turn - 3.58, -0.156, 4.542, 0.242)
  landing(k, turn - 1.783, 4.542, 3.594)
}

export default {
  id: 'w136330919',
  name: 'Walker’s west range in the Pitt court',
  view: [7.179, 214.527, -11.006, 221.512, 5.378],
  wall: stock,
  roof: slate,
  eaves: courtEave,
  roofRise: 0,
  facade(k, { x, z, w }) {
    if (x > -13) main(k, w)
    else if (z > 233) rear(k, w)
    else if (z > 226) {
      const n = w > 6 ? 3 : 1
      for (let i = 0; i < n; i++) {
        const u = (i - (n - 1) / 2) * 3.198
        for (const y of [2.471, 5.984, 9.592]) {
          panes(k, u, y, 1.819, 2.161, 4, 4, paint, 'glass:#606f7c')
          k.box(u, y - 1.159, 0.023, 1.95, 0.128, 0.23, aged)
        }
      }
      k.box(0, 11.7, 0.057, w, 0.154, 0.19, iron)
    }
    return true
  },
} satisfies BuildingDetail
