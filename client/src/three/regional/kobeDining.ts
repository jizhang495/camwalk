import { lining } from '../blocks/displayJoinery'
import type { Kit } from '../kit'
import { banquette } from './millRoadTables'
import { bead, cup } from './shopProps'

// The Cambridge gallery shows the booth looking out through the orange blind.
// https://www.kobe-restaurant.co.uk/images/real/cambridge-4.jpg
// The other table and room depth follow the two openings in the old tavern.
const brass = 'metal:#bc9056',
  cream = '#fff1ce',
  amber = 'light:#ffdd98'
const dark = '#34292a',
  velvet = '#796e43',
  walnut = '#533527'

function chandelier(k: Kit) {
  k.cyl(0, 2.399, 0, 0.009, 0.012, 0.425, brass, 6)
  for (let row = 0; row < 4; row++) {
    const y = 2.217 - row * 0.111,
      r = 0.366 - row * 0.068,
      n = 17 - 3 * row
    cup(k, 0, y, 0, r, r, 0.03, brass, n)
    cup(k, 0, y - 0.052, 0, r * 0.83, r * 0.807, 0.093, amber, n)
    for (let i = 0; i < n; i++) {
      const a = (i * 2 * Math.PI) / n
      k.box(Math.cos(a) * r, y - 0.066, Math.sin(a) * r, 0.039, 0.113, 0.044, i % 2 ? '#ebc68e' : cream, 0, -a)
    }
  }
}

function velvetChair(k: Kit, x: number) {
  k.at(x, 0, 0.629, 0, () => {
    for (const s of [-1, 1])
      for (const t of [-1, 1])
        k.box(s * 0.184, 0.211, t * 0.172, 0.042, 0.441, 0.041, walnut, 0.135 * t, 0, -s * 0.12)
    k.box(0, 0.456, 0, 0.476, 0.112, 0.473, velvet)
    k.box(0, 0.706, 0.207, 0.413, 0.339, 0.073, velvet, -0.094)
    for (const s of [-1, 1]) k.box(s * 0.228, 0.677, 0.136, 0.074, 0.296, 0.183, velvet, -0.087, -s * 0.413)
  })
}

function booth(k: Kit) {
  k.at(0, 0, -0.722, 0, () => banquette(k, 2.363, '#b34129'))
  // Low foliage between seat back and wall.
  for (let j = 0; j < 11; j++) {
    const x = -1.045 + j * 0.208
    for (const s of [-1, 1])
      k.tri(
        [x, 1, -1.019],
        [x + s * 0.081, 1.032, -1.065],
        [x + s * 0.142, 1.384 + 0.085 * Math.sin(j * 2.5), -1.08],
        j % 2 ? '#385336' : '#516542'
      )
  }
  k.box(0, 0.752, 0, 1.837, 0.052, 0.726, '#e3bd8a')
  k.box(0, 0.732, 0, 1.847, 0.017, 0.734, brass)
  for (const s of [-1, 1]) {
    const x = s * 0.472
    k.box(x, 0.374, 0, 0.092, 0.701, 0.092, dark)
    k.box(x, 0.021, 0, 0.442, 0.042, 0.519, brass)
    velvetChair(k, x)
    for (const t of [-1, 1]) {
      k.box(x, 0.788, t * 0.229, 0.333, 0.017, 0.081, cream)
      k.box(x, 0.802, t * 0.229, 0.203, 0.009, 0.019, 'metal:#b7b4a2')
      cup(k, x + 0.261, 0.846, t * 0.119, 0.042, 0.029, 0.13, 'plateGlass:#babdb3', 7)
    }
  }
  chandelier(k)
  k.box(0, 1.876, -1.158, 0.252, 0.216, 0.086, brass)
  cup(k, 0, 1.848, -1.081, 0.107, 0.104, 0.147, amber, 8)
  cup(k, 0, 1.931, -1.081, 0.115, 0.115, 0.035, brass, 8)
}

export function kobeDining(k: Kit) {
  k.at(6.55, 0.405, -0.396, 0, () => {
    lining(k, 8.352, 2.683, 3.193, dark, '#7b4e34')
    k.box(0, 2.598, -1.595, 8.266, 0.041, 3.182, '#142f2c')
    for (const s of [-1, 1]) {
      k.at(s * 2.929, 0, -1.274, (-s * Math.PI) / 2, () => booth(k))
      // Shadowed mirror panels separated by brass cappings.
      k.box(s * 2.117, 1.456, -3.132, 3.818, 1.927, 0.035, 'glass:#433638')
      for (const t of [-1, 1]) k.box(s * 2.117, 1.453 + t * 0.972, -3.098, 3.84, 0.022, 0.02, brass)
      k.box(s * 2.062, 0.279, -3.103, 3.968, 0.541, 0.102, walnut)
    }
    k.box(0, 1.026, -3.065, 1.265, 2.061, 0.105, '#2a2020')
    for (const s of [-1, 1]) {
      k.box(0.541 * s, 1.062, -3.001, 0.064, 2.152, 0.033, brass)
      bead(k, s * 0.084, 1.038, -2.966, 0.037, 0.037, 0.038, brass)
    }
  })
}
