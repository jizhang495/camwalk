import type { Kit } from '../../kit'
import type { Place } from '../placePainters'
import { walls, glazed, houseDoor, threshold, stack, type P3 } from '../placeParts'

// Mill Road Cemetery, the former custodian's lodge. Historic England
// records knapped flint, stone and the Gothic style at the west entrance.
// The December 2022 photograph shows the pointed opening and slate gables.
// https://historicengland.org.uk/listing/the-list/list-entry/1001561
// https://britishlistedbuildings.co.uk/101083564-custodians-house-mill-road-cemetery-cambridge-petersfield-ward/photos/314908
// EA heights and the mapped facets of the east end. The junction of the
// two roofs, exact mullions, glazing, door position and stack are estimates.
// Treat as a home, with no search result.
const flint = 'flint:#aba8a1',
  stone = 'stone:#d8cfb8',
  slate = 'slate:#62616a'
const eaves = 4.8
function light(k: Kit, x: number, y: number, w: number, h: number, lights: number) {
  glazed(k, x, y, w, h, { frame: '#c1b7a3', lights, transom: 0.69, sill: stone })
  for (const s of [-1, 1]) {
    k.box(x + s * (w / 2 + 0.06), y + h / 2, 0.043, 0.135, h + 0.08, 0.136, stone)
    k.box(x + s * (w / 2 + 0.17), y + h - 0.018, 0.083, 0.086, 0.25, 0.161, stone)
  }
  k.box(x, y + h + 0.09, 0.052, w + 0.29, 0.19, 0.133, stone)
  k.box(x, y + h + 0.19, 0.079, w + 0.46, 0.078, 0.165, stone)
}
export default {
  homes: {
    w963276457(k, site) {
      walls(k, site, eaves, (face, base, i) => {
        const { w } = face
        k.box(0, (eaves + base) / 2, -0.102, w + 0.032, eaves - base, 0.204, flint)
        k.box(0, 0.37, 0.02, w + 0.025, 0.151, 0.128, stone)
        k.box(0, eaves - 0.103, 0.013, w + 0.036, 0.205, 0.106, stone)
        if (i !== 0) {
          for (const side of [-1, 1]) k.box(side * (w / 2 - 0.106), 2.46, 0.015, 0.221, 4.33, 0.098, stone)
        }
        if (i === 9) {
          const y = threshold(k, site, face, 0)
          houseDoor(k, 0, y, '#3d433e', '#b9af94', false)
          for (const side of [-1, 1]) {
            k.box(side * 0.613, 1.04 + y, 0.066, 0.178, 2.155, 0.171, stone)
            k.rod(side * 0.614, 2.07 + y, 0.113, side * 0.46, 2.37 + y, 0.113, 0.095, stone, 6)
            k.rod(side * 0.46, 2.37 + y, 0.113, 0, 2.71 + y, 0.113, 0.095, stone, 6)
            k.tri(
              [Math.min(0, side * 0.53), 2.09 + y, 0.054],
              [Math.max(0, side * 0.53), 2.09 + y, 0.054],
              [side * 0.39, 2.33 + y, 0.054],
              'glass:#414947'
            )
            light(k, side * 2.22, 0.9, 1.28, 1.6, 2)
          }
          k.tri([-0.39, 2.33 + y, 0.054], [0, 2.09 + y, 0.054], [0.39, 2.33 + y, 0.054], 'glass:#414947')
          k.tri([-0.39, 2.33 + y, 0.054], [0.39, 2.33 + y, 0.054], [0, 2.64 + y, 0.054], 'glass:#414947')
          light(k, 0, 3.28, 1.24, 1.62, 2)
        } else if (i === 7 || i === 8 || i === 5) {
          const span = w * 0.249
          for (const s of [-1, 1]) {
            light(k, s * span, 0.91, 1.21, 1.45, 2)
            light(k, s * span, 3.01, 0.82, 1.13, 1)
          }
        } else if (i === 1) {
          light(k, 0, 0.9, 1.95, 2.12, 3)
        } else if (i === 6) {
          light(k, 0, 1.14, 1.19, 1.36, 2)
        } else if (i >= 2 && i <= 4) {
          light(k, 0, 1, 0.85, 2.01, 1)
        }
      })
      // Follow every surveyed turn of the splayed end. The long gable
      // and the shorter transverse ridge have different apex heights.
      const e = site.points.map(([x, z]): P3 => [x, eaves, z])
      const between = (i: number, j: number, y: number): P3 => [
        (e[i][0] + e[j][0]) / 2,
        y,
        (e[i][2] + e[j][2]) / 2,
      ]
      const front = between(9, 0, 6.9),
        back = between(7, 8, 6.9)
      const inner = between(1, 6, 6.14),
        outer = between(2, 5, 6.14)
      for (const [i, j, apex] of [
        [9, 0, front],
        [7, 8, back],
        [6, 1, inner],
      ] as const) {
        k.tri(e[i], e[j], apex, flint)
        for (const corner of [i, j]) k.rod(...e[corner], ...apex, 0.13, stone, 6)
      }
      k.tri(e[9], front, back, slate)
      k.tri(e[9], back, e[8], slate)
      for (const i of [0, 1, 6]) k.tri(front, e[i], e[i === 1 ? 6 : i + 1], slate)
      k.tri(front, e[7], back, slate)
      k.tri(inner, e[1], e[2], slate)
      k.tri(inner, e[2], outer, slate)
      for (const i of [2, 3, 4]) k.tri(outer, e[i], e[i + 1], slate)
      k.tri(outer, e[5], e[6], slate)
      k.tri(outer, e[6], inner, slate)
      k.rod(...front, ...back, 0.082, stone, 6)
      k.rod(...inner, ...outer, 0.072, stone, 6)
      const chimney = between(1, 8, 0)
      stack(k, chimney[0], chimney[2], 5.26, 7.64, 'brick:#815846', 3)
    },
  },
} satisfies Place
