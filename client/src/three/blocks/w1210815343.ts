import type { Kit } from '../kit'
import type { BuildingDetail } from './types'
import { courtLamp } from './dolbyCourt'
import { charcoal, cream, oak, rainpipe, sash, sides } from './millLaneJoinery'

// Stuart House from Mill Lane on 25 August 2000. Compare Howarth 64 for
// the timber roundels of the north door and the rebuilt court to its west.
// https://www.cambridge2000.com/cambridge2000/html/0008/P8252186.html
// https://www.greatercambridgeplanning.org/media/fe1ii40k/mill-lane-historic-environment-analysis.pdf#page=44
// https://www.haworthtompkins.com/work/pembroke-college-cambridge
const stone = 'portland:#c7ad8f'
const wall = 'brick:#cf896f'

function corner(k: Kit, x: number, finial: boolean) {
  k.box(x, 4.041, 0.024, 0.493, 8.866, 0.144, stone)
  // Flush joint lines across the face of the rubbed stone dressings.
  for (let i = 1; i < 24; i++) {
    const y = 0.092 + i * 0.342
    k.tri([x - 0.246, y, 0.099], [x + 0.246, y, 0.099], [x + 0.246, y + 0.018, 0.099], '#766654')
    k.tri([x - 0.246, y, 0.099], [x + 0.246, y + 0.018, 0.099], [x - 0.246, y + 0.018, 0.099], '#766654')
  }
  k.box(x, 0.194, 0.048, 0.584, 0.382, 0.191, stone)
  if (finial) {
    k.box(x, 8.836, 0.051, 0.466, 0.788, 0.216, stone)
    k.box(x, 9.229, 0.03, 0.615, 0.124, 0.392, stone)
    k.cyl(x, 9.357, 0.023, 0.124, 0.159, 0.141, stone, 8)
    k.ball(x, 9.574, 0.031, 0.177, 0.186, 0.177, stone)
  }
}

function georgianLight(k: Kit, x: number, upper: boolean) {
  const y = upper ? 6.343 : 2.164
  sash(k, x, y, 1.322, upper ? 2.362 : 2.157, 4)
  const top = upper ? 7.738 : 3.46
  k.box(x, top, 0.034, 1.714, 0.38, 0.101, 'brick:#dc9376')
  k.box(x, top, 0.078, 0.196, 0.409, 0.146, stone)
}

function frieze(k: Kit, w: number, centre: boolean) {
  const y = centre ? 8.378 : 8.208
  k.box(0, 3.856, 0.031, w, 0.287, 0.147, stone)
  k.box(0, y - 0.186, 0.047, w, 0.104, 0.163, cream)
  k.box(0, y + 0.062, 0.093, w + 0.065, 0.181, 0.308, cream)
  k.box(0, y + 0.19, 0.129, w + 0.107, 0.097, 0.423, cream)
  k.box(0, 9.027, 0.003, w + 0.049, 0.084, 0.208, stone)
  const n = Math.round(w / (centre ? 0.433 : 0.586))
  for (let i = 0; i < n; i++) k.box(((i + 0.5) / n - 0.5) * w, y - 0.076, 0.151, 0.158, 0.173, 0.213, cream)
}

function pediment(k: Kit, w: number, north: boolean) {
  const half = w / 2 + 0.192
  const base = 8.575
  const rise = 1.927
  k.tri([-half, base, 0.157], [half, base, 0.157], [0, base + rise, 0.157], wall)
  for (const s of sides) {
    const r = -s * Math.atan2(rise, half)
    const length = Math.hypot(half, rise)
    k.box((s * half) / 2, base + rise / 2, 0.138, length + 0.152, 0.183, 0.426, cream, 0, 0, r)
    k.box(
      (s * half) / 2,
      base + rise / 2 + 0.144,
      0.136,
      length + 0.203,
      0.109,
      0.523,
      'stone:#d8cdbc',
      0,
      0,
      r
    )
    for (let i = 1; i < 10; i++)
      k.box((s * i * half) / 10, base + rise * (1 - i / 10) - 0.164, 0.205, 0.148, 0.142, 0.217, cream, 0, 0, r)
  }
  if (!north) return
  // Gilded central cartouche over the shaded garlands in the tympanum.
  const gilt = 'metal:#d3ac5e'
  k.cyl(0, 9.307, 0.221, 0.528, 0.528, 0.178, charcoal, 16, Math.PI / 2)
  k.cyl(0, 9.307, 0.323, 0.407, 0.407, 0.105, gilt, 16, Math.PI / 2)
  k.cyl(0, 9.307, 0.393, 0.334, 0.334, 0.069, '#764440', 16, Math.PI / 2)
  k.box(0, 9.307, 0.435, 0.089, 0.645, 0.039, '#e7d8b3')
  k.box(0, 9.307, 0.435, 0.645, 0.086, 0.039, '#e7d8b3')
  for (const s of sides) {
    k.rod(s * 0.591, 8.728, 0.267, s * 0.598, 9.655, 0.267, 0.114, charcoal, 7)
    for (let i = 0; i < 7; i++) {
      const a = i / 7,
        b = (i + 1) / 7
      k.rod(
        s * (0.62 + a * 1.464),
        9.317 - 0.296 * Math.sin(a * Math.PI) - 0.282 * a,
        0.223,
        s * (0.62 + b * 1.464),
        9.317 - 0.296 * Math.sin(b * Math.PI) - 0.282 * b,
        0.223,
        0.095,
        charcoal,
        6
      )
    }
  }
}

function carvedDoor(k: Kit) {
  k.box(0, 1.889, 0.046, 2.039, 3.481, 0.121, '#483125')
  for (const s of sides) {
    const x = s * 0.421
    k.box(x, 1.841, 0.109, 0.826, 3.269, 0.091, oak)
    for (const y of [1.02, 2.701]) {
      k.box(x, y, 0.151, 0.608, 1.203, 0.061, '#56341f')
      k.box(x, y, 0.183, 0.516, 1.109, 0.036, oak)
    }
    for (const [r, z, c] of [
      [0.373, 0.176, '#5b3923'],
      [0.306, 0.201, oak],
      [0.246, 0.213, '#704325'],
    ] as const)
      k.cyl(x, 1.904, z, r, r, 0.046, c, 12, Math.PI / 2)
    k.box(s * 0.939, 1.841, 0.092, 0.164, 3.472, 0.186, oak)
  }
  k.box(0, 3.584, 0.167, 2.206, 0.223, 0.408, oak)
  k.box(0, 3.721, 0.204, 2.362, 0.117, 0.562, '#62452e')
  for (let i = -7; i <= 7; i++) k.box(0.137 * i, 3.547, 0.35, 0.072, 0.095, 0.129, '#a47b59')
  k.box(0, 0.087, 0.107, 2.076, 0.221, 0.213, stone)
  courtLamp(k, 0, 3.442)
}

function cafeDoor(k: Kit, x: number) {
  k.box(x, 1.445, 0.071, 1.987, 3.417, 0.133, stone)
  k.box(x, 1.35, 0.114, 1.655, 3.119, 0.113, oak)
  for (const s of sides) k.box(x + s * 0.391, 1.399, 0.177, 0.694, 2.281, 0.053, 'glass:#47585b')
  k.box(x, 2.744, 0.175, 1.449, 0.242, 0.051, 'glass:#687272')
  k.box(x + 0.069, 1.064, 0.212, 0.035, 0.598, 0.052, 'metal:#b78e54')
  k.box(x, 3.211, 0.13, 2.146, 0.168, 0.442, stone)
}

export default {
  id: 'w1210815343',
  name: 'Milstein House garden front',
  view: [-4.842, 257.1, 0.51, 272.542, 5.047],
  wall,
  roof: 'slate:#85807b',
  roofRise: 0,
  eaves: 9.019,
  facade(k, { x, z, w }) {
    if (w > 12) {
      // Retain the mapped Blyth Gardens doorway between the railings.
      const east = x > 0
      frieze(k, w, false)
      for (const s of sides) {
        corner(k, s * (w / 2 - 0.239), false)
        rainpipe(k, s * (w / 2 - 0.673), 8.151)
      }
      for (const u of [-6.038, -2.997, 0, 2.997, 6.038]) {
        georgianLight(k, u, true)
        if (east && u === 0) cafeDoor(k, -0.307)
        else georgianLight(k, u, false)
      }
    } else if (w > 7) {
      frieze(k, w, true)
      for (const s of sides) corner(k, s * (w / 2 - 0.256), true)
      for (const u of [-2.157, 0, 2.157]) {
        georgianLight(k, u, false)
        georgianLight(k, u, true)
      }
      pediment(k, w, z < 280)
    } else {
      frieze(k, w, false)
      const westDoor = z < 280 && x < 0
      const sign = westDoor || x > 10 ? 1 : -1
      corner(k, sign * (w / 2 - 0.245), true)
      georgianLight(k, 0, true)
      if (westDoor) carvedDoor(k)
      else georgianLight(k, 0, false)
    }
    return true
  },
  extra(k) {
    k.at(3.694, 0, 281.342, 0.347, () => {
      // Low ridge with four distinct banks on the sloping roof planes.
      for (const s of sides) {
        const pitch = -s * 0.361
        k.box(s * 2.051, 9.836, 0, 4.486, 0.129, 18.801, 'slate:#8a8580', 0, 0, pitch)
        for (const z of [-4.478, 4.478]) {
          k.box(s * 2.083, 9.957, z, 3.046, 0.083, 5.384, 'glass:#46535c', 0, 0, pitch)
          for (const t of sides)
            k.box(s * 2.083, 10.008, z + t * 0.911, 3.046, 0.034, 0.049, 'metal:#879092', 0, 0, pitch)
        }
        k.box(s * 3.249, 9.409, s * 2.651, 0.925, 2.67, 0.73, wall)
        k.box(s * 3.249, 10.77, s * 2.651, 1.061, 0.173, 0.871, stone)
      }
    })
  },
} satisfies BuildingDetail
