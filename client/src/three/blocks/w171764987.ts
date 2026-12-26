import type { BuildingDetail } from './types'
import { fromStreet, girtonWalls, hood } from './girtonBrambles'
import type { Plan } from '../regional/conduitShell'
import { saddle, shell, windows } from '../regional/huntingdonShell'

const brick = 'brick:#c68c72'
const tile = 'slate:#bcaaa2'
const eaves = 5.19
const roof = { finish: tile, wall: brick, course: 0.34, trim: '#413731' }

export default {
  id: 'w171764987',
  name: 'The Brambles, stepped rooflines at the bend',
  view: [-1753.3, -2263.6, -1740.85, -2262.35, 2.55],
  wall: brick,
  roof: tile,
  eaves,
  roofRise: 1.61,
  mass(k, site) {
    // The 1 m surface shows a crest perpendicular to the street. Its
    // narrower continuation falls away beyond the step in the garden wall.
    fromStreet(k, site, 4, () => {
      const house: Plan = [0, 8.24, -8.5, 0]
      const back: Plan = [0, 5.26, -13.08, -8.5]
      const garage: Plan = [8.24, 15.07, -8.5, -2.96]
      const wall = girtonWalls(k, site, brick)
      const light = 'plaster:#f0e9d8'
      wall(
        house,
        'front',
        eaves,
        [
          [2.45, 0.6, 3.24, 1.6, 4, true],
          [5.41, 'door', '#426456'],
          [6.4, 0.24, 0.7, 1.86, 1],
        ],
        [
          [2.4, 3.35, 2.5, 1.35, 3, true],
          [5.95, 3.49, 1.86, 1.21, 3],
        ],
        light
      )
      hood(k, 5.82, 0, 2.78, roof.trim)
      k.box(4.12, 2.69, 0.034, 8.25, 0.102, 0.107, roof.trim)
      k.box(4.12, 5.14, 0.034, 8.25, 0.102, 0.107, roof.trim)
      shell(k, house, eaves, brick, ['left', 'right', 'back'])
      saddle(k, house, { ...roof, axis: 'z', eaves, ridge: [4.12, 6.8], wall: light })
      const casement = { vent: 0.29 }
      windows(k, house, 'left', casement, [-5.9, 1.43, 1.1, 0.72, 2], [-3.85, 3.88, 0.89, 0.84, 1])
      windows(k, house, 'right', casement, [-1.48, 1.1, 1.1, 1.05, 2], [-5.82, 4.21, 1.22, 0.61, 2])
      windows(k, house, 'back', casement, [6.74, 0.97, 1.88, 1.18, 3], [6.74, 3.39, 1.84, 1.31, 3])

      // Allow for the one-centimetre end laps on both adjacent shells.
      shell(k, [0, 5.26, -13.08, -8.52], 5.08, brick, ['left'])
      shell(k, back, 5.08, brick, ['right'])
      wall(back, 'back', 5.08, [[2.69, 0.16, 3.48, 2.04, 4]], [[2.67, 3.42, 2.4, 1.26, 3, true]])
      windows(k, back, 'right', casement, [-10.82, 0.73, 2.16, 1.45, 3])
      saddle(k, back, { ...roof, axis: 'z', eaves: 5.08, ridge: [2.63, 6.16], ends: ['joined', [5.08, 1.95]] })

      // The low roof runs across the second, set-back frontage.
      wall(garage, 'front', 2.84, [
        [1.82, 'garage', '#56463d', 2.55],
        [4.99, 'garage', '#56463d', 2.55],
      ])
      shell(k, garage, 2.84, brick, ['right'])
      shell(k, [8.26, 15.07, -8.5, -2.96], 2.84, brick, ['back'])
      saddle(k, garage, { ...roof, eaves: 2.84, ridge: [-5.73, 3.96], ends: ['joined', 'gable'] })
      windows(k, garage, 'right', {}, [-6.6, 1.33, 1.75, 0.83, 2])
      windows(k, garage, 'back', {}, [12.52, 1.33, 1.5, 0.83, 2])
      k.cyl(14.87, 1.15, -2.89, 0.047, 0.047, 2.38, 'metal:#3e3835', 6)
      k.rod(14.87, 2.32, -2.89, 14.87, 2.69, -2.6, 0.047, 'metal:#3e3835', 6)
    })
    return true
  },
} satisfies BuildingDetail
