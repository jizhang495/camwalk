import type { Kit } from '../kit'
import { archLine, plate, ribbon, type Arch, type Pt } from './bodleyMasonry'
import { sheet } from './placeParts'

// Thomas H. Lyon's five-bay arcades and barrel vault, NHLE 1245573.
// REACH Ely, pp. 7 and 10, shows the cleared floor, balcony, rigging,
// pulpit and runner. Fittings are seen through the tall metal lights.
const plaster = 'render:#e5d1b3'
const stone = 'portland:#c9b698'
const chalk = 'portland:#efdfc3'
const walnut = 'weatheredOak:#804a2a'
const warm = 'weatheredOak:#a3643b'
const brass = 'metal:#cb995a'
const iron = 'metal:#57554e'
const sky = 'metal:#9da5a7'
const start = 4.08
const span = 5.28
const ends = [...Array.from({ length: 7 }, (_, i) => start + i * span), 40.08]

// The ribs and capitals share a spring line. Behind the mouldings, each
// soffit returns the thickness of the arch to the aisle side.
function arcade(k: Kit) {
  for (const sign of [-1, 1]) {
    const x = sign * 4.325
    k.at(x, 0, 0, Math.PI / 2, () => {
      for (let i = 0; i < 5; i++) {
        const a = ends[i],
          b = ends[i + 1]
        const arch: Arch = { x: (a + b) / 2, w: span - 0.69, sill: 0.01, spring: 4.522, apex: 6.817 }
        const edge = archLine(arch)
        const wall: Pt[] = [[a, arch.spring], [a, 9.218], [b, 9.218], [b, arch.spring], ...edge]
        for (const s of [-1, 1]) {
          plate(k, wall, [], s * 0.193, plaster)
          const low = s * 0.206
          ribbon(k, archLine(arch, 0.17), 0.112, low - 0.044, low + 0.044, stone)
        }
        ribbon(k, archLine(arch, 0.055), 0.123, -0.222, 0.222, chalk)
      }
    })
    for (const z of ends.slice(0, 6)) {
      const wide = z === ends[5] ? 0.894 : 0.721
      k.box(x, 2.288, -z, 0.531, 4.588, wide, plaster)
      k.box(x, 2.362, -z, 0.88, 4.738, wide * 0.598, plaster)
      k.box(x, 0.272, -z, 0.996, 0.378, wide + 0.132, stone)
      k.box(x, 0.47, -z, 1.02, 0.074, wide + 0.157, chalk)
      k.box(x, 4.483, -z, 0.904, 0.192, wide + 0.116, stone)
      k.box(x, 4.576, -z, 0.983, 0.085, wide + 0.174, chalk)
      k.box(x - sign * 0.261, 6.654, -z, 0.265, 4.131, 0.366, plaster)
      k.box(x - sign * 0.284, 8.445, -z, 0.325, 0.192, 0.532, stone)
    }
    for (const [y, h] of [
      [8.51, 0.144],
      [8.628, 0.059],
    ]) {
      k.box(x - sign * 0.238, y, -20.331, 0.249, h, 39.972, chalk)
    }
    k.box(sign * 6.71, 8.22, -17.17, 3.78, 0.151, 26.41, plaster)
    for (let i = 0; i < 5; i++) {
      const z = ends[i] + 0.5 * span
      k.rod(sign * 4.075, 7.512, -z, sign * 3.361, 7.512, -z, 0.025, brass, 6)
      k.rod(sign * 3.361, 7.512, -z, sign * 3.361, 5.808, -z, 0.016, iron, 5)
      k.cyl(sign * 3.361, 5.719, -z, 0.06, 0.2, 0.235, '#f1e2b1', 8)
      k.cyl(sign * 3.361, 5.584, -z, 0.143, 0.102, 0.081, '#fff8db', 8)
    }
  }
}

function vault(k: Kit) {
  const roof: Arch = { x: 0, w: 8.386, sill: 0, spring: 8.58, apex: 12.773 }
  const rim = archLine(roof, 0, 12)
  for (let i = 1; i < rim.length; i++) {
    const [a, b] = rim[i - 1],
      [c, d] = rim[i]
    sheet(
      k,
      [
        [a, b, -0.24],
        [c, d, -0.24],
        [c, d, -40.399],
        [a, b, -40.399],
      ],
      i % 4 ? 'plaster:#dcbd95' : 'plaster:#d9b58a'
    )
  }
  for (const z of ends) {
    const width = z === ends[5] ? 0.33 : 0.157
    ribbon(k, rim, width, -z - 0.131, -z + 0.131, stone)
    if (z === ends[5])
      for (const s of [-1, 1]) ribbon(k, rim, 0.176, -z + s * 0.202 - 0.063, -z + s * 0.202 + 0.063, chalk)
  }
  for (const s of [-1, 1]) k.box(s * 4.202, 8.536, -20, 0.484, 0.215, 39.6, stone)
}

function floor(k: Kit) {
  k.box(0, 0.057, -18.095, 17.25, 0.131, 35.953, 'weatheredOak:#935c36')
  // Alternating wood blocks. Keep the joints visible in the long views.
  for (let i = 0; i < 24; i++) {
    for (let j = i % 2; j < 56; j += 2) {
      const x = (i - 12) * 0.677,
        z = -2 - j * 0.548
      sheet(
        k,
        [
          [x, 0.126, z],
          [x + 0.677, 0.126, z],
          [x + 0.677, 0.126, z - 0.548],
          [x, 0.126, z - 0.548],
        ],
        'weatheredOak:#ae7747'
      )
    }
  }
  k.box(0, 0.137, -16.484, 1.39, 0.019, 26.64, '#2c8795')
  for (let i = 0; i < 3; i++)
    k.box(0, 0.216 + i * 0.151, -34.901 - i * 0.163, 8.698, 0.162, 10.858 - i * 0.326, 'portland:#cab191')
  k.box(0, 0.616, -37.923, 8.76, 0.195, 4.982, stone)
}

function balcony(k: Kit) {
  // Separate the gallery and front rooms below it from the open nave.
  k.box(0, 4.282, -2.28, 8.71, 0.316, 4.22, stone)
  k.box(0, 2.116, -3.751, 8.49, 4.112, 0.109, walnut)
  for (let i = -4; i <= 4; i++) {
    const x = i * 0.93
    if (i === 0) {
      k.box(x, 2.233, -3.836, 0.817, 3.747, 0.041, 'glass:#c1ad84')
      for (const y of [1.1, 1.94, 2.78, 3.62]) k.box(x, y, -3.861, 0.836, 0.039, 0.027, warm)
    } else k.box(x, 2.119, -3.821, 0.894, 4.022, 0.079, warm)
    k.box(x, 4.948, -4.36, 0.857, 0.781, 0.081, 'render:#d6cbb6')
    k.box(x + 0.441, 4.948, -4.39, 0.074, 0.806, 0.141, chalk)
  }
  k.box(0, 4.94, -4.242, 8.63, 0.832, 0.159, plaster)
  for (const y of [4.502, 5.382]) k.box(0, y, -4.33, 8.747, 0.137, 0.268, chalk)
  k.cyl(0, 4.952, -4.471, 0.317, 0.317, 0.088, brass, 12, Math.PI / 2)
  k.cyl(0, 4.952, -4.528, 0.289, 0.289, 0.047, chalk, 12, Math.PI / 2)
  k.box(0, 4.952, -4.567, 0.576, 0.094, 0.037, '#a3342a')
  k.box(0, 4.952, -4.57, 0.104, 0.576, 0.036, '#a3342a')
}

// Aluminium lattice in the north aisle, with a hanging line and silks.
function rig(k: Kit) {
  const left = -7.82,
    right = -5.34
  for (const z of [-12.38, -19.28]) {
    for (const x of [left, right]) {
      for (const a of [-0.147, 0.147]) k.rod(x + a, 0.13, z, x + a, 6.482, z, 0.026, sky, 5)
      for (let i = 0; i < 15; i++) {
        const a = i % 2 ? 0.147 : -0.147,
          h = 0.175 + i * 0.416
        k.rod(x + a, h, z, x - a, h + 0.416, z, 0.016, sky, 4)
      }
    }
    for (const y of [6.11, 6.475]) k.rod(left, y, z, right, y, z, 0.039, sky, 5)
    for (let i = 0; i < 6; i++) {
      const y = i % 2 ? 6.11 : 6.475,
        x = left + i * 0.413
      k.rod(x, y, z, x + 0.413, 12.585 - y, z, 0.016, sky, 4)
    }
  }
  for (const x of [left, right, -6.511])
    for (const y of [6.11, 6.475]) k.rod(x, y, -12.38, x, y, -19.28, 0.031, sky, 6)
  for (const x of [-6.89, -6.81]) {
    k.rod(-6.51, 6.18, -15.032, x, 3.083, -15.031, 0.063, '#ba4231', 6)
    k.rod(x, 3.083, -15.031, x - 0.057, 1.084, -14.957, 0.089, '#b73e27', 7)
  }
  k.box(-6.213, 0.348, -15.058, 3.019, 0.425, 3.211, '#2f5690')
}

function chancel(k: Kit) {
  k.box(0, 4.552, -40.064, 5.033, 7.824, 0.352, 'portland:#eadcba')
  for (let i = -3; i <= 3; i++) k.box(i * 0.683, 4.552, -39.839, 0.637, 7.732, 0.099, chalk)
  k.box(0, 1.178, -38.824, 3.249, 0.947, 1.177, stone)
  k.box(0, 1.701, -38.824, 3.379, 0.137, 1.233, chalk)
  k.cyl(0, 3.082, -39.724, 0.57, 0.57, 0.128, brass, 16, Math.PI / 2)
  k.cyl(0, 3.082, -39.647, 0.514, 0.514, 0.047, '#477887', 16, Math.PI / 2)
  k.box(0, 3.082, -39.611, 0.076, 0.779, 0.045, brass)
  k.box(0, 3.216, -39.611, 0.467, 0.067, 0.048, brass)
  for (const s of [-1, 1]) {
    k.box(3.145 * s, 1.811, -38.72, 1.062, 2.34, 0.146, walnut)
    k.box(3.145 * s, 1.197, -38.391, 1.074, 0.153, 0.645, warm)
    k.box(3.145 * s, 2.112, -38.61, 0.745, 1.103, 0.089, '#904127')
    for (const dx of [-0.397, 0.397]) k.box(3.145 * s + dx, 0.918, -38.129, 0.088, 0.511, 0.089, walnut)
  }
  k.cyl(-3.388, 0.768, -25.122, 0.807, 0.634, 1.274, stone, 8)
  k.cyl(-3.388, 1.746, -25.122, 0.879, 0.847, 1.119, walnut, 8)
  k.cyl(-3.388, 2.337, -25.122, 0.946, 0.939, 0.093, warm, 8)
  for (let i = 0; i < 8; i++)
    k.at(-3.388, 1.767, -25.122, (Math.PI * (i + 0.5)) / 4, () => {
      k.box(0, 0, 0.798, 0.534, 0.949, 0.074, warm)
      k.cyl(0, 0.157, 0.852, 0.118, 0.118, 0.044, brass, 8, Math.PI / 2)
    })
}

export function stGeorgeNave(k: Kit) {
  floor(k)
  arcade(k)
  vault(k)
  balcony(k)
  chancel(k)
  rig(k)
}
