import type { Plane } from '../regional/homePlan'
import { slope } from '../regional/planBlocks'
import {
  brickFace,
  broadGable,
  column,
  cornerHood,
  crest,
  eaves,
  onCourt,
  rect,
  slates,
  whiteDoor,
} from '../regional/winstanleyParts'
import { east, gables, link, south, walls } from '../regional/winstanleyPlan'
import type { BuildingDetail } from './types'

// Winstanley Court, corner between the south and the east range. The survey of 2019 shows a lower
// ridge over the link behind the recessed corner, and a hip at the south end of the east range. The
// corner repeats the photographed one at the west end of the lawn. The face to Cromwell Road is an
// estimate. See winstanleyParts.ts for the sources.
const e = south.eaves,
  mid = (east.near + east.far) / 2,
  pitch = (east.ridge - e) / (east.near - mid)
export const eastRoof: [Plane, Plane] = [
  [-pitch, 0, e + pitch * east.near],
  [pitch, 0, e - pitch * east.far],
]
export const hipDeep = 4.4
const middle = (link.from + link.to) / 2,
  rise = (link.ridge - e) / (middle - link.from)
const over: [Plane, Plane] = [
  [0, rise, e - rise * link.from],
  [0, -rise, e + rise * link.to],
]
const three = [0, 1, 2]

const range: BuildingDetail = {
  id: 'w132630014',
  name: 'Winstanley Court south-east corner',
  partOf: 'w132630019',
  view: [2018.5, 13.4, 2014.6, 22.7, 4.4],
  mass(k, b) {
    onCourt(k, b, 'east', e, (bed) => {
      const { near, far, south: end } = east,
        party = -1.5
      brickFace(bed, [near, link.from], [0, link.from], {
        under: e,
        windows: [...column(3.1, 'S', [1, 2]), ...column(1.2, 'N', [1, 2])],
        doors: [{ x: 3.15, w: 1, top: 2.1 }],
        pipes: [0.12],
        detail: (w) => {
          k.at(3.15, 0, 0, 0, () => whiteDoor(k, 1, 2.1))
          k.box(2, 1.5, 0.02, 0.7, 0.42, 0.03, '#b98f5a')
          cornerHood(k, 0.01, w - 0.01, 2.82)
        },
      })
      brickFace(bed, [0, link.to], [near, link.to], { under: e, windows: column(2.1, 'T', three) })
      // Slopes of the link run on until they meet the east range.
      slope(bed, rect(mid + 0.9, 0, link.from - 0.35, middle), over[0], slates)
      slope(bed, rect(mid + 0.9, 0, middle, link.to + 0.35), over[1], slates)
      crest(bed, [near - (link.ridge - e) / pitch, middle], [0, middle], link.ridge)
      eaves(bed, [near, link.from], [0, link.from], e, rise)
      eaves(bed, [0, link.to], [near, link.to], e, rise)

      brickFace(bed, [near, party], [near, link.from], {
        under: e,
        windows: [...column(1.5, 'T', three), ...column(3.9, 'N', three)],
      })
      brickFace(bed, ...walls.east14, {
        under: e,
        behind: [[3.1, 9.5]],
        windows: [...column(1.6, 'T', three), ...column(10.7, 'N', three), ...column(12.5, 'T', three)],
        pipes: [9.8],
      })
      // The south end stands over the roof of the low houses.
      brickFace(bed, [near, end], [far, end], { under: e, bands: [] })
      const [court, road] = eastRoof,
        top = end - hipDeep,
        hip: Plane = [0, -(east.ridge - e) / hipDeep, e + ((east.ridge - e) / hipDeep) * end]
      const out = 0.35,
        turn = (out * -hip[1]) / pitch
      const corner = [near + turn, far - turn]
      slope(bed, [[corner[0], end + out], [near + out, end], [near + out, party], [mid, party], [mid, top]], court, slates)
      slope(bed, [[far - out, party], [far - out, end], [corner[1], end + out], [mid, top], [mid, party]], road, slates)
      slope(bed, [[corner[0], end + out], [mid, top], [corner[1], end + out]], hip, slates)
      crest(bed, [mid, party], [mid, top], east.ridge)
      for (const u of corner) crest(bed, [u, end + out], [mid, top], e + hip[1] * out, east.ridge)
      eaves(bed, [near, party], [near, link.from], e, pitch)
      eaves(bed, [near, end], [far, end], e, -hip[1], [turn, turn])
      eaves(bed, walls.east14[0], [far, end - 2.8], e, pitch, [0.3, 0])
      eaves(bed, [far, end - 9.8], walls.east14[1], e, pitch)
      broadGable(bed, gables.east14, 3, e, pitch)
    })
    return true
  },
}
export default range
