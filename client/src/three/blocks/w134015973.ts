import type { Vec2 } from '../../geo'
import { holes, pane, type Pane } from '../regional/cromwellShops'
import { coat, frameOn, onPlan, rake, slope, wall, type Plane } from '../regional/planBlocks'
import type { BuildingDetail } from './types'

// Long shed off the service road behind Mill Road. The mapped outline and the Environment Agency
// 1 m height survey flown on 11 December 2019 give its size, the gables and a pitch of 22 degrees.
// No photograph, address or name was found, so walls, doors, windows and roof sheets are an estimate.
const [wide, long] = [10.92, 41.6],
  E = 5.05,
  over = 0.15,
  half = wide / 2,
  P = 0.34,
  H = E + P * half
const brick = coat('brick:#8a6452'),
  boxes = 'brick:#bd9785',
  sheets = 'metal:#9aa5a1',
  dark = 'metal:#4c5557',
  dado = 2.4
const west: Plane = [P, 0, E],
  east: Plane = [-P, 0, E + P * wide]

const shed: BuildingDetail = {
  id: 'w134015973',
  name: 'Warehouse behind Mill Road',
  view: [2274.2, 733.4, 2276.4, 724.6, 2.8],
  mass(k, b) {
    onPlan(k, b, frameOn([2271.5, 723], [2282, 726]), E, (bed) => {
      const corners: Vec2[] = [[0, 0], [wide, 0], [wide, long], [0, long]]
      const windows = [4.2, 10.8, 17.4, 24, 30.6, 37.2].map((x): Pane => ({ x, w: 2.6, low: 2.9, h: 1.1, posts: [0.25, 0.5, 0.75], frame: '#59625f' }))
      const gate = { x: 4.4, w: 4, low: 0, top: 3.95, deep: 0.16 },
        door = { x: 8.6, w: 0.95, low: 0.04, top: 2.1, deep: 0.1 }
      corners.forEach((p, i) => {
        const gable = i % 2 === 0
        const under: Plane[] | number = gable ? [west, east].map(([a, c, d]): Plane => [a, c, d - 0.05]) : E - 0.05
        const north = i === 2
        const openings = !gable ? holes(windows) : north ? [door] : [gate, door]
        wall(bed, p, corners[(i + 1) % 4], {
          brick,
          under,
          openings,
          detail: (w) => {
            // Ribbed sheets above the brick.
            const step = 0.42,
              n = Math.round(w / step)
            const clear = (x: number, y: number) =>
              !openings.some((o) => Math.abs(x - o.x) < o.w / 2 + 0.12 && o.low - 0.12 < y && o.top + 0.1 > y)
            for (let j = 0; j < n; j++) {
              const x = (w * (j + 0.5)) / n,
                top = gable ? E + P * Math.min(x, w - x) - 0.12 : E - 0.1
              const cuts = openings.filter((o) => Math.abs(x - o.x) < o.w / 2 + 0.05)
              let from = dado
              const run = (to: number) => {
                if (to - from < 0.05) return
                k.box(x, (from + to) / 2, 0.02, w / n + 0.002, to - from, 0.05, sheets)
                k.box(x, (from + to) / 2, 0.055, 0.13, to - from, 0.03, sheets)
              }
              for (const o of cuts) {
                run(o.low - 0.04)
                from = Math.max(from, o.top + 0.04)
              }
              run(top)
            }
            if (clear(w / 2, dado)) k.box(w / 2, dado, 0.06, w, 0.1, 0.12, dark)
            else {
              k.box((gate.x - gate.w / 2) / 2, dado, 0.06, gate.x - gate.w / 2, 0.1, 0.12, dark)
              const from = gate.x + gate.w / 2
              k.box((from + w) / 2, dado, 0.06, w - from, 0.1, 0.12, dark)
            }
            if (gable) {
              k.box(door.x, 1.07, -0.08, 0.95, 2.06, 0.05, '#4c6670')
              k.box(door.x + 0.36, 1.05, -0.03, 0.04, 0.14, 0.05, 'metal:#b9bcbc')
              if (!north) {
                // Roller shutter between steel posts.
                k.box(gate.x, 1.95, -0.14, gate.w, 3.95, 0.04, '#7f8b8c')
                for (let y = 0.12; y < 3.9; y += 0.15) k.box(gate.x, y, -0.115, gate.w - 0.06, 0.09, 0.03, '#8d999a')
                for (const s of [-1, 1]) k.box(gate.x + s * (gate.w / 2 + 0.05), 1.98, 0.05, 0.16, 4, 0.16, dark)
                k.box(gate.x, 4.12, 0.14, gate.w + 0.3, 0.4, 0.32, '#7b8688')
                k.box(door.x, 2.6, 0.15, 0.3, 0.14, 0.2, '#dcdcd4')
              }
              const x0 = -over
              rake(k, [x0, E - P * over + 0.03], [w / 2, H + 0.03], 0.24, 0, over, dark)
              rake(k, [w / 2, H + 0.03], [w - x0, E - P * over + 0.03], 0.24, 0, over, dark)
            } else {
              for (const one of windows) pane(k, one)
              k.rod(0, E - 0.06, over + 0.03, w, E - 0.06, over + 0.03, 0.075, dark, 6)
              for (const x of [0.4, w / 2, w - 0.4]) k.cyl(x, E / 2 - 0.1, 0.13, 0.05, 0.05, E, dark, 8)
              for (let x = 0.12; x < w; x += 6.88) k.box(x, dado / 2 - 0.1, 0.05, 0.24, dado + 0.2, 0.1, boxes)
            }
          },
        })
      })
      const [a, z] = [-over, long + over]
      slope(bed, [[half, a], [half, z], [-over, z], [-over, a]], west, 'zinc:#7c8481')
      slope(bed, [[wide + over, a], [wide + over, z], [half, z], [half, a]], east, 'zinc:#7c8481')
      k.box(half, H + 0.02, -long / 2, 0.5, 0.05, long + 0.3, 'metal:#6d7573')
      // Pale sheets let light through the roof.
      for (const v of [5, 11.6, 18.2, 24.8, 31.4, 38]) {
        slope(bed, [[2.9, v - 0.5], [2.9, v + 0.5], [1, v + 0.5], [1, v - 0.5]], west, 'zinc:#c3cbc4', 0.035)
        slope(bed, [[wide - 1, v - 0.5], [wide - 1, v + 0.5], [wide - 2.9, v + 0.5], [wide - 2.9, v - 0.5]], east, 'zinc:#c3cbc4', 0.035)
      }
    })
    return true
  },
}
export default shed
