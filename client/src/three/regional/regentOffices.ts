import { brochures } from '../blocks/andrewDisplays'
import { panel } from '../blocks/botolphMasonry'
import { counter, lining } from '../blocks/displayJoinery'
import type { Kit } from '../kit'
import { bead } from './shopProps'

const teal = '#176d75'
const blue = '#224678'
const purple = '#68386e'
const steel = 'metal:#b4b8b7'
const ivory = '#f8f5eb'
const oak = '#ad8054'

// The monitors, desk ends and seat backs are visible above the cards.
export function desk(k: Kit, trim: string, seat: string) {
  k.box(0, 0.738, 0, 1.57, 0.062, 0.749, trim)
  for (const s of [-1, 1]) {
    k.box(s * 0.679, 0.354, 0, 0.093, 0.708, 0.682, trim)
    k.box(s * 0.354, 0.246, 0.743, 0.447, 0.492, 0.451, seat)
    k.box(s * 0.354, 0.674, 0.938, 0.456, 0.452, 0.081, seat, 0.087)
  }
  k.box(0.318, 0.887, 0, 0.056, 0.24, 0.076, '#292a2c')
  k.box(0.318, 1.083, 0, 0.514, 0.313, 0.041, '#292a2c', 0, -0.22)
}

function waiting(k: Kit, width: number, fabric: string) {
  k.box(0, 0.225, 0, width - 0.12, 0.45, 0.46, '#474445')
  k.box(0, 0.715, -0.257, width, 0.56, 0.138, fabric, -0.095)
  for (const s of [-1, 1]) k.box((s * width) / 4, 0.488, 0, width / 2 - 0.013, 0.137, 0.52, fabric)
}

// Reception at No 48. Display the devices in their clamshell chargers.
// https://www.audika.co.uk/hearing-aids-centre/cambridgeshire/audika-cambridge
export function audika(k: Kit, w: number) {
  lining(k, w, 3.06, 6.52, '#e8ece6', '#bba78e')
  k.sign(0, 3.4, 0.357, 3.34, 0.6, 'Audika', '#f5f8f5', teal, 0, { weight: 800, border: false })
  k.at(-1.97, 0, -0.5, 0, () => {
    k.box(0, 0.5, 0, 1.15, 1, 0.52, teal)
    k.box(0, 1.031, 0, 1.18, 0.062, 0.56, ivory)
    for (const s of [-1, 1]) k.box(s * 0.574, 1.261, 0, 0.018, 0.4, 0.56, 'plateGlass:#adc4ca')
    k.box(0, 1.473, 0, 1.17, 0.024, 0.56, ivory)
    k.box(0, 1.451, 0.166, 1.073, 0.02, 0.068, 'light:#fff6de')
    for (let i = -1; i <= 1; i++) {
      const x = i * 0.347
      const colour = i === 0 ? '#4b4340' : '#adb3ba'
      k.box(x, 1.12, 0, 0.26, 0.116, 0.196, '#e0d8ca')
      k.box(x, 1.199, 0, 0.165, 0.042, 0.1, colour)
      k.box(x, 1.255, -0.067, 0.165, 0.117, 0.026, colour, -0.33)
      for (const s of [-1, 1]) bead(k, x + s * 0.039, 1.239, 0.009, 0.022, 0.034, 0.021, ivory)
      k.box(x, 1.115, 0.105, 0.128, 0.057, 0.012, ivory)
    }
  })
  k.at(2.3, 0, -1.8, -Math.PI / 2, () => waiting(k, 2.1, '#7da1a0'))
  k.at(0.96, 0, -0.64, -0.16, () => brochures(k, teal, '#9fc2bb'))
  k.at(-1.56, 0, -4.52, 0, () => desk(k, oak, teal))
  k.at(1.39, 0, -3.82, 0, () => counter(k, 2, teal, ivory))
  panel(k, 1.24, 1.46, -6.465, 2.72, 2.92, teal)
  k.sign(1.24, 1.8, -6.45, 1.76, 0.43, 'Audika', 'transparent', ivory)
  // Acoustic slats behind the desk.
  for (let i = 0; i < 13; i++) panel(k, -2.5 + i * 0.18, 1.46, -6.371, 0.111, 2.92, oak)
}

// Wire-hung particulars. Small relief prints of houses are deliberately
// illustrative, with no invented offers, addresses or asking prices.
export function listings(
  k: Kit,
  x: number,
  ink: string,
  index: number,
  rows = 3,
  ceiling = rows === 2 ? 3.06 : 2.91
) {
  for (const s of [-1, 1]) panel(k, x + s * 0.226, ceiling / 2, -0.175, 0.01, ceiling, steel)
  for (let i = 0; i < rows; i++) {
    const y = [0.851, 1.349, 1.975][i]
    const hue = (i + index) % 3
    panel(k, x, y, -0.159, 0.479, 0.343, ivory)
    panel(k, x, y + 0.131, -0.155, 0.445, 0.05, ink)
    panel(k, x, y - 0.001, -0.155, 0.397, 0.18, ['#a2b5bc', '#afc5d7', '#bec8c4'][hue])
    const h = 0.073 + 0.009 * hue
    panel(k, x, y - 0.091 + h / 2, -0.151, 0.248, h, ['#bb8164', '#eee3c0', '#bf9d81'][hue])
    k.tri(
      [x - 0.143, y - 0.091 + h, -0.15],
      [x + 0.141, y - 0.091 + h, -0.15],
      [x + 0.023, y + 0.071, -0.15],
      '#564846'
    )
    for (const s of [-1, 1]) panel(k, x + 0.067 * s, y - 0.055, -0.147, 0.04, 0.049, '#454345')
    panel(k, x - 0.053, y - 0.13, -0.155, 0.29, 0.016, ink)
  }
}

// Seven customer desks with the first pair about two metres back.
// https://www.accessable.co.uk/countrywide/abbotts/access-guides/abbotts-cambridge
export function abbotts(k: Kit, w: number) {
  lining(k, w, 3.06, 11.8, '#ebe9e3', '#87878a')
  k.sign(0, 3.4, 0.357, 4.92, 0.59, 'Abbotts', blue, '#ffe488', 0, { font: 'Georgia,serif', border: false })
  for (const [i, x] of [-2.38, -1.79, -1.11, -0.51, 1.47, 2.14].entries()) listings(k, x, blue, i, 2)
  for (const x of [-1.71, 1.72]) {
    for (const z of [-2.22, -4.68, -7.14]) k.at(x, 0, z, 0, () => desk(k, oak, blue))
  }
  k.at(-1.48, 0, -10.82, 0, () => desk(k, oak, blue))
  k.at(2.38, 0, -9.86, -Math.PI / 2, () => waiting(k, 2.57, blue))
  for (const x of [-2.51, -0.51]) k.box(x, 2.91, -8.65, 0.019, 0.3, 0.019, steel)
  k.box(-1.51, 2.39, -8.65, 2.567, 0.56, 0.14, blue)
  k.box(-1.51, 2.715, -8.65, 2.567, 0.09, 0.14, '#e5b94e')
  k.sign(-1.51, 2.39, -8.57, 2.16, 0.344, 'Mortgages', 'transparent', ivory)
  panel(k, -1.51, 1.42, -11.745, 2.51, 2.84, blue)
}

// Keep the cards off the narrow glazing bars and below/above the rail.
// https://www.haart.co.uk/branch-finder/cambridge-estate-agents/
export function haart(k: Kit, w: number) {
  lining(k, w, 2.91, 8.75, '#eee6df', '#85818a')
  k.sign(0, 3.15, 0.357, 3.15, 0.51, 'haart', 'transparent', ivory, 0, { weight: 800, height: 0.91 })
  for (const i of [0, 1, 2, 3, 6, 7, 8, 9, 10]) listings(k, -4.21 + (i + 0.5) * (6.58 / 12), purple, i)
  for (const x of [-2.46, 0.54])
    for (const z of [-2.83, -5.49]) k.at(x, 0, z, x < 0 ? 0.09 : -0.09, () => desk(k, ivory, purple))
  k.at(3.95, 0, -3.19, -Math.PI / 2, () => waiting(k, 2.41, '#795b7d'))
  k.at(1.92, 0, -1.03, -0.15, () => brochures(k, purple, '#bc7d9c'))
  k.box(-1, 1.416, -8.659, 6.44, 2.832, 0.079, purple)
  k.sign(-1, 1.86, -8.603, 2.13, 0.54, 'haart', 'transparent', ivory)
  k.at(-1, 0, -7.6, 0, () => counter(k, 2.74, ivory, oak))
}
