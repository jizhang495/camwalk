import { tallBar, tallRoof } from '../regional/brackynFlats'
import { east } from '../regional/brackynPorches'
import type { BuildingDetail } from './types'

// Three storeys with a wing whose east gable closes the view down Brackyn Road.
// The photograph of 25 February 2020 shows that gable with one small window on
// each floor: https://www.geograph.org.uk/photo/6399007
// The west wall with the corner porch and the timber gablets follows an older
// property listing. The other walls repeat the family. See brackynFlats.ts.
const bar = tallRoof([0.12, 6.45], [16.83, 32.23], 'v', { hips: [undefined, 0.774], verge: 0 })
const wing = tallRoof([3.28, 16.27], [21.76, 28.25], 'u', { verge: [0, 0.08] })
const flats: BuildingDetail = {
  id: 'w1000934611',
  name: 'Brackyn Road flats',
  view: [1893.5, 1061, 1875.7, 1056.8, 5],
  wall: 'brick:#ad6049',
  roof: 'slate:#594f49',
  mass(k, b) {
    tallBar(k, b, {
      group: east,
      roofs: [bar, wing],
      sides: [
        {
          p: [6.45, 16.83],
          q: [6.45, 21.76],
          columns: [
            { x: 1.72, lights: 3, gablet: true },
            { x: 4.02, lights: 2 },
          ],
          eave: [0, -0.28],
        },
        {
          p: [6.45, 21.76],
          q: [16.27, 21.76],
          columns: [
            { x: 1.3, lights: 2 },
            { x: 6.35, lights: 3, gablet: true },
          ],
          eave: [-0.28, 0.08],
          pipes: [9.5],
        },
        { p: [16.27, 21.76], q: [16.27, 28.25], columns: [{ x: 1.85, lights: 1 }], gable: wing.planes },
        {
          p: [16.27, 28.25],
          q: [6.45, 28.25],
          columns: [
            { x: 3.5, lights: 3, gablet: true },
            { x: 8.5, lights: 2 },
          ],
          eave: [0.08, -0.28],
          pipes: [0.32],
        },
        { p: [6.45, 28.25], q: [6.45, 32.23], columns: [{ x: 2, lights: 2 }], eave: [-0.28, 0.28] },
        {
          p: [6.45, 32.23],
          q: [0.12, 32.23],
          columns: [{ x: 3.1, lights: 2 }],
          eave: [0.28, 0.28],
          pipes: [0.3],
        },
        {
          p: [0.12, 32.23],
          q: [0.12, 16.83],
          columns: [
            { x: 6.76, lights: 2, from: 1 },
            { x: 10.85, lights: 2 },
            { x: 14.1, lights: 3, gablet: true },
          ],
          eave: [0.28, 0],
        },
      ],
      porch: { side: 6, x: 5.78 },
      vents: [
        [5.1, 30.4],
        [9.2, 26.6],
        [1.3, 24.8],
      ],
      aerial: [3.4, 28.9],
      paths: [
        [
          [-1.6, 25],
          [-22.4, 24.4],
          [-22.4, 25.7],
          [-1.6, 26.3],
        ],
      ],
      shrubs: [
        [-0.75, 22.3, 1.5, '#4c6b3c'],
        [-0.6, 19.3, 0.6],
        [-0.7, 17.6, 0.85, '#6b8a4c'],
        [7.2, 18.2, 0.8],
        [7.3, 19.4, 1, '#5c7a44'],
        [12.4, 21, 0.9],
        [17, 27.2, 0.7, '#66824a'],
      ],
    })
    return true
  },
}
export default flats
