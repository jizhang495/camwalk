import type { Vec2 } from '../../../geo'
import { rigid, type Kit } from '../../kit'
import { foliage, leafyShrub } from '../../plants'
import { homePlans, toWorld, type Frame, type HomePlan } from '../homePlan'
import { five } from '../pearceCloseParts'
import type { Place } from '../placePainters'
import { pave, shrub } from '../placeParts'
import { sapling } from './plans/pearceClose'

// A strip against the house. U runs along the front and D into the plot.
function bed(k: Kit, frame: Frame, u: number, U: number, d: number, D: number, surface: string) {
  const corners: Vec2[] = [
    [u, d],
    [U, d],
    [U, D],
    [u, D],
  ]
  pave(
    k,
    corners.map((p) => toWorld(frame, p)),
    -0.014,
    surface
  )
}
function trim(k: Kit, { frame: { x, z, dx, dz }, datum }: HomePlan, paint: () => void) {
  rigid(k, datum, () => k.at(x, 0, z, Math.atan2(-dz, dx), paint))
}

// 1983 pair. A narrow walk through the planting to the blue door.
// https://www.onthemarket.com/details/15174924/
function one(k: Kit) {
  const [house] = homePlans.get('w192968146')!
  const { frame } = house
  bed(k, frame, -2.661, 0.023, -4.723, 0.68, 'flags:#bcb8ae')
  bed(k, frame, 0.023, 1.489, -4.723, -0.947, 'flags:#bcb8ae')
  bed(k, frame, 0.031, 1.472, -0.943, -0.065, 'soil:#725e4a')
  bed(k, frame, 2.515, 8.318, -1.143, -0.069, 'soil:#705f4c')
  for (const [u, d, width] of [
    [0.51, -0.646, 0.766],
    [1.019, -0.576, 0.541],
    [2.992, -0.466, 1.126],
    [3.534, -0.912, 1.203],
    [4.19, -0.734, 1.451],
    [4.927, -0.755, 1.277],
    [5.56, -0.677, 0.943],
    [6.444, -0.928, 1.173],
    [7.22, -0.624, 0.751],
    [7.915, -0.689, 1.182],
  ]) {
    const [x, z] = toWorld(frame, [u, d])
    shrub(k, x, z, width, u < 1 ? '#7a8857' : u % 1 > 0.5 ? '#4a713d' : '#5e7f3b')
  }
  for (const u of [0.546, 0.819, 3.386, 4.293]) {
    const [x, z] = toWorld(frame, [u, -0.886])
    rigid(k, k.ground(x, z), () => {
      for (let i = 0; i < 8; i++) {
        const a = i * 2.281 + u
        const p = x + Math.sin(a) * 0.133,
          q = z + Math.cos(a) * 0.137
        const y = 0.446 + 0.098 * Math.sin(2.573 * a)
        k.rod(x, 0.185, z, p, y, q, 0.007, '#536440', 4)
        k.cyl(p, y, q, 0.016, 0.025, 0.117, '#96759b', 5)
      }
    })
  }
  trim(k, house, () => {
    // Upright boards only on the gate leaf. Weatherboarding returns
    // around the blank gable and the two flanks of the gate.
    for (let j = 0; j < 9; j++)
      k.box(-1.513 + j * 0.093, 0.861, -0.662, 0.086, 1.962, 0.058, j % 3 ? '#3d3d3b' : '#363734')
    for (const x of [-1.585, -0.701]) k.box(x, 1.011, -0.654, 0.071, 2.268, 0.078, '#30312e')
    for (let i = 0; i < 14; i++)
      for (const [x, w] of [
        [-2.152, 1.064],
        [-0.342, 0.596],
      ])
        k.box(x, 0.071 + i * 0.146, -0.667, w, 0.14, 0.059, i % 3 ? '#444547' : '#414243')
    k.box(-1.144, 1.955, -0.665, 0.818, 0.201, 0.052, '#222324')
    k.cyl(-0.861, 1.044, -0.584, 0.029, 0.036, 0.069, 'metal:#c7a75a', 6)
    k.box(0.194, 2.459, 0.065, 0.068, 5.07, 0.093, 'metal:#302f30')
    k.box(1.007, 1.717, 0.069, 0.104, 0.216, 0.131, '#23252b')
    k.box(1.007, 1.717, 0.138, 0.073, 0.154, 0.025, '#beb693')
    // The side wall tapers above the eaves. Do not run joints across
    // window reveals on the street face.
    for (let i = 0; i < 36; i++) {
      const y = 2.261 + i * 0.136,
        span = 7.29 - Math.max(0, y - 4.963) * 3.319
      if (span > 0.139) k.box(-0.021, y, -3.651, 0.018, 0.012, span, '#262728')
      if (y > 4.921) continue
      const strips =
        y < 3.389 || y > 4.737
          ? [[0.027, 9.45]]
          : [
              [0.029, 1.252],
              [2.616, 5.01],
              [5.643, 7.34],
              [8.652, 9.461],
            ]
      for (const [u, U] of strips) k.box((u + U) / 2, y, 0.009, U - u, 0.012, 0.019, '#252628')
    }
    k.box(1.179, 1.539, 0.057, 0.159, 0.177, 0.059, '#34332c')
    k.sign(1.179, 1.54, 0.089, 0.14, 0.159, '1', '#34332c', '#efeee1', 0, { font: 'Arial', height: 0.79 })
  })
}

// The porch of No. 3 faces sideways. Keep the approach to both
// entrances clear of the border and retained garage.
function three(k: Kit) {
  const [next] = homePlans.get('w176178453')!
  trim(k, next, () =>
    k.at(0.021, 0, -2.536, -Math.PI / 2, () => {
      // The party wall is continuous beside No. 1. Only this short
      // projection carries the white door, gridded glass and sidelight.
      const white = '#eeeae0'
      k.box(0.146, 1.101, 0.056, 1.353, 2.141, 0.093, white)
      k.box(-0.036, 1.073, 0.11, 0.912, 2.014, 0.032, '#d4d3c8')
      k.box(-0.036, 1.523, 0.132, 0.71, 0.837, 0.018, 'glass:#495654')
      for (const x of [-0.163, 0.091]) k.box(x, 1.523, 0.146, 0.021, 0.849, 0.019, white)
      for (const h of [1.39, 1.671]) k.box(-0.036, h, 0.146, 0.721, 0.022, 0.019, white)
      k.box(0.61, 1.101, 0.116, 0.289, 1.978, 0.028, 'glass:#788184')
      k.box(-0.049, 0.982, 0.143, 0.296, 0.062, 0.028, 'metal:#966f3f')
      for (const x of [-0.23, 0.167]) k.box(x, 0.529, 0.131, 0.324, 0.619, 0.034, white)
      k.box(1.429, 1.684, 0.042, 0.693, 0.853, 0.117, white)
      k.box(1.429, 1.684, 0.115, 0.578, 0.731, 0.035, 'glass:#67716e')
      k.box(1.429, 1.244, 0.111, 0.774, 0.073, 0.139, 'stone:#c1b7a1')
      k.box(0.723, 4.069, 0.064, 1.171, 1.241, 0.105, white)
      for (const x of [0.445, 1.001]) k.box(x, 4.069, 0.114, 0.499, 1.114, 0.037, 'glass:#56646c')
      k.box(0.148, 2.436, 0.351, 1.757, 0.101, 0.925, 'pantile:#925839', 0.491)
      k.box(0.148, 2.205, 0.753, 1.798, 0.133, 0.087, '#32312c')
      for (const x of [-0.592, 0.896]) {
        k.box(x, 2.186, 0.359, 0.086, 0.092, 0.739, '#292727')
        k.rod(x, 1.741, 0.055, x, 2.182, 0.651, 0.052, '#2c2929', 4)
      }
      k.sign(1.019, 1.291, 0.064, 0.221, 0.129, '3', '#333630', '#ece4d7', 0, { font: 'Arial', height: 0.789 })
    })
  )
}

function court(k: Kit) {
  const [house] = homePlans.get('w1343551593')!
  const { frame } = house
  bed(k, frame, 0.206, 3.287, -1.183, 6.421, 'herringbone:#c1b6a3')
  bed(k, frame, 11.857, 16.119, -0.031, 0.751, 'flags:#cbbda9')
  bed(k, frame, 11.873, 13.896, 1.034, 8.483, 'flags:#d8d4ca')
  bed(k, frame, 13.904, 14.941, 1.035, 2.243, 'flags:#d8d4ca')
  for (const x of [3.672, 4.449, 6.641, 8.184, 10.597, 11.693]) {
    const [p, q] = toWorld(frame, [x, -0.421])
    shrub(k, p, q, 0.347, x < 5 ? '#718853' : '#688143')
  }
  // A dark gate in the south wall. Keep the single fence guard from w3997778.
  trim(k, house, () => {
    for (let i = 0; i < 12; i++)
      k.box(13.914 + i * 0.094, 0.91, -0.855, 0.088, 1.986, 0.045, i % 2 ? '#262626' : '#222424')
    k.box(14.806, 1.044, -0.802, 0.161, 0.043, 0.067, 'metal:#79776e')
  })
  const [x, z] = sapling
  rigid(k, k.ground(x, z), () => {
    k.cyl(x, 0.637, z, 0.026, 0.041, 1.449, '#67533d', 6)
    leafyShrub(k, [x, 1.131, z], 0.816, 1.019, foliage('#547138'), { cards: 44, size: 0.248 })
  })
}

export default {
  homes: { w1343551593: five },
  *paint(k) {
    one(k)
    yield
    three(k)
    yield
    court(k)
    yield
    const [next] = homePlans.get('w176178445')!
    // The low brick wing shows two light courses on the north gable.
    trim(k, next, () => {
      for (const y of [2.438, 2.543])
        k.box(-3.069, y, -4.845, 0.029, 0.088, 6.907 - (y - 2.406) * 4.169, '#c6b798')
      for (const y of [2.357, 2.46, 3.264]) k.box(-0.009, y, -3.301, 0.029, 0.074, 6.532, '#beac91')
      for (const d of [0.378, 0.987]) {
        k.box(-0.082, 0.991, -d, 0.166, 0.449, 0.463, '#cac5bd')
        k.box(-0.042, 0.358, -d, 0.034, 0.83, 0.034, '#716556')
      }
    })
  },
} satisfies Place
