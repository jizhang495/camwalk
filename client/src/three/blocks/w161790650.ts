import { copper } from '../regional/accordiaParts'
import { walls } from '../regional/placeParts'
import { bays, oak, plan, podium, slabs, terrace } from './kingfisherWay'
import type { BuildingDetail } from './types'

// Glass Building, FCB02. The three unequal openings of the north frame
// face Brooklands Lawn. The top terrace is open over the lower balcony.
// https://www.greatercambridgeplanning.org/media/30wjtk0q/accordia-design-guide.pdf#page=21
const h = 14.8
const levels = [2.61, 5.6, 8.59, 11.58]

export default {
  id: 'w161790650',
  name: 'Kingfisher Way terraces at Accordia',
  view: [664, 1505.6, 664.26, 1519.61, 6.6],
  eaves: h,
  roofRise: 0,
  wall: copper,
  roof: 'matte:#777974',
  mass(k, site) {
    podium(k, site, levels[0], [0], -9.1)
    const at = plan(site.points)
    const rooms = [at(0.156, 0.083), at(1, 0.083), at(1, 0.917), at(0.156, 0.917)]
    walls(
      k,
      site,
      h,
      ({ w }, _, i) => {
        if (i === 1) {
          bays(k, w, levels, h, [
            [-9.25, 1.54, 1],
            [-6.93, 1.54, 1],
            [-3.91, 1.27, 1],
            [0, 2.98, 2],
            [3.93, 1.26, 1],
            [6.91, 1.56, 1],
            [9.22, 1.55, 1],
          ])
        } else if (i === 3) {
          bays(
            k,
            w,
            levels,
            h,
            [
              [-8.74, 5.3, 4],
              [-2.83, 4.65, 3],
              [2.83, 4.65, 3],
              [8.74, 5.3, 4],
            ],
            true
          )
        } else {
          bays(
            k,
            w,
            levels,
            h,
            i === 2
              ? [
                  [-3.63, 4.94, 4],
                  [0.59, 2.91, 2],
                  [4.67, 2.49, 2],
                ]
              : [
                  [-4.57, 3.04, 2],
                  [0.08, 3.94, 3],
                  [4.31, 3.53, 3],
                ],
            true
          )
        }
      },
      rooms
    )

    // A beam continues across the double-height space on the upper duplex.
    const decks = levels.slice(0, 3)
    slabs(k, site, decks, h)
    walls(k, site, h, ({ w }, _, i) => {
      const r = w / 2
      if (i === 1) {
        for (const s of [-1, 1]) {
          const x = s * w * (0.5 - 0.083 / 2)
          terrace(k, x - (w * 0.083) / 2, x + (w * 0.083) / 2, decks, h, [])
          k.box(x, levels[3] - 0.11, -0.06, 0.083 * w, 0.22, 0.18, oak)
        }
      } else {
        const grid = i === 3 ? [0.166, 0.334, 0.5, 0.666, 0.834] : i === 2 ? [0.376, 0.743] : [0.257, 0.624]
        const posts = grid.map((t) => w * t - r)
        if (i !== 3) posts.push(-r + 0.118, r - 0.118)
        terrace(k, -r, r, decks, h, posts)
        k.box(0, levels[3] - 0.11, -0.06, w, 0.22, 0.18, oak)
        if (i === 3) k.box(0, 7.09, -1.15, 0.127, 8.95, 2.32, 'matte:#987657')
      }
    })
    return true
  },
} satisfies BuildingDetail
