import type { Kit } from '../kit'
import type { BuildingDetail } from './types'

// James Cubitt and Partners. Ground plan and the Queen's Lane elevation,
// The Architectural Review, December 1968, pp. 432–3, photograph 2.
// https://www.usmodernist.org/ARUK/ARUK-1968-12.pdf#page=71
const stone = 'portland:#ded3bb',
  wash = 'portland:#b5ac99',
  metal = 'metal:#777d82',
  bronze = 'metal:#3f413f',
  pane = 'glass:#596976',
  brick = 'brick:#cc8672'

function pair(k: Kit, x: number, y: number) {
  k.box(x, y, 0.042, 1.564, 1.895, 0.126, stone)
  k.box(x, y, 0.11, 1.394, 1.794, 0.065, bronze)
  for (const side of [-1, 1])
    k.box(x + side * 0.336, y, 0.142, 0.609, 1.667, 0.035, side > 0 ? pane : 'glass:#77828c')
  k.box(x, y - 0.995, 0.106, 1.677, 0.144, 0.279, wash)
}

function mansard(k: Kit, w: number, h: number) {
  // A steep apron directly over the lane joins the measured high roof
  // several metres back. Close both cheeks where the neighbours step down.
  k.box(0, h + 1.517, -0.716, w, 3.451, 0.116, metal, -0.444)
  k.box(0, h + 3.079, -3.242, w, 0.14, 3.652, metal)
  for (const s of [-1, 1]) {
    const u = s * (w / 2 - 0.063)
    k.tri([u, h, 0], [u, h, -1.512], [u, h + 3.112, -1.512], metal)
    k.box(u, h + 1.527, -3.246, 0.113, 3.099, 3.569, metal)
  }
  k.box(0, h + 1.503, -5.027, w, 3.101, 0.118, metal)
  for (let i = -3; i <= 3; i++) {
    const u = i * 2.487 - 0.268
    k.box(u, h + 1.276, -0.845, 1.614, 2.547, 1.54, 'metal:#a9aaa2')
    k.box(u, h + 2.557, -0.878, 1.718, 0.081, 1.741, 'metal:#646760')
    k.at(u, h + 1.349, -0.101, 0, () => pair(k, 0, 0))
  }
}

function endBay(k: Kit) {
  // Canted lights at the west end of the double-height hall. Compress
  // the heel of the bay to the mapped pavement edge.
  k.box(0, 1.029, 0.077, 3.415, 2.081, 0.212, stone)
  k.box(0, 4.955, 0.079, 3.412, 5.878, 0.161, wash)
  for (const s of [-1, 1]) {
    k.at(s * 1.441, 0, 0.104, s * 0.31, () => {
      k.box(0, 4.809, 0.011, 0.578, 5.477, 0.052, bronze)
      k.box(0, 4.786, 0.046, 0.419, 5.316, 0.025, pane)
      for (const y of [3.977, 5.679]) k.box(0, y, 0.068, 0.505, 0.062, 0.041, bronze)
    })
    k.box(s * 0.568, 4.791, 0.166, 1.157, 5.527, 0.064, bronze)
    k.box(s * 0.568, 4.791, 0.202, 1.043, 5.368, 0.033, s === 1 ? pane : 'glass:#6d7883')
  }
  for (const y of [3.977, 5.679]) k.box(0, y, 0.223, 2.302, 0.073, 0.046, bronze)
  for (const y of [1.967, 7.699]) {
    k.box(0, y, 0.121, 3.517, 0.204, 0.241, stone)
    k.box(0, y + 0.091, 0.141, 2.422, 0.091, 0.217, 'metal:#938879')
  }
  k.box(0, 8.241, 0.164, 3.464, 0.963, 0.32, stone)
  k.box(0, 10.133, 0.062, 3.362, 2.795, 0.186, wash)
  k.at(0, 0, 0.141, 0, () => pair(k, 0, 10.151))
  k.box(0, 11.691, 0.218, 3.629, 0.347, 0.691, stone)
}

export default {
  id: 'w157588876',
  name: 'St Catharine’s Hall bay on Queens’ Lane',
  view: [-92.133, 72.145, -84.684, 84.091, 5.411],
  wall: 'portland:#d5ccbb',
  roof: metal,
  facade(k, { w, h, x, yaw }) {
    if (Math.sin(yaw) < -0.94) {
      // Wrap the masonry around the exposed north-west corner.
      k.box(-0.021, h / 2, 0.008, w + 0.042, h + 0.033, 0.052, brick)
      k.box(-0.087, 0.325, 0.064, w + 0.174, 0.698, 0.129, wash)
      k.box(-0.087, 4.357, 0.073, w + 0.174, 0.18, 0.166, stone)
      k.box(-0.087, h - 0.239, 0.079, w + 0.174, 0.302, 0.207, stone)
      k.box(0, h - 0.019, 0.134, w, 0.129, 0.32, metal)
      for (const s of [-1, 1]) {
        for (let i = 0; i < 3; i++) {
          const u = s * (2.652 + 2.181 * i) - 0.268
          k.box(u, 2.459, 0.062, 1.389, 1.928, 0.141, stone)
          k.box(u, 2.456, 0.14, 1.327, 0.895, 0.104, bronze)
          k.box(u, 2.471, 0.182, 1.201, 0.757, 0.053, 'glass:#4e5050')
          k.box(u, 1.889, 0.111, 1.452, 0.121, 0.213, wash)
          pair(k, u, 6.683)
          pair(k, u, 10.148)
        }
      }
      k.at(-0.268, 0, 0, 0, () => endBay(k))
      mansard(k, w, h)
    } else if (Math.cos(yaw) < -0.9 && x < -80) {
      // Only the western end of the return clears the service wing.
      k.box(w / 2 - 1.523, h / 2, 0.009, 3.114, h, 0.063, brick)
      for (const y of [0.343, 4.357, h - 0.24])
        k.box(w / 2 - 1.482, y, 0.08, 3.196, y < 1 ? 0.674 : 0.206, 0.19, stone)
      k.box(w / 2 - 0.586, h / 2, 0.155, 0.098, h, 0.128, bronze)
    }
    return true
  },
} satisfies BuildingDetail
