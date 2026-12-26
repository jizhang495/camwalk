import { opening, panel } from './botolphMasonry'
import { leanRoof, trim, yardDoor } from './downingHuts'
import { downingRange, type Wall } from './downingLabs'
import type { BuildingDetail } from './types'

// D030, the dark boarded booth seen beyond the barrier when entering
// from Tennis Court Road. The shallow roof rises towards the lane.
const boards = '#584039'
const eaves = 2.233

function boarding({ k, w, holes }: Wall) {
  for (let i = 0; i < 18; i++) {
    const y = 0.077 + 0.123 * i
    let left = -w / 2
    for (const o of holes) {
      if (o.sill > y || o.head < y) continue
      const right = o.x - o.w / 2
      if (right > left) panel(k, (left + right) / 2, y, 0.009, right - left, 0.016, '#332724')
      left = o.x + o.w / 2
    }
    if (left < w / 2) panel(k, (left + w / 2) / 2, y, 0.009, w / 2 - left, 0.016, '#332724')
  }
  for (const s of [-1, 1]) k.box(s * (w / 2 - 0.036), 1.094, 0.018, 0.073, 2.299, 0.097, '#40332c')
}

function windowPair(wall: Wall, x: number, width: number) {
  const { k, holes } = wall
  holes.push(opening(x, width, 0.878, 1.941, 0.097))
  panel(k, x, 1.409, -0.097, width, 1.064, 'glass:#66717d', 0.731, 0.973)
  for (const i of [-1, 0, 1]) k.box(x + (i * width) / 2, 1.409, 0.008, 0.063, 1.139, 0.116, '#e3e3d8')
  for (const y of [0.864, 1.956]) k.box(x, y, 0.028, width + 0.102, 0.072, 0.197, '#dddcd0')
}

function west(wall: Wall) {
  const { k } = wall
  windowPair(wall, 0.018, 0.963)
  boarding(wall)
  // Two red warning triangles between the serving window and corner.
  for (const y of [1.236, 1.773]) {
    const x = 0.687
    panel(k, x, y, 0.039, 0.307, 0.376, '#e0d8c6')
    k.tri([x - 0.145, y - 0.095, 0.051], [x + 0.145, y - 0.095, 0.051], [x, y + 0.165, 0.051], '#ad2f2d')
    k.tri([x - 0.092, y - 0.065, 0.062], [x + 0.092, y - 0.065, 0.062], [x, y + 0.105, 0.062], '#f4eedb')
    panel(k, x, y + 0.017, 0.073, 0.021, 0.073, '#483d37')
    panel(k, x, y - 0.14, 0.056, 0.286, 0.057, '#b33b34')
  }
  panel(k, -0.679, 1.144, 0.046, 0.278, 0.174, '#d7dbd6')
  k.box(-0.018, 0.389, 0.103, 1.274, 0.222, 0.193, '#304f45')
  k.box(-0.018, 0.512, 0.133, 1.326, 0.146, 0.189, 'foliage:#4e6642')
  for (let i = 0; i < 11; i++) {
    const u = -0.603 + 0.116 * i,
      y = 0.546 + 0.041 * Math.sin(2.5 * i)
    k.tri(
      [u - 0.046, y, 0.227],
      [u + 0.032, y - 0.018, 0.228],
      [u, y + 0.084, 0.216],
      i % 3 ? '#a94144' : '#ce7160'
    )
  }
}

export default {
  id: 'w131625061',
  name: 'Downing west drive timber booth',
  view: [271.855, 185.185, 277.05, 183.042, 1.577],
  wall: boards,
  roof: trim,
  eaves,
  mass(k, site) {
    const face = downingRange(k, site, '#d7d3c7', eaves)
    face(3, 2, west, boards)
    face(
      2,
      1,
      (wall) => {
        windowPair(wall, -0.591, 0.872)
        yardDoor(wall, 0.557, true)
        boarding(wall)
      },
      boards
    )
    face(1, 0, boarding, boards)
    face(0, 3, boarding, boards)
    leanRoof(k, site, 2.563, eaves, '#816b57', 'both')
    return true
  },
} satisfies BuildingDetail
