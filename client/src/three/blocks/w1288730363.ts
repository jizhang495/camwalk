import type { Kit } from '../kit'
import { sheet, type P3 } from '../regional/placeParts'
import { yawOf } from '../streetPlan'
import { panel } from './botolphMasonry'
import type { BuildingDetail } from './types'

// 2 Market Street. The two lights just clear the parapet in both views.
// https://www.geograph.org.uk/photo/703658 (2008, from the east)
// https://commons.wikimedia.org/wiki/File:2,_Market_Street.jpg (2016)
// The street face including the coping is in ../market2.ts.
const lead = 'metal:#5b5a58',
  tile = 'slate:#88827c',
  brick = 'stock:#90826c'

function roof(k: Kit, h: number) {
  // Local x runs east, depth runs north. The EA 1 m last returns on
  // 11 Dec 2019 put the high strip on the west, falling to a lower
  // roof behind the stack. The west party line is uncertain. Keep the
  // 14.2 m maximum back at the high returns 5 m behind the frontage.
  const band = (depth: number, west: number, middle: number, east: number): P3[] => [
    [0.021 - 0.029 * depth, west, -depth],
    [1.15, west, -depth],
    [2.22, west, -depth],
    [3.76, middle, -depth],
    [5.49, east, -depth],
  ]
  const foot = ([x, , z]: P3): P3 => [x, h - 0.006, z]
  const rows = [
    band(0.2, h, h, h),
    band(1.13, 10.96, 10.96, 11.23),
    band(2.16, 11.71, 11.71, 10.78),
    band(5.16, 14.2, 10.77, 10.38),
    band(6.25, 13.92, 10.66, 10.43),
    band(7.79, 12.72, 11.4, 11.4),
  ]
  for (let i = 1; i < rows.length; i++) {
    const a = rows[i - 1],
      b = rows[i]
    for (let j = 0; j < 4; j++) {
      // Leave the front pitch open for the flat-topped dormer.
      if (i === 2 && (j === 1 || j === 2)) continue
      sheet(k, [a[j], a[j + 1], b[j + 1], b[j]], tile)
    }
    sheet(k, [foot(b[0]), foot(a[0]), a[0], b[0]], brick)
    sheet(k, [foot(a[4]), foot(b[4]), b[4], a[4]], brick)
  }
  const back = rows[rows.length - 1]
  for (let j = 0; j < 4; j++) sheet(k, [foot(back[j + 1]), foot(back[j]), back[j], back[j + 1]], brick)

  // Two slightly unequal lights set under a thin dark lip. The short
  // brick upstand at the east is distinct from Unit A's black dormers.
  const front = rows[1],
    top = rows[2],
    frame = '#ccc6b6'
  sheet(k, [front[1], [1.15, 11.71, -1.13], top[1]], lead)
  sheet(k, [front[3], top[3], [3.76, 11.71, -1.13]], lead)
  panel(k, 2.455, 11.335, -1.13, 2.61, 0.75, 'glass:#4d545a')
  for (const x of [1.203, 2.245, 3.707]) k.box(x, 11.335, -1.098, 0.106, 0.75, 0.086, frame)
  for (const y of [11.006, 11.664]) k.box(2.455, y, -1.085, 2.61, 0.092, 0.091, frame)
  k.box(2.455, 11.749, -1.59, 2.708, 0.078, 1.14, lead)
  k.box(4.85, 11.36, -1.62, 0.66, 1.08, 0.74, 'stock:#776850')
  k.box(4.85, 11.922, -1.62, 0.716, 0.058, 0.776, 'stone:#6c6256')
}

export default {
  id: 'w1288730363',
  name: 'Scribbler, 2 Market Street',
  // The shopfront and its complete room are supplied by SouthernSidney.
  shopOpenings: [
    { from: [194.73, -241.39], to: [199.85, -243.49], span: [0.08, 0.92], head: 3.486, districtOnly: true },
  ],
  // Aim at the first-floor sash. The entrance below has its own shop pin.
  view: [201.47, -231.94, 196.99, -242.32, 5.4],
  // Retain the surveyed 10.3 m deck under the pitches and at the gutters.
  roofRise: 0,
  roof: lead,
  extra(k, site, h) {
    const [a, b] = site.points
    k.at(a[0], 0, a[1], yawOf(a, b), () => roof(k, h))
  },
} satisfies BuildingDetail
