import { panel } from '../blocks/botolphMasonry'
import { counter, lining } from '../blocks/displayJoinery'
import type { Kit } from '../kit'
import { bead, cup, shelves } from './shopProps'
import { taper } from './millSpiceWindows'

const brass = 'metal:#b99655'
const steel = 'metal:#aaa7a2'
const cream = '#efebe0'
const dark = '#282429'
const walnut = '#61463a'
const haircare = [cream, '#bd9246', '#357071', '#713554', '#dea2a0']

// Retail bottles, with labels facing out from the shelf.
export function bottles(k: Kit, count: number) {
  for (let i = 0; i < count; i++) {
    const x = (i - (count - 1) / 2) * 0.107
    const h = 0.151 + (Math.floor(i / 2) % 3) * 0.037
    taper(k, x, h / 2, 0, 0.041, 0.044, h, haircare[Math.floor(i / 2) % haircare.length])
    panel(k, x, h + 0.02, 0.022, 0.044, 0.04, dark)
    panel(k, x, h * 0.57, 0.045, 0.049, 0.058, '#ddd1b4')
  }
}

function styling(k: Kit, barber: boolean) {
  const metal = barber ? steel : brass
  const finish = barber ? walnut : '#dbc4aa'
  const fabric = barber ? dark : '#885e59'
  k.box(0, 1.48, 0.044, 1.16, 1.57, 0.088, finish)
  panel(k, 0, 1.54, 0.09, 1.036, 1.277, 'glass:#9ba8a8')
  for (const s of [-1, 1]) k.box(s * 0.5, 1.55, 0.115, 0.039, 1.23, 0.05, 'light:#ffefd4')
  k.box(0, 0.844, 0.188, 1.34, 0.083, 0.376, finish)
  k.box(-0.419, 0.403, 0.161, 0.404, 0.806, 0.321, finish)
  for (const y of [0.32, 0.685]) k.box(-0.42, y, 0.335, 0.14, 0.021, 0.031, metal)
  k.at(-0.37, 0.886, 0.216, 0, () => bottles(k, 4))
  // Hydraulic chair, adjustable headrest and a projecting foot bar.
  k.at(0, 0, 1.066, barber ? 0.41 : -0.32, () => {
    cup(k, 0, 0.037, 0, 0.233, 0.336, 0.074, metal, 8)
    cup(k, 0, 0.269, 0, 0.063, 0.074, 0.394, metal)
    k.box(0, 0.528, 0, 0.621, 0.138, 0.546, fabric)
    k.box(0, 0.814, 0.232, 0.593, 0.508, 0.129, fabric, 0.13)
    for (const s of [-1, 1]) {
      k.box(0.307 * s, 0.658, -0.052, 0.052, 0.24, 0.254, metal)
      k.box(0.307 * s, 0.798, -0.052, 0.088, 0.067, 0.458, fabric)
      if (barber) k.rod(0.19 * s, 0.51, -0.24, 0.19 * s, 0.24, -0.49, 0.019, metal, 5)
    }
    if (barber) {
      k.box(0, 1.126, 0.273, 0.093, 0.17, 0.054, steel)
      k.box(0, 1.244, 0.257, 0.331, 0.153, 0.145, dark)
      k.box(0, 0.24, -0.49, 0.491, 0.045, 0.189, steel)
    }
  })
}

function bench(k: Kit, w: number, cloth: string) {
  k.box(0, 0.225, 0, w - 0.07, 0.45, 0.48, dark)
  k.box(0, 0.475, 0, w, 0.117, 0.563, cloth)
  k.box(0, 0.798, -0.23, w, 0.55, 0.137, cloth, -0.142)
}

// Public salon only. The treatment rooms beyond are inferred to be private.
// https://www.treatwell.co.uk/place/iwona-salon-52/
export function salon52(k: Kit, w: number) {
  lining(k, w, 3.07, 8.66, '#f1e9df', '#b5967b')
  k.sign(0, 3.4, 0.357, 3.67, 0.53, 'SALON 52', 'transparent', cream, 0, { weight: 500, tracking: 0.105 })
  k.at(-3.72, 0, -1.39, Math.PI / 2, () => bench(k, 2.08, '#aa7974'))
  k.at(2.6, 0, -1.87, 0, () => counter(k, 2.56, '#9d7160', cream))
  for (const s of [-1, 1]) {
    for (const z of [-3.39, -5.04, -6.69])
      k.at(s * (w / 2 - 0.06), 0, z, (-s * Math.PI) / 2, () => styling(k, false))
    k.at(s * 1.9, 0, -8.41, 0, () => shelves(k, 2.78, cream, haircare))
  }
  // A long retail island and two pendant globes between the lit mirrors.
  k.box(0, 0.447, -4.77, 1.125, 0.894, 2.21, '#966556')
  k.box(0, 0.912, -4.77, 1.193, 0.04, 2.3, cream)
  for (const z of [-4.01, -5.37]) {
    k.at(0, 0.932, z, 0, () => bottles(k, 9))
    k.cyl(0, 2.691, z, 0.018, 0.018, 0.758, brass, 6)
    k.ball(0, 2.207, z, 0.165, 0.165, 0.165, 'light:#ffdfb8')
  }
  k.at(-2.12, 0, -0.46, 0, () => {
    k.box(0, 0.406, 0, 1.24, 0.812, 0.422, '#be9278')
    for (const s of [-1, 1]) k.box(s * 0.59, 1.127, 0, 0.028, 0.63, 0.301, brass)
    for (const y of [0.83, 1.143, 1.456]) {
      k.box(0, y - 0.01, 0, 1.25, 0.02, 0.389, cream)
      k.at(0, y, 0.047, 0, () => bottles(k, 9))
    }
  })
}

// No 68 has a much lower shopfront and a separate raised fascia.
// https://www.thomas-william.co.uk/
export function thomasWilliam(k: Kit, w: number) {
  lining(k, w, 2.79, 8.28, '#d6c7b2', '#7e695b')
  k.sign(0, 3.65, 0.312, 2.74, 0.48, 'THOMAS WILLIAM', 'transparent', cream, 0, {
    font: 'Georgia,serif',
    weight: 500,
    tracking: 0.045,
  })
  k.at(-1.5, 0, -1.59, Math.PI / 2, () => bench(k, 2.04, '#654037'))
  k.at(1.051, 0, -0.894, 0, () => counter(k, 1.41, walnut, '#d7cbc0'))
  k.at(0.727, 0.94, -0.806, 0, () => bottles(k, 4))
  for (const z of [-2.36, -3.91, -5.46, -7.01]) k.at(w / 2 - 0.06, 0, z, -Math.PI / 2, () => styling(k, true))
  k.at(-1.648, 0, -4.83, Math.PI / 2, () => shelves(k, 2.88, walnut, [dark, '#9b6948', cream, '#63746d'], 5))
  k.at(-0.72, 0, -8.03, 0, () => shelves(k, 1.91, dark, haircare))
}

// No 56. The public ground-floor range includes wigs and hair products.
// https://www.visitcambridge.org/place/dukels-ltd/
export function dukels(k: Kit, w: number) {
  lining(k, w, 3.08, 8.82, '#efe4de', '#c1ada3')
  const plum = '#6f2147'
  k.sign(0, 3.35, 0.357, 4.45, 0.51, 'Dukels', '#f0c7d0', plum, 0, { font: 'Georgia,serif', border: false })
  const wigs = ['#5e3628', '#252126', '#af7749', '#42272c', '#1f171b', '#784436']
  for (const s of [-1, 1]) {
    k.at(s * 1.809, 0, -0.52, 0, () => {
      k.box(0, 0.434, 0, 1.95, 0.868, 0.585, plum)
      k.box(0, 0.89, 0, 1.986, 0.044, 0.616, cream)
      for (let i = -1; i <= 1; i++) {
        const hair = wigs[i + (s < 0 ? 1 : 4)]
        const height = i === 0 ? 0.43 : 0.124
        k.box(i * 0.609, 0.912 + height / 2, 0, 0.433, height, 0.398, '#dbc6b4')
        k.at(i * 0.609, 0.912 + height, 0, -i * 0.32, () => {
          cup(k, 0, 0.093, 0, 0.055, 0.157, 0.186, cream, 8)
          k.ball(0, 0.279, 0.015, 0.112, 0.153, 0.122, cream)
          k.ball(0, 0.378, -0.015, 0.137, 0.107, 0.142, hair)
          bead(k, 0, 0.244, -0.092, 0.153, 0.195, 0.089, hair)
          for (const side of [-1, 1])
            bead(k, 0.109 * side, 0.244, 0.007, 0.057, i === 0 ? 0.128 : 0.187, 0.091, hair)
        })
      }
    })
    for (const z of [-2.68, -5.69])
      k.at(s * (w / 2 - 0.241), 0, z, (-s * Math.PI) / 2, () => shelves(k, 2.78, cream, haircare, 5))
  }
  k.box(0, 0.474, -4.16, 1.237, 0.948, 2.123, '#bca395')
  for (const z of [-3.3, -4.12, -4.91]) k.at(0, 0.948, z, 0, () => bottles(k, 10))
  k.at(-1.58, 0, -7.49, 0, () => counter(k, 2.37, plum, cream))
  k.at(1.357, 0, -8.57, 0, () => shelves(k, 2.58, plum, haircare, 4))
}
