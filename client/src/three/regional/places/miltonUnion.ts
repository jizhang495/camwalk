import type { Kit } from '../../kit'
import { onGround } from '../brickWalls'
import { shelter } from '../coleridgeRoadParts'
import { bench, litter } from '../kiteFurniture'
import { letterBox } from '../millFixtures'
import { planter } from '../millTenisonDisplays'
import type { Place } from '../placePainters'
import { cycleStand, pave } from '../placeParts'
import { lightBicycle } from '../stEdmundsCycles'
import {
  bin,
  hoops,
  post,
  seat,
  seatYaw,
  spacing,
  stop,
  stopYaw,
  tables,
  tableYaw,
  telephone,
} from './plans/miltonUnion'

// Rebuilt frontage up to the mapped cycleway. The service road by
// the Viking remains open across the joint in the paved areas.
// https://www.greatercambridge.org.uk/news/milton-road-update-march-2024
function paving(k: Kit) {
  const slabs = 'flags:#baa998'
  pave(
    k,
    [
      [1040.94, -1749.966],
      [1050.06, -1757.572],
      [1052.825, -1761.326],
      [1064.88, -1771.66],
      [1066.6, -1773.67],
      [1078, -1773.2],
      [1073.5, -1762.5],
      [1065.2, -1755.7],
      [1049.2, -1741.95],
    ],
    -0.027,
    slabs
  )
  pave(
    k,
    [
      [1066.6, -1773.67],
      [1072.8, -1785.5],
      [1081.2, -1799.68],
      [1085.69, -1807.3],
      [1091.63, -1817.5],
      [1093.9, -1819],
      [1100.16, -1826.3],
      [1106.3, -1820.3],
      [1105.2, -1816.7],
      [1094.2, -1796.3],
      [1086.9, -1783.2],
      [1083.6, -1780.6],
      [1078, -1773.2],
    ],
    -0.027,
    slabs
  )
  pave(
    k,
    [
      [1106.22, -1845.83],
      [1116.38, -1854.02],
      [1114.17, -1856.71],
      [1118.25, -1859.61],
      [1116.75, -1862.17],
      [1126.96, -1869.63],
      [1125.65, -1871.31],
      [1130.51, -1874.71],
      [1135.5, -1873.5],
      [1116.94, -1839.68],
    ],
    -0.027,
    slabs
  )
  // Round the corner, the paving follows the recessed side doorway.
  pave(
    k,
    [
      [1130.51, -1874.71],
      [1123.22, -1884.64],
      [1120.76, -1884.85],
      [1120.44, -1885.71],
      [1121.64, -1886.92],
      [1104.43, -1910.75],
      [1109.91, -1914.67],
      [1136.6, -1878.4],
      [1135.5, -1873.5],
    ],
    -0.027,
    slabs
  )
}

// Street telephone, n310400191 checked September 2025. The side panel
// can be seen at the right in https://www.geograph.org.uk/photo/6835259
function callBox(k: Kit) {
  const metal = 'metal:#8c9091',
    grey = 'metal:#555858',
    glass = 'plateGlass:#94a8b0'
  k.box(0, 2.247, 0, 0.911, 0.158, 0.871, metal)
  k.box(0, 0.046, 0, 0.881, 0.172, 0.851, grey)
  k.box(0, 1.076, -0.391, 0.863, 2.264, 0.071, grey)
  for (const s of [-1, 1]) {
    k.box(s * 0.406, 1.136, 0, 0.035, 2.117, 0.869, glass)
    k.box(s * 0.406, 1.135, 0.413, 0.049, 2.209, 0.053, metal)
    k.box(s * 0.406, 1.021, 0, 0.049, 0.061, 0.85, metal)
  }
  k.box(0, 1.352, -0.254, 0.413, 0.876, 0.186, metal)
  k.box(0.036, 1.501, -0.143, 0.236, 0.127, 0.051, '#314043')
  k.box(-0.183, 1.403, -0.13, 0.073, 0.423, 0.084, grey)
  k.box(0, 0.914, -0.169, 0.534, 0.059, 0.386, metal)
}

// Pot stands either side of the doorway. Leave the middle clear.
// https://www.cambridgecyrenians.org.uk/articles/free-compost
function table(k: Kit, seed: number) {
  const timber = '#94704a'
  for (const x of [-1.032, 1.032])
    for (const z of [-0.246, 0.246]) k.box(x, 0.239, z, 0.079, 0.622, 0.081, timber)
  for (const y of [0.127, 0.521]) k.box(0, y, 0, 2.323, 0.078, 0.696, timber)
  for (let j = 0; j < 5; j++) {
    const x = (j - 2) * 0.448
    planter(k, x, 0.56, j % 2 ? 0.089 : -0.067, j % 3 ? 0.159 : 0.131, seed * 5 + j)
    k.box(x, 0.274, 0.113, 0.319, 0.221, 0.308, j % 2 ? '#a06344' : '#ac805a')
  }
}

export default {
  *paint(k) {
    paving(k)
    yield
    shelter(k, stop, stopYaw)
    litter(k, bin, 0.71)
    bench(k, seat, seatYaw, 1.769)
    onGround(k, telephone, seatYaw, () => callBox(k))
    onGround(k, post, Math.atan2(18.9, -13.6) + Math.PI, () => letterBox(k, false))
    for (const [i, p] of tables.entries()) onGround(k, p, tableYaw, () => table(k, i))
    yield
    for (const [i, [p, a, n, bike]] of hoops.entries())
      onGround(k, p, a, () => {
        for (let j = 0; j < n; j++) cycleStand(k, (j - (n - 1) / 2) * spacing, 0)
        if (bike) k.at((1 - (n - 1) / 2) * spacing + 0.104, 0, 0, Math.PI / 2, () => lightBicycle(k, i + 8))
      })
    yield
  },
} satisfies Place
