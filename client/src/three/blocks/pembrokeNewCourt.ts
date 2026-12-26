import type { Kit } from '../kit'
import { arch, panel, rakes, roundel } from './pembrokeCourts'

// G. G. Scott Jr, New Court. The ground floor has Gibbs surrounds.
// A plain transomed middle storey separates them from the Dutch gables.
// https://historicengland.org.uk/listing/the-list/list-entry/1125512
export const ashlar = 'portland:#d9c9ab'
export const light = 'portland:#e6d8bd'
const plinth = 'portland:#b9a78f'
const dressed = 'portland:#d5b98f'
const reveal = 'portland:#917e61'
const drain = 'metal:#434449'
const pitch = 'slate:#9e9588'

export function foot(k: Kit, w: number, h: number) {
  k.box(0, 0.603, 0.015, w, 1.248, 0.108, plinth)
  k.box(0, 1.225, 0.038, w, 0.137, 0.148, light)
  // A rusticated plinth, a thin floor band and a projecting cornice.
  for (const y of [4.403, 8.402]) {
    k.box(0, y - 0.122, 0.044, w, 0.116, 0.191, reveal)
    k.box(0, y, 0.087, w, 0.161, 0.24, light)
  }
  k.box(0, (8.482 + h) / 2, 0.004, w, h - 8.482, 0.067, light)
  for (let j = 0; j < 7; j++) panel(k, 0, 1.407 + j * 0.407, 0.014, w, 0.017, '#ab9c83')
}

export function balusters(k: Kit, l: number, r: number, h: number) {
  const w = r - l
  if (w <= 0.11) return
  const x = (l + r) / 2
  k.box(x, h + 0.052, 0.023, w, 0.159, 0.235, light)
  k.box(x, h + 0.827, 0.035, w, 0.165, 0.281, light)
  const n = Math.max(1, Math.round(w / 0.398))
  for (let i = 0; i < n; i++) {
    const u = l + ((i + 0.5) * w) / n
    // Turned balusters in silhouette above the wall cap.
    const y = h + 0.418
    k.tri([u - 0.115, y - 0.31, 0.058], [u + 0.115, y - 0.31, 0.058], [u, y + 0.334, 0.058], light)
    k.tri([u - 0.097, y + 0.347, 0.059], [u, y - 0.217, 0.059], [u + 0.097, y + 0.347, 0.059], light)
  }
}

export function lower(k: Kit, x: number, short = false, single = false, court = false) {
  const y = short ? 2.213 : 1.703,
    h = short ? 1.276 : 2.009,
    b = single ? 0.676 : 1.314
  k.box(x, y + h / 2, 0.033, b + 0.362, h + 0.252, 0.098, dressed)
  panel(k, x, y + h / 2, 0.09, b + 0.087, h + 0.068, '#625443')
  const n = single ? 1 : 2
  const w = b / n
  for (let j = 0; j < n; j++) {
    const p = x + w * (j - (n - 1) / 2)
    panel(k, p, y + h / 2 - 0.092, 0.099, w - 0.073, h - 0.184, 'leaded:#424944')
    arch(k, p, y + h - 0.185, 0.099, w - 0.073, 0.197, 'leaded:#424944', 4)
    if (court) panel(k, p, y + h * 0.598, 0.117, w - 0.061, 0.041, '#423e37')
  }
  if (!single) k.box(x, y + h / 2, 0.126, 0.109, h + 0.102, 0.095, light)
  for (const s of [-1, 1]) {
    const u = x + s * (b / 2 + 0.117)
    const count = short ? 3 : 4
    for (let j = 0; j < count; j++)
      panel(k, u, y + (h * (j + 0.26)) / (count - 0.38), 0.135, 0.356, 0.195, light)
    panel(k, x + b * 0.374 * s, y + h + 0.064, 0.122, 0.227, 0.333, light)
    if (!short) panel(k, x + s * 0.542, 0.667, 0.085, 0.432, court ? 0.282 : 0.52, '#4a443b')
  }
  k.box(x, y - 0.084, 0.093, b + 0.476, 0.137, 0.193, light)
}

function lightPair(k: Kit, x: number, bottom: number, top: number, w: number, bar: boolean, n = 2) {
  const h = top - bottom,
    centre = (bottom + top) / 2
  k.box(x, centre, 0.053, w + 0.294, h + 0.226, 0.115, light)
  panel(k, x, centre, 0.121, w + 0.105, h + 0.072, '#5c5143')
  panel(k, x, centre, 0.132, w, h, bar ? 'leaded:#566065' : 'leaded:#6f716b')
  for (let i = 1; i < n; i++) k.box(x + w * (i / n - 0.5), centre, 0.152, 0.111, h, 0.115, light)
  if (bar) k.box(x, bottom + h * 0.634, 0.151, w + 0.028, 0.108, 0.095, light)
  k.box(x, bottom - 0.088, 0.102, w + 0.416, 0.136, 0.219, ashlar)
}

export function middle(k: Kit, x: number, n = 2) {
  const w = n * 0.737
  lightPair(k, x, 5.178, 7.684, w, true, n)
  k.box(x, 7.831, 0.129, w + 0.592, 0.115, 0.134, dressed)
  for (const s of [-1, 1]) panel(k, x + s * (w / 2 + 0.193), 7.674, 0.165, 0.187, 0.347, reveal)
}

function pediment(k: Kit, x: number, y: number, w: number, rise: number, z: number) {
  k.tri([x - w / 2, y, z], [x + w / 2, y, z], [x, y + rise, z], ashlar)
  k.box(x, y, z, w + 0.186, 0.132, 0.187, light)
  rakes(k, x, y, w + 0.085, rise + 0.041, 0.181, z + 0.026, 0.126, light)
}

export function attic(k: Kit, x: number, h: number) {
  lightPair(k, x, 9.117, h - 0.59, 1.399, false)
  k.box(x, h - 0.327, 0.089, 2.16, 0.193, 0.194, ashlar)
  k.box(x, h + 0.192, -0.414, 1.551, 0.987, 1.047, dressed)
  roundel(k, x, h + 0.171, 0.145, 0.287, light)
  roundel(k, x, h + 0.171, 0.165, 0.174, drain)
  for (const s of [-1, 1])
    k.tri(
      [x + s * 0.9485 - 0.2105, h - 0.276, 0.077],
      [x + s * 0.9485 + 0.2105, h - 0.274, 0.077],
      [x + s * 0.738, h + 0.517, 0.077],
      light
    )
  pediment(k, x, h + 0.681, 1.815, 0.53, 0.169)
}

export function opening(k: Kit, x: number, h: number, court = false) {
  lower(k, x, false, false, court)
  middle(k, x)
  attic(k, x, h)
}

export function pipe(k: Kit, x: number) {
  k.cyl(x, 4.358, 0.168, 0.056, 0.056, 8.735, drain, 6)
  k.box(x, 8.402, 0.171, 0.214, 0.414, 0.165, drain)
  k.box(x, 8.651, 0.177, 0.309, 0.103, 0.207, drain)
}

function leaves(k: Kit, x: number, w: number, y: number) {
  panel(k, x, y / 2, 0.134, w + 0.242, y, '#302b26')
  arch(k, x, y, 0.134, w + 0.242, w * 0.397, '#302b26')
  const oak = '#58402f'
  panel(k, x, y / 2, 0.152, w, y, oak)
  arch(k, x, y, 0.152, w, w * 0.339, oak)
  for (const s of [-1, 1]) {
    const u = x + (s * w) / 4
    for (const v of [0.548, 1.524]) {
      panel(k, u, v, 0.166, w * 0.396, 0.811, '#372e28')
      panel(k, u, v, 0.178, w * 0.337, 0.717, '#654836')
    }
    k.box(x + s * (w / 2 + 0.238), y / 2, 0.092, 0.247, y, 0.183, light)
  }
  k.box(x, y / 2 + 0.155, 0.193, 0.049, y + 0.316, 0.061, '#3d3028')
  k.ball(x - 0.104, 1.069, 0.22, 0.051, 0.053, 0.036, 'metal:#b2915c')
  k.box(x, 0.048, 0.119, w + 0.355, 0.094, 0.24, plinth)
}

// Canted oriels above the plinth on Pembroke Street. The two stacked
// transoms and the cheeks return into the wall just below the floor band.
export function streetBay(k: Kit, x: number, h: number) {
  k.box(x, 6.311, 0.287, 1.68, 3.897, 0.64, ashlar)
  for (const [y, w, d] of [
    [4.172, 1.849, 0.404],
    [4.327, 2.119, 0.636],
    [4.492, 2.359, 0.815],
    [8.342, 2.439, 0.858],
  ]) {
    k.box(x, y, d / 2, w, 0.183, d, light)
  }
  k.at(x, 0, 0.619, 0, () => {
    lightPair(k, 0, 4.952, 7.782, 1.364, true)
    k.box(0, 5.881, 0.157, 1.473, 0.112, 0.092, light)
  })
  for (const s of [-1, 1])
    k.at(x + 1.021 * s, 0, 0.308, s * 0.826, () => {
      k.box(0, 6.364, -0.018, 0.873, 3.686, 0.261, ashlar)
      panel(k, 0, 6.361, 0.126, 0.566, 2.813, 'leaded:#566065')
      for (const y of [5.89, 6.772]) panel(k, 0, y, 0.132, 0.568, 0.099, light)
    })
  attic(k, x, h)
}

export function archway(k: Kit, x: number, h: number, street = false) {
  // Both mapped ends of the private gate are retained. There is no
  // navigable tunnel through this footprint.
  arch(k, x, 2.288, 0.087, 3.877, 1.835, street ? dressed : light)
  arch(k, x, 2.288, 0.11, 3.447, 1.479, reveal)
  leaves(k, x, 2.678, 2.288)
  for (const s of [-1, 1]) {
    for (let j = 0; j < 6; j++)
      k.box(x + s * 1.671, 0.199 + j * 0.387, 0.126, j % 2 ? 0.467 : 0.548, 0.368, 0.181, dressed)
  }
  k.box(x, 3.861, 0.167, 0.479, 0.662, 0.177, light)
  if (street) streetBay(k, x, h)
  else {
    middle(k, x)
    attic(k, x, h)
  }
}

export function staircase(k: Kit, x: number, h: number, round = false) {
  for (const s of [-1, 1]) {
    k.box(x + s * 1.286, 5.858, 0.154, 0.379, 5.632, 0.312, light)
    for (const y of [3.165, 4.315, 7.81, 8.426]) k.box(x + s * 1.284, y, 0.197, 0.541, 0.207, 0.376, dressed)
  }
  arch(k, x, 2.054, 0.104, 2.12, 0.939, light)
  leaves(k, x, 1.466, 2.061)
  k.box(x, 4.238, 0.152, 2.335, 0.216, 0.367, dressed)
  k.at(x, 0, 0.156, 0, () => {
    lightPair(k, 0, 4.411, 6.706, 1.477, true)
    if (round) {
      arch(k, 0, 6.863, 0.114, 2.439, 0.932, light)
      arch(k, 0, 6.863, 0.137, 2.071, 0.664, dressed)
      k.box(0, 6.86, 0.14, 2.441, 0.153, 0.161, light)
    } else pediment(k, 0, 6.873, 2.46, 0.79, 0.144)
    lightPair(k, 0, 8.254, 10.269, 1.443, true)
  })
  for (const s of [-1, 1]) k.box(x + s * 1.441, h + 0.373, 0.044, 0.327, 0.985, 0.326, light)
  balusters(k, x - 1.321, x + 1.321, h)
}

export function stacks(k: Kit, x: number, z: number, base: number, h: number) {
  k.box(x, base + h / 2, z, 1.18, h, 1.206, ashlar)
  for (const y of [base + 0.576, base + h - 0.342, base + h - 0.07]) {
    k.box(x, y, z, 1.355, 0.162, 1.379, light)
  }
  k.box(x, base + h + 0.082, z, 1.428, 0.107, 1.42, pitch)
}
