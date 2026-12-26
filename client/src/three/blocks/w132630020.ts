import type { Plane } from '../regional/homePlan'
import { bandsOf, brickFace, column, cornerHood, crest, eaves, onCourt, rect, slates, slope, whiteDoor } from '../regional/winstanleyParts'
import { low, store } from '../regional/winstanleyPlan'
import type { BuildingDetail } from './types'

// Winstanley Court, low end towards Cromwell Road: two storeys under a hipped roof, with a small
// store at the corner. Heights and hip come from the survey of 2019, the two doors from the mapped
// paths. No photograph was found, so windows, hoods and the use of the low part are an estimate
// after the rest of the court. See winstanleyParts.ts for the sources.
const { near, far, north, south: end, eaves: e, ridge } = low,
  mid = (near + far) / 2,
  pitch = (ridge - e) / (near - mid)
const court: Plane = [-pitch, 0, e + pitch * near],
  road: Plane = [pitch, 0, e - pitch * far],
  hip: Plane = [0, -pitch, e + pitch * end],
  deep = near - mid
const two = [0, 1],
  out = 0.35
const lean: Plane = [0.36, 0, 2.35 - 0.36 * store.far]

const house: BuildingDetail = {
  id: 'w132630020',
  name: 'Winstanley Court south-east end',
  partOf: 'w132630019',
  view: [2023.6, 46.6, 2018.4, 41.4, 3.2],
  mass(k, b) {
    onCourt(k, b, 'east', e, (bed) => {
      brickFace(bed, [near, north], [near, end], { under: e,
        bands: bandsOf(2), windows: [...column(1.8, 'T', two), ...column(4.9, 'T', two)] })
      const doors = [5.35, 9.5]
      brickFace(bed, [near, end], [far, end], {
        under: e,
        bands: bandsOf(2),
        windows: [...column(1.5, 'T', two), ...column(3.7, 'T', two), ...column(5.35, 'N', [1]), ...column(7.4, 'T', two), ...column(9.4, 'N', [1])],
        doors: doors.map((x) => ({ x, w: 0.95, top: 2.1 })),
        pipes: [6.4],
        detail: () => {
          for (const x of doors) {
            k.at(x, 0, 0, 0, () => whiteDoor(k, 0.95, 2.1))
            cornerHood(k, x - 0.75, x + 0.75, 2.78, 0.7)
          }
        },
      })
      brickFace(bed, [far, end], [far, north], {
        under: e,
        bands: bandsOf(2),
        behind: [[0, end - store.north]],
        windows: [...column(1.3, 'S', [1]), ...column(4.9, 'T', two)],
      })
      const v = north - 2.4
      slope(bed, [[mid, v], [near + out, v], [near + out, end + out], [mid, end - deep]], court, slates)
      slope(bed, [[far - out, v], [mid, v], [mid, end - deep], [far - out, end + out]], road, slates)
      slope(bed, [[far - out, end + out], [mid, end - deep], [near + out, end + out]], hip, slates)
      crest(bed, [mid, v], [mid, end - deep], ridge)
      for (const u of [near + out, far - out]) crest(bed, [u, end + out], [mid, end - deep], e - pitch * out, ridge)
      eaves(bed, [near, north], [near, end], e, pitch, [0, out])
      eaves(bed, [near, end], [far, end], e, pitch, [out, out])
      eaves(bed, [far, end], [far, north], e, pitch, [out, 0])

      // Low corner with a lean-to roof against the east wall.
      const { far: tip, north: back, south: face } = store
      brickFace(bed, [far, face], [tip, face], { under: [lean], bands: [] })
      brickFace(bed, [tip, face], [tip, back], {
        under: 2.35,
        bands: [],
        doors: [{ x: 1.2, w: 1.3, top: 2.05 }],
        detail: () => {
          k.box(1.2, 1.03, -0.07, 1.3, 2.04, 0.05, '#e4e3dd')
          for (let i = 0; i < 9; i++) for (const s of [-1, 1]) k.box(1.2 + s * 0.31, 0.25 + i * 0.2, -0.035, 0.5, 0.035, 0.03, '#cfcec8')
          k.box(1.2, 1.03, -0.036, 0.03, 2, 0.03, '#8d8f8e')
        },
      })
      brickFace(bed, [tip, back], [far, back], { under: [lean], bands: [] })
      slope(bed, rect(tip - 0.2, far, back - 0.15, face + 0.15), lean, slates)
      eaves(bed, [tip, face], [tip, back], 2.35, 0.36, [0.15, 0.15], 0.2)
    })
    return true
  },
}
export default house
