import type { Kit } from '../kit'
import { bistro, counter } from '../blocks/displayJoinery'
import { espresso } from '../blocks/marketStreetDisplays'
import { pastryCase } from './hillsShopRooms'
import { pitch, plate, rect } from './magdaleneRiver'
import { bead, cup, disc } from './shopProps'

// 20 Bridge Street, at the corner with Portugal Place.
// https://www.bridgescambridge.com/ shows the corner and both display windows.
// https://indiecambridge.com/indies/bridges-cafe/ shows the service counter,
// the drinks fridge and the position of the plants along the timber ledge.
const white = '#ebe8d4',
  steel = 'metal:#a9a8a1'
const ink = '#22272a',
  gold = '#e2b452',
  blue = 'enamel:#617888',
  chalk = '#eae2ce',
  oak = '#af7838'
const print = { border: false, font: 'Georgia, serif', weight: 500, height: 0.88, pixelsPerMetre: 510 }

function slice(k: Kit, x: number, y: number, z: number, r: number) {
  disc(k, x, y, z, r, gold, 18)
  for (let i = 0; i < 4; i++)
    k.box(x, y, z + 0.003, r * 1.817, 0.078 * r, 0.004, '#917039', 0, 0, (i * Math.PI) / 4)
  disc(k, x, y, z + 0.006, 0.127 * r, '#9a7939', 8)
}

export function cafeName(k: Kit, x: number) {
  slice(k, x - 0.362, 3.301, 0.181, 0.071)
  k.sign(x + 0.086, 3.301, 0.188, 0.702, 0.142, 'Bridges', 'transparent', gold, 0, print)
}

export function blueBlind(k: Kit) {
  // The operator and June 2025 views have it extended. The box stays in place.
  const cloth = '#285d9d'
  k.box(3.5, 3.711, 0.16, 4.9, 0.18, 0.26, cloth)
  k.box(3.5, 3.489, 0.933, 4.784, 0.037, 1.453, cloth, 0.337)
  k.box(3.5, 3.246, 1.617, 4.809, 0.073, 0.062, blue)
  for (const x of [1.233, 5.754]) k.rod(x, 3.648, 0.214, x, 3.232, 1.636, 0.021, blue, 6)
  // A small fruit sign near the return, carried by a single iron fixing.
  k.box(0.157, 4.617, 0.026, 0.131, 0.149, 0.077, ink)
  k.box(0.157, 4.617, 0.508, 0.032, 0.037, 1.087, ink)
  for (const z of [0.297, 0.844]) k.box(0.157, 4.566, z, 0.014, 0.107, 0.018, gold)
  k.at(0.157, 4.207, 0.581, Math.PI / 2, () => {
    k.box(0, 0, 0, 0.738, 0.696, 0.041, '#306d7b')
    for (const yaw of [0, Math.PI])
      k.at(0, 0, 0, yaw, () => {
        slice(k, 0, 0.114, 0.025, 0.146)
        k.sign(0, -0.173, 0.026, 0.576, 0.149, 'Bridges', 'transparent', gold, 0, print)
      })
  })
}

// Keep the doorway shut even where the photograph looks through the open leaf.
export function cafeDoor(k: Kit, x: number, foot: number) {
  const spring = 2.62
  k.at(x, 0, 0, 0, () => {
    k.cyl(0, foot + 0.052, -0.335, 0.813, 0.82, 0.128, 'stone:#bda88b', 16)
    k.box(0, foot + 0.123, -0.267, 1.034, 0.194, 0.584, blue)
    k.box(0, foot + 0.224, -0.31, 1.028, 0.019, 0.501, 'metal:#a99b88')
    plate(k, rect(-0.52, foot + 0.226, 0.52, 3.01), [], 'plateGlass:#789498', -0.196)
    k.box(0, foot + 0.408, -0.153, 0.817, 0.396, 0.068, blue)
    k.box(0, foot + 0.422, -0.118, 0.694, 0.264, 0.031, '#415967')
    k.box(0, 2.44, -0.124, 1.039, 0.112, 0.175, blue)
    for (const s of [-1, 1]) {
      k.box(s * 0.469, 1.305, -0.084, 0.113, 2.242, 0.216, blue)
      k.box(s * 0.476, 2.776, -0.079, 0.084, 0.49, 0.226, blue)
      k.box(s * 0.158, 2.747, -0.09, 0.026, 0.523, 0.029, blue)
      k.box(s * 0.678, foot + 0.166, 0.075, 0.289, 0.361, 0.179, 'stone:#c9b296')
      for (const y of [2.483, 2.587]) k.box(s * 0.677, y, 0.109, 0.353, 0.054, 0.107, blue)
    }
    k.rod(0.365, foot + 0.98, -0.023, 0.365, foot + 1.317, -0.023, 0.02, ink, 6)
    for (const y of [2.565, 2.69, 2.812]) k.box(0, y, -0.025, 0.997, 0.019, 0.022, blue)
    // Fanlight and fluted cheeks below the soffit.
    for (let i = 0; i < 9; i++) {
      const point = (j: number) => [
        0.546 * Math.cos((j * Math.PI) / 9),
        spring + 0.357 * Math.sin((j * Math.PI) / 9),
      ]
      const [a, b] = point(i),
        [c, d] = point(i + 1)
      const w = Math.hypot(c - a, d - b)
      k.box((a + c) / 2, (b + d) / 2, 0.022, w + 0.011, 0.047, 0.077, blue, 0, 0, Math.atan2(d - b, c - a))
    }
    for (const s of [-1, 1])
      for (let j = 0; j < 6; j++) k.box(s * (0.55 + j * 0.047), 2.846, 0.075, 0.018, 0.409, 0.019, '#425764')
    k.box(0.678, 1.563, 0.129, 0.204, 1.019, 0.042, ink)
    k.sign(0.678, 1.951, 0.154, 0.175, 0.048, 'TODAY', 'transparent', chalk, 0, print)
    for (let i = 0; i < 13; i++)
      k.box(0.67, 1.851 - i * 0.057, 0.151, 0.118 + (i % 3) * 0.018, 0.009, 0.005, chalk)
  })
}

function planter(k: Kit, x: number, y: number, z: number) {
  k.box(x, y + 0.076, z, 0.332, 0.147, 0.161, '#b3956c')
  for (let i = -3; i <= 3; i++) {
    const a = i * 0.297
    const leaf = i % 2 ? '#7d9739' : '#527236'
    k.tri(
      [x - 0.048, y + 0.141, z - 0.006 * i],
      [x + 0.048, y + 0.141, z - 0.006 * i],
      [x + 0.236 * Math.sin(a), y + 0.12 + 0.309 * Math.cos(a), z + 0.023 * i],
      leaf
    )
  }
}

function lamps(k: Kit, x: number, z: number) {
  k.cyl(x, 2.626, z, 0.008, 0.008, 0.723, ink, 5)
  k.cyl(x, 2.266, z, 0.051, 0.046, 0.121, 'metal:#a4773e', 7)
  k.cyl(x, 2.112, z, 0.125, 0.098, 0.236, 'plateGlass:#f2d6a5', 8)
  bead(k, x, 2.124, z, 0.049, 0.087, 0.048, 'light:#ffe0a0')
}

export function bridgesRoom(k: Kit, foot: number) {
  k.at(0, foot + 0.22, 0, 0, () => {
    // One continuous room for both windows and the view through the corner.
    pitch(
      k,
      [
        [0.165, 0, -1.219],
        [1.267, 0, -0.118],
        [6.311, 0, -0.118],
        [6.311, 0, -8.242],
        [0.165, 0, -8.242],
      ],
      '#886846'
    )
    k.box(3.244, 2.99, -4.211, 6.151, 0.147, 8.217, '#e4ded0')
    k.box(3.242, 1.448, -8.173, 6.143, 2.946, 0.185, ink)
    k.box(6.217, 1.432, -4.121, 0.138, 2.952, 7.885, '#513f33')
    k.box(4.521, 1.434, -6.138, 3.413, 2.949, 0.14, '#3b3833')
    k.at(4.444, 0, -5.673, 0, () => counter(k, 3.374, ink, oak))
    k.at(5.294, 0.941, -5.631, 0, () => espresso(k, steel, white))
    k.box(4.462, 1.822, -5.94, 3.391, 0.057, 0.228, oak)
    for (let i = 0; i < 13; i++)
      cup(k, 3.086 + 0.166 * i, 1.908, -5.896, 0.069, 0.049, 0.112, i === 2 ? '#cd693d' : white, 7)
    for (let i = 0; i < 3; i++) {
      const x = 3.338 + i * 1.104
      k.box(x, 2.351, -6.048, 1.047, 0.751, 0.066, ink)
      k.sign(x, 2.584, -6.009, 0.781, 0.143, ['COFFEE', 'JUICE', 'LUNCH'][i], 'transparent', chalk, 0, print)
      for (let j = 0; j < 6; j++)
        k.box(x - 0.051, 2.431 - j * 0.064, -6.01, 0.673 + ((i + j) % 3) * 0.071, 0.01, 0.014, chalk)
    }
    k.at(3.941, 0, -3.914, 0, () => pastryCase(k, 2.781, 'slices'))
    k.box(4.023, 0.583, -3.587, 2.591, 0.043, 0.046, steel)
    for (const x of [3.203, 4.695]) lamps(k, x, -3.864)
    // Tall chilled drinks at the end of the counter.
    k.box(5.813, 1.035, -3.968, 0.753, 2.094, 0.683, ink)
    for (let row = 0; row < 5; row++) {
      k.box(5.816, 0.321 + 0.328 * row, -3.528, 0.714, 0.033, 0.238, steel)
      for (let i = 0; i < 5; i++)
        cup(
          k,
          5.567 + i * 0.124,
          0.467 + 0.328 * row,
          -3.544,
          0.037,
          0.048,
          0.24,
          ['#d39642', '#bb652c', '#9d483c', '#87a26e', '#c1c7ca'][row],
          6
        )
    }
    k.box(5.819, 1.974, -3.551, 0.695, 0.05, 0.07, 'light:#f9e8b7')
    // Stools at the front ledge, tables running down Portugal Place.
    k.box(3.748, 0.826, -0.552, 3.912, 0.078, 0.659, oak)
    for (let i = 0; i < 5; i++) {
      const x = 2.145 + 0.795 * i
      planter(k, x, 0.864, -0.343)
      k.cyl(x, 0.592, -1.045, 0.201, 0.21, 0.063, oak, 9)
      for (const s of [-1, 1])
        k.box(x + s * 0.128, 0.298, -1.045, 0.045, 0.612, 0.176, '#574536', 0, 0, s * 0.105)
      cup(k, x + 0.235, 0.969, -0.662, 0.044, 0.039, 0.208, i % 2 ? '#cf6928' : '#90372c', 8)
      k.box(x + 0.239, 1.105, -0.666, 0.011, 0.112, 0.009, '#71a252', 0, 0, 0.112)
    }
    k.box(0.377, 0.604, -4.939, 0.221, 0.071, 5.184, oak)
    for (const d of [3.223, 5.178, 7.042]) {
      k.at(1.034, 0, -d, Math.PI / 2, () => bistro(k, oak, '#48423b'))
      lamps(k, 1.057, -d)
      planter(k, 0.384, 0.638, -d)
    }
  })
}
