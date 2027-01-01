import { lights } from '../../blocks/grantchesterCottages'
import { spray } from '../../blocks/planting'
import { rigid, type Kit } from '../../kit'
import type { Place } from '../placePainters'
import { garageDoor, glazed, houseDoor, pantileUV, pitched, sheet, type P3 } from '../placeParts'
import { paintYard } from '../yardParts'
import { front, garage, garageYaw, yard, yaw } from './plans/fenGrassey'

// Green End. The recent tiles and hipped ends replace the older iron roof
// in the list entry. Both houses and the garage remain private.
// https://www.geograph.org.uk/photo/6169491
// https://historicengland.org.uk/listing/the-list/list-entry/1127392
const turn = Math.PI / 2
const wall = 'stock:#c9bf9f:#a39773:0.245'
const tar = 'weatheredOak:#333335'
const trim = '#e8e8df'
const white = 'render:#ede9d8'
const iron = 'metal:#303033'
const clay = 'pantile:#b9b490'
const ridge = '#615d52'

// Raise each pan up the full slope, stopping just short of the ridge
// where the small hipped ends cut across it.
function halfHips(k: Kit) {
  const eave = 3.646,
    peak = 7.044,
    cut = 5.53
  const run = 2.817,
    end = 5.703,
    hip = 1.33
  const lip = (run * (peak - cut)) / (peak - eave)
  const slope = Math.hypot(run, peak - eave) / (peak - eave)
  const roll = [
    [0.465, 0],
    [0.745, 0.043],
    [1, 0],
  ]
  const tiles = 46
  for (const s of [-1, 1]) {
    const strip = (u: number, lift: number) => {
      const x = s * end * ((2 * u) / tiles - 1)
      const top = cut + (peak - cut) * Math.min(1, (end - Math.abs(x)) / hip)
      const foot: P3 = [x, eave + lift, s * run]
      const tip: P3 = [x, top + lift, (s * run * (peak - top)) / (peak - eave)]
      return { foot, tip, base: pantileUV(u, 0), high: pantileUV(u, (top - eave) * slope) }
    }
    let a = strip(0, 0)
    for (let i = 0; i < tiles; i++)
      for (const [u, h] of roll) {
        const b = strip(i + u, h)
        k.tri(a.foot, b.foot, b.tip, clay, [a.base, b.base, b.high])
        k.tri(a.foot, b.tip, a.tip, clay, [a.base, b.high, a.high])
        a = b
      }
    const x = s * end,
      tip = s * (end - hip)
    k.tri([x, cut, s * lip], [x, cut, -s * lip], [tip, peak, 0], clay, [
      pantileUV(0, 0),
      pantileUV(10, 0),
      pantileUV(5, Math.hypot(hip, peak - cut)),
    ])
    for (const t of [-1, 1]) {
      k.rod(x, eave, t * run, x, cut, t * lip, 0.071, tar, 5)
      k.rod(x, cut, t * lip, tip, peak, 0, 0.086, ridge, 6)
    }
    k.box(x, cut - 0.036, 0, 0.111, 0.136, lip * 2, tar)
    k.box(0, eave - 0.041, s * 2.756, end * 2, 0.157, 0.226, tar)
    k.box(0, eave - 0.031, s * 2.914, end * 2, 0.101, 0.108, iron)
  }
  k.rod(hip - end, peak + 0.027, 0, end - hip, peak + 0.027, 0, 0.094, ridge, 7)
}

// The shadow at the foot of each weatherboard reads from across the lane.
function boards(k: Kit) {
  const cut = 5.53
  sheet(
    k,
    [
      [-2.661, -0.461, 0.003],
      [2.661, -0.461, 0.003],
      [2.661, 3.834, 0.003],
      [1.255, cut, 0.003],
      [-1.255, cut, 0.003],
      [-2.661, 3.834, 0.003],
    ],
    '#121419'
  )
  const coats = ['#292b30', '#24272c', '#2d3034', '#272a2e', '#25272d']
  for (let i = 0; i < 35; i++) {
    const y = -0.34 + i * 0.168
    const half = Math.min(2.661, 2.817 - (y - 3.646) * 0.829)
    k.box(0, y, 0.021, 2 * half, 0.153, 0.026, coats[i % coats.length], -0.121)
  }
  for (const s of [-1, 1]) k.box(s * 2.613, 1.631, 0.038, 0.091, 4.069, 0.091, tar)
}

function entry(k: Kit) {
  k.at(0, 0, 0.037, 0, () => {
    glazed(k, -2.952, 2.554, 0.951, 0.97, { frame: trim, transom: 0.496 })
    glazed(k, -1.619, 3.055, 1.001, 0.417, { frame: trim })
    const x = -1.21,
      green = '#1e593f'
    houseDoor(k, x, 0.087, green, trim)
    for (const s of [-1, 1]) k.box(x + s * 0.084, 1.687, 0.081, 0.023, 0.55, 0.02, green)
    k.box(x, 1.687, 0.083, 0.512, 0.027, 0.017, green)
    k.box(x, 1.276, 0.094, 0.292, 0.069, 0.017, 'metal:#947247')
    // Tiled hood and thin struts, with room to pass beneath the outer edge.
    k.box(x, 2.596, 0.46, 1.432, 0.084, 1.281, 'agedClay:#6e5650', 0.663)
    k.box(x, 2.172, 0.93, 1.427, 0.064, 0.068, tar)
    for (const s of [-1, 1]) {
      const u = x + s * 0.598
      k.rod(u, 1.504, 0.052, u, 2.173, 0.849, 0.036, tar, 5)
      k.rod(u, 2.17, 0.004, u, 2.17, 0.909, 0.052, tar, 5)
    }
    k.rod(-0.391, -0.116, 0.086, -0.391, 4.577, 0.086, 0.057, iron, 7)
    k.cyl(-0.184, 1.711, 0.061, 0.113, 0.113, 0.053, 'stone:#d7c797', 10, turn)
    k.cyl(-2.648, 1.235, 0.161, 0.149, 0.092, 0.188, '#574636', 7)
    spray(k, -2.648, 1.372, 0.156, 0.184)
    k.box(-3.176, 0.121, 0.197, 1.875, 0.371, 0.386, tar)
    for (let i = 0; i < 5; i++) spray(k, -3.88 + 0.346 * i, 0.405, 0.264, 0.268)
  })
}

function streetWall(k: Kit) {
  for (const x of [2.824, 8.212]) {
    lights(k, x, 1.784, 1.093, 0.936, 4, trim)
    lights(k, x, 3.056, 1.066, 0.811, 4, trim)
    for (let i = -4; i <= 4; i++) {
      const t = i * 0.241
      k.box(
        x + 0.591 * t,
        1.946 - 0.059 * t * t,
        0.023,
        0.129,
        0.167,
        0.063,
        i % 2 ? '#ac936e' : '#b8a37d',
        0,
        0,
        -0.198 * t
      )
    }
    for (const y of [0.799, 2.2]) k.box(x, y, 0.087, 1.198, 0.061, 0.174, '#3f654a')
  }
  glazed(k, 6.93, 2.561, 0.672, 0.52, { lights: 1, frame: trim })
  // Original front door and its blocked partner sit right on the road.
  k.box(3.98, 1.031, 0.014, 0.853, 1.991, 0.041, '#8f8577')
  for (let j = 0; j < 7; j++) k.box(3.98 + (j - 3) * 0.113, 1.03, 0.041, 0.109, 1.927, 0.034, '#e1e2d6')
  k.box(3.98, 0.044, 0.063, 0.897, 0.072, 0.13, 'stone:#bab8aa')
  k.box(7.061, 1.036, 0.007, 0.861, 1.958, 0.027, 'stock:#afa17f:#a29677:0.25')
  for (const x of [3.98, 7.061]) k.box(x, 2.111, 0.019, 1.013, 0.197, 0.059, wall)
  k.rod(11.117, -0.221, 0.062, 11.117, 3.608, 0.062, 0.048, iron, 7)
}

function outshut(k: Kit) {
  k.box(5.61, 0.743, -6.276, 11.217, 2.814, 1.91, wall)
  k.box(5.61, 3.068, -6.269, 11.421, 0.117, 3.31, clay, -0.758)
  for (const s of [-1, 1]) {
    const x = 5.61 + s * 5.608
    const gable: P3[] = [
      [x, 2.102, -5.318],
      [x, 2.102, -7.23],
      [x, 4.011, -5.318],
    ]
    sheet(k, s > 0 ? gable : gable.reverse(), tar)
  }
  k.at(5.61, 0, -7.232, Math.PI, () => {
    for (const x of [-4.318, -1.567, 1.095, 4.083]) glazed(k, x, 0.847, 1.351, 0.934, { frame: trim })
  })
}

function grassey(k: Kit) {
  k.at(front[0], 0, front[1], yaw, () => {
    k.box(5.61, 1.551, -2.661, 11.219, 4.561, 5.322, wall)
    k.box(5.61, 0.151, 0.004, 11.218, 0.547, 0.014, 'stock:#a39674')
    k.at(5.61, 0, -2.661, 0, () => halfHips(k))
    const red = 'stock:#9f8063:#826450:0.32'
    k.box(6.24, 7.493, -2.661, 1.07, 2.517, 0.724, red)
    k.box(6.24, 7.652, -2.661, 1.149, 0.087, 0.796, red)
    k.box(6.24, 8.788, -2.661, 1.162, 0.154, 0.837, red)
    k.at(0, 0, -2.661, -turn, () => boards(k))
    k.at(11.22, 0, -2.661, turn, () => boards(k))
    k.at(0, 0, 0, -turn, () => entry(k))
    streetWall(k)
    outshut(k)
  })
}

// No. 19 and its detached garage in the 2006 conservation appraisal.
// https://www.greatercambridgeplanning.org/media/iuth4qze/fen-ditton-conservation-area-appraisal-2006.pdf#page=21
function nineteen(k: Kit) {
  k.at(3475.33, 0, -2319.83, Math.atan2(12, 2.35), () => {
    const roof = 'plainClay:#765e4e',
      dark = '#443e36'
    k.box(6.11, 2.316, -3.55, 12.22, 6.071, 7.1, white)
    k.at(6.11, 0, -3.55, 0, () =>
      pitched(k, {
        w: 6.11,
        d: 3.55,
        eaves: 5.354,
        ridge: 7.784,
        wall: white,
        finish: roof,
        over: 0.173,
        trim: dark,
      })
    )
    for (const x of [3.241, 7.143, 10.372]) glazed(k, x, 3.512, 1.193, 1.371, { frame: dark, transom: 0.699 })
    // Leave the entrance on the open side of the garage.
    glazed(k, 1.589, 0.948, 1.623, 1.397, { frame: dark, lights: 3, transom: 0.699 })
    k.at(3.96, 0, 0.004, 0, () => {
      houseDoor(k, 0, 0.158, dark, trim)
      glazed(k, 0.777, 0.466, 0.383, 1.784, { frame: dark, lights: 1 })
      k.box(0, 2.557, 0.483, 2.492, 0.154, 1.242, roof, 0.426)
      for (const x of [-1.063, 1.063]) k.rod(x, 1.839, 0.014, x, 2.254, 0.972, 0.063, dark, 5)
    })
    for (const x of [0.238, 11.988]) k.rod(x, -0.188, 0.097, x, 5.188, 0.097, 0.051, iron, 6)
    k.at(6.11, 0, -7.101, Math.PI, () => {
      for (const x of [-4.245, 0.183, 4.32])
        for (const sill of [0.699, 3.47])
          glazed(k, x, sill, 1.809, 1.418, { frame: dark, lights: 3, transom: 0.701 })
    })
  })
}

export default {
  *paint(k) {
    yield* paintYard(k, yard)
    rigid(k, k.ground(...garage), () =>
      k.at(garage[0], 0, garage[1], garageYaw, () => {
        k.box(0, 0.966, 0, 2.88, 2.785, 5.094, white)
        k.at(0, 0, 0, turn, () =>
          pitched(k, {
            w: 2.547,
            d: 1.44,
            eaves: 2.36,
            ridge: 3.891,
            wall: white,
            finish: 'agedClay:#725446',
            over: 0.083,
            trim: tar,
          })
        )
        k.at(0, 0, 2.547, 0, () => garageDoor(k, 0, 0, 2.35, '#a53132'))
      })
    )
  },
  homes: {
    w211724259: (k) => rigid(k, 2.31, () => nineteen(k)),
    w211724219: (k) => rigid(k, 2.536, () => grassey(k)),
  },
} satisfies Place
