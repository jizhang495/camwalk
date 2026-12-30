import type { Kit } from '../kit'
import { disc } from '../regional/judgeParts'
import { bistro, counter, lining } from './displayJoinery'
import { both, brass, iron, ivory } from './peasHillFronts'

const oak = 'weatheredOak:#a97751'
const dark = 'weatheredOak:#674734'
const mint = '#a6c9b8'
const glow = '!#ffe2ae'

// Compressed view into the Old Library. Retain the host desk by the door,
// window tables, marble columns and the flowered cage below the lantern.
// https://restaurantandbardesignawards.com/entry/10319
export function oldLibraryDining(k: Kit, pitch: number) {
  k.at(pitch / 2, 0, 0, 0, () => lining(k, 4 * pitch, 5.133, 8.597, '#dbd6c2', '#8e7768'))
  k.at(1.477, 0, -2.261, 0, () => counter(k, 1.495, mint, oak))
  k.at(-2.608, 0, -6.836, 0, () => counter(k, 3.334, '#6d9391', oak))
  for (const x of [-pitch, pitch, 2 * pitch]) {
    k.at(x, 0, -1.284, 0.14, () => bistro(k, oak, '#c8878a'))
    k.cyl(x, 0.804, -1.381, 0.06, 0.094, 0.114, mint, 8)
    for (const s of both) {
      k.box(x + s * 0.042, 0.981, -1.381, 0.012, 0.246, 0.013, '#4a6a45', 0, 0, -s * 0.324)
      k.ball(x + s * 0.08, 1.111, -1.381, 0.058, 0.067, 0.058, s > 0 ? '#c9778d' : '#f2cdc7')
    }
    k.cyl(x, 3.866, -1.815, 0.011, 0.011, 2.546, brass, 5)
    k.cyl(x, 2.459, -1.815, 0.155, 0.349, 0.344, '#c28e55', 10)
    k.ball(x, 2.287, -1.815, 0.11, 0.113, 0.11, glow)
  }
  k.box(0.88, 1.754, -8.462, 10.78, 3.491, 0.118, '#74998b')
  for (let i = -2; i <= 3; i++) {
    const x = 1.735 * i
    k.box(x, 1.982, -8.36, 1.559, 2.288, 0.118, mint)
    k.box(x, 2.704, -8.244, 0.042, 0.406, 0.266, brass)
    k.cyl(x, 2.41, -8.109, 0.104, 0.159, 0.345, glow, 8)
  }
  k.at(-2.539, 0, -8.062, 0, () => bottles(k, dark, 1.24))
  k.at(0.736, 0, -4.982, 0, () => {
    for (const s of both) {
      const x = s * 2.373
      k.cyl(x, 2.55, 0, 0.223, 0.261, 5.1, ivory, 10)
      for (const y of [0.39, 3.777, 4.074]) k.cyl(x, y, 0, 0.342, 0.342, 0.164, mint, 10)
    }
    k.cyl(0, 0.398, 0, 0.495, 0.618, 0.796, dark, 10)
    k.cyl(0, 0.838, 0, 1.189, 1.189, 0.091, oak, 14)
    k.cyl(0, 4.953, 0, 2.252, 2.166, 0.351, mint, 16)
    k.cyl(0, 4.766, 0, 1.889, 1.889, 0.027, glow, 16)
    k.cyl(0, 3.228, 0, 0.017, 0.017, 3.052, brass, 6)
    k.cyl(0, 1.591, 0, 0.192, 0.38, 0.342, glow, 10)
    for (let j = 0; j < 16; j++) {
      const a = (j * Math.PI) / 8,
        b = ((j + 1) * Math.PI) / 8
      const x = Math.cos(a) * 1.611,
        z = Math.sin(a) * 1.611
      k.rod(x, 2.683, z, 1.611 * Math.cos(b), 2.683, 1.611 * Math.sin(b), 0.023, brass, 5)
      if (j % 2 === 0) {
        k.rod(x, 0, z, x, 2.683, z, 0.024, iron, 5)
        k.rod(x, 2.683, z, x * 0.776, 3.467, z * 0.776, 0.026, iron, 5)
        k.rod(x * 0.776, 3.467, z * 0.776, 0, 3.957, 0, 0.026, iron, 5)
      }
      k.rod(0, 4.743, 0, x * 1.19, 4.743, z * 1.19, 0.018, brass, 5)
      k.ball(x, 2.633, z, 0.353, 0.139, 0.338, j % 2 ? '#6d8a57' : '#526e43')
      for (const t of both) {
        const u = x + t * 0.127
        const y = 2.397 + 0.106 * Math.sin(j * 1.44 + t)
        k.tri([x, 2.657, z], [u, y - 0.246, z + 0.117], [u + 0.16, 2.574, z + 0.183], '#809758')
        disc(k, u, y + 0.101, z + 0.22, 0.151, j % 3 ? '#d98398' : '#f5c4cb', 7)
        disc(k, u, y, z + 0.242, 0.087, t > 0 ? '#ebafcb' : '#bc7392', 6)
      }
    }
  })
}

function bottles(k: Kit, wood: string, first: number) {
  k.box(0, first + 0.504, -0.144, 2.719, 1.238, 0.079, wood)
  for (const y of [first, first + 0.571]) {
    k.box(0, y, 0, 2.68, 0.061, 0.344, oak)
    k.box(0, y + 0.496, 0.025, 2.517, 0.041, 0.079, glow)
    for (let i = -5; i <= 5; i++) {
      const x = i * 0.231
      const tint = i % 2 ? '#466051' : '#84502f'
      k.cyl(x, y + 0.156, 0.084, 0.062, 0.071, 0.251, tint, 6)
      k.cyl(x, y + 0.33, 0.084, 0.024, 0.037, 0.124, tint, 6)
      k.box(x, y + 0.161, 0.15, 0.087, 0.108, 0.014, i % 3 ? ivory : '#d9a465')
    }
  }
}

// The rounded bar sits to the right of the host stand, between the arch
// lights. Amber downlights break up the dark timber of the front room.
export function sushiBar(k: Kit) {
  k.at(-1.116, 0, 0, 0, () => lining(k, 12.337, 4.119, 7.393, '#5e5145', '#695b53'))
  k.at(-1.656, 0, -2.881, 0, () => counter(k, 1.526, dark, oak))
  k.at(-0.112, 0, -6.974, 0, () => bottles(k, dark, 1.117))
  k.at(-0.495, 0, -3.887, 0, () => {
    for (let j = 0; j < 4; j++) {
      k.cyl(0, 2.605 + j * 0.212, 0, 0.242, 0.569, 0.183, j % 2 ? oak : dark, 6)
      k.cyl(0, 2.513 + j * 0.212, 0, 0.441, 0.378, 0.04, glow, 6)
    }
    k.cyl(0, 3.724, 0, 0.017, 0.017, 0.815, brass, 5)
  })
  for (const x of [-5.85, -2.893]) {
    k.at(x, 0, -1.407, 0, () => bistro(k, dark, '#98664d'))
    k.at(x, 0, -4.885, 0, () => bistro(k, dark, '#98664d'))
    k.cyl(x, 3.237, -1.459, 0.011, 0.011, 1.766, iron, 6)
    k.ball(x, 2.231, -1.459, 0.196, 0.226, 0.196, glow)
    k.box(x, 1.868, -7.267, 2.693, 2.511, 0.117, '#302824')
    for (let i = -5; i <= 5; i++) k.box(x + i * 0.239, 1.868, -7.138, 0.076, 2.517, 0.142, oak)
  }
  k.at(2.324, 0, -3.717, 0, () => {
    k.cyl(0, 0.504, 0, 1.801, 1.801, 1.008, dark, 22)
    k.cyl(0, 1.047, 0, 2.012, 2.012, 0.082, oak, 22)
    k.cyl(0, 3.398, 0, 2.019, 2.019, 0.926, dark, 22)
    k.cyl(0, 2.916, 0, 1.968, 1.968, 0.046, glow, 22)
    for (let i = -3; i <= 3; i++) {
      const a = i * 0.399
      k.at(0, 0, 0, a, () => {
        k.cyl(0, 0.345, 2.391, 0.052, 0.086, 0.69, brass, 7)
        k.cyl(0, 0.712, 2.391, 0.201, 0.201, 0.058, iron, 9)
        k.box(0, 1.114, 1.802, 0.428, 0.043, 0.219, iron)
        for (let j = -1; j <= 1; j++) {
          k.box(0.124 * j, 1.171, 1.796, 0.092, 0.071, 0.141, ivory)
          k.box(0.124 * j, 1.221, 1.796, 0.099, 0.035, 0.166, j ? '#e37f58' : '#9cb15c')
        }
        k.cyl(0, 2.61, 1.51, 0.012, 0.012, 0.564, brass, 6)
        k.cyl(0, 2.248, 1.51, 0.074, 0.098, 0.169, glow, 8)
      })
    }
  })
}
