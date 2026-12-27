import type { Feature } from '../../geo'
import type { Kit } from '../kit'
import { houseDoor, sheet, threshold, walls, type P3 } from '../regional/placeParts'
import { entry, opening, pipe } from './miltonRoadPairs'
import type { BuildingDetail } from './types'

const wall = 'brick:#ba7760'
const roof = 'slate:#797776'
const h = 6.3
const pale = 'portland:#e1d3b7'

// The broad hip parallel to Milton Road picks up two shallower hips
// projecting over the street wings. Use the actual corners even at the
// two small steps onto the side walls. EA 1 m surface, 2022 composite.
function hips(k: Kit, site: Feature) {
  const e = site.points.map(([x, z]): P3 => [x, h, z])
  function hip(i: number, run: number, y: number): P3 {
    const [x, z] = site.points[i]
    const [a, b] = site.points[i + 1]
    const w = Math.hypot(a - x, b - z)
    return [(a + x) / 2 + ((b - z) * run) / w, y, (b + z) / 2 - ((a - x) * run) / w]
  }
  const l = hip(6, 7.69, 8.2),
    r = hip(10, 7.81, 8.2)
  const lowL = hip(6, 2.37, 7.558),
    lowR = hip(10, 2.41, 7.523)
  sheet(k, [e[2], e[3], l, r], roof)
  sheet(k, [e[8], e[9], r, l], roof)
  for (const [i, p] of [
    [0, r],
    [1, r],
    [3, l],
    [4, l],
    [5, lowL],
    [6, lowL],
    [7, lowL],
    [9, lowR],
    [10, lowR],
    [11, lowR],
  ] as const) {
    sheet(k, [e[i], e[(i + 1) % 12], p], roof)
  }
  for (const [corner, a, b] of [
    [5, lowL, l],
    [8, l, lowL],
    [9, lowR, r],
    [0, r, lowR],
  ] as const) {
    sheet(k, [e[corner], a, b], roof)
  }
  for (const [a, b] of [
    [l, r],
    [lowL, l],
    [lowR, r],
    [e[6], lowL],
    [e[7], lowL],
    [e[10], lowR],
    [e[11], lowR],
  ]) {
    k.rod(...a, ...b, 0.079, '#7a5341', 6)
  }
}

export default {
  id: 'w166364335',
  name: 'Hipped wings at Chesterton Hall Crescent',
  partOf: 'w166364369',
  view: [787.356, -1519.661, 792.835, -1512.101, 2.835],
  eaves: h,
  roofRise: 1.9,
  roof,
  wall,
  mass(k, site) {
    hips(k, site)
    walls(k, site, h, (face, base, i) => {
      const { w } = face
      k.box(0, (h + base) / 2, -0.095, w + 0.015, h - base, 0.19, wall)
      k.box(0, (0.392 + base) / 2, 0.021, w, 0.392 - base, 0.08, 'brick:#8f5d4a')
      k.box(0, h - 0.134, 0.042, w + 0.083, 0.199, 0.235, pale)
      k.box(0, h - 0.042, 0.132, w + 0.209, 0.113, 0.123, 'metal:#454840')
      if (i === 6 || i === 10) {
        const s = i === 6 ? 1 : -1
        const x = s * 0.064
        opening(k, x, 0.872, i === 6 ? 3.115 : 3.286, 1.898, true)
        opening(k, x, 3.955, i === 6 ? 2.914 : 3.069, 1.683, true)
        for (const t of [-1, 1]) {
          k.box(x + t * 1.804, 1.849, 0.055, 0.187, 2.148, 0.129, pale)
          k.box(x + t * 1.693, 4.817, 0.057, 0.167, 1.918, 0.12, pale)
        }
        k.box(x, 2.935, 0.123, 3.898, 0.129, 0.323, pale)
        k.box(x, 3.455, 0.063, 3.666, 0.791, 0.155, 'plaster:#e3d1b0')
        for (const u of [-1, 0, 1]) k.box(x + u * 1.223, 3.442, 0.152, 0.124, 0.804, 0.095, '#725043')
        pipe(k, s * (w / 2 - 0.205), h - 0.1, base)
      } else if (i === 8) {
        for (const s of [-1, 1]) {
          const x = 1.243 * s
          entry(k, x, threshold(k, site, face, x), s < 0 ? '#454437' : '#323f52')
          opening(k, x, 4.106, 1.166, 1.493)
        }
        k.box(0, 3.063, 0.028, w, 0.144, 0.08, pale)
      } else if (i === 2) {
        for (const s of [-1, 1]) {
          const x = 3.09 * s
          houseDoor(k, x, threshold(k, site, face, x) + 0.115, s === 1 ? '#51473b' : '#e4e5e0')
          opening(k, 6.497 * s, 0.767, 2.717, 1.637, true)
          opening(k, 6.407 * s, 3.917, 2.131, 1.472, true)
          opening(k, 1.249 * s, 1.131, 1.283, 1.23)
          opening(k, 2.153 * s, 3.971, 1.359, 1.372)
          pipe(k, 4.199 * s, h - 0.109, base)
        }
      } else if (i === 1 || i === 3) {
        const s = i === 1 ? 1 : -1
        opening(k, s * 1.847, 0.931, 1.753, 1.477)
        opening(k, s * 1.857, 3.948, 1.554, 1.49)
        opening(k, -s * 1.286, 2.595, 0.923, 1.789)
        pipe(k, s * (w / 2 - 0.35), h - 0.11, base)
      } else if (i === 5 || i === 11) {
        opening(k, 0, 1.177, 1.336, 1.421)
        opening(k, 0, 4.053, 1.276, 1.414)
      }
    })
    return true
  },
} satisfies BuildingDetail
