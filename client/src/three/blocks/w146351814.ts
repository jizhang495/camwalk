import {
  board,
  both,
  buff,
  course,
  crestOf,
  dark,
  mews,
  oriel,
  pane,
  portHole,
  portRoom,
  rainpipe,
  range,
  ridges,
  roofs,
  roofTile,
  type Hole,
  type P2,
} from '../regional/honeyMews'
import { levels, ports } from '../regional/honeyMewsPlan'
import type { BuildingDetail } from './types'

// Honey Hill Mews, the block of three storeys on Pound Hill: buff-orange brick under a
// shallow brown tile roof, dark frames and boxed oriels, a canted corner with a service
// door, and car ports to the mews.
// Agents' photographs, looked at only: rightmove.co.uk/properties/173691092 (added
//   25 March 2026), front; 159609680 (reduced 16 January 2026), corner and mews side
// Agent's photograph of the garden of School House (August 2025), south sides
//
// Openings of the front and the corner were read to about 0.15 m, those of the mews side
// and the south sides to about 0.5 m. Heights follow the Environment Agency 1 m survey.
// Date and architect were not found.
//
// The frame runs along the front to Pound Hill, with z towards the street.
const eaves = 8.3,
  tilt = 0.42
const p: P2[] = [
  [13.47, -7.95],
  [10.79, -8.19],
  [11.26, -11.1],
  [5.37, -12.21],
  [5.27, -11.72],
  [0.23, -12.7],
  [-1.68, -2.07],
  [0, 0],
  [12.25, 0],
]
const low: [number, number] = [eaves, tilt]
const main = range([p[7], p[8], p[0], [-0.56, -8.3], p[6]], [low, 'gable', low, low, low]),
  side = range([p[5], p[6], p[7], [3.2, 0], p[4]], [low, low, low, [9.4, tilt], 'gable']),
  // The range above the lane, w192246622, runs on into this block.
  back = range([[10.5, -6.4], p[2], p[3], [4.4, -6.7]], [[7.88, 0.52], 'open', [6.88, 0.52], 'open'])
const all = [main, side, back]

/** Three storeys of the same light. */
const floors = (x: number, w: number, skip = 3): Hole[] =>
  [
    { x, y: 1.06, w, h: 1.24 },
    { x, y: 3.78, w, h: 1.36 },
    { x, y: 6.58, w, h: 1.26 },
  ].filter((_, i) => i !== skip)

const model: BuildingDetail = {
  id: 'w146351814',
  name: 'Honey Hill Mews',
  view: [-352, -806, -339.8, -802, 4.6],
  wall: buff,
  roof: roofTile,
  eaves,
  mass(k, site) {
    mews(k, site, 7, levels.front, (s) => {
      // Front to Pound Hill
      const step = s.ground(6.2, 0.3)
      const entry = { x: 6.17, y: s.foot, w: 1.72, h: 2.32 - s.foot, deep: 0.42 }
      const lights = [...floors(5.65, 0.92, 0), ...floors(8.5, 0.88)],
        extra: Hole[] = [
          { x: 2.88, y: 1.06, w: 1.27, h: 1.2 },
          { x: 10.6, y: 3.85, w: 1.16, h: 1.42 },
        ]
      s.wall({ a: p[7], b: p[8], top: crestOf(all, p[7], p[8]), holes: [entry, ...lights, ...extra] }, (w, grade) => {
        lights.forEach((o, i) => pane(k, o, { net: (i * 2) % 4 }))
        extra.forEach((o, i) => pane(k, o, { net: 3 - i }))
        oriel(k, 2.88, 1.62, 2.58, eaves - 0.02, [
          [2.98, 5.08],
          [5.64, 7.84],
        ])
        oriel(k, 10.7, 1.5, 5.5, eaves - 0.02, [[5.86, 8.16]], { net: 2 })
        oriel(k, 10.66, 1.52, grade(10.66) - 0.12, 2.48, [[grade(10.66) + 0.36, 2.4]], { cap: true, net: 3 })
        course(k, 0.02, 2.02, 2.36)
        course(k, 3.72, w - 0.02, 2.36)
        // Shared door in its recess: frosted side light and a leaf with upright strips
        const z = -0.42,
          y = Math.max(step + 0.06, 0.16),
          top = 2.32
        k.box(6.17, (y + top) / 2, z - 0.02, 1.72, top - y, 0.03, 'glass:#46525a')
        for (const x of [5.35, 6.18, 6.99]) k.box(x, (y + top) / 2, z + 0.02, 0.09, top - y, 0.08, dark)
        for (const v of [y + 0.05, top - 0.05]) k.box(6.17, v, z + 0.02, 1.7, 0.1, 0.08, dark)
        for (let i = 1; i < 5; i++) k.box(6.18 + i * 0.16, (y + top) / 2, z + 0.02, 0.07, top - y - 0.1, 0.06, dark)
        k.box(6.32, 1.2, z + 0.1, 0.035, 0.5, 0.05, 'metal:#b5b8ba')
        k.box(6.17, y - 0.3, -0.21 + 0.13, 1.7, 0.6, 0.68, buff)
        k.box(6.17, y - 0.02, -0.08, 1.72, 0.05, 0.7, 'pavement:#a9a397')
        if (y - step > 0.12) k.box(6.17, step + (y - step) / 2 - 0.25, 0.42, 1.72, 0.5, 0.36, 'pavement:#a9a397')
        // Rail beside the step
        for (const t of [0.1, 0.62]) k.rod(7.2, step - 0.1, t, 7.2, step + 1.05, t, 0.02, dark, 6)
        for (const t of [0.24, 0.36, 0.48]) k.rod(7.2, step + 0.12, t, 7.2, step + 1.03, t, 0.009, dark, 4)
        for (const v of [0.12, 1.04]) k.rod(7.2, step + v, 0.08, 7.2, step + v, 0.64, 0.018, dark, 6)
        // Name of the mews beside the corner. The numbers below it cannot be read.
        k.box(0.86, 1.62, 0.012, 1.42, 0.2, 0.024, '#17191b')
        k.sign(0.86, 1.62, 0.026, 1.36, 0.17, 'HONEY HILL MEWS', '#17191b', '#eceae4', 0, { font: 'Arial', weight: 700, height: 0.62, border: false, pixelsPerMetre: 600 })
        k.box(0.86, 1.43, 0.01, 0.44, 0.13, 0.02, '#17191b')
        k.box(3.72, 2.18, 0.03, 0.2, 0.12, 0.06, '#c9b58c')
        rainpipe(k, 4.47, eaves - 0.1, grade(4.47) - 0.05)
        rainpipe(k, w - 0.28, eaves - 0.1, grade(w - 0.28) - 0.05)
      })
      // Canted corner
      s.wall({ a: p[6], b: p[7], top: crestOf(all, p[6], p[7]), holes: floors(1.45, 1.44, 0) }, (w, grade) => {
        floors(1.45, 1.44, 0).forEach((o, i) => pane(k, o, { net: i }))
        const g = grade(1.45) + 0.03
        k.box(1.45, (g + 2.36) / 2, 0.005, 1.5, 2.36 - g, 0.05, dark)
        for (const t of both) k.box(1.45 + t * 0.355, (g + 2.3) / 2, 0.02, 0.69, 2.24 - g, 0.05, board)
        k.rod(1.5, g + 0.95, 0.07, 1.5, g + 1.2, 0.07, 0.013, 'metal:#b5b8ba', 5)
        k.box(1.45, g - 0.08, 0.06, 1.6, 0.16, 0.22, 'portland:#a9a499')
        course(k, 0.02, w - 0.02, 2.42)
      })
      // Mews side, with the car ports
      const own = ports.filter(({ id }) => id === site.id),
        windows = [...floors(3.1, 1.2, 0), ...floors(6.22, 0.7, 0), ...floors(7.65, 1.15, 0)],
        road = s.ground(-1, -8)
      s.wall({ a: p[5], b: p[6], top: crestOf(all, p[5], p[6]), holes: [...windows, ...own.map((o) => portHole(o, road, s.foot))] }, (w, grade) => {
        windows.forEach((o, i) => pane(k, o, { net: i % 4, lights: o.w > 1 ? 2 : 1 }))
        for (const o of own) portRoom(k, { ...o, ceiling: o.ceiling + road - grade((o.from + o.to) / 2) }, s.foot, (x) => grade(x))
        rainpipe(k, 0.18, eaves - 0.1, grade(0.2) - 0.05)
        rainpipe(k, 6.86, eaves - 0.1, grade(6.86) - 0.05)
        rainpipe(k, w - 0.16, eaves - 0.1, grade(w - 0.2) - 0.05)
        k.box(7, 2.72 + road, 0.08, 0.2, 0.12, 0.14, '#1d1f21')
      })
      // Half gable to the south-east, and the small sides to the court above the lane
      s.wall({ a: p[4], b: p[5], top: crestOf(all, p[4], p[5]) })
      s.wall({ a: p[3], b: p[4], top: crestOf(all, p[3], p[4]) })
      s.wall({ a: p[8], b: p[0], top: crestOf(all, p[8], p[0]) })
      const slim = floors(1.7, 0.72)
      s.wall({ a: p[0], b: p[1], top: crestOf(all, p[0], p[1]), holes: slim }, (_, grade) => {
        slim.forEach((o, i) => pane(k, o, { lights: 1, net: i % 2 ? 0 : 2 }))
        rainpipe(k, 0.3, eaves - 0.1, grade(0.3) - 0.05)
      })
      const court: Hole[] = [
        { x: 1.35, y: 1.3, w: 1.05, h: 1.35 },
        { x: 1.35, y: 4.2, w: 1.05, h: 1.5 },
      ]
      s.wall({ a: p[1], b: p[2], top: crestOf(all, p[1], p[2]), holes: court }, () => court.forEach((o) => pane(k, o, { net: 1 })))
      // Walls that rise above the lower roof at the back
      s.wall({ a: [10.79, -8.05], b: [4.7, -8.2], from: 6.4, top: crestOf(all, [10.79, -8.05], [4.7, -8.2]) })
      s.wall({ a: [4.65, -8.15], b: p[4], from: 6.4, top: crestOf([side], [4.65, -8.15], p[4]) })
      roofs(k, all)
      ridges(k, all, [
        [[2.8, -4.05], [12.95, -4.05]],
        [[4.26, -12.15], [2.8, -4.05]],
        // The canted corner has its own small slope between two hips
        [[2.8, -4.05], [1.36, -2.85]],
        [[1.36, -2.85], p[7]],
        [[1.36, -2.85], p[6]],
      ])
      for (const [x, z] of [
        [3.6, -5.2],
        [9.2, -5.4],
      ]) {
        const y = 10 - (-z - 4.05) * tilt
        k.cyl(x, y + 0.15, z, 0.07, 0.07, 0.42, dark, 8)
        k.cyl(x, y + 0.4, z, 0.1, 0.1, 0.08, dark, 8)
      }
    })
    return true
  },
}
export default model
