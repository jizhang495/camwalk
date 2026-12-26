import type { Kit } from '../kit'
import { panel } from '../wallPanel'
import { wallIvy } from '../regional/wallIvy'
import type { BuildingDetail } from './types'

// https://www.christs.cam.ac.uk/sites/default/files/inline-images/Yusuf%20Hamied.JPG
// https://www.christs.cam.ac.uk/sites/default/files/yusuf%20hamied%20centre.jpg

const white = 'plaster:#ecebe3'
const sill = 'portland:#c5c4b8'
const silver = 'metal:#cecfc8'
const steel = 'metal:#7d817f'
const seam = '#959389'
const lip = 3.124

// Looking up the approach from the Darwin sculpture there are two broad
// fixed lights on the left and a narrower pair of pull doors on the right.
function foyer(k: Kit, w: number) {
  const left = -w / 2 + 0.112,
    centre = 0.214,
    right = 2.241
  panel(k, -0.307, 1.279, 0.022, w - 0.821, 2.53, '#23272a')
  const pitch = (centre - left) / 2
  for (let i = 0; i < 2; i++) {
    const x = left + (i + 0.5) * pitch
    panel(k, x, 1.264, 0.048, pitch - 0.074, 2.347, i === 0 ? 'glass:#364447' : 'glass:#303c3d')
    k.box(x - pitch / 2, 1.263, 0.071, 0.071, 2.433, 0.131, silver)
  }
  const leaf = (right - centre) / 2,
    mid = (right + centre) / 2
  for (const s of [-1, 1]) {
    const x = mid + (s * leaf) / 2
    k.box(x, 1.258, 0.066, leaf - 0.017, 2.398, 0.066, silver)
    panel(k, x, 1.267, 0.111, leaf - 0.145, 2.117, s < 0 ? 'glass:#252a2a' : 'glass:#333537')
    for (const y of [0.393, 1.976]) k.rod(mid + s * 0.114, y, 0.106, mid + s * 0.114, y, 0.218, 0.017, steel)
    k.rod(mid + s * 0.114, 0.39, 0.212, mid + s * 0.114, 1.98, 0.212, 0.023, silver)
    k.box(mid + s * (leaf + 0.036), 1.248, 0.078, 0.078, 2.45, 0.168, steel)
    k.box(mid + s * 0.032, 1.252, 0.124, 0.048, 2.311, 0.067, '#dfdfd9')
  }
  k.box(-0.261, 0.034, 0.086, w - 0.476, 0.068, 0.236, sill)
  k.box(-0.273, 2.489, 0.08, w - 0.491, 0.124, 0.182, steel)
  k.box(0, 2.824, 0.098, w + 0.092, 0.6, 0.307, white)
  k.box(0, lip + 0.014, 0.031, w + 0.127, 0.053, 0.406, steel)
  k.box(0.334, 2.811, 0.279, 2.652, 0.406, 0.056, steel)
  k.sign(0.334, 2.811, 0.313, 2.57, 0.377, 'THE YUSUF HAMIED CENTRE', '#7d867f', '#101511', 0, {
    font: 'Arial, sans-serif',
    weight: 600,
    border: false,
    height: 0.471,
    tracking: 0.022,
  })
  for (const s of [-1, 1])
    for (const t of [-1, 1]) k.ball(0.334 + s * 1.285, 2.811 + t * 0.156, 0.322, 0.017, 0.017, 0.015, silver)
  // The louvres sit back from the lintel. The heating plant stays behind
  // the blades rather than taking the footprint up another full storey.
  k.box(-0.21, 3.66, -1.57, 5.291, 1.041, 2.247, 'metal:#686c69')
  for (let j = -3; j <= 3; j++) k.box(-0.213 + j * 0.912, 3.703, -0.224, 0.047, 1.121, 0.077, silver)
  for (let j = 0; j < 14; j++) k.box(-0.213, 3.18 + j * 0.081, -0.215, 5.497, 0.043, 0.178, '#e4e3da', 0.19)
  k.box(-0.214, 4.262, -0.231, 5.566, 0.067, 0.241, silver)
  wallIvy(
    k,
    147488014,
    [
      [2.608, 0.031],
      [w / 2, 0.027],
      [w / 2, 3.719],
      [2.459, 3.361],
      [2.691, 1.937],
      [2.464, 1.28],
    ],
    '#51733c',
    { each: 2, size: 0.33 }
  )
}

// Above the low foyer the western, windowless volume has a higher flat
// parapet. Keep the entire northern junction clear for New Court.
function west(k: Kit, w: number) {
  k.box(0, 4.497, -6.966, w - 0.071, 2.761, 13.926, white)
  k.box(0, 5.89, -6.971, w + 0.087, 0.109, 14.106, sill)
  k.box(0, 5.968, -6.971, w + 0.122, 0.058, 14.143, steel)
  k.box(0, 0.166, 0.037, w, 0.331, 0.093, 'stone:#bdb6a2')
  for (const s of [-1, 1]) panel(k, s * 1.173, 2.999, 0.013, 0.013, 5.69, '#c9c7ba')
  k.box(w / 2 - 0.482, 1.697, 0.041, 0.502, 0.303, 0.056, 'metal:#90877b')
  for (let i = 0; i < 4; i++)
    panel(k, w / 2 - 0.482, 1.768 - i * 0.046, 0.074, i === 0 ? 0.234 : 0.365, 0.013, '#635e55')
}

export default {
  id: 'w147488014',
  name: 'New Court entrance to the Yusuf Hamied Centre',
  view: [379.47, -302.55, 380.43, -308.236, 2.062],
  wall: white,
  roof: 'aggregate:#aea99e',
  roofRise: 0,
  eaves: lip,
  facade(k, { x, z, w }) {
    if (z < -317) return true
    if (x > 379 && x < 382) foyer(k, w)
    else if (x > 371 && x < 374) west(k, w)
    else if (x > 384) {
      // The college boundary follows this splayed wall exactly at grade.
      k.box(0, 1.925, 0.011, w - 0.052, 2.358, 0.043, 'stock:#b3a084')
      k.box(0, lip + 0.046, 0.041, w + 0.031, 0.113, 0.173, sill)
      wallIvy(
        k,
        14888,
        [
          [-6.997, 1.06],
          [-4.123, 1.084],
          [-1.237, 2.244],
          [0.34, 3.056],
          [-2.316, 2.926],
          [-4.433, 3.402],
          [-7.015, 3.496],
        ],
        '#567741',
        { size: 0.401, each: 1 }
      )
    } else {
      k.box(0, 0.221, 0.029, w, 0.442, 0.108, sill)
      if (w > 12) {
        k.box(-0.258, lip - 0.049, 0.051, w - 0.535, 0.094, 0.19, sill)
        for (let j = -2; j <= 2; j++) panel(k, 2.473 * j, 1.742, 0.015, 0.018, 2.609, seam)
        k.box(-w / 2 + 0.346, 2.874, 0.082, 0.102, 5.72, 0.113, steel)
        k.box(-w / 2 + 0.346, 5.738, -0.189, 0.102, 0.108, 0.638, steel)
      }
    }
    return true
  },
} satisfies BuildingDetail
