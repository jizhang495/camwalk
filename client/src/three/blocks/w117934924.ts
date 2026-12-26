import type { BuildingDetail } from './types'
import { along } from '../regional/wallFrame'
import { glazed } from '../regional/placeParts'

// Historic England 1422000, 2015. The 1890 court is the long west side,
// the earlier court behind it runs at right angles. All windows below
// are on faces left blind in the study of Burrell's Walk.
const trim = 'brick:#ce7756'
export default {
  id: 'w117934924',
  name: 'Cambridge University Real Tennis Club',
  view: [-802.3, -134.8, -787.25, -136, 5.9],
  extra(k, { points: p }) {
    along(k, p[16], p[17], (w) => {
      const pitch = w / 6
      for (let i = 0; i <= 6; i++) {
        const x = i * pitch
        k.box(x, 4.7, 0.044, 0.38, 9.54, 0.175, trim)
        k.box(x, 9.31, 0.075, 0.56, 0.43, 0.23, trim)
        if (i === 6) break
        const middle = x + pitch / 2
        for (const offset of i === 0 || i === 5 ? [0] : [-1.04, 1.04]) {
          const u = middle + offset
          glazed(k, u, 5.72, 1.56, 2.37, {
            frame: '#55493d',
            lights: 4,
            transom: 0.61,
            sill: 'stone:#d8c7ac',
            lintel: trim,
          })
          for (const side of [-1, 1]) k.box(u + 0.86 * side, 6.89, 0.026, 0.14, 2.43, 0.075, trim)
          for (const y of [6.19, 6.69, 7.64]) k.box(u, y, 0.053, 1.52, 0.035, 0.052, '#55493d')
        }
        // The diamonds are turned bricks set into the wall. Keep the
        // relief behind the piers and the drains at the roof valleys.
        for (const [u, y, r] of [
          [middle, 10.07, 0.78],
          [middle, 10.07, 0.42],
          [middle, 2.56, 0.96],
          [middle - 1.86, 2.56, 0.96],
          [middle + 1.86, 2.56, 0.96],
        ])
          for (const side of [-1, 1])
            for (const up of [-1, 1])
              k.box(
                u + (side * r) / 2,
                y + (up * r) / 2,
                0.034,
                r * Math.SQRT2,
                0.135,
                0.044,
                trim,
                0,
                0,
                (-side * up * Math.PI) / 4
              )
        if (i > 0) k.cyl(x, 4.69, 0.16, 0.05, 0.05, 9.31, 'metal:#373430', 6)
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
