import type { Kit } from '../kit'
import { panel } from '../wallPanel'

// Al-Amin's own plan and window photographs, uploaded in May 2020.
// https://www.alamin.co.uk/wp-content/uploads/2020/05/abdul-kayum-arain-3-alamin.png
// https://www.alamin.co.uk/wp-content/uploads/2020/05/abdul-kayum-arain-1-alamin.png
// On the customer side the two doors are either side of x=0 and the
// trading floor extends towards negative Z. Distances are estimates.
const green = '#195446',
  cream = '#eee6cf',
  metal = 'metal:#9fa29c',
  ink = '#202429',
  oak = '#bc935d'
const packs = ['#c45a34', '#eab455', '#709652', '#a54e3e', '#dbd2ab', '#55868b', '#953c4b', '#d78939']

// One block per group of identical packets. Dividers and shelf edge
// labels alternate with the fine detail on the window-facing ends.
function rack(k: Kit, x: number, z: number, width: number, depth: number, seed: number, count = 5) {
  const h = count * 0.329 + 0.13
  k.box(x, h / 2, z, width * 0.88, h, depth * 0.88, '#6b5b48')
  const n = Math.ceil(width / 0.427)
  const step = (width - 0.062) / n
  for (let row = 0; row < count; row++) {
    const y = 0.165 + row * 0.329
    k.box(x, y, z, width, 0.036, depth, cream)
    for (let i = 0; i < n; i++) {
      const u = x + step * (i - (n - 1) / 2)
      const index = (i * 3 + row * 5 + seed) % packs.length
      const ph = 0.213 + (index % 4) * 0.025
      k.box(u, y + ph / 2 + 0.018, z, step - 0.017, ph, depth - 0.064, packs[index])
      if ((i + row) % 2 === 0) k.box(u, y, z, 0.105, 0.049, depth + 0.008, '#f0cb63')
    }
  }
  for (let i = 0; i <= width + 0.001; i += width / Math.ceil(width / 1.24))
    k.box(x - width / 2 + i, h / 2, z, 0.024, h, depth, metal)
}

function longAisle(k: Kit, x: number, seed: number) {
  k.at(x, 0, -7.719, Math.PI / 2, () => rack(k, 0, 0, 8.19, 0.734, seed))
  // Compact spice jars on the near end of the two aisles.
  for (let i = 0; i < 5; i++) {
    const y = 0.165 + i * 0.329
    k.box(x, y, -3.502, 0.733, 0.042, 0.249, oak)
    for (let j = 0; j < 4; j++) {
      const u = x + (j - 1.5) * 0.17
      k.cyl(u, y + 0.131, -3.482, 0.072, 0.072, 0.22, packs[(seed + 2 * i + j) % 8], 8)
      k.cyl(u, y + 0.255, -3.482, 0.07, 0.07, 0.032, i % 2 ? green : '#9c3f28', 8)
      panel(k, u, y + 0.132, -3.409, 0.1, 0.085, cream)
    }
  }
  k.box(x, 1.804, -3.56, 0.755, 0.17, 0.174, green)
  k.sign(x, 1.804, -3.469, 0.705, 0.153, seed ? 'Groceries' : 'Spices', green, cream, 0, { border: false })
}

function fruit(k: Kit) {
  // The shop's photograph shows rows of pale baskets of fresh produce.
  const colours = ['#b13729', '#f39b28', '#8d9947', '#77923e', '#a25c39', '#d08039']
  k.box(0, 0.941, -0.193, 3.477, 1.882, 0.106, '#455443')
  k.box(0, 0.174, 0.123, 3.473, 0.348, 0.62, green)
  for (let i = 0; i < 3; i++) {
    const y = 0.419 + i * 0.47
    const z = 0.19 - i * 0.055
    k.box(0, y - 0.096, z, 3.49, 0.047, 0.634, metal)
    for (let j = 0; j < 6; j++) {
      const x = (j - 2.5) * 0.567
      k.box(x, y, z, 0.535, 0.176, 0.454, '#c29965')
      k.box(x, y + 0.071, z, 0.546, 0.039, 0.477, '#e2c697')
      k.box(x, y + 0.085, z, 0.502, 0.024, 0.424, '#6f5434')
      k.box(x, y - 0.043, z + 0.232, 0.158, 0.084, 0.012, cream)
      for (let n = 0; n < 7; n++) {
        const u = x + (n === 6 ? 0 : ((n % 3) - 1) * 0.157)
        k.ball(
          u,
          y + 0.131 + (n === 6 ? 0.092 : 0),
          z + (n === 6 ? 0 : n < 3 ? -0.094 : 0.091),
          0.081,
          0.09,
          0.082,
          colours[(j + 2 * i) % 6]
        )
      }
    }
  }
}

function service(k: Kit, x: number, w: number, title: string, tint: string) {
  k.at(x, 0, -13.712, 0, () => {
    k.box(0, 0.346, 0, w, 0.692, 0.864, green)
    k.box(0, 0.688, 0, w, 0.066, 0.891, metal)
    for (let i = 0; i < 5; i++) k.box(((i - 2) * w) / 5, 0.769, 0.11, w / 5 - 0.051, 0.118, 0.505, tint)
    panel(k, 0, 0.904, 0.439, w, 0.389, 'plateGlass:#a0c2be')
    for (const side of [-1, 1]) k.box(side * (w / 2 - 0.03), 0.889, 0.424, 0.046, 0.391, 0.043, metal)
    k.box(0, 1.109, 0, w, 0.058, 0.924, metal)
    k.box(0, 2.246, -1.913, w, 0.417, 0.102, green)
    k.sign(0, 2.246, -1.857, w - 0.169, 0.379, title, green, cream, 0, { border: false, height: 0.67 })
  })
}

// The yellow return of the posted plan surrounds the rice and spices.
// Keep the two long runs aligned with the right entry and the left exit.
export function alAminRoom(k: Kit) {
  const level = 0.12
  k.box(0, level - 0.09, -7.838, 11.092, 0.18, 16.079, '#ad9e89')
  k.box(0, 2.812, -7.84, 11.072, 0.108, 16.053, '#d8d6c5')
  for (const s of [-1, 1]) k.box(s * 5.465, 1.41, -7.945, 0.111, 2.82, 16.081, '#e4dec9')
  k.box(0, 1.414, -15.857, 11, 2.828, 0.109, '#ddd3b8')
  k.box(4.61, 1.414, -13.331, 0.094, 2.828, 5.31, '#ddd3b8', 0, 0.309)
  for (let i = 0; i < 12; i++) k.box(0, 2.748, -0.487 - i * 1.29, 10.82, 0.024, 0.03, '#968f7e')
  for (const x of [-3.7, -1.18, 1.18, 3.71]) {
    for (let i = 0; i < 5; i++) k.box(x, 2.718, -1.431 - i * 2.58, 0.355, 0.061, 1.154, 'light:#fff9e1')
  }
  k.at(0, level, 0, 0, () => {
    const tile = 0.567
    for (let j = 0; j < 28; j++) k.box(0, 0.001, -j * tile, 10.835, 0.004, 0.008, '#776e5d')
    for (let i = -9; i <= 9; i++) k.box(i * tile, 0.002, -7.865, 0.008, 0.004, 15.735, '#776e5d')
    for (const side of [-1, 1]) k.box(side * 1.157, 0.009, -0.544, 1.18, 0.017, 1.367, '#43463e')
    longAisle(k, 0, 0)
    longAisle(k, 2.369, 1)
    k.at(5.119, 0, -2.175, -Math.PI / 2, () => fruit(k))
    // Preserve the right-hand dairy run below the angled service wall.
    k.at(5.035, 0, -7.63, -Math.PI / 2, () => {
      rack(k, 0, 0, 6.217, 0.717, 6, 6)
      k.box(0, 2.166, 0, 6.242, 0.213, 0.748, green)
      for (let i = -2; i <= 2; i++) k.box(i * 1.538, 1.12, 0.369, 0.043, 1.916, 0.054, metal)
      k.sign(0, 2.163, 0.38, 1.386, 0.213, 'Dairy & milk', green, cream, 0, { border: false })
    })
    k.at(-5.081, 0, -7.307, Math.PI / 2, () => rack(k, 0, 0, 5.567, 0.565, 1, 6))
    for (const d of [4.719, 9.917]) rack(k, -3.45, -d, 2.75, 0.523, 3, 5)
    k.at(-2.142, 0, -7.21, Math.PI / 2, () => rack(k, 0, 0, 2.119, 0.564, 2, 4))
    for (let i = 0; i < 6; i++) {
      const x = -4.495 + (i % 3) * 0.414,
        z = -5.366 - Math.floor(i / 3) * 0.44
      k.cyl(x, 0.289, z, 0.19, 0.167, 0.578, '#d4bc91', 8)
      k.cyl(x, 0.576, z, 0.158, 0.158, 0.022, i % 2 ? '#ab7844' : '#e8d8af', 8)
    }
    service(k, -3.41, 3.02, 'Deli', '#be9955')
    service(k, -0.216, 3.129, 'Butchery', '#ad5146')
    service(k, 2.64, 2.433, 'Seafood', '#909c9c')
    // Till and customer-side shelf beside the left exit.
    k.box(-3.43, 0.451, -1.717, 2.81, 0.902, 0.739, green)
    k.box(-3.43, 0.927, -1.717, 2.9, 0.061, 0.807, oak)
    k.box(-2.43, 1.059, -1.641, 0.059, 0.241, 0.061, ink)
    k.box(-2.43, 1.276, -1.641, 0.474, 0.297, 0.074, ink, -0.205)
    k.box(-2.43, 1.285, -1.598, 0.425, 0.241, 0.014, '#77999e', -0.205)
    rack(k, -3.437, -2.198, 2.731, 0.211, 5, 2)
  })
}
