import { lilacRose } from '../../geo/bridgeApproaches'
import type { Kit } from '../kit'
import { lining } from './displayJoinery'
import { checkout, coatStand, knitTable } from './trinityOutfitters'
import { dressForm } from './displayForms'
import { sash } from './trumpingtonSashes'
import type { BuildingDetail } from './types'

// https://historicengland.org.uk/listing/the-list/list-entry/1126230
// https://www.love-cambridge.com/hidden-gems/meet-the-owners/meet-amanda-and-mark/
// https://lilacrose.co.uk/
const paint = '#f6f1e5'
const trim = '#ded9cc'
const handle = 'metal:#b39968'

function boutique(k: Kit, w: number) {
  lining(k, w - 0.27, 2.691, 5.79, '#f1e1ce', 'weatheredOak:#c09a71')
  const colours = ['#495f5c', '#b06a67', '#eece94', '#664258', '#3c434c']
  k.at(0, -0.22, 0, 0, () => {
    checkout(k, 0.326, -4.083, 0, '#695369')
    for (const s of [-1, 1]) {
      coatStand(k, s * 2.377, -5.257, 0, colours)
      coatStand(k, s * 3.166, -2.749, (-s * Math.PI) / 2, [...colours].reverse())
    }
    knitTable(k, -1.412, -1.733, 0.22, colours)
  })
  // A tall framed dressing mirror between the two rear rails.
  k.box(0, 1.303, -5.698, 1.033, 2.251, 0.092, handle)
  k.box(0, 1.303, -5.647, 0.952, 2.171, 0.014, 'glass:#adaaa8')
  for (const s of [-1, 1]) {
    k.box(0.664 * s, 1.922, -5.697, 0.071, 0.395, 0.059, handle)
    k.ball(0.664 * s, 1.922, -5.61, 0.094, 0.097, 0.093, 'light:#ffedd1')
  }
  // Short handbag stands beside the taller figures, each with a loop handle and a gilt catch.
  for (const s of [-1, 1]) {
    const x = s * 2.969,
      y = s < 0 ? 0.691 : 0.923
    k.box(x, y / 2, -0.402, 0.611, y, 0.532, trim)
    const leather = s < 0 ? '#ae6840' : '#773b45'
    k.box(x, y + 0.128, -0.387, 0.396, 0.256, 0.193, leather)
    k.box(x, y + 0.187, -0.281, 0.382, 0.134, 0.024, s < 0 ? '#bc8055' : '#93505d')
    for (const edge of [-1, 1]) k.box(x + edge * 0.158, y + 0.122, -0.272, 0.024, 0.242, 0.022, leather)
    k.box(x, y + 0.124, -0.256, 0.068, 0.045, 0.018, handle)
    for (const side of [-1, 1])
      k.rod(x + side * 0.128, y + 0.25, -0.387, x + side * 0.07, y + 0.39, -0.387, 0.014, handle)
    k.rod(x - 0.07, y + 0.39, -0.387, x + 0.07, y + 0.39, -0.387, 0.014, handle)
  }
}

export default {
  id: lilacRose.id,
  name: lilacRose.name,
  aliases: lilacRose.aliases,
  view: [...lilacRose.pos, ...lilacRose.view, 1.68],
  shopOpenings: [{ from: [106.29, -435.93], to: [101.93, -442.04], head: 2.52 }],
  facade(k, { a, b, w, h }) {
    // Only the Bridge Street wall coincident with the St John's range.
    if (a[0] !== 106.29 || b[0] !== 101.93) return false
    k.box(0, (3 + h) / 2, 0, w, h - 3, 0.044, '#ede4d3')
    k.box(0, h - 0.07, 0.1, w, 0.14, 0.24, paint)
    for (let i = -7; i <= 7; i++) {
      for (const dx of [-0.071, 0.071]) k.box(i * 0.48 + dx, h - 0.2, 0.084, 0.084, 0.12, 0.134, trim)
    }

    // Set the glazed door back from the two display windows.
    k.at(0, 0.096, 0.109, 0, () => boutique(k, w))
    k.box(0, 0.048, 0.16, w, 0.096, 0.34, '#a69986')
    k.box(0, 1.31, 0.107, 1.16, 2.4, 0.014, 'plateGlass:#bfd2d3')
    k.box(0, 0.236, 0.14, 1.15, 0.28, 0.09, paint)
    k.box(0, 2.18, 0.14, 1.15, 0.093, 0.09, paint)
    k.rod(0.463, 0.839, 0.227, 0.463, 1.324, 0.227, 0.018, handle)
    for (const y of [0.867, 1.296]) k.box(0.463, y, 0.173, 0.036, 0.036, 0.125, handle)

    for (const s of [-1, 1]) {
      sash(k, s * 1.76, 4.32, 1.28, 1.65, 0, 3)
      sash(k, s * 1.76, 6.58, 1.28, 1.38, 0, 3)
      const span = w / 2 - 0.91
      const x = s * (0.71 + span / 2)
      k.box(s * 0.64, 1.29, 0.205, 0.14, 2.46, 0.415, paint)
      k.box(s * (w / 2 - 0.1), 1.26, 0.21, 0.2, 2.52, 0.43, paint)
      k.box(x, 0.217, 0.196, span, 0.32, 0.397, trim)
      k.box(x, 0.397, 0.22, span, 0.064, 0.445, paint)
      k.box(x - s * 0.621, 0.402, -0.211, span - 1.242, 0.054, 0.428, trim)
      k.at(0, 0, -0.211, 0, () => dressForm(k, x - s * 0.304, 0.429, s > 0 ? '#4f7774' : '#aa505b', 'skirt'))
      k.box(x, 2.45, 0.223, span - 0.26, 0.045, 0.065, '!#ffdeb0')
      k.box(x, 1.47, 0.396, span, 2.1, 0.011, 'plateGlass:#dbe7e4')
    }
    k.box(0, 2.767, 0.16, w, 0.51, 0.34, paint)
    for (const y of [2.516, 3.019]) k.box(0, y, 0.21, w, 0.088, 0.448, trim)
    k.sign(0, 2.767, 0.338, 2.16, 0.394, lilacRose.name, 'transparent', '#493947', 0, {
      weight: 400,
      height: 0.9,
      border: false,
    })
    return true
  },
} satisfies BuildingDetail
