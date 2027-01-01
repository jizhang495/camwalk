import type { Vec2 } from '../../../geo'
import { rigid, type Kit } from '../../kit'
import type { Place } from '../placePainters'
import { boardFence, gravelUV, hedge, pave, shrub } from '../placeParts'
import { stukeleyHouse } from '../stukeleyCornerParts'
import plan, { at, chair, seat, seatEnd, shade, store, table, yaw } from './plans/stukeleyCorner'

// The plan and photos are oriented differently. Tie the lawn to the
// east porch and the gravel to both driveways and the open cart lodge.
// https://www.rightmove.co.uk/properties/93934206
function grounds(k: Kit) {
  const gravel = (points: Vec2[]) =>
    pave(
      k,
      points.map(([u, d]) => at(u, d)),
      -0.021,
      'looseGravel:#b7a990',
      gravelUV
    )
  const flags = (points: Vec2[]) =>
    pave(
      k,
      points.map(([u, d]) => at(u, d)),
      -0.012,
      'flags:#b9ae99'
    )
  // Stukeley Close. Keep the gate on the mapped alignment up to the
  // pavement, where the standard kerb and footway continue uninterrupted.
  gravel([
    [17.026, -7.586],
    [14.37, -7.563],
    [14.35, -13.418],
    [-3.93, -13.277],
    [-3.936, -11.005],
    [9.919, -10.458],
    [9.899, -0.636],
    [7.74, -0.575],
    [7.783, 2.955],
    [13.319, 2.965],
    [14.279, -4.173],
    [17.147, -3.986],
  ])
  // Gough Way. The shared service strip south of the house keeps the
  // width of the adjacent private lane and meets it at the existing turn.
  gravel([
    [-34.044, -15.791],
    [-30.444, -15.786],
    [-30.617, -12.802],
    [-12.427, -12.047],
    [-8.439, -11.459],
    [-4.316, -11.245],
    [0.057, -11.048],
    [0.057, -6.254],
    [-10.273, -6.206],
    [-13.539, -8.489],
    [-34.332, -9.354],
  ])
  flags([
    [0.114, -10.939],
    [1.577, -10.855],
    [1.675, -2.051],
    [7.783, -1.963],
    [7.783, 0],
    [0.145, 0],
  ])
  // Keep the sweep of the lawn edge around the chair and parasol.
  flags([
    [-4.828, 10.376],
    [7.891, 10.377],
    [7.828, 17.138],
    [2.384, 17.243],
    [1.93, 15.665],
    [0.648, 14.027],
    [-0.462, 13.533],
    [-1.676, 13.165],
    [-4.788, 13.077],
  ])
}

function fixture(k: Kit, [x, z]: Vec2, turn: number, draw: () => void) {
  rigid(k, k.ground(x, z), () => k.at(x, 0, z, yaw + turn, draw))
}
function shed(k: Kit) {
  const boards = '#dfded8'
  k.box(0, 1.045, 0, 2.239, 2.31, 1.689, boards)
  k.box(0, 2.244, 0, 2.431, 0.105, 1.857, '#696966')
  for (let i = 1; i < 14; i++) k.box(0, 0.16 * i, 0.852, 2.238, 0.018, 0.018, '#9b9989')
  for (const x of [-0.348, 0.661]) k.box(x, 1.044, 0.877, 0.055, 2.145, 0.042, '#8e8e84')
  k.box(0.147, 1.044, 0.889, 0.957, 2.093, 0.064, '#edeae2')
  k.box(0.532, 0.964, 0.937, 0.134, 0.055, 0.042, '#4b4a48')
}

// The garden furniture is visible on page 6 of the brochure.
// Its position and fabric have been estimated from that one view.
function patio(k: Kit) {
  for (const [i, p] of [seat, seatEnd].entries()) {
    const span = i ? 1.638 : 2.971
    fixture(k, p, (-i * Math.PI) / 2, () => {
      k.box(0, 0.167, 0, span, 0.352, 0.828, '#81796c')
      k.box(0, 0.406, 0.052, span - 0.04, 0.139, 0.666, '#c6bcb0')
      for (const x of [-0.25, 0.25]) k.box(x * span, 0.636, -0.291, span / 2 - 0.043, 0.502, 0.211, '#d8d2c5')
    })
  }
  fixture(k, table, 0, () => {
    k.box(0, 0.147, 0, 1.394, 0.343, 0.768, '#8d8272')
    k.box(0, 0.371, 0, 1.441, 0.061, 0.812, '#b4aba0')
  })
  fixture(k, shade, 0, () => {
    const iron = 'metal:#767878'
    k.box(0, 0.057, 0, 0.633, 0.147, 0.611, 'stone:#8f8878')
    k.cyl(0, 1.341, 0, 0.038, 0.041, 2.563, iron, 8)
    k.cyl(0, 2.365, 0, 0.119, 1.518, 0.511, '#e5dbc2', 8)
    for (let i = 0; i < 8; i++)
      k.rod(
        0,
        2.618,
        0,
        1.5 * Math.cos((i * Math.PI) / 4),
        2.097,
        1.5 * Math.sin((i * Math.PI) / 4),
        0.014,
        iron,
        5
      )
  })
  fixture(k, chair, -2.687, () => {
    const iron = 'metal:#393938',
      cane = '#c1b087'
    k.cyl(0, 0.051, 0, 0.623, 0.632, 0.086, iron, 14)
    k.rod(0, 0.052, -0.565, 0, 1.856, -0.489, 0.042, iron, 8)
    k.rod(0, 1.856, -0.489, 0, 2.105, -0.014, 0.041, iron, 8)
    k.rod(0, 2.105, -0.014, 0, 1.856, -0.014, 0.015, iron, 6)
    for (let i = 0; i <= 10; i++) {
      const t = (i * Math.PI) / 10,
        x = 0.609 * Math.cos(t),
        z = -0.568 * Math.sin(t)
      k.rod(0, 1.857, 0, x, 1.177, z, 0.028, cane, 5)
      k.rod(x, 1.177, z, x * 0.907, 0.525, z * 0.877, 0.029, cane, 5)
    }
    k.ball(0, 0.516, 0, 0.565, 0.155, 0.544, '#dfd3b8')
    k.ball(0, 0.811, -0.224, 0.49, 0.361, 0.187, '#c8bda4')
  })
}

export default {
  homes: { w176178449: stukeleyHouse },
  *paint(k) {
    grounds(k)
    yield
    for (const [name, line, depth, height] of plan.walls) {
      if (name === 'gate') boardFence(k, line, height, '#786047')
      else hedge(k, line, height, depth, name === 'close' ? '#56703f' : '#466133')
      yield
    }
    fixture(k, store, 0, () => shed(k))
    patio(k)
    yield
    for (const [u, d, h] of [
      [2.862, -1.018, 0.726],
      [3.651, -0.786, 0.721],
      [6.819, -0.823, 1.136],
      [7.691, -0.911, 0.996],
      [-4.798, 13.428, 1.539],
      [-5.145, 15.247, 1.837],
      [6.729, 17.816, 2.174],
      [8.156, 16.633, 1.683],
    ]) {
      shrub(k, ...at(u, d), h, h > 1.4 ? '#4f6a3c' : '#7d8741')
    }
    yield
  },
} satisfies Place
