import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import {
  coat,
  panel,
  rooflight,
  slope,
  valley,
  wall,
  type Light,
  type Look,
  type Point,
} from '../regional/defrevilleParts'
import { boards, pipe } from '../regional/mertonParts'
import type { BuildingDetail } from './types'

// Within the Wilderness, just south of the St John's field gate.
// https://commons.wikimedia.org/wiki/File:Wall_to_St_John's_on_Queen's_Road.jpg
// The photograph of 16 October 2021 shows the red boundary wall, its coping
// and the slate hip with two rooflights. The 2022 EA surface shows a second
// ridge turning into the garden. Openings in the yard are estimates.
const brick = coat('brick:#a47460')
const baseBrick = coat('brick:#8f7969')
const slate = coat('slate:#787c82')
const metal = 'metal:#616368'
const cap = 'stone:#a99e8a'
const frame = 'matte:#d7d3be'
const paint = 'enamel:#394d46'
const look: Look = { brick, red: baseBrick, stone: cap }
const eaves = 3.1
const ridge = 4.3
const foot = -0.3

// Along the boundary from the north corner, then back into the garden.
// Square off less than 5 cm of survey rounding at the corners.
const length = 18.42
const yard = 11.64
const depth = 7.26
const back = 12
const half = depth / 2
const cross = yard / 2
const plan: Vec2[] = [
  [length, depth],
  [yard, depth],
  [yard, back],
  [0, back],
  [0, 0],
  [length, 0],
]

function slopes(k: Kit) {
  const [a, b, c, d, e, f] = plan.map(([u, v]): Point => [u, eaves, -v])
  const joint: Point = [cross, ridge, -half],
    end: Point = [length - half, ridge, -half],
    gable: Point = [cross, ridge, -back]
  // A single uninterrupted slope over the long wall, a hip to the
  // south and a leaded valley at the re-entrant corner of the yard.
  for (const ring of [
    [e, f, end, joint],
    [f, a, end],
    [a, b, joint, end],
    [b, c, gable, joint],
    [d, e, joint, gable],
  ])
    slope(k, ring, slate)
  for (const [p, q] of [
    [joint, end],
    [joint, gable],
    [e, joint],
    [f, end],
    [a, end],
  ])
    k.rod(...p, ...q, 0.077, 'stone:#968e7b', 6)
  valley(k, b, joint, [1, 0], [0, 1], 0.16, metal)
  const pitch = Math.atan2(ridge - eaves, half)
  const v = 2.34
  for (const x of [9.54, 12.37]) rooflight(k, x, eaves + v * Math.tan(pitch), v, 0, pitch, 1.12, 1.39)
}

// Use the road face of the building for the section of wall in front of
// it. Extending the boundary in either direction needs separate solids.
function roadside(k: Kit) {
  const dark = coat('brick:#8c604f')
  panel(k, 0, length, foot, 0.4, 0, baseBrick, 0, 0.53, 0.91)
  panel(k, 0, length, 0.4, 2.92, 0, brick, 0, 0.89, 1)
  // Irregular runs of darker repairs in the lower courses.
  for (const [l, r, y] of [
    [8.8, 16.9, 0.48],
    [9.47, 15.85, 0.63],
    [10.07, 15.18, 0.78],
    [10.72, 14.05, 0.93],
    [12.04, 13.49, 1.08],
    [4.22, 5.9, 0.56],
    [1.7, 3.64, 1.91],
  ])
    panel(k, l, r, y, y + 0.15, 0.007, dark)
  k.box(length / 2, 2.981, 0.023, length + 0.04, 0.132, 0.22, cap)
  k.box(length / 2, 3.068, -0.018, length, 0.068, 0.092, metal)
}

function opening(x: number, w: number, low: number, top: number): Light {
  return { x, w, low, top, panes: 'open', deep: 0.124 }
}
function yardDoor(k: Kit, { x, w, low, top }: Light) {
  const leaf = w > 2 ? 2 : 1
  const h = top - low
  const left = x - w / 2
  const iron = 'metal:#3a3933'
  k.box(x, low + h / 2, -0.137, w, h, 0.045, iron)
  for (let i = 0; i < leaf; i++) {
    const l = left + 0.085 + (i * (w - 0.17)) / leaf
    const r = l + (w - 0.17) / leaf
    boards(k, l + 0.005, r - 0.005, low + 0.024, top - 0.08, -0.083, paint)
    for (const y of [low + 0.29, top - 0.34]) {
      k.box(i === 0 ? l + 0.148 : r - 0.148, y, -0.068, 0.296, 0.044, 0.025, iron)
    }
    k.box(i ? l + 0.091 : r - 0.091, low + 1.01, -0.048, 0.04, 0.211, 0.07, 'metal:#929086')
  }
  for (const s of [-1, 1]) k.box(x + s * (w / 2 - 0.043), low + h / 2, -0.055, 0.086, h, 0.134, paint)
  k.box(x, top - 0.04, -0.05, w - 0.17, 0.08, 0.135, paint)
  k.box(x, top + 0.081, 0.015, w + 0.32, 0.162, 0.085, cap)
  k.box(x, low - 0.071, 0.013, w + 0.13, 0.167, 0.343, 'stone:#928879')
}

function light(k: Kit, { x, w, low, top }: Light) {
  const y = (low + top) / 2,
    h = top - low
  k.box(x, y, -0.129, w, h, 0.036, 'glass:#414d53')
  for (const u of [-1, 0, 1]) k.box(x + u * (w / 2 - 0.036), y, -0.067, 0.072, h, 0.114, frame)
  for (const s of [-1, 1]) k.box(x, y + s * (h / 2 - 0.035), -0.061, w, 0.07, 0.11, frame)
  k.box(x, low - 0.039, -0.017, w + 0.132, 0.097, 0.23, cap)
}

// Keep the entrance and the larger doors towards the garden paths.
function returns(k: Kit, i: number, a: Vec2, b: Vec2) {
  const doors: Light[] = [],
    windows: Light[] = []
  if (i === 0) {
    doors.push(opening(5.21, 1.06, 0.081, 2.29))
    windows.push(opening(2.32, 2.11, 1.17, 2.29))
  } else if (i === 1) doors.push(opening(2.44, 3.08, 0.052, 2.54))
  else if (i === 2) {
    doors.push(opening(3.18, 2.85, -0.013, 2.48))
    for (const x of [6.84, 9.57]) windows.push(opening(x, 1.73, 1.49, 2.42))
  } else if (i === 3) windows.push(opening(2.35, 1.56, 1.74, 2.45))
  const peaks: Vec2[] = [
    [0, eaves],
    [cross, ridge],
    [yard, eaves],
  ]
  wall(k, a, b, i === 2 ? peaks : eaves, look, {
    base: foot,
    lights: [...doors, ...windows],
    more: (w) => {
      for (const d of doors) yardDoor(k, d)
      for (const p of windows) light(k, p)
      if (i !== 2) {
        k.box(w / 2, 3.018, 0.021, w, 0.138, 0.105, 'matte:#554f48')
        k.box(w / 2, 3.036, 0.107, w, 0.102, 0.118, metal)
      }
      if (i === 0 || i === 3 || i === 5) pipe(k, i === 3 ? w - 0.28 : 0.26, 3.01, -0.11, 0.088, 0.047)
      if (i === 5) {
        k.box(3.75, 2.15, 0.015, 1.12, 0.55, 0.06, 'matte:#343933')
        for (let j = 0; j < 6; j++) k.box(3.75, 1.915 + j * 0.086, 0.072, 1.04, 0.045, 0.077, paint, 0.34)
      }
    },
  })
}

export default {
  id: 'w1564060104',
  name: 'Slate roof by the Wilderness wall, Queen’s Road',
  view: [-445.595, -502.829, -432.093, -498.431, 2.25],
  wall: brick.tint,
  roof: slate.tint,
  eaves,
  roofRise: ridge - eaves,
  mass(k, site) {
    const [a, b] = [site.points[4], site.points[5]]
    k.at(a[0], 0, a[1], Math.atan2(a[1] - b[1], b[0] - a[0]), () => {
      roadside(k)
      for (const [i, p] of plan.entries()) if (i !== 4) returns(k, i, p, plan[(i + 1) % plan.length])
      slopes(k)
    })
    return true
  },
} satisfies BuildingDetail
