import type { BuildingDetail } from './types'
import type { Kit } from '../kit'
import { panel } from '../wallPanel'
import { drain, iron, leaded, stone } from './garretWindows'
import { courtWindow, laneLamp } from './laneWindows'

// Great Court, south range. Gate and chimney stacks are on Trinity Lane's
// dogleg, not the separate monumental Great Gate on Trinity Street.
// https://historicengland.org.uk/listing/the-list/list-entry/1106371
// https://www.geograph.org.uk/photo/6913881
const wall = 'stock:#dfc399',
  cap = 'stone:#d5c5aa'

// The paired lane views show a lighter rubble wall all the way down
// to the worn plinth. Only the upper part of each stack stands proud.
// https://theedkins.co.uk/jo/walks/latrinity4b.jpg
// https://www.greatercambridgeplanning.org/media/yhmj3edc/trinity-lane.pdf#page=4
function stack(k: Kit, x: number, h: number) {
  const stock = 'stock:#d9c5a9'
  k.box(x, h + 0.665, -0.341, 2.09, 2.483, 0.937, 'brick:#c9987e')
  k.box(x, h + 2.263, -0.32, 2.069, 1.36, 0.966, stock)
  for (const y of [h + 1.648, h + 2.976]) k.box(x, y, -0.291, 2.185, 0.128, 1.078, 'stock:#bfa282')
  for (let i = -1; i <= 1; i++) {
    const u = x + i * 0.571
    k.box(u, h + 4.64, -0.344, 0.549, 3.28, 0.725, stock)
    k.cyl(u, h + 6.496, -0.332, 0.152, 0.175, 0.51, 'brick:#cb9b70', 8)
    k.box(u, h + 6.55, -0.178, 0.101, 0.167, 0.031, '#463830')
  }
  k.box(x, h + 6.248, -0.341, 1.918, 0.215, 0.932, 'stock:#baa082')
}

// Looking east from Queen’s Gate, the smaller yellow stones drift in
// shallow courses. Project along map X to keep the two almost east-west
// sections in register at the bend. Both elevations use the same datum.
// https://www.geograph.org.uk/photo/7790588
function rubble(k: Kit, centre: number, w: number, h: number, east: boolean, yaw: number) {
  const tint = east ? 'roughRubble:#fff8da' : 'rubble:#ffebc8'
  const x = w / 2 + 0.002
  const levels = east
    ? [
        [0.8, 1.1],
        [1.26, 1.83],
        [4.04, 1.83],
        [4.5, 1.49],
        [h, 1.49],
      ]
    : [
        [-0.292, 0.46],
        [1.46, 1],
        [h, 0.92],
      ]
  const point = (u: number, y: number): [number, number, number] => [u, y, 0.022]
  const uv = (u: number, y: number): [number, number] =>
    east ? [centre + u * Math.cos(yaw), y] : [1.52 * u, 1.92 * y]
  for (let i = 1; i < levels.length; i++) {
    const [b, lo] = levels[i - 1],
      [t, hi] = levels[i]
    k.tri(point(-x, b), point(x, b), point(x, t), tint, [uv(-x, b), uv(x, b), uv(x, t)], [lo, lo, hi])
    k.tri(point(-x, b), point(x, t), point(-x, t), tint, [uv(-x, b), uv(x, t), uv(-x, t)], [lo, hi, hi])
  }
}

// The pavement rises about half a metre towards Angel Court. The coping
// stays level, while the little vent bricks follow the paving up the lane.
function plinth(k: Kit, w: number) {
  k.box(0, 0.32, 0.062, w, 1.12, 0.192, 'mixedStock:#ebebe0:#918a7b:0.62')
  // A worn grey nose overhangs the brick. Round the edge into the steep
  // upper face and run the rough stone grain through both slopes.
  const cap = 'rubble:#c8cecd'
  k.box(0, 0.868, 0.087, w, 0.072, 0.2, cap)
  k.box(0, 0.915, 0.115, w, 0.064, 0.152, cap, 0.68)
  k.box(0, 0.965, 0.047, w, 0.086, 0.133, cap, 0.312)
}

function vent(k: Kit, x: number, centre: number, slots: boolean) {
  const y = 0.27 + (centre + x + 54) * 0.0105
  panel(k, x, y, 0.163, 0.252, 0.138, '#c3b8a2')
  if (slots) {
    for (const dx of [-1, 0, 1]) panel(k, x + dx * 0.063, y, 0.168, 0.036, 0.096, '#24201c')
  } else {
    for (const dx of [-1, 1])
      for (const dy of [-1, 1]) panel(k, x + dx * 0.054, y + dy * 0.03, 0.168, 0.077, 0.039, '#24201c')
  }
}

// Cast-iron offsets step out over the stone cap. The lantern is fixed
// immediately beside one pipe, clear of the two adjacent casements.
function rainwater(k: Kit, x: number, h: number, lamp: boolean) {
  const paint = 'enamel:#222629'
  k.rod(x, 0.03, 0.254, x, 0.87, 0.254, 0.054, paint)
  k.rod(x, 0.85, 0.254, x, 1.065, 0.106, 0.054, paint)
  k.rod(x, 1.05, 0.106, x, h - 0.3, 0.106, 0.05, paint)
  for (const y of [1.09, 3.04, 5.1, 7.16]) k.cyl(x, y, 0.106, 0.073, 0.073, 0.057, paint, 8)
  k.cyl(x, h - 0.343, 0.108, 0.152, 0.059, 0.213, paint, 8)
  if (lamp) {
    const bracket = x + 0.3
    laneLamp(k, bracket, 5.16)
    k.ball(bracket, 5.43, 0.861, 0.046, 0.065, 0.046, iron)
    // Two scrolls within the triangular bracket below the lamp arm.
    for (const [z, r] of [
      [0.244, 0.084],
      [0.422, 0.045],
    ]) {
      let y = 5.16,
        depth = z
      for (let j = 1; j <= 8; j++) {
        const t = j * 0.71,
          radius = r * (1 - 0.051 * j)
        const nextY = 5.16 - r + radius * Math.cos(t),
          nextZ = z + radius * Math.sin(t)
        k.rod(bracket, y, depth, bracket, nextY, nextZ, 0.01, iron, 4)
        y = nextY
        depth = nextZ
      }
    }
  }
}

function dormer(k: Kit, x: number, h: number) {
  k.box(x, h + 0.391, -0.461, 1.727, 1.878, 1.348, wall)
  k.at(x, 0, 0.216, 0, () => leaded(k, 0, h + 0.557, 1.409, 0.977, 3))
  k.tri([x - 0.863, h + 1.299, 0.215], [x + 0.863, h + 1.299, 0.215], [x, h + 2.149, 0.215], cap)
  for (const s of [-1, 1])
    k.box(x + s * 0.451, h + 1.735, -0.564, 1.414, 0.118, 1.832, 'slate:#898a89', 0, 0, -s * 0.796)
}

export default {
  id: 'w166155967',
  name: 'Trinity College · Queen’s Gate and Great Court',
  view: [-61.547, -265.18, -58.2, -269.676, 5.553],
  wall,
  facade(k, { w, h, yaw, x, z }) {
    if (Math.cos(yaw) < 0.83 || z < -272 || z > -266) return false
    if (w < 8) return true
    const bays = Math.round(w / 7.5)
    const pitch = w / bays
    const east = x > -58.31
    rubble(k, x, w, h, east, yaw)
    if (east) plinth(k, w)
    else {
      k.box(0, 0.197, 0.038, w, 0.824, 0.141, 'stock:#ad9378')
      k.box(0, 0.616, 0.054, w, 0.091, 0.177, 'stone:#b9ac8c', 0.193)
    }
    k.box(0, h - 0.203, 0.059, w, 0.146, 0.224, iron)
    for (let i = 0; i < bays; i++) {
      const u = (i + 0.5) * pitch - w / 2
      stack(k, u, h)
      if (i) dormer(k, u - pitch / 2, h)
      if (east) {
        // The lantern bay has a single casement set back from its pipe.
        // A longer patch of rubble separates the two pairs to its west.
        const lamp = x + u > -30 && x + u < -22
        const preceding = x + u > -38 && x + u < -30
        const left = u - pitch * 0.298
        const right = u + pitch * (lamp ? 0.173 : preceding ? 0.106 : 0.282)
        const seed = Math.round((x + u) * 10)
        const pipe = preceding ? u - 0.62 : u + pitch / 2 - (lamp ? 0.91 : 0.15)
        rainwater(k, pipe, h, lamp)
        vent(k, left + 0.27, x, false)
        vent(k, right - 0.16, x, true)
        const pale = 'portland:#fff3e7'
        courtWindow(k, left, 1.93, 1.12, 2, 0.91, pale, seed)
        courtWindow(k, right, 1.86, 1.26, i % 2 ? 1 : 2, 0.84, pale, seed + 2)
        courtWindow(k, left, 5.03, 1.47, 2, 0.884, pale, seed + 4)
        courtWindow(k, right, 5.02, 1.49, lamp ? 1 : i % 2 ? 3 : 2, 0.808, pale, seed + 6)
        continue
      }
      drain(k, u - 1.107, h - 0.14)
      if (i % 3 === 0) laneLamp(k, u + 0.68, 4.17)
      // The lights vary in width and grouping between stacks. Preserve
      // the small single lights and alternate pairs below the attic.
      courtWindow(k, u - pitch * 0.298, 1.52, 1.62, 2, 0.538)
      courtWindow(k, u + pitch * 0.282, 1.444, 1.705, i % 2 ? 1 : 2, 0.572)
      courtWindow(k, u - pitch * 0.302, h - 2.633, 1.806, 2, 0.569)
      courtWindow(k, u + pitch * 0.258, h - 2.643, 1.813, i % 2 ? 3 : 2, 0.586)
    }
    return true
  },
  extra(k) {
    k.at(-58.311, 0, -269.686, -0.04, () => {
      k.box(0, 6.925, -2.091, 7.167, 13.855, 4.876, stone)
      for (const y of [0.472, 4.859, 9.379, 13.881]) k.box(0, y, -1.834, 7.631, 0.209, 4.659, cap)
      for (const s of [-1, 1]) {
        k.cyl(3.242 * s, 7.898, 0, 1.256, 1.296, 15.806, stone, 8)
        for (const y of [0.676, 4.858, 9.377, 13.924, 15.633])
          k.cyl(3.242 * s, y, 0, 1.359, 1.379, 0.222, cap, 8)
        for (let j = 0; j < 8; j++)
          k.at(3.242 * s, 0, 0, (j * Math.PI) / 4, () => {
            k.box(0, 16.073, 1.074, 0.473, 0.806, 0.35, stone)
          })
      }
      for (let i = -3; i <= 3; i++) k.box(i * 0.862, 14.287, 0.161, 0.463, 0.863, 0.431, stone)
      for (const y of [6.991, 11.565])
        for (const s of [-1, 1]) k.at(0, 0, 0.333, 0, () => leaded(k, 0.936 * s, y, 1.292, 2.656, 3, cap))
      k.box(0, 1.574, 0.466, 3.58, 3.166, 0.176, '#382f24')
      k.cyl(0, 3.027, 0.466, 1.796, 1.796, 0.174, '#382f24', 26, Math.PI / 2)
      for (let i = -10; i <= 10; i++) {
        const x = 0.166 * i
        const h = 3.046 + Math.sqrt(1.715 ** 2 - x * x)
        k.box(x, h / 2, 0.584, 0.038, h, 0.098, iron)
      }
      for (const y of [0.465, 2.542, 3.033]) k.box(0, y, 0.597, 3.528, 0.057, 0.079, iron)
    })
  },
} satisfies BuildingDetail
