import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import type { BuildingDetail } from './types'
import {
  arch,
  cornice,
  iron,
  ketton,
  lantern,
  pitch,
  rail,
  sides,
  strip,
  trim,
  weathered,
} from './clareOldCourt'

// Burrough and Essex's chapel. Five glazed bays face the forecourt, whereas
// the three arches on Trinity Lane are blind. Essex omitted the stone facing
// and the giant order on the hidden north side.
// https://georgiangroup.org.uk/wp-content/uploads/2020/10/GGJ_2000_08_BRUSHE.pdf
// https://www.cambridge2000.com/cambridge2000/html/0003/P3190283.html
const lead = 'metal:#929598'
const lights = [-5.735, -1.428, 2.812, 7.061, 11.33]

function ashlar(k: Kit, x: number, w: number, count: number) {
  rail(k, x, w, count)
  k.box(x, 0.36, 0.023, w, 2.798, 0.13, 'stone:#bea483')
  for (let i = 0; i < 5; i++) k.box(x, 0.48 + 0.286 * i, 0.089, w, 0.261, 0.104, 'stone:#e4c798')
  k.box(x, 1.913, 0.102, w, 0.294, 0.244, trim)
  k.box(x, 2.158, 0.126, w, 0.163, 0.244, ketton)
  k.box(x, 10.309, 0.086, w, 0.182, 0.296, trim)
  k.box(x, 10.493, 0.081, w, 0.183, 0.253, weathered)
  for (let i = 0; i < count * 5; i++) {
    k.box(x + ((i + 0.5) / (count * 5) - 0.5) * w, 10.922, 0.127, 0.198, 0.254, 0.246, ketton)
  }
}

function pilaster(k: Kit, x: number) {
  k.box(x, 5.885, 0.038, 0.678, 7.326, 0.266, ketton)
  k.box(x, 2.452, 0.102, 0.818, 0.391, 0.305, trim)
  k.box(x, 9.355, 0.144, 0.714, 0.141, 0.224, weathered)
  k.box(x, 9.76, 0.134, 0.707, 0.673, 0.335, trim)
  for (const s of sides) {
    k.box(x + s * 0.286, 9.719, 0.313, 0.107, 0.548, 0.231, ketton, 0, 0, -s * 0.397)
    k.cyl(x + s * 0.361, 9.963, 0.37, 0.129, 0.129, 0.158, weathered, 8, Math.PI / 2)
  }
  k.box(x, 10.126, 0.166, 1.091, 0.191, 0.498, trim)
}

function chapelLight(k: Kit, x: number, stained: boolean, front: boolean) {
  const tint = stained ? 'leaded:#404769' : 'leaded:#445e68'
  const rim = front ? trim : 'brick:#c58a70'
  const y = 6.456,
    spring = 8.404
  k.box(x, y, 0.044, 2.493, 3.904, 0.139, front ? weathered : 'brick:#946449')
  k.box(x, y, 0.119, 2.069, 3.896, 0.065, tint)
  arch(k, x, spring, 0.151, 1.035, 1.035, 0.211, tint, rim)
  k.box(x, spring + 1.157, 0.206, 0.245, 0.376, 0.165, rim)
  k.box(x, 4.422, 0.162, 2.584, 0.181, 0.387, rim)
  // The glass sits behind the iron saddle bars. The red light nearest
  // Trinity Lane has a taller blue and gold panel in the middle.
  if (stained) {
    const ruby = 'leaded:#663441'
    const blue = 'leaded:#374b72'
    const gold = '#c6a780'
    strip(k, x, 6.554, 0.165, 1.702, 3.7, ruby)
    arch(k, x, spring, 0.165, 0.851, 0.797, 0.048, ruby, gold)
    strip(k, x, 6.376, 0.179, 1.036, 1.78, blue)
    arch(k, x, 7.266, 0.179, 0.518, 0.518, 0.042, blue, gold)
    for (const s of sides) {
      strip(k, x + s * 0.854, 6.554, 0.181, 0.044, 3.7, gold)
      strip(k, x + s * 0.539, 6.376, 0.19, 0.042, 1.78, gold)
    }
    // A small rosette above the pale figure within the blue inset.
    const petal = (a: number, r: number): [number, number, number] => [
      x + r * Math.cos(a),
      8.384 + r * Math.sin(a),
      0.185,
    ]
    for (let i = 0; i < 8; i++) {
      const a = (i * Math.PI) / 4
      k.tri(petal(a - 0.306, 0.161), petal(a, 0.459), petal(a + 0.306, 0.161), i % 2 ? gold : blue)
    }
    k.cyl(x, 8.384, 0.182, 0.115, 0.115, 0.021, gold, 8, Math.PI / 2)
    k.cyl(x + 0.04, 7.189, 0.195, 0.144, 0.144, 0.024, gold, 8, Math.PI / 2)
    k.tri([x - 0.297, 5.707, 0.194], [x + 0.194, 5.707, 0.194], [x + 0.085, 7.12, 0.194], '#a49489')
    k.tri([x - 0.297, 5.707, 0.194], [x + 0.085, 7.12, 0.194], [x - 0.166, 6.843, 0.194], '#d1c2a0')
  }
  for (let i = 1; i <= 6; i++) strip(k, x, 4.506 + i * 0.664, 0.231, 2.067, 0.034, iron)
  for (const s of sides) {
    strip(k, x + s * (stained ? 0.596 : 0.341), 6.819, 0.219, 0.029, 4.612, iron)
    if (front) {
      k.box(x + s * 0.966, 4.121, 0.128, 0.261, 0.411, 0.239, weathered)
      k.box(x + s * 0.966, 4.245, 0.203, 0.312, 0.221, 0.226, trim)
    }
  }
}

function forecourt(k: Kit, w: number) {
  // The first 7.74 m of this edge meet the east range of Old Court.
  ashlar(k, 3.87, w - 7.74, 6)
  for (const x of [-7.83, -3.558, 0.697, 4.937, 9.19, 13.468, 15.532]) pilaster(k, x)
  for (const [i, x] of lights.entries()) {
    chapelLight(k, x, i === 4, true)
    k.box(x, 0.422, 0.154, 1.372, 0.723, 0.054, '#484042')
    arch(k, x, 0.781, 0.181, 0.686, 0.268, 0.141, '#484042', ketton, true)
    for (let j = -2; j <= 2; j++) strip(k, x + j * 0.226, 0.511, 0.202, 0.045, 0.892, iron)
  }
  const end = 14.497
  for (const [y, h] of [
    [3.401, 1.445],
    [6.682, 4.107],
    [9.35, 0.604],
  ]) {
    k.box(end, y, 0.037, 1.101, h, 0.096, weathered)
    k.box(end, y - 0.019, 0.083, 0.946, h - 0.134, 0.062, 'stone:#e3caa5')
  }
  k.cyl(end, 3.435, 0.129, 0.379, 0.379, 0.094, iron, 16, Math.PI / 2)
  for (let i = 0; i < 4; i++)
    k.box(end, 3.435, 0.181, 0.052, 0.477, 0.039, 'metal:#b6935b', 0, 0, (i * Math.PI) / 4)
  k.box(13.862, 5.481, 0.141, 0.074, 10.876, 0.089, iron)
}

// https://commons.wikimedia.org/wiki/File:Clare_College_Chapel_-_geograph.org.uk_-_5893861.jpg
function lane(k: Kit, w: number) {
  ashlar(k, 0, w, 3)
  for (const x of [-4.877, -1.778, 1.778, 4.877]) pilaster(k, x)
  for (const i of [-1, 0, 1]) {
    const x = 3.329 * i
    const r = i ? 0.913 : 1.071
    const spring = i ? 7.228 : 8.41
    const foot = i ? 4.121 : 4.519
    const blind = 'stone:#d5b78e'
    k.box(x, (spring + foot) / 2, 0.017, 2 * r, spring - foot, 0.096, blind)
    arch(k, x, spring, 0.065, r, r, 0.161, blind, ketton)
    if (i) {
      for (const y of [3.304, 9.262]) {
        k.box(x, y, 0.042, 1.834, 0.899, 0.097, weathered)
        k.box(x, y - 0.015, 0.082, 1.679, 0.788, 0.081, 'stone:#dac09b')
      }
    } else {
      k.box(0, 9.558, 0.181, 0.268, 0.295, 0.165, trim)
      k.box(0, 4.416, 0.129, 2.606, 0.205, 0.389, trim)
      for (const s of sides) k.box(s * 0.889, 4.098, 0.096, 0.247, 0.432, 0.262, ketton)
    }
  }
  // Wrought wall bracket at the south corner above the railings.
  k.box(-4.787, 4.103, 0.467, 0.074, 0.067, 0.765, iron)
  k.cyl(-4.787, 4.384, 0.81, 0.258, 0.142, 0.493, '#b8b39f', 4)
  k.cyl(-4.787, 4.735, 0.81, 0.056, 0.321, 0.199, iron, 4)
  k.cyl(-4.787, 4.072, 0.81, 0.188, 0.12, 0.106, iron, 4)
  for (const s of sides) k.box(-4.787 + s * 0.196, 4.391, 0.81, 0.039, 0.547, 0.049, iron, 0, 0, -s * 0.224)
}

export default {
  id: 'w139308033',
  name: 'Clare Chapel lantern and forecourt',
  view: [-106.631, -124.72, -116.253, -140.619, 6.383],
  wall: ketton,
  roof: lead,
  eaves: cornice - 0.117,
  roofRise: 0,
  facade(k, { w, h, yaw }) {
    k.at(0, h - cornice, 0, 0, () => {
      if (Math.sin(yaw) > 0.92) lane(k, w)
      else if (Math.cos(yaw) > 0.92) forecourt(k, w)
      else if (Math.cos(yaw) < -0.92) {
        k.box(0, 5.133, 0.006, w - 0.146, 12.467, 0.081, 'brick:#c38a6d')
        k.box(0, 11.329, 0.078, w, 0.189, 0.274, trim)
        for (const x of lights) chapelLight(k, -x, false, false)
      }
    })
    return true
  },
  extra(k, { points: p }, h) {
    k.at(0, h - cornice, 0, 0, () => {
      const west: Vec2 = [-131.54, -144.412],
        east: Vec2 = [-109.756, -146.572]
      pitch(k, p[5], p[2], west, east, 1.481, lead)
      pitch(k, p[2], p[1], east, east, 1.481, lead)
      pitch(k, p[1], p[0], east, west, 1.481, lead)
      pitch(k, p[0], p[5], west, west, 1.481, lead)
      lantern(k, -131.322, -144.43, true)
    })
  },
} satisfies BuildingDetail
