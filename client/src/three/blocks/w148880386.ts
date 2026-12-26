import type { Kit } from '../kit'
import type { BuildingDetail } from './types'
import {
  ashlar,
  battlement,
  coping,
  drain,
  gault,
  hood,
  lancet,
  lights,
  newCourtBay,
  newCourtCourses,
  pinnacle,
  portal,
  stack,
  weathered,
} from './corpusCourts'

// Wilkins's north-east corner. The A stair window rhythm is independent
// of the little square projection between it and the Old Court passage.
// In the 2011 view looking north-east it has one narrow light on each face.
const brick = 'stock:#b4aa9d'
function garden(k: Kit, w: number) {
  k.box(0, 4.218, 0.008, w, 8.581, 0.064, brick)
  battlement(k, 0, 8.5, w, brick, 13)
  k.box(0, 3.911, 0.047, w, 0.108, 0.189, weathered)
  for (const x of [-7.337, -3.689, 0.018, 3.701, 7.353]) {
    const middle = Math.abs(x) < 1
    const width = middle ? 1.853 : 1.382
    lights(k, x, 5.002, width, 1.829, middle ? 3 : 2, coping, 'glass:#4e555d')
    hood(k, x, 6.952, width)
    if (x > 7) portal(k, x, 1.317, 2.834, 'board', weathered)
    else {
      lights(k, x, 0.914, width, 2.037, middle ? 3 : 2, weathered, 'glass:#434b55', 2.106)
      hood(k, x, 3.089, width)
    }
  }
  for (const x of [-5.543, 5.49]) drain(k, x, 8.148)
  for (const s of [-1, 1]) k.box(s * (w / 2 - 0.095), 4.193, 0.065, 0.196, 8.428, 0.133, coping)
}

export default {
  id: 'w148880386',
  name: 'A staircase on New Court at Corpus Christi',
  view: [51.926, 104.501, 66.579, 102.03, 5.8],
  wall: ashlar,
  roof: 'slate:#a3a4a2',
  facade(k, { x, w }) {
    if (x > 78) garden(k, w)
    else if (x > 65 && x < 68) {
      newCourtCourses(k, w, -1.969)
      for (const u of [-5.903, -1.969, 1.975, 5.902]) newCourtBay(k, u, u === -1.969)
      for (const u of [-3.942, 0, 3.939]) pinnacle(k, u)
      for (const u of [-3.506, -0.396]) drain(k, u, 7.91)
      for (const u of [-5.872, 2.194]) stack(k, u, -2.613, 8.653, 10.272, 0.717, coping)
      stack(k, -2.38, -8.577, 8.67, 10.156, 1.097, gault)
    } else if (x < 65) {
      const end = x < 63
      newCourtCourses(k, w, end ? 0 : undefined)
      if (end) portal(k, 0, 1.511, 3.012, 'gate')
      else lancet(k, 0, 0.95, 1.204, 2.026, 2)
      lancet(k, 0, 4.225, 1.306, 2.823, 2, 'glass:#4b4e5a')
      if (end) k.box(w / 2 - 0.09, 4.287, 0.037, 0.18, 8.405, 0.162, ashlar)
    }
    return true
  },
} satisfies BuildingDetail
