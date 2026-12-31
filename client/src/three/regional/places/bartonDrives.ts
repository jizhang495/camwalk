import type { Vec2 } from '../../../geo'
import { rigid, type Kit } from '../../kit'
import type { Place } from '../placePainters'
import { boardFence, pave, shrub } from '../placeParts'
import { thicket } from '../ruralParts'
import plan, { at97, pots, table, tableYaw } from './plans/bartonDrives'

// The gravel drive at 97, the two short approaches to the forecourt at
// 107 and the strip beside the low garage at 111.
const drives: Vec2[][] = [
  // 97. Gravel leads around the planted island and up to the porch.
  [
    at97(3.17, -6.72),
    at97(8.04, -6.72),
    at97(8.19, -3.88),
    at97(11.34, -3.12),
    at97(12.09, 0.32),
    at97(10.03, 2.17),
    at97(7.37, 3.45),
    at97(6.08, 4.88),
    at97(6.08, 5.77),
    at97(4.81, 5.77),
    at97(4.81, 0),
    at97(3.74, -0.73),
  ],
  [
    [-1399.7, 649.97],
    [-1405.46, 648.06],
    [-1404.41, 647.09],
    [-1403.02, 644.33],
    [-1399.35, 645.57],
  ],
  [
    [-1416.54, 644.44],
    [-1423.14, 642.23],
    [-1422.18, 638.01],
    [-1418.23, 639.32],
    [-1418.22, 642.21],
  ],
  [
    [-1447.89, 629.62],
    [-1451.07, 628.44],
    [-1449.95, 643.12],
    [-1446.88, 642.96],
  ],
]

// Low planting behind the hedge, around the tree stems in the gravel
// and beside the front wall. The exact species and spread are estimates.
const borders = [
  // Spread of bushes below the two small lights and either side of
  // the garden doors. Leave the paths to the door and garage clear.
  ...[
    [2.38, -2.19, 1.69],
    [2.56, -1.11, 1.28],
    [1.92, -3.99, 1.72],
    [6.73, 5.09, 1.41],
    [7.58, 4.69, 0.89],
    [8.24, 4.95, 0.93],
    [9.13, 5.18, 1.31],
    [9.91, 5.03, 0.79],
    [8.82, -5.36, 2.12],
    [9.81, -4.61, 1.83],
    [12.48, 0.69, 0.82],
    [13.33, 0.92, 1.16],
    [13.98, 1.57, 1.48],
    [0.41, 15.51, 1.18],
    [1.42, 15.42, 0.81],
    [2.27, 15.53, 1.01],
    [5.92, 15.53, 1.1],
    [6.98, 15.59, 0.82],
    [7.82, 15.79, 1.26],
    [9.04, 16.03, 1.49],
    [10.07, 15.79, 1.32],
    [10.82, 17.41, 1.92],
    [11.51, 18.83, 1.71],
    [11.31, 20.66, 1.99],
    [12.46, 22.04, 1.66],
    [11.32, 23.23, 1.84],
    [-1.85, 18.22, 1.65],
    [-1.82, 19.4, 1.29],
    [-2.41, 21.16, 1.81],
    [-2.37, 22.72, 1.89],
    [-2.89, 24.56, 2.37],
    [-3.17, 26.74, 2.15],
    [-3.72, 28.46, 2.41],
    [-3.86, 30.18, 1.97],
    [11.78, 25.27, 2.13],
    [11.23, 26.86, 1.79],
    [10.94, 28.51, 2.01],
    [11.06, 30.43, 2.48],
  ].map(([u, d, size]) => [...at97(u, d), size]),
  [-1405.45, 646.86, 0.92],
  [-1407.17, 646.28, 1.02],
  [-1408.42, 645.93, 0.74],
  [-1413.14, 644.41, 0.93],
  [-1414.38, 643.95, 1.11],
  [-1415.92, 643.45, 1.24],
  [-1417.24, 642.96, 1.49],
  [-1417.42, 641.81, 1.69],
  [-1416.89, 644.01, 1.21],
  [-1406.33, 652.84, 1.13],
  [-1409.84, 652.25, 0.54],
  [-1414.67, 651.02, 1.98],
  [-1420.93, 649.59, 1.15],
  [-1421.87, 649.39, 0.72],
  [-1426.21, 641.24, 1.05],
  [-1426.98, 640.67, 0.78],
  [-1440.5, 641.62, 0.89],
  [-1441.1, 640.55, 1.15],
]

// Two dark pots stand either side of the door. Three narrow
// trellises climb the clear brick piers to the right of the hood.
function entrance(k: Kit) {
  for (const [x, z] of pots)
    rigid(k, k.ground(x, z), () => {
      k.cyl(x, 0.24, z, 0.215, 0.145, 0.5, 'stone:#524f49', 9)
      k.cyl(x, 0.47, z, 0.23, 0.23, 0.07, 'stone:#383633', 9)
      k.cyl(x, 0.76, z, 0.041, 0.18, 0.54, 'foliage:#425439', 8)
    })
  const x = -1402.7,
    z = 654.4,
    yaw = Math.atan2(4.5, -19.9)
  rigid(k, k.ground(x, z), () =>
    k.at(x, 0, z, yaw, () => {
      for (const u of [12.68, 14.76, 19.14]) {
        for (let i = -2; i <= 2; i++) k.box(u + i * 0.117, 1.25, 0.038, 0.022, 2.21, 0.023, 'wood:#ad9573')
        for (let i = 0; i <= 16; i++) k.box(u, 0.16 + i * 0.134, 0.061, 0.51, 0.02, 0.019, 'wood:#ad9573')
      }
    })
  )
}

// Two facing chairs and the small timber table in the garden of 97.
function gardenSet(k: Kit) {
  const wood = 'wood:#96886f'
  for (let i = -2; i <= 2; i++) k.box(0, 0.733, i * 0.163, 0.803, 0.049, 0.149, wood)
  for (const s of [-1, 1]) {
    const x = s * 0.674
    k.box(x, 0.443, 0, 0.43, 0.062, 0.452, wood)
    for (const t of [-1, 1]) {
      k.box(s * 0.319, 0.36, t * 0.324, 0.056, 0.725, 0.056, wood)
      k.box(x - s * 0.164, 0.216, t * 0.189, 0.039, 0.434, 0.039, wood)
      k.box(x + s * 0.186, 0.426, t * 0.189, 0.042, 0.874, 0.042, wood)
    }
    k.box(x + s * 0.186, 0.837, 0, 0.045, 0.066, 0.45, wood)
    for (let i = -1; i <= 1; i++) k.box(x + s * 0.186, 0.644, i * 0.098, 0.034, 0.35, 0.046, wood)
  }
}

const place: Place = {
  *paint(k) {
    for (const outline of drives) pave(k, outline, -0.025, 'aggregate:#cdb892')
    yield
    entrance(k)
    rigid(k, k.ground(...table), () => k.at(table[0], 0, table[1], tableYaw, () => gardenSet(k)))
    for (const [id, line, depth, height] of plan.walls) {
      if (id === 'gate' || id === 'gate-97') boardFence(k, line, height, id === 'gate' ? '#4e3428' : '#916846')
      else thicket(k, line, depth, height, { sprays: 6, core: ['#69843a', '#50692d', '#819545'] })
      yield
    }
    for (const [i, [x, z, size]] of borders.entries()) {
      shrub(k, x, z, size, i % 3 ? '#6c8843' : '#6f7434')
      if (i % 4 === 3) yield
    }
  },
}
export default place
