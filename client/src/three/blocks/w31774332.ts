import type { Kit } from '../kit'
import type { BuildingDetail } from './types'
import { hip, panel } from './pembrokeCourts'
import { cap, casement, courtHalf, ledges, metal, parryStone, sand, stair } from './pembrokeParry'

// The return behind Tennis Court Road is two storeys. It pulls the
// footprint's eaves statistic below both adjoining three-storey wings.
// https://www.cambridge2000.com/cambridge2000/html/0004/P4050453.html
function lantern(k: Kit) {
  // Octagonal light just inside the south range, clear of the adjoining
  // sundial elevation on the Tennis Court Road footprint.
  k.cyl(0, 11.324, 0, 1.053, 1.053, 3.159, 'glass:#94aabb', 8, 0, Math.PI / 8)
  for (let j = 0; j < 8; j++) {
    const a = (j * Math.PI) / 4 + Math.PI / 8
    k.box(Math.sin(a) * 1.044, 11.384, Math.cos(a) * 1.044, 0.048, 3.21, 0.058, metal)
  }
  for (const y of [10.61, 11.368, 12.124, 12.908]) k.cyl(0, y, 0, 1.102, 1.102, 0.056, cap, 8, 0, Math.PI / 8)
  k.cyl(0, 13.061, 0, 0.134, 1.216, 0.291, cap, 8, 0, Math.PI / 8)
  k.cyl(0, 13.719, 0, 0.021, 0.035, 1.071, metal, 6)
}

function returnWing(k: Kit) {
  const h = 6.172
  const corners: [number, number][] = [
    [219.15, 284.63],
    [222.99, 295.16],
    [229.69, 291.98],
    [226.11, 282.14],
  ]
  for (let i = 0; i < 3; i++) {
    const [a, b] = corners[i],
      [c, d] = corners[i + 1]
    const w = Math.hypot(c - a, d - b)
    k.at((a + c) / 2, 0, (b + d) / 2, Math.atan2(b - d, c - a), () => {
      k.box(0, h / 2 - 0.146, -0.1, w + 0.03, h + 0.292, 0.2, parryStone)
      k.box(0, h - 0.043, 0.033, w + 0.093, 0.121, 0.196, cap)
      k.box(0, 0.143, 0.029, w, 0.286, 0.117, sand)
      if (i === 1) {
        for (const u of [0.378, 2.043]) casement(k, u, 5.163, 1.423, 0.398)
      } else if (i === 0) {
        for (const u of [-3.521, -1.814]) casement(k, u, 4.496, 0.943, 1.36)
      } else {
        k.box(2.981, 1.271, 0.051, 1.422, 2.533, 0.106, metal)
        panel(k, 2.981, 1.403, 0.113, 1.226, 2.064, 'glass:#535b59')
        for (const u of [-3.779, -2.044]) casement(k, u, 4.572, 1.341, 1.663)
      }
    })
  }
  const points = corners.map(([x, z]): [number, number, number] => [x, h, z])
  k.tri(points[0], points[1], points[2], cap)
  k.tri(points[0], points[2], points[3], cap)
}

export default {
  id: 'w31774332',
  name: 'Foundress Court south range, Pembroke College',
  view: [218.124, 252.928, 224.953, 269.756, 4.654],
  wall: parryStone,
  eaves: 9.653,
  roof: cap,
  roofRise: 0,
  shell(site) {
    // Draw the lower return independently at the same mapped corners.
    return { ...site, points: site.points.filter(([, z]) => z < 290) }
  },
  facade(k, { w, h, x, z }) {
    if ((x > 235 && z < 275) || (x < 214 && z > 276)) return true
    if (z < 275) {
      ledges(k, w, h)
      if (w > 20) {
        stair(k, -8.881, 2.673, h)
        for (const x of [-3.716, 3.457]) {
          for (const s of [-1, 1]) courtHalf(k, x, s, h)
          k.box(x, h / 2, 0.089, 0.312, h - 0.116, 0.217, parryStone)
        }
        // The last pair straddles the slight change of wall angle.
        courtHalf(k, w / 2, -1, h)
      } else {
        courtHalf(k, -w / 2, 1, h)
        k.box(-w / 2 + 0.04, h / 2, 0.092, 0.281, h - 0.115, 0.223, parryStone)
        stair(k, w / 2 - 0.964, 1.771, h, true)
      }
    } else {
      k.box(0, h - 0.04, 0.019, w, 0.103, 0.178, cap)
      if (x < 220) {
        for (const y of [1.849, 5.057, 8.303]) casement(k, -0.417, y, 1.278, 2.369)
      } else if (x < 226) {
        for (const a of [-1.198, 1.198]) casement(k, a, 8.452, 0.812, 0.879)
      } else if (w > 9) {
        for (const a of [-3.571, -0.996, 1.569]) {
          casement(k, a, 5.063, 1.699, 2.293, true)
          casement(k, a, 8.256, 1.71, 2.322, true)
        }
        stair(k, 3.981, 1.934, h)
      }
    }
    return true
  },
  extra(k, _, h) {
    k.at(222.54, 0, 270.535, Math.atan2(-0.367, -0.93), () => {
      k.at(0.018, 0, -5.977, 0, () => hip(k, 25.727, 11.723, h, 1.198, cap, 4.123))
      k.at(-11.435, 0, -2.251, 0, () => lantern(k))
    })
    returnWing(k)
  },
} satisfies BuildingDetail
