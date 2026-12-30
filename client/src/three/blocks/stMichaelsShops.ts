import type { Kit } from '../kit'
import { bistro, counter } from './displayJoinery'
import { marketRoom, pendant } from './marketHillRooms'

const oak = 'weatheredOak:#9c6c48',
  walnut = 'weatheredOak:#68442c',
  brass = 'metal:#b89959',
  dark = '#323534',
  cream = '#efe1c7',
  sides = [-1, 1]

// Floor levels meet the doors behind the colonnade. The side partitions
// follow the angle bisectors at the two bends in St Michael's Court.
// Depths and furniture on the far side of the window cases are estimates.
export function gails(k: Kit, w: number) {
  marketRoom(
    k,
    [
      [0.114, -0.46],
      [w - 0.054, -0.46],
      [w - 0.411, -5.23],
      [0.114, -5.23],
    ],
    1,
    2.62,
    '#dac6a7',
    'stone:#c3b59c'
  )
  const oxblood = '#813b33'
  for (const x of [w / 6, w / 2]) k.box(x, 0.006, -1.232, 1.933, 0.012, 1.014, '#493632')
  k.box(11.688, 1.842, -5.137, 5.432, 1.454, 0.042, 'brick:#b5825e')
  k.box(11.688, 1.235, -5.023, 5.451, 0.069, 0.257, oak)
  for (let i = 0; i < 7; i++) {
    const x = 9.449 + i * 0.748
    k.box(x, 1.427, -4.977, 0.189, 0.319, 0.159, i % 3 ? '#b78952' : cream)
    k.box(x, 1.582, -4.977, 0.209, 0.047, 0.092, walnut)
    k.box(x, 1.453, -4.893, 0.12, 0.065, 0.011, oxblood)
  }
  // Sourdough racks and baskets behind the existing front loaf display.
  k.box(3.292, 1.207, -5.041, 5.188, 2.407, 0.227, walnut)
  for (const y of [0.639, 1.037, 1.435, 1.833]) {
    k.box(3.292, y, -4.747, 5.188, 0.056, 0.406, oak)
    for (let j = 0; j < 10; j++) {
      const x = 1.007 + 0.507 * j
      k.cyl(x, y + 0.142, -4.711, 0.123, 0.115, 0.381, j % 3 ? '#c88641' : '#99551e', 8, 0, 0, Math.PI / 2)
      k.box(x, y + 0.214, -4.617, 0.183, 0.019, 0.024, '#ecc686', 0, 0, 0.187)
    }
  }
  for (const x of [0.719, 2.274, 4.302, 5.849]) k.box(x, 1.224, -4.706, 0.052, 2.396, 0.414, oak)
  k.box(7.442, 1.689, -5.101, 2.279, 1.085, 0.103, oxblood)
  k.sign(7.442, 1.688, -5.043, 1.873, 0.513, 'GAIL’S', 'transparent', cream, 0, {
    font: 'Arial',
    weight: 700,
    tracking: 0.114,
  })
  k.at(4.471, 0, -3.328, 0, () => counter(k, 6.014, oak, cream))
  // Glazed pastry counter with brass stiles and two trays.
  for (const x of [1.624, 4.987]) k.box(x, 1.199, -3.281, 0.032, 0.522, 0.46, brass)
  k.box(3.307, 1.199, -3.047, 3.347, 0.515, 0.009, 'plateGlass:#afc0bd')
  for (const y of [0.957, 1.201, 1.455]) {
    k.box(3.307, y, -3.281, 3.387, 0.027, 0.469, brass)
    if (y < 1.4)
      for (let i = 0; i < 8; i++) {
        const x = 1.887 + i * 0.407
        k.cyl(x, y + 0.079, -3.243, 0.132, 0.109, 0.127, y > 1 ? '#b5663c' : '#e5a456', 8)
        k.cyl(x, y + 0.151, -3.243, 0.097, 0.114, 0.028, i % 2 ? '#fae8c0' : '#663527', 8)
      }
  }
  for (const x of [2.041, 4.227, 6.412]) pendant(k, x, -3.321, 2.62, cream)
  k.box(11.694, 0.564, -4.851, 5.345, 1.123, 0.354, oxblood)
  k.box(11.694, 0.447, -4.483, 5.354, 0.158, 0.486, '#b4684c')
  for (const x of [9.873, 11.677, 13.488]) {
    k.at(x, 0, -2.809, 0, () => bistro(k, oak, oxblood))
    pendant(k, x, -2.809, 2.62, brass)
  }
}

// A low island with a raised necklace bust and ring pads inside the glass.
function jewellery(k: Kit, x: number, z: number, w: number, green: boolean) {
  const lining = green ? '#1d463d' : '#c8ac83',
    velvet = green ? cream : '#333335'
  k.box(x, 0.406, z, w - 0.121, 0.812, 0.692, walnut)
  k.box(x, 0.823, z, w, 0.077, 0.743, brass)
  k.box(x, 0.861, z, w - 0.066, 0.026, 0.704, lining)
  k.box(x, 1.098, z, w - 0.027, 0.454, 0.717, 'plateGlass:#c9c5b5')
  for (const s of sides)
    for (const t of sides) k.box(x + s * (w / 2 - 0.022), 1.093, z + t * 0.355, 0.029, 0.464, 0.028, brass)
  k.cyl(x, 1.044, z, 0.219, 0.139, 0.334, velvet, 9)
  k.cyl(x, 1.23, z, 0.115, 0.166, 0.063, velvet, 9)
  k.box(x, 1.045, z + 0.199, 0.051, 0.051, 0.025, brass, 0, 0, 0.785)
  for (const s of sides) {
    k.rod(x + s * 0.137, 1.21, z + 0.149, x, 1.064, z + 0.201, 0.009, brass, 5)
    for (let j = 0; j < 3; j++) {
      const u = x + s * (0.424 + j * 0.248)
      k.box(u, 0.919, z + 0.028, 0.19, 0.091, 0.214, velvet)
      k.cyl(u, 1.017, z + 0.063, 0.053, 0.053, 0.029, brass, 8, Math.PI / 2)
      k.cyl(u, 1.017, z + 0.082, 0.031, 0.031, 0.011, velvet, 8, Math.PI / 2)
    }
  }
}

export function mappin(k: Kit, w: number) {
  marketRoom(
    k,
    [
      [0.054, -0.46],
      [w - 0.04, -0.46],
      [w - 0.305, -5.23],
      [0.411, -5.23],
    ],
    1,
    2.62,
    '#dfd1b4',
    'honedStone:#c9bca6'
  )
  const green = '#244138'
  // Velvet seats face the consultation desk, clear of the centre aisle.
  k.box(5.388, 0.008, -1.204, 1.94, 0.016, 0.999, '#394a42')
  for (const s of sides) {
    const x = 5.384 + s * 1.253
    k.cyl(x, 0.217, -3.113, 0.144, 0.244, 0.431, brass, 8)
    k.cyl(x, 0.464, -3.113, 0.316, 0.295, 0.105, green, 10)
    k.box(x, 0.668, -2.871, 0.537, 0.45, 0.083, green, -0.129)
    k.box(x, 0.89, -2.841, 0.543, 0.022, 0.089, brass)
    const edge = 5.384 + s * 1.993
    k.box(edge, 1.31, -5.055, 0.053, 2.616, 0.054, brass)
    k.box(edge - s * 0.061, 1.37, -5.067, 0.029, 2.147, 0.046, '!#ffe0af')
  }
  k.box(5.384, 2.582, -2.647, 3.112, 0.068, 0.621, brass)
  k.box(5.384, 2.543, -2.647, 3.027, 0.014, 0.533, '!#fff1d2')
  k.box(5.384, 1.312, -5.128, 4.537, 2.61, 0.074, green)
  k.sign(5.384, 1.789, -5.078, 3.773, 0.353, 'MAPPIN & WEBB', 'transparent', cream, 0, {
    tracking: 0.128,
    weight: 500,
  })
  k.at(5.39, 0, -3.937, 0, () => counter(k, 3.153, walnut, cream))
  for (const [i, x] of [2.457, 8.369, 12.225].entries()) {
    const z = i === 2 ? -3.226 : -2.42
    jewellery(k, x, z, 2.324, i === 1)
    const backX = [1.78, 9.123, 12.225][i]
    k.box(backX, 1.186, -5.024, 2.466, 2.368, 0.242, walnut)
    for (const y of [0.494, 1.268, 2.042]) {
      k.box(backX, y, -4.751, 2.469, 0.054, 0.374, brass)
      k.box(backX, y - 0.039, -4.622, 2.346, 0.027, 0.067, '!#ffdfa5')
      if (y > 2) continue
      for (let j = -1; j <= 1; j++) {
        const u = backX + 0.723 * j
        k.box(u, y + 0.108, -4.75, 0.489, 0.167, 0.212, green)
        k.cyl(u, y + 0.352, -4.76, 0.199, 0.121, 0.344, cream, 8)
        for (const s of sides) k.rod(u + s * 0.124, y + 0.505, -4.623, u, y + 0.304, -4.586, 0.014, brass, 5)
      }
    }
    k.box(x, 2.563, z, 1.581, 0.082, 0.289, brass)
    k.box(x, 2.518, z, 1.527, 0.013, 0.239, '!#ffeecc')
  }
}

const coats = ['#384636', '#454443', '#765b3b', '#283039', '#545739', '#96836a']

function rail(k: Kit, w: number, seed: number) {
  const n = Math.floor(w / 0.209)
  for (const s of sides) k.box((s * w) / 2, 0.967, 0, 0.041, 1.934, 0.057, dark)
  k.box(0, 1.859, 0, w, 0.04, 0.059, brass)
  k.box(0, 1.943, 0, w + 0.059, 0.045, 0.546, oak)
  for (let j = 0; j < n; j++) {
    const x = ((j + 0.5) / n - 0.5) * w,
      tint = coats[(j + seed) % coats.length]
    k.box(x, 1.794, 0, 0.017, 0.131, 0.029, brass)
    k.box(x, 1.198, 0, 0.183, 1.101, 0.446, tint, 0, 0.039)
    k.box(x, 1.285, 0.229, 0.095, 0.756, 0.093, tint, 0, 0, 0.067)
    k.box(x, 1.716, 0.142, 0.172, 0.098, 0.204, '#493321')
  }
}

// Market Hill and the two Rose Crescent windows see the same room. The
// angled side follows the recessed stone return behind the corner pier.
export function barbour(k: Kit, w: number) {
  marketRoom(
    k,
    [
      [0.04, -0.46],
      [w, -0.46],
      [12.789, -0.681],
      [12.824, -1.206],
      [13.664, -8.093],
      [0.488, -8.093],
    ],
    4,
    2.858,
    '#d9c7a6',
    'weatheredOak:#997656'
  )
  k.box(w / 2, 0.007, -1.394, 2.023, 0.014, 1.23, '#3b3f2c')
  k.box(11.281, 0.007, -1.884, 1.949, 0.014, 1.168, '#3b3f2c')
  k.box(4.895, 1.415, -7.987, 4.062, 2.821, 0.086, walnut)
  k.sign(4.895, 1.968, -7.931, 3.095, 0.738, 'Barbour', 'transparent', cream)
  k.at(4.904, 0, -6.574, 0, () => counter(k, 3.846, walnut, oak))
  k.at(1.058, 0, -4.561, Math.PI / 2, () => rail(k, 4.838, 1))
  k.at(9.956, 0, -7.519, 0, () => rail(k, 4.858, 4))
  k.at(10.282, 0, -3.718, Math.PI / 2, () => rail(k, 2.821, 2))
  for (const x of [2.993, 7.729]) {
    k.box(x, 0.416, -3.59, 1.973, 0.832, 1.001, walnut)
    k.box(x, 0.85, -3.59, 2.107, 0.069, 1.116, oak)
    for (const s of sides)
      for (let i = -1; i <= 1; i++)
        for (let j = 0; j < 3; j++)
          k.box(
            x + i * 0.623,
            0.926 + j * 0.084,
            -3.59 + s * 0.247,
            0.515 - j * 0.021,
            0.082,
            0.4,
            coats[(i + 2 + j + s) % coats.length]
          )
    pendant(k, x, -3.59, 2.858, '#455441')
  }
  for (const x of [1.927, 5.042, 8.128, 11.699]) {
    k.box(x, 2.831, -4.345, 0.089, 0.05, 5.646, dark)
    for (const z of [-1.573, -4.348, -7.011]) k.cyl(x, 2.76, z, 0.064, 0.086, 0.127, '!#ffe4b2', 7)
  }
}
