import type { BuildingDetail } from './types'
import type { Kit } from '../kit'
import { flatRoof } from '../regional/bandedWall'
import { walls, threshold } from '../regional/placeParts'
import { panel } from '../wallPanel'

// The cycle parking symbol in the September 2025 wayfinding plan is on
// these three short ranges. The EA returns peak at 20.4 m OD in each row.
// https://docs.planning.org.uk/20250911/179/T29OQ3DXK1I00/2pryx5dt98mm2eyo.pdf#page=5
// https://environment.data.gov.uk/dataset/9ba4d5ac-d596-445a-9056-dae3ddec0178
const eaves = 3.17,
  steel = 'metal:#556068',
  zinc = 'metal:#a2adb4',
  dark = 'matte:#363d40'

/** A screened bay and double gate set within its outer frame. */
function screen(k: Kit, x: number, width: number, step: number, gate: boolean) {
  const head = 2.88
  k.at(x, 0, 0, 0, () => {
    const low = step + 0.08
    const centre = (low + head) / 2
    const gap = width - 0.17
    const height = head - low
    for (const s of [-1, 1]) k.box(s * (width / 2 - 0.042), centre, 0.06, 0.084, height + 0.16, 0.149, steel)
    k.box(0, low, 0.047, gap, 0.097, 0.133, steel)
    k.box(0, head, 0.044, gap, 0.086, 0.129, steel)
    const count = Math.ceil(gap / 0.21)
    for (let j = 0; j < count; j++) {
      const u = ((j + 0.5 - count / 2) * gap) / count
      panel(
        k,
        u,
        centre,
        0.042,
        gap / count - 0.042,
        height - 0.08,
        j % 3 === 1 ? 'matte:#837264' : 'matte:#74695e'
      )
    }
    if (!gate) return
    for (const s of [-1, 1]) {
      k.box(s * 0.962, centre, 0.079, 0.079, height, 0.124, zinc)
      k.box(s * 0.048, centre, 0.065, 0.059, height, 0.112, steel)
      for (const y of [low + 0.16, head - 0.17]) k.box(s * 0.505, y, 0.073, 0.835, 0.074, 0.075, zinc)
    }
    k.box(0.16, low + 1.02, 0.082, 0.179, 0.28, 0.068, steel)
    k.box(0.154, low + 1.024, 0.144, 0.042, 0.19, 0.083, zinc)
    k.box(0, step, 0.057, 2.07, 0.11, 0.294, 'stone:#aaa9a6')
  })
}

export default {
  id: 'w164348316',
  name: 'Forster Court, stepped cycle shelters',
  partOf: 'w164348339',
  view: [-1909.457, -530.71, -1908.144, -542.86, 2.02],
  eaves,
  roofRise: 0,
  wall: dark,
  roof: zinc,
  mass(k, site) {
    flatRoof(k, site.points, eaves - 0.075, zinc)
    walls(k, site, eaves, (face, base, i) => {
      const top = eaves - 0.11
      k.box(0, (top + base) / 2, -0.074, face.w + 0.015, top - base, 0.148, dark)
      k.box(0, eaves - 0.085, -0.053, face.w + 0.14, 0.17, 0.263, steel)
      k.box(0, 2.932, 0.056, face.w + 0.12, 0.078, 0.178, zinc)
      const count = i === 5 ? 5 : i === 7 ? 4 : i === 6 ? 3 : 1
      const bay = face.w / count
      for (let j = 0; j < count; j++) {
        const x = (j - (count - 1) / 2) * bay
        const gate = i === 6
        const step = threshold(k, site, face, x)
        // The retaining base follows the slope on the outside of the court.
        const foot = gate ? step : Math.max(0.33, step + 0.17)
        k.box(x, (foot + base) / 2, -0.028, bay, foot - base, 0.111, 'stone:#aaa598')
        screen(k, x, bay, foot, gate)
      }
      if (i === 6) {
        // The three runs terminate in succession at the stepped east wall.
        const lengths = [14.42, 12.78, 10.95]
        lengths.forEach((length, j) => {
          const x = [-4.32, 0.39, 4.72][j]
          const spacing = j === 2 ? 0.89 : 1.07
          for (const d of [-2, -1, 0, 1, 2])
            k.box(x + d * spacing, eaves - 0.043, -length / 2, 0.067, 0.077, length, steel)
        })
      }
    })
    return true
  },
} satisfies BuildingDetail
