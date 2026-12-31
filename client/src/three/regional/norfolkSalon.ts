import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { counter } from '../blocks/displayJoinery'
import { tube } from './homeBlockProfiles'
import { flat } from './homeFinish'
import { panel } from './millPanels'
import { cup } from './shopProps'
import { lid, soffit } from './sturtonParts'

// Novo lists the shared address. The west bay and layout are inferred
// from its dimensions and the neutral walls and dark chairs in the listing.
// https://www.fresha.com/a/novo-studios-cambridge-47-51-norfolk-street-i3bp3tvl
const black = '#26262a'
const chrome = 'metal:#b8c1c3'
const timber = '#745342'
const pale = '#e0dacd'

const stock = ['#b28a4f', '#96aaa0', '#483c37', '#dfd7bb']

function barber(k: Kit) {
  k.box(0, 1.559, 0.04, 1.288, 1.208, 0.08, black)
  panel(k, 0, 1.559, 0.083, 1.173, 1.102, 'glass:#b3bec1')
  for (const s of [-1, 1]) panel(k, s * 0.618, 1.559, 0.084, 0.025, 1.16, 'light:#fff5db')
  k.box(0, 0.443, 0.176, 1.425, 0.886, 0.352, timber)
  k.box(0, 0.917, 0.191, 1.484, 0.062, 0.382, black)
  for (let i = 0; i < 3; i++) {
    const u = -0.52 + i * 0.128
    const h = 0.16 + i * 0.026
    cup(k, u, 0.948 + h / 2, 0.183, 0.038, 0.043, h, stock[i])
    cup(k, u, 0.967 + h, 0.183, 0.017, 0.017, 0.038, black, 4)
    panel(k, u, 0.948 + h * 0.54, 0.224, 0.054, 0.07, pale)
  }
  for (const s of [-1, 1]) k.box(s * 0.339, 0.77, 0.364, 0.191, 0.028, 0.024, chrome)
  // The footrest faces the mirror, with the headrest on the aisle side.
  cup(k, 0, 0.041, 1.084, 0.248, 0.306, 0.082, chrome, 10)
  tube(k, 0, 1.084, 0.082, 0.454, 0.071, 0.071, 6, black)
  k.box(0, 0.517, 1.084, 0.555, 0.126, 0.511, black)
  k.box(0, 0.79, 1.312, 0.544, 0.503, 0.117, black, 0.111)
  k.box(0, 1.083, 1.336, 0.263, 0.126, 0.123, black)
  for (const s of [-1, 1]) {
    k.box(s * 0.278, 0.627, 1.084, 0.046, 0.249, 0.326, chrome)
    k.box(s * 0.278, 0.76, 1.084, 0.081, 0.064, 0.4, black)
    k.box(s * 0.179, 0.348, 0.756, 0.034, 0.446, 0.034, chrome, 0.778)
  }
  k.box(0, 0.195, 0.61, 0.438, 0.035, 0.17, black)
}

export function novo(k: Kit, w: number, h: number) {
  // Lose a metre to the angled party wall towards the back. Both lights
  // still span the full upright opening at the shopfront.
  const depth = 6.916
  const height = h + 0.16
  const taper = 1.086
  const start = 0.124
  const center = -(depth + start) / 2
  const angle = Math.atan2(taper, depth - start)
  const floor: Vec2[] = [
    [0, -start],
    [w, -start],
    [w - taper, -depth],
    [0, -depth],
  ]
  lid(k, floor, 0, flat('#846d5d'))
  soffit(k, floor, height, flat('#eee8d9'))
  k.box(0.031, height / 2, center, 0.062, height, depth - start, pale)
  k.box((w - taper) / 2, height / 2, -depth + 0.03, w - taper, height, 0.06, pale)
  k.box(
    w - taper / 2 - 0.02,
    height / 2,
    center,
    0.06,
    height,
    Math.hypot(taper, depth - start),
    pale,
    0,
    angle
  )
  for (const z of [-1.233, -3.213, -5.186]) {
    k.at(0.064, 0, z, Math.PI / 2, () => barber(k))
    k.box(1.133, height - 0.032, z, 0.116, 0.062, 1.363, 'light:#fff7e8')
  }
  k.at(w - 0.768, 0, -1.315, -Math.PI / 2 + angle, () => {
    k.box(0, 0.209, 0, 1.755, 0.418, 0.454, timber)
    k.box(0, 0.471, 0, 1.765, 0.105, 0.481, '#624536')
    k.box(0, 0.718, -0.204, 1.757, 0.498, 0.086, '#624536')
  })
  k.at(w - 0.68, 0, -3.838, -Math.PI / 2 + angle, () => {
    k.box(0, 1.124, 0, 1.774, 2.248, 0.093, timber)
    k.box(0, 0.418, 0.184, 1.764, 0.836, 0.346, black)
    for (const [row, y] of [0.848, 1.251, 1.655].entries()) {
      k.box(0, y, 0.161, 1.762, 0.041, 0.324, timber)
      // Boxed pairs of salon products share one carton, with separate labels.
      for (let i = 0; i < 6; i++) {
        const x = (i - 2.5) * 0.26
        const h = 0.201 + ((row + i) % 3) * 0.041
        k.box(x, y + 0.02 + h / 2, 0.183, 0.218, h, 0.143, stock[(i + row) % stock.length])
        for (const s of [-1, 1]) panel(k, x + s * 0.055, y + h * 0.65, 0.258, 0.071, 0.074, pale)
      }
    }
    k.box(0, 2.188, 0.172, 1.682, 0.051, 0.293, 'light:#fff1e0')
  })
  k.at(w / 2 + 0.031, 0, -6.196, 0, () => counter(k, 2.119, timber, black))
}
