import type { Kit } from '../kit'
import { panel } from '../wallPanel'
import { opening } from './botolphMasonry'
import { gelatoCase } from './benetCounters'
import { counter, lining, shelves } from './displayJoinery'
import { both, brass, iron, ivory, step } from './peasHillFronts'
import { hostel, shopBay, shopLight } from './spaldingShops'
import type { BuildingDetail } from './types'

const id = 'w164853890'
const navy = '#22374d'
const yellow = '#ecb842'
const ash = '#444549'

// Ark, 1–2 Peas Hill. Handled bags, stationery and hanging scarves in
// the narrow street windows, with walls of boxed gifts beyond the till.
function ark(k: Kit, height: number) {
  const colours = ['#b47079', '#cb944a', '#477776', '#657d92', '#b48f78', '#d1c591']
  lining(k, 5.85, height, 4.68, '#dfd3c4', 'weatheredOak:#a58058')
  k.at(-0.541, 0, -2.938, 0, () => counter(k, 2.7, '#6c6462', '#dcc6a3'))
  k.at(0, 0, -4.396, 0, () => shelves(k, 5.268, '#a9866e', colours, 5))
  for (const s of both) {
    const x = s < 0 ? -1.079 : 2.058
    k.box(x, 0.309, -0.42, s < 0 ? 3.292 : 1.366, 0.618, 0.66, '#d4b089')
    const n = s < 0 ? 5 : 2
    for (let i = 0; i < n; i++) {
      const u = x + (i + 0.5 - n / 2) * 0.603
      const y = 0.618 + (i % 3) * 0.094
      if (i % 3) k.box(u, (y + 0.618) / 2, -0.436, 0.533, y - 0.618, 0.49, ivory)
      k.box(u, y + 0.199, -0.439, 0.409, 0.398, 0.172, colours[i + 1 + s], 0, 0.167 * s)
      k.at(u, y, -0.439, 0.167 * s, () => {
        if (i % 2) k.cyl(0, 0.186, 0.09, 0.082, 0.082, 0.017, ivory, 8, Math.PI / 2)
        else {
          k.box(0, 0.198, 0.09, 0.049, 0.397, 0.011, ivory)
          k.box(0, 0.185, 0.097, 0.411, 0.042, 0.014, ivory)
        }
      })
      for (const t of both)
        k.box(u + t * 0.083, y + 0.468, -0.443, 0.026, 0.156, 0.031, '#78553f', 0, 0, t * 0.267)
      k.box(u, y + 0.538, -0.443, 0.155, 0.024, 0.03, '#78553f')
    }
    const u = s * 2.379
    k.cyl(u, 2.213, -0.619, 0.022, 0.022, 0.741, brass, 6, 0, 0, Math.PI / 2)
    k.box(u, 2.213 + (height - 2.213) / 2, -0.619, 0.023, height - 2.213, 0.023, iron)
    for (let i = -1; i <= 1; i++) {
      const length = 0.842 + i * 0.117
      k.box(u + i * 0.194, 2.21 - length / 2, -0.617, 0.173, length, 0.088, colours[i + 2 + s])
      k.box(u + i * 0.194, 2.291 - length, -0.617, 0.173, 0.061, 0.102, ivory)
    }
  }
}

function peasGelateria(k: Kit, height: number) {
  lining(k, 6.432, height, 4.91, '#e5d5bc', '#9d9384')
  k.at(-3.018, 0, -2.455, Math.PI / 2, () => {
    k.box(0, height / 2, 0, 4.756, height, 0.115, navy)
    for (const y of [1.594, 2.039]) {
      k.box(0.152, y, 0.149, 3.833, 0.037, 0.223, ivory)
      for (let i = -4; i <= 4; i++) {
        const x = 0.152 + i * 0.406
        k.cyl(x, y + 0.165, 0.149, 0.106, 0.081, 0.292, i % 2 ? yellow : ivory, 7)
        for (const dy of [0.246, 0.286, 0.326])
          k.cyl(x, y + dy, 0.149, 0.108, 0.106, 0.015, i % 2 ? ivory : yellow, 7)
      }
    }
  })
  k.at(-1.427, 0, -1.212, 0, () => gelatoCase(k, 2.985, navy))
  k.at(2.424, 0, -2.321, -Math.PI / 2, () => counter(k, 2.46, navy, ivory))
  k.box(0, 0.493, -4.392, 5.676, 0.986, 0.805, '#b89a76')
  k.box(0, 1.014, -4.392, 5.76, 0.061, 0.839, ivory)
  for (let i = -2; i <= 2; i++) {
    const x = i * 1.052
    k.box(x, 1.886, -4.795, 0.895, 1.243, 0.08, navy)
    for (let j = 0; j < 6; j++) panel(k, x, 2.123 - j * 0.133, -4.743, j % 3 ? 0.47 : 0.67, 0.031, ivory)
    panel(k, x, 2.301, -4.743, 0.56, 0.076, yellow)
    k.cyl(x, height - 0.388, -1.733, 0.009, 0.009, 0.775, brass, 5)
    k.ball(x, height - 0.898, -1.733, 0.142, 0.145, 0.142, '!#ffe5b4')
  }
  // Macarons on staggered trays in the small northern window.
  k.box(2.113, 0.419, -0.498, 1.396, 0.838, 0.733, navy)
  for (let j = 0; j < 3; j++) {
    const y = 0.861 + j * 0.125,
      z = -0.248 - j * 0.192
    k.box(2.113, y, z, 1.434, 0.052, 0.204, ivory)
    if (j) k.box(2.113, (y + 0.812) / 2, z, 1.384, y - 0.864, 0.144, navy)
    for (let i = 0; i < 10; i++) {
      const tint = ['#cea66c', '#edb4aa', '#a3b566', '#603f2f'][(i + j) % 4]
      k.cyl(1.519 + 0.132 * i, y + 0.087, z, 0.057, 0.057, 0.101, tint, 8, 0, 0, Math.PI / 2)
      k.box(1.519 + 0.132 * i, y + 0.089, z + 0.046, 0.018, 0.067, 0.022, ivory)
    }
  }
}

export default {
  id,
  name: 'Spalding Hostel, Peas Hill shops',
  view: [94.36, -55.38, 87.905, -54.185, 2.17],
  shopOpenings: [{ from: [89.39, -48.01], to: [86.42, -60.36], span: [0.017, 0.983], head: 2.56 }],
  facade(k, face) {
    if (face.a[0] !== 89.39 || face.b[0] !== 86.42) return false
    const w = face.w
    k.at(-w / 2, 0, 0, 0, () => {
      hostel(k, w, face.h, 4, 3)
      const south = 3.94,
        north = 10.664
      const y = step(k, id, face, south - w / 2, 1.231)
      const base = step(k, id, face, north - w / 2, 1.213)
      shopBay(
        k,
        0,
        6.64,
        navy,
        [shopLight(0.297, 3.233), shopLight(4.64, 6.367)],
        opening(south, 1.163, y, 2.544, 0.066)
      )
      shopBay(
        k,
        6.64,
        w,
        ash,
        [shopLight(6.913, 9.978), shopLight(11.319, w - 0.274)],
        opening(north, 1.147, base, 2.544, 0.066)
      )
      k.sign(9.667, 2.834, 0.252, 1.489, 0.414, 'ark', 'transparent', '#ef9eb1', 0, {
        font: 'Georgia',
        border: false,
        raised: true,
      })
      k.sign(3.337, 2.834, 0.252, 1.874, 0.401, 'Aromi', 'transparent', ivory, 0, {
        font: 'Georgia',
        border: false,
        raised: true,
      })
      for (const [x, width] of [
        [1.786, 3.133],
        [5.501, 1.887],
      ]) {
        k.box(x, 2.46, 0.577, width, 0.067, 0.808, yellow, 0.263)
        k.box(x, 2.292, 0.952, width, 0.139, 0.047, yellow)
        for (const s of both)
          k.rod(
            x + s * (width / 2 - 0.071),
            2.041,
            0.211,
            x + s * (width / 2 - 0.071),
            2.361,
            0.94,
            0.014,
            iron,
            6
          )
      }
      k.at(3.343, y, 0.03, 0, () => peasGelateria(k, 2.885 - y))
      k.at(9.665, base, 0.03, 0, () => ark(k, 2.872 - base))
    })
    return true
  },
} satisfies BuildingDetail
