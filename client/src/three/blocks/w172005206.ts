import { backs, brown, cream, joinery, reds, sooty, terrace, whitewash, type Front } from '../regional/cityRoadTerraces'
import { sash, scanOf, slate } from '../regional/johnStreetParts'
import { axes } from '../regional/quaysidePlan'
import type { BuildingDetail } from './types'

// 17 to 23 City Road, east side from Grafton Street to John Street: seven narrow houses of brown
// gault, each with a sash and a round door to the right of it, straight on the pavement.
// https://www.geograph.org.uk/photo/1119486 (about 1972): the north half, white rings on some doors,
// a shop window in the first house, white reveals and one sash above
// https://www.geograph.org.uk/photo/3165696 (2012): the paler and painted fronts of today, far off
// Which fronts are painted, door colours, the hipped end on John Street and the rear are estimates.
// Heights and the rooms behind follow the survey of 2019.
const w = 32.72 / 7
const home = (paint: string, brick: string, more: Partial<Front> = {}): Front => ({ w, brick, door: [w - 0.82, paint, 'ring'], low: [1.75], high: [1.75], foot: false, ...more })
const homes: Front[] = [
  home('#33483f', brown, { lower: [0.75, 1.7, 1.85], cols: 4, rows: 3 }),
  home('#e8e5da', brown, { door: [w - 0.82, '#e8e5da', 'brick'] }),
  home('#23457c', brown),
  home('#6b2d33', whitewash, { foot: undefined }),
  home('#26282b', brown, { door: [w - 0.82, '#26282b', 'brick'] }),
  home('#5a7f8c', cream),
  home('#4a5a42', brown),
]

const model: BuildingDetail = {
  id: 'w172005206',
  name: '17 to 23 City Road',
  view: [907.4, -146.4, 912.3, -145, 2.8],
  wall: scanOf(brown),
  roof: scanOf(slate),
  eaves: 5.6,
  mass(k, site) {
    const p = site.points
    if (p.length !== 12) return false
    const f = axes(p[10], p[11])
    terrace(k, site, f, 0.02, { eaves: 5.6, ridge: 6.95, rear: 5.6, at: 3.65, deep: 7.32 }, homes.map((h, i) => (i ? h : { ...h, w: w - 0.02 })), {
      ends: ['gable', 'hip'],
      pots: { 1: reds(4, 1), 2: reds(3), 3: reds(5), 4: reds(3, 0), 5: reds(4), 6: reds(4, 3) },
      rear: [23.5, 30.2],
      flank: { right: () => [sash(3.4, 3.5, 0.9, 1.5, { paint: joinery, reveal: joinery, ledge: joinery, cols: 3, rows: 4 })] },
    })
    backs(k, site, f, 7.3, sooty, [
      [0.25, 3.4, 11.1, 3.2, 2.5],
      [3.4, 16.1, 11.1, 5.5, 4.4],
      [16.1, 20.2, 15.4, 5.5, 4.6],
      [20.2, 22.6, 15.4, 3.2, 2.3],
      [22.6, 24.4, 7.5, 3, 2.9],
      [24.4, 28.05, 9.55, 5.4, 4.7],
    ])
    return true
  },
}
export default model
