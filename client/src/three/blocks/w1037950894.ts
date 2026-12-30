import { backFront, plot, side } from '../regional/fitzroyParts'
import { wall } from '../regional/fitzroySouthParts'
import { fronts, hanging, iron, opening, range, render, sash } from '../regional/burleighParts'
import { cloudNine } from './burleighDisplays'
import type { BuildingDetail } from './types'

// 16 Burleigh Street, the narrow white shop between two wider ones.
// https://www.geograph.org.uk/photo/919198 (12 August 2008): white render, one
// small sash window and a dark board.
// The upper part was seen at an angle only, the shop window and the rear are
// estimates. Plans to replace the building are not shown.
// Cheffins' Burleigh Street letting brochure shows Cloud 9 on a black board.
// https://alto-live.s3.amazonaws.com/y8NNX3Sxxyr-jDfHgAdfX2ng9KQ/Ev-Z4pNTEvQQ6EOCypHG0JRviF8/Brochure/%5B0%5D/6DYyLx-MwkK-L5JKrRW_MQ.pdf#page=1
const head = 3

const model: BuildingDetail = {
  id: 'w1037950894',
  name: '16 Burleigh Street',
  view: [1033.6, -229.3, 1039.4, -235.4, 3.4],
  wall: render,
  eaves: 5.9,
  roofRise: 0,
  mass(k, site) {
    if (site.points.length !== 4) return false
    plot(k, site, 3, (p) => {
      const { w, ring: r, base } = p
      // The left wall stands against no. 15, which is higher.
      range(k, { ring: r, low: base, top: 5.9, tint: render, skip: [0, 3] })
      wall(k, r[0], r[1], head, 5.9, render, [opening(1.75, 0.95, 4.15, 5.3, sash('enamel:#f3f3f1', ''))], iron)
      fronts(
        k,
        p,
        [
          {
            l: 0.35,
            r: w - 0.35,
            goods: 'clear',
            clearDoor: true,
            trim: 'enamel:#d7d4cb',
            door: [2.9, 1],
            board: {
              low: 2.65,
              high: 3.3,
              tint: '#242329',
              text: 'Cloud 9 Nails & Beauty',
              font: 'Georgia, serif',
              at: [w / 2, 2.993, w - 0.65, 0.378],
            },
            over: [0.12, w - 0.12],
          },
        ],
        head,
        render
      )
      cloudNine(k, p)
      hanging(k, w - 0.5, 3.75, 0.9, 0.6, 'enamel:#25292b')
      side(k, r[2], r[3], (long) => backFront(k, long, base, 5.7, { every: 3.6 }))
    })
    return true
  },
}
export default model
