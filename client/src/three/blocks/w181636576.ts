import type { Kit } from '../kit'
import { gables, hawthornWall } from './hawthornCourt'
import { sashWindow } from './sashWindow'
import type { BuildingDetail } from './types'

// The gable faces Chesterton Road. Access from Hawthorn Way runs
// beside the long southwest wall. No proposed advertising is shown.
// https://planindex.co.uk/planning-applications/cambridge/26-04522-adv
const brick = 'stock:#f5e8d2',
  slate = 'slate:#d4d6e0',
  head = 'stone:#e8dec7',
  h = 5.58
function lights(k: Kit, x: number, level: number, double = false) {
  const y = level ? 4.09 : 1.61,
    height = level ? 1.37 : 1.54,
    width = double ? 2.19 : 1.06
  k.box(x, y, 0.024, width + 0.15, height + 0.11, 0.083, '#554841')
  if (double) {
    for (const side of [-1, 1]) sashWindow(k, x + side * 0.577, y, 0.067, 1.028, height, 1)
    k.box(x, y, 0.102, 0.138, height + 0.084, 0.143, head)
  } else sashWindow(k, x, y, 0.067, width, height, 2)
  k.box(x, y + height / 2 + 0.107, 0.055, width + 0.39, 0.186, 0.184, head)
  k.box(x, y - height / 2 - 0.063, 0.092, width + 0.29, 0.132, 0.247, head)
}
function entry(k: Kit, grade: number) {
  const blue = 'enamel:#2b5171'
  k.at(1.85, grade, 0, 0, () => {
    k.box(0, 1.265, 0.028, 1.36, 2.53, 0.096, '#433930')
    k.box(0, 1.108, 0.093, 1.022, 2.06, 0.076, blue)
    k.box(0, 2.316, 0.102, 0.991, 0.323, 0.059, 'glass:#394459')
    for (const s of [-1, 1]) {
      k.box(s * 0.587, 1.29, 0.095, 0.137, 2.504, 0.173, head)
      k.box(s * 0.226, 1.48, 0.149, 0.346, 0.939, 0.049, 'glass:#475668')
      k.box(s * 0.226, 0.558, 0.147, 0.34, 0.615, 0.062, 'enamel:#386287')
    }
    k.box(-0.415, 0.958, 0.192, 0.123, 0.046, 0.071, 'metal:#bf9b62')
    k.box(0, 2.629, 0.116, 1.712, 0.221, 0.256, head)
    k.box(0, 2.79, 0.327, 1.946, 0.128, 0.941, slate)
    k.box(0, 0.026, 0.069, 1.62, 0.177, 0.325, 'stone:#b0a694')
  })
}

export default {
  id: 'w181636576',
  name: 'The Lodge at Coach House Court',
  partOf: 'w26986881',
  view: [1106.52, -1346.09, 1109.48, -1360.036, 3.08],
  wall: brick,
  roof: slate,
  eaves: h,
  roofRise: 1.57,
  mass(k, site) {
    const p = site.points
    gables(k, p[1], p[2], p[3], p[0], h, 7.15, brick, slate)
    p.forEach((a, i) =>
      hawthornWall(k, site, a, p[(i + 1) % 4], h, brick, (w, grade) => {
        k.box(0, 0.093, 0.017, w - 0.022, 0.416, 0.079, 'stock:#97866c')
        k.box(0, 3.012, 0.026, w, 0.105, 0.105, 'brick:#ba7855')
        if (i === 0 || i === 2) {
          lights(k, 0, 1, i === 0)
          lights(k, i === 0 ? 0 : 0.66, 0, i === 0)
          if (i === 2) {
            k.box(0, 6.56, -0.494, 0.931, 2.41, 0.667, brick)
            k.box(0, 7.738, -0.494, 1.075, 0.146, 0.797, head)
            for (const x of [-0.212, 0.212]) k.cyl(x, 8.029, -0.494, 0.118, 0.146, 0.52, '#96614b', 7)
          }
        } else {
          k.box(0, h - 0.132, 0.067, w + 0.14, 0.203, 0.292, head)
          k.box(0, h - 0.037, 0.194, w + 0.18, 0.124, 0.139, 'metal:#464246')
          k.box(0.279 - w / 2, 2.606, 0.123, 0.123, 5.529, 0.136, 'metal:#474344')
          if (i === 3) {
            entry(k, grade(1.85))
            lights(k, -1.71, 0, true)
            lights(k, -1.71, 1)
            lights(k, 1.85, 1)
          } else {
            lights(k, 2.24, 0)
            lights(k, 2.24, 1)
            lights(k, -1.59, 1)
          }
        }
      })
    )
    return true
  },
} satisfies BuildingDetail
