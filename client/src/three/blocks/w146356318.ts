import { coat } from '../regional/homeFinish'
import { lights, slope, stage, type P2 } from '../regional/laneStage'
import type { BuildingDetail } from './types'

// Long low range of Westminster College beside the car park on Pound Hill. Blank red
// brick to the car park, purple slates, coped gables, one square red stack.
// https://www.geograph.org.uk/photo/4434751 (18 April 2015), from the north
// An agent's aerial view of August 2025, looked at only: roof, stack, vents, notices
//
// Heights follow the Environment Agency 1 m survey. The garden side was not seen, so
// its windows are an estimate. What the notices say cannot be read.
//
// The frame runs along the blank wall from Pound Hill, with z towards the car park.
const red = coat('brick:#ab644c').tint,
  slate = coat('slate:#746a72').tint,
  coping = 'stone:#b8ab93',
  black = 'metal:#26282b'

const w = 21.37,
  back = -5.08,
  eaves = 2.45,
  ridge = 4.75,
  axis = back / 2
const tilt = (ridge - eaves) / -axis

const model: BuildingDetail = {
  id: 'w146356318',
  name: 'Westminster College range on Pound Hill',
  view: [-356.5, -776.5, -364, -770.9, 2.2],
  wall: red,
  roof: slate,
  eaves,
  mass(k, site) {
    stage(k, site, 1, 11, (s) => {
      s.wall({ a: [0, 0], b: [w, 0], top: eaves, tint: red }, (_, grade) => {
        k.at(-w / 2, 0, 0, 0, () => {
          // White notices, too small to read in the photographs
          for (const [x, wide, high] of [
            [15.9, 0.5, 0.3],
            [18.6, 0.55, 0.28],
            [19.4, 0.36, 0.26],
          ])
            k.box(x, grade(x - w / 2) + 1.55, 0.012, wide, high, 0.02, '#dcdcd6')
          // Shallow piers and a course on edge under the gutter
          for (const x of [0.24, 5.3, 10.6, 15.9 - 0.7, w - 0.24]) k.box(x, (s.foot + eaves - 0.2) / 2, 0.03, 0.46, eaves - 0.2 - s.foot, 0.06, red)
          k.box(w / 2, eaves - 0.1, 0.03, w, 0.16, 0.06, red)
          k.rod(0, eaves - 0.03, 0.17, w, eaves - 0.03, 0.17, 0.055, black, 6)
          for (const x of [7.9, w - 0.6]) k.rod(x, eaves - 0.05, 0.1, x, grade(x - w / 2), 0.06, 0.042, black, 6)
        })
      })
      const windows = [2.2, 5.6, 9, 12.4, 15.8, 19.1].map((x) => ({ x, y: 0.95, w: 1.2, h: 1.05 }))
      s.wall({ a: [w, back], b: [0, back], top: eaves, tint: red, holes: windows }, (l) => {
        for (const h of windows) {
          lights(k, { ...h, x: h.x - l / 2 }, 2, '#e4e1d6', { rows: 2, z: -0.07 })
          k.box(h.x - l / 2, h.y - 0.04, 0.03, h.w + 0.14, 0.08, 0.18, coping)
        }
        k.rod(-l / 2, eaves - 0.03, 0.17, l / 2, eaves - 0.03, 0.17, 0.055, black, 6)
      })
      const rake: P2[] = [
        [0, eaves + 0.2],
        [-axis, ridge + 0.24],
        [-back, eaves + 0.2],
      ]
      s.wall({ a: [0, back], b: [0, 0], top: rake, tint: red })
      s.wall({ a: [w, 0], b: [w, back], top: rake, tint: red })
      for (const x of [0.13, w - 0.13])
        for (const t of [-1, 1]) {
          const long = Math.hypot(axis, ridge - eaves)
          k.box(x, (eaves + ridge) / 2 + 0.1, axis + (t * -axis) / 2, 0.24, 0.24, long, red, t * Math.atan(tilt))
          k.box(x, (eaves + ridge) / 2 + 0.26, axis + (t * -axis) / 2, 0.36, 0.08, long + 0.12, coping, t * Math.atan(tilt))
          k.box(x, eaves + 0.06, axis - t * axis, 0.34, 0.24, 0.3, coping)
        }
      const e = 0.2
      const y = eaves - e * tilt
      slope(k, [[0.2, y, e], [w - 0.2, y, e], [w - 0.2, ridge, axis], [0.2, ridge, axis]], slate)
      slope(k, [[w - 0.2, y, back - e], [0.2, y, back - e], [0.2, ridge, axis], [w - 0.2, ridge, axis]], slate)
      k.rod(0.2, ridge + 0.02, axis, w - 0.2, ridge + 0.02, axis, 0.09, 'slate:#7d6a63', 6)
      // Stack low in the front slope
      const x = 12.6,
        z = -1.35
      k.box(x, 4.35, z, 0.5, 2.9, 0.62, red)
      k.box(x, 5.62, z, 0.58, 0.12, 0.7, red)
      k.box(x, 5.8, z, 0.5, 0.08, 0.62, '#7a6a5e')
      // Cowled vents
      for (const [u, v] of [
        [9.4, -1.9],
        [10.9, -1.95],
        [13.7, -2],
      ]) {
        const h = eaves - v * tilt
        k.box(u, h + 0.12, v, 0.22, 0.34, 0.2, '#3a3a3f')
        k.box(u, h + 0.3, v, 0.3, 0.04, 0.28, '#4a4a50')
      }
    })
    return true
  },
}
export default model
