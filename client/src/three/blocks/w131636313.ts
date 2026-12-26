import type { Kit } from '../kit'
import type { BuildingDetail } from './types'
import { chalk, glass, iron, light, pairedDoor, panel, stone } from './physiologyLabs'

// D041, Veterinary Anatomy. The paired low strips change to individual
// sash-like metal casements above the two strings.
const wall = 'stock:#cdb3a4'
const lead = 'metal:#959fa3'
const oak = '#46363e'
const lintel = 'stone:#c7b9a2'
const upperRows = [7.13, 11.03, 14.998]

function sash(k: Kit, x: number, y: number, shade = false) {
  light(k, x, y, 1.277, 2.042, 1, 1, { pane: shade ? 'glass:#819296' : glass })
  panel(k, x, y + 1.658, 0.092, 1.24, 0.05, chalk)
  panel(k, x, y + 1.844, 0.087, 1.165, 0.281, 'glass:#768890')
  k.box(x, y + 2.084, 0.03, 1.455, 0.107, 0.123, lintel)
  k.box(x, y - 0.039, 0.073, 1.355, 0.084, 0.171, iron)
}

function entrance(k: Kit) {
  const x = 5.354
  pairedDoor(k, x, 0.024, 1.72, 2.242, oak, 1.819)
  for (const s of [-1, 1]) {
    k.box(x + s * 1.036, 1.332, 0.063, 0.317, 2.628, 0.18, stone)
    k.box(x + s * 0.426, 0.129, 0.139, 0.818, 0.149, 0.05, 'metal:#827874')
  }
  k.box(x, 2.491, 0.069, 1.768, 0.409, 0.179, stone)
  k.sign(x, 2.496, 0.171, 1.603, 0.184, 'VETERINARY ANATOMY', '#c7b093', '#4c4b47', 0, { weight: 600 })
  k.box(x + 1.426, 1.241, 0.082, 0.129, 0.396, 0.126, iron)
  k.box(x - 1.597, 0.951, 0.092, 0.318, 1.972, 0.139, oak)
  k.box(x - 1.597, 1.881, 0.097, 0.438, 0.209, 0.192, oak)
}

function east(k: Kit) {
  for (let i = 0; i < 5; i++) {
    const x = -10.192 + i * 3.643
    if (i < 4) light(k, x, 0.831, 2.889, 1.422, 3, 1, { sill: lintel })
    light(k, x, 4.101, 2.889, 1.351, 3, 1, { sill: lintel })
  }
  for (const y of upperRows) {
    for (let i = 0; i < 10; i++) sash(k, -10.842 + i * 1.843, y, (i + Math.round(y)) % 5 === 0)
    sash(k, 8.424, y)
  }
  light(k, 8.388, 4.091, 1.651, 1.104, 2, 1)
  entrance(k)
  // Low loading hatch against the curved D040 lecture room.
  k.box(10.764, 1.207, 0.058, 3.131, 2.47, 0.139, 'metal:#5c6570')
  for (let i = 0; i < 12; i++) panel(k, 10.764, 0.239 + 0.173 * i, 0.139, 3.056, 0.033, '#364147')
  k.box(10.765, 2.464, 0.069, 3.218, 0.21, 0.174, lintel)
  k.box(-12.019, 8.862, 0.091, 0.086, 17.692, 0.102, iron)
}

function south(k: Kit) {
  for (const y of upperRows) {
    for (const x of [-4.617, -2.793, -0.969, 4.257]) sash(k, x, y, x < 0)
  }
  sash(k, 4.253, 3.759)
  k.box(5.029, 1.217, 0.044, 2.227, 2.414, 0.126, oak)
  for (const x of [4.333, 5.032, 5.726])
    for (const y of [0.509, 1.235, 1.967]) {
      panel(k, x, y, 0.119, 0.577, 0.553, '#36262a')
      panel(k, x, y, 0.128, 0.513, 0.488, '#57403f')
    }
  // The bright flue bends over the ventilation enclosure by Molteno.
  k.rod(2.347, 16.188, 0.249, 2.347, 7.879, 0.249, 0.217, lead, 10)
  k.rod(2.347, 7.881, 0.249, 1.23, 6.878, 0.602, 0.222, lead, 10)
  k.rod(1.23, 6.878, 0.602, 1.23, 5.247, 0.602, 0.22, lead, 10)
  k.rod(1.23, 5.282, 0.602, 2.799, 5.282, 1.406, 0.216, lead, 10)
  for (const y of [5.629, 6.052]) k.box(-1.158, y, 0.26, 5.234, 0.323, 0.439, iron)
}

function annex(k: Kit) {
  k.box(0, 2.097, -1.201, 2.664, 4.262, 2.375, wall)
  k.box(0, 3.387, -1.142, 2.743, 0.976, 2.387, '#4b5353')
  for (let i = 0; i < 16; i++) panel(k, -1.22 + i * 0.161, 3.387, 0.068, 0.04, 0.917, lead)
  k.box(0, 4.08, -1.131, 2.854, 0.395, 2.486, lintel)
  k.box(0, 4.756, -1.104, 2.171, 0.948, 1.796, lead)
  k.box(0, 5.212, -0.21, 2.693, 0.05, 0.052, iron)
  for (const x of [-1.269, 0, 1.269]) k.box(x, 4.711, -0.21, 0.056, 1.012, 0.053, iron)
}

function rear(k: Kit) {
  for (let i = 0; i < 9; i++) {
    const x = -10.172 + i * 2.507
    for (const base of upperRows) sash(k, x, base, i % 3 === 0)
    light(k, x, 4.086, 1.81, 1.321, 2, 1)
    if (i !== 1) light(k, x, 0.883, 1.81, 1.24, 2, 1)
  }
  k.box(-7.673, 1.071, 0.066, 1.768, 2.149, 0.139, '#e1d9d0')
  panel(k, -7.673, 1.077, 0.145, 0.031, 2.087, '#726456')
  panel(k, -7.227, 1.512, 0.15, 0.549, 0.624, glass)
  k.box(-7.582, 1.052, 0.159, 0.05, 0.23, 0.054, 'metal:#c8b78d')
}

const model: BuildingDetail = {
  id: 'w131636313',
  name: 'Veterinary Anatomy east elevation',
  view: [386.575, 257.796, 368.1, 265.814, 7.891],
  wall,
  roofRise: 0,
  roof: 'slate:#9da09b',
  shell(b) {
    // The short projection at the south is only the service enclosure.
    return { ...b, points: b.points.filter(([x, z]) => !(z > 278 && x > 368 && x < 372)) }
  },
  extra(k) {
    k.at(370.665, 0, 280.66, Math.atan2(1.02, 2.47), () => annex(k))
  },
  facade(k, { x, z, w, h }) {
    if (z < 260) return true // against Anatomy
    if (z > 278) south(k)
    else if (x > 365) {
      east(k)
      // Surveyed high plant over the south-west part of the flat roof.
      k.at(-3.091, 0, -5.968, 0, () => {
        k.box(0, 19.991, -3.14, 16.176, 4.216, 6.28, 'metal:#858c8d')
        for (let i = 0; i < 19; i++) {
          const y = 18.218 + i * 0.2
          panel(k, 0, y, 0.014, 16.176, 0.083, '#434a4b')
          k.at(-8.088, 0, -3.14, -Math.PI / 2, () => panel(k, 0, y, 0.019, 6.28, 0.079, '#434a4b'))
        }
      })
    } else rear(k)
    k.box(0, h - 0.083, 0.013, w + 0.193, 0.209, 0.284, lintel)
    k.box(0, h + 0.04, 0.035, w + 0.205, 0.087, 0.287, lead)
    for (const y of [2.735, 3.438]) k.box(0, y, 0.053, w + 0.029, 0.094, 0.171, stone)
    return true
  },
}
export default model
