import { foundationLevel } from '../foundations'
import type { Kit } from '../kit'
import { pitched, stack } from '../regional/placeParts'
import { run } from './grantchesterCottages'
import { plainSash } from './sashWindow'
import type { BuildingDetail } from './types'

// The higher gabled range beside the 1876 chapel has a low three-light
// opening and a much taller upper casement. It is part of the private house.
// https://www.greatercambridgeplanning.org/media/nm3pc3wx/grantchester-conservation-area-appraisal-1999.pdf#page=11
// https://www.geograph.org.uk/photo/7270620
const wall = 'render:#e6e0d1'
const roof = 'agedClay:#725340'
const frame = '#ece7de'
const lead = '#433e38'
const eaves = 5.267
const ridge = 7.332
const depth = 15.776

function lights(k: Kit, x: number, y: number, n: number, w: number, h: number, rows: number) {
  k.box(x, y, 0.014, w + 0.073, h + 0.089, 0.043, '#444338')
  k.box(x, y, 0.042, w, h, 0.042, 'glass:#4c4d44')
  for (let i = 0; i <= n; i++) k.box(x + (i / n - 0.5) * w, y, 0.064, 0.069, h, 0.041, frame)
  for (let i = 0; i <= rows; i++)
    k.box(x, y + (i / rows - 0.5) * h, 0.079, w + 0.061, i === 0 || i === rows ? 0.063 : 0.027, 0.046, frame)
  k.box(x, y + h / 2 + 0.053, 0.086, w + 0.148, 0.069, 0.164, frame)
  k.box(x, y - h / 2 - 0.061, 0.087, w + 0.186, 0.077, 0.168, 'stone:#c8b99d')
}

function side(k: Kit) {
  // The southern return is partly hidden in the appraisal photograph.
  // Keep the stack within the surveyed roof and the first opening in
  // the lower half of the white return.
  stack(k, 0.977, -3.784, 5.689, 7.549, 'gault:#9f8c72', 1)
  k.at(0, 0, -depth, -Math.PI / 2, () => {
    for (const x of [3.631, 7.345, 12.71]) {
      lights(k, x, 4.054, 2, 1.032, 1.306, 3)
      lights(k, x, 1.593, 2, 1.036, 1.292, 3)
    }
  })
}

export default {
  id: 'w179316400',
  name: 'Chapel House, Broadway',
  view: [-1594.814, 2337.727, -1602.5, 2338.15, 3.332],
  wall,
  roof,
  eaves,
  roofRise: ridge - eaves,
  mass(k, site) {
    const p = site.points
    const base = k.scope === 'district' ? k.ground(-1603.866, 2338.143) - foundationLevel(site) : 0
    k.at(0, base, 0, 0, () =>
      run(k, p[0], p[1], (w) => {
        k.box(w / 2, (eaves - 0.573) / 2, -depth / 2, w, eaves + 0.573, depth, wall)
        k.at(w / 2, 0, -depth / 2, Math.PI / 2, () =>
          pitched(k, {
            w: depth / 2,
            d: w / 2,
            eaves,
            ridge,
            over: 0.174,
            verge: 0.2,
            trim: lead,
            wall,
            finish: roof,
          })
        )
        lights(k, 2.612, 4.674, 2, 1.102, 1.683, 3)
        lights(k, 2.633, 1.716, 3, 1.652, 1.033, 2)
        for (const x of [2.082, 2.633, 3.187]) k.box(x, 1.716, 0.081, 0.033, 1.011, 0.044, frame)
        k.cyl(0.836, 1.528, 0.063, 0.197, 0.197, 0.093, '#63574a', 12, Math.PI / 2)
        k.cyl(0.11, 2.503, 0.039, 0.045, 0.045, 5.347, lead, 8)
        k.at(w, 0, 0, Math.PI / 2, () => {
          for (const x of [3.42, 5.936]) lights(k, x, 4.014, 2, 1.024, 1.346, 3)
        })
        k.at(w, 0, -depth, Math.PI, () => {
          for (const x of [1.356, 3.946]) for (const y of [1.646, 4.026]) plainSash(k, x, y, 0.01, 0.918, 1.237)
        })
        side(k)
      })
    )
    return true
  },
} satisfies BuildingDetail
