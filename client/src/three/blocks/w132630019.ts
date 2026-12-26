import { brickFace, broadGable, column, crest, eaves, onCourt, rect, slates, stairTower, white } from '../regional/winstanleyParts'
import { gables, south, towers, walls } from '../regional/winstanleyPlan'
import { slope, soffit } from '../regional/planBlocks'
import type { Plane } from '../regional/homePlan'
import type { BuildingDetail } from './types'

// Winstanley Court, west half of the south range: three storeys, with a stair tower and porch to
// the lawn. The court face follows https://www.rightmove.co.uk/properties/160221818 (October 2026).
// Sources and shared parts are in regional/winstanleyParts.ts, all measures in winstanleyPlan.ts.
const { deep, eaves: e, ridge, notch } = south,
  half = deep / 2,
  pitch = (ridge - e) / half
export const southRoof: [Plane, Plane] = [
  [0, pitch, e],
  [0, -pitch, e + pitch * deep],
]

const range: BuildingDetail = {
  id: 'w132630019',
  name: 'Winstanley Court',
  view: [1986.7, -13, 1991.2, 9.06, 4.6],
  mass(k, b) {
    onCourt(k, b, 'south', e, (bed) => {
      const [from, to] = [17.5, 36.6]
      brickFace(bed, ...walls.court19, {
        under: e,
        behind: [[5.7, 8.7]],
        windows: [
          ...column(2.1, 'T', [0, 1, 2]),
          ...column(4.8, 'N', [0, 1, 2]),
          ...column(9.6, 'N', [0, 1, 2]),
          ...column(12.5, 'T', [0, 1, 2]),
          ...column(15.4, 'T', [0, 1, 2]),
          ...column(17.3, 'N', [0, 1, 2]),
        ],
        pipes: [13.9, 18.95],
      })
      // End of the range beside the recessed corner.
      brickFace(bed, [to, 0], [to, notch], { under: southRoof })
      brickFace(bed, ...walls.south19, {
        under: e,
        behind: [[8.9, 15.7]],
        windows: [...column(1.6, 'T', [0, 1, 2]), ...column(4.4, 'T', [0, 1, 2]), ...column(7.1, 'N', [0, 1, 2]), ...column(17, 'T', [0, 1, 2])],
        pipes: [8.2],
      })
      const [north, rear] = southRoof
      slope(bed, rect(from, to + 0.28, -0.35, half), north, slates)
      slope(bed, rect(from, to + 0.28, half, deep + 0.35), rear, slates)
      soffit(bed, rect(to, to + 0.28, -0.35, notch), north, 0.06, white)
      crest(bed, [from, half], [to + 0.28, half], ridge)
      eaves(bed, walls.court19[0], [towers.court19.at + from - 1.8, 0], e, pitch)
      eaves(bed, [towers.court19.at + from + 1.8, 0], walls.court19[1], e, pitch, [0, 0.28])
      eaves(bed, walls.south19[0], [walls.south19[0][0] - 8.6, deep], e, pitch)
      eaves(bed, [walls.south19[0][0] - 16, deep], walls.south19[1], e, pitch)
      stairTower(bed, towers.court19, e, pitch)
      broadGable(bed, gables.south19, 3, e, pitch)
    })
    return true
  },
}
export default range
