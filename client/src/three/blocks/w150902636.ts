import type { Feature } from '../../geo'
import type { Kit } from '../kit'
import { glazed, houseDoor, pitched, stack } from '../regional/placeParts'
import { yawOf } from '../roadPlan'
import { panel, windowGlass } from '../wallPanel'
import type { BuildingDetail } from './types'

// Maris House, c.1800. Historic England 1101728 and the 2010 council
// appraisal, p.19, looking across Maris Lane towards the two east gables.
const brick = 'brick:#81594f:#79695e:0.83',
  tile = 'mossyClay:#745c48',
  paint = '#edeae1',
  gutter = 'metal:#363535',
  half = 6.76,
  depth = 11.56,
  eaves = 5.69,
  ridge = 8.14

// Two timber leaves, each divided into two columns of small lights.
function casement(k: Kit, x: number, y: number, w: number, h: number, seed: number) {
  windowGlass(k, x, y + h / 2, -0.091, w, h, seed, y < 2, 'glass:#46434a')
  for (const i of [-2, -1, 0, 1, 2]) {
    const u = x + (i * w) / 4
    if (i % 2) panel(k, u, y + h / 2, -0.049, 0.025, h, paint)
    else k.box(u, y + h / 2, -0.034, i === 0 ? 0.067 : 0.079, h + 0.04, 0.109, paint)
  }
  for (let j = 0; j < 5; j++) panel(k, x, y + (h * j) / 4, -0.031, w, j === 0 || j === 4 ? 0.07 : 0.023, paint)
  k.box(x, y - 0.047, -0.006, w + 0.15, 0.096, 0.285, paint)
  k.box(x, y + h + 0.028, -0.054, w + 0.09, 0.082, 0.162, paint)
}

function dormer(k: Kit, x: number, i: number) {
  // A short gabled roof with lead cheeks runs back into the front pitch.
  k.at(x, 0, -0.53, 0, () => {
    k.box(0, 6.52, -0.95, 1.55, 1.47, 1.61, 'metal:#776d62')
    for (const s of [-1, 1]) k.box(s * 0.701, 6.52, -0.077, 0.15, 1.48, 0.16, paint)
    k.at(0, 0, -0.91, Math.PI / 2, () =>
      pitched(k, {
        w: 0.91,
        d: 0.77,
        eaves: 7.24,
        ridge: 7.89,
        wall: 'render:#b9b5aa',
        finish: tile,
        trim: paint,
        over: 0.07,
        verge: 0.08,
      })
    )
    casement(k, 0, 6.05, 1.29, 1.13, 5 + i)
  })
}

// Keep the three bays vertically aligned. The lower casements and the
// door behind the hedge are based on the listing and the upper storey.
function front(k: Kit) {
  const centres = [-3.96, 0, 3.96]
  let l = -half
  for (const [i, x] of centres.entries()) {
    const r = x - 0.69
    k.box((l + r) / 2, 2.77, -0.087, r - l, 5.84, 0.174, brick)
    k.box(x, 2.98, -0.087, 1.38, 0.91, 0.174, brick)
    k.box(x, 5.31, -0.087, 1.38, 0.76, 0.174, brick)
    if (i === 1) {
      houseDoor(k, x, 0.32, '#3d534b', paint, false)
      for (const side of [-1, 1]) {
        k.box(side * 0.592, 1.44, 0.024, 0.18, 2.26, 0.176, paint)
        for (const j of [-1, 0, 1]) k.box(side * 0.59 + j * 0.047, 1.45, 0.122, 0.02, 2.05, 0.03, '#cccbc2')
      }
      k.box(x, 2.59, 0.143, 1.68, 0.127, 0.56, paint)
      k.box(x, 2.68, 0.154, 1.72, 0.041, 0.595, 'metal:#686568')
    } else {
      k.box(x, 0.392, -0.087, 1.38, 1.068, 0.174, brick)
      casement(k, x, 0.927, 1.38, 1.6, i + 4)
    }
    casement(k, x, 3.43, 1.38, 1.5, i + 2)
    dormer(k, x, i)
    l = x + 0.69
  }
  k.box((l + half) / 2, 2.77, -0.087, half - l, 5.84, 0.174, brick)
  k.box(0, 5.55, 0.032, 2 * half, 0.12, 0.125, brick)
  for (const side of [-1, 1]) {
    const x = side * 6.64
    k.cyl(x, 2.79, 0.113, 0.05, 0.05, 5.66, gutter, 8)
    for (const y of [1.04, 3.55, 5.12]) k.box(x, y, 0.084, 0.121, 0.034, 0.19, gutter)
  }
}

function maris(k: Kit, { points: p }: Feature) {
  k.at((p[3][0] + p[0][0]) / 2, 0, (p[3][1] + p[0][1]) / 2, yawOf(p[3], p[0]), () => {
    k.box(0, 2.77, -(depth + 0.174) / 2, 2 * half - 0.324, 5.84, depth - 0.174, brick)
    for (const z of [-depth / 4, -depth * 0.75])
      k.at(0, 0, z, 0, () =>
        pitched(k, {
          w: half,
          d: depth / 4,
          eaves,
          ridge,
          finish: tile,
          wall: brick,
          trim: gutter,
          over: 0.155,
          verge: 0.047,
        })
      )
    for (const x of [-3.76, 3.76]) {
      stack(k, x, -3.79, 7.16, 9.47, brick, 3)
      k.box(x, 8.92, -3.79, 1.29, 0.11, 0.74, brick)
    }
    front(k)
    for (const side of [-1, 1])
      k.at(side * (half - 0.162), 0, -depth / 2, (side * Math.PI) / 2, () => {
        const pier = (l: number, r: number, h: number, y: number) =>
          k.box((l + r) / 2, y + h / 2, 0.081, r - l, h, 0.162, brick)
        for (const x of [-depth / 4, depth / 4]) {
          for (const j of [-1, 1]) {
            const a = x + j * 0.62,
              edge = x + (j * depth) / 4,
              b = edge * side < 0 ? edge + side * 0.174 : edge
            pier(Math.min(a, b), Math.max(a, b), 5.84, -0.15)
          }
          pier(x - 0.62, x + 0.62, 1.1, -0.15)
          pier(x - 0.62, x + 0.62, 0.94, 2.49)
          pier(x - 0.62, x + 0.62, 0.76, 4.93)
          k.at(0, 0, 0.162, 0, () => {
            casement(k, x, 0.95, 1.24, 1.54, x + 2)
            casement(k, x, 3.43, 1.24, 1.5, x + 3)
          })
        }
        k.cyl(0, 2.79, 0.234, 0.061, 0.061, 5.7, gutter, 8)
        k.rod(0, 5.64, 0.234, 0, 5.64, -0.29, 0.061, gutter, 8)
      })
    k.at(0, 0, -depth, Math.PI, () => {
      for (const x of [-3.96, 0, 3.96])
        for (const y of [0.94, 3.45]) glazed(k, x, y, 1.34, 1.47, { transom: 0.51, frame: paint })
    })
  })
  return true
}
export default {
  id: 'w150902636',
  name: 'Maris House',
  view: [-463.406, 3418.991, -467.65, 3401.8, 4.28],
  wall: brick,
  roof: tile,
  eaves,
  roofRise: ridge - eaves,
  mass: maris,
} satisfies BuildingDetail
