import { opening, panel } from './botolphMasonry'
import {
  bands,
  bronze,
  casement,
  dress,
  glazedEntry,
  group,
  lantern,
  plumStock,
  zinc,
} from './downingArchaeology'
import { downingRange, type Wall } from './downingLabs'
import type { BuildingDetail } from './types'

const eaves = 15.9

// The 4-2-2 groups facing Tennis Court Road have a common six-light
// window over the two pairs. The last, narrow stack has black frames.
function street(wall: Wall) {
  const { k, holes, base, grade } = wall
  const door = 3.967
  for (const [x, w, n] of [
    [-4.321, 3.722, 4],
    [0.331, 1.706, 2],
    [door, 1.706, 2],
  ]) {
    group(wall, x, w, n)
    panel(k, x, 4.268, 0.048, w + 0.233, 0.943, dress, 0.98, 0.82)
    if (x !== door) casement(wall, x, w - 0.481, 0.339, 3.298, n, false, 0.722)
  }
  casement(wall, -4.321, 3.722, 12.182, 14.067, 4)
  casement(wall, 2.149, 5.351, 12.182, 14.067, 6)
  for (const y of [5.169, 8.961, 12.387]) casement(wall, 5.977, 0.601, y, y + 1.759, 1, false, 0)
  const y = grade(door)
  holes.push(opening(door, 1.332, base, 3.355))
  panel(k, door, (base + 3.355) / 2, -0.16, 1.332, 3.355 - base, '#392b23')
  panel(k, door, y + 1.085, -0.139, 1.219, 2.163, '#835330', 1, 0.71)
  for (let i = -3; i <= 3; i++) panel(k, door + 0.169 * i, y + 1.083, -0.114, 0.02, 2.159, '#5f3a24')
  k.box(door - 0.475, y + 1.027, -0.069, 0.036, 0.256, 0.062, 'metal:#bd9967')
  for (let i = 0; i < 6; i++) panel(k, door, 2.388 + i * 0.16, -0.14, 1.241, 0.106, zinc)
  k.box(-1.659, 7.906, 0.082, 0.108, 15.885, 0.141, bronze)
  bands(wall, eaves)
  // Recess the narrow joint where the end of Jackson's museum wall
  // projects 17.5 mm onto this frontage.
  const joint = -wall.w / 2 + 0.047
  holes.push(opening(joint, 0.094, base, eaves, 0.026))
  panel(k, joint, (base + eaves) / 2, -0.026, 0.094, eaves - base, plumStock)
}

function court(wall: Wall) {
  const { k } = wall
  group(wall, -1.021, 3.621, 4)
  casement(wall, -1.021, 3.621, 12.178, 14.12, 4, true, 0.77)
  panel(k, -1.021, 4.298, 0.082, 3.813, 0.896, dress, 0.94, 0.7)
  for (const y of [4.976, 8.489, 11.992]) casement(wall, 2.834, 0.901, y, y + 2.907, 1, true, 0.375)
  // The two mapped ground openings are unequal. The August 2024
  // approach shows a guard rail across the broad one and door at right.
  casement(wall, -1.032, 3.101, 0.283, 3.253, 4, false, 0.764)
  glazedEntry(wall, 2.996, 1.712, 0)
  k.box(4.017, 7.817, 0.138, 0.108, 15.787, 0.143, bronze)
  for (const y of [0.313, 0.69, 1.014]) k.box(-1.072, y, 0.189, 4.512, 0.044, 0.05, bronze)
  for (let i = -2; i <= 2; i++) k.box(-1.072 + i * 1.129, 0.496, 0.186, 0.043, 1.089, 0.053, bronze)
  bands(wall, eaves)
  // Recessed strip under the upper brickwork.
  k.box(0, 16.379, -0.336, 8.078, 0.998, 0.248, bronze)
  for (let i = -3; i <= 3; i++) panel(k, i * 1.13, 16.394, -0.191, 0.987, 0.872, 'glass:#6785a3')
  k.box(0, 17.276, -0.602, 8.118, 0.861, 0.583, plumStock)
  k.box(0, 17.761, -0.577, 8.288, 0.133, 0.807, zinc)
}

function stairBay(wall: Wall) {
  const { k, w } = wall
  const n = w > 2.3 ? 3 : 2
  casement(wall, 0, n === 3 ? w - 1.014 : 0.762, 0.637, 3.106, n - 1, false)
  group(wall, 0, w - 0.317, n)
  casement(wall, 0, w - 0.32, 12.211, 14.156, n, true, 0.775)
  bands(wall, eaves)
  k.box(0, 16.734, -0.076, w + 0.021, 1.702, 0.163, dress)
  panel(k, 0, 16.762, 0.022, w - 0.27, 1.382, 'glass:#778aa2', 1, 0.753)
  for (let i = 0; i <= n; i++) panel(k, (w - 0.276) * (i / n - 0.5), 16.747, 0.042, 0.057, 1.414, bronze)
  k.box(0, 17.546, 0.046, w + 0.159, 0.197, 0.305, zinc)
}

export default {
  id: 'w131636314',
  name: 'Archaeology West Building stair tower',
  view: [270.19, 159.73, 254.12, 168.06, 8.81],
  wall: plumStock,
  roof: zinc,
  eaves,
  mass(k, site) {
    const face = downingRange(k, site, dress, eaves)
    face(10, 9, street, plumStock)
    face(8, 5, court, plumStock)
    for (let i = 5; i > 0; i--) face(i, i - 1, stairBay, plumStock)
    // Close the joins with Botany and Jackson's earlier museum without
    // extending the horizontal bands or the attic across either roof.
    face(9, 8, () => {}, plumStock)
    face(0, 10, () => {}, plumStock)
    k.at(241.43, 0, 180.99, 0.40371, () => {
      k.box(8.578, 16.802, -6.912, 11.934, 1.87, 12.818, plumStock)
      k.box(8.545, 17.809, -6.911, 12.027, 0.167, 12.885, zinc)
      k.box(1.168, 17.669, -12.104, 1.491, 4.391, 0.834, plumStock)
      for (const y of [16.76, 17.774, 18.783, 19.811]) k.box(1.168, y, -12.104, 1.574, 0.121, 0.908, dress)
    })
    k.cyl(251.96, 17.52, 164.445, 3.21, 3.21, 0.163, zinc, 8, 0, 1.942 - Math.PI / 8)
    lantern(k, 251.96, 164.445, 17.578, 2.391, 2.616, 1.942)
    return true
  },
} satisfies BuildingDetail
