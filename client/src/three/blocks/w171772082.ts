import type { BuildingDetail } from './types'
import { fromStreet, girtonWalls, hood } from './girtonBrambles'
import type { Plan } from '../regional/conduitShell'
import { saddle, shell, windows } from '../regional/huntingdonShell'
import { stack } from '../regional/placeParts'

const brick = 'brick:#c57b5f'
const tile = 'slate:#c6afa0'
const eaves = 5.34

export default {
  id: 'w171772082',
  name: 'Thornton Close, hipped roofs on the south side',
  view: [-1490.193, -2576.952, -1482.263, -2566.803, 2.65],
  wall: brick,
  roof: tile,
  eaves,
  roofRise: 2.37,
  mass(k, site) {
    // The low strip runs back beyond the two-storey block by 4.56 m.
    // Compare the row looking east in Geograph 3154119, 1 September 2012.
    fromStreet(k, site, 4, () => {
      const house: Plan = [3.52, 12.17, -7.26, 0]
      const low: Plan = [0, 3.52, -11.82, 0]
      const wall = girtonWalls(k, site, brick)
      wall(
        house,
        'front',
        eaves,
        [
          [1.71, 0.83, 2.34, 1.35, 3, true],
          [3.98, 'door', '#314843'],
          [4.85, 0.36, 0.52, 1.79, 1],
          [6.84, 0.6, 2.64, 1.58, 4, true],
        ],
        [
          [1.71, 3.44, 2.27, 1.33, 3, true],
          [4.18, 3.7, 0.95, 1.07, 1],
          [6.84, 3.44, 2.21, 1.33, 3, true],
        ]
      )
      hood(k, 7.7, 0, 2.13, '#f4ecda')
      wall(
        house,
        'back',
        eaves,
        [
          [1.94, 0.24, 2.89, 2.01, 3],
          [4.66, 1.09, 1.86, 1.16, 2, true],
          [6.88, 0.93, 1.74, 1.32, 2, true],
        ],
        [
          [1.94, 3.41, 2.04, 1.36, 3],
          [4.64, 3.81, 1.18, 0.96, 2],
          [6.88, 3.41, 1.76, 1.36, 2, true],
        ]
      )
      shell(k, house, eaves, brick, ['left', 'right'])
      windows(k, house, 'left', { vent: 0.28 }, [-3.08, 3.8, 1.09, 0.97, 2])
      windows(k, house, 'right', { vent: 0.27 }, [-1.99, 1.39, 0.87, 0.8, 1], [-4.57, 3.64, 1.49, 1.13, 2])
      saddle(k, house, {
        wall: brick,
        finish: tile,
        eaves,
        ridge: [-3.51, 7.71],
        ends: [
          [eaves, 3.12],
          [eaves, 3.23],
        ],
        course: 0.32,
      })
      stack(k, 7.61, -4.26, 6.72, 8.21, brick, 2)

      wall(low, 'front', 2.55, [[1.76, 'garage', '#e3e3dc', 2.61]])
      shell(k, low, 2.55, brick, ['back', 'left'])
      windows(k, low, 'left', {}, [-8.78, 1.33, 1.59, 0.78, 2])
      windows(k, low, 'back', {}, [1.76, 1.16, 1.78, 1.06, 2])
      wall([0, 3.52, -11.82, -7.26], 'right', 2.55, [
        [1.1, 'door', '#647266'],
        [2.96, 1.18, 1.62, 0.97, 2],
      ])
      k.box(1.76, 2.61, -5.91, 3.68, 0.2, 12.07, '#f1e8dc')
      k.box(1.76, 2.745, -5.91, 3.72, 0.07, 12.11, 'metal:#63635d')
      k.cyl(0.16, 1.27, 0.054, 0.041, 0.041, 2.61, 'metal:#424549', 6)
    })
    return true
  },
} satisfies BuildingDetail
