import type { Kit } from '../kit'
import { alongRun, wallRun } from '../regional/bandedWall'
import { sheet, threshold, walls, type P3 } from '../regional/placeParts'
import { panel } from '../wallPanel'
import type { BuildingDetail } from './types'

// The four almost square openings look across the junction of Madingley
// Rise and the car park access. Geograph 372578, 21 March 2007.
// https://commons.wikimedia.org/wiki/File:Institute_of_Astronomy,_APM_Building_-_geograph.org.uk_-_372578.jpg
const brick = 'stock:#bb9b81'
const mullion = 'enamel:#753c2c'
const sill = 'metal:#4e4238'
const coping = 'metal:#e0dfd8'
const glass = ['glass:#57686b', 'glass:#455359', 'glass:#596364', 'glass:#4e5a5d']
const head = 3.14,
  eaves = 4.9

// Centres, widths and sill levels. The site rises about a metre from the
// car park end to the Hoyle lecture theatre. Rear windows are estimates.
const openings: [number, number, number][][] = [
  [
    [-7.29, 3.14, 0.11],
    [-3.65, 3.01, 0.11],
    [0, 2.95, 0.41],
    [3.68, 2.8, 0.77],
    [7.28, 3.06, 0.77],
  ],
  [
    [-6.23, 3.32, 0.98],
    [-2.14, 3.21, 0.98],
    [1.94, 3.18, 1.48],
    [6.12, 3.25, 1.48],
  ],
  [
    [-7.08, 3.21, 0.84],
    [-2.72, 3.44, 0],
    [1.21, 3.04, 0.32],
    [4.61, 2.56, 0.32],
    [7.72, 2.15, 0.32],
  ],
  [
    [-6.13, 3.28, -0.19],
    [-2.06, 3.37, -0.19],
    [2.08, 3.33, -0.19],
    [6.17, 3.25, -0.19],
  ],
]

function screen(k: Kit, x: number, w: number, bottom: number, tint: string, entry: boolean) {
  const y = (bottom + head) / 2,
    height = head - bottom
  panel(k, x, y, -0.159, w, height, tint)
  for (const side of [-1, 1]) k.box(x + side * (w / 2 - 0.049), y, -0.077, 0.105, height, 0.19, mullion)
  const rail = entry ? bottom + 2.32 : 2.28
  for (const h of [head - 0.041, rail, bottom + 0.045]) k.box(x, h, -0.084, w, 0.094, 0.157, mullion)
  if (!entry) {
    k.box(x, y, -0.064, 0.09, height, 0.198, mullion)
    k.box(x, bottom - 0.041, -0.029, w + 0.1, 0.084, 0.296, sill)
    return
  }
  // Glazed doors with narrow side lights facing the paving of w137226486.
  for (const u of [-1.01, 0, 1.01]) k.box(x + u, y, -0.065, 0.11, height, 0.21, mullion)
  for (const side of [-1, 1]) {
    const u = x + side * 0.504
    k.box(u, bottom + 0.155, -0.039, 0.925, 0.239, 0.136, mullion)
    k.box(u, bottom + 0.936, -0.069, 0.928, 0.083, 0.188, mullion)
    k.box(x + side * 0.115, bottom + 1.09, -0.064, 0.123, 0.585, 0.205, 'metal:#493731')
    k.box(x + side * 0.115, bottom + 1.09, 0.07, 0.037, 0.47, 0.12, coping)
  }
  k.box(x, bottom - 0.073, 0.023, w, 0.169, 0.417, 'stone:#b1b0a2')
  k.box(x, head + 0.12, 0.675, w + 0.47, 0.16, 1.64, 'metal:#606260')
  k.box(x, head + 0.136, 1.51, w + 0.54, 0.23, 0.065, coping)
}

export default {
  id: 'w23439218',
  name: 'APM Building',
  partOf: 'w23439161',
  view: [-1691.515, -1076.892, -1680.256, -1066.209, 2.205],
  wall: brick,
  roof: 'metal:#838581',
  eaves,
  roofRise: 1,
  mass(k, site) {
    walls(k, site, eaves, (f, base, i) => {
      const half = f.w / 2
      let start = -half
      for (const [j, [x, w, level]] of openings[i].entries()) {
        const left = x - w / 2,
          right = x + w / 2
        const entry = i === 2 && j === 1
        const bottom = entry ? threshold(k, site, f, x) + 0.041 : level
        const foot = Math.min(base, bottom - 0.1)
        k.box((start + left) / 2, (4.26 + base) / 2, -0.084, left - start, 4.26 - base, 0.368, brick)
        k.box(x, (bottom + foot) / 2, -0.12, w, bottom - foot, 0.24, 'stock:#93765f')
        k.box(x, 3.7, -0.149, w, 1.12, 0.242, 'metal:#58594c')
        screen(k, x, w, bottom, glass[(j + i) % 4], entry)
        start = right
      }
      k.box((start + half) / 2, (4.26 + base) / 2, -0.084, half - start, 4.26 - base, 0.368, brick)
      if (i === 3 || i === 1)
        for (const side of [-1, 1]) {
          const x = side * (half - 0.23)
          k.cyl(x, (4.31 + base) / 2, 0.161, 0.058, 0.058, 4.31 - base, coping, 8)
          for (const y of [0.89, 3.65]) k.box(x, y, 0.159, 0.145, 0.061, 0.146, 'metal:#716f69')
        }
    })
    // A narrow pale outer lip and dark recessed band continue unbroken
    // around the corners. Keep the low roof pitch behind the fascia.
    const p = site.points
    const run = wallRun([p[3], ...p, p[0], p[1]])
    const rim = (i: number, height: number, offset: number): P3 => {
      const [x, z] = alongRun(run, run.starts[1 + (i % 4)], offset)
      return [x, height, z]
    }
    const ridge = (i: number): P3 => {
      const [x, z] = alongRun(run, (run.starts[i + 1] + run.starts[i + 2]) / 2, -4.5)
      return [x, 5.9, z]
    }
    const a = ridge(1),
      b = ridge(3)
    for (let i = 0; i < 4; i++) {
      const course = (low: number, high: number, offset: number, finish: string) =>
        sheet(
          k,
          [rim(i, low, offset), rim(i + 1, low, offset), rim(i + 1, high, offset), rim(i, high, offset)],
          finish
        )
      sheet(
        k,
        [rim(i, 4.25, -0.14), rim(i + 1, 4.25, -0.14), rim(i + 1, 4.25, 0.43), rim(i, 4.25, 0.43)],
        'metal:#68675f'
      )
      course(4.25, 4.39, 0.43, 'metal:#52534e')
      course(4.39, 4.66, 0.43, coping)
      course(4.66, eaves, 0.43, 'metal:#aaaba5')
      const ends = [rim(i, eaves, 0.43), rim(i + 1, eaves, 0.43)]
      if (i === 1 || i === 3) sheet(k, [...ends, i === 1 ? a : b], 'metal:#9c9d98')
      else sheet(k, [...ends, ...(i === 0 ? [a, b] : [b, a])], 'metal:#838581')
    }
    return true
  },
} satisfies BuildingDetail
