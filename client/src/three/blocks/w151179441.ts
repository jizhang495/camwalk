import type { Kit } from '../kit'
import type { BuildingDetail, Elevation } from './types'
import { panel } from '../wallPanel'
import { collegeGlazing } from './collegeGlazing'
import { iron } from './garretWindows'
import { courtWindow, laneLamp } from './laneWindows'

// The rubble and low plinth continue round the kink. The taller paired
// lights are in the short brick bay on the Angel Court side of the pipe.
// https://www.geograph.org.uk/photo/7790588
// https://www.greatercambridgeplanning.org/media/yhmj3edc/trinity-lane.pdf#page=1
const pipe = 2.04
const shoulder = 'mixedStock:#eee9e2:#aba7a0:0.84'

function returnWall(k: Kit, { w, h, x, yaw }: Elevation) {
  const left = -w / 2
  const right = w / 2
  // The two surveyed foundations differ by 483 mm. Continue w166155967's
  // world-X courses and plinth datum across the change of bearing.
  const lift = 0.483
  const uv = (u: number, y: number): [number, number] => [x + u * Math.cos(yaw), y + lift]
  const p = (u: number, y: number): [number, number, number] => [u, y, 0.022]
  const stone = 'roughRubble:#fff8da'
  for (const [b, t, lo, hi] of [
    [0.32, 0.78, 1.1, 1.83],
    [0.78, 3.56, 1.83, 1.83],
    [3.56, 4.02, 1.83, 1.49],
    [4.02, h, 1.49, 1.49],
  ]) {
    const a = uv(left, b),
      c = uv(pipe, t)
    k.tri(p(left, b), p(pipe, b), p(pipe, t), stone, [a, uv(pipe, b), c], [lo, lo, hi])
    k.tri(p(left, b), p(pipe, t), p(left, t), stone, [a, c, uv(left, t)], [lo, hi, hi])
  }
  panel(k, (pipe + right) / 2, h / 2, 0.023, right - pipe, h, 'mixedStock:#ffe5d9:#b9aa9c:0.77')
  k.box(0, 0.125, 0.062, w, 0.544, 0.192, 'mixedStock:#ebebe0:#918a7b:0.62')
  const cap = 'rubble:#c8cecd'
  k.box(0, 0.385, 0.087, w, 0.072, 0.2, cap)
  k.box(0, 0.432, 0.115, w, 0.064, 0.152, cap, 0.68)
  k.box(0, 0.482, 0.047, w, 0.086, 0.133, cap, 0.312)
  k.box(0, h - 0.203, 0.059, w, 0.146, 0.224, iron)
}

// The oblique view shows the dark cheek of each stack, two ledges
// and pale open hoods on the pots. Their spacing is estimated.
// https://www.geograph.org.uk/photo/4191144
function stack(k: Kit, x: number, sill: number, top: number, width: number) {
  const course = 'stock:#b3b2ae'
  const foot = 6.68
  k.box(x, (sill + foot) / 2, -0.294, width, sill - foot, 0.816, shoulder)
  k.box(x, foot, 0.079, width + 0.044, 0.125, 0.201, course)
  k.box(x, sill - 0.104, -0.294, width + 0.052, 0.113, 0.886, course)
  k.box(x, sill, -0.294, width + 0.116, 0.117, 0.956, 'stock:#d9d4c8')
  const pitch = width / 2 - 0.14
  for (const s of [-1, 1]) {
    const u = x + (s * pitch) / 2
    k.box(u, (sill + top) / 2, -0.294 + s * 0.012, pitch, top - sill, 0.576, 'stock:#e9e9e5:#a7a5a3:0.78')
    for (const dz of [-0.092, 0.092]) {
      k.cyl(u, top + 0.202, -0.294 + dz, 0.048, 0.062, 0.271, '#c8b397', 6)
    }
    k.cyl(u, top + 0.328, -0.294, 0.055, 0.055, 0.221, '#afa392', 6, Math.PI / 2)
  }
  k.box(x, top, -0.294, width - 0.105, 0.193, 0.734, course)
}

function dormer(k: Kit) {
  const cheek = 'render:#c8c1b9'
  const trim = 'enamel:#f4f1e9'
  k.box(0, 0.722, -0.833, 1.365, 1.611, 1.69, cheek)
  k.tri([-0.683, 1.52, 0.013], [0.683, 1.52, 0.013], [0, 2.03, 0.013], cheek)
  k.tri([0.683, 1.52, -1.68], [-0.683, 1.52, -1.68], [0, 2.03, -1.68], cheek)
  for (const s of [-1, 1]) {
    k.box(s * 0.379, 1.752, -0.831, 0.989, 0.089, 1.919, 'slate:#858382', 0, 0, -s * 0.641)
    collegeGlazing(k, s * 0.255, 1, 0.026, 0.51, 0.9, { style: 'leaded', seed: 41 + s, cols: 2, rows: 4 })
    k.box(0, 1 + s * 0.461, 0.047, 1.119, 0.072, 0.131, trim)
  }
  for (const i of [-1, 0, 1]) k.box(i * 0.514, 1, 0.054, 0.076, 0.88, 0.087, trim)
}

export default {
  id: 'w151179441',
  name: 'Trinity College · Great Court at Angel Court',
  view: [-6.7, -263.02, -2.714, -266.248, 3.687],
  facade(k, face) {
    const { h, x, z, yaw } = face
    if (Math.cos(yaw) < 0.941 || x < -7 || x > 1 || z < -267 || z > -266) return false
    returnWall(k, face)
    const pale = 'portland:#fff3e7'
    for (const [u, count] of [
      [-3.56, 2],
      [-1.72, 1],
      [0.97, 1],
    ]) {
      const seed = Math.round(10 * u)
      courtWindow(k, u, 1.39, 1.23, count, 0.765, pale, seed)
      courtWindow(k, u, 4.52, 1.52, count, 0.808, pale, seed + 2)
    }
    courtWindow(k, 3.28, 1.217, 1.85, 2, 0.62, pale, 36)
    courtWindow(k, 3.28, 4.076, 2.355, 2, 0.62, pale, 38)
    const paint = 'enamel:#24272a'
    k.rod(pipe, 0.14, 0.25, pipe, 0.414, 0.25, 0.051, paint)
    k.rod(pipe, 0.4, 0.25, pipe, 0.6, 0.113, 0.051, paint)
    k.rod(pipe, 0.59, 0.113, pipe, h - 0.27, 0.113, 0.051, paint)
    for (const y of [0.64, 3.13, 5.37, 7.52]) k.cyl(pipe, y, 0.113, 0.071, 0.071, 0.062, paint, 8)
    k.cyl(pipe, h - 0.354, 0.111, 0.137, 0.061, 0.209, paint, 8)
    laneLamp(k, pipe - 0.246, 4.668)
    k.at(-3.644, h, -0.27, 0, () => dormer(k))
    stack(k, -1.31, h + 2.49, h + 4.828, 1.895)
    stack(k, 3.22, h + 1.18, h + 3.361, 1.641)
    return true
  },
} satisfies BuildingDetail
