import type { BuildingDetail } from './types'
import { fromStreet, girtonWalls } from './girtonBrambles'
import type { Plan } from '../regional/conduitShell'
import { lean, shell, windows } from '../regional/huntingdonShell'

const stock = 'stock:#e8d6b7'
const frame = '#513a30'
const finish = 'slate:#beb4ac'
const eaves = 5.26
const roof = { wall: stock, finish, trim: frame, course: 0.34, over: 0.36 }

// The long elevation visible from the bend is the high, garden side.
// Keep the view on The Brambles. The lower entrance faces the private
// drive off Huntingdon Road, by w171570895 and w171570907.
export default {
  id: 'w171570909',
  partOf: 'w171764987',
  name: 'Opposed roof slopes south of The Brambles',
  view: [-1752.6, -2260.2, -1750.85, -2247.35, 2.45],
  wall: stock,
  roof: finish,
  eaves,
  roofRise: 1.7,
  mass(k, site) {
    fromStreet(k, site, 3, () => {
      const high: Plan = [0, 15.51, -4.77, 0]
      const low: Plan = [-2.23, 17.94, -10.29, -4.77]
      const wall = girtonWalls(k, site, stock, frame)
      const glass = { frame, sill: 'stock:#ceb696' }
      wall(
        high,
        'front',
        eaves,
        [
          [2.47, 0.24, 3.55, 2.01, 3],
          [6.24, 0.24, 2.86, 2.01, 3],
          [9.62, 0.98, 1.95, 1.27, 2],
          [12.91, 0.24, 3.09, 2.01, 3],
        ],
        [
          [2.43, 3.39, 3.48, 1.28, 3],
          [6.27, 3.39, 2.82, 1.28, 3],
          [9.61, 3.78, 1.91, 0.89, 2],
          [12.94, 3.39, 3.06, 1.28, 3],
        ]
      )
      shell(k, high, eaves, stock, ['left', 'right'])
      lean(k, high, [6.96, eaves], roof)
      windows(k, high, 'left', glass, [-2.39, 0.89, 2.23, 1.36, 2], [-2.39, 3.39, 1.82, 1.28, 2])
      windows(k, high, 'right', glass, [-2.39, 1.47, 1.28, 0.78, 2], [-2.39, 3.39, 2.29, 1.28, 2])
      // The two shed roofs step past one another, leaving a band of
      // clerestory glazing above the full-width low range.
      k.box(7.755, 5.04, -4.67, 15.11, 0.44, 0.2, frame)
      windows(k, high, 'back', { frame, sill: '' }, [3.9, 5.38, 6.83, 1.02, 6], [11.55, 5.38, 6.9, 1.02, 6])

      wall(low, 'back', 2.96, [
        [2.27, 0.86, 2.52, 1.39, 3],
        [6.96, 0.22, 4.44, 2.03, 3],
        [10.09, 'door', '#925535'],
        [13.29, 0.22, 4.44, 2.03, 3],
        [17.92, 0.86, 2.48, 1.39, 3],
      ])
      shell(k, low, 2.96, stock, ['front', 'left', 'right'])
      lean(k, low, [2.96, 4.82], roof)
      windows(k, low, 'left', glass, [-7.38, 0.85, 2.42, 1.4, 3])
      windows(k, low, 'right', glass, [-7.58, 1.15, 1.76, 1.1, 2])
      windows(k, low, 'front', glass, [-1.12, 1.28, 1.08, 0.97, 1], [16.72, 0.85, 1.49, 1.4, 2])
      k.box(7.77, 2.46, -10.76, 2.32, 0.14, 1.01, frame)
      k.box(7.77, 2.55, -10.76, 2.37, 0.05, 1.04, 'metal:#514940')
    })
    return true
  },
} satisfies BuildingDetail
