import type { Kit } from '../kit'
import { panel } from '../wallPanel'
import { coping, eye, lead, light, pipe, podium, shadow, steel, stock, stone } from './blueBoarCourt'
import type { BuildingDetail } from './types'

const eaves = 9.4
const zinc = 'metal:#868985'

// The lecture theatre stands beyond the little cloister, one building
// farther east than the conspicuous tower and lettering in the court.
function stairDoor(k: Kit, x: number) {
  k.at(x, 0, 0, 0, () => {
    const w = 1.19
    k.box(0, 1.203, 0.092, w + 0.222, 2.89, 0.12, shadow)
    for (const s of [-1, 1]) {
      k.box(s * (w / 2 + 0.149), 1.21, 0.122, 0.135, 2.872, 0.156, stone)
      panel(k, (s * w) / 4, 1.161, 0.165, w / 2 - 0.026, 2.728, '#564438')
      k.box(s * 0.106, 1.18, 0.206, 0.034, 0.428, 0.062, 'metal:#b1915d')
    }
    k.box(0, 2.71, 0.118, w + 0.504, 0.162, 0.246, coping)
  })
}

function flank(k: Kit, w: number, north: boolean) {
  const span = (w - 3.862) / 5
  // A strip of brickwork below the auditorium. The upper wall follows
  // the transverse roof bays and the curtained side of the hall.
  k.box(0, 4.891, 0.063, w + 0.02, 0.196, 0.242, stone)
  k.box(0, 8.674, 0.079, w, 0.156, 0.211, coping)
  for (let i = -2; i <= 2; i++) {
    const x = i * span
    k.box(x, 6.746, 0.052, span - 0.141, 3.312, 0.119, 'stock:#ccaa81')
    light(k, x, 7.842, 0.148, span - 0.496, 0.913)
    panel(k, x, 7.842, 0.212, 0.054, 0.884, steel)
    k.box(x, 7.348, 0.137, span - 0.32, 0.085, 0.259, stone)
    if (i % 2 === 0) {
      k.box(x, 3.576, 0.051, 1.58, 0.637, 0.094, shadow)
      for (let j = -2; j <= 2; j++) panel(k, x, 3.576 + j * 0.103, 0.107, 1.481, 0.049, lead)
    }
  }
  if (north) eye(k, -w / 2 + 1.013, 6.499, 0.512)
  for (const s of [-1, 1]) {
    k.box(s * span * 2.5, 6.71, 0.123, 0.201, 3.482, 0.207, stock)
    pipe(k, s * (w / 2 - 0.368), eaves)
  }
}

// The directions drawing shows a higher gable along the lecture hall
// surrounded by a lower hipped skirt with standing seams on all sides.
function roof(k: Kit) {
  const half = 5.78,
    pitch = 2.17
  for (const s of [-1, 1]) {
    for (const rotation of [0, Math.PI / 2])
      k.at(0, 0, 0, rotation + (s > 0 ? 0 : Math.PI), () => {
        k.tri([-8.88, 0, 8.88], [8.88, 0, 8.88], [-5.78, 1.063, 5.78], zinc)
        k.tri([8.88, 0, 8.88], [5.78, 1.063, 5.78], [-5.78, 1.063, 5.78], zinc)
        k.rod(-8.88, 0, 8.88, -5.78, 1.063, 5.78, 0.061, lead, 6)
        for (let i = -5; i <= 5; i++) k.box(i * 1.056, 0.551, 7.33, 0.052, 0.067, 3.272, lead, 0.33)
      })
    k.at(s * 5.779, 0, 0, (s * Math.PI) / 2, () => {
      k.box(0, 0.99, -0.054, 11.56, 0.579, 0.154, stock)
      k.tri([-half, 1.233, 0.014], [half, 1.233, 0.014], [0, 3.403, 0.014], stock)
      if (s < 0) eye(k, 0, 2.139, 0.534, 0.036)
    })
    k.at(0, 0, 0, s > 0 ? 0 : Math.PI, () => {
      const angle = Math.atan2(pitch, half)
      k.box(0, 1.123, 5.689, 11.573, 0.362, 0.176, steel)
      k.box(0, 2.274, 2.971, 12.158, 0.148, 6.395, zinc, angle)
      for (let i = -5; i <= 5; i++) k.box(i * 1.144, 2.378, 2.972, 0.054, 0.058, 6.319, lead, angle)
      k.box(0, 1.182, 5.988, 12.201, 0.14, 0.144, steel)
    })
  }
  k.box(0, 3.449, 0, 12.263, 0.124, 0.229, lead)
}

export default {
  id: 'w107022566',
  name: 'Winstanley Lecture Theatre south elevation',
  view: [134.894, -322.104, 132.106, -330.577, 4.37],
  wall: stock,
  roof: zinc,
  roofRise: 0,
  eaves,
  facade(k, { x, w }) {
    // Match the mapped wall midpoint in metres.
    const face = Math.round(x * 10) / 10
    if (face === 119.8) return true
    podium(k, w)
    k.box(0, eaves - 0.071, 0.065, w + 0.125, 0.177, 0.648, steel)
    switch (face) {
      case 132.1:
      case 126.8:
        flank(k, w, face === 126.8)
        break
      case 121.6: // The entrance at +2.415 is inside the party wall.
        for (const u of [-2.65, -0.955, 0.74]) {
          light(k, u, 3.382, 0.109, 1.431, 1.768)
          light(k, u, 6.549, 0.106, 1.43, 2.089)
        }
        k.box(-0.955, 4.52, 0.144, 5.119, 0.175, 0.48, stone)
        break
      case 137.6: // stair at the north-east corner, beside the small annex
        stairDoor(k, 7.283)
        for (const u of [-5.375, 0, 5.375]) {
          light(k, u, 7.516, 0.097, 1.317, 1.539)
          k.box(u, 6.659, 0.081, 1.475, 0.136, 0.234, coping)
        }
        for (const u of [-3.763, 3.763]) k.box(u, 5.905, 0.071, 0.376, 6.917, 0.189, stock)
        pipe(k, -7.899, eaves)
        break
      case 123.4:
        eye(k, -0.048, 5.702, 0.695)
        pipe(k, 1.633, eaves)
        break
      case 119.0:
        light(k, 0, 6.763, 0.091, 0.597, 1.91)
        break
    }
    return true
  },
  extra(k) {
    k.at(129.45, eaves, -338.596, 0.3179, () => roof(k))
  },
} satisfies BuildingDetail
