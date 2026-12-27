import { hallHalf, hallStart, hallStop } from '../arcadePlan'
import type { Kit } from '../kit'
import { uniqloBadge } from './uniqlo'

// Six recessed lights above the St Andrew's Street exit, as seen from
// the bridge. A reflection of the vault breaks across the upper glazing.
// https://www.chapmantaylor.com/news/uniqlo-opens-first-cambridge-store-at-grand-arcade
const frame = 'metal:#3e3931'
const sandstone = 'portland:#f6d8ac'
function windowBay(k: Kit, upper: boolean) {
  const width = 1.77
  k.box(0, 0, 0.033, width + 0.14, 2.39, 0.067, frame)
  k.box(0, 0, 0.071, width, 2.25, 0.018, upper ? '!#7096ac' : '!#bbd0d4')
  for (const side of [-1, 1]) {
    k.box(side * (width / 2 + 0.087), 0, 0.08, 0.087, 2.57, 0.16, sandstone)
    k.box(0, side * 1.232, 0.08, width + 0.14, 0.113, 0.16, sandstone)
  }
  if (upper) {
    for (const side of [-1, 1]) {
      k.rod(-0.88, -0.84 * side, 0.086, 0.88, 0.84 * side, 0.086, 0.031, '#526572', 5)
      for (const edge of [-1, 1])
        k.rod(0, edge * 1.05, 0.086, side * 0.88, edge * 0.21, 0.086, 0.024, '#687579', 5)
    }
  } else {
    for (let i = -7; i <= 7; i++) k.box(i * 0.114, -0.097, 0.085, 0.027, 2.042, 0.01, '!#acbfc6')
    k.box(0, 1.009, 0.088, width, 0.22, 0.01, '!#d2e3e6')
  }
}

export function elevation(k: Kit) {
  k.at(0, 0, -hallStart, Math.PI, () => {
    for (const x of [-2.51, 0, 2.51]) {
      k.at(x, 6.08, 0, 0, () => windowBay(k, false))
      k.at(x, 9.88, 0, 0, () => windowBay(k, true))
      k.box(x, 12.95, 0.019, 1.94, 1.82, 0.041, 'portland:#dfc39f')
      k.box(x, 12.93, 0.048, 1.81, 1.68, 0.033, sandstone)
    }
    uniqloBadge(k, 0, 6.08, 0.108, 1.23)
    k.box(0, 14.22, 0.087, hallHalf * 2, 0.21, 0.177, sandstone)
    k.box(0.75, 3.918, 0.035, 6.56, 0.166, 0.089, 'portland:#d8b590')
  })
  // Two bands of manifestations make the closed screen at the limit of
  // the walk legible without losing the views under the bridges.
  for (let j = -27; j <= 27; j++)
    for (const y of [0.89, 1.47])
      k.box(j * 0.147, y, -hallStop - 0.009, 0.044, 0.044, 0.008, '#fffaed', 0, 0, Math.PI / 4)
}
