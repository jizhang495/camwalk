import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { between, edge, iron, lead, pitch, slate, stone, wall } from './darwinCollege'
import type { BuildingDetail } from './types'

const brick = 'stock:#eee2c4'
const oak = '#907458'
const boards = '#b6a38a'
const dark = 'glass:#303c41'
const roof = 'metal:#59606a'

// The acoustic wall turns with Silver Street. Its only openings under
// the timber clerestory are at the west end beside the Granary link.
function street(k: Kit, w: number, west: boolean) {
  wall(k, w, 3.426, brick)
  k.box(0, 3.398, -0.024, w + 0.027, 0.113, 0.337, stone)
  const solid = west ? 2.74 : 0
  const count = west ? 8 : 10
  k.box(-solid / 2, 3.867, -0.113, w - solid, 0.84, 0.153, dark)
  for (let i = 0; i <= count; i++)
    k.box(((w - solid) * i) / count - w / 2, 3.856, -0.033, 0.137, 0.853, 0.194, oak)
  for (const y of [3.506, 4.182]) k.box(-solid / 2, y, 0.006, w - solid, 0.093, 0.143, oak)
  k.box(0, 4.245, 0, w + 0.124, 0.167, 0.52, roof)
  if (west) {
    k.box(w / 2 - solid / 2, 3.811, -0.123, solid, 0.842, 0.239, brick)
    const door = w / 2 - 1.33
    k.box(door, 1.387, 0.02, 1.278, 2.809, 0.072, '#70634d')
    k.box(door, 1.288, 0.062, 1.111, 2.734, 0.062, 'stock:#d9cba9')
    k.box(door, 2.887, 0.024, 1.488, 0.219, 0.213, stone)
    k.box(door + 0.428, 1.334, 0.121, 0.065, 0.187, 0.061, iron)
  }
}

function riverStair(k: Kit) {
  k.box(2.45, 3.375, 0.08, 4.885, 4.839, 0.164, dark)
  for (const x of [0.142, 2.437, 4.737]) k.box(x, 3.44, 0.174, 0.14, 4.954, 0.183, oak)
  k.box(2.415, 3.398, 0.177, 4.798, 0.153, 0.18, oak)
  for (let i = 0; i < 16; i++) k.box(0.203 + 0.278 * i, 0.599 + 0.175 * i, 0.766, 0.289, 0.086, 1.189, boards)
  for (const z of [0.241, 1.359]) {
    k.box(2.292, 1.815, z, 5.318, 0.191, 0.096, '#948878', 0, 0, 0.562)
    k.box(2.292, 2.934, z, 5.318, 0.087, 0.093, oak, 0, 0, 0.562)
    for (let i = 0; i < 5; i++) k.box(0.07 + i * 1.111, 1.001 + 0.698 * i, z, 0.069, 1.094, 0.091, oak)
  }
}

function readingBays(k: Kit) {
  wall(k, 26.55, 3.19, brick)
  k.box(0, -0.394, 0.024, 26.55, 0.189, 0.281, stone)
  // Four pairs of small lights to the computing rooms below.
  for (let i = 0; i < 8; i++) {
    const x = -6.771 + i * 2.699
    k.box(x, 2.027, 0.027, 0.704, 1.058, 0.089, oak)
    k.box(x, 2.027, 0.092, 0.572, 0.91, 0.052, i % 3 ? dark : 'glass:#67747d')
  }
  k.at(-13.275, 0, 0, 0, () => {
    riverStair(k)
    for (const x of [8.01, 13.437, 18.823, 24.229]) {
      k.rod(x, 0.97, 0.052, x, 3.102, 1.229, 0.106, oak, 4)
      k.box(x, 3.078, 0.627, 0.146, 0.196, 1.48, oak)
    }
    k.box(15.492, 3.217, 0.692, 22.225, 0.215, 1.433, '#867968')
    k.box(15.534, 4.621, -0.141, 22.097, 2.627, 0.286, dark)
    // The upper run alternates glazed study bays with split stable doors.
    for (let i = 0; i < 15; i++) {
      const x = 8.031 + (i + 0.5) * 1.18
      if (i % 5 === 2) {
        k.box(x, 4.591, 1.119, 1.181, 2.569, 0.153, oak)
        for (const y of [3.906, 5.184]) k.box(x, y, 1.232, 1.087, 1.207, 0.139, boards)
        k.box(x, 4.569, 1.319, 1.097, 0.068, 0.083, oak)
      } else {
        k.box(x, 4.591, 1.167, 1.18, 2.566, 0.11, oak)
        k.box(x, 4.988, 1.226, 1.061, 1.528, 0.068, i % 3 ? 'glass:#40505a' : 'glass:#687985')
        k.box(x, 3.74, 1.237, 1.061, 0.763, 0.067, boards)
      }
    }
    for (const [x, w] of [
      [4.51, 3.514],
      [25.732, 4.881],
    ]) {
      k.box(x + w / 2, 4.313, 1.315, w, 0.094, 0.085, oak)
      const count = Math.round(w / 0.58)
      for (let i = 0; i <= count; i++) k.box(x + (i * w) / count, 3.818, 1.315, 0.054, 1.034, 0.063, oak)
    }
    for (const x of [8.029, 25.731]) k.box(x, 4.578, 0.545, 0.106, 2.614, 1.071, boards)
    k.box(28.608, 3.217, 0.692, 4.013, 0.215, 1.433, '#867968')
    k.box(30.621, 4.313, 0.671, 0.094, 0.09, 1.365, oak)
    k.box(30.621, 3.818, 0.622, 0.066, 1.034, 0.069, oak)
    k.box(0.126, 3.21, 1.359, 0.172, 5.519, 0.183, oak)
    k.box(0.126, 3.102, 0.74, 0.182, 0.179, 1.486, oak)
    k.box(0.078, 0.494, 0.761, 0.684, 0.159, 1.428, stone)
    // Narrow flat canopy of the gallery, with the high strip of vents behind.
    k.box(13.259, 5.916, 0.187, 26.988, 0.158, 3.054, lead)
    k.box(13.259, 5.844, 1.507, 27.02, 0.12, 0.183, oak)
    k.box(13.27, 6.668, -1.016, 26.564, 1.373, 0.237, 'glass:#51606c')
    for (let i = 0; i <= 13; i++) k.box(0.051 + i * 2.033, 6.639, -0.851, 0.143, 1.48, 0.24, oak)
    for (const y of [6.196, 6.953, 7.236]) k.box(13.267, y, -0.874, 26.578, 0.112, 0.157, oak)
    k.box(13.269, 7.343, -0.788, 26.904, 0.133, 0.765, roof)
  })
}

function bridgeEnd(k: Kit, river: Vec2, corner: Vec2, streetEnd: Vec2) {
  // The lower gable faces the bridge approach. A taller block sits back
  // from the road and a square timber-clad ventilator rises alongside.
  const start: Vec2 = [26.55, 0]
  const row = between(corner, river, 0.304),
    link = between(streetEnd, start, 0.281)
  // The square gable is seen obliquely behind the high clerestory.
  // Its ridge parallels the water and the upper oak strip faces the pond.
  for (const [a, b] of [
    [river, row],
    [link, start],
  ])
    edge(k, a, b, (w) => {
      wall(k, w, 8.664, brick)
      k.tri([-w / 2, 8.664, 0], [w / 2, 8.664, 0], [0, 10.01, 0], brick)
      for (const side of [-1, 1]) k.rod((side * w) / 2, 8.664, 0.037, 0, 10.01, 0.037, 0.09, roof, 4)
    })
  edge(k, start, river, (w) => {
    wall(k, w, 8.664, brick)
    k.box(-0.406, 7.776, 0.061, 5.876, 1.744, 0.169, oak)
    for (let i = 0; i < 5; i++) k.box(-2.686 + i * 1.14, 7.781, 0.166, 1.029, 1.466, 0.082, 'glass:#607683')
    k.box(0, 8.653, 0.075, w + 0.277, 0.147, 0.433, roof)
    for (const y of [1.93, 4.489]) {
      const h = y < 2 ? 1.147 : 2.332
      k.box(-0.731, y, 0.04, 1.403, h, 0.133, oak)
      k.box(-0.731, y, 0.113, 1.223, h - 0.174, 0.061, dark)
    }
    k.box(2.555, 0.569, 0.036, 0.384, 0.225, 0.114, iron)
  })
  edge(k, row, link, (w) => wall(k, w, 8.664, brick))
  const near = between(link, start),
    far = between(row, river)
  pitch(k, start, river, 8.664, near, far, 10.01, slate)
  pitch(k, row, link, 8.664, far, near, 10.01, slate)
  const centre = between(streetEnd, corner),
    mid = between(link, row)
  edge(k, corner, streetEnd, (w) => {
    wall(k, w, 4.595, brick)
    k.tri([-w / 2, 4.595, 0], [w / 2, 4.595, 0], [0, 5.485, 0], brick)
    for (const sign of [-1, 1]) k.rod((sign * w) / 2, 4.595, 0.032, 0, 5.485, 0.032, 0.069, stone, 4)
    k.box(-2.731, 3.562, 0.03, 0.956, 1.159, 0.127, '#93826e')
    for (const i of [-1, 0, 1]) k.box(-2.731 + i * 0.297, 3.562, 0.102, 0.186, 1.053, 0.044, '#b6a690')
  })
  edge(k, row, corner, (w) => wall(k, w, 4.595, brick))
  edge(k, streetEnd, link, (w) => wall(k, w, 4.595, brick))
  pitch(k, streetEnd, link, 4.595, link, link, 5.36, brick)
  pitch(k, row, corner, 4.595, mid, centre, 5.485, lead)
  pitch(k, streetEnd, link, 4.595, centre, mid, 5.485, lead)
  k.at(34.331, 0, -8.326, 0, () => {
    k.box(0, 6.227, 0, 1.846, 5.543, 1.88, '#9e927d')
    for (const yaw of [0, Math.PI / 2, Math.PI, (3 * Math.PI) / 2])
      k.at(0, 0, 0, yaw, () => {
        for (const x of [-0.794, -0.264, 0.264, 0.794]) k.box(x, 6.736, 0.942, 0.047, 4.415, 0.041, '#796e60')
        k.box(0, 7.737, 0.946, 1.89, 0.079, 0.089, iron)
      })
    k.box(0, 9.087, 0, 1.99, 0.198, 2.012, lead)
  })
}

const model: BuildingDetail = {
  id: 'w33181398',
  name: 'Darwin reading gallery on the Mill Pond',
  view: [-152.63, 303.6, -172.55, 292.23, 3.55],
  mass(k, { points: p }) {
    const [x, z] = p[1]
    const yaw = Math.atan2(z - p[0][1], p[0][0] - x)
    const c = Math.cos(yaw),
      s = Math.sin(yaw)
    const [river, , joint, west, turn, corner] = p.map(
      ([u, v]): Vec2 => [(u - x) * c - (v - z) * s, (u - x) * s + (v - z) * c]
    )
    const east = between(turn, corner, (26.55 - turn[0]) / (corner[0] - turn[0]))
    k.at(x, 0, z, yaw, () => {
      edge(k, turn, west, (w) => street(k, w, true))
      edge(k, east, turn, (w) => street(k, w, false))
      const crown: Vec2 = [west[0], -0.894]
      edge(k, west, joint, (w) => wall(k, w, 4.315, brick))
      edge(k, joint, crown, (w) => wall(k, w, 5.712, brick))
      edge(k, crown, [0, 0], (w) => wall(k, w, 5.946, oak))
      pitch(k, west, joint, 4.315, joint, joint, 5.712, brick)
      pitch(k, joint, crown, 5.712, crown, crown, 7.347, brick)
      k.at(13.275, 0, 0, 0, () => readingBays(k))
      // Warp the sheet roof between the broken street eave and straight river edge.
      for (const [a, b] of [
        [east, turn],
        [turn, west],
      ]) {
        pitch(k, a, b, 4.315, [a[0], -0.894], [b[0], -0.894], 7.347, roof)
        for (let i = 0; i < 9; i++) {
          const [u, v] = between(a, b, i / 9)
          k.rod(u, 4.344, v, u, 7.377, -0.894, 0.028, lead, 4)
        }
      }
      bridgeEnd(k, river, corner, east)
    })
    return true
  },
}
export default model
