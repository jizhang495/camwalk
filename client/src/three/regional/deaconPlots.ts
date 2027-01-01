import type { Quad } from './yardPlan'
import type { Link } from './ploughmanGardens'
import { frameAt } from './solidSpans'

// The internal front width at 48 is 3.91 m, already wider than the
// 3.79 m mapped outline. Centre the exterior on each existing front
// edge, allow 29 cm for the two wall leaves and cavity on either side,
// and retain the few longer mapped returns. The paired houses keep
// their actual party lines. Positive depth faces out onto the road.
function house(id: string, n: number, x: number, z: number, yaw: number) {
  const at = frameAt([x, z], yaw)
  const pair = [17, 19, 21, 23, 27, 29, 31, 33].includes(n)
  const w = n === 35 ? 4.652 : 4.491
  const d = [40, 44, 50].includes(n) ? 10.208 : 9.569
  const right = pair ? [19, 23, 29, 33].includes(n) : n % 2 === 1
  const ring: Quad = [at(-w / 2, 0), at(w / 2, 0), at(w / 2, -d), at(-w / 2, -d)]
  return { id, n, pair, w, d, yaw, right, ring, at }
}
export type House = ReturnType<typeof house>
export const west = [
  house('w1165311979', 1, -790.6, 4278.3, 1.35213),
  house('w1165311978', 3, -788.2, 4267.4, 1.35213),
  house('w1165311977', 5, -786.2, 4259.55, 1.35786),
  house('w1165311976', 7, -784.65, 4252.1, 1.32582),
  house('w1165311975', 9, -782.65, 4244.35, 1.33219),
  house('w1165311974', 11, -781, 4236.8, 1.35213),
  house('w1165311973', 13, -779.3, 4229, 1.35213),
]

export const east = [
  house('w1165312197', 12, -771.3, 4257.85, -1.78373),
  house('w1165312198', 10, -772.75, 4265.3, -1.81577),
  house('w1165312199', 8, -774.2, 4273.1, -1.78947),
  house('w1165312203', 6, -776.2, 4284.3, -1.78947),
  house('w1165312202', 4, -778, 4291.65, -1.78373),
  house('w1165312201', 2, -779.8, 4299.15, -1.78373),
]

export const park = [
  house('w1165312073', 24, -757.15, 4203.5, -1.81577),
  house('w1165312074', 22, -759.4, 4214.3, -1.78947),
  house('w1165312075', 20, -761.5, 4222.1, -1.78947),
  house('w1165312076', 18, -763.3, 4229.4, -1.78947),
  house('w1165312077', 16, -765.25, 4237, -1.81577),
  house('w1165312078', 14, -767.25, 4244.45, -1.80941),
]

export const north = [
  house('w995663216', 52, -881.1, 4190.7, -0.21867),
  house('w995663215', 50, -872.7, 4192.4, -0.21867),
  house('w995663214', 48, -865.55, 4193.6, -0.21294),
  house('w995663213', 46, -857.55, 4195.1, -0.21294),
  house('w995663204', 44, -849.3, 4197.1, -0.21867),
  house('w995663212', 42, -841.85, 4198.5, -0.21294),
  house('w995663203', 40, -834.65, 4200.2, -0.21294),
  house('w995663211', 38, -827.15, 4201.9, -0.21294),
  house('w995663210', 36, -816.7, 4204.1, -0.21867),
  house('w995663209', 34, -807.8, 4205.9, -0.21867),
  house('w995663208', 32, -800, 4207.7, -0.21867),
  house('w995663207', 30, -792.9, 4209.2, -0.21867),
  house('w995663206', 28, -784.9, 4211.1, -0.21867),
  house('w995663205', 26, -777.35, 4212.8, -0.21294),
]

export const south = [
  house('w995663217', 15, -799.6, 4220.1, 2.92292),
  house('w995663218', 17, -808.65, 4220.85, 2.93527),
  house('w995663219', 19, -812.95, 4219.9, 2.9131),
  house('w995663220', 21, -818.85, 4219.2, 2.9131),
  house('w995663221', 23, -823.1, 4218.25, 2.9305),
  house('w995663222', 25, -829, 4213.55, 2.9305),
  house('w995663223', 27, -838.1, 4214.35, 2.9305),
  house('w995663224', 29, -842.35, 4213.45, 2.93527),
  house('w995663225', 31, -848.4, 4212.15, 2.9305),
  house('w995663226', 33, -852.65, 4211.2, 2.9131),
  house('w995663227', 35, -861.05, 4206.4, 2.92292),
]
export const plots = [...west, ...east, ...park, ...north, ...south]

// A lower storey of two windows spans each garage door. The wider
// intervals between 1 and 3, and 8 and 6, fit the photographed pairs.
export const links: Link[] = []
for (const row of [west, east]) {
  for (let i = 1; i < row.length; i++) {
    const a = row[i - 1],
      b = row[i]
    const l = a.w / 2,
      r = -b.w / 2
    const ring: Quad = [a.at(l, -2.612), b.at(r, -2.612), b.at(r, -8.871), a.at(l, -8.871)]
    links.push({ n: a.n, ring })
  }
}
