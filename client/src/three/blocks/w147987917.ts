import type { Vec2 } from '../../geo'
import { foot } from '../regional/burrellsParts'
import { frame, framedBlock } from '../regional/burrellsSports'
import type { BuildingDetail } from './types'

// The pavilion of the Old Field of Trinity College, by Lyster and Grillet, 1967 to 1968.
// Seen: the front in September 2000, with its white frame, glass, clock and brown steps:
//   https://www.cambridge2000.com/cambridge2000/html/0009/P9062439.html
// Measured: the low pyramid of the roof and the terrace towards the field, from the Environment Agency
// 1 m survey flown on 11 December 2019. Stephen Craven's Grange Road view of 25 August 2025
// shows the opposite corner, narrow light, door and low roof vent. The ground is behind a hedge.
// https://www.geograph.org.uk/photo/8138657
const steps = 'matte:#7d6858'

const model: BuildingDetail = {
  id: 'w147987917',
  name: 'Old Field Pavilion, Trinity College',
  view: [-826, -350, -814.8, -359.9, 2.4],
  eaves: 4.15,
  roofRise: 1.8,
  mass(k, site) {
    k.at(-810.25, 0, -363.35, -0.91, () => {
      framedBlock(k, 11.7, 11.5, foot(k, site), [4.15], 5.95, (i, w) => {
        if (i === 1)
          return {
            posts: [5.82],
            rows: [
              [
                [6.6, 1.15, 'slot'],
                [10.53, 1.06, 'door'],
              ],
            ],
            canopy: 0.42,
            plaque: 8.57,
          }
        if (i) return { posts: [w / 2] }
        return {
          posts: [w / 4, w / 2, (w * 3) / 4],
          glass: [1, 3, 5, 7].map((n): Vec2 => [(w * n) / 8, w / 4 - 0.36]),
        }
      })
      k.box(0, 5.94, 0, 0.43, 0.17, 0.43, '#737776')
      k.box(0, 6.045, 0, 0.53, 0.056, 0.53, frame)
      k.at(0, 0, 5.75, 0, () => {
        k.box(0, 0.85, 0.08, 11.5, 0.3, 0.16, frame)
        k.cyl(0, 3.8, 0.17, 0.36, 0.36, 0.05, '#2f3336', 18, Math.PI / 2)
        k.cyl(0, 3.8, 0.19, 0.31, 0.31, 0.05, frame, 18, Math.PI / 2)
        // Three steps, 1.6 m deep. The place `clarkson` closes them to walkers.
        for (let i = 0; i < 3; i++) {
          const deep = 1.62 - i * 0.45,
            top = 0.21 * (i + 1)
          k.box(0, (top - 0.3) / 2, deep / 2, 11.7, top + 0.3, deep, steps)
        }
      })
    })
    return true
  },
}
export default model
