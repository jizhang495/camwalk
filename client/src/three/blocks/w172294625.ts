import { avenue, stack, tiles } from './cavendishAvenue'
import { inPlan, paintRoofs, pitched, placeOn } from '../regional/vineryWork'
import type { BuildingDetail } from './types'

// Cambridge City Council 11/0262/FUL, 18 May 2011, §§1.1–1.2 and site plan.
// The pair on the west is set five metres further back, confirming this
// four-house row. Use the existing stepped outline for the rear additions.
const eaves = 6.05
const main = pitched({ ...tiles, u: [0, 33.06], v: [0, 7.2], along: 'u', eaves, ridge: 8.2, hips: [0.8, 0.8] })
const west = pitched({ ...tiles, u: [2.68, 8.22], v: [-0.14, 7.2], along: 'v', eaves, ridge: 7.99 })
const east = pitched({ ...tiles, u: [24.84, 30.38], v: [-0.14, 3.6], along: 'v', eaves, ridge: 7.99 })
const centre = pitched({ ...tiles, u: [16.32, 26.24], v: [3.6, 11.34], along: 'v', eaves, ridge: 7.55 })
const rear = pitched({ ...tiles, u: [26.24, 33.06], v: [3.6, 12.38], along: 'v', eaves, ridge: 7.61 })
const garden = pitched({
  ...tiles,
  cover: 'plain:#755149',
  u: [19.35, 26.24],
  v: [11.34, 14.92],
  along: 'v',
  eaves: 2.72,
  ridge: 3.94,
})
const side = pitched({ ...tiles, u: [33.06, 35.66], v: [6.47, 12.38], along: 'u', eaves: 2.85, ridge: 3.98 })

export default {
  id: 'w172294625',
  name: 'Gabled terrace on Cavendish Avenue',
  view: [2080.4, 2053.56, 2078.3, 2041.75, 3.3],
  wall: 'plaster:#e7dec8',
  roof: 'slate:#795445',
  eaves,
  roofRise: 2.15,
  mass(k, site) {
    const place = placeOn(k, site, site.points[0], site.points[1])
    inPlan(k, place, () => {
      const face = avenue(k, place, 'render:#e8e0c9', '#f3efe5')
      paintRoofs(k, place, [main, west, east, centre, rear, garden, side], 0.077)

      // Short returns bring the two end gables slightly forward.
      face(
        [0, 0],
        [2.68, 0],
        main,
        [
          [1.51, 1.18, 1.05, 2.31, 2],
          [1.48, 1.05, 4.01, 5.26, 2],
        ],
        'eaves',
        [0.26]
      )
      face([2.68, 0], [2.68, -0.14], west, [], 'none')
      face(
        [2.68, -0.14],
        [8.22, -0.14],
        west,
        [
          [1.98, 2.66, 0.74, 2.39, 4, 'top'],
          [4.46, 1.09, 'hood', '#3d5454'],
          [1.98, 2.09, 3.82, 5.38, 3, 'top'],
          [4.46, 0.89, 4.09, 5.31, 2],
        ],
        'gable'
      )
      face([8.22, -0.14], [8.22, 0], west, [], 'none')
      face(
        [8.22, 0],
        [24.84, 0],
        main,
        [
          [1.3, 1.06, 'fanlight', '#663f38'],
          [4.57, 2.46, 0.82, 2.36, 4, 'top'],
          [7.09, 1.17, 1.03, 2.31, 2],
          [1.3, 1.06, 4.04, 5.31, 2],
          [4.57, 2.11, 3.86, 5.31, 3, 'top'],
          [7.09, 1.19, 3.96, 5.31, 2],
          [9.61, 1.22, 1.04, 2.31, 2],
          [12.15, 2.55, 0.79, 2.36, 3],
          [15.38, 1.1, 'hood', '#345167'],
          [9.61, 1.16, 3.96, 5.31, 2],
          [12.15, 2.13, 3.84, 5.31, 3],
          [15.38, 1.09, 4.08, 5.31, 2],
        ],
        'eaves',
        [0.16, 8.31, 16.46]
      )
      face([24.84, 0], [24.84, -0.14], east, [], 'none')
      face(
        [24.84, -0.14],
        [30.38, -0.14],
        east,
        [
          [1.09, 1.13, 'fanlight', '#557060'],
          [3.6, 2.68, 0.76, 2.39, 4],
          [1.09, 0.91, 4.08, 5.31, 2],
          [3.6, 2.06, 3.82, 5.38, 3],
        ],
        'gable'
      )
      face([30.38, -0.14], [30.38, 0], east, [], 'none')
      face(
        [30.38, 0],
        [33.06, 0],
        main,
        [
          [1.1, 1.29, 0.93, 2.36, 2],
          [1.1, 1.11, 3.97, 5.31, 2],
        ],
        'eaves',
        [2.42]
      )

      // Two deep eastern ranges have different ridges. Carry their tall
      // walls down behind the lower roofs where the plan turns a corner.
      face([33.06, 0], [33.06, 6.47], main, [
        [2.11, 1.26, 0.95, 2.31, 2],
        [4.93, 0.86, 4.12, 5.26, 1],
      ])
      face([33.06, 6.47], [33.06, 12.38], rear, [[2.83, 1.37, 4.31, 5.35, 2]])
      face([33.06, 6.47], [35.66, 6.47], side, [[1.33, 1.03, 'back', '#5a5446']])
      face([35.66, 6.47], [35.66, 12.38], side, [[2.19, 1.98, 1.04, 2.29, 3]], 'gable')
      face([35.66, 12.38], [33.06, 12.38], side, [[1.26, 1.57, 0.87, 2.28, 2]])
      face(
        [33.06, 12.38],
        [26.24, 12.38],
        rear,
        [
          [1.49, 1.82, 1.03, 2.36, 3],
          [4.47, 3.16, 0.16, 2.32, 4, 'plain'],
          [1.49, 1.25, 4.09, 5.24, 2],
          [4.47, 2.16, 3.82, 5.28, 3],
        ],
        'gable'
      )
      face([26.24, 12.38], [26.24, 11.34], rear)
      face([26.24, 12.38], [26.24, 14.92], garden, [[1.15, 0.98, 1.2, 2.19, 2]])
      face(
        [26.24, 14.92],
        [19.35, 14.92],
        garden,
        [
          [2.12, 3.15, 0.15, 2.33, 4, 'plain'],
          [5.27, 1.86, 0.87, 2.32, 3],
        ],
        'gable'
      )
      face([19.35, 14.92], [19.35, 11.34], garden, [[1.83, 0.95, 'back', '#585e5c']])
      face(
        [26.24, 11.34],
        [16.32, 11.34],
        centre,
        [
          [1.8, 1.65, 4.17, 5.37, 2],
          [5.11, 2.18, 4.15, 5.42, 3],
          [8.42, 1.24, 4.08, 5.35, 2],
          [8.42, 1.85, 0.87, 2.28, 3],
        ],
        'gable'
      )
      face(
        [16.32, 11.34],
        [16.32, 7.2],
        centre,
        [
          [1.53, 1.18, 1.23, 2.31, 2],
          [2.78, 0.83, 4.32, 5.3, 1],
        ],
        'eaves',
        [0.25]
      )
      face(
        [16.32, 7.2],
        [8.22, 7.2],
        main,
        [
          [1.32, 1.32, 1.06, 2.3, 2],
          [4.37, 2.55, 0.16, 2.29, 3, 'plain'],
          [6.91, 0.98, 'back', '#ebe5d9'],
          [1.32, 1.23, 4.07, 5.26, 2],
          [4.37, 1.82, 3.91, 5.31, 3],
          [6.91, 0.81, 4.38, 5.27, 1],
        ],
        'eaves',
        [7.89]
      )
      face(
        [8.22, 7.2],
        [2.68, 7.2],
        west,
        [
          [1.3, 1.56, 1.07, 2.28, 2],
          [3.81, 2.29, 0.17, 2.31, 3, 'plain'],
          [1.3, 1.11, 4.11, 5.28, 2],
          [3.81, 1.87, 3.86, 5.31, 3],
        ],
        'gable'
      )
      face([2.68, 7.2], [0, 7.2], main, [
        [1.45, 1.09, 1.02, 2.3, 2],
        [1.45, 1.13, 4.02, 5.31, 2],
      ])
      face(
        [0, 7.2],
        [0, 0],
        main,
        [
          [1.62, 0.97, 'back', '#5c675e'],
          [4.66, 1.27, 0.95, 2.28, 2],
          [3.12, 1.15, 4.07, 5.26, 2],
        ],
        'eaves',
        [0.21]
      )
      for (const u of [8.22, 16.53, 24.84]) stack(k, u, 3.6, 8.88)
    })
    return true
  },
} satisfies BuildingDetail
