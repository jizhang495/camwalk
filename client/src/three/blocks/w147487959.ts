import type { Kit } from '../kit'
import { panel } from '../wallPanel'
import {
  arch,
  brass,
  cream,
  dormer,
  freestone,
  iron,
  lead,
  pitched,
  shadow,
  sides,
  white,
  worn,
} from './christsCourts'
import type { BuildingDetail } from './types'

// Second Court east range. The lane behind the C, D and E stairs has
// staggered white sashes instead of the pointed lights on the court.
const brick = 'stock:#bca989'
const upper = 'portland:#d7c3a7'
const slate = 'slate:#797e7c'

function gutter(k: Kit, x: number, h: number) {
  k.box(x, h / 2, 0.129, 0.108, h, 0.135, iron)
  k.box(x, h - 0.11, 0.156, 0.252, 0.227, 0.172, iron)
  for (let y = 0.63; y < h - 0.31; y += 2.53) panel(k, x, y, 0.206, 0.184, 0.078, iron)
}

function hood(k: Kit, x: number, y: number, w: number) {
  k.box(x, y, 0.121, w, 0.092, 0.238, worn)
  for (const s of sides) panel(k, x + s * (w / 2 - 0.048), y - 0.167, 0.211, 0.096, 0.35, worn)
}

function lights(k: Kit, x: number, low: number, n: number, high: boolean) {
  const pitch = high ? 0.737 : 0.66,
    w = pitch * n
  const h = high ? 1.737 : 1.558,
    y = low + h / 2
  panel(k, x, y + 0.069, 0.079, w + 0.21, h + 0.395, worn)
  panel(k, x, y + 0.038, 0.097, w + 0.057, h + 0.217, freestone)
  for (let i = 0; i < n; i++) {
    const dx = x + (i - (n - 1) / 2) * pitch,
      a = pitch - 0.155
    panel(k, dx, y, 0.115, a, h, 'glass:#45555c')
    // Small pointed tops with white forks, in a rectangular stone hood.
    k.tri(
      [dx - a / 2, low + h, 0.115],
      [dx + a / 2, low + h, 0.115],
      [dx, low + h + 0.142, 0.115],
      'glass:#45555c'
    )
    for (const s of sides)
      k.tri(
        [dx, low + h + 0.143, 0.126],
        [dx + (s * a) / 2, low + h, 0.126],
        [dx, low + h + 0.097, 0.126],
        white
      )
    panel(k, dx, y + 0.053, 0.131, 0.03, h + 0.116, white)
    if (i) k.box(dx - pitch / 2, y, 0.109, 0.086, h + 0.143, 0.112, cream)
  }
  for (const f of [0.24, 0.5, 0.74]) panel(k, x, low + f * h, 0.126, w - 0.154, 0.029, white)
  k.box(x, low - 0.063, 0.113, w + 0.121, 0.113, 0.216, cream)
  hood(k, x, low + h + 0.279, w + 0.382)
}

function stair(k: Kit, x: number, oak: string) {
  const y = 2.006,
    r = 0.571
  k.box(x, 1.284, 0.037, 1.548, 2.568, 0.204, worn)
  panel(k, x, y / 2, 0.153, 1.298, y, shadow)
  arch(k, x, y, 0.162, r, 0.371, 0.118, oak, freestone, true)
  panel(k, x, y / 2, 0.166, 2 * r, y, oak)
  for (let i = -3; i <= 3; i++) {
    const h = y + 0.364 * Math.sqrt(1 - Math.abs(i) * 0.246)
    panel(k, x + i * 0.143, h / 2, 0.183, 0.014, h, '#633f28')
  }
  k.box(x - 0.411, 1.063, 0.193, 0.061, 0.229, 0.038, brass)
  hood(k, x, 2.604, 1.743)
  k.box(x + 0.295, 3.003, 0.172, 0.684, 0.048, 0.258, iron)
  k.box(x, 2.929, 0.227, 0.066, 0.119, 0.076, iron)
  k.box(x, 2.88, 0.212, 0.242, 0.049, 0.171, iron)
  k.box(x, 2.783, 0.217, 0.142, 0.167, 0.117, '#d3b581')
}

function court(k: Kit, w: number) {
  k.box(0, 4.617, -0.022, w, 9.275, 0.169, upper)
  k.box(0, 0.223, 0.004, w, 0.505, 0.195, worn)
  k.box(0, 8.747, 0.012, w + 0.024, 0.129, 0.292, worn)
  k.box(0, 9.3, 0.008, w + 0.051, 0.116, 0.274, lead)
}

function longRange(k: Kit, w: number) {
  // The three intermediate vertices and the mapped end door anchor the
  // irregular stair rhythm. The single lights move one bay at the far end.
  court(k, w)
  for (const [x, n, m] of [
    [-15.199, 3, 3],
    [-11.504, 0, 1],
    [-8.447, 2, 2],
    [-5.635, 0, 1],
    [-2.732, 2, 2],
    [1.02, 2, 2],
    [3.531, 0, 1],
    [6.567, 2, 2],
    [10.643, 2, 2],
    [13.624, 2, 1],
    [16.473, 0, 2],
  ]) {
    if (n) lights(k, x, 0.733, n, false)
    else stair(k, x, x > 12 ? '#665042' : '#a16d43')
    lights(k, x, 3.777, m, false)
    lights(k, x, 6.651, m, false)
  }
  for (const x of [-10.214, -0.811, 8.713]) gutter(k, x, 8.671)
  // Complete the long pitched range past the turn of the court to the lane.
  k.at(3.608, 0, 0, 0, () => {
    k.box(0, 7.436, -4.718, 43.233, 2.708, 9.372, brick)
    pitched(k, 43.246, 9.526, 8.766, 1.632, slate, brick)
  })
}

function hallReturn(k: Kit) {
  k.at(-4.127, 0, 0, 0, () => {
    k.box(0, 7.456, -4.694, 7.165, 2.746, 9.488, brick)
    pitched(k, 7.208, 9.489, 8.811, 1.497, slate, upper)
    court(k, 7.157)
    for (const x of [-1.764, 1.423]) for (const y of [0.733, 3.777, 6.651]) lights(k, x, y, 2, false)
    gutter(k, 3.423, 8.669)
  })
  k.at(3.581, 0, 0, 0, () => {
    k.box(0, 3.128, -0.025, 8.264, 6.338, 0.172, freestone)
    k.box(0, 0.17, 0.029, 8.262, 0.416, 0.159, worn)
    k.box(0, 5.779, 0.048, 8.274, 0.142, 0.191, worn)
    k.box(0, 6.273, 0.047, 8.294, 0.133, 0.283, lead)
    pitched(k, 8.38, 9.515, 6.231, 3.648, slate, upper)
    for (const x of [-1.907, 1.824]) {
      lights(k, x, 0.986, 3, true)
      lights(k, x, 3.633, 3, true)
    }
    for (const x of [-2.761, 0, 2.716]) dormer(k, x, 6.332, -0.248, 1.647, false, slate)
    k.box(-3.93, 9.732, -4.567, 0.46, 1.492, 0.672, upper)
    k.box(-3.93, 10.505, -4.567, 0.597, 0.145, 0.75, worn)
  })
}

function sash(k: Kit, x: number, low: number, barred: boolean) {
  const h = 1.672,
    y = low + h / 2
  panel(k, x, y, 0.027, 1.161, h + 0.143, shadow)
  panel(k, x, y, 0.042, 1.071, h + 0.059, white)
  panel(k, x, y, 0.056, 0.917, h - 0.05, 'glass:#66737b')
  for (const s of sides) {
    panel(k, x + s * 0.153, y, 0.068, 0.034, h, white)
    panel(k, x, y + (s * h) / 4, 0.071, 0.97, 0.036, white)
  }
  panel(k, x, y, 0.074, 1.014, 0.073, white)
  k.box(x, low - 0.078, 0.059, 1.273, 0.095, 0.158, 'portland:#b9ab91')
  arch(k, x, low + h + 0.03, 0.061, 0.535, 0.078, 0.092, white, 'stock:#9a8261')
  if (barred) {
    for (let i = -2; i <= 2; i++) panel(k, x + i * 0.179, y, 0.101, 0.035, h, 'metal:#b5b6b6')
    for (const s of sides) k.box(x, y + s * 0.314, 0.109, 1.051, 0.041, 0.036, 'metal:#a1a5aa')
  }
}

function lane(k: Kit, w: number, east: boolean) {
  // Follow each mapped facet separately. The lower stair windows sit
  // over small pale blocked openings, alternating with barred sashes.
  k.box(0, 4.436, -0.073, w, 8.982, 0.17, brick)
  k.box(0, 8.93, -0.018, w + 0.015, 0.135, 0.198, 'stock:#907658')
  k.box(0, 0.088, 0.006, w, 0.208, 0.142, worn)
  const bays = east
    ? [
        [-3.895, 1],
        [-1.073, 0],
        [1.702, 1],
        [4.121, 0],
      ]
    : [
        [-14.681, 2],
        [-12.332, 2],
        [-10.052, 2],
        [-7.347, 2],
        [-4.545, 0],
        [-1.946, 0],
        [0.779, 0],
        [3.526, 1],
        [6.221, 0],
        [8.857, 1],
        [11.572, 0],
        [14.278, 0],
      ]
  for (const [x, kind] of bays) {
    if (kind === 2) {
      panel(k, x, 5.511, 0.034, 1.206, 4.592, shadow)
      panel(k, x, 5.492, 0.043, 1.069, 4.431, 'glass:#64686a')
      for (const y of [3.905, 4.445, 4.985, 5.525, 6.065, 6.605, 7.145])
        panel(k, x, y, 0.056, 1.118, 0.055, lead)
      for (const s of sides) panel(k, x + s * 0.183, 5.511, 0.063, 0.046, 4.408, lead)
      k.box(x, 3.182, 0.061, 1.308, 0.131, 0.164, worn)
    } else if (kind === 1) {
      sash(k, x, 1.349, true)
      sash(k, x, 4.218, false)
    } else {
      panel(k, x, 0.836, 0.042, 0.923, 1.68, 'plaster:#c3b6a7')
      arch(k, x, 1.675, 0.043, 0.462, 0.079, 0.076, 'plaster:#c3b6a7', 'stock:#9a8261')
      sash(k, x, 2.932, false)
      sash(k, x, 5.975, false)
    }
  }
  if (!east) {
    k.box(-11.835, 1.136, 0.063, 2.761, 1.461, 0.117, lead)
    for (let i = 0; i < 6; i++) panel(k, -11.835, 0.603 + i * 0.209, 0.135, 2.599, 0.127, shadow)
    k.box(-7.347, 1.371, 0.021, 1.608, 2.751, 0.142, worn)
    panel(k, -7.347, 1.274, 0.119, 1.359, 2.508, '#695e51')
    panel(k, -7.347, 1.291, 0.149, 0.069, 2.474, shadow)
    k.box(-7.347, 2.834, 0.099, 1.851, 0.152, 0.279, cream)
  }
  for (const x of east ? [0.381, 4.934] : [-8.816, -0.671, 9.92]) gutter(k, x, 8.626)
}

export default {
  id: 'w147487959',
  name: "Christ's College Second Court east range",
  view: [364.273, -185.042, 380.098, -169.964, 4.803],
  wall: brick,
  eaves: 6.2,
  roofRise: 0,
  roof: 'metal:#797573',
  facade(k, { x, z, w }) {
    if (w > 35) longRange(k, w)
    else if (x > 361 && x < 363) hallReturn(k)
    else if (w > 30 || (x > 395 && z > -175)) lane(k, w, w < 12)
    else if (x > 395) {
      k.box(0, 8.981, 0, w + 0.052, 0.124, 0.246, worn)
      k.box(0, 0.279, 0, w, 0.603, 0.183, worn)
      gutter(k, -4.39, 8.793)
    } else if (x > 358) {
      k.box(0, 6.248, -0.026, w + 0.034, 0.211, 0.251, 'stock:#947b62')
      k.box(0, 0.322, 0, w, 0.677, 0.177, worn)
      gutter(k, w / 2 - 0.316, 6.164)
      if (w > 10) {
        for (const u of [-5.286, -2.702, 0.041]) sash(k, u, 3.521, false)
      } else {
        for (const u of [-1.322, 1.322]) {
          k.box(u, 4.698, 0.042, 1.607, 0.802, 0.127, lead)
          for (let i = 0; i < 5; i++) panel(k, u, 4.389 + i * 0.144, 0.117, 1.455, 0.062, iron)
        }
      }
    }
    // F staircase meets the Hall and First Court range on the remaining three faces.
    return true
  },
} satisfies BuildingDetail
