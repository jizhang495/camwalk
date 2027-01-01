import { terrainHeight } from '@camwalk/shared'
import { foundationLevel } from '../foundations'
import { terrain, type Kit } from '../kit'
import { bay, blueBallPoint, door, origin, rails, tables, yaw } from '../regional/blueBallPlan'
import { blueBallRooms } from '../regional/blueBallRooms'
import { glazedLeaf, kiteGlass } from '../regional/kiteJoinery'
import { basket, hangingSign, lantern, windowBox } from '../regional/mitreParts'
import { chimneyPot, masonry, opening, panel, type Opening } from './botolphMasonry'
import { bistro } from './displayJoinery'
import { sashWindow } from './sashWindow'
import type { BuildingDetail } from './types'

// The Blue Ball Inn, 57 Broadway. The pub node n23719482 lies in w201115621.
// John Sutton on 21 January 2021, https://www.geograph.org.uk/photo/6735171
// CAMRA records the change of licensees in May 2026 and the surviving rooms.
// https://camra.org.uk/pubs/blue-ball-inn-grantchester-131357
const cream = 'paintedStock:#f2e7cf'
const slate = 'slate:#55585b'
const white = '#edece4'
const iron = 'enamel:#373737'
const doorPaint = 'enamel:#4d6574'
const oak = 'weatheredOak:#956c47'
const base = -0.51
const eaves = 5.92

function shell(k: Kit) {
  // The party wall abuts 55 Broadway. The north side faces the passage.
  for (const s of [-1, 1]) {
    k.at(s > 0 ? 8.27 : 0.12, 0, -4.84, (s * Math.PI) / 2, () => {
      k.box(0, 2.7, 0, 9.68, 6.44, 0.14, cream)
      k.tri([-4.84, eaves, 0.066], [4.84, eaves, 0.066], [0, 8.53, 0.066], cream)
      if (s < 0) return
      k.box(0, -0.06, 0.079, 9.68, 0.79, 0.03, '#373833')
      sashWindow(k, 1.64, 4.38, 0.085, 1.1, 1.38, 2, white)
      sashWindow(k, -0.23, 2.42, 0.085, 0.67, 1.61, 1, doorPaint)
      k.box(3.73, 1.04, 0.08, 1, 2.44, 0.085, doorPaint)
      k.cyl(1, 2.84, 0.167, 0.039, 0.039, 6.16, iron, 6)
      k.rod(-3.58, 1.71, 0.132, 1, 1.71, 0.132, 0.035, iron, 6)
    })
    k.box(4.19, 7.202, -4.84 + s * 2.511, 8.51, 0.134, 5.7, slate, s * 0.496)
  }
  k.box(4.19, 8.576, -4.84, 8.51, 0.124, 0.187, slate)
  const stack = 'stock:#a78868:#b6a082'
  k.box(4.48, 8.96, -4.72, 0.83, 1.84, 0.94, stack)
  for (const y of [9.67, 9.86]) k.box(4.48, y, -4.72, 0.968, 0.128, 1.063, stack)
  for (const x of [4.29, 4.67]) chimneyPot(k, x, 9.93, -4.72)
  k.box(4.24, 2.7, -9.63, 8.18, 6.44, 0.14, cream)
  k.at(1.94, 0, -9.72, Math.PI, () => {
    for (const y of [1.46, 4.46]) sashWindow(k, 0, y, 0, 1.58, 1.43, 2, white)
  })
  // The low service wing steps back from the main slate ridge.
  k.box(6.32, 1.19, -11.92, 4.39, 3.38, 4.61, cream)
  k.box(6.32, 3.23, -11.9, 4.67, 0.135, 4.98, slate, -0.161)
  for (const x of [4.11, 8.53]) k.tri([x, 2.86, -14.22], [x, 2.86, -9.63], [x, 3.61, -9.63], cream)
  k.at(6.32, 0, -14.23, Math.PI, () => {
    k.box(-0.86, 1, 0, 1.02, 2.49, 0.086, doorPaint)
    sashWindow(k, 0.78, 1.68, 0.03, 1.37, 1.26, 2, white)
  })
}

function pane(k: Kit, { x, sill, head, w, depth }: Opening, cols: number) {
  const y = (head + sill) / 2,
    h = head - sill,
    z = -depth
  panel(k, x, y, z, w, h, kiteGlass)
  for (let i = 0; i <= cols; i++) k.box(x + w * (i / cols - 0.5), y, z + 0.025, 0.058, h, 0.079, white)
  for (const v of [sill, y, head]) k.box(x, v, z + 0.027, w, 0.062, 0.082, white)
  k.box(x, sill - 0.057, 0, w + 0.064, 0.096, 0.27, 'honedStone:#d4cbb9')
}

function cantedBay(k: Kit) {
  for (let i = 1; i < bay.length; i++) {
    const [x, z] = bay[i - 1],
      [u, v] = bay[i]
    const w = Math.hypot(u - x, v - z)
    k.at((x + u) / 2, 0, (z + v) / 2, Math.atan2(z - v, u - x), () => {
      const light = opening(0, w - 0.17, 0.86, 2.43, 0.094)
      masonry(k, w, base, 2.53, cream, [light])
      pane(k, light, i === 2 ? 2 : 1)
      k.box(0, 2.52, 0, w + 0.05, 0.072, 0.127, iron)
    })
    k.tri([x, 2.56, z], [u, 2.56, v], [2.93, 3.211, 0], slate)
    k.rod(x, 2.56, z, 2.93, 3.211, 0, 0.03, iron, 5)
  }
  k.box(2.85, 2.49, 0.367, 1.31, 0.063, 0.731, '#dbc8a8')
}

function frontage(k: Kit) {
  const lights = [opening(2.91, 1.1, 3.56, 5.15), opening(6.17, 1.075, 3.61, 5.17)]
  const lower = opening(6.64, 1.81, 1.13, 2.44)
  const holes = [...lights, lower, opening(door, 1.18, -0.38, 2.38), opening(2.845, 2.37, 0.018, 2.51)]
  k.at(4.1, 0, 0, 0, () =>
    masonry(
      k,
      8.2,
      base,
      eaves,
      cream,
      holes.map((o) => ({ ...o, x: o.x - 4.1 }))
    )
  )
  for (const o of lights) {
    sashWindow(k, o.x, (o.sill + o.head) / 2, -0.146, o.w, o.head - o.sill, 2, white)
    k.box(o.x, o.head + 0.056, 0.015, o.w + 0.184, 0.12, 0.11, cream)
    windowBox(k, o.x, o.sill - 0.29, o.w + 0.061, '#60452d')
  }
  for (const x of [0.59, 1.21, 5.52, 6.48, 7.96]) basket(k, x, 2.28, 0.325)
  pane(k, lower, 3)
  cantedBay(k)
  for (const y of [5.68, 5.86]) k.box(4.1, y, 0.072, 8.24, 0.063, 0.164, cream)
  for (let i = 0; i < 45; i++) k.box(0.072 + 0.183 * i, 5.763, 0.086, 0.12, 0.116, 0.138, cream)
  k.box(4.1, 5.965, 0.164, 8.28, 0.081, 0.111, iron)
  k.cyl(8.16, 2.83, 0.105, 0.045, 0.045, 6.23, iron, 6)
  for (const [i, text] of ['BLUE', 'BALL', 'INN'].entries()) {
    k.sign(4.49, 4.37 - i * 0.537, 0.026, 1.32, 0.498, text, 'transparent', '#a67f3e', 0, {
      height: 0.94,
      border: false,
      raised: true,
    })
  }
  k.sign(1.131, 3.713, 0.025, 1.88, 0.31, 'FREEHOUSE', 'transparent', '#967339', 0, {
    border: false,
    height: 0.86,
    raised: true,
  })
  for (const x of [0.33, 3.73, 5.32, 7.85]) k.rod(x, 5.52, 0, x, 5.39, 0.48, 0.018, iron, 5)
  hangingSign(k, 7.9, 4.64, 0.904, 1.36, '#213343', iron)
  for (const s of [-1, 1])
    k.at(7.9 + s * 0.036, 4.64, 0.71, (s * Math.PI) / 2, () => {
      k.cyl(0, 0.144, 0, 0.23, 0.23, 0.024, 'enamel:#6291bd', 16, Math.PI / 2)
      k.sign(0, -0.33, 0.022, 0.76, 0.221, 'BLUE BALL', 'transparent', '#e6debc', 0, { border: false })
    })
  k.box(7.49, 3.641, 0.063, 1.086, 0.28, 0.132, iron)
  panel(k, 7.49, 3.641, 0.135, 0.981, 0.214, '#486a87')
  panel(k, 7.49, 3.641, 0.138, 0.671, 0.031, '#eae8df')
  lantern(k, 4.91, 2.666, 0.43, 0.69)
  for (const [x, w] of [
    [0.88, 0.81],
    [4.18, 0.39],
  ]) {
    k.box(x, 1.492, 0.032, w, 1.137, 0.064, '#343733')
    for (let i = 0; i < 8; i++)
      panel(k, x, 1.88 - i * 0.112, 0.069, w * (0.58 + 0.097 * (i % 3)), 0.014, '#d4d2bf')
  }
  for (const x of rails) {
    k.box(x, 1.04, -0.036, 0.128, 2.69, 0.19, doorPaint)
    k.rod(x, 1.007, 0.05, x, 0.752, 1.1, 0.018, iron, 6)
    k.rod(x, 0.752, 1.1, x, -0.17, 1.1, 0.02, iron, 6)
  }
  k.box(door, 2.38, -0.034, 1.36, 0.142, 0.22, doorPaint)
  k.at(5.52, -0.094, -0.646, -Math.PI / 2, () =>
    glazedLeaf(k, 0, 0, 0, 0.97, 2.395, doorPaint, 0.73, 0.839, 1.35)
  )
}

function terrace(k: Kit, grade: (x: number, z: number) => number) {
  terrain(k, () => {
    k.convexGround(
      [
        [0, 0],
        [0, 2.7],
        [8.22, 2.7],
        [8.22, 0],
      ],
      0.025,
      'flags:#a19381'
    )
    k.convexGround(
      [
        [4.26, 1.14],
        [5.67, 1.14],
        [5.67, -0.147],
        [4.26, -0.147],
      ],
      0.037,
      'honedStone:#b1a78f'
    )
  })
  for (const [x, z] of tables.slice(0, 2)) k.at(x, grade(x, z), z, 0, () => bistro(k, oak, '#686c64'))
  k.at(0.766, grade(0.766, 0.35), 0.054, 0, () => {
    k.box(0, 0.456, 0.249, 1.27, 0.071, 0.384, oak)
    for (const y of [0.71, 0.852]) k.box(0, y, 0.066, 1.27, 0.09, 0.066, oak)
    for (const x of [-0.48, 0.48]) {
      k.box(x, 0.447, 0.056, 0.057, 0.923, 0.057, iron)
      k.box(x, 0.22, 0.4, 0.057, 0.456, 0.057, iron)
    }
  })
  const pickets = (w: number) => {
    k.box(0, 0.122, 0, w, 0.367, 0.123, 'stock:#ae9c77')
    for (const y of [0.449, 0.84]) k.box(0, y, 0, w, 0.067, 0.047, white)
    const n = Math.round(w / 0.161)
    for (let i = 0; i <= n; i++) {
      const x = w * (i / n - 0.5)
      k.box(x, 0.657, 0.035, 0.089, 0.727, 0.04, white)
      k.box(x, 1.01, 0.035, 0.063, 0.063, 0.04, white, 0, 0, 0.785)
    }
  }
  k.at(7.04, grade(7.04, 2.62), 2.62, 0, () => pickets(2.26))
  k.at(8.125, grade(8.125, 1.29), 1.29, Math.PI / 2, () => pickets(2.58))
}

export default {
  id: 'w201115621',
  name: 'The Blue Ball Inn, Grantchester',
  aliases: ['Blue Ball Inn', 'The Blue Ball', '57 Broadway, Grantchester'],
  view: [-1588.15, 2301.26, -1599.67, 2301.19, 3.17],
  eaves,
  roofRise: 2.61,
  roof: slate,
  wall: cream,
  mass(k, site) {
    if (site.points.length !== 6) return false
    const level = foundationLevel(site)
    const grade = (x: number, z: number) =>
      k.scope === 'building' ? 0 : terrainHeight(...blueBallPoint(x, z)) - level + 0.03
    k.at(origin[0], 0, origin[1], yaw, () => {
      shell(k)
      frontage(k)
      terrace(k, grade)
      blueBallRooms(k, grade)
    })
    return true
  },
} satisfies BuildingDetail
