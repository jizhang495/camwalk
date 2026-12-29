import { foot } from '../regional/burrellsParts'
import { framedBlock } from '../regional/burrellsSports'
import type { BuildingDetail } from './types'

// Squash and badminton courts of Trinity College at the Old Field, by Lyster and Grillet, 1967 to
// 1968. The source is in burrellsSports.ts. The 1 m lidar of December 2019 gives the high middle
// block and the roofs. The corner lights and sparse posts towards Grange
// Road follow https://www.geograph.org.uk/photo/8138657 (25 August 2025).
// The hedge obscures the lower doors. Keep their earlier estimated locations.
const model: BuildingDetail = {
  id: 'w147987916',
  name: 'Squash and Badminton Courts, Old Field',
  aliases: ['Trinity College Sports Centre'],
  view: [-787, -372, -794.5, -379, 4],
  eaves: 6.6,
  roofRise: 0,
  mass(k, site) {
    const low = foot(k, site)
    const posts = (w: number) => ({ posts: [w / 4, w / 2, (w * 3) / 4] })
    k.at(-808, 0, -383, -0.14, () => {
      k.at(10.3, 0, -0.1, 0, () =>
        framedBlock(k, 11.7, 14.2, low, [3.3, 6.6], 8.3, (i, w) => {
          if (i === 0)
            return {
              rows: [[[0.88, 1.11, 'door']], [[0.88, 1.11, 'awning']]],
              posts: [1.56, 4.66, 6.03, 10.65],
              plaque: 8.42,
            }
          if (i === 1) return { posts: [0.72, 6.1, w / 2] }
          return posts(w)
        })
      )
      // Narrow downpipe in the deep bay between the paired uprights and the road corner.
      k.box(11.55, 3.33, 7.045, 0.079, 5.98, 0.092, 'enamel:#46433a')
      k.at(-10.3, 0, -0.1, 0, () => framedBlock(k, 11.7, 14, low, [3.3, 6.6], 8.2, (_, w) => posts(w)))
      k.at(0, 0, -0.1, 0, () =>
        framedBlock(k, 9.1, 16.8, low, [3.3, 6.6, 9.2], 10.5, (i, w) => {
          if (i === 1) return { ...posts(w), rows: [[], [], [[1.13, 1.58, 'awning']]] }
          if (i === 0) return { posts: [1.3, 4.25], rows: [[[6.15, 2, 'pair']]] }
          return i % 2 ? posts(w) : { posts: [w / 3, (w * 2) / 3] }
        })
      )
    })
    return true
  },
}
export default model
