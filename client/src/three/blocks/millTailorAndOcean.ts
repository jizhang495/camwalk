import type { Kit } from '../kit'
import { panel } from '../wallPanel'
import { counter, lining, shelves } from './displayJoinery'

// Nos. 56A and 58, Mill Road. Keep the existing doors and parade joinery.
// Fittings are estimates within the mapped plots. No. 58 spans both bays.
const brass = 'metal:#bc9957'
const dark = '#29282a'
const ivory = '#ede7d7'
const oak = '#906042'

function suit(k: Kit, cloth: string, tie: string) {
  k.cyl(0, 0.025, 0, 0.181, 0.203, 0.05, dark, 10)
  k.cyl(0, 0.47, 0, 0.023, 0.031, 0.847, brass, 6)
  k.box(0, 1.183, 0, 0.402, 0.642, 0.211, cloth)
  k.box(0, 1.479, 0, 0.47, 0.115, 0.22, cloth)
  k.cyl(0, 1.564, 0, 0.083, 0.095, 0.116, '#dfccb0', 10)
  k.cyl(0, 1.638, 0, 0.061, 0.095, 0.032, brass, 8)
  k.ball(0, 1.679, 0, 0.031, 0.046, 0.031, brass)
  k.tri([-0.136, 1.538, 0.115], [0, 1.194, 0.115], [0.136, 1.538, 0.115], ivory)
  k.tri([-0.043, 1.515, 0.124], [0, 1.194, 0.124], [0.043, 1.515, 0.124], tie)
  for (const s of [-1, 1]) {
    k.box(s * 0.237, 1.203, 0.002, 0.096, 0.623, 0.187, cloth, 0, 0, s * 0.087)
    k.box(s * 0.265, 0.906, 0.003, 0.087, 0.069, 0.177, ivory, 0, 0, s * 0.087)
    k.tri([s * 0.095, 1.567, 0.128], [s * 0.19, 1.423, 0.128], [0, 1.142, 0.128], dark)
    panel(k, s * 0.126, 1.034, 0.109, 0.11, 0.025, dark)
  }
  for (const y of [1.043, 1.123]) k.cyl(0, y, 0.119, 0.013, 0.013, 0.018, brass, 6, Math.PI / 2)
  panel(k, 0.154, 1.352, 0.118, 0.063, 0.026, ivory)
}

// https://www.openstreetmap.org/node/14417237509
export function millTailor(k: Kit, w: number, h: number) {
  k.sign(0, h + 0.32, 0.31, 2.83, 0.39, 'MILL TAILOR', 'transparent', '#f6dfad', 0, {
    font: 'Georgia,serif',
    tracking: 0.12,
    border: false,
  })
  lining(k, w - 0.389, h + 0.073, 5.739, '#cebca1', '#785542')
  // Dressed tailor's dummies in the two panes beside the green door.
  k.box(-0.62, 0.17, -0.493, 2.853, 0.34, 0.741, oak)
  k.box(-0.62, 0.361, -0.493, 2.915, 0.042, 0.782, '#c19a72')
  k.at(-1.458, 0.382, -0.49, 0.32, () => suit(k, '#39475c', '#9b463e'))
  k.at(0.198, 0.382, -0.467, -0.22, () => suit(k, '#795849', '#2e524b'))
  // Rolled suitings under a timber rail.
  k.at(-1.973, 0, -2.672, Math.PI / 2, () => {
    for (const y of [0.153, 1.684, 2.149]) k.box(0, y, 0, 2.585, 0.047, 0.438, oak)
    for (const s of [-1, 1]) k.box(s * 1.295, 1.074, 0, 0.04, 2.149, 0.439, oak)
    for (let i = -5; i <= 5; i++) {
      const u = i * 0.219
      const height = 1.224 + ((i + 5) % 3) * 0.104
      const colour = ['#493c35', '#303c54', '#b19d7f', '#51685f', '#8e454a'][(i + 5) % 5]
      k.cyl(u, 0.176 + height / 2, 0, 0.099, 0.099, height, colour, 8)
      panel(k, u, 1.31, 0.105, 0.116, 0.062, ivory)
    }
  })
  k.at(-0.245, 0, -3.256, 0, () => {
    counter(k, 2.21, '#33564d', '#ad8152')
    k.box(-0.493, 0.946, 0.074, 0.971, 0.011, 0.091, '#eac671')
    for (let i = 0; i < 14; i++) k.box(-0.938 + i * 0.067, 0.953, 0.078, 0.008, 0.004, 0.052, dark)
  })
  // Lit workbench with a sewing machine, flywheel, needle and thread spools.
  k.at(0.355, 0, -5.243, 0, () => {
    k.box(0, 0.798, 0, 2.984, 0.074, 0.775, oak)
    for (const s of [-1, 1]) k.box(s * 1.336, 0.38, 0, 0.076, 0.76, 0.616, dark)
    k.box(0, 0.879, 0, 0.786, 0.089, 0.346, ivory)
    k.box(0.235, 1.094, 0, 0.209, 0.359, 0.259, ivory)
    k.box(0, 1.299, 0, 0.654, 0.168, 0.249, ivory)
    k.box(-0.237, 1.168, 0, 0.148, 0.207, 0.188, ivory)
    k.box(-0.237, 0.998, 0, 0.016, 0.141, 0.017, dark)
    k.cyl(0.371, 1.28, 0, 0.128, 0.128, 0.079, dark, 10, 0, 0, Math.PI / 2)
    for (const [i, colour] of ['#a94c3b', '#e4b45e', '#30465c', '#785b48'].entries())
      k.cyl(-0.61 - i * 0.176, 0.945, 0, 0.052, 0.068, 0.22, colour, 8)
    k.box(0, 1.958, -0.265, 2.312, 0.068, 0.331, oak)
    k.box(0, 1.905, -0.135, 2.237, 0.038, 0.072, 'light:#ffe9bd')
  })
}

function produce(k: Kit) {
  k.box(0, 0.251, 0, 2.688, 0.502, 0.773, '#324331')
  k.box(0, 0.607, -0.224, 2.684, 0.254, 0.377, '#4f412f')
  for (let row = 0; row < 2; row++) {
    const y = 0.504 + 0.299 * row
    const z = 0.204 - 0.44 * row
    k.box(0, y, z, 2.724, 0.169, 0.43, oak)
    for (let i = 0; i < 4; i++) {
      const x = (i - 1.5) * 0.675
      const shade = ['#618445', '#cca144', '#ae4431', '#807e39', '#d98037', '#6a954a', '#6a4557', '#ae3a26'][
        row * 4 + i
      ]
      k.box(x, y + 0.107, z, 0.642, 0.139, 0.416, '#5b4729')
      for (let a = -1; a <= 1; a++)
        for (const s of [-1, 1])
          k.cyl(x + a * 0.195, y + 0.231 + 0.018 * s, z + s * 0.089, 0.066, 0.092, 0.123, shade, 7, s * 0.12)
      panel(k, x, y + 0.072, z + 0.218, 0.213, 0.098, ivory)
      panel(k, x, y + 0.071, z + 0.224, 0.147, 0.022, dark)
    }
  }
}

const snacks = ['#bd4b35', '#dda44b', '#477d70', ivory, '#bd7937', '#6686a4']
const packets = ['#c5995e', '#e0c393', '#9e3632', '#728045', ivory]

// The reference supermarket has long runs of packets with chillers on
// the outside. Both windows see into one room through the centre doors.
// https://ocean-supermarket-1.wheree.com/
export function oceanProduce(k: Kit, w: number, h: number) {
  k.sign(0, h + 0.32, 0.31, w - 0.64, 0.41, 'OCEAN', 'transparent', '#89d6d1', 0, { border: false })
  k.at(w / 2, 0, 0, 0, () => {
    lining(k, w * 2 - 0.369, h + 0.13, 7.47, '#bdb8a9', '#a59c86')
    for (const s of [-1, 1]) {
      k.at(s * 2.351, 0, -7.246, 0, () => shelves(k, 4.363, '#756d61', s < 0 ? packets : snacks, 5))
      k.at(s * (w - 0.448), 0, -4.234, (-s * Math.PI) / 2, () => {
        shelves(k, 4.257, '#b8c5c2', s < 0 ? snacks : packets, 5)
        k.box(0, 2.191, 0, 4.298, 0.181, 0.412, '#345750')
        k.box(0, 2.04, 0.186, 4.25, 0.073, 0.051, 'light:#f8fcf1')
        panel(k, 0, 1.087, 0.201, 4.223, 1.908, 'plateGlass:#bdd5d7')
        for (let i = -3; i <= 3; i++) k.box(i * 0.701, 1.108, 0.212, 0.042, 2.022, 0.036, dark)
      })
      const x = s * 1.778
      const stock = s < 0 ? snacks : packets
      k.box(x, 0.724, -4.428, 0.352, 1.448, 3.719, '#6f6656')
      for (let j = 0; j < 4; j++) {
        const y = 0.172 + j * 0.347
        k.box(x, y, -4.313, 0.863, 0.054, 4.091, '#d7d0ac')
        for (let i = 0; i < 6; i++)
          for (const side of [-1, 1])
            k.box(
              x + side * 0.294,
              y + 0.148,
              -2.873 - i * 0.618,
              0.234,
              0.247,
              0.588,
              stock[(i + j) % stock.length]
            )
        for (let i = -1; i <= 1; i++) {
          const u = x + i * 0.264
          k.box(u, y + 0.167, -2.412, 0.245, 0.276, 0.232, stock[(j + i + 1) % stock.length])
          panel(k, u, y + 0.188, -2.289, 0.172, 0.068, ivory)
        }
      }
    }
    k.at(-3.066, 0, -0.781, 0, () => produce(k))
  })
}

export function oceanTills(k: Kit, w: number, h: number) {
  k.sign(0, h + 0.32, 0.31, w - 0.64, 0.37, 'SUPERMARKET', 'transparent', ivory, 0, { border: false })
  k.at(0.621, 0, -0.968, 0, () => {
    counter(k, 2.758, '#52715f', '#e1d5bd')
    // Rice sacks and the handles of a paper bag beside the till.
    for (let i = 0; i < 3; i++) {
      const x = -1.091 + i * 0.31
      k.box(x, 1.115, 0.045, 0.291, 0.35, 0.22, ivory)
      k.box(x, 1.316, 0.045, 0.238, 0.052, 0.121, ivory)
      panel(k, x, 1.144, 0.164, 0.222, 0.137, i % 2 ? '#2f6c59' : '#ae4133')
    }
    k.box(1.038, 1.177, 0, 0.384, 0.472, 0.26, '#b58b5e')
    for (const s of [-1, 1]) k.box(1.038 + s * 0.102, 1.474, 0.068, 0.019, 0.123, 0.017, oak)
    k.box(1.038, 1.54, 0.068, 0.219, 0.017, 0.017, oak)
  })
}
