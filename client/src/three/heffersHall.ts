import { opening } from './blocks/botolphMasonry'
import { book, bookcase } from './blocks/pressDisplay'
import { bindings, type BookPrints } from './blocks/pressPrints'
import { heffersEntry } from './heffersPlan'
import type { Kit } from './kit'

const oak = '#be8b59'
const inset = '#785139'
const blue = '#173d74'
const label = '#fff2ce'
const post = 'metal:#624e38'
const floor = 0.096

// The shelving turns the corner into the deeper north bay. The rows
// of spines share the Press bookshop's paint, with projecting shelf
// edges, a base cupboard and intermittent upright dividers.
function shelves(k: Kit, x: number, z: number, angle: number, w: number, bays: number) {
  k.at(x, 0, z, angle, () => {
    k.box(0, 1.17, -0.123, w, 2.16, 0.234, inset)
    bookcase(k, opening(0, w, floor, 2.25, 0), bays, 5)
    k.box(0, 0.253, 0, w, 0.312, 0.185, oak)
    for (let j = 0; j < 5; j++) k.box(0, floor + 0.355 + j * 0.362, 0.064, w, 0.043, 0.156, '#b17d51')
    for (let j = 0; j <= bays; j++) k.box((j / bays - 0.5) * w, 1.174, 0.04, 0.048, 2.151, 0.226, oak)
    k.box(0, 2.237, 0.004, w + 0.052, 0.074, 0.352, oak)
    k.box(0, 2.186, 0.146, w - 0.064, 0.025, 0.046, '!#ffdfaf')
  })
}

// Four-sided racks stand behind the sidelights. Small groups of cards
// slip into wire pockets, with separate printed covers towards the street.
function cards(k: Kit, prints: BookPrints, x: number, z: number, index: number) {
  k.cyl(x, floor + 0.028, z, 0.191, 0.23, 0.056, post, 8)
  k.cyl(x, 0.947, z, 0.027, 0.027, 1.68, post, 6)
  k.box(x, 1.1, z, 0.384, 1.21, 0.384, '#34343a')
  for (let j = 0; j < 5; j++) {
    const y = 0.505 + j * 0.239
    k.box(x, y + 0.015, z, 0.481, 0.03, 0.481, post)
    for (const s of [-1, 1]) {
      const i = index + j * 7 + s
      k.box(x + s * 0.093, y + 0.125, z, 0.164, 0.187, 0.425, j % 2 ? '#e8cba0' : '#cddad6')
      prints.panel(x + s * 0.093, y + 0.042, z + 0.215, 0.137, 0.163, i % bindings.length)
      k.box(x + s * 0.215, y + 0.122, z, 0.027, 0.182, 0.292, bindings[i % bindings.length])
    }
  }
}

function table(k: Kit, prints: BookPrints, x: number, z: number, n: number, seed: number) {
  const w = n * 0.25 + 0.135
  const top = 0.875
  k.box(x, 0.439, z, w - 0.21, 0.686, 0.844, inset)
  k.box(x, 0.51, z, w - 0.145, 0.621, 0.934, '#ac7748')
  k.box(x, top - 0.034, z, w, 0.068, 1.094, oak)
  // The stand in the middle carries face-out copies between two
  // rows of short stacks. Leave the paper visible below each jacket.
  k.box(x, top + 0.099, z - 0.064, w - 0.109, 0.198, 0.093, inset)
  for (let i = 0; i < n; i++) {
    const u = x + 0.25 * (i - (n - 1) / 2)
    const id = seed + i * 5
    const width = 0.164 + (id % 3) * 0.018
    const h = 0.257 + (id % 4) * 0.031
    book(k, prints, u, top, z + 0.041, width, h, id)
    k.box(u, top + h / 2, z + 0.025 - h * 0.103, width, h, 0.016, bindings[id % bindings.length], -0.203)
    for (const s of [-1, 1]) {
      const height = 0.061 + 0.035 * ((id + s) % 4)
      const colour = bindings[(id + s) % bindings.length]
      k.box(u, top + height / 2, z + s * 0.315, 0.19, height, 0.277, colour)
      k.box(u, top + height / 2, z + s * 0.315, 0.184, height - 0.019, 0.282, '#ede0bd')
    }
  }
}

export function heffersHall(k: Kit, prints: BookPrints) {
  // Keep the entrance range inside the party walls of w1288648577.
  // A short return follows the step in the rear wall at the north end.
  const front = heffersEntry.depth
  const plaster = 'render:#efe3ca'
  const carpet = '#787270'
  for (const [l, r, end] of [
    [0.41, 3.98, 9.65],
    [3.98, 15.06, 7.5],
  ]) {
    const x = (l + r) / 2
    k.box(x, floor - 0.073, -(front + end) / 2, r - l, 0.146, end - front, carpet)
    k.box(x, 3.101, -(front + end) / 2, r - l, 0.146, end - front, plaster)
    k.box(x, 1.554, -end, r - l, 3.074, 0.112, plaster)
  }
  k.box(3.98, 1.554, -8.575, 0.111, 3.074, 2.225, plaster)
  k.box(0.41, 1.554, -5.45, 0.121, 3.074, 8.407, plaster)
  k.box(15.06, 1.554, -4.375, 0.121, 3.074, 6.253, plaster)
  k.box(14.991, 1.432, -front, 0.148, 2.86, 0.102, inset)
  k.box(7.735, 2.918, -front, 14.65, 0.31, 0.1, plaster)
  k.box(6.48, floor + 0.007, -2.015, 2.286, 0.014, 1.417, '#383844')

  shelves(k, 0.72, -5.331, Math.PI / 2, 7.53, 6)
  shelves(k, 2.36, -9.34, 0, 3.07, 3)
  shelves(k, 9.36, -7.196, 0, 10.55, 9)
  shelves(k, 14.75, -4.246, -Math.PI / 2, 5.52, 5)
  for (const [x, z, text] of [
    [2.36, -9.31, 'Fiction'],
    [6.48, -7.16, 'New Books'],
    [9.36, -7.16, 'Crime'],
    [12.65, -7.16, 'Cambridge'],
  ] as const) {
    k.box(x, 2.438, z, 2.189, 0.319, 0.12, blue)
    k.sign(x, 2.438, z + 0.064, 1.846, 0.254, text, 'transparent', label, 0, { weight: 400 })
  }
  // Highlight a few covers among the spines opposite the entrance.
  for (let i = 0; i < 9; i++)
    for (const j of [1, 3]) {
      const x = 4.09 + (i + 0.5) * (10.55 / 9) + 0.289 * Math.sin(i * 13 + j)
      book(k, prints, x, floor + 0.377 + j * 0.362, -7.063, 0.203, 0.298, i * 7 + j)
    }

  cards(k, prints, 4.555, -1.77, 7)
  cards(k, prints, 8.504, -1.77, 13)
  table(k, prints, 3.441, -3.487, 7, 2)
  table(k, prints, 8.865, -3.487, 8, 10)
  table(k, prints, 11.967, -3.487, 6, 19)
  table(k, prints, 3.856, -5.773, 8, 11)
  table(k, prints, 10.426, -5.565, 10, 5)

  // Short sections of continuous lighting recede behind the lower
  // soffit of the display cases. Keep the entrance aisle unobstructed.
  for (const x of [2.43, 5.126, 7.829, 10.537, 13.244]) {
    const end = x < 3 ? 9 : 6.974
    k.box(x, 2.982, -(1.61 + end) / 2, 0.151, 0.089, end - 1.61, '#bab8a8')
    for (let z = 2.436; z < end; z += 1.766) k.box(x, 2.926, -z, 0.112, 0.026, 1.519, '!#fff2cb')
  }
}
