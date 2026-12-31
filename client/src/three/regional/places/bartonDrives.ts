import type { Vec2 } from '../../../geo'
import { rigid, type Kit } from '../../kit'
import type { Place } from '../placePainters'
import { boardFence, pave, shrub } from '../placeParts'
import { thicket } from '../ruralParts'
import plan, { pots } from './plans/bartonDrives'

// Two short arms from the footway into the gravel forecourt at 107.
// The third strip reaches the low garage beside 111.
const drives: Vec2[][] = [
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

const place: Place = {
  *paint(k) {
    for (const outline of drives) pave(k, outline, -0.025, 'aggregate:#cdb892')
    yield
    entrance(k)
    for (const [id, line, depth, height] of plan.walls) {
      if (id === 'gate') boardFence(k, line, height, '#4e3428')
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
