import { rigid, type Kit } from '../../kit'
import { foliage, leafyShrub } from '../../plants'
import { bin } from '../devonshireParts'
import { coat, panel } from '../homeFinish'
import type { Place } from '../placePainters'
import { pave } from '../placeParts'
import { at, shrubs, yaw } from './plans/colwynCourt'

// Cambridge Property Lettings, undated view of the porch at No 32.
// https://www.onthemarket.com/details/20742895/
// The glass doors and enclosed side are in the street study. The same
// eaves turn across the open side. Panel widths and paving are estimates.
const trim = '#ebece7'
const pipe = 'metal:#21252c'

function porch(k: Kit) {
  const brick = coat('gault:#d3b380:#bba886:0.26')
  k.at(-2.23, 0, 0.52, 0, () => {
    for (let i = 0; i < 4; i++)
      k.at(0, 0, 0, (i * Math.PI) / 2, () => {
        const reach = i % 2 ? 0.315 : 0.115
        panel(k, -reach, reach, -0.05, 2.33, 0.43 - reach, brick)
      })
  })
  k.box(-1.14, 2.313, 0.44, 2.42, 0.122, 0.91, trim)
  k.box(-1.14, 2.482, 0.398, 2.46, 0.075, 1.07, '#6f6356', 0.207)
  k.box(0.166, 2.298, 0.936, 5.11, 0.093, 0.11, trim)
  k.rod(-2.4, 2.369, 0.997, 2.72, 2.369, 0.997, 0.052, pipe, 7)
  k.rod(-2.323, 0, 0.89, -2.323, 2.361, 0.89, 0.047, pipe, 7)
  k.rod(-2.323, 2.361, 0.89, -2.323, 2.361, 0.997, 0.047, pipe, 7)
  bin(k, -0.34, 0.46, '#233769', 0, 0.94)
  // Two stacked pairs of cabinets beside the fixed light.
  for (const x of [0.283, 0.693]) {
    k.box(x, 0.145, 0.877, 0.028, 0.28, 0.032, '#b5b3ac')
    for (const y of [0.522, 1.151]) {
      k.box(x, y, 0.88, 0.369, 0.554, 0.102, trim)
      k.box(x, y, 0.934, 0.343, 0.524, 0.012, '#d7dcde')
      k.box(x - 0.139, y, 0.945, 0.014, 0.021, 0.014, pipe)
    }
  }
  // Opaque panels below the glass, plus the letter plate.
  for (const [x, w] of [
    [1.165, 0.41],
    [2.08, 0.834],
  ]) {
    k.box(x, 0.406, 0.823, w, 0.68, 0.043, trim)
    k.box(x, 0.376, 0.852, w - 0.082, 0.532, 0.018, '#d5dce0')
  }
  k.box(2.08, 0.696, 0.879, 0.308, 0.064, 0.043, 'metal:#939ba0')
  k.box(2.08, 0.696, 0.905, 0.286, 0.017, 0.012, pipe)
}

export default {
  *paint(k) {
    // The court touches the far side of the existing path.
    pave(k, [at(-5.85, 0), at(4, 0), at(4, 1.82), at(-5.85, 1.47)], 0.012, 'aggregate:#8d8985')
    pave(k, [at(-5.85, 2.73), at(4, 3.08), at(4, 7.63), at(-5.85, 7.63)], 0.011, 'aggregate:#c0b6a4')
    const [x, z] = at(0, 0)
    rigid(k, k.ground(x, z), () => k.at(x, 0, z, yaw, () => porch(k)))
    yield
    for (const [i, u] of shrubs.entries()) {
      const [sx, sz] = at(u, u < 0 ? 0.574 : 0.46)
      rigid(k, k.ground(sx, sz), () =>
        leafyShrub(
          k,
          [sx, 0, sz],
          0.965,
          1.64 + 0.22 * Math.sin(i * 1.74),
          foliage(i % 2 ? '#526a32' : '#486033'),
          { seed: i + 18, cards: 98, size: 0.23 }
        )
      )
      yield
    }
  },
} satisfies Place
