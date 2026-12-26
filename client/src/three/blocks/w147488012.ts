import type { Kit } from '../kit'
import { panel } from '../wallPanel'
import {
  climber,
  cream,
  dormer,
  freestone,
  iron,
  lead,
  pitched,
  shadow,
  sides,
  stack,
  white,
  worn,
} from './christsCourts'
import type { BuildingDetail } from './types'

// Garden return of the Lodge. The 2025 site drawings distinguish the
// L-shaped 1936 addition from the short older link beside the chapel.
const brick = 'stock:#ceaf8a'
const roof = 'slate:#967663'
const pale = 'portland:#dec7a4'

type Point = [number, number, number]

function pitch(k: Kit, a: Point, b: Point, c: Point, d?: Point) {
  const dx = b[0] - a[0],
    dz = b[2] - a[2]
  const length = Math.hypot(dx, dz)
  const uv = ([x, y, z]: Point): [number, number] => [
    ((x - a[0]) * dx + (z - a[2]) * dz) / length,
    Math.hypot(((z - a[2]) * dx - (x - a[0]) * dz) / length, y - a[1]),
  ]
  k.tri(a, b, c, roof, [uv(a), uv(b), uv(c)])
  if (d) k.tri(a, c, d, roof, [uv(a), uv(c), uv(d)])
}

// The height grid puts the long ridge well towards the western wall.
// The shorter cross ridge runs out towards the Master's Garden.
function roofs(k: Kit) {
  const a: Point = [-9.931, 5.322, 0.04],
    b: Point = [6.262, 5.322, 0.04]
  const c: Point = [6.262, 5.322, -7.694],
    d: Point = [-9.931, 5.322, -7.694]
  const u: Point = [-9.931, 7.662, -3.35],
    v: Point = [3.366, 7.662, -2.155]
  pitch(k, a, b, v, u)
  pitch(k, b, c, v)
  pitch(k, c, d, u, v)
  // The gabled garden end and the smaller gable above the double
  // doors are visible in the 2008 college magazine, printed page 65.
  k.tri(d, a, u, pale, [
    [0, 0],
    [7.734, 0],
    [4.344, 2.34],
  ])
  k.rod(...u, ...v, 0.082, lead, 6)
  for (const corner of [a, d]) k.rod(...corner, ...u, 0.063, lead, 5)
  const e: Point = [0.042, 5.327, -11.888],
    f: Point = [6.28, 5.327, -11.888]
  const t: Point = [3.245, 7.362, -10.928],
    p: Point = [3.245, 7.362, -2.164]
  pitch(k, [0.042, 5.327, -2.164], e, t, p)
  pitch(k, e, f, t)
  pitch(k, f, [6.28, 5.327, -2.164], p, t)
  k.box(3.245, 7.364, -6.546, 0.157, 0.126, 8.883, lead)
  for (const corner of [e, f]) k.rod(...corner, ...t, 0.063, lead, 5)
  k.at(8.023, 0, 0, 0, () => pitched(k, 3.778, 3.349, 5.278, 1.068, roof, brick))
  stack(k, -7.996, -2.48, 6.384, 2.201, 0.865, brick)
  stack(k, 7.968, -0.742, 5.091, 2.023, 0.854, brick)
}

function lights(k: Kit, x: number, n: number, low: number, h: number) {
  const w = n * 0.62,
    y = low + h / 2
  k.box(x, y, 0.023, w + 0.356, h + 0.305, 0.121, worn)
  panel(k, x, y, 0.098, w + 0.139, h + 0.126, shadow)
  panel(k, x, y, 0.112, w, h, white)
  for (let i = 0; i < n; i++) {
    const u = x + (i - (n - 1) / 2) * 0.62
    panel(k, u, y, 0.126, 0.513, h - 0.142, 'glass:#50616b')
    panel(k, u, y, 0.143, 0.026, h - 0.101, white)
    if (i) k.box(u - 0.31, y, 0.125, 0.083, h + 0.021, 0.094, freestone)
  }
  for (const i of [1, 2, 4]) panel(k, x, low + (h * i) / 5, 0.154, w - 0.089, 0.038, white)
  k.box(x, low + 0.6 * h, 0.181, w + 0.072, 0.115, 0.061, cream)
  k.box(x, low + h + 0.125, 0.057, w + 0.407, 0.189, 0.193, freestone)
  k.box(x, low - 0.132, 0.087, w + 0.482, 0.168, 0.249, cream)
}

function frenchDoors(k: Kit) {
  k.box(0, 1.209, 0.042, 2.219, 2.456, 0.174, pale)
  panel(k, 0, 1.146, 0.146, 1.947, 2.292, shadow)
  panel(k, 0, 1.161, 0.161, 1.866, 2.219, white)
  for (const s of sides) {
    const x = s * 0.448
    panel(k, x, 1.197, 0.173, 0.792, 2.032, 'glass:#435259')
    panel(k, x, 1.197, 0.191, 0.036, 2.056, white)
    k.box(s * 0.109, 1.021, 0.223, 0.043, 0.202, 0.044, iron)
  }
  for (let i = 1; i < 6; i++) panel(k, 0, 0.172 + i * 0.342, 0.184, 1.793, 0.038, white)
  k.box(0, 2.391, 0.103, 2.323, 0.166, 0.211, worn)
  lights(k, 0, 2, 3.167, 1.509)
  k.tri([-1.785, 5.304, 0.082], [1.785, 5.304, 0.082], [0, 6.842, 0.082], brick)
  for (const s of sides) {
    k.box(s * 0.891, 6.101, -1.044, 2.514, 0.116, 2.568, roof, 0, 0, -s * 0.714)
    k.box(s * 0.891, 6.065, 0.148, 2.409, 0.094, 0.145, freestone, 0, 0, -s * 0.714)
  }
}

function west(k: Kit) {
  roofs(k)
  k.at(-5.742, 0, 0, 0, () => frenchDoors(k))
  k.box(7.968, 2.626, 0.043, 1.13, 5.294, 0.262, brick)
  k.box(7.968, 4.069, 0.065, 1.277, 0.154, 0.281, pale)
  k.box(7.968, 0.409, 0.063, 1.312, 0.895, 0.317, worn)
  lights(k, -8.631, 1, 1.105, 1.371)
  for (const x of [-1.125, 3.729]) {
    lights(k, x, 2, 1.046, 1.624)
    dormer(k, x, 5.089, -0.181, 1.311, false, roof)
  }
  for (const x of [-3.433, 1.418, 6.209]) k.box(x, 2.49, 0.137, 0.107, 4.962, 0.159, iron)
  for (const x of [3.489, 3.943]) {
    panel(k, x, 0.348, 0.148, 0.413, 0.213, shadow)
    for (let i = 0; i < 4; i++) panel(k, x, 0.269 + i * 0.052, 0.164, 0.388, 0.024, lead)
  }
}

function link(k: Kit, w: number) {
  k.box(0, 2.579, -0.04, w, 5.246, 0.186, pale)
  for (const x of [-2.409, 1.803]) lights(k, x, 2, 1.163, 2.658)
  k.box(0, 4.836, 0.052, w, 0.146, 0.216, worn)
  k.box(0, 5.326, 0.039, w, 0.131, 0.281, cream)
  for (let i = -3; i <= 3; i++) {
    k.box(i * 1.388, 5.508, 0.008, 0.745, 0.338, 0.182, pale)
    k.box(i * 1.388, 5.719, 0, 0.805, 0.132, 0.236, worn)
  }
  k.box(3.51, 2.554, 0.149, 0.126, 5.102, 0.117, iron)
}

export default {
  id: 'w147488012',
  name: "Christ's College Lodge garden wing",
  view: [325.344, -213.88, 337.324, -203.405, 3.479],
  wall: brick,
  roof: lead,
  roofRise: 0,
  facade(k, { x, z, w }) {
    if (x < 333) return true // meets the Chapel and the older Lodge
    k.box(0, 0.265, 0.019, w, 0.628, 0.183, worn)
    k.box(0, 0.647, 0.041, w, 0.131, 0.219, cream)
    if (w > 9 && w < 9.6) {
      link(k, w)
      return true
    }
    if (w > 18) {
      for (const [u, width] of [
        [-8.725, 2.347],
        [2.949, 13.931],
      ]) {
        k.box(u, 5.136, 0.051, width, 0.247, 0.272, pale)
        k.box(u, 5.297, 0.066, width, 0.109, 0.311, lead)
      }
    } else if (z > -205) {
      k.box(0, 4.918, 0.033, w + 0.11, 0.179, 0.277, freestone)
      k.box(0, 5.207, 0.055, w + 0.115, 0.228, 0.336, pale)
      k.box(0, 5.342, 0.077, w + 0.18, 0.093, 0.348, lead)
    }
    if (w > 18) west(k)
    else if (w > 9) {
      for (const u of [-2.639, 2.331]) lights(k, u, 3, 1.084, 2.871)
      k.box(4.216, 2.484, 0.143, 0.128, 4.965, 0.157, iron)
      climber(k, [
        [-0.724, 0.342],
        [-0.334, 1.447],
        [-0.927, 3.541],
        [-0.428, 4.693],
      ])
    } else if (z < -205) {
      k.box(0, 2.681, -0.052, w, 5.364, 0.212, pale)
      lights(k, 1.056, 2, 1.045, 1.353)
      lights(k, 1.056, 2, 3.216, 1.417)
      lights(k, -1.364, 2, 2.148, 1.239)
      k.box(3.326, 2.611, 0.132, 0.091, 5.117, 0.132, iron)
    } else if (x < 341) {
      for (const u of [-1.336, 1.354]) lights(k, u, 2, 1.374, 2.412)
    } else if (w > 5) {
      lights(k, 0, 3, 1.091, 2.843)
      k.box(-2.668, 2.508, 0.131, 0.129, 5.015, 0.151, iron)
    } else {
      lights(k, 0, 1, 1.753, 1.892)
    }
    return true
  },
} satisfies BuildingDetail
