import type { Kit } from '../kit'
import type { BuildingDetail } from './types'
import { brickVent, casement, copper, courtDoor, courtLamp } from './dolbyCourt'

// Section BB fixes the sequence of entrances, double lights and stairs.
// The roof drawing distinguishes the nine north dormers from the smaller
// rooflights facing Little St Mary's Lane. Howarth 64 shows the east pair.
// https://www.haworthtompkins.com/work/pembroke-college-cambridge
// https://democracy.cambridge.gov.uk/documents/s46253/181930FUL%20-%20Report.pdf#page=6
const gault = 'stock:#e1d3b7'
const metal = 'metal:#a99d91'

function dormer(k: Kit, x: number, stair: boolean) {
  const width = stair ? 2.64 : 2.174
  k.box(x, 7.871, -1.178, width, 2.655, 2.397, gault)
  k.box(x, 9.211, -1.183, width + 0.037, 0.078, 2.429, copper)
  k.at(0, 0, 0.022, 0, () => {
    casement(k, x, 7.587, stair ? 1.672 : 1.609, 2.023, !stair)
    if (stair) k.box(x, 7.587, 0.117, 0.183, 2.079, 0.172, gault)
  })
}

function passage(k: Kit, x: number) {
  // The survey is solid here. Keep the iron gate on the mapped wall.
  k.box(x, 1.328, 0.018, 1.989, 3.142, 0.097, '#302d29')
  for (let i = -7; i <= 7; i++) k.box(x + i * 0.124, 1.238, 0.115, 0.019, 2.945, 0.049, 'metal:#615b52')
  for (const y of [0.27, 2.364, 2.684]) k.box(x, y, 0.137, 1.988, 0.059, 0.042, 'metal:#615b52')
  k.box(x, 2.999, 0.043, 2.316, 0.205, 0.207, 'portland:#d7c8ae')
}

export default {
  id: 'w1210815317',
  name: 'Dolby Court south dormers',
  view: [-24.413, 279.045, -17.951, 298.392, 4.802],
  wall: gault,
  roof: metal,
  eaves: 6.566,
  roofRise: 0,
  facade(k, { z, w }) {
    if (w < 25) return true
    k.box(0, 6.481, 0.017, w + 0.071, 0.257, 0.185, copper)
    for (const s of [-1, 1]) k.box(s * (w / 2 - 0.687), 3.095, 0.054, 0.087, 6.967, 0.119, copper)
    if (z > 300) return true
    const run = 3.047
    const rise = 3.421
    const pitch = Math.atan2(rise, run)
    const slope = Math.hypot(rise, run)
    for (const s of [-1, 1]) {
      k.box(0, 8.246, -3.008 + (s * run) / 2, w + 0.117, 0.138, slope, metal, s * pitch)
      for (let i = -19; i <= 19; i++)
        k.box(i * 0.783, 8.353, -3.008 + (s * run) / 2, 0.026, 0.055, slope, copper, s * pitch)
      const end = s * (w / 2 + 0.013)
      k.tri([end, 6.533, -3.008 - 3.018 * s], [end, 9.962, -3.008], [end, 6.533, -3.008 + 3.018 * s], gault, [
        [0, 0],
        [3.018, 3.429],
        [6.036, 0],
      ])
    }
    k.box(0, 9.991, -3.008, w + 0.151, 0.132, 0.191, copper)

    for (let i = 0; i < 9; i++) {
      const u = (i - 4) * 3.42
      const stair = i % 3 === 1
      dormer(k, u, stair)
      casement(k, u, 4.246, stair ? 1.67 : 1.895, 2.179, !stair)
      if (stair) {
        courtDoor(k, u, 1.81)
        courtLamp(k, u, 3.317)
        k.box(u, 4.246, 0.108, 0.183, 2.241, 0.148, gault)
        for (const s of [-1, 1]) brickVent(k, u + s * 0.547, 9.185, -3.294, 0.71, 1.832, gault)
      } else if (i === 6) passage(k, u)
      else casement(k, u, 1.386, 1.908, 2.12, true)
      if (!stair) {
        k.box(u, 8.347, -4.601, 1.093, 0.138, 1.592, copper, -pitch)
        k.box(u, 8.429, -4.66, 0.941, 0.067, 1.401, 'glass:#667683', -pitch)
      }
    }
    return true
  },
} satisfies BuildingDetail
