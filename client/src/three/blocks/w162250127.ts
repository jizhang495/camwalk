import type { Kit } from '../kit'
import { casement } from '../regional/homeFronts'
import { lining } from './displayJoinery'
import type { BuildingDetail } from './types'

// Pavilion of the Cambridge Victoria Homes, a hall of 9 by 6 m for the
// residents which can be hired. The row in streets/w3994594.ts draws the walls
// and roofs. This adds the glazed lantern, canopy and closed hall.
// Red brick, white glazed doors with small panes, a brown and a brighter orange
// hipped pantile roof and the lantern: undated view on
// https://cambridgevictoriahomes.chessck.co.uk/Pavilion
// Size and hire: information sheet of February 2024 on the same page.
// Ridges: Environment Agency 1 m lidar, 11 December 2019. The rear is an estimate.
const steel = 'metal:#33383b'
const ivory = '#ece8dc'
const straw = '#e3d4ab'
const parquet = '#976c4c'

// Typical stored position in the charity's exterior view. The seats nest
// above short steel legs, leaving each padded back just visible.
function chairs(k: Kit, x: number, z: number, count: number) {
  const pad = '#853c40'
  for (let i = 0; i < count; i++) {
    const y = 0.456 + 0.077 * i
    k.box(x, y, z - i * 0.024, 0.446, 0.064, 0.41, pad)
    k.box(x, y + 0.238, z - 0.189 - i * 0.024, 0.437, 0.427, 0.052, pad, -0.122)
  }
  for (const side of [-1, 1]) {
    k.box(x + side * 0.203, 0.238, z + 0.159, 0.025, 0.467, 0.023, 'metal:#6e6963')
    const top = 0.877 + 0.077 * (count - 1)
    k.box(x + side * 0.214, top / 2, z - 0.179, 0.027, top, 0.025, 'metal:#727372', -0.064)
  }
}

// The hall is hired by arrangement. Its long glazed side is a shallow
// waiting area with a second line of doors into the hall. Keep the stage
// and the packed chairs without implying a session is taking place.
// https://cambridgevictoriahomes.chessck.co.uk/Pavilion
function hall(k: Kit) {
  k.at(5.091, 0.036, -0.113, 0, () => {
    lining(k, 9.791, 2.563, 10.083, straw, parquet)
    // Paired openings behind the stacks, with curtains held back.
    for (const x of [-2.334, 2.334]) {
      casement(k, x, 0.041, 3.946, 2.317, -2.362, 3, 'bars', ivory, 0, undefined, 'plateGlass:#adb7af')
      for (const s of [-1, 1]) k.box(x + s * 1.885, 1.188, -2.216, 0.314, 2.322, 0.156, '#644e3f')
    }
    k.box(0, 1.273, -2.399, 0.781, 2.546, 0.159, straw)
    for (const s of [-1, 1]) k.box(s * 4.579, 1.273, -2.399, 0.558, 2.546, 0.159, straw)
    k.box(0, 2.441, -2.399, 9.704, 0.216, 0.159, ivory)
    // The operator gives a 9 by 6 m hall and a low stage.
    k.box(0, 0.084, -9.044, 4.595, 0.168, 1.922, ivory)
    k.box(0, 0.187, -9.019, 4.614, 0.038, 1.975, parquet)
    k.box(0, 1.404, -9.986, 1.735, 0.976, 0.077, steel)
    for (const s of [-1, 1]) {
      k.box(s * 3.721, 1.081, -10.016, 0.923, 2.15, 0.061, ivory)
      k.box(s * 3.721, 1.057, -9.984, 0.809, 2.044, 0.039, '#bda27c')
      k.box(s * 3.636, 2.305, -9.974, 0.728, 0.093, 0.089, 'light:#ffe8b7')
    }
    for (const x of [-2.141, -1.556, 0.127, 0.712, 3.111]) chairs(k, x, -0.967, 5)
  })
}

function entrance(k: Kit) {
  k.at(11.541, 0.032, -2.958, -0.035, () => lining(k, 2.416, 2.471, 2.762, straw, '#938573'))
  k.at(15.117, 0.031, -0.211, 0.02, () => {
    lining(k, 4.408, 2.519, 4.438, straw, parquet)
    chairs(k, 1.625, -1.151, 1)
    k.box(-1.185, 0.452, -4.287, 1.723, 0.758, 0.177, ivory)
    k.box(-0.211, 1.053, -4.341, 0.935, 2.106, 0.107, '#c8b392')
  })
  for (const x of [0.248, 10.042, 12.927, 17.338]) {
    k.box(x, 2.106, 0.031, 0.149, 0.433, 0.108, steel)
    k.box(x, 2.111, 0.08, 0.108, 0.377, 0.105, 'light:#fff3cf')
  }
}
const model: BuildingDetail = {
  id: 'w162250127',
  name: 'Victoria Homes Pavilion',
  view: [350.5, -1281.5, 361, -1287, 2.2],
  eaves: 2.75,
  extra(k) {
    // U along the front from its left corner and V into the building
    k.at(353.4, 0, -1292.9, -0.765, () => {
      hall(k)
      entrance(k)
      k.box(11.5, 2.62, -1.2, 2.7, 0.2, 3.4, '#e9e7de')
      k.at(14, 4.15, -6.7, 0, () => {
        k.box(0, 0.35, 0, 2.6, 1.1, 2.6, steel)
        for (const s of [-1, 1]) {
          k.box(0, 0.62, s * 1.31, 2.3, 0.42, 0.02, 'glass:#50626b')
          k.box(s * 1.31, 0.62, 0, 0.02, 0.42, 2.3, 'glass:#50626b')
          k.box(0, 1.2, s * 0.7, 2.9, 0.06, 1.62, 'glass:#4a5a63', s * 0.42)
          k.box(0, 1.17, s * 1.43, 2.9, 0.1, 0.08, steel)
          k.box(s * 1.43, 1.17, 0, 0.08, 0.1, 2.9, steel)
        }
        for (const x of [-1.42, -0.48, 0.48, 1.42])
          for (const s of [-1, 1]) k.box(x, 1.24, s * 0.7, 0.07, 0.06, 1.64, steel, s * 0.42)
        k.box(0, 1.55, 0, 2.9, 0.1, 0.12, steel)
      })
    })
  },
}
export default model
