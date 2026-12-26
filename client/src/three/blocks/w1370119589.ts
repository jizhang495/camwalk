import type { BuildingDetail } from './types'
import { between, top } from './girtonRoofs'
import { eave, houseWall, red } from './girtonHouses'
import { sheet, threshold, walls } from '../regional/placeParts'

// The 2024 parish plan locates the separate outbuilding on the western
// plot. Survey P_10771 has two raised strips separated by a lower link.
// https://www.girton-cambs.org.uk/wp-content/uploads/2024/11/Girton-Village-site-analysis-5-12.11.2024.pdf#page=12
const wall = 'stock:#e1c7a2'
const paint = 'matte:#475549'
const eaves = 2.45
export default {
  id: 'w1370119589',
  name: 'Girton Road, western outbuilding',
  partOf: 'w486142393',
  view: [-2156.3, -3115.5, -2189.905, -3116.377, 2.05],
  eaves,
  roofRise: 1.35,
  wall,
  roof: red,
  mass(k, site) {
    const p = site.points
    const roof = (left: number[], right: number[], inner: number[], rise: number) => {
      const apex = (side: number[]) => top(between(p[side[0]], p[side[1]], 0.5), eaves + rise)
      const l = apex(left),
        r = apex(right)
      for (const [pair, point] of [
        [left, l],
        [right, r],
      ] as const) {
        const [a, b] = pair.map((i) => top(p[i], eaves))
        sheet(k, [a, b, point], wall)
        for (const v of [a, b]) k.rod(...v, ...point, 0.071, '#695344', 6)
      }
      k.rod(...l, ...r, 0.091, '#895747', 6)
      const run = (indices: number[]) => indices.map((i) => top(p[i], eaves))
      sheet(k, [...run([left[1], right[0]]), r, l], red)
      // The inner eave jogs slightly where the low roof joins it.
      const [a, b, c, d] = run(inner)
      sheet(k, [a, b, r], red)
      sheet(k, [b, c, l, r], red)
      sheet(k, [c, d, l], red)
    }
    roof([9, 10], [11, 0], [0, 1, 8, 9], 1.23)
    roof([3, 4], [5, 6], [6, 7, 2, 3], 1.35)
    sheet(
      k,
      [1, 2, 7, 8].map((i) => top(p[i], eaves)),
      '#605e59'
    )
    walls(k, site, eaves, (face, base, i) => {
      if (i === 9 || i === 5) {
        const w = i === 9 ? 2.78 : 2.41
        const y = threshold(k, site, face, 0) + 0.048
        const height = 2.11
        const side = (face.w - w) / 2
        for (const s of [-1, 1])
          k.box((s * (side + w)) / 2, (base + eaves) / 2, -0.113, side, eaves - base, 0.226, wall)
        k.box(0, (height + y + eaves) / 2, -0.111, w, eaves - height - y, 0.222, wall)
        k.box(0, (base + y) / 2, -0.032, w, y - base, 0.25, 'stone:#afaa9a')
        k.box(0, y + height / 2, -0.134, w, height, 0.105, paint)
        for (let j = 1; j < 14; j++)
          k.box(w * (j / 14 - 0.5), y + height / 2, -0.077, 0.021, height, 0.02, '#38423b')
        for (const s of [-1, 1]) {
          k.box(s * (w / 2 - 0.046), y + height / 2, -0.033, 0.092, height, 0.128, '#d3cebe')
          k.box(s * 0.081, y + 1.02, -0.013, 0.03, 0.201, 0.156, 'metal:#4d4946')
        }
        k.box(0, y + height - 0.046, -0.024, w, 0.092, 0.136, '#d3cebe')
      } else {
        houseWall(k, site, face, base, wall, paint, [
          i === 7
            ? [[0.48, 1.02, 0]]
            : i === 4
              ? [[0.37, 1.52, 2, 1.27, 0.8]]
              : i === 11
                ? [[0.5, 1.12, 2, 1.28, 0.73]]
                : [],
        ])
      }
      if (![3, 5, 9, 11].includes(i)) eave(k, face.w, eaves, i === 10 || i === 4 ? base : undefined)
    })
    return true
  },
} satisfies BuildingDetail
