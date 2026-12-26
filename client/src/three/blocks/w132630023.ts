import { gableBoards, brickFace, broadGable, column, crest, eaves, onCourt, rect, slates, stairTower, white } from '../regional/winstanleyParts'
import { gables, link, south, towers, walls } from '../regional/winstanleyPlan'
import { facing, slope, soffit } from '../regional/planBlocks'
import type { BuildingDetail } from './types'
import { southRoof } from './w132630019'

// Winstanley Court, east half of the south range, under one roof with the west half. The second
// stair tower stands over the mapped path to its door. See w132630019.ts for the sources.
const { deep, eaves: e, ridge } = south,
  half = deep / 2,
  pitch = (ridge - e) / half

const range: BuildingDetail = {
  id: 'w132630023',
  name: 'Winstanley Court south range, east half',
  partOf: 'w132630019',
  view: [2007.9, 13.4, 2003.8, 14.4, 5],
  mass(k, b) {
    onCourt(k, b, 'south', e, (bed) => {
      const to = 17.5
      brickFace(bed, ...walls.court23, {
        under: e,
        behind: [[9.5, 12.5]],
        windows: [
          ...column(1.9, 'N', [0, 1, 2]),
          ...column(3.8, 'T', [0, 1, 2]),
          ...column(6.6, 'T', [0, 1, 2]),
          ...column(8.6, 'N', [0, 1, 2]),
          ...column(13.4, 'N', [0, 1, 2]),
          ...column(15.7, 'T', [0, 1, 2]),
        ],
        pipes: [0.25, 5.2],
      })
      brickFace(bed, ...walls.south23, {
        under: e,
        behind: [[2.7, 9.5]],
        windows: [...column(1.3, 'T', [0, 1, 2]), ...column(10.9, 'N', [0, 1, 2]), ...column(13.3, 'T', [0, 1, 2]), ...column(16, 'T', [0, 1, 2])],
        pipes: [10.1],
      })
      // The east end stands clear over the roof of the link behind the recessed corner.
      brickFace(bed, [0, link.from], [0, 0], { under: southRoof })
      brickFace(bed, [0, deep], [0, link.from], { under: southRoof, foot: 7, bands: [] })
      const [north, rear] = southRoof
      slope(bed, rect(-0.3, to, -0.35, half), north, slates)
      slope(bed, rect(-0.3, to, half, deep + 0.35), rear, slates)
      soffit(bed, rect(-0.3, 0, -0.35, half), north, 0.06, white)
      soffit(bed, rect(-0.3, 0, half, deep + 0.35), rear, 0.06, white)
      crest(bed, [-0.3, half], [to, half], ridge)
      const foot = e - pitch * 0.35
      facing(bed, [0, deep], [0, 0], () =>
        gableBoards(k, [-0.35, foot], [half, ridge], [deep + 0.35, foot], 0.32, false)
      )
      eaves(bed, walls.court23[0], [towers.court23.at - 1.8, 0], e, pitch, [0.3, 0])
      eaves(bed, [towers.court23.at + 1.8, 0], walls.court23[1], e, pitch)
      eaves(bed, walls.south23[0], [to - 2.4, deep], e, pitch)
      eaves(bed, [to - 9.8, deep], walls.south23[1], e, pitch, [0, 0.3])
      stairTower(bed, towers.court23, e, pitch)
      broadGable(bed, gables.south23, 3, e, pitch)
    })
    return true
  },
}
export default range
