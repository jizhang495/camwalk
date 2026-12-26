import { backs, brown, chimney, cream, pale, reds, sooty, terrace, whitewash, type Front } from '../regional/cityRoadTerraces'
import { scanOf, slate } from '../regional/johnStreetParts'
import { axes } from '../regional/quaysidePlan'
import type { BuildingDetail } from './types'

// 31 to 43 City Road, west side: two taller houses in the south and eleven low ones, brown or
// painted white and cream, straight on the pavement.
// https://www.geograph.org.uk/photo/7910403 (28 October 2024): on the left a white house with its
// round door at the far end, a brown one with two sashes above, a cream one, white again, stacks
// https://www.geograph.org.uk/photo/3165696 (2012): the white fronts farther north
// Party lines, the fronts south of Grafton Street, door colours and all of the rear are estimates.
// Eaves, ridges and the depths of the rooms behind follow the height survey of 2019.
const w = 72.44 / 13
const left = (paint: string, brick: string, more: Partial<Front> = {}): Front => ({ w, brick, door: [0.8, paint, 'ring'], low: [3.5], high: [3.5], wedge: true, foot: false, ...more })
const right = (paint: string, brick: string, more: Partial<Front> = {}): Front => ({ w, brick, door: [w - 0.8, paint, 'ring'], low: [2.05], high: [2.05], wedge: true, foot: false, ...more })
const plain = { wedge: false } as const
const south: Front[] = [
  left('#26282b', brown, { high: [1.5, 4], upper: [3.7, 1, 1.75], lower: [0.98, 1.05, 1.75] }),
  right('#3d5a4a', brown, { high: [1.5, 4], upper: [3.7, 1, 1.75], lower: [0.98, 1.05, 1.75] }),
]
const north: Front[] = [
  left('#7a2f2b', brown),
  right('#e8e5da', whitewash, { ...plain, foot: undefined }),
  left('#2f4f86', brown, plain),
  right('#4b5c66', pale),
  // The white house with its door at the north end, the brown one and the cream one of the photograph.
  right('#eceae2', whitewash, { ...plain, foot: '#33363a' }),
  right('#2b2d30', brown, { ...plain, low: [1.4], high: [1.4, 4.2] }),
  { ...left('#dcd6c0', cream, plain), door: [0.85, '#d8d2bd', 'flat'], high: [1.3, 4] },
  right('#243b63', whitewash, { ...plain, foot: undefined }),
  left('#5c6b52', cream, plain),
  right('#6b2d33', brown),
  left('#e6e2d6', brown),
]

const model: BuildingDetail = {
  id: 'w171421235',
  name: '31 to 43 City Road',
  aliases: ['City Road west side'],
  view: [921.6, -166.4, 914.9, -174.2, 2.8],
  wall: scanOf(brown),
  roof: scanOf(slate),
  eaves: 5.75,
  mass(k, site) {
    const p = site.points
    if (p.length !== 26) return false
    const f = axes(p[0], p[1])
    terrace(k, site, f, 0, { eaves: 6.05, ridge: 8.75, rear: 6.1, at: 3.95, deep: 8.35 }, south, {
      pots: { 0: reds(3, 1), 1: reds(5, 2) },
      rear: [2.7, 7.4],
    })
    terrace(k, site, f, 2 * w, { eaves: 5.75, ridge: 7.05, rear: 5.65, at: 3.65, deep: 7.42 }, north, {
      ends: ['none', 'gable'],
      pots: { 1: reds(4), 2: reds(3, 0), 3: reds(4, 3), 4: reds(3), 5: reds(2, 0), 6: reds(2, 1), 7: reds(4), 8: reds(3, 1), 9: reds(4), 10: reds(3), 11: reds(2) },
      rear: [24.2, 35.4, 41.3, 49, 54.6],
    })
    chimney(k, f, [2 * w, 3.8], 8.2, reds(5, 4), 1.5)
    backs(k, site, f, 7.3, sooty, [
      [21.3, 28.3, 8.35, 3.2, 2.7],
      [28.3, 30.5, 10.95, 3.4, 2.4],
      [30.5, 33.75, 10.95, 5.6, 5.1],
      [43, 47.8, 12.65, 5.6, 5.1],
      [50.4, 53.6, 11.65, 4.9, 4.5],
      [53.6, 55.9, 13.5, 3.4, 2.3],
      [55.9, 60.25, 13.5, 5.6, 5.2],
      [60.25, 62, 17.1, 4.9, 4.4],
      [62, 64.4, 17.15, 3.2, 2.3],
      [64.4, 68, 12.95, 5.2, 4.6],
      [68, 72.5, 12.98, 3.4, 2.4],
    ])
    backs(k, site, f, 8.3, sooty, [
      [-0.05, 1.8, 14, 3.2, 2.3],
      [1.8, 5.6, 14.05, 5.5, 5],
      [6.4, 8.7, 14.4, 3.8, 2.6],
      [8.7, 11.1, 14.4, 5.4, 5],
    ])
    backs(k, site, f, 7.35, sooty, [
      [11.1, 14.6, 14.4, 5.4, 5],
      [14.6, 18.3, 14.4, 3.3, 2.3],
      [18.3, 21.3, 14.4, 5.5, 5],
    ])
    return true
  },
}
export default model
