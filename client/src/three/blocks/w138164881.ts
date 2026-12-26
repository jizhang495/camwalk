import type { Kit } from '../kit'
import {
  arch,
  between,
  downpipe,
  edge,
  gault,
  granaryDoor,
  iron,
  lead,
  light,
  pitch,
  quay,
  sash,
  stack,
  stock,
  stone,
  strip,
  tie,
  tile,
  wall,
} from './darwinCollege'
import type { BuildingDetail } from './types'

const eave = 8.7
const ridge = 12.03

function court(k: Kit, w: number) {
  wall(k, w, eave, gault, 2.651)
  for (const x of [-3.26, -0.792, 1.677]) {
    for (const y of [3.724, 6.693]) {
      const h = x < -2 ? 0.828 : 1.385
      light(k, x, y, 1.28, h, x < -2 ? 2 : 4, x < -2 ? 1 : 3)
      if (x > -2) arch(k, x, y + h / 2 + 0.048, 1.338, 0.106)
      tie(k, x - 1.212, y + 0.188)
    }
  }
  for (const x of [-1.924, 2.568]) {
    k.box(x, 7.106, 0.083, 0.072, 0.709, 0.061, iron, 0, 0, 0.244)
    for (const i of [-1, 1]) k.box(x + i * 0.206, 7.106 - i * 0.336, 0.073, 0.307, 0.078, 0.057, iron)
  }
  downpipe(k, w / 2 - 0.364, eave)
  k.box(0, eave - 0.057, 0.03, w + 0.199, 0.127, 0.265, iron)
  for (const x of [-2.932, 2.03])
    k.at(x, eave, -0.393, 0, () => {
      k.box(0, 0.727, -0.889, 1.91, 1.323, 1.828, lead)
      light(k, 0, 0.805, 1.815, 1.065, 4, 2)
      k.box(0, 1.448, -0.743, 2.098, 0.124, 1.944, lead, 0.073)
    })
}

// The 2023 plan shows a sunken area with short flights on both ends.
// Keep the coping and exposed treads within its mapped projection.
function well(k: Kit, w: number) {
  wall(k, w, 2.78, gault)
  k.box(0, 0.072, 0.664, w, 0.238, 1.339, '#5c554a')
  k.box(0, 0.146, 1.319, w + 0.184, 0.636, 0.176, stone)
  for (const s of [-1, 1]) {
    for (let i = 0; i < 3; i++)
      k.box(s * (w / 2 - 0.091 - i * 0.215), 0.254 - i * 0.077, 0.633, 0.216, 0.149, 1.179, stone)
    const x = s * (w / 2 - 0.034)
    k.box(x, 0.128, 0.661, 0.117, 0.619, 1.263, stone)
    k.box(x, 1.247, 0.659, 0.071, 0.08, 1.328, iron)
    for (let i = 0; i < 6; i++) k.box(x, 0.838, 0.079 + i * 0.226, 0.044, 0.864, 0.044, iron)
    k.rod((s * w) / 2, 1.254, 1.319, s * 0.265, 0.964, 1.319, 0.038, iron)
    for (let i = 0; i < 5; i++)
      k.box(s * (w / 2 - i * 0.228), 0.756 - 0.036 * i, 1.319, 0.036, 0.979 - i * 0.072, 0.036, iron)
  }
  k.box(0, 0.964, 1.319, 0.538, 0.077, 0.074, iron)
}

function areaDoor(k: Kit, w: number, x: number) {
  wall(k, w, 2.747, gault)
  arch(k, x, 1.207, 1.13, 0.311)
  k.box(x, 0.324, 0.022, 1.112, 1.869, 0.051, '#584d42')
  k.box(x, 0.337, 0.066, 0.968, 1.762, 0.061, '#dbd8cc')
}

function south(k: Kit, w: number) {
  wall(k, w, eave, gault, 4.981)
  k.box(1.039, 1.929, -0.119, w - 2.071, 6.18, 0.238, gault)
  k.at(-w / 2 + 1.034, 0, -1.512, 0, () => {
    wall(k, 2.131, 5.078, gault)
    k.box(0, 4.968, 0.703, 2.142, 0.165, 1.593, gault)
    granaryDoor(k, 0, 2.03, 1.253, 2.316)
    for (const s of [-1, 1]) {
      k.box(s * 0.946, 2.12, 0.753, 0.193, 5.81, 1.541, gault)
      k.rod(s * 0.743, 2.966, 0.113, s * 0.743, 0.944, 1.662, 0.04, iron)
    }
    for (let i = 0; i < 12; i++) {
      const h = 2.014 - i * 0.181
      k.box(0, h / 2 - 0.144, 0.128 + i * 0.134, 1.691, h + 0.288, 0.143, stone)
      for (const s of [-1, 1]) k.box(s * 0.743, h + 0.439, 0.127 + i * 0.134, 0.034, 0.927, 0.037, iron)
    }
  })
  // The hanging tiles start above the door and meet a brick chimney breast.
  k.box(0, 7.134, 0.012, w - 0.368, 3.139, 0.077, tile)
  k.tri([-w / 2, eave, 0], [w / 2, eave, 0], [0, ridge, 0], tile)
  for (const side of [-1, 1]) {
    k.rod((side * w) / 2, eave, 0.036, 0, ridge, 0.036, 0.093, stone, 4)
    k.at(side * 2.324, 0, 0.069, 0, () => {
      light(k, 0, 6.584, 1.324, 1.733, 2, 2)
      light(k, 0, 9.473, 0.785, 1.059, 2, 2)
    })
  }
  k.box(0, 9.286, 0.114, 1.434, 5.595, 0.49, stock)
  stack(k, 0, 0.026, 12.611, 4)
}

// The deck is straight across three changes of direction in the quay.
// An open canopy terminates it at the Pointed Room and a white bay at the mill.
function verandah(k: Kit, w: number) {
  const left = -w / 2 + 0.124,
    right = w / 2 - 0.134
  k.box(0, 5.093, 0.823, w - 0.123, 0.189, 1.773, sash)
  k.box(0, 5.195, 0.815, w - 0.171, 0.041, 1.732, '#6b645e')
  for (const x of [left, -3.346, -0.899, 1.772, 4.184, right]) {
    const depth = Math.abs(x) > 5 ? 0.04 : x < -3 ? 0.614 : 0.763
    k.box(x, 4.389, depth, 0.116, 1.433, 0.191, sash)
    k.rod(x, 3.741, depth, x, 5.038, 1.659, 0.085, sash, 4)
    k.box(x, 5.735, 1.648, 0.101, 1.15, 0.097, sash)
  }
  k.box(-0.914, 6.213, 1.654, w - 2.09, 0.083, 0.086, sash)
  for (let i = 0; i < 67; i++) strip(k, left + ((i + 0.5) * (w - 2.09)) / 67, 5.693, 1.662, 0.042, 1.01, sash)
  for (const x of [left, -3.346]) {
    k.box(x, 6.368, 1.649, 0.124, 2.331, 0.119, sash)
    for (const sign of [-1, 1])
      k.box(x + sign * 0.203, 7.244, 1.639, 0.104, 0.582, 0.118, sash, 0, 0, -sign * 0.757)
  }
  k.box(left + 1.162, 7.488, 0.854, 2.528, 0.148, 1.828, sash)
  k.box(left + 1.162, 7.661, 0.815, 2.601, 0.139, 1.988, lead, 0.137)
  k.at(right - 0.961, 0, 1.705, 0, () => {
    k.box(0, 6.283, -0.831, 1.977, 2.232, 1.344, sash)
    for (const i of [-1, 0, 1])
      k.at(i * 0.732, 0, -Math.abs(i) * 0.199, i * 0.599, () => {
        k.box(0, 6.298, -0.18, 0.808, 2.236, 0.36, sash)
        light(k, 0, 6.665, 0.709, 1.363, 1, 2, 'glass:#79817d')
      })
    k.box(0, 7.495, -0.787, 2.162, 0.157, 1.864, lead, 0.095)
  })
}

function riverDormers(k: Kit) {
  for (const x of [-2.357, 2.357])
    k.at(x, eave, 1.059, 0, () => {
      k.box(0, 0.633, -1.194, 2.236, 1.54, 2.382, sash)
      light(k, 0, 0.641, 2.158, 1.401, 6, 3)
      const apex: [number, number] = [0, -1.47]
      pitch(k, [-1.355, 0.186], [1.355, 0.186], 1.438, apex, apex, 2.768, tile)
      for (const side of [-1, 1]) {
        const z = side * 1.355
        const a: [number, number] = [z, 0.186],
          b: [number, number] = [z, -2.417],
          back: [number, number] = [0, -2.893]
        if (side > 0) pitch(k, a, b, 1.438, apex, back, 2.768, tile)
        else pitch(k, b, a, 1.438, back, apex, 2.768, tile)
        k.rod(z, 1.438, 0.186, 0, 2.768, -1.47, 0.075, '#b47957', 5)
      }
    })
  k.box(0, 9.417, -0.862, 2.602, 0.984, 1.924, lead)
  k.at(0, 0, 0.112, 0, () => light(k, 0, 9.364, 1.675, 0.776, 4, 2))
  k.box(0, 8.911, 0.322, 2.59, 0.111, 0.828, tile, 0.176)
  k.box(0, 10.956, -2.046, 1.314, 1.116, 1.901, lead)
  k.at(0, 0, -1.08, 0, () => light(k, 0, 10.903, 1.164, 0.859, 3, 2))
  k.box(0, 11.543, -1.99, 1.535, 0.125, 2.23, lead)
}

const model: BuildingDetail = {
  id: 'w138164881',
  name: 'Old Granary river balcony',
  view: [-162.7, 321.7, -187.38, 320.1, 4.6],
  mass(k, { points: p }) {
    const southRidge = between(p[7], p[9]),
      northRidge = between(p[0], p[12])
    edge(k, p[0], p[7], (w) => court(k, w))
    edge(k, p[0], p[1], (w) => areaDoor(k, w, 0.61))
    edge(k, p[1], p[5], (w) => well(k, w))
    edge(k, p[5], p[6], (w) => areaDoor(k, w, 0.422))
    edge(k, p[6], p[7], (w) => wall(k, w, 2.714, gault))
    pitch(k, p[0], p[7], 2.66, p[1], p[6], 2.663, stone)
    pitch(k, p[1], p[6], 2.663, p[5], p[5], 2.671, stone)
    edge(k, p[7], p[9], (w) => south(k, w))
    edge(k, p[12], p[0], (w) => {
      wall(k, w, eave, gault)
      k.tri([-w / 2, eave, 0], [w / 2, eave, 0], [0, ridge, 0], gault)
    })

    for (let i = 9; i < 12; i++)
      edge(k, p[i], p[i + 1], (w) => {
        wall(k, w, eave, gault)
        quay(k, w)
        tie(k, -w / 2 + 0.365, 1.667)
        k.box(0, eave - 0.078, 0.051, w + 0.147, 0.137, 0.248, iron)
        if (i === 9) {
          light(k, 0.135, 6.296, 1.09, 2.178, 2, 4)
          downpipe(k, -w / 2 + 0.129, eave)
        } else if (i === 10) {
          for (const x of [-1.806, 2.032]) {
            light(k, x, 4.441, 0.974, 0.939, 2, 2)
            light(k, x, 6.364, 1.058, x > 0 ? 2.274 : 1.761, 2, 4)
          }
          light(k, 2.021, 1.563, 0.983, 0.676, 2, 1)
          downpipe(k, -0.583, eave)
          tie(k, -0.212, 7.582)
        } else {
          downpipe(k, w / 2 - 0.145, eave)
          tie(k, w / 2 - 0.393, 1.667)
        }
      })
    edge(k, p[9], p[12], (w) => {
      verandah(k, w)
      riverDormers(k)
    })
    pitch(k, p[0], p[7], eave, northRidge, southRidge, ridge, tile)
    const a = between(southRidge, northRidge, 0.199),
      b = between(southRidge, northRidge, 0.753)
    pitch(k, p[9], p[10], eave, southRidge, a, ridge, tile)
    pitch(k, p[10], p[11], eave, a, b, ridge, tile)
    pitch(k, p[11], p[12], eave, b, northRidge, ridge, tile)
    k.rod(southRidge[0], ridge, southRidge[1], northRidge[0], ridge, northRidge[1], 0.106, '#976749', 6)
    stack(k, northRidge[0], northRidge[1], 12.515, 3)
    return true
  },
}
export default model
