import type { Kit } from '../kit'
import { inscription } from '../regional/millLettering'

const oak = 'weatheredOak:#ae7848'
const dark = 'weatheredOak:#694930'
const iron = 'enamel:#302724'
const amber = 'metal:#bd9153'
const steel = 'metal:#afb2ae'
const seat = '#263b33'
const sides = [-1, 1]

function lamp(k: Kit, x: number, z: number) {
  k.box(x, 2.308, z, 0.018, 0.604, 0.018, iron)
  k.cyl(x, 2.012, z, 0.055, 0.218, 0.103, amber, 10)
  k.cyl(x, 1.928, z, 0.062, 0.054, 0.105, 'light:#ffc568', 8)
}

function table(k: Kit, x: number, z: number, width: number) {
  k.box(x, 0.748, z, width, 0.075, 0.769, oak)
  for (const s of sides) {
    k.box(x + s * width * 0.36, 0.361, z, 0.082, 0.722, 0.083, iron)
    k.box(x + s * width * 0.36, 0.028, z, 0.13, 0.056, 0.62, iron)
  }
  k.box(x + width * 0.28, 0.893, z - 0.133, 0.168, 0.219, 0.043, '#ede2c4')
  k.box(x + width * 0.28, 0.901, z - 0.108, 0.146, 0.207, 0.012, '#586839')
  lamp(k, x, z)
}

function bench(k: Kit, x: number, z: number, width: number, colour = seat) {
  k.box(x, 0.235, z, width, 0.464, 0.523, dark)
  k.box(x, 0.473, z, width, 0.136, 0.566, colour)
  k.box(x, 0.76, z - 0.239, width, 0.694, 0.144, colour, -0.105)
  const n = Math.round(width / 0.168)
  for (let i = 0; i < n; i++)
    k.box(x + width * ((i + 0.5) / n - 0.5), 0.775, z - 0.17, 0.022, 0.606, 0.014, colour, -0.105)
}

function stool(k: Kit, x: number, z: number) {
  k.cyl(x, 0.727, z, 0.189, 0.189, 0.069, oak, 9)
  for (const s of sides) {
    k.box(x + s * 0.124, 0.35, z, 0.053, 0.712, 0.28, dark, 0, 0, s * 0.125)
  }
  k.box(x, 0.24, z, 0.314, 0.036, 0.31, iron)
}

// Three vessels in the deeper west wing behind the glazed brewery screen.
function brewery(k: Kit) {
  k.box(5.36, 1.305, -9.36, 5.84, 2.63, 0.156, 'brick:#ae7961')
  for (const x of [2.49, 8.23]) k.box(x, 1.305, -7.905, 0.144, 2.63, 2.93, iron)
  for (const [x, z] of [
    [3.48, -8.24],
    [5.3, -7.4],
    [7.07, -8.24],
  ]) {
    k.cyl(x, 1.368, z, 0.694, 0.694, 1.706, steel, 14)
    k.cyl(x, 2.345, z, 0.162, 0.694, 0.276, steel, 14)
    k.cyl(x, 0.375, z, 0.694, 0.197, 0.29, steel, 14)
    for (const y of [0.614, 1.774, 2.209]) k.cyl(x, y, z, 0.715, 0.715, 0.057, iron, 14)
    for (const s of sides) k.box(x + s * 0.437, 0.255, z, 0.084, 0.521, 0.086, steel)
    k.rod(x, 2.411, z, x, 2.411, z + 0.794, 0.047, amber)
    k.rod(x, 2.411, z + 0.794, x, 0.44, z + 0.794, 0.047, amber)
  }
  k.box(5.36, 1.313, -6.46, 5.691, 2.605, 0.014, 'plateGlass:#9aafb2')
  for (const x of [2.55, 4.39, 6.33, 8.17]) k.box(x, 1.312, -6.46, 0.079, 2.62, 0.075, iron)
  k.box(5.36, 0.193, -6.46, 5.781, 0.386, 0.111, dark)
}

function bar(k: Kit) {
  k.box(11.58, 0.498, -5.27, 6.072, 0.995, 0.645, dark)
  k.box(11.58, 1.036, -5.27, 6.29, 0.101, 0.868, oak)
  for (let i = 0; i < 5; i++) k.box(11.58, 0.129 + i * 0.188, -4.94, 6.069, 0.017, 0.012, '#462e24')
  for (const x of [8.56, 14.61]) {
    k.box(x, 0.503, -5.827, 0.249, 1.007, 1.566, dark)
    k.box(x, 1.036, -5.986, 0.338, 0.101, 0.642, oak)
  }
  k.box(11.57, 1.315, -7.111, 6.22, 2.633, 0.34, '#432d24')
  const tint = ['#6e4525', '#8a5931', '#485735', '#9f663a', '#4c3832']
  for (const y of [1, 1.405]) {
    k.box(11.57, y, -6.898, 6.113, 0.062, 0.351, oak)
    for (let i = 0; i < 31; i++) {
      const x = 8.771 + i * 0.187
      const colour = tint[(i + (y > 1 ? 2 : 0)) % 5]
      k.box(x, y + 0.148, -6.81, 0.113, 0.246, 0.112, colour)
      k.box(x, y + 0.311, -6.81, 0.047, 0.096, 0.043, colour)
      if (i % 3) k.box(x, y + 0.142, -6.751, 0.099, 0.097, 0.01, '#e1bf89')
    }
  }
  for (const [i, line] of ['CASK ALE', 'KING STREET', 'KEG BEER'].entries()) {
    const x = 9.511 + i * 2.077
    k.box(x, 2.192, -6.815, 2.027, 0.734, 0.113, iron)
    inscription(k, x, 2.294, -6.751, 0.176, line, '#f4e6c8')
    for (const y of [2.118, 2.023]) k.box(x, y, -6.75, 1.553, 0.015, 0.02, '#b6a997')
    lamp(k, x, -5.109)
  }
  for (let i = 0; i < 12; i++) {
    const x = 9.176 + i * 0.419
    const c = i < 4 ? iron : amber
    k.cyl(x, 1.303, -5.228, 0.038, 0.057, 0.448, c, 7)
    k.cyl(x, 1.421, -5.164, 0.092, 0.092, 0.068, i % 3 ? '#e8cd8b' : '#9c4237', 10, Math.PI / 2)
    k.rod(x, 1.278, -5.224, x, 1.24, -5.046, 0.024, steel, 6)
  }
}

// The plan is fitted to the mapped footprint. Depth is reduced behind
// the bar so the kitchen pass and backbar stay within the rear party wall.
export function taproom(k: Kit, w: number) {
  k.box(w / 2, 0.025, -3.718, w, 0.25, 7.436, 'weatheredOak:#886447')
  k.box(5.36, 0.025, -8.433, 5.82, 0.25, 1.995, iron)
  k.box(w / 2, 2.821, -3.718, w, 0.122, 7.436, '#814e3d')
  k.box(5.36, 2.821, -8.433, 5.82, 0.122, 1.995, '#50362a')
  k.at(0, 0.15, 0, 0, () => {
    k.box(1.269, 1.3, -6.49, 2.478, 2.63, 0.157, 'plaster:#f3d9ad')
    k.box(0.111, 1.3, -5.729, 0.124, 2.63, 1.531, dark)
    k.box(15.323, 1.3, -7.344, 14.291, 2.63, 0.142, 'plaster:#f3d9ad')
    k.box(w - 0.293, 1.3, -3.709, 0.152, 2.626, 7.389, dark)
    brewery(k)
    bar(k)
    for (const x of [4.56, 9.1, 13.64, 18.18]) k.box(x, 2.491, -3.562, 0.2, 0.26, 7.127, '#653c30')
    for (const z of [-2.31, -4.14]) k.rod(0.21, 2.412, z, w - 0.27, 2.412, z, 0.051, '#90604d')
    // Drinks shelves wrapping the two posts in front of the bar.
    for (const x of [9.1, 13.64]) {
      k.box(x, 1.307, -3.602, 0.406, 2.614, 0.438, '#863e26')
      k.box(x, 1.043, -3.602, 1.313, 0.089, 1.223, oak)
      for (const s of sides) stool(k, x + 0.797 * s, -3.579)
    }
    k.at(0.44, 0, -3.634, Math.PI / 2, () => bench(k, 0, 0, 2.031))
    k.at(1.331, 0, -3.661, Math.PI / 2, () => table(k, 0, 0, 0.861))
    k.at(3.539, 0, -0.42, Math.PI, () => bench(k, 0, 0, 1.72))
    table(k, 3.535, -1.264, 1.082)
    table(k, 5.624, -3.74, 2.015)
    for (const x of [5.084, 6.161]) for (const z of [-3.056, -4.424]) stool(k, x, z)
    // Tan leather booths facing each other across the King Street windows.
    for (const x of [14.887, 16.982, 19.073, 21.164]) {
      for (const s of sides)
        k.at(x + s * 0.739, 0, -1.052, (-s * Math.PI) / 2, () => {
          bench(k, 0, 0, 1.691, '#ad6039')
          k.rod(-0.782, 1.164, -0.235, 0.782, 1.164, -0.235, 0.022, steel)
          for (const end of sides) k.box(end * 0.773, 1.067, -0.235, 0.04, 0.205, 0.041, steel)
        })
      k.box(x, 0.737, -1.052, 0.806, 0.087, 1.39, oak)
      k.box(x, 0.356, -1.052, 0.098, 0.713, 0.777, iron)
      lamp(k, x, -1.052)
    }
    // Dining area, serving hatch and the gallery of prints on the end wall.
    k.box(17.14, 1.299, -6.49, 4.188, 2.616, 0.25, dark)
    k.box(17.14, 1.562, -6.34, 3.517, 1.062, 0.08, '#3d2e29')
    k.box(17.14, 1.037, -6.12, 3.814, 0.102, 0.65, oak)
    for (const x of [16.153, 18.303, 20.832]) {
      bench(k, x, -5.441, 2.043, x < 20 ? '#753b2a' : seat)
      table(k, x, -4.56, 1.364)
      stool(k, x, -3.89)
    }
    for (let i = 0; i < 7; i++) {
      const z = -2.46 - i * 0.638
      const y = 1.709 + Math.sin(i * 4) * 0.239
      k.box(w - 0.388, y, z, 0.065, 0.802, 0.516, iron)
      k.box(w - 0.427, y, z, 0.021, 0.733, 0.451, '#ecd9b6')
      k.box(w - 0.443, y, z, 0.016, 0.57, 0.359, i % 2 ? '#9d493d' : '#455458')
    }
  })
}
