import { copper } from '../regional/accordiaParts'
import { walls } from '../regional/placeParts'
import { bays, plan, podium, slabs, terrace } from './kingfisherWay'
import type { BuildingDetail } from './types'

// Copper Building, FCB03. A short set of open corner balconies contrasts
// with the oak frame wrapping the long terraces facing Hobson's Brook.
// https://www.greatercambridgeplanning.org/media/30wjtk0q/accordia-design-guide.pdf#page=22
// https://media.onthemarket.com/properties/2878429/doc_0_1.pdf (terrace sizes)
const h = 15
const levels = [2.74, 5.75, 8.76, 11.77]

export default {
  id: 'w161790634',
  name: 'Copper balconies on Kingfisher Way',
  partOf: 'w161790650',
  view: [658.6, 1632.4, 671, 1619.5, 6.34],
  wall: copper,
  roof: 'matte:#777974',
  eaves: h,
  roofRise: 0,
  mass(k, site) {
    podium(k, site, levels[0], [-12.4, 12.4], 0)
    const at = plan(site.points)
    // About 25 ft of terrace to the south turning into a 53 ft west run.
    const rooms = [
      at(0.18, 0.049),
      at(0.534, 0.049),
      at(0.534, 0),
      at(1, 0),
      at(1, 0.964),
      at(0.68, 0.964),
      at(0.68, 1),
      at(0.18, 1),
    ]
    walls(
      k,
      site,
      h,
      ({ w }, _, i) => {
        switch (i) {
          case 0:
            return bays(k, w, levels, h, [[0, 4.86, 4]], true)
          case 1:
            return bays(k, w, levels, h, [[0, 2.06, 2]], true)
          case 2:
            return bays(k, w, levels, h, [
              [-1.64, 1.38, 1],
              [0.39, 1.38, 1],
            ])
          case 3:
            return bays(k, w, levels, h, [
              [-20.01, 1.48, 1],
              [-17.78, 1.48, 1],
              [-13.72, 1.29, 1],
              [-11.15, 2.04, 2],
              [-7.4, 1.49, 1],
              [-5.18, 1.49, 1],
              [-1.36, 1.3, 1],
              [2.56, 1.5, 1],
              [4.81, 1.5, 1],
              [8.66, 1.36, 1],
              [13.21, 2.04, 2],
              [15.79, 1.29, 1],
              [19.07, 1.5, 1],
              [21.3, 1.5, 1],
            ])
          case 4:
            return bays(k, w, levels, h, [[0, 4.28, 3]], true)
          case 5:
            return bays(k, w, levels, h, [], true)
          case 6:
            return bays(k, w, levels, h, [
              [-1.77, 1.43, 1],
              [0.14, 1.43, 1],
            ])
          case 7:
            return bays(
              k,
              w,
              levels,
              h,
              [
                [-20.8, 5.28, 4],
                [-15.14, 4.8, 3],
                [-10.04, 3.86, 3],
                [-5.95, 2.89, 2],
                [-1.72, 3.64, 3],
                [2.78, 3.75, 3],
                [7.26, 3.88, 3],
                [11.35, 2.95, 2],
                [15.96, 4.54, 3],
                [21.02, 4.87, 4],
              ],
              true
            )
        }
      },
      rooms
    )
    slabs(k, site, levels, h)
    walls(k, site, h, ({ w }, _, i) => {
      const r = w / 2
      if (i === 0) terrace(k, -r, w * 0.034, levels, h, [-r + 0.12, -1.96, 0.36])
      if (i === 1) terrace(k, r - w * 0.036, r, levels, h, [])
      if (i === 2) {
        terrace(k, -r, -0.18 * w, levels, h, [])
        terrace(k, 0.32 * w, r, levels, h, [r - 0.12])
      }
      if (i === 3) {
        const posts = [-19.14, -13.49, -7.11, -0.8, 3.22, 8.4, 14.14, 19.53]
        terrace(k, -r, r, levels, h, posts)
        for (const x of [-13.49, -0.8, 8.4]) k.box(x, 8.75, -1.3, 0.108, 12.02, 2.6, 'matte:#907258')
      }
    })
    return true
  },
} satisfies BuildingDetail
