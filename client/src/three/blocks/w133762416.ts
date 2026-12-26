import { pavilion } from '../regional/burrellsParts'
import type { BuildingDetail } from './types'

// The north stair projects towards the garden. The other three
// projections share the dark triangular bays of staircase L to the north.
export default {
  id: 'w133762416',
  name: 'Burrell’s Field, staircase H',
  partOf: 'w133762415',
  view: [-747.95, -254.5, -754.7, -254.1, 3.55],
  eaves: 7.3,
  roofRise: 3.2,
  mass(k, site) {
    pavilion(k, site, {
      at: [-755.1, -254.14],
      yaw: -0.089,
      half: 4.96,
      bay: 1.56,
      base: 1.86,
      floors: 2,
      sides: ['bay', 'bay', 'stair', 'bay'],
      tower: 10.5,
      out: 2.61,
      door: true,
    })
    return true
  },
} satisfies BuildingDetail
