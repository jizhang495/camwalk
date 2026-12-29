import type { Kit } from '../kit'
import { panel } from '../wallPanel'
import { both, brass, iron } from './peasHillFronts'

const ivory = '#eee3ce'
const oak = '#a57448'
const hide = '#8a4127'
const walnut = '#532d20'
const chalk = '#ecdcbc'

function pendant(k: Kit, x: number, z: number, y: number) {
  k.rod(x, y, z, x, 2.92, z, 0.009, iron, 5)
  k.cyl(x, y, z, 0.034, 0.071, 0.117, iron, 8)
  k.cyl(x, y - 0.094, z, 0.068, 0.181, 0.085, iron, 12)
  k.cyl(x, y - 0.139, z, 0.17, 0.17, 0.012, '!#ffdfae', 12)
}

// An upholstered settle against the steel screen or the wall, with a row
// of pale-topped tables, turned stools and bentwood chairs facing it.
function seating(k: Kit, count: number) {
  const length = count * 1.35
  k.box(0, 0.214, 0.289, length, 0.426, 0.53, walnut)
  for (let i = 0; i < count; i++) {
    const x = (i - (count - 1) / 2) * 1.35
    k.box(x, 0.468, 0.308, 1.339, 0.103, 0.581, hide)
    k.box(x, 0.751, 0.107, 1.334, 0.498, 0.149, '#494449', -0.11)
    k.box(x, 0.739, 0.893, 1.104, 0.046, 0.685, oak)
    k.box(x, 0.764, 0.893, 1.013, 0.009, 0.593, '#d3baa1')
    for (const s of both)
      for (const t of both)
        k.box(x + s * 0.448, 0.362, 0.89 + t * 0.267, 0.047, 0.734, 0.047, oak, t * -0.092, 0, s * 0.115)
    k.box(x + 0.215, 0.772, 0.985, 0.192, 0.006, 0.289, ivory, 0, -0.19)
    k.cyl(x - 0.116, 0.773, 0.727, 0.055, 0.055, 0.008, '#b55331', 8)
    const u = x - 0.284
    k.cyl(u, 0.457, 1.456, 0.219, 0.211, 0.053, iron, 10)
    k.cyl(x + 0.314, 0.435, 1.443, 0.188, 0.184, 0.086, hide, 10)
    for (const s of both) {
      for (const t of both) {
        k.box(u + s * 0.144, 0.217, 1.456 + t * 0.128, 0.029, 0.44, 0.029, iron, -t * 0.051)
        k.box(
          x + 0.314 + s * 0.108,
          0.211,
          1.443 + t * 0.109,
          0.031,
          0.419,
          0.031,
          oak,
          -t * 0.181,
          0,
          s * 0.177
        )
      }
      k.rod(u + s * 0.153, 0.439, 1.576, u + s * 0.185, 0.774, 1.673, 0.016, iron, 6)
      k.rod(u + s * 0.185, 0.774, 1.673, u + s * 0.116, 0.843, 1.686, 0.016, iron, 6)
    }
    k.rod(u - 0.12, 0.843, 1.686, u + 0.12, 0.843, 1.686, 0.017, iron, 6)
    pendant(k, x, 0.91, 1.996)
  }
}

function counter(k: Kit, width: number, taps: number) {
  k.box(0, 0.516, 0, width, 1.032, 0.626, walnut)
  k.box(0, 1.049, 0, width + 0.069, 0.081, 0.711, '#d9c2a2')
  k.box(0, 0.128, 0.319, width, 0.128, 0.026, '#351e19')
  k.rod(-width / 2, 0.189, 0.436, width / 2, 0.189, 0.436, 0.026, brass)
  for (let i = 0; i < taps; i++) {
    const x = width * ((i + 0.5) / taps - 0.5)
    k.box(x, 0.592, 0.32, 0.023, 0.839, 0.017, '#6e4332')
    k.cyl(x, 1.121, 0.037, 0.031, 0.055, 0.061, brass, 8)
    k.rod(x, 1.15, 0.037, x, 1.429, 0.037, 0.022, brass)
    k.rod(x, 1.429, 0.037, x, 1.429, -0.058, 0.022, brass)
    k.rod(x, 1.445, -0.058, x, 1.362, -0.058, 0.017, brass)
    if (i % 3 === 0) k.rod(x, 0.189, 0.31, x, 0.189, 0.436, 0.019, brass)
  }
}

function bar(k: Kit, height: number) {
  // Short return at the front of the long left-hand servery.
  k.at(-2.503, 0, -5.189, 0, () => counter(k, 2.676, 9))
  k.at(-1.501, 0, -6.303, Math.PI / 2, () => counter(k, 1.448, 6))
  k.box(-2.672, 2.94, -5.18, 2.397, 0.048, 0.045, iron)
  k.box(-1.49, 2.94, -6.17, 0.045, 0.049, 2.015, iron)
  for (const [x, z] of [
    [-3.73, -5.18],
    [-1.49, -5.18],
    [-1.49, -7.04],
  ])
    k.rod(x, 2.94, z, x, height, z, 0.015, iron)
  for (const x of [-3.337, -2.433, -1.49]) pendant(k, x, -5.18, 2.132)
  for (const z of [-5.987, -6.875]) pendant(k, -1.49, z, 2.132)
  // Painted high lights, glass cupboard, spirit bottles and chalk beer list.
  k.box(-2.313, 2.137, -8.344, 2.922, 1.597, 0.161, 'glass:#84918a')
  for (let i = 0; i <= 6; i++) k.box(-3.762 + i * 0.483, 2.144, -8.241, 0.052, 1.672, 0.071, ivory)
  for (const y of [1.34, 2.329, 2.957]) k.box(-2.313, y, -8.241, 2.98, 0.058, 0.069, ivory)
  k.box(-2.313, 0.584, -8.147, 3.062, 1.168, 0.658, walnut)
  const bottle = ['#523220', '#516149', '#a65d1d', '#738c83', '#2c3539']
  for (const [row, y] of [1.18, 1.649, 2.118].entries()) {
    k.box(-2.313, y, -8.011, 2.833, 0.053, 0.309, walnut)
    for (let i = 0; i < 14; i++) {
      const x = -3.609 + i * 0.197
      const n = (i * 3 + row) % 5
      const h = 0.157 + n * 0.02
      k.cyl(x, y + 0.026 + h / 2, -7.967, 0.048, 0.05, h, bottle[n], 6)
      k.cyl(x, y + 0.069 + h, -7.967, 0.019, 0.021, 0.09, bottle[n], 6)
      k.box(x, y + 0.112, -7.92, 0.076, 0.079, 0.014, n % 2 ? ivory : '#c39345')
    }
  }
  k.box(0.305, 1.883, -8.471, 1.683, 1.913, 0.117, oak)
  panel(k, 0.305, 1.883, -8.405, 1.601, 1.818, '#262927')
  k.sign(0.305, 2.571, -8.39, 1.155, 0.206, 'KEG   •   CASK', 'transparent', chalk, 0, {
    border: false,
    font: 'Georgia',
  })
  for (let i = 0; i < 11; i++) {
    const y = 2.347 - i * 0.119
    const w = 0.461 + ((i * 3) % 7) * 0.066
    panel(k, -0.341 + w / 2, y, -8.396, w, 0.021 + (i % 3) * 0.004, i % 3 ? chalk : '#b89463')
    panel(k, 0.896, y, -8.396, 0.151, 0.023, chalk)
  }
}

export function taproom(k: Kit, floor: number) {
  const height = 3.372 - floor
  k.at(0, floor, 0, 0, () => {
    k.box(0, -0.076, -4.37, 8.04, 0.152, 8.43, 'weatheredOak:#b48a61')
    k.box(0, height + 0.04, -4.37, 8.04, 0.08, 8.43, ivory)
    k.box(0, height / 2, -8.572, 8.04, height, 0.129, ivory)
    for (const s of both) {
      k.box(s * 3.965, height / 2, -4.37, 0.124, height, 8.43, ivory)
      k.box(s * 3.889, 0.731, -4.37, 0.051, 1.462, 8.43, '#d1beaa')
      k.box(s * 3.854, 1.463, -4.37, 0.034, 0.051, 8.43, oak)
      k.box(s * 3.84, height - 0.082, -4.37, 0.179, 0.169, 8.43, ivory)
    }
    for (const x of [-2.932, 0.53]) {
      k.box(x, 2.938, -2.465, 0.041, 0.045, 4.201, iron)
      for (const z of [-0.443, -4.428]) k.rod(x, 2.939, z, x, height, z, 0.015, iron)
    }
    // Small prints among the picture rail hooks above the long settle.
    k.at(-3.898, 0, -2.568, Math.PI / 2, () => {
      for (const [i, tone] of ['#663435', '#445866', '#956334'].entries()) {
        const x = (i - 1) * 1.35
        k.box(x, 1.899, 0.024, 0.562, 0.676, 0.047, iron)
        panel(k, x, 1.899, 0.05, 0.525, 0.639, ivory)
        panel(k, x, 1.899, 0.055, 0.382, 0.471, tone)
        k.cyl(x - 0.057, 1.955, 0.061, 0.095, 0.095, 0.009, '#dda45d', 10, Math.PI / 2)
        k.box(x + 0.041, 1.846, 0.07, 0.248, 0.092, 0.01, '#2d433a', 0, 0, i - 0.5)
      }
    })
    // Entrance passage to the right. Leave a break after the two booths.
    k.box(3.72, 1.063, -3.054, 0.354, 0.066, 4.626, oak)
    k.box(1.509, height / 2, -6.619, 0.161, height, 3.831, ivory)
    k.box(1.509, 0.368, -1.701, 0.092, 0.736, 3.043, iron)
    k.box(1.509, 1.812, -1.701, 0.015, 2.153, 3.043, 'plateGlass:#b1bfbc')
    for (let i = 0; i <= 5; i++) k.box(1.509, 1.808, -0.183 - i * 0.609, 0.067, 2.22, 0.047, iron)
    for (const y of [0.735, 1.31, 1.903, 2.461, 2.893]) k.box(1.509, y, -1.7, 0.071, 0.043, 3.054, iron)
    k.at(-3.846, 0, -2.568, Math.PI / 2, () => seating(k, 3))
    k.at(1.442, 0, -1.695, -Math.PI / 2, () => seating(k, 2))
    bar(k, height)
  })
}
