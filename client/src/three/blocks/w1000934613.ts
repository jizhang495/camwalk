import { tallBar, tallRoof } from '../regional/brackynFlats'
import { east } from '../regional/brackynPorches'
import type { BuildingDetail } from './types'

// The south half of the tall bar with a wing to the west, under one roof with
// w1000934611. The west court is on an older property listing. The corner porch
// beside w1000934614 is on two more. The survey has the wing and the south end
// about two metres north of the mapped outline. The model keeps to the outline.
// The south walls repeat the family.
const bar = tallRoof([0.12, 6.45], [0, 16.83], 'v', { hips: [0.774], verge: 0 })
const wing = tallRoof([-9.75, 3.28], [3.6, 10.37], 'u', { verge: [0.08, 0] })
const flats: BuildingDetail = {
  id: 'w1000934613',
  name: 'Brackyn Road flats, three-storey south wing',
  partOf: 'w1000934611',
  view: [1878, 1071.5, 1863.1, 1068.2, 4],
  wall: 'brick:#ad6049',
  roof: 'slate:#594f49',
  mass(k, b) {
    tallBar(k, b, {
      group: east,
      roofs: [bar, wing],
      sides: [
        {
          p: [0.12, 0],
          q: [6.45, 0],
          columns: [{ x: 3.1, lights: 2 }],
          eave: [0.28, 0.28],
          pipes: [0.3],
        },
        {
          p: [6.45, 0],
          q: [6.45, 16.83],
          columns: [
            { x: 8.66, lights: 2, from: 1 },
            { x: 12.3, lights: 2 },
            { x: 15.3, lights: 3, gablet: true },
          ],
          eave: [0.28, 0],
          pipes: [16.7],
        },
        {
          p: [0.12, 16.83],
          q: [0.12, 10.37],
          columns: [
            { x: 3.18, lights: 3, gablet: true },
            { x: 5.55, lights: 2 },
          ],
          eave: [0, -0.28],
          pipes: [0.98],
        },
        {
          p: [0.12, 10.37],
          q: [-9.75, 10.37],
          columns: [
            { x: 1.3, lights: 2 },
            { x: 6.35, lights: 3, gablet: true },
          ],
          eave: [-0.28, 0.08],
          pipes: [9.55],
        },
        { p: [-9.75, 10.37], q: [-9.75, 3.6], columns: [{ x: 1.85, lights: 1 }], gable: wing.planes },
        {
          p: [-9.75, 3.6],
          q: [0.12, 3.6],
          columns: [
            { x: 3.5, lights: 3, gablet: true },
            { x: 8.55, lights: 2 },
          ],
          eave: [0.08, -0.28],
          pipes: [0.32],
        },
        { p: [0.12, 3.6], q: [0.12, 0], columns: [{ x: 1.7, lights: 2 }], eave: [-0.28, 0.28] },
      ],
      porch: { side: 1, x: 7.68 },
      vents: [
        [1.5, 1.9],
        [5.2, 5.6],
        [-4.2, 8.2],
      ],
      aerial: [3.1, 12.2],
      paths: [
        [
          [8.1, 7.95],
          [19.6, 7.95],
          [19.6, 9.25],
          [8.1, 9.25],
        ],
      ],
      shrubs: [
        [-0.75, 15.2, 0.8],
        [-0.8, 14.2, 1],
        [-0.8, 13, 1.1, '#6b8a4c'],
        [-0.9, 11.6, 1.2, '#5c7a44'],
        [-2.4, 11.1, 1.1],
        [-3.9, 11.1, 0.8, '#6b8a4c'],
        [7.2, 12.4, 0.9, '#5c7a44'],
        [7.2, 14, 0.7],
        [3.2, -0.8, 0.9],
      ],
    })
    return true
  },
}
export default flats
