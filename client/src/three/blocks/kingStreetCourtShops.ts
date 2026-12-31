import type { Kit } from '../kit'
import { bag, clothesRail, foldingTable } from './burleighClothes'
import { counter, lining } from './displayJoinery'
import { hairCare } from './kingStreetWestShops'
import { hairStation, hydraulicChair } from './luisBarbershop'
import { pendant, roundTable, settle } from './petersfieldBars'
import { framedPrint } from './shopDisplays'
import { pubBar } from './stAndrewBar'

const sides = [-1, 1]
const iron = 'metal:#414043'
const brass = 'metal:#a69274'
const ivory = '#f5f3ed'
const oak = '#b78e66'
const ceiling = 2.253

// New Court. Keep the mirror positions between the stone piers but
// bring the chairs forward of them on the salon floor.
export function morresi(k: Kit, w: number) {
  lining(k, w, ceiling, 5.736, '#e3d8cd', '#b2a99f')
  for (const x of [0, 2.526]) {
    k.at(x, 0, -3.009, 0, () => {
      k.box(0, 1.076, -0.035, 1.355, 2.152, 0.07, '#cdc0a4')
      k.box(0, 1.475, 0.033, 0.972, 1.209, 0.064, brass)
      k.box(0, 1.475, 0.071, 0.913, 1.148, 0.012, 'glass:#74808a')
      k.box(0, 0.848, 0.182, 1.286, 0.069, 0.373, '#4b3a2f')
      k.box(0, 0.396, 0.142, 1.218, 0.792, 0.291, '#846046')
      for (const s of sides) {
        k.box(s * 0.554, 1.474, 0.014, 0.028, 1.149, 0.031, 'light:#ffe8c4')
        k.box(s * 0.064, 0.706, 0.296, 0.022, 0.096, 0.026, brass)
      }
      k.cyl(0.446, 0.995, 0.21, 0.062, 0.062, 0.225, iron, 8)
      for (const s of sides) k.rod(0.446, 1.051, 0.21, 0.446 + s * 0.093, 1.219, 0.21, 0.018, '#252020', 6)
      k.at(0, 0, 1.474, x > 1 ? -0.272 : 0.196, () => hydraulicChair(k))
    })
  }
  k.at(-2.911, 0, -1.21, 0.171, () => hairCare(k, '#704b37'))
  k.at(-2.238, 0, -3.271, 0, () => counter(k, 1.821, '#4b3a2f', '#decab0'))
  for (const x of [-0.732, 1.181]) k.at(x, 0, -5.665, 0, () => hairStation(k, x * 0.273))
}

// Two banks of rails leave a sightline from the central entrance to
// the till. The ground-floor strip stops well short of the college court.
export function flannels(k: Kit, w: number) {
  const coats = ['#75604a', '#292933', '#d9cfc0', '#605d5d', '#7a3f3a']
  const shirts = ['#e1d8cc', '#9c9ca3', '#375069', '#242531']
  lining(k, w, ceiling, 7.452, '#d2cec8', '#978e85')
  k.at(0.984, 0, -5.917, 0, () => counter(k, 2.51, '#333338', ivory))
  k.box(0.984, 1.687, -7.368, 3.113, 0.786, 0.061, '#26262b')
  k.sign(0.984, 1.687, -7.323, 2.484, 0.441, 'FLANNELS', '#26262b', ivory, 0, {
    font: 'Arial,sans-serif',
    tracking: 0.071,
    weight: 700,
    border: false,
  })
  for (const s of sides) {
    k.at(s * 5.11, 0, -6.844, 0, () => clothesRail(k, 4.681, s < 0 ? coats : shirts, s < 0))
    k.at(s * 6.692, 0, -2.932, -s * 0.748, () => clothesRail(k, 2.593, s < 0 ? shirts : coats, true))
    k.at(s * 3.776, 0, -4.387, s * 0.192, () => foldingTable(k, 2.168, shirts, '#6b635e'))
  }
  // Handbags on a stepped stone island, offset from the mannequin stands.
  for (const [i, colour] of ['#964a38', '#22242b', '#c69876', '#3c4757'].entries()) {
    const x = -1.454 - i * 0.624
    const h = [0.701, 0.965, 0.847, 0.637][i]
    k.box(x, h / 2, -1.252, 0.62, h, 0.597, ivory)
    bag(k, x, h, -1.251, colour)
  }
  k.at(3.977, 0, -1.454, 0, () => foldingTable(k, 1.96, coats, '#756450'))
}

// The Handsome Prince occupies the wide blue western end of the court.
// Arrange the seating away from the white lettering on the outer panes.
export function princeTaproom(k: Kit, w: number) {
  const blue = '#465f7e'
  const h = 2.666
  lining(k, w, h, 7.243, '#f5f3f0', '#a17c5d')
  k.at(0, 0, -5.778, 0, () => pubBar(k, 5.965, blue))
  for (const s of sides) {
    k.at(4.121 * s, 0, -7.16, 0, () => settle(k, 2.004, blue))
    framedPrint(k, 4.121 * s, 1.738, -7.195, 1.126, 0.841, s + 1)
    for (const [i, z] of [-1.191, -3.387, -5.519].entries()) {
      const x = s * (i === 2 ? 4.331 : 3.824)
      k.at(x, 0, z, i === 1 ? 0.167 : -0.12, () => roundTable(k, '#5876aa'))
      pendant(k, x, z, h, '#153978')
    }
    k.at(s * 1.612, 0, -2.753, Math.PI / 2, () => roundTable(k, blue))
    pendant(k, s * 1.433, -5.753, h, brass)
  }
}

// Separate freestanding work from the flat prints along the gallery walls.
export function corpusGallery(k: Kit, w: number) {
  const h = 2.666
  lining(k, w, h, 7.27, '#f6f6f2', '#cbc9c2')
  for (const s of sides) {
    const x = s * 2.619
    k.box(x, h - 0.049, -3.724, 0.047, 0.061, 6.535, iron)
    for (const [i, z] of [-1.007, -3.068, -5.094].entries()) {
      k.at(s * (w / 2 - 0.042), 0, z, (-s * Math.PI) / 2, () =>
        framedPrint(k, 0, 1.421, 0, 1.265, 1.279, i + s + 2)
      )
      k.cyl(x + s * 0.042, h - 0.151, z, 0.065, 0.064, 0.201, iron, 8, 0, 0, s * 0.64)
      k.cyl(x + s * 0.106, h - 0.237, z, 0.06, 0.059, 0.017, 'light:#fff2db', 8, 0, 0, s * 0.64)
    }
    k.at(s * 2.253, 0, -1.218, -s * 0.314, () => {
      k.box(0, 0.471, 0, 0.677, 0.942, 0.593, ivory)
      k.box(0.112, 0.813, 0.301, 0.213, 0.097, 0.008, '#d8cfbe')
      k.box(0, 0.971, 0, 0.471, 0.061, 0.392, '#6c6b6a')
      const bronze = 'metal:#786149'
      if (s < 0) {
        k.ball(0, 1.184, 0, 0.22, 0.198, 0.183, bronze)
        k.cyl(0, 1.412, 0, 0.063, 0.16, 0.313, bronze, 12)
        k.cyl(0, 1.626, 0, 0.132, 0.063, 0.123, bronze, 12)
      } else {
        for (const side of sides) k.box(0.11 * side, 1.365, 0, 0.106, 0.753, 0.118, bronze, 0, 0, -side * 0.206)
        k.ball(0, 1.794, 0, 0.224, 0.224, 0.214, 'metal:#ac8858')
      }
    })
  }
  for (const i of [-1, 0, 1]) framedPrint(k, i * 2.017, 1.442, -7.222, 1.581, 1.516, i + 1)
  k.at(-1.366, 0, -4.782, 0, () => counter(k, 2.074, ivory, oak))
  k.box(1.262, 0.439, -3.81, 1.665, 0.085, 0.522, oak)
  for (const s of sides) k.box(1.262 + s * 0.739, 0.199, -3.81, 0.056, 0.398, 0.437, iron)
}
