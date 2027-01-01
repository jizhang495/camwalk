import type { Kit } from '../kit'
import { counter } from '../blocks/displayJoinery'
import { bistro, cup, shelves } from './shopProps'

// View through the divided lights of 33 Bridge Street.
// https://galleriacambridge.co.uk/gallery/
// https://www.lacartes.com/business/Galleria-Restaurant-Cambridge-Cambridge/19189
const cream = '#e6ddc9',
  wood = 'weatheredOak:#614030',
  ink = 'metal:#292625'

function picture(k: Kit, x: number, z: number) {
  k.box(x, 1.812, z, 1.152, 1.016, 0.062, wood)
  k.box(x, 1.812, z + 0.038, 1.073, 0.934, 0.026, '#bf733e')
  k.box(x + 0.231, 1.75, z + 0.055, 0.394, 0.547, 0.023, '#547774')
  k.box(x - 0.205, 2.072, z + 0.058, 0.562, 0.077, 0.026, '#f4bb5e')
}

export function galleriaRoom(k: Kit, w: number) {
  // Both short street bays and the riverside French doors open onto one room.
  k.box(w / 2 + 0.022, -0.061, -5.975, w - 0.122, 0.12, 11.94, 'weatheredOak:#977150')
  k.box(w / 2, 3.669, -5.975, w - 0.021, 0.123, 11.862, cream)
  k.box(0.236, 1.801, -6.031, 0.089, 3.61, 11.925, cream)
  k.box(w / 2, 1.808, -11.84, w - 0.056, 3.617, 0.102, cream)
  k.at(3.217, 0, -9.182, 0, () => counter(k, 4.436, wood, cream))
  k.at(3.362, 0.327, -11.472, 0, () => shelves(k, 4.221, wood, ['#847247', '#8c4f30', '#326353', '#a6784c']))
  k.at(0.324, 0, -4.773, Math.PI / 2, () => {
    for (const x of [-2.271, 0, 2.271]) picture(k, x, 0.011)
  })
  for (const x of [1.831, 5.842]) {
    for (const d of [1.596, 4.788, 7.221]) {
      k.at(x, 0, -d, 0, () => bistro(k, wood, '#4a352e'))
      k.rod(x, 3.618, -d, x, 2.136, -d, 0.009, ink, 4)
      cup(k, x, 2.103, -d, 0.107, 0.198, 0.209, 'light:#ffe2ad', 9)
    }
  }
}

export function galleriaSign(k: Kit, x: number, y: number, r: number) {
  const dark = '#332a31'
  const letters = { border: false, font: 'Georgia, serif', height: 0.895, pixelsPerMetre: 317 }
  k.sign(x, y, 0.179, 2.384, 0.37, 'GALLERIA', 'transparent', dark, 0, letters)
  k.sign(r + 0.012, y, 0.08, 0.134, 0.226, 'G', 'transparent', dark, Math.PI / 2, letters)
  for (const at of [x - 2.137, x + 2.132]) k.box(at, y, 0.175, 1.144, 0.015, 0.008, '#877774')
}
