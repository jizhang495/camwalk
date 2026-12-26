import type { Vec2 } from '../../geo'
import { facing, soffit } from '../regional/planBlocks'
import type { Plane } from '../regional/homePlan'
import {
  brickFace,
  broadGable,
  column,
  cornerHood,
  crest,
  eaves,
  gableBoards,
  onCourt,
  rect,
  slates,
  slope,
  storey,
  white,
  whiteDoor,
} from '../regional/winstanleyParts'
import { gables, south, walls, west } from '../regional/winstanleyPlan'
import type { BuildingDetail } from './types'
import { southRoof } from './w132630019'

// Winstanley Court, south-west corner: the four-storey range with its broad gable to the car park
// and the recessed corner with a door under a tiled lean-to. Both sides are seen in
// https://www.rightmove.co.uk/properties/160221818 (October 2026). The windows of the south gable
// are an estimate. The range goes on to the north in w132630016, which keeps its plain shape.
const { near, far, north, south: end, eaves: e, ridge } = west,
  mid = (near + far) / 2,
  pitch = (ridge - e) / (mid - near),
  half = south.deep / 2
const roof: [Plane, Plane] = [
  [pitch, 0, e - pitch * near],
  [-pitch, 0, e + pitch * far],
]
const four = [0, 1, 2, 3]

const range: BuildingDetail = {
  id: 'w132630026',
  name: 'Winstanley Court south-west corner',
  partOf: 'w132630019',
  view: [1986.7, -12.8, 1977.6, 5.2, 5.2],
  mass(k, b) {
    onCourt(k, b, 'south', south.eaves, (bed) => {
      // Recessed corner. The roof of the south range comes down over its upper floor.
      const [a, c] = [36.6, near]
      brickFace(bed, [a, south.notch], [c, south.notch], {
        under: southRoof,
        windows: [...column(1, 'S', [1, 2]), { x: 1, kind: 'S', low: 8.25, top: 9.3 }],
        bands: [2.84, 5.44, 7.6],
        doors: [{ x: 0.85, w: 1, low: 0.16, top: 2.2 }],
        pipes: [2.95],
        detail: (w) => {
          k.at(0.85, 0, 0, 0, () => whiteDoor(k, 1, 2.2, 0.16))
          k.box(1.95, 1.5, 0.02, 0.7, 0.42, 0.03, '#b98f5a')
          cornerHood(k, 0.01, w - 0.01, 2.82)
        },
      })
      const [front, rear] = southRoof
      brickFace(bed, [near, south.deep], [a, south.deep], {
        under: south.eaves,
        windows: column(1.6, 'S', [0, 1, 2]),
      })
      slope(bed, rect(a + 0.28, near + 2.3, south.notch - 0.32, half), front, slates)
      slope(bed, rect(a + 0.28, near + 2.3, half, south.deep + 0.35), rear, slates)
      crest(bed, [a, half], [near + 1.98, half], south.ridge)
      eaves(bed, [a, south.notch], [near, south.notch], front[1] * south.notch + south.eaves, front[1], [0, 0], 0.32)
      eaves(bed, [near, south.deep], [a, south.deep], south.eaves, front[1])
    })
    // Four storeys.
    onCourt(k, b, 'west', e, (bed) => {
      brickFace(bed, [near, south.notch], [near, north], {
        under: e,
        windows: [...column(0.62, 'N', four), ...column(1.95, 'S', four), ...column(3.45, 'S', four)],
        bands: [1, 2, 3].map((n) => n * storey + 0.24),
      })
      brickFace(bed, [near, end], [near, south.deep - 0.02], { under: e, bands: [1, 2, 3].map((n) => n * storey + 0.24) })
      brickFace(bed, [near, south.deep], [near, south.notch], { under: e, foot: 7, bands: [] })
      brickFace(bed, ...walls.west26, {
        under: e,
        behind: [[4.75, 10.85]],
        windows: [...column(2.4, 'S', four), ...column(12.1, 'S', four)],
        bands: [1, 2, 3].map((n) => n * storey + 0.24),
        pipes: [4.55],
      })
      brickFace(bed, [far, end], [near, end], {
        under: roof,
        windows: [...column(3.1, 'T', four), ...column(7.7, 'T', four)],
        bands: [1, 2, 3].map((n) => n * storey + 0.24),
      })
      // North end over the plainer range which goes on from here.
      brickFace(bed, [near, north], [far, north], { under: roof, foot: 0, bands: [] })
      const verge = end + 0.35
      slope(bed, rect(near - 0.35, mid, north - 0.05, verge), roof[0], slates)
      slope(bed, rect(mid, far + 0.35, north - 0.05, verge), roof[1], slates)
      soffit(bed, rect(near - 0.35, mid, end, verge), roof[0], 0.06, white)
      soffit(bed, rect(mid, far + 0.35, end, verge), roof[1], 0.06, white)
      crest(bed, [mid, north], [mid, verge], ridge)
      const foot = e - pitch * 0.35,
        wide = far - near
      facing(bed, [far, end], [near, end], () =>
        gableBoards(k, [-0.35, foot], [wide / 2, ridge], [wide + 0.35, foot], 0.37)
      )
      const bay = gables.west26
      eaves(bed, walls.west26[0], [far, north + bay.at - bay.half - 0.3], e, pitch)
      eaves(bed, [far, north + bay.at + bay.half + 0.3], walls.west26[1], e, pitch, [0, 0.33])
      eaves(bed, [near, end], [near, 8.2], e, pitch, [0.33, 0])
      eaves(bed, [near, south.notch + 0.1], [near, north], e, pitch)
      broadGable(bed, bay, 4, e, pitch)
      // Vents in the slates.
      for (const [u, v] of [
        [far - 1.4, 1.2],
        [far - 1.3, 2.6],
      ] as Vec2[])
        k.box(u, roof[1][0] * u + roof[1][2] + 0.03, -v, 0.3, 0.05, 0.22, 'slate:#4a4d50', 0, 0, -Math.atan(pitch))
    })
    return true
  },
}
export default range
