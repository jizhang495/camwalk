import type { Kit } from '../kit'
import type { BuildingDetail } from './types'
import {
  ashlar,
  battlement,
  coping,
  dormer,
  drain,
  gault,
  iron,
  joinery,
  lancet,
  lead,
  lights,
  newCourtCourses,
  portal,
  stack,
  tile,
  weathered,
} from './corpusCourts'

const lime = 'plaster:#aba296'
const rubble = 'rubble:#b7a892'
const frame = '#514944'

// Old Court, left to right, from the Master's former rooms across the
// five-light oriel and the two hall windows to Wilkins's stairhall.
function buttress(k: Kit, x: number) {
  k.box(x, 2.429, 0.074, 0.521, 4.921, 0.237, weathered)
  k.box(x, 0.379, 0.082, 0.718, 0.83, 0.307, ashlar)
  k.box(x, 4.978, 0.072, 0.581, 0.421, 0.24, weathered, -0.401)
  k.box(x, 5.778, 0.021, 0.456, 1.39, 0.222, weathered)
  k.box(x, 6.517, 0.064, 0.501, 0.334, 0.218, ashlar, -0.604)
}

function oldLodge(k: Kit, w: number) {
  // The eastern 9.9 m is shared with the east range. The narrow sash
  // next to the rain head belongs to this wall, at the bend in the court.
  const door = 5.44
  k.box(2.866, 0.312, 0.044, 3.453, 0.621, 0.137, weathered)
  k.box(7.496, 0.312, 0.044, 2.364, 0.621, 0.137, weathered)
  lights(k, 2.212, 1.048, 1.243, 1.823, 2, frame, 'glass:#505761')
  lights(k, 2.228, 4.608, 1.154, 1.859, 2, joinery, 'glass:#535461')
  portal(k, door, 1.481, 2.886, 'gate', weathered)
  // Narrow round-headed centre to the broad black and white upper frame.
  k.box(door, 5.441, 0.03, 4.019, 2.123, 0.112, frame)
  for (const s of [-1, 1]) lights(k, door + 1.157 * s, 4.536, 1.349, 1.832, 2, joinery, 'glass:#43464c', 5.783)
  lancet(k, door, 4.549, 0.874, 1.992, 1, 'glass:#373942', frame)
  // The old carved pelican in its piety over the door. Keep the folded
  // wings and nest as relief shapes at the scale of the court.
  const wood = '#615346'
  for (const s of [-1, 1]) {
    k.box(door + s * 0.244, 3.767, 0.114, 0.186, 0.639, 0.151, wood, 0, 0, -s * 0.457)
    k.box(door + s * 0.337, 4.033, 0.131, 0.119, 0.298, 0.144, wood, 0, 0, s * 0.272)
  }
  k.ball(door, 3.663, 0.167, 0.155, 0.203, 0.103, wood)
  k.rod(door - 0.054, 3.698, 0.186, door - 0.117, 3.95, 0.138, 0.052, wood)
  k.rod(door - 0.127, 3.936, 0.148, door + 0.039, 3.764, 0.21, 0.032, wood)
  k.box(door, 3.401, 0.124, 0.651, 0.111, 0.171, wood)
  buttress(k, w / 2 - 0.508)
  drain(k, 3.118, 7.018)
}

function oriel(k: Kit, w: number) {
  k.box(0, 3.515, 0.013, w, 7.148, 0.064, 'stone:#c9b497')
  k.box(0, 0.616, 0.059, w, 1.241, 0.178, weathered)
  k.box(0, 1.23, 0.08, w + 0.147, 0.159, 0.206, ashlar)
  lights(k, 0, 1.519, 3.151, 4.116, 5, ashlar, 'glass:#77665b', 3.127)
  k.box(0, 4.552, 0.151, 3.217, 0.091, 0.108, ashlar)
  k.box(0, 5.876, 0.067, w, 0.367, 0.225, weathered)
  k.box(0, 6.147, 0.064, w + 0.089, 0.118, 0.258, coping)
  k.box(0, 6.636, -0.127, w + 0.061, 0.072, 1.248, tile, 0.694)
}

function hall(k: Kit, w: number) {
  for (const u of [-1.604, 1.61]) {
    lancet(k, u, 2.489, 1.829, 3.697, 3, lead, weathered)
    k.box(u, 3.922, 0.136, 1.869, 0.106, 0.101, weathered)
  }
  buttress(k, 0)
  buttress(k, w / 2 - 0.252)
  k.box(0, 0.679, 0.07, w, 0.127, 0.192, weathered)
}

function passage(k: Kit, w: number, north: boolean) {
  if (north) {
    k.box(0, 4.562, 0.009, w, 9.177, 0.067, gault)
    battlement(k, 0, 9.104, w, gault, 2)
    portal(k, 0, 1.353, 2.901, 'board')
    lancet(k, 0, 4.115, 1.71, 3.325, 3, lead, weathered)
  } else {
    const door = -2.201
    k.box(0, 4.213, 0.009, w, 8.573, 0.065, ashlar)
    newCourtCourses(k, w, door)
    portal(k, door, 1.261, 2.945, 'board')
    lancet(k, door, 4.172, 1.262, 2.947, 2)
    drain(k, 2.739, 7.903)
  }
}

function laneGable(k: Kit, w: number, small: boolean) {
  if (small) {
    // Lower projecting rubble gable by the garden gate.
    const rise = 1.735
    k.box(0, 3.505, 0.002, w, 7.183, 0.064, rubble)
    k.tri([-w / 2, 7.09, 0.035], [w / 2, 7.09, 0.035], [0, 7.09 + rise, 0.035], rubble)
    for (const side of [-1, 1]) {
      const pitch = -side * Math.atan2(rise, w / 2)
      const d = Math.hypot(w / 2, rise)
      k.box((side * w) / 4, 7.069 + rise / 2, -1.959, d, 0.133, 4.031, 'slate:#92929a', 0, 0, pitch)
      k.box((side * w) / 4, 7.157 + rise / 2, 0.064, d + 0.19, 0.194, 0.283, weathered, 0, 0, pitch)
      k.box(side * (w / 2 - 0.111), 3.551, 0.048, 0.228, 7.133, 0.171, weathered)
    }
    lights(k, 0.046, 1.079, 0.884, 1.486, 2, weathered)
    lights(k, 0.107, 4.237, 0.547, 1.712, 1, weathered)
  } else {
    // The adjoining run of dormers north from [84.53,77.3] is already
    // painted on w148880402 in OldCavendish. Stop at its quoin.
    k.box(w / 2 - 0.14, 3.48, 0.044, 0.241, 7, 0.172, weathered)
    lights(k, -1.854, 1.109, 0.497, 0.649, 1, weathered)
    lights(k, 1.502, 0.939, 1.034, 1.46, 2, weathered)
    lancet(k, 0.578, 3.821, 1.572, 2.977, 3, lead, weathered)
    lights(k, -1.414, 7.728, 1.209, 1.042, 2, ashlar)
  }
}

function roof(k: Kit) {
  // The ridge runs towards Free School Lane. Carry the old tile slopes
  // across the stair gable but stop short of the new Hall and its turret.
  k.at(56.95, 0, 82.2, 0.17583, () => {
    const pitch = Math.atan2(3.337, 5.269)
    for (const side of [-1, 1])
      k.box(14.002, 8.738, 5.153 + side * 2.635, 28.207, 0.137, 6.271, tile, side * pitch)
    k.box(14.022, 10.453, 5.153, 28.236, 0.141, 0.21, 'slate:#947d66')
    for (const s of [-1, 1]) {
      k.at(s > 0 ? 28.079 : -0.023, 0, 5.153, (s * Math.PI) / 2, () => {
        k.tri([-5.287, 7.068, 0], [5.287, 7.068, 0], [0, 10.471, 0], lime)
        for (const u of [-1, 1])
          k.box(u * 2.595, 8.801, 0.021, 6.341, 0.185, 0.196, weathered, 0, 0, -u * pitch)
      })
    }
    k.box(14.006, 7.036, -0.132, 28.1, 0.139, 0.191, iron)
    k.box(23.457, 7.021, 10.485, 9.317, 0.143, 0.177, iron)
    for (const x of [1.459, 4.683, 8.344, 11.663, 14.672])
      k.at(x, 0, 0, Math.PI, () => dormer(k, 0, 7.991, -1.199))
    for (const x of [20.121, 23.608, 26.632]) dormer(k, x, 8.029, 9.187)
    for (const x of [9.977, 23.809]) stack(k, x, 5.088, 9.503, 12.286, 1.337)
    // The link between courts rises past the medieval string course.
    k.box(-1.451, 8.018, 2.029, 2.934, 2.171, 5.156, gault)
    k.box(-0.663, 7.742, 7.372, 3.946, 1.504, 6.718, ashlar)
    k.box(-1.58, 9.125, 1.74, 2.696, 0.121, 4.625, weathered)
  })
}

export default {
  id: 'w148880387',
  name: 'Former hall and lodge on Corpus Christi Old Court',
  view: [59.608, 60.309, 63.489, 81.019, 4.98],
  wall: lime,
  roof: tile,
  roofRise: 0,
  facade(k, { x, z, w }) {
    if (x < 56 && z < 82.5) passage(k, w, true)
    else if (z > 92.1) passage(k, w, false)
    else if (z < 81 && x > 72 && x < 80) oldLodge(k, w)
    else if (z < 81 && x > 63 && x < 67) oriel(k, w)
    else if (z < 83 && x > 57 && x < 63) hall(k, w)
    else if (x > 88 || (x > 84 && z < 82)) laneGable(k, w, x > 88)
    else if (x > 86) {
      // The short return behind the railing on the lane, 15 January 2017.
      k.box(0, 3.482, 0.002, w, 7.156, 0.07, rubble)
      k.box(0, 1.212, 0.057, 1.487, 2.466, 0.09, '#302823')
      k.box(0, 2.488, 0.072, 1.659, 0.146, 0.171, weathered)
      for (let j = -6; j <= 6; j++) k.box(j * 0.146, 0.751, 0.148, 0.029, 1.581, 0.041, iron)
      for (const y of [0.337, 1.406]) k.box(0, y, 0.144, w, 0.051, 0.049, iron)
      k.box(0, 2.31, 0.153, 0.158, 0.212, 0.107, '#eedaba')
      drain(k, -0.967, 7)
    } else if (x > 80) {
      // South openings to the Bursar's Garden, below the old upper rooms.
      for (const u of [-4.649, -1.4, 1.737, 4.889]) {
        if (u < -4) portal(k, u, 1.367, 2.765, 'panel', weathered)
        else lights(k, u, 0.876, 1.623, 1.923, 2, weathered, 'glass:#53515a')
        lights(k, u, 4.238, 1.537, 2.044, 2, joinery, 'glass:#55575a', 5.376)
      }
      drain(k, 3.264, 7.056)
    }
    return true
  },
  extra: roof,
} satisfies BuildingDetail
