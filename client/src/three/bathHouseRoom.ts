import type { Kit } from './kit'
import { panel } from './wallPanel'

const timber = 'weatheredOak:#61432f'
const oak = '#a37347'
const dark = '#4d3527'
const leather = '#783829'
const green = '#395148'
const brass = 'metal:#c5a365'
const iron = 'metal:#383431'
const both = [-1, 1]

// Six hand pulls opposite the entrance, in front of the back bar and
// its bottle shelves. The long counter sits clear of the left snug.
function bar(k: Kit) {
  k.box(0, 0.648, 0, 5.68, 1.002, 0.767, green)
  k.box(0, 1.194, 0, 5.805, 0.092, 0.88, oak)
  k.box(0, 1.125, 0.399, 5.728, 0.042, 0.041, brass)
  k.box(0, 0.245, 0.415, 5.691, 0.132, 0.074, timber)
  k.rod(-2.75, 0.317, 0.552, 2.75, 0.317, 0.552, 0.023, brass, 8)
  for (let i = 0; i < 7; i++) {
    const x = (i - 3) * 0.793
    k.box(x, 0.673, 0.392, 0.724, 0.735, 0.028, '#556555')
    k.box(x, 0.673, 0.409, 0.642, 0.663, 0.014, green)
    if (i % 2 === 0) k.box(x, 0.313, 0.497, 0.029, 0.03, 0.14, brass)
  }
  k.box(-0.891, 1.291, 0.09, 2.001, 0.105, 0.321, dark)
  for (let i = 0; i < 6; i++) {
    const x = -1.717 + 0.33 * i
    k.cyl(x, 1.443, 0.103, 0.036, 0.036, 0.234, brass, 8)
    k.cyl(x, 1.634, 0.103, 0.053, 0.053, 0.219, i % 2 ? dark : '#ddd7b4', 8)
    k.cyl(x, 1.491, 0.167, 0.106, 0.106, 0.039, brass, 10, Math.PI / 2)
    k.cyl(x, 1.491, 0.19, 0.087, 0.087, 0.011, ['#95452a', '#495e38', '#35526d'][i % 3], 10, Math.PI / 2)
  }
  // Keg taps on a separate brass font.
  for (const s of both) k.cyl(1.319 + s * 0.451, 1.463, 0.016, 0.039, 0.039, 0.44, brass, 8)
  k.rod(0.783, 1.671, 0.016, 1.855, 1.671, 0.016, 0.054, brass, 8)
  for (let i = 0; i < 4; i++) {
    const x = 0.931 + 0.25 * i
    k.box(x, 1.588, 0.033, 0.045, 0.206, 0.043, iron)
    k.cyl(x, 1.687, 0.089, 0.089, 0.089, 0.05, i % 2 ? '#ddd6ac' : '#813425', 10, Math.PI / 2)
  }
  k.box(0, 0.714, -1.924, 5.66, 1.12, 0.563, timber)
  const bottles = ['#814827', '#335548', '#a78c58', '#443629', '#793e33']
  for (const s of both) {
    const x = s * 1.832
    k.box(x, 1.92, -2.06, 1.823, 1.428, 0.178, dark)
    for (let row = 0; row < 3; row++) {
      const y = 1.286 + row * 0.436
      k.box(x, y, -1.821, 1.815, 0.044, 0.314, oak)
      k.box(x, y - 0.023, -1.749, 1.718, 0.014, 0.076, '!#e1b16c')
      for (let i = 0; i < 9; i++) {
        const u = x + 0.19 * (i - 4)
        const h = 0.148 + 0.034 * ((i + row) % 3)
        const colour = bottles[(i + row * 2) % 5]
        k.cyl(u, y + h / 2 + 0.02, -1.78, 0.054, 0.054, h, colour, 6)
        k.cyl(u, y + h + 0.073, -1.78, 0.024, 0.024, 0.114, colour, 6)
        panel(k, u, y + 0.106, -1.724, 0.084, 0.081, i % 2 ? '#ead8a3' : '#c9ad87')
      }
    }
  }
  k.box(0, 1.984, -2.038, 1.695, 1.198, 0.142, oak)
  panel(k, 0, 1.984, -1.961, 1.607, 1.108, '#303634')
  k.sign(0, 2.265, -1.948, 1.388, 0.235, 'BATH HOUSE', 'transparent', '#e7dbaf', 0, {
    font: 'Georgia',
    border: false,
  })
  for (let i = 0; i < 5; i++) {
    const y = 2.017 - i * 0.112
    panel(k, -0.271, y, -1.951, 0.787 - 0.086 * (i % 3), 0.019, '#baa989')
    panel(k, 0.554, y, -1.951, 0.182, 0.018, '#cfbf99')
  }
}

// Window-height oak tables with rail stools, tankards and folded menus.
function table(k: Kit, high: boolean) {
  const top = high ? 1.209 : 0.926
  const seat = top - 0.32
  k.box(0, top - 0.041, 0, 1.169, 0.082, 0.746, oak)
  k.box(0, 0.178, 0, 0.637, 0.05, 0.515, iron)
  k.box(0, (top + 0.095) / 2, 0, 0.109, top - 0.211, 0.109, iron)
  for (const s of both) {
    const x = s * 0.771
    k.cyl(x, seat, 0, 0.209, 0.209, 0.076, leather, 10)
    for (const a of both) {
      for (const b of both)
        k.box(x + a * 0.131, (seat + 0.119) / 2, b * 0.121, 0.043, seat - 0.181, 0.043, dark)
      k.box(x + a * 0.131, 0.352, 0, 0.035, 0.044, 0.286, oak)
    }
    k.cyl(s * 0.311, top + 0.079, s * 0.041, 0.044, 0.044, 0.158, s > 0 ? '#ad6b28' : '#793e21', 8)
    k.cyl(s * 0.311, top + 0.162, s * 0.041, 0.045, 0.045, 0.017, '#e6d1ab', 8)
    k.box(0, top + 0.118, -0.13 + s * 0.034, 0.155, 0.244, 0.012, s === 1 ? green : '#ded5b9', -s * 0.27)
  }
}

function hangingLamp(k: Kit, x: number, z: number) {
  k.cyl(x, 2.789, z, 0.012, 0.012, 0.617, iron, 6)
  k.cyl(x, 2.479, z, 0.074, 0.074, 0.118, brass, 8)
  k.cyl(x, 2.356, z, 0.094, 0.235, 0.188, green, 10)
  k.cyl(x, 2.261, z, 0.224, 0.224, 0.024, '!#ffd698', 10)
}

export function bathHouseRoom(k: Kit, w: number, door: number) {
  const left = 1.178,
    right = w - 0.423
  const centre = (left + right) / 2,
    width = right - left
  const west = 0.213 * w,
    east = 0.756 * w
  const wall = 'render:#b1b19a'
  k.box(centre, 0.099, -3.925, width, 0.108, 7.857, 'weatheredOak:#875938')
  k.box(centre, 3.166, -3.925, width, 0.132, 7.857, 'render:#d5c4aa')
  k.box(centre, 1.628, -7.807, width, 3.156, 0.134, 'brick:#b79976:#8b7660')
  // Close the street wall from inside. Leave the full three-part
  // windows open from the sill to the head of each sash.
  for (const [a, b] of [
    [left, west - 0.75],
    [west + 0.75, door - 0.635],
    [door + 0.635, east - 0.75],
    [east + 0.75, right],
  ]) {
    k.box((a + b) / 2, 1.625, -0.146, b - a, 3.086, 0.314, wall)
    k.box((a + b) / 2, 0.579, -0.201, b - a, 0.929, 0.262, green)
  }
  for (const x of [west, east]) {
    k.box(x, 0.579, -0.15, 1.525, 0.944, 0.362, green)
    k.box(x, 1.054, -0.169, 1.618, 0.072, 0.453, oak)
    k.box(x, 2.837, -0.144, 1.534, 0.472, 0.342, wall)
    for (const s of both) k.box(x + s * 0.75, 1.844, -0.168, 0.087, 1.554, 0.417, dark)
    k.at(x, 0, -1.076, 0, () => table(k, true))
    hangingLamp(k, x, -1.111)
  }
  k.box(door, 2.799, -0.145, 1.296, 0.767, 0.288, wall)
  // Exposed joists, panelled side walls and the short benches at the edges.
  for (const x of [left, right]) {
    const s = x === left ? 1 : -1
    k.box(x, 1.593, -3.894, 0.12, 3.12, 7.789, wall)
    k.box(x + s * 0.067, 0.641, -3.895, 0.095, 1.069, 7.793, timber)
    k.box(x + s * 0.119, 1.181, -3.895, 0.125, 0.077, 7.793, oak)
    for (let i = 0; i < 9; i++) k.box(x + s * 0.139, 0.634, -0.434 - i * 0.841, 0.047, 1.022, 0.067, dark)
    k.box(x + s * 0.365, 0.403, -3.475, 0.542, 0.51, 2.17, leather)
    k.box(x + s * 0.201, 0.846, -3.475, 0.156, 0.526, 2.17, leather)
  }
  for (const z of [-0.339, -2.201, -4.289, -6.592]) k.box(centre, 2.968, z, width, 0.292, 0.241, timber)
  for (const x of [3.528, 7.316]) {
    k.box(x, 3.012, -3.912, 0.185, 0.202, 7.801, timber)
    k.box(x, 1.548, -4.289, 0.168, 2.843, 0.174, timber)
    for (const s of both) k.rod(x, 2.246, -4.289, x + s * 0.646, 2.868, -4.289, 0.087, timber, 4)
  }
  for (const [x, z] of [
    [2.788, -3.119],
    [2.528, -5.507],
    [8.596, -3.373],
  ]) {
    k.at(x, 0, z, 0, () => table(k, false))
    hangingLamp(k, x, z)
  }
  k.at(6.764, 0, -5.549, 0, () => bar(k))
}
