import type { Plane } from '../regional/homePlan'
import { slope } from '../regional/planBlocks'
import { brickFace, broadGable, column, crest, eaves, onCourt, slates, stairTower } from '../regional/winstanleyParts'
import { east, gables, south, towers, walls } from '../regional/winstanleyPlan'
import type { BuildingDetail } from './types'
import { eastRoof, hipDeep } from './w132630014'

// Winstanley Court, north part of the east range, with a stair tower and porch to the lawn and a
// hipped end by the drive. Tower, gable and hip are in the survey of 2019. The windows of the north
// end and the face to Cromwell Road are an estimate. See winstanleyParts.ts for the sources.
const e = south.eaves,
  mid = (east.near + east.far) / 2,
  pitch = (east.ridge - e) / (east.near - mid)
const three = [0, 1, 2]

const range: BuildingDetail = {
  id: 'w132630017',
  name: 'Winstanley Court east range',
  partOf: 'w132630019',
  view: [2024.6, -2.4, 2024.9, 5.4, 4.2],
  mass(k, b) {
    onCourt(k, b, 'east', e, (bed) => {
      const { near, far, north } = east,
        party = -1.5
      brickFace(bed, ...walls.court17, {
        under: e,
        behind: [[6.05, 9.05]],
        windows: [
          ...column(2.2, 'T', three),
          ...column(5.1, 'N', three),
          ...column(10, 'N', three),
          ...column(12, 'T', three),
          ...column(14, 'T', three),
        ],
        pipes: [0.25, 13],
      })
      brickFace(bed, [far, north], [near, north], {
        under: e,
        windows: [...column(2.4, 'T', three), ...column(5.1, 'N', three), ...column(7.8, 'T', three)],
      })
      brickFace(bed, ...walls.east17, {
        under: e,
        behind: [[4, 10.4]],
        windows: [...column(1.5, 'T', three), ...column(3.3, 'N', three), ...column(11.8, 'T', three), ...column(13.8, 'T', three)],
        pipes: [10.7],
      })
      const [court, road] = eastRoof,
        top = north + hipDeep,
        fall = (east.ridge - e) / hipDeep,
        hip: Plane = [0, fall, e - fall * north]
      const out = 0.35,
        turn = (out * fall) / pitch,
        corner = [near + turn, far - turn]
      slope(bed, [[near + out, party], [near + out, north], [corner[0], north - out], [mid, top], [mid, party]].reverse() as [number, number][], court, slates)
      slope(bed, [[far - out, north], [far - out, party], [mid, party], [mid, top], [corner[1], north - out]].reverse() as [number, number][], road, slates)
      slope(bed, [[corner[1], north - out], [corner[0], north - out], [mid, top]], hip, slates)
      crest(bed, [mid, top], [mid, party], east.ridge)
      for (const u of corner) crest(bed, [u, north - out], [mid, top], e - fall * out, east.ridge)
      const tower = towers.court17,
        bay = gables.east17
      eaves(bed, [near, north], [near, north + tower.at - 1.8], e, pitch, [0.3, 0])
      eaves(bed, [near, north + tower.at + 1.8], [near, party], e, pitch)
      eaves(bed, [far, north], [near, north], e, fall, [turn, turn])
      eaves(bed, [far, party], [far, party - bay.at + bay.half + 0.3], e, pitch)
      eaves(bed, [far, party - bay.at - bay.half - 0.3], [far, north], e, pitch, [0, 0.3])
      stairTower(bed, tower, e, pitch)
      broadGable(bed, bay, 3, e, pitch)
    })
    return true
  },
}
export default range
