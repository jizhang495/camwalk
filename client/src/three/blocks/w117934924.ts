import type { BuildingDetail } from './types'
import type { Kit } from '../kit'
import { foundationLevel, wallFooting } from '../foundations'
import { coat, panel } from '../regional/homeFinish'
import { along } from '../regional/wallFrame'
import { glazed } from '../regional/placeParts'

// Historic England 1422000, 2015. The 1890 court is the long west side,
// the earlier court behind it runs at right angles. All windows below
// are on faces left blind in the study of Burrell's Walk.
const trim = 'brick:#ffd2c6:#a9876f:0.72'
const pier = 0.38

// N Chadwick, 26 Oct 2018. https://www.geograph.org.uk/photo/6437838
// The red diaper is laid level in the buff wall, including at the gables.
// Pick whole headers and stretchers from the same stock bond as the backing.
function diaper(k: Kit, left: number, right: number) {
  const red = coat('gault:#b36543:#a9876f:0.73')
  const course = 2 / 26
  const run = (l: number, r: number, row: number, phase = 0) =>
    panel(k, l, r, row * course, (row + 1) * course, 0.014, red, phase)
  const brick = (x: number, row: number, long = false) => {
    const half = long ? 1 / 9 : 1 / 18
    // Six pairs per 2 m repeat. UV rows run up from the last source row.
    const u = Math.floor(x * 3) / 3 - (row % 2 ? 0 : 1 / 6) + (long ? 0 : 2 / 9)
    run(x - half, x + half, row, u - (x - half))
  }

  // Three complete lozenges and two halves meet the piers. The central
  // crosses, steps and little teeth share the two single-course borders.
  const span = (right - left) / 4
  run(left, right, 8)
  run(left, right, 28)
  for (let i = 0; i < 4; i++) {
    const x = left + (i + 0.5) * span
    brick(x, 18, true)
    for (const up of [-1, 1]) {
      brick(x, 18 + up * 9, true)
      brick(x, 18 + up * 8)
      for (let j = 1; j < 10; j++) {
        const dx = (j * span) / 20
        brick(x - dx, 18 + up * j)
        brick(x + dx, 18 + up * j)
      }
    }
    if (i > 0) {
      const centre = x - span / 2
      brick(centre, 17)
      brick(centre, 18, true)
      brick(centre, 19)
    }
  }

  // A row of small stepped triangles over the lights, then one larger
  // diamond with a small open centre on each gable.
  run(left, right, 110)
  run(left, right, 117)
  for (let i = 0; i < 10; i++) {
    const x = left + ((i + 0.5) * (right - left)) / 10
    brick(x, 113)
    for (const side of [-1, 1]) {
      brick(x + side * 0.075, 112)
      brick(x + side * 0.15, 111)
    }
  }
  const centre = (left + right) / 2
  for (const radius of [2, 7]) {
    for (let i = -radius; i <= radius; i++) {
      const dx = (radius - Math.abs(i)) * 0.07
      brick(centre - dx, 133 + i)
      if (dx) brick(centre + dx, 133 + i)
    }
  }
}
export default {
  id: 'w117934924',
  name: 'Cambridge University Real Tennis Club',
  view: [-802.3, -134.8, -787.25, -136, 5.9],
  extra(k, site) {
    const p = site.points
    const foot = k.scope === 'building' ? -0.12 : wallFooting(p[16], p[17], foundationLevel(site), -0.12)
    along(k, p[16], p[17], (w) => {
      const pitch = w / 6
      for (let i = 0; i <= 6; i++) {
        const x = i * pitch
        k.box(x, (9.47 + foot) / 2, 0.044, pier, 9.47 - foot, 0.175, trim)
        k.box(x, 9.31, 0.075, 0.56, 0.43, 0.23, trim)
        if (i === 6) break
        const middle = x + pitch / 2
        for (const offset of i === 0 || i === 5 ? [0] : [-1.04, 1.04]) {
          const u = middle + offset
          glazed(k, u, 5.72, 1.56, 2.37, {
            frame: '#55493d',
            // Diffuse light through the pale high-level glazing in
            // Chadwick's October 2018 view, unlike the domestic sashes.
            glass: 'glass:#d0cbc7',
            lights: 4,
            transom: 0.61,
            sill: 'stone:#d8c7ac',
            lintel: trim,
          })
          for (const side of [-1, 1]) k.box(u + 0.86 * side, 6.89, 0.026, 0.14, 2.43, 0.075, trim)
          for (const y of [6.19, 6.69, 7.64]) k.box(u, y, 0.053, 1.52, 0.035, 0.052, '#55493d')
        }
        diaper(k, x + pier / 2, x + pitch - pier / 2)
        if (i > 0) k.cyl(x, (9.345 + foot) / 2, 0.16, 0.05, 0.05, 9.345 - foot, 'metal:#373430', 6)
      }
    })
    // The high wall turns back beside the roof of the lower rooms at the north end.
    along(k, [-780.1, -154.66], [-779.43, -157.12], (w) =>
      k.box(w / 2, 7.74, -0.05, w, 3.28, 0.1, 'stock:#fcffe7')
    )
    // Long clerestory over the unbroken wall of the 1866 court.
    for (const i of [3, 10, 12])
      along(k, p[i], p[i + 1], (w) => {
        const count = i === 3 ? 7 : i === 10 ? 13 : 11
        for (let j = 0; j < count; j++)
          glazed(k, ((j + 0.5) * w) / count, 6.54, w / count - 0.19, 1.94, {
            lights: 2,
            transom: 0.57,
            frame: '#d4ccba',
          })
        k.box(w / 2, 6.31, 0.045, w, 0.18, 0.15, 'stock:#ead9bd')
      })
  },
} satisfies BuildingDetail
