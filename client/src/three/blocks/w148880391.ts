import type { Kit } from '../kit'
import type { BuildingDetail } from './types'
import { drain, iron, shadow, weathered } from './corpusCourts'

// Golden Gate, 1930. See the right end of Corpusteraced.JPG on Commons.
// This is the small gable joining New Buildings to the street range of
// New Court. Wilkins's great gate is farther south on w148880379.
const buff = 'stock:#debf93'
const cut = 'portland:#efddbd'
const panel = 'stone:#ccb18b'
const slate = 'slate:#777c83'
const wood = '#493b33'

function windowGroup(k: Kit, x: number, sill: number, count: number, h: number) {
  const pitch = count === 4 ? 0.547 : 0.512
  const w = pitch * count
  const y = sill + h / 2
  k.box(x, y, 0.037, w + 0.209, h + 0.217, 0.167, cut)
  k.box(x, y, 0.122, w, h, 0.027, shadow)
  for (let i = 0; i < count; i++) {
    const u = x + (i - (count - 1) / 2) * pitch
    k.box(u, y, 0.136, pitch - 0.081, h - 0.08, 0.032, i % 2 ? 'leaded:#4e5057' : 'leaded:#504b47')
    k.box(u, y + h * 0.264, 0.159, pitch - 0.074, 0.026, 0.026, iron)
    if (i) k.box(u - pitch / 2, y, 0.163, 0.082, h + 0.039, 0.113, cut)
  }
  k.box(x, sill - 0.083, 0.082, w + 0.285, 0.136, 0.294, cut)
  for (const s of [-1, 1]) k.box(x + s * (w / 2 + 0.051), y, 0.152, 0.088, h + 0.063, 0.087, cut)
}

function gate(k: Kit, x: number, street: boolean) {
  const w = 4.614
  k.box(x, 1.236, 0.013, w, 2.551, 0.088, '#251f1c')
  for (const s of [-1, 1]) {
    const post = x + s * (w / 2 + 0.466)
    k.box(post, 1.279, 0.058, 0.991, 2.622, 0.153, panel)
    k.box(x + s * (w / 2 + 0.044), 1.276, 0.123, 0.151, 2.606, 0.144, cut)
    k.box(x + (s * w) / 4, 0.557, 0.087, w / 2 - 0.037, 1.076, 0.077, wood)
    for (let j = 0; j < 7; j++) {
      const u = x + s * (0.147 + j * 0.323)
      k.box(u, 1.705, 0.092, 0.043, 1.378, 0.043, iron)
      k.box(u, 0.534, 0.128, 0.271, 0.782, 0.018, '#55463e')
    }
    k.box(x + s * 0.047, 1.209, 0.146, 0.078, 2.382, 0.056, iron)
    if (street) {
      k.box(post, 1.618, 0.154, 0.284, 0.808, 0.086, '#513a2d')
      k.box(post, 1.614, 0.202, 0.11, 0.657, 0.072, 'metal:#b08654')
      k.box(post, 0.215, 0.096, 1.061, 0.473, 0.212, weathered)
    }
  }
  for (const y of [0.11, 1.003, 1.114, 2.336]) k.box(x, y, 0.134, w, 0.068, 0.069, iron)
  k.box(x, 1.094, 0.176, 0.324, 0.184, 0.064, 'metal:#9a7956')
  k.box(x, 2.505, 0.065, 6.582, 0.199, 0.252, cut)
  if (!street) return
  // Deep lintel with eight recessed stone panels. Its worn relief is
  // indicated by the bevelled lower edge and recessed end panels.
  k.box(x, 2.948, 0.039, 6.581, 0.806, 0.207, panel)
  for (let j = 0; j < 8; j++) {
    const u = x + (j - 3.5) * 0.791
    k.box(u, 2.967, 0.149, 0.691, 0.684, 0.121, cut)
    k.box(u, 2.621, 0.131, 0.695, 0.109, 0.137, panel, -0.381)
    if (j % 3 === 0 || j === 7) k.box(u, 2.979, 0.213, 0.132, 0.368, 0.023, weathered)
  }
  k.box(x, 3.369, 0.093, 6.671, 0.102, 0.296, cut)
}

function gable(k: Kit, w: number, ridge: number) {
  const left = -w / 2 + 0.377,
    right = w / 2 - 0.377
  k.tri([left, 9.352, 0.011], [right, 9.352, 0.011], [ridge, 12.304, 0.011], buff)
  for (const x of [left, right]) {
    const d = ridge - x
    k.box(
      (x + ridge) / 2,
      10.868,
      0.036,
      Math.hypot(d, 2.952) + 0.124,
      0.163,
      0.221,
      weathered,
      0,
      0,
      Math.atan(2.952 / d)
    )
    k.box(x + Math.sign(x) * 0.148, 9.422, 0.046, 0.53, 0.152, 0.245, weathered)
  }
}

// The rear wall in Stable Yard is shorter than the front. Follow both
// edges instead of taking a rectangular roof into the New Court wall.
function roof(k: Kit) {
  type Point = [number, number, number]
  const ridge: Point = [11.637, 12.314, 85.293]
  const back: Point = [18.524, 12.314, 84.871]
  const south: Point = [11.75, 9.371, 90.389],
    north: Point = [11.53, 9.371, 80.629]
  const rearS: Point = [18.57, 9.371, 89.129],
    rearN: Point = [18.47, 9.371, 80.584]
  k.tri(south, back, ridge, slate, [
    [0, 0],
    [6.888, 5.873],
    [0, 5.873],
  ])
  k.tri(south, rearS, back, slate, [
    [0, 0],
    [6.927, 0],
    [6.888, 5.873],
  ])
  k.tri(north, ridge, back, slate, [
    [0, 0],
    [0, 5.531],
    [6.888, 5.531],
  ])
  k.tri(north, back, rearN, slate, [
    [0, 0],
    [6.888, 5.531],
    [6.888, 0],
  ])
  k.rod(...ridge, ...back, 0.083, slate, 7)
}

export default {
  id: 'w148880391',
  name: 'Golden Gate on Trumpington Street',
  view: [0.143, 85.772, 11.7, 85.514, 5.942],
  wall: buff,
  roof: slate,
  roofRise: 0,
  facade(k, { x, w }) {
    if (x < 12) {
      gable(k, w, -0.222)
      gate(k, -0.259, true)
      for (const y of [3.603, 6.391]) {
        windowGroup(k, -3.402, y, 3, 1.636)
        windowGroup(k, -0.205, y, 2, 1.636)
        windowGroup(k, 2.997, y, 3, 1.636)
      }
      windowGroup(k, -0.212, 9.058, 4, 1.657)
      for (const s of [-1, 1]) {
        const u = s * (w / 2 - 0.156)
        drain(k, u, 8.879)
        k.box(u, 8.97, 0.089, 0.263, 0.354, 0.241, iron)
        k.box(u, 9.164, 0.109, 0.293, 0.075, 0.273, iron)
      }
    } else if (x > 18) {
      gable(k, w, 0)
      gate(k, 0.052, false)
      for (const y of [3.594, 6.266]) for (const u of [-2.64, 0, 2.615]) windowGroup(k, u, y, 2, 1.61)
      windowGroup(k, 0, 9.083, 3, 1.597)
      drain(k, 4.103, 9.263)
    }
    return true
  },
  extra: roof,
} satisfies BuildingDetail
