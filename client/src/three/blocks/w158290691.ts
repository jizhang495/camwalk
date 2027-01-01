import { climber } from '../climber'
import type { Kit } from '../kit'
import { facing } from '../regional/castleHillParts'
import { archBand, pane, type Hole } from '../regional/groveParts'
import { creeper } from '../regional/libraryParts'
import { sheet, type P3 } from '../regional/placeParts'
import type { BuildingDetail } from './types'

// Westfield House, a villa of about 1863 in the Huntingdon Road study and of 1883
// in the conservation appraisal. The Lutheran college has used it since 1962.
// Front: https://www.waymarking.com/waymarks/WMAP2X_Evangelical_Lutheran_Church_of_England_28_Huntingdon_Road_Cambridge_Cambridgeshire_UK
//   30 January 2011, and Wikimedia Commons, "Westfield House - exterior". Grey brick
//   with red courses, brown tiles with a red ridge, red joinery at the eaves, a
//   broad gable at the right, two small ones, tall red stacks, a pointed dark red
//   door between two lancets and stone windows on the ground floor.
// N Chadwick, 24 September 2019, https://www.geograph.org.uk/photo/6674891
// The climber wraps the corner and hangs to different lengths on the east
// wall. Its spread, the side canopy and the rear elevations are estimates.
// Walls, roofs and white windows: regional/streets/w108508527.ts.
const stone = 'stone:#d8cbb0',
  red = 'brick:#97543f',
  glass = 'glass:#39444d',
  maroon = '#6b2a2c'

/** A pointed or flat stone window: dark lights between flat stone bars. */
function stoneWindow(k: Kit, x: number, y: number, w: number, h: number, lights: number) {
  pane(k, x - w / 2 - 0.16, x + w / 2 + 0.16, y - 0.14, y + h + 0.2, 0.03, stone)
  const pitch = w / lights
  for (let i = 0; i < lights; i++) lancet(k, x - w / 2 + (i + 0.5) * pitch, y, pitch - 0.13, h, 0.045)
  k.box(x, y - 0.16, 0.08, w + 0.46, 0.12, 0.2, stone)
}
/** Dark light with a pointed head. */
function lancet(k: Kit, x: number, y: number, w: number, h: number, z: number, finish = glass) {
  const spring = y + h - w * 0.8,
    half = w / 2
  const points: P3[] = [
    [x - half, y, z],
    [x + half, y, z],
    [x + half, spring, z],
    [x + half * 0.62, spring + w * 0.48, z],
    [x, y + h, z],
    [x - half * 0.62, spring + w * 0.48, z],
    [x - half, spring, z],
  ]
  sheet(k, points, finish)
}

export default {
  id: 'w158290691',
  name: 'Westfield House',
  view: [-592.7, -1234.5, -586.95, -1241.35, 4],
  extra(k, { points: P }) {
    facing(k, P[7], P[0], (w) => {
      const u = (d: number) => d - w / 2
      // Red arches over the three white windows upstairs.
      for (const [x, wide] of [
        [2.9, 1.65],
        [7.35, 1.05],
        [11.7, 1.65],
      ]) {
        const hole: Hole = { x: u(x), w: wide + 0.1, y: 5.15, h: 1.5, rise: 0.15 }
        archBand(k, hole, 0.21, red, 0.03)
      }
      stoneWindow(k, u(11.7), 1.05, 2.05, 1.6, 3)
      stoneWindow(k, u(2.9), 1.05, 2.5, 1.45, 4)
      // Tiled pent roof over the window at the left.
      const [l, r] = [u(0.9), u(4.9)]
      sheet(
        k,
        [
          [l, 2.72, 0.55],
          [r, 2.72, 0.55],
          [r, 3.35, 0.02],
          [l, 3.35, 0.02],
        ],
        'agedClay:#6b5141'
      )
      k.box((l + r) / 2, 2.69, 0.52, r - l, 0.1, 0.08, maroon)
      for (const x of [l + 0.1, r - 0.1]) k.box(x, 2.68, 0.27, 0.1, 0.12, 0.5, maroon)
      // Door in a stone frame, and its lancets.
      const x = u(7.35)
      lancet(k, x, -0.1, 1.55, 3.0, 0.03, stone)
      lancet(k, x, -0.1, 1.15, 2.72, 0.05, maroon)
      pane(k, x - 0.02, x + 0.02, 0.05, 2.4, 0.06, '#3f1718')
      for (const y of [0.6, 1.7]) pane(k, x - 0.5, x + 0.5, y, y + 0.05, 0.06, '#2b2a2a')
      k.box(x, -0.02, 0.32, 1.7, 0.16, 0.64, stone)
      for (const s of [-1, 1]) {
        lancet(k, x + s * 1.3, 0.95, 0.62, 1.55, 0.03, stone)
        lancet(k, x + s * 1.3, 1.05, 0.38, 1.33, 0.045)
      }
      const green = ['#548030', '#6b8b39', '#749a45']
      creeper(k, [u(12.95), u(14.5)], [0.1, 4.97], 205, green, { size: 0.72, patch: 1 })
      creeper(k, [u(10.35), u(14.5)], [3.05, 4.95], 253, green, { size: 0.7, patch: 1 })
      climber(k, [
        [u(13.87), 0.1],
        [u(13.63), 2.6],
        [u(14.07), 4.1],
        [u(11.56), 3.91],
        [u(10.8), 3.49],
      ])
    })
    facing(k, P[0], P[1], (w) => {
      k.at(-w / 2, 0, 0, 0, () => {
        // A pent over the first side window, under the edge of the ivy.
        sheet(
          k,
          [
            [9.15, 2.94, 0.58],
            [11.91, 2.94, 0.58],
            [11.91, 3.45, 0],
            [9.15, 3.45, 0],
          ],
          'agedClay:#635043'
        )
        k.box(10.53, 2.92, 0.57, 2.81, 0.1, 0.1, '#543a32')
        for (const x of [9.44, 11.62]) k.box(x, 2.86, 0.26, 0.09, 0.19, 0.5, maroon)
        const green = ['#52712f', '#658039', '#617c35']
        creeper(k, [0, 9.9], [3.29, 5.03], 510, green, { size: 0.75, patch: 1 })
        creeper(k, [-0.19, 1.42], [0.06, 4.88], 180, green, { size: 0.76, patch: 1 })
        climber(k, [
          [0.17, 0.06],
          [0.22, 2.6],
          [0.09, 4.0],
          [3, 3.48],
          [6.6, 3.83],
          [9.6, 3.57],
        ])
        climber(k, [
          [0.3, 4.18],
          [1.74, 3.69],
          [3.1, 3.95],
          [4.7, 3.76],
          [7.9, 4.05],
          [9.69, 3.42],
        ])
        for (const [x, low] of [
          [0.92, 1.2],
          [1.7, 1.48],
          [2.56, 2.3],
          [4.74, 2.8],
          [5.36, 1.83],
          [7.65, 2.34],
          [8.26, 1.19],
        ]) {
          climber(k, [
            [x, 3.7],
            [x + 0.17, (3.7 + low) / 2],
            [x - 0.03, low],
          ])
        }
      })
    })
  },
} satisfies BuildingDetail
