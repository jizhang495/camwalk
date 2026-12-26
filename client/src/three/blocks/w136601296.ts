import type { Kit } from '../kit'
import type { BuildingDetail } from './types'
import { arch, hip, panel, rakes, saddle } from './pembrokeCourts'

// Hitcham Building. The lawn side has projecting stacks and lower stair
// lights. The court doors are on the two collinear survey vertices.
// https://ddotero.blogspot.com/2006/05/cambridge-colleges-picturebook-i.html
// https://www.cambridge2000.com/cambridge2000/html/0008/P8092012.html
const brick = 'brick:#b9ada8'
const tile = 'slate:#ae8972'
const ketton = 'portland:#cdb898'
const lintel = 'portland:#e0cdaa'
const lead = 'metal:#484848'

function casements(k: Kit, x: number, sill: number, h: number, n: number) {
  const w = 0.607 * n
  const y = sill + h / 2
  k.box(x, y, 0.026, w + 0.296, h + 0.214, 0.105, ketton)
  panel(k, x, y, 0.086, w + 0.079, h + 0.064, '#524435')
  panel(k, x, y, 0.098, w, h, sill > 3 ? 'glass:#656969' : 'glass:#494845')
  if (h > 1.391) {
    for (let j = 1; j < 6; j++) panel(k, x, sill + (j * h) / 6, 0.107, w, 0.021, lead)
    for (let j = 0; j < n; j++) panel(k, x + w * ((j + 0.5) / n - 0.5), y, 0.111, 0.022, h, lead)
  }
  for (let j = 1; j < n; j++) k.box(x + w * (j / n - 0.5), y, 0.131, 0.104, h, 0.101, ketton)
  k.box(x, sill - 0.082, 0.081, w + 0.352, 0.118, 0.174, ketton)
  k.box(x, sill + h + 0.116, 0.081, w + 0.424, 0.131, 0.184, lintel)
}

function dormer(k: Kit, x: number, h: number, court: boolean) {
  const w = court ? 1.893 : 1.784
  k.box(x, h + 0.502, -0.982, w, 1.291, 1.745, lead)
  panel(k, x, h + 0.529, -0.097, w - 0.186, 1.047, 'glass:#7c8182')
  for (const s of [-1, 0, 1]) k.box(x + s * (w / 2 - 0.111), h + 0.546, -0.074, 0.091, 1.089, 0.086, '#716a5d')
  if (court) {
    const b = h + 1.125
    k.tri([x - w / 2, b, -0.105], [x + w / 2, b, -0.105], [x, b + 0.791, -0.105], brick)
    k.at(x, 0, 0, Math.PI / 2, () => saddle(k, 1.037, 0, b, 2.278, w / 2 + 0.035, 0.807, tile))
    for (const s of [-1, 1])
      k.box(x + (s * w) / 4, b + 0.408, 0.076, 1.318, 0.096, 0.083, 'metal:#aba99e', 0, 0, -s * 0.703)
  } else {
    k.at(x, 0, -1.074, 0, () => hip(k, 2.075, 2.209, h + 1.104, 0.643, tile, 0.786))
    k.box(x, h + 1.114, 0.011, 2.086, 0.082, 0.167, 'metal:#a9a796')
  }
}

function door(k: Kit, x: number) {
  const black = 'enamel:#382e25'
  k.box(x, 1.436, 0.042, 1.774, 2.832, 0.128, ketton)
  k.box(x, 2.87, 0.085, 1.975, 0.141, 0.198, lintel)
  panel(k, x, 1.019, 0.115, 1.378, 2.077, '#2f2722')
  arch(k, x, 2.053, 0.115, 1.378, 0.626, '#2f2722')
  panel(k, x, 1.026, 0.123, 1.223, 2.067, black)
  arch(k, x, 2.056, 0.123, 1.223, 0.524, black)
  for (let j = -2; j <= 2; j++) panel(k, x + j * 0.217, 1.172, 0.135, 0.187, 2.178, '#514135')
  k.box(x - 0.393, 1.112, 0.155, 0.177, 0.276, 0.051, lead)
  k.ball(x - 0.398, 1.092, 0.19, 0.051, 0.051, 0.05, 'metal:#af9454')
  k.box(x, 0.048, 0.107, 1.713, 0.113, 0.269, ketton)
}

function chimney(k: Kit, x: number, h: number, n: number) {
  const span = 0.654 * n + 0.312
  const red = 'brick:#a98176'
  // The casing runs down to the plinth. The individual flues only
  // project above the pitched roof on the Library Court side.
  k.box(x, h * 0.522, 0.052, span, h * 1.047, 0.312, brick)
  k.box(x, h + 0.153, 0.013, span + 0.185, 0.128, 0.463, ketton)
  k.box(x, h + 0.523, -0.147, span - 0.148, 0.612, 0.803, red)
  for (let j = 0; j < n; j++) {
    const u = x + (j - (n - 1) / 2) * 0.647
    k.box(u, h + 2.391, -0.173, 0.519, 3.437, 0.571, red)
    k.box(u, h + 4.016, -0.173, 0.609, 0.193, 0.661, 'brick:#966e62')
    k.box(u, h + 4.173, -0.173, 0.557, 0.118, 0.615, red)
    k.cyl(u, h + 4.291, -0.164, 0.146, 0.18, 0.162, lead, 8)
  }
}

// The bay by the Hall has a blind arch in the brickwork at each level.
// Its central attic is round-headed, unlike the flanking pediments.
function grayBay(k: Kit, x: number, h: number) {
  const dark = 'brick:#99705a'
  for (const y of [0.902, 4.541]) {
    for (const s of [-1, 1]) casements(k, x + s * 1.064, y, 1.967, 2)
    panel(k, x, y + 0.862, 0.037, 0.754, 1.849, dark)
    arch(k, x, y + 1.752, 0.037, 0.754, 0.364, dark)
    panel(k, x, y + 0.826, 0.046, 0.568, 1.622, brick)
    arch(k, x, y + 1.63, 0.046, 0.566, 0.341, brick)
  }
  k.box(x, 3.72, 0.039, 3.578, 0.797, 0.113, ketton)
  for (const a of [-1.116, 0, 1.116]) panel(k, x + a, 3.72, 0.103, 0.922, 0.489, 'portland:#b8a17d')
  for (const y of [3.224, 4.206, 6.763]) k.box(x, y, 0.086, 3.831, 0.154, 0.168, lintel)
  k.tri([x - 1.902, 6.773, 0.048], [x + 1.902, 6.773, 0.048], [x, 7.92, 0.048], ketton)
  rakes(k, x, 6.783, 3.846, 1.138, 0.195, 0.097, 0.142, lintel)
  k.cyl(x, 7.264, 0.107, 0.212, 0.212, 0.187, dark, 8, Math.PI / 2)
  k.box(x, h + 0.681, -0.811, 3.218, 2.091, 1.733, ketton)
  k.at(x, 0, 0.073, 0, () => casements(k, 0, h + 0.081, 1.309, 3))
  arch(k, x, h + 1.679, 0.061, 3.283, 1.228, lintel)
  arch(k, x, h + 1.679, 0.078, 2.892, 0.994, 'portland:#bfa984')
  k.box(x, h + 1.681, 0.094, 3.315, 0.127, 0.194, lintel)
  // The low lead back slopes into the principal roof.
  k.box(x, h + 2.418, -1.649, 2.303, 0.129, 3.341, tile, 0.097)
}
export default {
  id: 'w136601296',
  name: 'Hitcham Building, Pembroke College',
  view: [131.626, 266.673, 119.839, 242.671, 5.077],
  wall: brick,
  roof: tile,
  eaves: 7.998,
  roofRise: 0,
  facade(k, { w, h, x, z }) {
    if (x < 107) return true
    k.box(0, 0.241, 0.025, w, 0.497, 0.132, 'brick:#987f73')
    k.box(0, 0.523, 0.043, w, 0.091, 0.153, ketton)
    k.box(0, h - 0.118, 0.077, w, 0.159, 0.174, lead)
    const l = -w / 2
    if (w < 10) {
      casements(k, 0, 0.882, 1.763, 3)
      casements(k, 0, 4.536, 1.96, 3)
      k.tri([l, h - 0.019, 0.021], [-l, h - 0.019, 0.021], [0, h + 3.117, 0.021], brick)
      casements(k, 0, h + 0.318, 1.154, 1)
      rakes(k, 0, h, w, 3.141, 0.106, 0.054, 0.102, ketton)
    } else if (z < 240) {
      for (const u of [1.538, 4.699, 8.023, 11.619, 15.196, 18.822, 22.389, 25.107, 31.71]) {
        const a = l + u
        const n = u > 22 ? 2 : 3
        if (u === 11.619 || u === 22.389) door(k, a)
        else casements(k, a, 0.854, 1.941, n)
        casements(k, a, 4.499, 1.843, n)
        dormer(k, a, h, true)
      }
      grayBay(k, l + 28.346, h)
      for (const u of [6.386, 16.988, 21.316, 30.284]) k.cyl(l + u, h / 2, 0.111, 0.057, 0.057, h, lead, 8)
    } else {
      const bays = [
        [1.471, 2],
        [6.785, 2],
        [10.301, 2],
        [12.304, 2],
        [17.711, 2],
        [19.667, 2],
        [24.889, 3],
        [30.836, 3],
      ]
      for (const [u, n] of bays) {
        const step = u === 12.304 || u === 17.711
        casements(k, l + u, step ? 0.714 : 0.887, step ? 1.296 : 1.869, n)
        casements(k, l + u, step ? 3.607 : 4.515, step ? 1.368 : 1.862, n)
      }
      for (const u of [1.313, 6.818, 10.815, 18.326, 24.943, 30.91]) dormer(k, l + u, h, false)
      for (const [u, n] of [
        [4.007, 3],
        [14.977, 2],
        [22.019, 2],
        [28.014, 3],
      ])
        chimney(k, l + u, h, n)
      for (const u of [2.602, 16.135, 29.426]) k.cyl(l + u, h / 2, 0.092, 0.052, 0.052, h, lead, 8)
    }
    return true
  },
  extra(k, _, h) {
    // The western peak of the 1 m sample is the higher Hall junction.
    k.at(117.97, 0, 239.205, Math.atan2(0.445, 0.895), () => {
      saddle(k, 0, 0, h, 33.456, 4.074, 3.093, tile)
      k.box(0, h + 3.167, 0, 33.465, 0.134, 0.216, 'brick:#a8816c')
    })
  },
} satisfies BuildingDetail
