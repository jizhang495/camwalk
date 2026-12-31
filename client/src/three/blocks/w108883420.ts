import type { Kit } from '../kit'
import { glazed, houseDoor, pitched, sheet, stack, type P3 } from '../regional/placeParts'
import { strip } from '../regional/wallFrame'
import { length, yawOf } from '../roadPlan'
import { panel, windowGlass } from '../wallPanel'
import { masonry, opening, type Opening } from './botolphMasonry'
import { sashWindow } from './sashWindow'
import type { BuildingDetail } from './types'

// Grantchester Mill, south of Mill Way. The two ranges have different
// roof sections. The narrower one carries the hanging stack at its east end.
// https://www.geograph.org.uk/photo/6797797  John Sutton, 5 April 2021
// https://www.geograph.org.uk/photo/5832788  John Sutton, 7 July 2018
// https://www.geograph.org.uk/photo/3423726  David P Howard, 21 April 2013
const wall = 'mixedStock:#fef4d9:#ac9c81:0.76'
const slate = 'slate:#aaa8ac'
const tile = 'mossyClay:#4d4947'
const iron = 'metal:#353331'
const ivory = '#ece8df'
const eaves = 6.66
const ridge = 10.82
const joint = 7.48

// The two pairs in the short wall and the dormers have four lights across,
// with a heavier centre stile. The taller sashes belong to the west house.
function casement(k: Kit, o: Opening, seed: number) {
  const { x, w, sill, head, depth } = o
  const h = head - sill,
    y = (head + sill) / 2,
    z = -depth
  windowGlass(k, x, y, z, w, h, seed, false, 'glass:#5a6260')
  for (const s of [-1, 1]) {
    k.box(x + (s * (w - 0.052)) / 2, y, z + 0.035, 0.052, h, 0.08, ivory)
    panel(k, x, y + (s * (h - 0.055)) / 2, z + 0.051, w, 0.055, ivory)
    panel(k, x + (s * w) / 4, y, z + 0.021, 0.021, h, ivory)
    panel(k, x, y + (s * h) / 6, z + 0.023, w, 0.02, ivory)
  }
  k.box(x, y, z + 0.032, 0.061, h, 0.068, ivory)
  k.box(x, sill - 0.035, z + 0.086, w + 0.09, 0.064, 0.21, '#d7d1bf')
}

// Tuck the two windows into the steeper pitch, below the lead flashing.
function dormer(k: Kit, x: number, seed: number) {
  k.at(x, 0, 0.13, Math.PI, () => {
    k.box(0, 7.82, -0.44, 1.21, 1.17, 0.89, 'slate:#665947')
    k.box(0, 8.447, -0.44, 1.36, 0.107, 1.12, 'metal:#665e55')
    casement(k, opening(0, 1.04, 7.31, 8.31, -0.018), seed)
  })
}

function gambrel(k: Kit, end: number) {
  const w = end - joint,
    centre = joint + w / 2
  for (const side of [-1, 1]) {
    const profile: [number, number][] = [
      [3.26, 6.58],
      [3.02, 6.92],
      [2.17, 9.04],
      [0, ridge],
    ]
    const slope = (i: number, x: number): P3 => [x, profile[i][1], 3.02 + side * profile[i][0]]
    for (let i = 0; i < 3; i++) {
      const l = joint - 0.104,
        r = end + 0.114
      const plane = [slope(i, l), slope(i, r), slope(i + 1, r), slope(i + 1, l)]
      sheet(k, side === 1 ? plane : plane.reverse(), i === 2 ? 'agedClay:#65574c' : tile)
      for (const x of [l, r]) strip(k, slope(i, x), slope(i + 1, x), 0.097, 0.073, '#514638')
    }
    const z = 3.02 + side * 3.02
    k.box(centre, 6.52, z + side * 0.12, w + 0.2, 0.14, 0.29, '#594e3a')
    k.box(centre, 6.58, z + side * 0.264, w + 0.2, 0.098, 0.118, iron)
    k.box(centre, 9.049, 3.02 + side * 2.174, w + 0.21, 0.051, 0.05, 'metal:#96928b')
    // A narrow brick upstand at each end, following the two changes in pitch.
    k.at(side === 1 ? end : joint, 0, 3.02, (side * Math.PI) / 2, () => {
      panel(k, 0, 6.79, 0, 6.04, 0.26, wall)
      sheet(
        k,
        [
          [-3.02, 6.92, 0],
          [3.02, 6.92, 0],
          [2.17, 9.04, 0],
          [-2.17, 9.04, 0],
        ],
        wall
      )
      sheet(
        k,
        [
          [-2.17, 9.04, 0],
          [2.17, 9.04, 0],
          [0, ridge, 0],
        ],
        wall
      )
    })
  }
  k.box(centre, ridge - 0.012, 3.02, w + 0.28, 0.09, 0.15, '#725c49')
  dormer(k, 13.06, 3)
  dormer(k, 10.23, 8)
  // The projecting stack stops at the corbel just above the first floor.
  k.at(end, 0, 3.02, Math.PI / 2, () => {
    k.box(0, 8.95, -0.074, 1.84, 4.86, 0.69, wall)
    k.box(0, 6.51, 0.074, 1.88, 0.112, 0.47, 'stock:#cfbc93')
    k.box(0, 11.43, -0.074, 1.986, 0.2, 0.79, 'stock:#c7b995')
    for (const x of [-0.56, 0, 0.56]) {
      k.cyl(x, 11.64, -0.074, 0.126, 0.16, 0.26, '#ba8866', 8)
      k.cyl(x, 11.76, -0.074, 0.174, 0.174, 0.074, '#6b5342', 8)
    }
  })
}

function frontage(k: Kit, end: number, base: number) {
  // Measure along the straight north wall from its western corner.
  k.at(end / 2, 0, 0, Math.PI, () => {
    const u = (x: number) => end / 2 - x
    const pairs = [13.04, 10.22].flatMap((x) => [
      opening(u(x), 1.09, 4.87, 5.9, 0.123),
      opening(u(x), 1.09, 1.35, 2.62, 0.123),
    ])
    const sashes = [2.51, 5.84].map((x) => opening(u(x), 1.025, 4.91, 6.32, 0.139))
    const small = opening(u(5.99), 0.57, 2.05, 3.8, 0.12)
    masonry(k, end, base, eaves, 'stock:#f9fffa:#bab7a9:0.59', [...pairs, ...sashes, small], '#9f9279')
    pairs.forEach((o, i) => casement(k, o, i + 2))
    for (const { x, sill, head, w, depth } of [...sashes, small]) {
      sashWindow(k, x, (sill + head) / 2, -depth, w, head - sill, 2, ivory)
      k.box(x, sill - 0.038, -0.018, w + 0.1, 0.075, 0.28, '#c7beb0')
    }
    // Paler infill in the blocked third opening and the corbelled eaves.
    panel(k, u(15.78), 5.38, 0.009, 1.066, 1.05, 'stock:#e8e4d9:#bdb6ad:0.43')
    for (let i = 0; i < 3; i++)
      k.box(-joint / 2, 6.24 + 0.09 * i, 0.022 * (i + 1), end - joint, 0.081, 0.056, wall)
    for (const x of [10.88, joint]) {
      k.cyl(u(x), (base + 6.49) / 2, 0.103, 0.055, 0.055, 6.49 - base, iron, 7)
      for (const y of [1.53, 4.56, 6.04]) k.box(u(x), y, 0.092, 0.139, 0.051, 0.144, iron)
    }
    k.rod(u(10.88), 4.09, 0.103, u(11.69), 4.11, 0.103, 0.056, iron, 7)
    // Shallow white bay below the westernmost sash.
    k.at(u(2.09), 0, 0, 0, () => {
      k.box(0, 1.24, 0.13, 2.38, 3.27, 0.26, wall)
      k.box(0, 2.68, 0.136, 2.39, 1.77, 0.297, ivory)
      k.at(0, 0, 0.29, 0, () => {
        glazed(k, 0, 1.91, 2.27, 1.55, { lights: 5, transom: 0.74 })
        panel(k, 0, 2.39, 0.067, 2.17, 0.028, ivory)
      })
      for (const s of [-1, 1])
        k.at(s * 1.2, 0, 0.153, (s * Math.PI) / 2, () =>
          glazed(k, 0, 1.91, 0.28, 1.55, { lights: 1, transom: 0.74, sill: '' })
        )
      k.box(0, 3.59, 0.177, 2.55, 0.097, 0.44, 'metal:#666363')
    })
    houseDoor(k, u(4.53), 0.12, '#514c41')
  })
}

export default {
  id: 'w108883420',
  name: 'Grantchester Mill',
  view: [-1320.14, 3167.29, -1348.9, 3168.2, 5.2],
  wall,
  roof: tile,
  eaves,
  roofRise: ridge - eaves,
  mass(k, site) {
    const a = site.points[8],
      b = site.points[7],
      end = length(a, b),
      base = k.scope === 'building' ? -0.12 : -0.8
    k.at(a[0], 0, a[1], yawOf(a, b), () => {
      // Keep the core behind the recessed roadside joinery. The survey
      // shows a much lower garden wing and no high roof on the east step.
      const body = (l: number, r: number, near: number, far: number, h: number) =>
        k.box((l + r) / 2, (h + base) / 2, (near + far) / 2, r - l, h - base, far - near, wall)
      body(0, joint, 0.19, 9.49, eaves)
      body(joint, end, 0.19, 6.04, eaves)
      frontage(k, end, base)
      gambrel(k, end)
      k.at(joint / 2, 0, 4.745, 0, () => {
        pitched(k, {
          w: joint / 2,
          d: 4.745,
          eaves,
          ridge: 9.77,
          finish: slate,
          wall,
          trim: iron,
          over: 0.23,
        })
        stack(k, -2.73, 0, 8.92, 10.57, wall, 1)
        k.at(1.8, 0, 0.86, Math.PI / 2, () => stack(k, 0, 0, 8.88, 10.09, wall, 3))
      })
      k.at(0, 0, 0, -Math.PI / 2, () => {
        panel(k, 0.095, (base + eaves) / 2, 0, 0.19, eaves - base, wall)
        for (const x of [3.77, 5.76])
          for (const y of [2.19, 5.37]) {
            sashWindow(k, x, y, 0.012, 0.94, 1.74, 2, ivory)
            k.box(x, y - 0.91, 0.034, 1.045, 0.075, 0.145, '#c5beaf')
          }
      })
      k.at(end, 0, 0, Math.PI / 2, () => {
        panel(k, -0.095, (base + eaves) / 2, 0, 0.19, eaves - base, wall)
        for (const x of [-1.04, -5.04]) glazed(k, x, 1.14, 1.31, 1.19, { lights: 4, transom: 0.56 })
        panel(k, -1.08, 5.25, 0.008, 1.02, 1.09, 'stock:#fff1d8:#cfbc9d:0.52')
        k.box(-1.08, 5.88, 0.018, 1.23, 0.17, 0.055, 'stock:#d4c19e')
        for (const x of [-0.24, -5.79]) k.cyl(x, (base + 6.46) / 2, 0.082, 0.05, 0.05, 6.46 - base, iron, 7)
      })
      body(-1.12, 8.14, 6.59, 13.82, 3.04)
      k.at(-1.12, 0, 0, -Math.PI / 2, () => {
        glazed(k, 9.18, 1.89, 0.52, 0.69, { lights: 1 })
        glazed(k, 10.69, 1.4, 1.21, 1.15, { lights: 3 })
      })
      k.at(3.51, 0, 10.205, 0, () => {
        pitched(k, {
          w: 4.63,
          d: 3.615,
          eaves: 3.04,
          ridge: 5.1,
          finish: slate,
          wall,
          hips: [2.18, 2.18],
          trim: iron,
        })
      })
      for (const x of [0.22, 3.33, 6.41])
        k.at(x, 0, 13.82, 0, () => glazed(k, 0, 1.1, 1.39, 1.18, { lights: 3, transom: 0.66 }))
      body(joint, 11.26, 6.01, 7.35, 3.22)
      k.box(9.37, 3.24, 6.68, 3.92, 0.081, 1.49, 'metal:#777369')
      body(end, end + 3.26, 1.72, 6.03, 0.94)
      k.box(end + 1.63, 0.97, 3.875, 3.33, 0.095, 4.38, 'stone:#a29d8c')
      for (const x of [12.72, 16.08])
        k.at(x, 0, 6.04, 0, () => {
          for (const y of [1.35, 4.76]) glazed(k, 0, y, 1.12, 1.18, { lights: 3, transom: 0.51 })
        })
    })
    return true
  },
} satisfies BuildingDetail
