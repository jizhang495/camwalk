import { tallBar, tallRoof } from '../regional/brackynFlats'
import { west } from '../regional/brackynPorches'
import type { BuildingDetail } from './types'

// Three storeys with a wing to the east, beside Corrie Road. A property listing
// shows the corner porch and the windows above it:
// https://www.rightmove.co.uk/properties/87907959 (looked at, not used)
// The rest of the walls repeats the group at the end of Brackyn Road.
const bar = tallRoof([0, 6.37], [0, 16.4], 'v', { hips: [undefined, 0.769], verge: [0.08, 0] })
const wing = tallRoof([3.185, 15.82], [5.32, 12.65], 'u', { verge: [0, 0.08] })
const flats: BuildingDetail = {
  id: 'w1000934605',
  name: 'Red-brick flats on Corrie Road',
  view: [1808.8, 1022.6, 1822.6, 1025, 4],
  wall: 'brick:#ad6049',
  roof: 'slate:#594f49',
  mass(k, b) {
    tallBar(k, b, {
      group: west,
      roofs: [bar, wing],
      sides: [
        { p: [0, 0], q: [6.37, 0], columns: [{ x: 1.85, lights: 1 }], gable: bar.planes.slice(0, 2) },
        {
          p: [6.37, 0],
          q: [6.37, 5.32],
          columns: [
            { x: 1.75, lights: 3, gablet: true },
            { x: 4.3, lights: 2 },
          ],
          eave: [0.08, -0.28],
          pipes: [0.3],
        },
        {
          p: [6.37, 5.32],
          q: [15.82, 5.32],
          columns: [
            { x: 1.3, lights: 2 },
            { x: 6.05, lights: 3, gablet: true },
          ],
          eave: [-0.28, 0.08],
          pipes: [9.12],
        },
        { p: [15.82, 5.32], q: [15.82, 12.65], columns: [{ x: 1.85, lights: 1 }], gable: wing.planes },
        {
          p: [15.82, 12.65],
          q: [6.37, 12.65],
          columns: [
            { x: 3.45, lights: 3, gablet: true },
            { x: 8.15, lights: 2 },
          ],
          eave: [0.08, -0.28],
          pipes: [0.32],
        },
        { p: [6.37, 12.65], q: [6.37, 16.4], columns: [{ x: 1.9, lights: 2 }], eave: [-0.28, 0.28] },
        {
          p: [6.37, 16.4],
          q: [0, 16.4],
          columns: [{ x: 3.15, lights: 2 }],
          eave: [0.28, 0.28],
          pipes: [0.3],
        },
        {
          p: [0, 16.4],
          q: [0, 0],
          columns: [
            { x: 8.16, lights: 2, from: 1 },
            { x: 12.25, lights: 2 },
            { x: 14.7, lights: 3, gablet: true },
          ],
          eave: [0.28, 0.08],
          pipes: [16.1],
        },
      ],
      porch: { side: 7, x: 7.2 },
      vents: [
        [1.4, 6.8],
        [1.4, 8.1],
        [10.4, 10.9],
      ],
      aerial: [3.3, 14],
      paths: [
        [
          [-1.6, 7.6],
          [-10.6, 7.3],
          [-10.6, 8.7],
          [-1.6, 9],
        ],
      ],
      shrubs: [
        [-0.7, 3.4, 0.8],
        [-0.7, 1.4, 0.65, '#6b8a4c'],
        [7.1, 2.2, 0.9],
        [10.4, 4.6, 0.8, '#66824a'],
      ],
    })
    return true
  },
}
export default flats
