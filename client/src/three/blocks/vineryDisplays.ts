import type { Kit } from '../kit'
import { counter, lining, shelves } from './displayJoinery'

// Vinery Way. Preserve the two 2017 shop fronts and the cash machine.
// The interior fittings are inferred from the later branch and salon listings.
const black = '#353336'
const chrome = 'metal:#bdc0bf'
const red = '#bd3032'

export function postOffice(k: Kit) {
  k.at(0, 0.026, -0.18, 0, () => {
    k.at(4.92, 0, 0, 0, () => lining(k, 9.56, 2.79, 6.4, '#dbd8cd', '#bbb5a8'))
    const goods = ['#3d6259', '#b45337', '#bd9a44', '#697f9e', '#994052', '#dfc58d']
    // Aisles behind the two cases. Leave a sightline through the glazed double doors.
    for (const x of [1.05, 3.28]) {
      k.at(x, 0, -1.48, 0, () => shelves(k, 1.32, '#dfddd3', goods, 5))
      k.at(x - 0.49, 0, -2.92, -Math.PI / 2, () => shelves(k, 2.5, '#d6d4cd', goods))
      k.at(x, 0, -6.13, 0, () => shelves(k, 1.7, black, goods))
      k.box(x, 2.23, -1.48, 1.32, 0.26, 0.31, '#37614e')
      k.sign(x, 2.23, -1.314, 1.12, 0.18, x < 2 ? 'GROCERIES' : 'SNACKS', 'transparent', '#f6efd9', 0, {
        border: false,
      })
    }
    // Red counter, parcel scale and sorted mail in open pigeonholes.
    k.at(6.44, 0, -4.58, 0, () => counter(k, 3.69, red, '#faf1dc'))
    k.box(5.51, 0.98, -4.59, 0.58, 0.08, 0.43, chrome)
    k.box(5.51, 1.14, -4.59, 0.4, 0.24, 0.31, '#b9895d')
    k.box(5.51, 1.263, -4.59, 0.07, 0.006, 0.31, '#e8c68e')
    for (const x of [4.64, 6.42, 8.24]) k.box(x, 1.6, -4.39, 0.05, 1.32, 0.07, chrome)
    k.box(6.44, 1.7, -4.39, 3.6, 1.08, 0.01, 'plateGlass:#b0c4c3')
    k.box(6.44, 2.41, -4.39, 3.7, 0.35, 0.16, red)
    k.sign(6.44, 2.41, -4.299, 2.73, 0.28, 'POST OFFICE', 'transparent', '#ffffff', 0, { border: false })
    k.at(6.44, 0, -6.12, 0, () => {
      shelves(k, 3.34, '#726152', [], 6)
      for (let i = -3; i <= 3; i++) {
        const x = i * 0.46
        k.box(x + 0.23, 1.1, 0, 0.024, 1.91, 0.29, '#726152')
        const h = 0.12 + (Math.abs(i) % 3) * 0.051
        for (const y of [1.122, 1.448, 1.774])
          k.box(x, y + h / 2, 0, 0.38, h, 0.26, i % 2 ? '#bf946d' : '#ede5d4')
      }
    })
  })
}

export function barber(k: Kit) {
  k.at(-3.18, 0.026, -0.18, 0, () => {
    lining(k, 6.03, 2.77, 5.84, '#a08b76', '#5b5149')
    // The lower part of the 2017 salon windows has a continuous pale band.
    // Keep upper views open to both cutting stations and the waiting area.
    for (const [x, span] of [
      [-1.945, 1.45],
      [-0.295, 1.55],
    ]) {
      k.box(x, 0.626, -0.006, span, 0.421, 0.008, '#a9b7b6')
      k.box(x, 0.907, -0.006, span, 0.032, 0.008, '#d3dfd8')
    }
    // Move the bench off the window line, so both chairs read in silhouette.
    k.at(-2.56, 0, -1.37, Math.PI / 2, () => {
      k.box(0, 0.2, 0, 1.92, 0.4, 0.49, '#49352f')
      k.box(0, 0.46, 0, 1.96, 0.12, 0.54, '#6d3435')
      k.box(0, 0.73, -0.23, 1.96, 0.47, 0.1, '#6d3435')
    })
    // Clock over the two mirrors and a wheeled towel trolley between the chairs.
    k.cyl(-1.042, 2.14, -5.694, 0.207, 0.207, 0.074, black, 14, Math.PI / 2)
    k.cyl(-1.042, 2.14, -5.651, 0.178, 0.178, 0.019, '#efe8d7', 14, Math.PI / 2)
    k.rod(-1.042, 2.14, -5.633, -1.118, 2.216, -5.633, 0.012, black, 5)
    k.rod(-1.042, 2.14, -5.633, -0.913, 2.165, -5.633, 0.012, black, 5)
    k.at(-1.03, 0, -3.33, 0.11, () => {
      for (const side of [-1, 1]) k.box(side * 0.21, 0.505, 0, 0.024, 0.86, 0.38, chrome)
      for (let row = 0; row < 3; row++) {
        const y = 0.138 + row * 0.298
        k.box(0, y, 0, 0.442, 0.045, 0.39, black)
        for (let i = 0; i < 2; i++)
          k.box(0, y + 0.068 + i * 0.093, 0, 0.353, 0.092, 0.34, (row + i) % 2 ? '#b8b0a2' : '#e0dacd')
      }
      for (const x of [-0.17, 0.17]) k.cyl(x, 0.066, 0, 0.066, 0.066, 0.16, black, 7, Math.PI / 2)
    })
    for (const x of [-2, -0.08]) {
      k.at(x, 0, -5.45, 0, () => {
        k.box(0, 1.66, -0.28, 1.48, 1.45, 0.1, black)
        k.box(0, 1.66, -0.216, 1.28, 1.28, 0.034, 'glass:#adbabc')
        k.box(0, 0.88, 0, 1.77, 0.1, 0.61, '#674436')
        for (const s of [-1, 1]) {
          k.box(s * 0.68, 0.43, 0, 0.32, 0.86, 0.56, black)
          k.box(s * 0.66, 1.69, -0.194, 0.046, 1.24, 0.04, 'light:#fff2d9')
          k.cyl(s * 0.56, 1.022, 0.06, 0.044, 0.044, 0.184, s < 0 ? '#528381' : '#985f42', 8)
          k.cyl(s * 0.56, 1.137, 0.06, 0.023, 0.023, 0.046, black, 8)
        }
      })
      k.at(x, 0, -3.61, x > -1 ? 0.91 : -0.77, () => {
        k.cyl(0, 0.047, 0, 0.27, 0.37, 0.094, chrome, 12)
        k.cyl(0, 0.29, 0, 0.085, 0.092, 0.46, chrome, 8)
        k.box(0, 0.55, 0, 0.65, 0.17, 0.58, black)
        k.box(0, 0.91, 0.28, 0.6, 0.63, 0.158, black, 0.13)
        k.box(0, 1.26, 0.32, 0.19, 0.16, 0.046, chrome)
        k.box(0, 1.39, 0.32, 0.31, 0.16, 0.15, black)
        k.box(0, 0.94, 0.366, 0.53, 0.051, 0.014, chrome, 0.13)
        for (const x of [-0.279, 0.279]) k.box(x, 0.946, 0.362, 0.031, 0.481, 0.019, chrome, 0.13)
        for (const s of [-1, 1]) {
          k.box(s * 0.35, 0.69, 0, 0.06, 0.3, 0.39, chrome)
          k.box(s * 0.35, 0.85, 0, 0.098, 0.075, 0.53, black)
          k.rod(s * 0.2, 0.52, -0.24, s * 0.2, 0.29, -0.54, 0.021, chrome, 6)
        }
        k.box(0, 0.28, -0.54, 0.52, 0.06, 0.19, black)
      })
    }
    k.at(2.46, 0, -2.91, -Math.PI / 2, () =>
      shelves(k, 1.72, black, ['#966e55', '#4b6d69', '#ddd7c8', '#363940'], 5)
    )
    k.at(1.95, 0, -4.84, 0, () => counter(k, 1.58, '#543531', '#b49a78'))
  })
}
