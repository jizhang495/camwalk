import type { Kit } from '../kit'
import { produceStand } from '../regional/millOddDisplays'
import { panel } from '../wallPanel'
import { island } from './coldhamsDisplays'
import { bistro, counter, lining, shelves } from './displayJoinery'

const green = '#315f41',
  cream = '#efe6d2',
  dark = '#31332e',
  oak = 'weatheredOak:#b2885c'
const shelfStock = ['#b3522e', '#d6a741', '#5b7954', '#71838d', '#a14740', '#efe3b7']

function flowers(k: Kit) {
  k.box(0, 0.245, 0, 2.1, 0.49, 0.73, green)
  for (let i = 0; i < 5; i++) {
    const x = (i - 2) * 0.396
    k.cyl(x, 0.68, 0, 0.18, 0.132, 0.38, dark, 8)
    k.cyl(x, 0.985, 0, 0.246, 0.119, 0.288, '#597043', 7)
    for (let j = 0; j < 4; j++) {
      const y = 1.12 + 0.05 * ((i + j) % 3)
      const tint = ['#ffe4a6', '#ed9682', '#d35648', '#efdcd1', '#e4b441'][i]
      k.cyl(x + Math.cos(j * 1.57) * 0.136, y, Math.sin(j * 1.57) * 0.136, 0.092, 0.057, 0.113, tint, 6)
    }
    panel(k, x, 0.412, 0.368, 0.124, 0.05, cream)
  }
}

function cafe(k: Kit) {
  k.at(0, 0, -6.95, 0, () => counter(k, 6.12, oak, dark))
  panel(k, 0, 2.43, -9.023, 6.65, 1.52, green)
  k.sign(0, 2.45, -9.012, 2.86, 0.59, 'Café', 'transparent', cream, 0, { weight: 500 })
  for (const s of [-1, 1]) {
    k.at(s * 5.25, 0, -8.7, 0, () => shelves(k, 2.68, oak, shelfStock, 3))
    for (const x of [1.2, 4.21, 6.93]) {
      k.at(s * x, 0, -1.2 - 0.09 * x, s * (x > 5 ? 0.44 : 0.12), () => {
        bistro(k, oak, green)
        if (s === 1 && x === 1.2) {
          // Local Chatty Café venue. Estimate which window table it uses.
          // https://thechattycafescheme.co.uk/venue/waitrose-partners-cambridge/
          k.box(-0.091, 0.88, 0.083, 0.211, 0.264, 0.012, '#efca36')
          k.box(-0.091, 0.757, 0.083, 0.215, 0.017, 0.087, dark)
          k.sign(-0.091, 0.915, 0.092, 0.18, 0.045, 'Chatter', 'transparent', dark)
          k.sign(-0.091, 0.868, 0.092, 0.18, 0.045, '& Natter', 'transparent', dark)
        }
      })
      k.cyl(s * x, 3.554, -1.72, 0.015, 0.015, 2.646, dark, 5)
      k.cyl(s * x, 2.17, -1.72, 0.106, 0.272, 0.248, oak, 9)
      k.cyl(s * x, 2.035, -1.72, 0.233, 0.233, 0.036, 'light:#ffde97', 9)
    }
  }
}

function tills(k: Kit) {
  for (let i = 0; i < 7; i++) {
    const x = (i - 3) * 2.85
    k.box(x, 0.434, -3.08, 1.167, 0.868, 2.863, '#989990')
    k.box(x, 0.87, -3.08, 1.221, 0.072, 2.901, 'metal:#bcb8aa')
    k.box(x, 0.93, -3.68, 1.073, 0.054, 1.52, dark)
    k.box(x - 0.31, 1.135, -2.97, 0.078, 0.436, 0.082, dark)
    k.box(x - 0.31, 1.424, -2.97, 0.44, 0.33, 0.087, dark, -0.11)
    panel(k, x - 0.31, 1.43, -2.91, 0.354, 0.231, '#87a299')
    k.box(x + 0.432, 1.593, -1.76, 0.052, 1.431, 0.046, dark)
    k.box(x + 0.432, 2.42, -1.76, 0.302, 0.35, 0.141, green)
    panel(k, x + 0.432, 2.42, -1.68, 0.141, 0.053, 'light:#e2edbb')
    island(k, x, -6.14, 2.633, i, 1.78)
  }
}

// Waitrose Heritage Centre, Cambridge branch 651. Flowers beside the
// doors, then produce, with a welcome desk and a café. Keep the café at
// n13393645795 and estimate only the depth visible through the glass.
// https://waitrosememorystore.org.uk/content/new-contributions/cambridge-651-2
export function displays(k: Kit) {
  k.at(33.29, 0, 3.53, Math.PI, () => lining(k, 66.09, 4.86, 9.13, '#938673', 'aggregate:#d5cbb4'))
  // The entrance view catches the warm continuous light above the
  // counters behind the transoms, and a darker soffit over the tills.
  k.at(32.45, 0, 11.75, Math.PI, () => {
    k.box(0, 2.842, 0, 61.85, 0.176, 1.65, oak)
    panel(k, 0, 2.795, 0.83, 61.76, 0.093, 'light:#ffdb91')
    for (let i = -9; i <= 9; i++) k.box(i * 3.195, 2.728, 0, 2.82, 0.062, 1.37, 'light:#ffe2ab')
  })
  k.at(11.04, 0, 3.53, Math.PI, () => cafe(k))
  k.at(30.8, 0, 3.53, Math.PI, () => tills(k))
  k.at(52.95, 0, 3.53, Math.PI, () => {
    // The two halves of the inner screen frame the view into the shop.
    k.box(0, -0.02, 1.278, 12.47, 0.04, 2.56, 'aggregate:#b5af9f')
    k.box(0, 4.89, 1.26, 12.5, 0.06, 2.53, '#edeae3')
    for (const x of [-5.2, -2.6, 0, 2.6, 5.2]) k.box(x, 4.807, 1.34, 0.113, 0.036, 1.93, 'light:#fff1d2')
    for (const s of [-1, 1]) {
      k.box(2.17 * s, 0.009, 1.26, 3.33, 0.026, 2.45, dark)
      for (const p of [0.62, 2.17, 3.72, 5.96]) k.box(s * p, 1.189, -0.03, 0.064, 2.38, 0.066, 'metal:#aea99b')
      k.at(s * 4.99, 0, -1.04, 0, () => flowers(k))
    }
    k.box(0, 2.426, -0.03, 12.41, 0.19, 0.132, 'metal:#aaa99c')
    k.at(9.47, 0, -1.64, 0, () => counter(k, 3.78, green, oak))
    k.at(8.94, 0, -6.95, 0, () => shelves(k, 4.25, oak, shelfStock))
    k.at(-8.14, 0, -7.19, 0, () => shelves(k, 4.86, dark, shelfStock))
    for (const s of [-1, 1]) k.box(s * 1.33, 3.873, -3.81, 0.016, 2, 0.016, dark)
    k.box(0, 2.724, -3.81, 3.55, 0.465, 0.091, green)
    k.sign(0, 2.724, -3.756, 3.29, 0.305, 'Fruit & vegetables', 'transparent', cream, 0, { weight: 500 })
    for (let i = 0; i < 4; i++) {
      const x = (i - 1.5) * 2.73 + (i < 2 ? -0.62 : 0.62)
      k.at(x, 0, -3.52 - Math.abs(x) * 0.18, (i - 1.5) * -0.105, () => produceStand(k, 4, i % 3 ? 2 : 3, green))
      island(k, x, -6.7, 2.08, i + 1, 1.69)
    }
  })
}
