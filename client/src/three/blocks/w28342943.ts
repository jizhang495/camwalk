import type { Kit } from '../kit'
import { casements, hood, labPediment, laneFace } from './agricultureNorth'
import { opening, panel, sheet, stroke } from './botolphMasonry'
import {
  ancaster,
  boards,
  course,
  eaves,
  hip,
  downingRange,
  lights,
  pediment,
  pilaster,
  plum,
  stair,
  steel,
  type Wall,
} from './downingLabs'
import type { BuildingDetail } from './types'

// A. B. Mitchell's former School of Agriculture. The two south fronts
// look almost alike from Downing College. Only the eastern one has a door.
const bronze = 'metal:#83bcae'
const clay = 'agedClay:#594c43'
const arris = '#af9677'

function ground(wall: Wall, x: number, w: number) {
  const { k, holes, stone } = wall
  const reveal = stone === ancaster ? '#ab9477' : 'portland:#aba8a4'
  holes.push(opening(x, w, 1.711, 5.819))
  panel(k, x, 3.765, -0.16, w, 4.108, 'glass:#54636c', 0.89, 0.56)
  for (const s of [-1, 1]) {
    panel(k, x + (w * s) / 4, 3.712, -0.131, 0.03, 4, steel)
    panel(k, x + (w / 2 + 0.046) * s, 3.648, 0.023, 0.137, 3.876, reveal)
  }
  for (let j = 1; j <= 7; j++) panel(k, x, 1.711 + j * 0.503, -0.129, w, 0.029, steel)
  k.box(x, 3.733, -0.03, 0.102, 4.046, 0.198, stone)
  panel(k, x, 3.741, 0.071, w, 0.101, stone)
  k.box(x, 1.605, 0.03, w + 0.356, 0.224, 0.384, stone)
  // Carry each segmental head into the string course between windows.
  const v = (u: number) => 5.796 - 0.286 * u * u
  for (let i = -2; i < 2; i++) {
    const a = i / 2,
      b = (i + 1) / 2,
      l = x + (a * w) / 2,
      r = x + (b * w) / 2
    sheet(k, [l, v(a), 0.04], [r, v(b), 0.04], [r, 5.837, 0.04], [l, 5.837, 0.04], stone)
    stroke(k, l, v(a), r, v(b), 0.181, 0.091, '#675544')
    stroke(k, l, v(a) + 0.112, r, v(b) + 0.112, 0.193, 0.166, stone)
  }
}

function pair(wall: Wall, x: number, w = 1.665, lane = false) {
  const { k } = wall
  ground(wall, x, w)
  if (lane) {
    casements(wall, x, w, 6.904, 10.1, 2, true)
    casements(wall, x, w, 11.862, 14.77, 2)
    return
  }
  lights(wall, x, w, 6.904, 10.1, 2)
  lights(wall, x, w, 11.862, 14.77, 2)
  panel(k, x, 6.483, 0.037, w + 0.243, 0.571, ancaster, 0.88, 0.67)
  panel(k, x, 6.597, 0.049, 0.226, 0.112, '#736250')
  k.box(x, 10.443, 0.083, w + 0.379, 0.123, 0.26, ancaster)
  k.box(x, 10.337, 0.174, 0.362, 0.479, 0.153, ancaster)
  panel(k, x, 11.396, 0.032, w + 0.255, 0.664, ancaster, 0.91, 0.71)
  panel(k, x, 11.448, 0.058, w + 0.061, 0.413, '#c2aa87')
}

function bays(wall: Wall, n: number, border: number, width = 1.696) {
  const { k, w } = wall
  course(wall)
  for (let i = 0; i < n; i++) pair(wall, (w - 2 * border) * ((i + 0.5) / n - 0.5), width)
  k.box(w / 2 - 0.356, 7.624, 0.098, 0.106, 15.524, 0.118, steel)
  k.box(0, 1.118, 0.056, w, 0.254, 0.178, ancaster)
}

function gibbs(wall: Wall, x: number, door: boolean) {
  const { k } = wall
  for (const s of [-1, 1]) {
    const u = x + s * 1.858
    lights(wall, u, 0.621, 1.855, 3.338, 1)
    for (let i = 0; i < 5; i++)
      k.box(x + s * 1.161, 1.155 + i * 0.497, 0.096, i % 2 ? 0.415 : 0.593, 0.466, 0.242, ancaster)
    k.box(u, 3.597, 0.112, 1.625, 0.17, 0.31, ancaster)
    k.box(u, 1.229, 0.078, 1.374, 0.184, 0.257, ancaster)
  }
  if (door) boards(wall, x, 1.819, 5, 3.427, 'oval')
  else {
    lights(wall, x, 1.741, 1.467, 3.388, 2)
    lights(wall, x, 1.741, 0.189, 1.059, 2, 'steel')
  }
  // Deep radial voussoirs and a heavy central console above the fan.
  for (let i = 0; i < 13; i++) {
    const a = (i * Math.PI) / 13,
      b = ((i + 1) * Math.PI) / 13
    const u = (t: number, r: number) => x + Math.cos(t) * r
    const v = (t: number, r: number) => 3.606 + Math.sin(t) * r
    const r = i % 2 ? 1.357 : 1.627
    k.tri([x, 3.606, 0.07], [u(a, 0.879), v(a, 0.879), 0.07], [u(b, 0.879), v(b, 0.879), 0.07], '#665644')
    sheet(
      k,
      [u(a, 0.88), v(a, 0.88), 0.103],
      [u(a, r), v(a, r), 0.149],
      [u(b, r), v(b, r), 0.149],
      [u(b, 0.88), v(b, 0.88), 0.103],
      i % 2 ? arris : ancaster
    )
    stroke(k, u(a, 0.89), v(a, 0.89), u(a, r), v(a, r), 0.162, 0.039, '#75604d')
  }
  k.box(x, 4.121, 0.169, 0.659, 0.528, 0.214, arris)
  for (const s of [-1, 1]) {
    stroke(k, x + s * 1.174, 3.725, x + s * 0.431, 4.104, 0.241, 0.22, ancaster)
    k.cyl(x + s * 0.419, 4.059, 0.222, 0.173, 0.173, 0.132, ancaster, 10, Math.PI / 2)
  }
}

// A triangular hood to the first floor in the large segmental bay.
// The shallow relief stands in for the agricultural carving.
function portal(wall: Wall, x: number, w: number, front: boolean, door = true) {
  const { k } = wall
  const glaze = front ? lights : casements
  if (front) gibbs(wall, door ? 0.378 : 0, door)
  else {
    boards(wall, x, 1.766, 2, 3.016, 'glazed')
    panel(k, x, 4.231, 0.046, 1.797, 2.091, 'glass:#58656b')
    panel(k, x, 4.231, 0.076, 0.065, 2.091, steel)
    panel(k, x, 4.083, 0.068, 1.797, 0.055, steel)
  }
  for (const s of [-1, 1]) {
    const u = x + s * 1.688
    if (!front) lights(wall, u, 0.677, 1.532, 5.255, 1)
    glaze(wall, u, 0.775, 6.579, 9.998, 1)
    glaze(wall, u, 0.775, 11.719, 14.729, 1)
    pilaster(wall, x + s * (w / 2 - 0.396), 0.624)
    const p = x + s * (w / 2 - 0.396)
    for (let j = 0; j < 5; j++) {
      const y = 14.349 - 0.403 * j
      panel(k, p, y, 0.236, 0.135, 0.371, '#79624c')
      for (const side of [-1, 1])
        stroke(k, p, y - 0.152, p + side * (0.204 - j * 0.017), y + 0.115, 0.25, 0.087, '#b09d80')
    }
    if (front) stroke(k, x + s * 1.29, 10.615, x, 11.092, 0.211, 0.192, ancaster)
  }
  glaze(wall, x, 1.82, 6.586, 9.964, 2)
  glaze(wall, x, 1.82, 11.714, 14.723, 2)
  if (!front) {
    // Recessed spandrel and projecting arch over the service door.
    k.box(x, 6.236, 0.058, 2.171, 0.428, 0.149, 'portland:#bdb7a8')
    k.box(x, 6.379, 0.125, 2.02, 0.118, 0.266, 'portland:#83796d')
    panel(k, x, 6.254, 0.142, 0.22, 0.111, '#55534d')
    const crown = (u: number) => 6.05 - 0.3 * u * u
    for (let j = -3; j < 3; j++) {
      const a = j * 0.354,
        b = (j + 1) * 0.354
      stroke(k, x + a, crown(a), x + b, crown(b), 0.221, 0.186, 'portland:#b6ada0')
      stroke(k, x + a, crown(a) - 0.147, x + b, crown(b) - 0.147, 0.212, 0.101, '#56504a')
    }
    hood(k, x)
    labPediment(k, x, w + 0.237, 1.984)
    return
  }
  k.tri([x - 1.322, 10.51, 0.148], [x + 1.322, 10.51, 0.148], [x, 11.086, 0.148], arris)
  k.box(x, 10.496, 0.107, 2.737, 0.154, 0.278, ancaster)
  k.box(x, 10.313, 0.165, 0.314, 0.452, 0.202, ancaster)
  pediment(wall, x, w + 0.237, 1.984, ancaster)
  for (const s of [-1, 1]) {
    for (let i = 0; i < 4; i++) {
      const u = x + s * (0.586 + i * 0.301)
      const v = 16.02 + 0.341 * Math.sin(i * 1.17)
      const tip = u + s * 0.198
      k.tri([u, v - 0.281, 0.135], [u + 0.226, v + 0.011, 0.234], [tip, v + 0.297, 0.171], arris)
      k.tri([u, v - 0.281, 0.135], [tip, v + 0.297, 0.171], [u - 0.204, v, 0.222], '#927d65')
      stroke(k, u, v - 0.09, u + s * 0.175, v + 0.203, 0.253, 0.116, ancaster)
    }
  }
  k.box(x, 16.365, 0.167, 0.861, 0.685, 0.293, arris)
  k.tri([x, 15.727, 0.324], [x + 0.422, 16.056, 0.324], [x - 0.422, 16.056, 0.324], arris)
  k.ball(x, 16.813, 0.163, 0.314, 0.208, 0.194, ancaster)
}

function east(wall: Wall) {
  course(wall)
  const { k } = wall
  for (const s of [-1, 1]) {
    pair(wall, s * 1.141, 1.766)
    pilaster(wall, s * 2.748, 0.698)
    const x = s * 2.756
    k.box(x, 17.481, -1.29, 0.82, 5.441, 0.883, plum)
    k.box(x, 20.105, -1.29, 0.96, 0.159, 0.98, 'brick:#929da9')
    k.box(x, 20.274, -1.29, 1.075, 0.187, 1.087, 'stone:#bcb6ac')
    k.box(x, 20.395, -1.29, 0.96, 0.061, 0.98, 'metal:#565352')
    k.cyl(x, 20.478, -1.29, 0.119, 0.133, 0.124, '#423c3a', 8)
  }
  labPediment(k, 0, 6.708, 2.328)
}

function north(wall: Wall) {
  const { k } = wall
  course(wall)
  // Four pairs with a narrower return light alongside each. The
  // segmental aprons below them leave a shadow over the arched heads.
  for (const x of [-25.597, -22.395, -19.192, -16.002]) {
    pair(wall, x, 1.566, true)
    casements(wall, x + 1.35, 0.61, 6.904, 10.1, 1)
    casements(wall, x + 1.35, 0.61, 11.862, 14.77, 1)
  }
  for (const x of [-11.173, 19.47]) portal(wall, x, 5.883, false)
  const door = -7.046
  boards(wall, door, 1.555, 1, 2.871, 'glazed')
  lights(wall, door, 1.451, 3.506, 5.386, 2)
  casements(wall, door, 1.471, 6.901, 10.093, 2)
  casements(wall, door, 1.471, 11.862, 14.77, 2)
  for (let i = 0; i < 8; i++) pair(wall, -4.382 + i * 2.681, 1.571, true)
  pair(wall, 24.284, 1.584, true)
  k.box(0, 14.998, 0.054, wall.w, 0.114, 0.18, wall.stone)
  for (const x of [-26.984, -24.677, -18.272, -14.146, -8.194, -0.348, 7.691, 15.765, 22.724]) {
    const iron = 'enamel:#4a5055'
    k.rod(x, 0.041, 0.197, x, 14.893, 0.197, 0.066, iron, 7)
    k.rod(x, 14.869, 0.197, x + 0.22, 15.409, 0.366, 0.069, iron, 7)
    for (const y of [1.468, 5.67, 10.918, 14.831]) k.box(x, y, 0.138, 0.171, 0.065, 0.296, steel)
  }
  stair(k, 25.335)
}

// Glass enclosure over the basement ramp, against the east wall of
// the later wing. Retain the path along the base of the wall.
function leanTo(wall: Wall) {
  const { k, w } = wall
  course(wall)
  boards(wall, -4.604, 1.353, 1, 2.656, 'glazed')
  for (const x of [-2.536, 0.602, 3.698]) {
    lights(wall, x, 1.856, 3.358, 5.49, 2)
    lights(wall, x, 1.921, 6.9, 10.054, 2)
    lights(wall, x, 1.925, 11.886, 14.709, 2)
  }
  const width = w - 2.221
  k.box(1.106, 1.469, 0.109, width, 2.894, 0.146, 'glass:#58656a')
  k.box(1.106, 3.203, 0.771, width, 0.091, 1.764, 'glass:#849196', 0.336)
  for (let i = 0; i < 8; i++) {
    const x = 1.106 + width * (i / 7 - 0.5)
    k.box(x, 1.454, 0.201, 0.062, 2.911, 0.079, steel)
    k.rod(x, 3.514, -0.047, x, 2.935, 1.59, 0.039, steel)
  }
  k.box(1.106, 2.92, 1.608, width, 0.121, 0.133, steel)
}

function cupola(k: Kit) {
  const dark = 'metal:#477a73'
  k.box(0, 18.514, 0, 2.621, 3.587, 2.621, bronze)
  k.box(0, 20.19, 0, 2.823, 0.2, 2.839, dark)
  for (const s of [-1, 1]) {
    for (let i = -1; i <= 1; i++) {
      k.box(i * 0.771, 19.12, s * 1.325, 0.046, 1.991, 0.061, dark)
      k.box(s * 1.325, 19.12, i * 0.771, 0.061, 1.991, 0.046, dark)
    }
    for (const t of [-1, 1]) {
      k.box(s, 21.419, t, 0.483, 2.279, 0.483, dark)
      k.cyl(s * 0.765, 21.371, t * 1.212, 0.123, 0.123, 2.3, bronze, 8)
      k.cyl(s * 1.212, 21.371, t * 0.765, 0.123, 0.123, 2.3, bronze, 8)
    }
  }
  k.box(0, 22.59, 0, 2.935, 0.193, 2.935, bronze)
  k.box(0, 22.832, 0, 2.751, 0.29, 2.751, dark)
  k.cyl(0, 23.152, 0, 1.275, 1.275, 0.481, bronze, 16)
  k.ball(0, 23.267, 0, 1.24, 1.195, 1.24, bronze)
  // The small dark openings sit below the standing seams. A straight
  // chord between drum and apex disappears into the dome at mid-height.
  for (let i = 0; i < 8; i++)
    k.at(0, 0, 0, (i * Math.PI) / 4, () => {
      if (i % 2 === 0) {
        k.cyl(0, 23.2, 1.28, 0.205, 0.205, 0.135, bronze, 10, Math.PI / 2)
        k.cyl(0, 23.2, 1.355, 0.117, 0.117, 0.027, '#263938', 10, Math.PI / 2)
      }
      for (let j = 0; j < 4; j++) {
        const a = 0.094 + j * 0.336,
          b = a + 0.336
        k.rod(
          0,
          23.267 + 1.208 * Math.sin(a),
          1.257 * Math.cos(a),
          0,
          23.267 + 1.208 * Math.sin(b),
          1.257 * Math.cos(b),
          0.032,
          dark,
          5
        )
      }
    })
  k.cyl(0, 24.44, 0, 0.175, 0.175, 0.265, dark, 8)
  k.cyl(0, 25.48, 0, 0.032, 0.042, 2.04, steel, 8)
  k.ball(0, 25.255, 0, 0.117, 0.117, 0.117, dark)
  k.box(0.069, 26.123, 0, 0.628, 0.046, 0.051, steel)
  // A pale open finial against the sky. The motif is indistinct.
  for (const s of [-1, 1]) {
    k.rod(0, 26.46, 0, s * 0.24, 26.605, 0, 0.026, 'metal:#c9a45a', 5)
    k.rod(s * 0.24, 26.605, 0, s * 0.178, 26.834, 0, 0.026, 'metal:#c9a45a', 5)
    k.rod(s * 0.178, 26.834, 0, 0, 26.733, 0, 0.026, 'metal:#c9a45a', 5)
  }
}

export default {
  id: 'w28342943',
  name: 'Genetics south entrance and cupola',
  view: [318.474, 223.934, 309.586, 202.959, 9.225],
  wall: plum,
  roof: clay,
  eaves,
  mass(k, site) {
    const face = downingRange(k, site, ancaster)
    face(0, 1, (w) => bays(w, 4, 1.403), plum, true)
    face(4, 5, (w) => bays(w, 9, 0.466), plum, true)
    face(9, 10, (w) => bays(w, 4, 0.827), plum, true)
    for (const [a, b] of [
      [1, 2],
      [3, 4],
      [5, 6],
      [8, 9],
    ])
      face(a, b, (w) => course(w), plum, true)
    for (const [a, b] of [
      [2, 3],
      [6, 8],
    ])
      face(
        a,
        b,
        (wall) => {
          course(wall)
          portal(wall, 0, wall.w, true, a === 6)
        },
        ancaster
      )
    laneFace(k, site, 10, 11, east)
    laneFace(k, site, 11, 17, north)
    face(17, 19, leanTo, plum, true)
    face(19, 20, (w) => bays(w, 3, 0.619), plum, true)
    face(20, 21, (w) => bays(w, 3, 0.401), plum, true)
    face(21, 22, (w) => course(w), plum, true)
    face(22, 0, (w) => bays(w, 4, 0.831), plum, true)
    k.at(270.48, 0, 219.42, 0.397825, () => {
      for (const z of [-3.117, -9.399]) k.at(33.596, eaves, z, 0, () => hip(k, 67.542, 6.304, 3.371, clay))
      k.at(6.646, eaves, -17.202, Math.PI / 2, () => hip(k, 13.021, 10.002, 3.429, clay))
      for (const x of [18.596, 51.806]) {
        k.at(x, eaves, -0.562, Math.PI / 2, () => hip(k, 7.226, 5.943, 2.737, clay))
        k.box(x, 17.781, -0.76, 1.659, 4.623, 1.11, plum)
        k.box(x, 20.133, -0.76, 1.848, 0.186, 1.279, ancaster)
      }
      k.at(35.393, 0, -3.124, 0, () => cupola(k))
      // Low stack just beyond the cupola in the view down the lane.
      // Its depth along the north roof is estimated from the ridge.
      k.at(35.393, 0, -9.399, 0, () => {
        k.box(0, 19.186, 0, 1.85, 1.81, 1.068, plum)
        k.box(0, 20.035, 0, 1.96, 0.11, 1.16, 'brick:#8e9da4')
        k.box(0, 20.161, 0, 2.05, 0.148, 1.22, 'portland:#9a9690')
        k.box(0, 20.268, 0, 1.97, 0.07, 1.17, 'metal:#565554')
        for (const s of [-1, 1]) k.cyl(s * 0.39, 20.346, 0, 0.109, 0.133, 0.114, '#433d38', 8)
      })
    })
    return true
  },
} satisfies BuildingDetail
