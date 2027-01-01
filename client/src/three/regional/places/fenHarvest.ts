import { spray } from '../../blocks/planting'
import { slope } from '../../blocks/grantchesterCottages'
import { sashWindow } from '../../blocks/sashWindow'
import { rigid, type Kit } from '../../kit'
import type { Place } from '../placePainters'
import { glazed, houseDoor, pitched, sheet, stack } from '../placeParts'
import { downpipe, leaf, pierced, type Hole } from '../quaysideParts'
import { rect } from '../magdaleneRiver'
import { paintYard, stand } from '../yardParts'
import {
  buddleia,
  wing,
  wingYaw,
  second,
  secondYaw,
  april,
  aprilYaw,
  harvest,
  harvestYaw,
  north,
  northYaw,
  pair,
  pairYaw,
  yard,
} from './plans/fenHarvest'

// Green End. Two photographic bearings along the same bend. The shallow
// hipped pair, Harvest House and the pale pair beside the path are homes.
// https://www.geograph.org.uk/photo/8381249
// https://www.greatercambridgeplanning.org/media/iuth4qze/fen-ditton-conservation-area-appraisal-2006.pdf#page=20
const turn = Math.PI / 2
const gault = 'stock:#c2b28e:#8d7854:0.23'
const mixed = 'stock:#b2a182:#8a674c:0.28'
const white = 'render:#efede7'
const cream = 'render:#e8e2d4'
const trim = '#efece4'
const dark = '#393631'
const iron = 'metal:#363739'
const clay = 'plainClay:#876444'
const slate = 'slate:#787d85'

function rear(
  k: Kit,
  l: number,
  r: number,
  z: number,
  d: number,
  eaves: number,
  peak: number,
  wall: string,
  finish: string
) {
  const x = (l + r) / 2
  k.box(x, (eaves - 0.569) / 2, z - d / 2, r - l, eaves + 0.569, d, wall)
  k.at(x, 0, z - d / 2, 0, () =>
    pitched(k, {
      w: (r - l) / 2,
      d: d / 2,
      eaves,
      ridge: peak,
      wall,
      finish,
      over: 0.082,
      verge: 0.093,
      trim: dark,
    })
  )
}

// Nos.33 and 35. Each half meets the same ridge above the shared stack.
function hip(k: Kit, first: boolean) {
  const l = first ? 0 : 5.22,
    r = first ? 5.22 : 9.413
  const w = r - l,
    mid = (l + r) / 2
  k.box(mid, 2.375, -3.711, w, 5.912, 7.422, gault)
  k.at(mid, 0, -3.711, 0, () =>
    pitched(k, {
      w: w / 2,
      d: 3.711,
      eaves: 5.331,
      ridge: 7.741,
      wall: gault,
      finish: 'mossyClay:#594738',
      hips: first ? [3.574, 0] : [0, 3.576],
      over: 0.167,
      verge: 0,
      trim: dark,
    })
  )
  k.box(mid, 0.138, 0.017, w, 0.749, 0.064, 'render:#e6d6ae')
  const x = first ? 3.083 : 6.914
  houseDoor(k, first ? 1.148 : 8.527, 0.128, first ? '#6c3326' : '#5b3128', dark, false)
  for (const y of [0.827, 3.176]) glazed(k, x, y, 1.397, 1.45, { transom: 0.472, lights: 2, sill: trim })
  if (first) {
    stack(k, 4.713, -3.733, 7.112, 8.514, gault, 2)
    k.at(0, 0, 0, -turn, () => {
      for (const y of [1.021, 3.268]) glazed(k, -2.242, y, 1.333, 1.192, { transom: 0.472, lights: 2 })
      downpipe(k, -0.161, 0.123, 5.205, iron)
    })
  } else downpipe(k, 9.31, 0.078, 5.257, iron)
  rear(k, first ? -1.612 : l, r, -7.409, 2.581, 2.477, 3.109, gault, slate)
  k.at(mid, 0, -9.99, Math.PI, () => {
    houseDoor(k, -0.948, 0.155, '#43362e')
    glazed(k, 0.902, 0.913, 1.49, 1.27, { transom: 0.657 })
  })
}

function highSash(k: Kit, opening: Hole) {
  const { x, sill, w, h } = opening
  sashWindow(k, x, sill + h / 2, -0.118, w, h, 1, trim)
  k.box(x, sill - 0.048, 0.039, w + 0.129, 0.087, 0.271, trim)
  k.box(x, sill + h + 0.078, 0.014, w + 0.193, 0.128, 0.046, cream)
}

// The old Harvestmen pub has a plain white front, two exposed brick ends
// and the steepest roof in this group. The little window above the middle
// of the wall is narrower than its neighbours.
function harvestHouse(k: Kit) {
  const l = 3.48,
    r = 15.106,
    mid = (l + r) / 2
  const holes: Hole[] = []
  for (const x of [4.432, 6.747, 8.991, 12.408]) {
    const w = x === 8.991 ? 0.679 : 0.984
    holes.push({ x, sill: 3.069, w, h: 1.425, arch: 0.071 })
    if (x !== 6.747)
      holes.push({ x, sill: x === 8.991 ? 0.97 : 0.68, w, h: x === 8.991 ? 1.03 : 1.601, arch: 0.074 })
  }
  k.box(mid, 2.346, -2.729, r - l, 5.782, 5.146, mixed)
  pierced(k, rect(l, -0.541, r, 5.237), holes, white, 0.148, cream)
  for (const hole of holes) highSash(k, hole)
  k.at(mid, 0, -2.651, 0, () =>
    pitched(k, {
      w: (r - l) / 2,
      d: 2.651,
      eaves: 5.237,
      ridge: 8.438,
      wall: mixed,
      finish: 'mossyClay:#66563d',
      over: 0.104,
      verge: 0.074,
      trim: dark,
    })
  )
  for (const s of [-1, 1]) {
    const x = s < 0 ? l : r
    k.box(x - s * 0.067, 2.346, -0.083, 0.134, 5.782, 0.165, mixed)
    downpipe(k, x - s * 0.073, 0.134, 5.161, iron)
  }
  houseDoor(k, 6.747, 0.118, '#32443d', trim, false)
  k.box(6.747, 2.363, 0.036, 1.234, 0.173, 0.12, cream)
  stack(k, 4.113, -2.648, 7.331, 9.237, mixed, 0)
  stack(k, 10.373, -2.611, 7.43, 8.927, mixed, 2)
  // The low gault and red brick section meets the high garden wall.
  rear(k, 0.023, l, -0.092, 7.948, 2.145, 3.012, 'stock:#a76548', clay)
  k.box(1.768, 2.124, 0.013, 3.559, 0.124, 0.268, 'stone:#aa8d70')
  rear(k, l, 9.471, -5.253, 2.768, 4.922, 5.984, mixed, clay)
  rear(k, 9.471, 13.868, -5.257, 11.33, 4.773, 6.254, mixed, slate)
  rear(k, 13.868, 17.229, -5.238, 5.471, 2.607, 3.781, white, slate)
  k.box(16.17, 0.781, -2.635, 2.13, 2.454, 5.271, 'weatheredOak:#9e9c91')
  k.box(16.173, 2.031, -2.669, 2.263, 0.174, 5.429, iron)
  k.at(0, 0, -16.587, Math.PI, () => {
    houseDoor(k, -12.669, 0.293, '#45544a')
    for (const sill of [0.991, 3.209]) glazed(k, -10.635, sill, 1.278, 1.221, { transom: 0.66 })
  })
}

// The top vent at No. 41 catches the light above the brick sill.
function vent(k: Kit, x: number, y: number) {
  leaf(k, x, y + 0.754, 0.02, 0.983, 1.514, 1, 1, trim, 0.066)
  k.box(x, y + 0.888, 0.051, 0.972, 0.093, 0.081, trim)
  k.box(x, y - 0.051, 0.058, 1.179, 0.092, 0.094, 'stock:#9c735b')
  if (y < 3) return
  const angle = 0.271
  k.box(x, y + 1.171, 0.138, 0.889, 0.579, 0.025, 'glass:#809299', -angle)
  k.box(x, y + 0.908, 0.227, 0.923, 0.057, 0.064, trim)
  for (const s of [-1, 1]) k.box(x + s * 0.447, y + 1.178, 0.151, 0.052, 0.622, 0.057, trim, -angle)
}

function palePair(k: Kit) {
  k.box(3.751, 2.414, -3.826, 7.502, 5.938, 7.652, cream)
  k.at(3.751, 0, -3.826, 0, () =>
    pitched(k, {
      w: 3.751,
      d: 3.826,
      eaves: 5.383,
      ridge: 7.447,
      wall: cream,
      finish: slate,
      over: 0.139,
      verge: 0.102,
      trim: iron,
    })
  )
  houseDoor(k, 4.706, 0.087, '#4a4137', trim, false)
  for (const x of [1.743, 6.344]) {
    vent(k, x, 0.758)
    vent(k, x, 3.25)
    k.box(x, 2.372, 0.025, 1.139, 0.092, 0.064, white)
  }
  for (const s of [-1, 1]) {
    const x = 3.751 + s * 3.447
    downpipe(k, 3.751 + s * 3.621, 0.068, 5.292, iron)
    k.box(x, 7.719, -3.826, 0.647, 1.778, 2.04, gault)
    k.box(x, 8.602, -3.826, 0.696, 0.106, 2.103, mixed)
    for (const v of [-0.72, -0.24, 0.24, 0.72])
      k.cyl(x, 8.69, -3.826 + v, 0.143, 0.12, v === -0.24 ? 0.289 : 0.12, v === -0.24 ? dark : '#ab6953', 8)
  }
  rear(k, 0.042, 7.418, -7.641, 1.931, 2.676, 3.226, white, slate)
  rear(k, 0.039, 7.396, -9.535, 7.315, 4.677, 6.241, cream, slate)
  k.at(3.713, 0, -16.85, Math.PI, () => {
    for (const x of [-2.867, -0.831, 1.114]) glazed(k, x, 3.174, 1.114, 1.29, { transom: 0.706 })
    glazed(k, -1.948, 0.776, 2.543, 1.442, { lights: 3, transom: 0.664 })
    houseDoor(k, 2.49, 0.136, '#605348')
  })
}

// April Cottage, No.4. Both windows remain across the old lobby entrance.
// https://historicengland.org.uk/listing/the-list/list-entry/1127393
function aprilCottage(k: Kit) {
  const l = 3.286,
    r = 13.058,
    mid = (l + r) / 2
  const pantile = 'pantile:#978262'
  k.box(mid, 2.066, -2.109, r - l, 5.304, 4.218, white)
  for (const s of [-1, 1]) {
    const x = s < 0 ? l : r
    k.at(x, 0, -2.109, s * turn, () => {
      k.tri([-2.109, 4.718, 0], [2.109, 4.718, 0], [0, 7.468, 0], white)
      for (const t of [-1, 1]) k.rod(0, 7.428, 0.047, t * 2.27, 4.484, 0.047, 0.079, dark, 5)
    })
  }
  slope(k, l - 0.084, r + 0.084, [4.544, 0.141], [7.468, -2.109], pantile)
  k.at(mid, 0, -4.218, Math.PI, () => slope(k, -4.97, 4.97, [4.544, 0.141], [7.468, -2.109], pantile))
  k.rod(l - 0.086, 7.463, -2.109, r + 0.076, 7.463, -2.109, 0.089, '#88775f', 6)
  for (const x of [5.192, 10.846]) {
    for (const y of [0.892, 3.162]) {
      k.box(x, y + 0.534, 0.022, 1.187, 1.263, 0.074, 'render:#e0dacc')
      leaf(k, x, y + 0.534, 0.075, 1.015, 1.068, 2, 2, '#4b4a3d')
    }
  }
  stack(k, 8.158, -2.118, 6.891, 8.601, white, 2)
  k.box(8.158, 8.367, -2.118, 0.93, 0.499, 0.632, mixed)
  downpipe(k, 12.932, 0.151, 4.549, iron)
  k.at(r, 0, 0, turn, () => leaf(k, 1.994, 5.173, 0.027, 0.612, 0.511, 2, 1, dark))
  // The private entrance is under the small porch at the left end.
  rear(k, 0.026, l, -0.012, 7.481, 2.443, 3.556, white, slate)
  k.at(0, 0, -0.012, 0, () => houseDoor(k, 2.521, 0.157, '#464033', trim, false))
  for (const x of [1.724, 3.245]) k.box(x, 1.211, 0.626, 0.101, 2.372, 0.118, trim)
  sheet(
    k,
    [
      [1.59, 2.362, 0.83],
      [3.42, 2.362, 0.83],
      [3.42, 2.581, -0.076],
      [1.59, 2.581, -0.076],
    ],
    slate
  )
  rear(k, l, 6.187, -4.182, 3.302, 2.612, 3.416, white, slate)
  rear(k, -2.096, 2.911, -7.429, 9.11, 2.69, 4.072, white, clay)
  k.at(0, 0, -16.539, Math.PI, () => {
    glazed(k, 0.637, 1.01, 1.328, 1.069, { transom: 0.677 })
    houseDoor(k, -1.625, 0.383, '#7b6855')
  })
}

// The roof just in front of the higher rear range belongs to No.41A,
// on the far side of the public path. Its gable is visible from Wright's
// Close. The 1 m surface places the taller, diagonal ridge well behind it.
function pathWing(k: Kit) {
  k.box(2.477, 1.138, -4.374, 4.954, 3.112, 8.748, cream)
  k.at(2.477, 0, -4.374, turn, () =>
    pitched(k, {
      w: 4.374,
      d: 2.477,
      eaves: 2.694,
      ridge: 4.462,
      wall: cream,
      finish: 'pantile:#8c6450',
      over: 0.112,
      verge: 0.117,
      trim: '#b9aa92',
    })
  )
  glazed(k, 3.783, 1.177, 1.305, 1.085, { frame: '#84846e' })
  k.at(0, 0, 0, -turn, () => glazed(k, -4.981, 0.976, 1.294, 1.224, { transom: 0.668 }))
  k.box(5.858, 1.034, -4.743, 1.807, 2.917, 9.474, cream)
  k.box(5.872, 2.491, -4.791, 1.921, 0.132, 9.69, iron)
  houseDoor(k, 5.867, 0.091, '#615f54')
  // The 3.4 m return closes the oblique junction with the taller house.
  k.box(2.887, 1.418, -11.948, 5.774, 3.83, 6.4, cream)
  k.box(2.887, 3.371, -11.949, 5.887, 0.108, 6.54, iron)
}

function gardenWing(k: Kit) {
  // Align the long side with the mapped wall along the 1.16 m alley.
  k.at(0, 0, 0, Math.atan2(0.99, 16.51), () => pathWing(k))
  k.at(6.019, 0, -16.492, Math.atan2(9.34, 8.41), () => {
    rear(k, -5.694, 9.809, 4.101, 8.123, 5.489, 9.366, 'stock:#c3ad8f', 'concreteTile:#766354')
    rear(k, -4.936, 0.324, 6.113, 2.121, 4.778, 5.773, cream, slate)
    rear(k, 0.324, 4.988, 6.796, 2.764, 3.124, 4.172, cream, slate)
    k.at(0, 0, -4.022, Math.PI, () => {
      for (const x of [-7.576, -3.941, 0.058, 3.413])
        for (const y of [1.057, 3.443]) glazed(k, x, y, 1.678, 1.347, { lights: 3, transom: 0.661 })
    })
    k.at(0, 0, 4.101, 0, () => {
      for (const x of [6.145, 8.46])
        for (const y of [0.923, 3.373]) glazed(k, x, y, 1.371, 1.37, { transom: 0.67 })
    })
  })
}

function lowGable(k: Kit) {
  const wall = 'stock:#b59c7f'
  k.box(7.091, 1.199, -2.979, 14.182, 3.402, 5.958, wall)
  k.at(7.091, 0, -2.979, 0, () =>
    pitched(k, {
      w: 7.091,
      d: 2.979,
      eaves: 2.9,
      ridge: 4.9,
      wall,
      finish: 'concreteTile:#746050',
      over: 0.281,
      verge: 0.137,
      trim: dark,
    })
  )
  for (const x of [2.121, 5.163, 11.541])
    glazed(k, x, 0.836, 1.964, 1.317, { frame: dark, transom: 0.697, lights: 3 })
  houseDoor(k, 8.133, 0.169, '#46493a')
  for (const x of [0.213, 13.981]) downpipe(k, x, 0.149, 2.755, iron)
  k.at(0, 0, 0, -turn, () => glazed(k, -3.138, 0.928, 1.351, 1.281, { frame: dark, transom: 0.698 }))
  k.at(7.091, 0, -5.958, Math.PI, () => {
    houseDoor(k, 0.024, 0.217, '#665745')
    for (const x of [-4.631, 4.712]) glazed(k, x, 0.887, 2.341, 1.327, { lights: 3, transom: 0.656 })
  })
}

export default {
  *paint(k) {
    yield* paintYard(k, yard)
    stand(k, buddleia, wingYaw, () => {
      for (let i = -5; i <= 7; i++) {
        const x = i * 0.241,
          y = 2.783 - 0.397 * (x - 0.18) ** 2 + 0.136 * Math.sin(3.6 * i)
        k.rod(0.102 * i, 1.056, 0.113, x, y, 0.332, 0.017, '#535f30', 5)
        spray(k, x * 0.906, (y + 1.406) / 2, 0.386, 0.473)
        spray(k, x, y - 0.084, 0.262, 0.369)
        k.rod(x, y - 0.013, 0.336, x + 0.061, y + 0.147, 0.336, 0.039, i % 2 ? '#a6639f' : '#96509a', 5)
      }
    })
  },
  homes: {
    w211724318: (k) => rigid(k, 2.158, () => k.at(wing[0], 0, wing[1], wingYaw, () => gardenWing(k))),
    w211724309: (k) => rigid(k, 2.641, () => k.at(second[0], 0, second[1], secondYaw, () => lowGable(k))),
    w607106573: (k) => rigid(k, 2.326, () => k.at(pair[0], 0, pair[1], pairYaw, () => hip(k, true))),
    w211724289: (k) => rigid(k, 2.326, () => k.at(pair[0], 0, pair[1], pairYaw, () => hip(k, false))),
    w211724320: (k) =>
      rigid(k, 2.258, () => k.at(harvest[0], 0, harvest[1], harvestYaw, () => harvestHouse(k))),
    w211724317: (k) => rigid(k, 2.196, () => k.at(north[0], 0, north[1], northYaw, () => palePair(k))),
    w211724283: (k) => rigid(k, 2.541, () => k.at(april[0], 0, april[1], aprilYaw, () => aprilCottage(k))),
  },
} satisfies Place
