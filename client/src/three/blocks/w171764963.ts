import type { BuildingDetail } from './types'
import { fromStreet, girtonWalls, hood } from './girtonBrambles'
import type { Plan } from '../regional/conduitShell'
import { saddle, shell, windows } from '../regional/huntingdonShell'

const brick = 'brick:#b47b61'
const tile = 'slate:#b6aba3'
const roof = { wall: brick, finish: tile, trim: '#f2ebdc', course: 0.34 }
const eaves = 5.17

export default {
  id: 'w171764963',
  partOf: 'w171764987',
  name: 'The Brambles, long eaves on the east side',
  view: [-1741.817, -2287.273, -1731.848, -2281.42, 2.475],
  wall: brick,
  roof: tile,
  eaves,
  roofRise: 1.49,
  mass(k, site) {
    fromStreet(k, site, 6, () => {
      const house: Plan = [0, 12.64, -7.28, 0]
      const wing: Plan = [12.64, 17.79, -10.94, -4.3]
      const back: Plan = [7.59, 17.79, -10.94, -7.28]
      const wall = girtonWalls(k, site, brick)
      const board = '#655046'
      // The Brambles street view shows a dark upper band with broad pale
      // frames between white rails. Joint positions on this house are estimated.
      wall(
        house,
        'front',
        eaves,
        [
          [2.44, 0.8, 2.93, 1.43, 4, true],
          [5.24, 1.41, 0.92, 0.82, 1],
          [6.91, 'door', '#36546b'],
          [7.85, 0.25, 0.59, 1.85, 1],
          [10.42, 0.63, 2.75, 1.6, 3, true],
        ],
        [
          [2.32, 3.41, 2.72, 1.28, 3, true],
          [5.34, 3.68, 1.29, 1.01, 2],
          [7.36, 3.44, 1.54, 1.25, 2, true],
          [10.44, 3.41, 2.68, 1.28, 3, true],
        ],
        board
      )
      for (const h of [2.69, 3.29, 4.82]) k.box(6.32, h, 0.025, 12.68, 0.12, 0.082, roof.trim)
      for (const h of [2.91, 3.07]) k.box(6.32, h, 0.008, 12.64, 0.018, 0.026, '#493e36')
      for (const x of [0.084, 4.24, 8.67, 12.56]) k.box(x, 3.96, 0.023, 0.125, 2.33, 0.065, board)
      k.cyl(0.22, 2.27, 0.087, 0.048, 0.048, 4.72, 'metal:#403e3b', 6)
      k.rod(0.22, 4.61, 0.087, 0.22, 5.02, 0.383, 0.048, 'metal:#403e3b', 6)
      hood(k, 7.32, 0, 2.52, board)
      shell(k, house, eaves, brick, ['back', 'left', 'right'])
      saddle(k, house, { ...roof, eaves, ridge: [-3.53, 6.66], wall: 'plaster:#eee6d8' })
      const joinery = { vent: 0.31 }
      windows(k, house, 'left', joinery, [-3.63, 1.26, 1.42, 0.94, 2], [-4.13, 3.8, 0.91, 0.9, 1])
      windows(k, house, 'right', joinery, [-2.25, 0.84, 1.81, 1.37, 2], [-2.25, 3.41, 1.81, 1.28, 2])
      windows(
        k,
        house,
        'back',
        joinery,
        [2.74, 0.16, 3.39, 2.1, 4],
        [5.98, 0.92, 1.88, 1.29, 3],
        [2.74, 3.4, 2.28, 1.28, 3],
        [5.98, 3.76, 1.31, 0.92, 2]
      )

      // One low ridge over the whole L. Its left end runs into the house.
      wall(wing, 'front', 2.87, [[2.54, 'garage', '#5d5149', 4.27]])
      shell(k, wing, 2.87, brick, ['right'])
      shell(k, back, 2.87, brick, ['left'])
      wall(back, 'back', 2.87, [
        [2.08, 1.34, 1.35, 0.86, 2],
        [6.34, 0.16, 2.34, 2.02, 3],
        [8.76, 0.95, 1.48, 1.22, 2, true],
      ])
      windows(k, wing, 'right', {}, [-8.74, 1.48, 1.76, 0.72, 2])
      windows(k, back, 'left', {}, [-9.25, 1.04, 1.76, 1.15, 2])
      saddle(k, [7.59, 17.79, -10.94, -4.3], { ...roof, eaves: 2.87, ridge: [-7.39, 4.04] })
    })
    return true
  },
} satisfies BuildingDetail
