import type { Kit } from '../kit'
import { plate, pitch } from './magdaleneRiver'
import type { Vec2 } from '../../geo'

const black = '#1d2022',
  chalk = '#f0eee5',
  bronze = '#bdb5a9'

/** Painted lettering on the two salon fascias. */
export function salonName(k: Kit, x: number, y: number, z: number, w: number, h: number) {
  k.sign(x, y, z, w, h, 'TONI&GUY', 'transparent', bronze, 0, {
    height: 0.922,
    weight: 900,
    pixelsPerMetre: 480,
  })
}

// Projection and lettering scale from Smb1001's 14 August 2022 view.
// https://commons.wikimedia.org/wiki/File:10_Bridge_Street,_Cambridge.jpg
export function salonBlade(k: Kit, x: number, y: number) {
  k.box(x, y + 0.284, 0.548, 0.031, 0.033, 1.19, black)
  k.box(x, y + 0.284, 0.025, 0.068, 0.191, 0.061, black)
  for (const z of [0.316, 0.997]) k.box(x, y + 0.226, z, 0.02, 0.105, 0.022, black)
  k.at(x, y, 0.649, Math.PI / 2, () => {
    k.box(0, 0, 0, 0.935, 0.367, 0.065, black)
    for (const a of [0, Math.PI])
      k.at(0, 0, 0, a, () => {
        k.sign(0, 0, 0.036, 0.867, 0.212, 'TONI&GUY', 'transparent', chalk, 0, {
          height: 0.76,
          weight: 900,
          pixelsPerMetre: 480,
        })
      })
  })
}

/** Original paper silhouettes in the suspended campaign frames.
 * https://commons.wikimedia.org/wiki/File:16_Round_Church_Street,_Cambridge.jpg */
function display(k: Kit, x: number, y: number, i: number) {
  const hair = ['#493533', '#aa865a', '#3c302e', '#a78d70'][i],
    coat = ['#312e31', '#90ad9e', '#d9d1c2', '#a79780'][i],
    skin = ['#a97058', '#e9b894', '#c38b73', '#e0ae8e'][i],
    frame = 'metal:#95928e'
  k.at(x, y, -0.353, 0, () => {
    k.box(0, 0, 0, 0.738, 1.113, 0.035, frame)
    k.box(0, 0, 0.019, 0.708, 1.087, 0.004, i % 2 ? '#e8e2d6' : '#ded7cc')
    for (const x of [-0.26, 0.26]) k.box(x, 0.694, 0, 0.008, 0.292, 0.007, frame)
    const card = (points: Vec2[], tint: string, d: number) => plate(k, points, [], tint, d)
    const low = [0.092, -0.224, -0.051, 0.142][i]
    card(
      [
        [-0.209, low],
        [-0.191, 0.32],
        [-0.143, 0.407],
        [-0.05, 0.46],
        [0.082, 0.441],
        [0.174, 0.38],
        [0.2, 0.266],
        [0.192, low - 0.032],
      ],
      hair,
      0.022
    )
    card(
      [
        [-0.067, 0.057],
        [-0.139, 0.147],
        [-0.125, 0.313],
        [0.094, 0.336],
        [0.141, 0.193],
        [0.092, 0.11],
        [0.062, 0.066],
        [0.079, -0.009],
        [0.146, -0.046],
        [0, -0.193],
        [-0.159, -0.068],
        [-0.065, -0.018],
      ],
      skin,
      0.024
    )
    card(
      [
        [0.155, 0.188],
        [0.115, 0.356],
        [-0.064 + 0.041 * i, 0.392],
        [-0.164, 0.281],
        [-0.18, 0.128],
        [0.041, 0.304],
      ],
      hair,
      0.026
    )
    card(
      [
        [-0.34, -0.524],
        [-0.324, -0.165],
        [-0.256, -0.081],
        [-0.084, -0.023],
        [0.01, -0.14],
        [0.099, -0.027],
        [0.314, -0.109],
        [0.348, -0.524],
      ],
      coat,
      0.029
    )
    k.sign(0.213, -0.467, 0.034, 0.234, 0.052, 'TONI&GUY', 'transparent', i === 0 ? chalk : black, 0, {
      height: 0.81,
      weight: 800,
      pixelsPerMetre: 760,
    })
  })
}

function transfer(k: Kit, x: number, y: number, z: number, w: number) {
  k.box(x, y, z, w, 0.399, 0.018, '#aaaead')
  k.sign(x, y + 0.076, z + 0.012, w * 0.88, 0.13, 'TONI&GUY', 'transparent', black, 0, {
    weight: 900,
    height: 0.84,
    pixelsPerMetre: 610,
  })
  k.sign(x, y - 0.087, z + 0.012, w * 0.694, 0.078, 'HAIRDRESSING', 'transparent', black, 0, {
    weight: 600,
    height: 0.74,
    pixelsPerMetre: 620,
  })
}

export function windowCampaign(k: Kit, foot: (n: number) => number) {
  for (const [i, x] of [6.894, 7.975, 9.058, 11.262].entries()) display(k, x, foot(x) + 1.283, i)
  transfer(k, 10.388, foot(10.388) + 1.436, -0.2, 0.711)
  transfer(k, 4.659, foot(4.659) + 1.433, -0.141, 1.228)
  k.sign(0.956, foot(0.9) + 1.454, -0.273, 0.816, 0.182, 'TONI&GUY', 'transparent', '#d4d4ce', 0, {
    height: 0.77,
    weight: 900,
    pixelsPerMetre: 510,
  })
  k.box(3.028, foot(3) + 1.426, -0.256, 0.594, 0.811, 0.026, '#222725')
  for (const [i, label] of ['TONI&GUY', 'CUT', 'COLOUR', 'STYLE'].entries()) {
    const y = foot(3) + 1.719 - i * 0.186
    k.sign(3.025, y, -0.237, i ? 0.283 : 0.501, 0.077, label, 'transparent', chalk, 0, {
      weight: 700,
      height: 0.83,
      pixelsPerMetre: 660,
    })
    k.box(3.028, y - 0.079, -0.239, 0.507, 0.007, 0.009, '#ada195')
  }
  salonName(k, 8.996, 2.388, 0.058, 1.267, 0.243)
}

// The operator’s interior shows black wall panelling, tall slim mirrors,
// aqua-edged glass shelves, dark seats and timber boards.
// https://toniandguy.com/pages/cambridge
function chair(k: Kit, x: number, z: number) {
  const metal = 'metal:#afaeac'
  k.cyl(x, 0.031, z, 0.204, 0.25, 0.051, metal, 11)
  k.cyl(x, 0.232, z, 0.039, 0.049, 0.374, metal, 7)
  k.box(x, 0.428, z, 0.524, 0.105, 0.513, black)
  k.box(x, 0.651, z + 0.242, 0.528, 0.403, 0.067, black)
  for (const s of [-1, 1]) k.box(x + s * 0.245, 0.559, z, 0.058, 0.228, 0.466, black)
  for (const s of [-1, 1])
    k.rod(x + s * 0.187, 0.412, z - 0.193, x + s * 0.187, 0.205, z - 0.352, 0.011, metal, 5)
  k.rod(x - 0.193, 0.205, z - 0.352, x + 0.193, 0.205, z - 0.352, 0.017, metal, 6)
}

function station(k: Kit, x: number, z: number) {
  const steel = 'metal:#aaa8a2'
  k.at(x, 0, z, 0, () => {
    k.box(0, 1.248, 0.083, 0.757, 1.91, 0.042, 'glass:#586264')
    k.box(0, 1.144, 0.267, 0.804, 0.033, 0.386, '#95c6bc')
    for (const s of [-1, 1]) {
      k.box(0.396 * s, 1.298, 0.113, 0.035, 2.114, 0.057, steel)
      k.box(0.298 * s, 1.298, 0.113, 0.17, 1.673, 0.019, 'glass:#72787a')
    }
    k.box(0, 0.307, 0.072, 0.721, 0.061, 0.094, steel)
    chair(k, 0, 1.014)
  })
}

function products(k: Kit, x: number, z: number) {
  k.box(x, 1.043, z, 1.37, 2.146, 0.117, black)
  k.box(x, 0.374, z + 0.181, 1.371, 0.743, 0.37, '#535452')
  for (let i = 0; i < 3; i++) {
    const y = 0.902 + i * 0.377
    k.box(x, y, z + 0.165, 1.28, 0.021, 0.27, '#64817d')
    for (let j = 0; j < 7; j++) {
      const u = x - 0.493 + j * 0.167,
        h = 0.202 + 0.025 * ((i + j) % 3),
        color = j % 3 ? chalk : '#333c40'
      k.cyl(u, y + h / 2, z + 0.174, 0.039, 0.046, h, color, 7)
      k.cyl(u, y + h + 0.019, z + 0.174, 0.025, 0.026, 0.046, black, 6)
    }
  }
}

export function salon(k: Kit, ground: number, q: Vec2[]) {
  k.at(0, ground, 0, 0, () => {
    // The party wall steps around the back of the old corner house.
    pitch(
      k,
      [
        [q[0][0], 0, 0],
        [11.968, 0, 0],
        [11.968, 0, -5.422],
        ...[q[3], q[4], q[5]].map(([x, d]): [number, number, number] => [x, 0, -d]),
      ],
      'oak:#aa805c'
    )
    k.box(6.016, 2.364, -2.791, 11.953, 0.139, 5.36, '#efece0')
    k.box(1.954, 2.364, -7.452, 4.04, 0.139, 4.146, '#efece0')
    k.box(8.036, 1.172, -5.371, 7.947, 2.418, 0.137, '#292c30')
    k.box(11.945, 1.162, -2.792, 0.097, 2.431, 5.472, '#272b30')
    k.box(3.957, 1.186, -7.441, 0.162, 2.413, 4.159, '#25282b')
    k.box(1.951, 1.12, -9.477, 4.194, 2.453, 0.133, '#2a2b2d')
    for (const x of [4.192, 8.598]) k.box(x, 1.134, -4.963, 0.425, 2.468, 0.662, 'stock:#ad7e62')
    for (const x of [5.256, 6.551, 7.792, 9.536, 10.85]) station(k, x, -5.293)
    for (const z of [-6.339, -7.902]) k.at(3.831, 0, z, -Math.PI / 2, () => station(k, 0, 0))
    products(k, 1.941, -9.396)
    products(k, 3.396, -2.847)
    k.box(2.702, 0.463, -1.797, 1.957, 0.922, 0.741, '#4a5554')
    k.box(2.702, 0.969, -1.797, 2.009, 0.086, 0.817, 'stone:#f0ecdf')
    k.box(2.639, 1.179, -1.801, 0.43, 0.291, 0.05, black)
    k.box(2.638, 1.031, -1.803, 0.084, 0.191, 0.095, black)
    // Tubular chrome legs and black pads just behind the first bay.
    for (const x of [4.088, 4.932]) chair(k, x, -1.263)
    for (const x of [1.25, 3.035, 5.426, 7.143, 9.705, 10.922])
      for (const z of [-0.856, -3.935]) k.cyl(x, 2.288, z, 0.068, 0.067, 0.014, 'light:#fff1d5', 8)
  })
}
