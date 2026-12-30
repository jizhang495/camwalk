import type { Kit } from './kit'
import { opening, panel, sheet } from './blocks/botolphMasonry'
import { book, bookcase } from './blocks/pressDisplay'
import { bindings, type BookPrints } from './blocks/pressPrints'

// The in-store photo shows seven rows, face-out books above runs of
// paperbacks and little review slips hung over the oak shelf edges.
// https://flipflopsincluded.com/best-bookshops-in-cambridge/
const oak = '#bc8050'
const lip = '#e2ab71'
const card = '#ffefcf'
const dark = '#503226'
const brass = 'metal:#b58d5b'
const label = { font: 'Arial,sans-serif', weight: 500, tracking: 0.12, border: false }

function jacket(k: Kit, prints: BookPrints, x: number, y: number, z: number, i: number) {
  const h = 0.223 + (i % 4) * 0.012
  const w = h * 0.68
  book(k, prints, x, y, z, w, h, i)
  // Seen from inside the shop, the back board closes the Press display book.
  const l = x - w / 2,
    r = x + w / 2
  const a = z - 0.027,
    b = a - h * 0.206
  sheet(k, [r, y, a], [l, y, a], [l, y + h, b], [r, y + h, b], bindings[i % bindings.length])
}

function windowBooks(k: Kit, prints: BookPrints, side: number) {
  const x = side * 2.667
  const levels = side < 0 ? 5 : 3
  for (const s of [-1, 1]) {
    k.box(x + s * 0.723, 1.337, -0.87, 0.024, 2.03, 0.025, brass)
    k.box(x + s * 0.617, 2.995, -0.967, 0.117, 0.238, 0.127, dark)
    k.box(x + s * 0.617, 2.86, -0.967, 0.094, 0.041, 0.104, 'light:#ffe0a0')
  }
  k.box(x, 0.268, -0.974, 1.59, 0.363, 0.462, oak)
  for (let j = 0; j < levels; j++) {
    const y = 0.461 + j * 0.357
    k.box(x, y, -0.897, 1.592, 0.036, 0.272, oak)
    k.box(x, y, -0.759, 1.594, 0.012, 0.01, brass)
    for (let i = 0; i < 6; i++) {
      const index = i * 5 + j * 7 + (side < 0 ? 3 : 11)
      const u = x + (i - 2.5) * 0.25
      if (j === 0 && side > 0 && i % 2 === 0) stack(k, u, y + 0.018, -0.898, index)
      else jacket(k, prints, u, y + 0.018, -0.8, index)
    }
  }
}

function stack(k: Kit, x: number, y: number, z: number, index: number) {
  const colour = bindings[index % bindings.length]
  const n = 2 + (index % 4)
  for (let i = 0; i < n; i++) {
    const u = x + Math.sin(i + index) * 0.008
    k.box(u, y + 0.021 + i * 0.043, z, 0.206, 0.042, 0.157, colour)
    panel(k, u, y + 0.021 + i * 0.043, z + 0.08, 0.192, 0.029, card)
  }
}

function shelf(k: Kit, w: number, index: number, header?: string, rows = 6) {
  const height = 0.54 + rows * 0.362
  k.box(0, height / 2, -0.211, w, height, 0.065, dark)
  // Recess the compact, spine-out rows behind full-depth oak shelves.
  bookcase(k, opening(0, w - 0.055, -0.179, height - 0.18, 0.061), index, rows)
  for (const s of [-1, 1]) k.box(s * (w / 2 - 0.021), height / 2, -0.065, 0.042, height, 0.355, oak)
  k.box(0, 0.098, -0.066, w, 0.196, 0.341, oak)
  k.box(0, height - 0.163, -0.052, w, 0.326, 0.379, oak)
  for (let i = 0; i < rows; i++) {
    const y = 0.181 + i * 0.362
    k.box(0, y, -0.042, w, 0.042, 0.36, oak)
    panel(k, 0, y + 0.006, 0.14, w, 0.016, lip)
  }
  if (header) k.sign(0, height - 0.163, 0.141, w * 0.86, 0.162, header, 'transparent', card, 0, label)
}

function reviewed(k: Kit, prints: BookPrints) {
  // Keep every jacket on a single print sheet in shop coordinates.
  const x = -1.131,
    z = -4.183
  k.at(x, 0.103, z, 0, () => shelf(k, 2.13, 1, 'NEW & REVIEWED', 7))
  for (let j = 0; j < 6; j++) {
    const y = 0.305 + (j + 1) * 0.362
    for (let i = 0; i < 9; i++) {
      const u = x + (i - 4) * 0.223
      if (j < 3 && (i + j) % 3) continue
      jacket(k, prints, u, y, z + 0.095, i * 7 + j * 11)
      if (j === 3 || (i + j) % 5 === 0) {
        panel(k, u, y - 0.067, z + 0.152, 0.146, 0.092, card)
        for (let l = 0; l < 3; l++)
          panel(k, u, y - 0.044 - l * 0.019, z + 0.155, 0.087 + l * 0.011, 0.005, dark)
      }
    }
  }
}

function table(k: Kit, prints: BookPrints, x: number, z: number, index: number) {
  k.box(x, 0.364, z, 1.186, 0.728, 0.932, dark)
  k.box(x, 0.757, z, 1.365, 0.072, 1.061, oak)
  k.box(x, 0.107, z, 1.246, 0.144, 0.99, oak)
  for (let i = 0; i < 5; i++) {
    const u = x + (i - 2) * 0.257
    for (let j = 0; j < 3; j++) stack(k, u, 0.793, z + 0.392 - j * 0.219, i + 3 * j + index)
    jacket(k, prints, u, 0.793, z - 0.212, i * 3 + index)
  }
  k.box(x, 1.11, z - 0.401, 0.023, 0.63, 0.023, brass)
  k.box(x, 1.355, z - 0.401, 0.586, 0.331, 0.037, dark)
  panel(k, x, 1.355, z - 0.381, 0.559, 0.305, card)
  k.sign(
    x,
    1.399,
    z - 0.377,
    0.502,
    0.072,
    index ? 'Bestsellers' : 'New and Reviewed',
    'transparent',
    dark,
    0,
    { font: 'Georgia,serif', border: false }
  )
  k.sign(x, 1.293, z - 0.377, 0.398, 0.041, 'Waterstones Cambridge', 'transparent', dark, 0, {
    font: 'Georgia,serif',
    border: false,
  })
}

function counter(k: Kit) {
  k.box(2.256, 0.46, -10.112, 2.055, 0.92, 0.752, dark)
  k.box(2.256, 0.954, -10.112, 2.108, 0.069, 0.809, oak)
  k.sign(2.256, 0.596, -9.734, 1.347, 0.198, 'WATERSTONES', 'transparent', card, 0, label)
  for (const x of [1.67, 2.383]) {
    k.box(x, 1.079, -10.068, 0.086, 0.183, 0.093, dark)
    k.box(x, 1.231, -10.068, 0.465, 0.258, 0.066, '#272528', 0.161)
  }
  stack(k, 2.927, 0.989, -9.952, 3)
}

// Measured from the shopfront centre. The northern wall steps around
// Vinyl. The south side stays inside the lower footprint along the passage.
export function waterstonesFloor(k: Kit, prints: BookPrints, width: number) {
  const half = width / 2
  const wall = 'plaster:#edd0aa'
  const north = -2.686
  const span = half - north
  const x = (north + half) / 2
  k.box(x, 0.037, -9.721, span, 0.132, 17.178, '#cea377')
  k.box(x, 1.677, -18.29, span, 3.354, 0.123, wall)
  k.box(x, 3.394, -9.65, span, 0.102, 17.354, '#efddbf')
  k.box(north, 1.708, -9.793, 0.113, 3.416, 17.073, wall)
  k.box((north - half) / 2, 1.708, -1.308, north + half, 3.416, 0.105, wall)
  k.box(-half, 1.644, -0.64, 0.117, 3.288, 1.423, wall)
  k.box(half, 1.711, -9.095, 0.117, 3.422, 18.39, wall)
  k.box(0, 3.22, -1.366, width, 0.379, 0.241, wall)
  k.box(0, 0.112, -1.96, 3.39, 0.022, 1.437, '#51433e')
  for (const s of [-1, 1]) {
    windowBooks(k, prints, s)
    const u = s < 0 ? north + 0.308 : half - 0.308
    for (let i = 0; i < 5; i++) {
      k.at(u, 0.103, -3.192 - i * 3.143, (-s * Math.PI) / 2, () => shelf(k, 3.131, 2 * i + (s + 1) / 2))
    }
    k.box(x + s * 1.627, 3.293, -9.822, 0.061, 0.077, 16.989, brass)
    for (let i = 0; i < 9; i++) {
      const z = -1.947 - 1.96 * i
      k.cyl(x + s * 1.627, 3.197, z, 0.082, 0.082, 0.16, dark, 8)
      k.cyl(x + s * 1.627, 3.109, z, 0.072, 0.072, 0.025, 'light:#ffe5b3', 8)
    }
  }
  reviewed(k, prints)
  table(k, prints, 1.718, -4.566, 0)
  table(k, prints, -0.279, -7.793, 7)
  counter(k)
  for (const s of [-1, 1]) {
    k.at(0.482 + s * 1.617, 0.103, -12.803, 0, () => shelf(k, 2.024, 7 + s, s < 0 ? 'FICTION' : 'NON-FICTION'))
    k.at(x + s * 1.354, 0.103, -17.893, 0, () => shelf(k, 2.701, 12 + s))
  }
}
