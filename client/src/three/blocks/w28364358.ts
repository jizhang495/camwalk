import type { Kit } from '../kit'
import type { BuildingDetail } from './types'
import { condenser, iron, lights, panel, pipe } from './pathologyCourt'

const stock = 'stock:#c4c1cb'
const stone = 'portland:#dfc69d'
const jamb = 'portland:#b59b7d'
const ivory = '#eeeae1'
const shade = '#342924'

function light(k: Kit, x: number, up: boolean, w = 1.433, z = 0) {
  const y = up ? 5.184 : 2.145,
    h = up ? 2.127 : 1.673
  lights(k, x, y, z, w, h, w < 1 ? 1 : 2, 1, ivory, up ? 'glass:#556475' : 'glass:#394550')
  panel(k, x, y + 0.175 * h, z + 0.102, w, 0.069, ivory)
  if (!up) {
    panel(k, x, y + 0.405 * h, z + 0.11, w - 0.068, 0.027, ivory)
    k.box(x, y - h / 2 - 0.073, z + 0.044, w + 0.14, 0.114, 0.167, stone)
    k.box(x, y + h / 2 + 0.075, z + 0.039, w + 0.156, 0.078, 0.119, 'stock:#a99f99')
  }
}

function portal(k: Kit, front: boolean) {
  const timber = front ? '#b08154' : '#553f33'
  const m = front ? 1 : 0.872
  const top = front ? 3.974 : 3.291
  const step = front ? 0.264 : 0.039
  k.box(0, top / 2, 0.048, 2.569 * m, top, 0.121, jamb)
  k.box(0, top + 0.012, 0.103, 2.914 * m, 0.143, 0.254, 'stone:#a28f78')
  k.box(0, 1.343 + step, 0.122, 1.652 * m, 2.693, 0.067, shade)
  for (const s of [-1, 1]) {
    const x = s * 0.376 * m
    k.box(s * 0.897 * m, top * 0.42, 0.144, 0.174, top * 0.84, 0.13, stone)
    k.box(s * 0.901 * m, 0.214, 0.144, 0.214, 0.393, 0.158, stone)
    k.box(s * 1.153 * m, top / 2, 0.125, 0.097, top, 0.071, jamb)
    panel(k, x, step + 1.317, 0.17, 0.733 * m, 2.526, timber)
    const fields = front
      ? [
          [0.477, 0.425],
          [1.047, 0.418],
          [1.626, 0.411],
          [2.192, 0.423],
        ]
      : [
          [0.502, 0.513],
          [1.419, 1.084],
          [2.272, 0.313],
        ]
    for (const [y, h] of fields) {
      panel(k, x, step + y, 0.18, 0.528 * m, h, front ? '#754c30' : shade)
      panel(k, x, step + y, 0.19, 0.458 * m, h - 0.076, timber)
    }
    if (front) {
      panel(k, s * 0.246, step + 1.626, 0.211, 0.203, 0.369, 'glass:#29323b')
      panel(k, s * 0.402, step + 1.626, 0.204, 0.056, 0.453, timber)
    } else for (let i = -1; i <= 1; i++) panel(k, x, step + 2.274 + i * 0.078, 0.214, 0.393, 0.043, shade)
  }
  const base = step + 2.65
  k.box(0, base + 0.084, 0.153, 1.976 * m, 0.174, 0.133, stone)
  panel(k, 0, (top + base + 0.125) / 2, 0.148, 1.471 * m, top - base - 0.285, '#826850')
  panel(k, 0, (top + base + 0.115) / 2, 0.162, 1.411 * m, top - base - 0.343, jamb)
  k.box(-1.084 * m, 2.337, 0.184, 0.119, 0.37, 0.062, '#e3e6dd')
  k.box(0.103, step + 1.092, 0.219, 0.183, 0.044, 0.052, 'metal:#ada592')
  if (front) {
    for (let i = 0; i < 3; i++)
      k.box(0, i * 0.09 + 0.05, 0.128 - i * 0.027, 3.2 - i * 0.352, 0.101, 0.291 - i * 0.044, 'stone:#8b8175')
  } else k.box(0, 0.033, 0.091, 2.183, 0.079, 0.275, 'stone:#a49987')
}

function lane(k: Kit, w: number) {
  const door = -0.289
  k.at(door, 0, 0, 0, () => portal(k, true))
  for (let i = -3; i <= 3; i++) {
    const x = door + i * (w / 7)
    light(k, x, true)
    if (i) light(k, x, false)
    if (i === 0 || i === 1)
      k.cyl(x + 0.326, 5.867, 0.108, 0.148, 0.148, 0.066, 'metal:#b7b8b2', 12, Math.PI / 2)
  }
  for (const x of [-w / 2 + 0.419, w / 2 - 0.325]) pipe(k, x, 6.193, 0.143)
  k.box(-4.87, 3.176, 0.097, 0.066, 6.361, 0.077, iron)
  k.box(-4.35, 3.656, 0.11, 1.092, 0.063, 0.068, iron)
}

function back(k: Kit, w: number) {
  // The ramp entrance faces Molteno. The southern half sits slightly
  // forward of the north wall in the view from the service lane.
  k.box(-w / 4 + 0.73, 5.815, 0.029, w / 2 + 1.46, 3.769, 0.092, stock)
  for (let i = -3; i <= 3; i++) light(k, i * 2.922, true, 1.382, i <= 0 ? 0.078 : 0)
  k.at(-0.305, 0, 0, 0, () => portal(k, false))
  for (const x of [-8.721, -5.829, 8.747]) light(k, x, false)
  for (const x of [-3.64, -2.679, 2.585, 3.508, 5.875]) light(k, x, false, 0.679)
  for (const x of [1.715, 4.502, 7.408]) {
    condenser(k, x, 0.455)
    k.box(x, 0.935, 0.065, 0.042, 1.47, 0.041, iron)
  }
  for (const x of [-w / 2 + 0.283, w / 2 - 0.287]) pipe(k, x, 6.355, 0.141)
  k.box(7.22, 3.412, 0.065, 0.087, 5.835, 0.114, 'metal:#858888')
}

export default {
  id: 'w28364358',
  name: 'Microbiology west frontage',
  view: [321.6, 304.8, 333.26, 308.45, 3.8],
  wall: stock,
  roof: 'metal:#87898a',
  roofRise: 0,
  eaves: 7.71,
  facade(k, { x, z, w, h }) {
    for (const y of [0.923, 4.004, 6.43, h]) k.box(0, y, 0.054, w + 0.059, 0.177, 0.171, stone)
    k.box(0, 6.281, 0.044, w + 0.021, 0.076, 0.11, jamb)
    k.box(0, 6.529, 0.056, w + 0.044, 0.051, 0.183, 'stone:#a18e72')
    if (w < 12) {
      for (const p of [-3.137, 0, 3.137]) {
        light(k, p, true)
        if (z < 300 || p !== 0) light(k, p, false)
      }
    } else if (x < 338) lane(k, w)
    else back(k, w)
    return true
  },
} satisfies BuildingDetail
