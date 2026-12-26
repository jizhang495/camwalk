import type { BuildingDetail } from './types'
import type { Kit } from '../kit'
import { stone, iron } from './garretWindows'
import {
  downpipe,
  roundel,
  panel,
  ashlar,
  coping,
  reveal,
  lead,
  slate,
  gilt,
  ivory,
  cornice,
  courses,
  courtBay,
  sash,
  dormer,
  pediment,
  lantern,
  leaves,
  climber,
  shield,
} from './trinityHall'

// The same screens passage presents two slightly off-centre portals, one
// to each court. It is a solid in the walking plan, so show the doors shut.
function screens(k: Kit, x: number) {
  roundel(k, x, 2.198, 0.099, 1.003, stone, true)
  roundel(k, x, 2.198, 0.119, 0.917, reveal, true)
  roundel(k, x, 2.198, 0.132, 0.842, 'glass:#312f2d', true)
  leaves(k, x, 1.658, 2.193, '#5a3324')
  k.box(x, 2.191, 0.144, 1.792, 0.093, 0.095, '#553225')
  for (const s of [-1, 1]) {
    const u = x + s * 1.071
    k.box(u, 1.613, 0.082, 0.362, 3.223, 0.231, stone)
    k.box(u, 0.179, 0.108, 0.452, 0.389, 0.263, reveal)
    k.box(u, 2.083, 0.115, 0.411, 0.153, 0.25, coping)
    k.box(u, 2.74, 0.197, 0.289, 0.91, 0.242, ashlar, 0.167)
    for (const y of [2.279, 3.174, 3.282]) k.box(u, y, 0.164, 0.463, 0.091, 0.344, coping)
  }
  k.box(x, 3.504, 0.092, 2.527, 0.393, 0.296, stone)
  k.box(x, 3.389, 0.131, 2.787, 0.077, 0.311, coping)
  pediment(k, x, 3.798, 3.183, 0.686)
  lantern(k, x, 3.29)
}

// A lead-covered skirt drops below the ridge, then eight white faces
// with round-headed lights and gold roundels under the domed lead cap.
function cupola(k: Kit) {
  const grey = 'metal:#828994'
  const turn = Math.PI / 8
  k.cyl(0, 10.599, 0, 1.171, 1.171, 2.691, grey, 8, 0, turn)
  k.cyl(0, 12.94, 0, 1.035, 1.035, 2.149, ivory, 8, 0, turn)
  for (const y of [11.806, 14.035]) {
    k.cyl(0, y, 0, 1.23, 1.23, 0.135, lead, 8, 0, turn)
    k.cyl(0, y + 0.117, 0, 1.141, 1.141, 0.138, ivory, 8, 0, turn)
  }
  const glass = 'glass:#4a5763'
  for (let i = 0; i < 8; i++)
    k.at(0, 0, 0, (i * Math.PI) / 4, () => {
      panel(k, 0, 12.783, 0.967, 0.412, 0.896, glass)
      roundel(k, 0, 13.231, 0.967, 0.206, glass, true)
      panel(k, 0, 12.86, 0.986, 0.027, 1.08, ivory)
      for (const y of [12.636, 12.931, 13.221]) panel(k, 0, y, 0.999, 0.434, 0.025, ivory)
      k.box(0.403, 12.975, 0.954, 0.104, 1.936, 0.141, ivory)
      k.box(0.402, 13.848, 0.953, 0.136, 0.087, 0.181, gilt)
      roundel(k, 0, 13.694, 0.98, 0.166, gilt)
      roundel(k, 0, 13.694, 1.001, 0.114, '#666751')
    })
  k.cyl(0, 14.379, 0, 0.942, 1.071, 0.422, grey, 8, 0, turn)
  k.cyl(0, 14.774, 0, 0.653, 0.942, 0.369, grey, 8, 0, turn)
  k.cyl(0, 15.09, 0, 0.204, 0.653, 0.268, grey, 8, 0, turn)
  k.rod(0, 15.101, 0, 0, 16.983, 0, 0.031, iron)
  k.ball(0, 15.587, 0, 0.201, 0.233, 0.201, gilt)
  k.cyl(0, 15.539, 0, 0.242, 0.242, 0.06, gilt, 8)
  k.box(0, 16.25, 0, 0.652, 0.029, 0.032, iron)
  k.tri([0, 16.735, 0], [0.386, 16.814, 0], [0, 16.962, 0], gilt)
}

export default {
  id: 'w165737331',
  name: 'Trinity Hall · Front Court cupola',
  view: [-112.917, -194.986, -133.055, -195.286, 5.6],
  wall: ashlar,
  roof: slate,
  facade(k, { x, w, h }) {
    if (w < 20) return true
    const front = x > -136,
      door = front ? -0.325 : -0.44
    // The Old Library covers the first 4.36 m of the Library Court face.
    const start = front ? -w / 2 : -8.239
    k.at((start + w / 2) / 2, 0, 0, 0, () => cornice(k, w / 2 - start, h))
    courses(k, start, door - 1.25)
    courses(k, door + 1.25, w / 2)
    screens(k, door)
    sash(k, door, 5.877, 1.212, 2.338, 5)
    for (const i of front ? [-3, -2, -1, 1, 2, 3] : [-2, -1, 1, 2, 3]) courtBay(k, door + i * 3.291)
    if (front) {
      pediment(k, door, 7.879, 7.231, 1.532)
      shield(k, door, 8.545, 0.535, 0.279)
      for (const s of [-1, 1]) {
        for (let i = 0; i < 3; i++)
          k.box(
            door + s * (0.705 + 0.342 * i),
            8.287 + 0.057 * (i % 2),
            0.316,
            0.39,
            0.112,
            0.099,
            gilt,
            0,
            0,
            s * (i % 2 ? 0.26 : -0.26)
          )
        downpipe(k, s * 11.244, 7.505)
      }
      for (const u of [2.583, 5.548, 8.461]) dormer(k, u, h)
      climber(k, -2.469, 1.269, 3.825)
      climber(k, 4.665, 1.717, 3.697)
      climber(k, 8.047, 1.532, 3.629)
    } else {
      dormer(k, -4.623, h)
      // The tall paired flues spring from a second, smaller pediment.
      const flue = 4.499
      k.box(flue, 5.748, 0.106, 1.735, 3.634, 0.352, ashlar)
      k.box(flue, 8.455, -0.36, 1.561, 2.629, 0.921, stone)
      pediment(k, flue, 7.634, 2.222, 0.74)
      for (const s of [-1, 1]) {
        const u = flue + s * 0.368
        k.box(u, 10.883, -0.339, 0.663, 4.178, 0.678, ashlar)
        for (const y of [12.537, 12.926]) k.box(u, y, -0.344, 0.823, 0.136, 0.881, reveal)
      }
      for (const u of [-2.536, 1.539, 4.492, 7.993]) climber(k, u, 1.308, 3.684)
      downpipe(k, 11.703, 7.531)
    }
    return true
  },
  extra(k) {
    k.at(-136.887, 0, -194.936, Math.PI / 2, () => cupola(k))
  },
} satisfies BuildingDetail
