import type { Kit } from '../kit'
import { counter, lining, shelves } from './displayJoinery'

// 4 Vinery Way. Preserve the 2017 shop front and cash machine.
// The interior fittings are inferred from the later Post Office branch listing.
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
