import type { Kit } from '../kit'
import { onPlot } from '../regional/millRoadWork'
import { pitched, sheet, stack } from '../regional/placeParts'
import { panel } from '../wallPanel'
import { sash } from './barnwellFronts'
import { plainSash } from './sashWindow'
import type { BuildingDetail } from './types'

// Papermills. The garden front of the house faces west. The narrower
// gable on Newmarket Road carries the tall end stack and a projecting light.
// https://historicengland.org.uk/listing/the-list/list-entry/1126145
// https://www.geograph.org.uk/photo/6351753 (Alan Murray-Rust, 25 December 2019)
const buff = 'stock:#e7dbbf:#beae91:0.62'
const stock = 'stock:#d5c6a9:#bda984:0.58'
const tile = 'plainClay:#79624c'
const chalk = '#e5e3d6'
const gutter = 'metal:#3f4039'

function southGable(k: Kit, foot: number) {
  // The stack narrows twice. The kneelers and a single corbel for the
  // attic light stand proud of the brickwork.
  const centre = 3.4
  k.at(centre, 0, 0, 0, () => {
    k.box(0, (foot + 5.67) / 2, 0.162, 2.51, 5.67 - foot, 0.34, stock)
    k.box(0, 5.673, 0.176, 2.62, 0.115, 0.388, buff)
    const bottom = 5.715,
      top = 8.31
    sheet(
      k,
      [
        [-1.25, bottom, 0.332],
        [1.25, bottom, 0.332],
        [0.58, top, 0.332],
        [-0.58, top, 0.332],
      ],
      stock
    )
    for (const s of [-1, 1]) {
      k.at(s * 0.915, 7.012, 0.17, 0, () => k.box(0, 0, 0, 0.135, 2.72, 0.34, buff, 0, 0, s * 0.253))
      k.box(s * 1.247, 5.33, 0.156, 0.102, 0.59, 0.345, buff)
    }
    k.box(0, 8.923, 0.044, 1.22, 2.16, 0.64, buff)
    k.box(0, 9.925, 0.04, 1.31, 0.17, 0.72, stock)
    for (const x of [-0.345, 0.345]) {
      k.cyl(x, 10.33, 0.067, 0.124, 0.141, 0.65, '#a38a61', 9)
      for (const y of [10.43, 10.57]) k.cyl(x, y, 0.067, 0.151, 0.153, 0.065, '#bfa97e', 9)
      k.cyl(x, 10.66, 0.067, 0.093, 0.091, 0.018, '#38332c', 9)
    }
    k.box(0, 7.263, 0.474, 0.678, 1.25, 0.295, 'stone:#ded2b3')
    panel(k, 0, 7.263, 0.626, 0.549, 1.096, 'glass:#4b4b47')
    k.box(0, 7.912, 0.474, 0.767, 0.113, 0.399, 'stone:#ddd0b1')
    sheet(
      k,
      [
        [-0.321, 6.634, 0.626],
        [0, 6.065, 0.387],
        [0.321, 6.634, 0.626],
      ],
      'stone:#cbba98'
    )
    for (const s of [-1, 1])
      sheet(
        k,
        [
          [s * 0.32, 6.634, 0.626],
          [s * 0.32, 6.634, 0.332],
          [0, 6.065, 0.387],
        ],
        'stone:#ab9b79'
      )
  })
  sash(k, 1.329, 3.178, 1.147, 1.958)
  k.box(1.329, 5.294, 0.044, 1.393, 0.225, 0.101, stock)
  for (const y of [2.864, 5.504]) k.box(1.028, y, 0.047, 2.079, 0.107, 0.11, buff)
  k.box(5.521, 2.864, 0.047, 1.919, 0.107, 0.11, buff)
}

function shutter(k: Kit, x: number, y: number) {
  sash(k, x, y, 1.085, 1.793)
  for (const s of [-1, 1]) {
    const u = x + s * 0.828
    k.box(u, y + 0.897, 0.042, 0.457, 1.868, 0.068, chalk)
    for (let i = 0; i < 14; i++) panel(k, u, y + 0.084 + i * 0.124, 0.083, 0.378, 0.038, '#a7aaa1')
  }
}

function garden(k: Kit) {
  k.box(0, 2.872, 0.04, 15.72, 0.121, 0.118, buff)
  k.box(0, 5.518, 0.055, 15.76, 0.135, 0.136, buff)
  for (let i = 0; i < 69; i++) {
    const x = -7.729 + i * 0.227
    panel(k, x, 5.354, 0.011, 0.13, 0.183, '#8c8069')
    panel(k, x, 5.378, 0.026, 0.119, 0.164, stock)
  }
  for (let i = 0; i < 6; i++) {
    const x = (i - 2.5) * 2.467
    shutter(k, x, 3.197)
    if (i !== 2) sash(k, x, 0.716, 1.126, 1.832)
  }
  const door = -1.233
  k.box(door, 1.119, 0.041, 1.04, 2.268, 0.096, '#414c46')
  k.box(door, 1.586, 0.105, 0.735, 0.891, 0.036, 'glass:#565751')
  k.box(door, 2.422, 0.614, 1.982, 0.117, 1.28, 'slate:#625f56', 0.184)
  for (const s of [-1, 1]) {
    k.box(door + s * 0.857, 1.132, 1.137, 0.092, 2.35, 0.087, chalk)
    for (let i = 0; i < 4; i++)
      for (const sign of [-1, 1])
        k.rod(
          door + s * 0.83,
          0.079 + i * 0.535,
          0.611 - sign * 0.443,
          door + s * 0.83,
          0.61 + i * 0.535,
          0.611 + sign * 0.443,
          0.024,
          chalk,
          5
        )
  }
  for (const x of [-4.19, 1.918]) {
    k.at(x, 0, -1.586, 0, () => {
      k.box(0, 7.069, 0, 1.682, 1.562, 1.871, 'paintedStock:#c7bdab')
      k.at(0, 0, 0.94, 0, () => sash(k, 0, 6.523, 1.24, 1.225))
      k.at(0, 0, 0.112, Math.PI / 2, () =>
        pitched(k, {
          w: 1.011,
          d: 0.846,
          eaves: 7.803,
          ridge: 8.567,
          finish: tile,
          wall: buff,
          over: 0.084,
          verge: 0.077,
          trim: chalk,
        })
      )
    })
  }
}

export default {
  id: 'w1418683482',
  name: 'Papermills',
  view: [2490.2, -1040.98, 2505.3, -1057.9, 4.3],
  wall: buff,
  roof: tile,
  eaves: 5.7,
  roofRise: 3.31,
  mass(k, site) {
    onPlot(k, site, [2502.7, -1058.6], [2509, -1057.1], ({ foot }) => {
      const base = Math.min(foot([0, 0], [0, 15.72]), foot([6.478, 0], [6.478, 15.72]))
      k.box(3.232, (base + 5.704) / 2, -7.863, 6.464, 5.704 - base, 15.726, buff)
      k.at(3.232, 0, -7.864, Math.PI / 2, () =>
        pitched(k, {
          w: 7.864,
          d: 3.232,
          eaves: 5.7,
          ridge: 9.01,
          wall: buff,
          finish: tile,
          trim: stock,
          over: 0.114,
          verge: 0.079,
        })
      )
      southGable(k, base)
      k.at(0, 0, -7.86, -Math.PI / 2, () => garden(k))
      stack(k, 3.04, -13.531, 7.838, 10.251, stock, 3)
      // The north mill is taller than the house in the 1 m EA survey.
      // The white boards and windows return behind the boundary and trees.
      const back = foot([-12.55, 15.72], [-12.55, 22.08])
      k.box(-3.051, (back + 7.734) / 2, -18.913, 18.989, 7.734 - back, 6.39, stock)
      k.box(-3.051, 5.655, -18.913, 19.063, 4.162, 6.455, '#e2dfd3')
      k.at(-3.051, 0, -18.913, 0, () =>
        pitched(k, {
          w: 9.519,
          d: 3.224,
          eaves: 7.73,
          ridge: 10.826,
          wall: '#deddd1',
          finish: 'slate:#595750',
          over: 0.19,
          trim: gutter,
        })
      )
      k.at(-6.14, 0, -15.677, 0, () => {
        for (let i = 0; i < 24; i++) panel(k, -0.108, 3.7 + i * 0.169, 0.003, 12.52, 0.022, '#b6b5a9')
        for (const x of [-4.96, -2.411, 0.64, 3.477, 5.064]) {
          for (const y of [1.83, 4.634]) sash(k, x, y, 0.951, 1.328, chalk, 2)
        }
        for (const x of [-5.73, -0.855, 5.764]) k.box(x, 3.87, 0.11, 0.086, 7.734, 0.092, gutter)
      })
      k.at(-3.014, 0, -22.144, Math.PI, () => {
        for (let i = -3; i <= 3; i++)
          for (const y of [2.493, 5.51]) plainSash(k, i * 2.63, y, 0.018, 1.07, 1.38)
      })
    })
    return true
  },
} satisfies BuildingDetail
