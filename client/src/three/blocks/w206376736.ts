import type { Kit } from '../kit'
import { yawOf } from '../roadPlan'
import { panel } from './botolphMasonry'
import type { BuildingDetail } from './types'
import { door, gutter, range } from './westRoadVillas'

// South edge of K Lawn. The dated overhead view separates a pair of long
// narrow roofs in the trees from the broader pale roof by Newnham Cottage.
// https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/19/172700/262306
// https://www.cai.cam.ac.uk/sites/default/files/harvey-court-map.pdf
const stock = 'stock:#bfae92',
  cap = 'stone:#b1a891',
  steel = 'metal:#5f6968'
const shade = '#373e39',
  timber = '#766751',
  roof = 'metal:#b2b6a9'
const turn = Math.PI / 2

function grille(k: Kit, x: number, y: number, w: number) {
  k.box(x, y, 0.022, w, 0.587, 0.089, steel)
  panel(k, x, y, 0.074, w - 0.078, 0.476, 'grate:#2c3737')
  for (let n = -2; n <= 2; n++) panel(k, x, y + n * 0.093, 0.093, w - 0.083, 0.033, '#838b82')
}

function folding(k: Kit, x: number, base: number) {
  const h = 2.41
  k.box(x, base + h / 2, 0.018, 2.887, h + 0.138, 0.073, '#393e37')
  for (const s of [-1, 1]) {
    const u = x + s * 0.691
    k.box(u, base + h / 2, 0.067, 1.351, h, 0.053, '#596359')
    for (let i = -3; i <= 3; i++) panel(k, u + i * 0.18, base + h / 2, 0.099, 0.031, h, '#3d483f')
    k.box(x + s * 0.109, base + 1.202, 0.129, 0.043, 0.323, 0.074, 'metal:#bfc1ab')
    for (const y of [base + 0.347, base + 2.061]) k.box(u, y, 0.111, 1.341, 0.069, 0.051, '#68726a')
  }
  k.box(x, base + h + 0.143, 0.061, 3.124, 0.176, 0.146, cap)
  k.box(x, base - 0.091, 0.07, 3.011, 0.203, 0.208, cap)
}

function east(k: Kit) {
  // Keep the north-west corner return where the taller section steps
  // into the lawn. The lower pair of roofs end against its west wall.
  range(k, 17.194, -8.614, 29.257, 0, 3.566, stock)
  k.box(23.219, 3.586, -4.307, 12.233, 0.131, 8.784, roof)
  for (const s of [-1, 1]) {
    k.box(23.219, 3.655, -4.307 + s * 4.371, 12.228, 0.159, 0.117, steel)
    k.box(23.219 + s * 6.049, 3.655, -4.307, 0.12, 0.159, 8.681, steel)
  }
  for (const x of [17.427, 29.022]) k.box(x, 1.429, 0.068, 0.104, 4.221, 0.124, gutter)
  folding(k, 19.525, -0.176)
  folding(k, 23.133, -0.311)
  door(k, 27.241, -0.42, 1.192, '#526359')
  grille(k, 27.241, 2.71, 1.798)
  k.at(29.257, 0, -8.614, Math.PI, () => {
    k.box(6.019, -0.054, 0.027, 12.055, 0.885, 0.098, 'stock:#94856f')
    for (const x of [1.653, 4.176, 9.786]) grille(k, x, 2.524, 1.619)
    for (const x of [0.284, 6.032, 11.782]) k.box(x, 1.401, 0.028, 0.268, 4.066, 0.22, stock)
    k.box(6.031, 3.257, 0.066, 12.016, 0.123, 0.152, cap)
  })
  k.at(29.257, 0, -4.31, turn, () => {
    door(k, -1.986, -0.548, 1.021, '#626955')
    grille(k, 1.923, 2.178, 1.994)
    panel(k, 1.902, -0.06, 0.02, 1.092, 0.302, 'grate:#72685a')
  })
}

// The college plan places cycle parking here. Keep a deep shaded backing
// behind the metal uprights rather than promising a route into this solid.
function run(k: Kit) {
  const length = 17.194,
    spacing = length / 6
  range(k, 0, -6.267, length, -0.219, 2.216, shade)
  for (const side of [-1, 1]) {
    const z = -3.134 + side * 1.641
    k.box(length / 2, 2.612, z, length + 0.184, 0.118, 3.376, side > 0 ? steel : 'metal:#899493', side * 0.151)
    k.box(length / 2, 2.356, z + side * 1.628, length + 0.173, 0.159, 0.102, gutter)
    for (let i = 0; i <= 6; i++) k.box(i * spacing, 2.681, z, 0.068, 0.047, 3.324, steel, side * 0.151)
  }
  k.box(length / 2, 2.845, -3.134, length + 0.16, 0.101, 0.257, steel)
  k.box(length / 2, 2.16, -0.018, length, 0.209, 0.11, steel)
  k.box(length / 2, 0.029, -0.072, length, 0.576, 0.265, cap)
  for (let n = 0; n <= 6; n++) {
    const u = n * spacing
    k.box(u, 1.151, -0.032, 0.136, 2.374, 0.136, steel)
    if (n === 6) break
    const centre = u + spacing / 2
    panel(k, centre, 1.189, -0.188, spacing - 0.142, 1.726, 'grate:#444b46', 0.73, 0.34)
    k.box(centre, 0.627, -0.117, spacing, 0.069, 0.071, steel)
    for (const dx of [-0.894, 0, 0.894]) {
      for (const s of [-1, 1]) panel(k, centre + dx + 0.243 * s, 0.723, -0.08, 0.041, 0.829, '#92998d')
      panel(k, centre + dx, 1.139, -0.079, 0.51, 0.038, '#92998d')
    }
  }
  k.at(length, 0, -6.267, Math.PI, () => {
    k.box(length / 2, 0.439, 0.058, length, 1.297, 0.147, stock)
    k.box(length / 2, 1.118, 0.069, length + 0.044, 0.077, 0.21, cap)
    for (let i = 0; i <= 6; i++) {
      const u = i * spacing
      k.box(u, 1.139, 0.103, 0.133, 2.462, 0.146, steel)
      if (i === 6) break
      for (let j = 1; j < 12; j++)
        panel(k, u + (j * spacing) / 12, 1.677, 0.08, 0.187, 1.041, j % 3 ? timber : '#80725d')
    }
    k.box(length / 2, 2.236, 0.092, length, 0.082, 0.096, steel)
  })
  k.at(0, 0, -6.267, -turn, () => {
    panel(k, 3.121, 1.116, 0.018, 6.243, 2.242, stock)
    k.tri([0, 2.227, 0.02], [6.264, 2.227, 0.02], [3.133, 2.851, 0.02], timber)
    grille(k, 3.139, 1.741, 1.872)
  })
}

export default {
  id: 'w206376736',
  name: 'K Lawn south range',
  view: [-410, 160, -404, 177, 2.351],
  wall: stock,
  roof,
  eaves: 3.6,
  roofRise: 0,
  mass(k, b) {
    const a = b.points[1]
    k.at(a[0], 0, a[1], yawOf(a, b.points[2]), () => {
      run(k)
      east(k)
    })
    return true
  },
} satisfies BuildingDetail
