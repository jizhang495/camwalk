import type { Kit } from '../kit'
import { sheet } from '../regional/homeFinish'
import { alloy, brick, casement, entrance, frame, glass, roofBox } from './lernerCourt'
import type { BuildingDetail } from './types'

// Gillespie Centre, Clare College, 2009. See the west front in vHH's
// 24 October 2012 view and the court front and colonnade in Beyond the Skin.
// https://commons.wikimedia.org/wiki/File:Clare_College,_Cambridge_-_Lerner_Court.jpg
// https://www.arct.cam.ac.uk/sites/default/files/100-symposium-joanna-van-heyningen.pdf
const eaves = 7.4

function librarySide(k: Kit, w: number) {
  // Narrow recessed link beside the cedar, then three deep slots.
  // N Chadwick, 12 January 2014. https://www.geograph.org.uk/photo/3922423
  const step = 3.04,
    slot = 2.26,
    half = step + slot / 2,
    link = 1.56,
    north = w / 2 - link,
    south = w / 2 + 0.17
  // Keep the link in the shadow of the north pier, even though its
  // projection has to fit within the mapped wall clearance.
  k.box(-w / 2 + link / 2, 3.6, 0.026, link, 7.6, 0.11, 'stock:#c5cdd3:#7d7970:0.86')
  k.box(-w / 2 + 0.51, 3.69, 0.112, 0.095, 7.42, 0.104, frame)
  for (const s of [-1, 1]) {
    const end = s > 0 ? south : north
    k.box((s * (end + half)) / 2, 3.15, 0.144, end - half, 6.7, 0.344, brick)
    k.box((s * step) / 2, 3.15, 0.144, step - slot, 6.7, 0.344, brick)
  }
  k.box((south - north) / 2, 6.95, 0.144, north + south, 0.9, 0.344, brick)
  k.box((south - north) / 2, eaves, 0.264, north + south, 0.072, 0.18, 'metal:#857462')

  // Recessed bronze jambs, a dark upper screen and clearer glass below.
  const panes = ['glass:#667a81', 'glass:#575f61', 'glass:#515e68']
  for (const [i, x] of [-step, 0, step].entries()) {
    const l = x - slot / 2, r = x + slot / 2
    k.box(x, 3.23, 0.005, slot, 6.54, 0.03, frame)
    sheet(k, l + 0.08, r - 0.08, 0.06, 2.53, 0.03, panes[i])
    sheet(k, l + 0.08, r - 0.08, 2.53, 6.41, 0.03, 'glass:#454040')
    for (const s of [-1, 1]) {
      k.box(x + s * (slot / 2 - 0.055), 3.24, 0.104, 0.11, 6.47, 0.176, frame)
      k.box(x + s * (slot / 2 - 0.093), 3.24, 0.192, 0.034, 6.47, 0.024, alloy)
    }
    k.box(x, 6.443, 0.12, slot, 0.114, 0.192, frame)
    for (const y of [2.53, 4.34]) k.box(x, y, 0.066, slot - 0.19, 0.076, 0.092, frame)
    k.box(x, 0.018, 0.163, slot, 0.101, 0.324, 'stone:#b3ac9b')
  }
}

function courtSide(k: Kit, w: number) {
  const pitch = 2.91,
    opening = 2.43,
    edge = (3 * pitch + opening) / 2
  // Wide blank end bays. Interrupt the north one for the little return
  // windows beside the junction with the bedroom wing.
  for (const s of [-1, 1]) {
    const span = w / 2 - edge + (s < 0 ? 0.17 : -1.535)
    k.box(s * (edge + span / 2), 3.6, 0.086, span, 7.6, 0.22, brick)
    k.box(s * (edge + 0.4), 3.7, 0.202, 0.031, 7.4, 0.025, 'stock:#968572')
  }
  k.box(w / 2 - 0.2125, 3.6, 0.086, 0.425, 7.6, 0.22, brick)
  for (const [foot, head] of [
    [-0.2, 0.75],
    [2.27, 4.15],
    [5.67, eaves],
  ])
    k.box(w / 2 - 0.98, (head + foot) / 2, 0.086, 1.11, head - foot, 0.22, brick)
  for (const y of [1.51, 4.91]) casement(k, w / 2 - 0.98, y, 1.11, 1.52, glass[1], 0.025, 0.57)
  for (const i of [-1, 0, 1]) k.box(i * pitch, 3.6, 0.086, pitch - opening, 7.6, 0.22, brick)
  k.box(0, 3.41, 0.086, edge * 2, 1.38, 0.22, brick)
  k.box(0, 6.84, 0.086, edge * 2, 1.12, 0.22, brick)

  // Compress the colonnade into the existing solid. The sill, overhead
  // lining and returns give the sliding doors a single continuous recess.
  for (let i = 0; i < 4; i++) {
    const x = (i - 1.5) * pitch
    casement(k, x, 5.19, opening, 2.18, glass[(i + 2) % 4])
    k.box(x, 2.697, 0.093, opening, 0.046, 0.207, '#8a684b')
    if (i === 0) entrance(k, x, 0.062, opening)
    else if (i === 3) {
      k.box(x, 1.27, 0.035, opening, 2.82, 0.088, '#795337')
      for (let j = -5; j <= 5; j++)
        k.box(x + j * 0.207, 1.32, 0.083, 0.19, 2.7, 0.035, j % 3 ? '#946d48' : '#a27950')
      k.sign(x, 1.62, 0.112, 2.07, 0.156, 'THE GILLESPIE CENTRE', 'transparent', '#e9dcc7', 0, {
        border: false,
        weight: 500,
        tracking: 0.067,
        pixelsPerMetre: 320,
      })
    } else {
      k.box(x, 1.355, 0.021, opening, 2.69, 0.055, frame)
      k.box(x, 1.2, 0.057, opening - 0.11, 2.23, 0.037, glass[i])
      k.box(x + (i === 1 ? -0.71 : 0.71), 1.2, 0.086, 0.052, 2.29, 0.055, frame)
      for (let j = 0; j < 4; j++)
        k.box(x, 2.41 + j * 0.079, 0.069, opening - 0.15, 0.039, 0.071, 'metal:#584b3d')
      k.box(x, 0.027, 0.081, opening, 0.097, 0.228, 'stone:#aaa08e')
    }
  }
}

export default {
  id: 'w87201084',
  name: 'Gillespie Centre',
  aliases: ['Lerner Court', 'Gillespie Centre, Clare College'],
  // From the public pedestrian approach beside the University Library.
  view: [-599.93, -159.763, -583.09, -159.85, 3.68],
  eaves,
  roofRise: 0,
  wall: brick,
  roof: alloy,
  extra(k) {
    k.at(-578.18, eaves, -159.89, Math.PI / 2 + 0.01, () => roofBox(k, 12.85, 7.27, 1.73, true))
  },
  facade(k, { w, x, z }) {
    if (z < -169) return true // Shared wall with the north range
    if (w > 17) {
      if (x < -580) librarySide(k, w)
      else courtSide(k, w)
    } else {
      // South passage in the map terminates near the eastern corner.
      const door = w / 2 - 1.34
      k.box(-1.22, 3.6, 0.074, w - 2.44, 7.6, 0.2, brick)
      k.box(w / 2 - 0.12, 3.6, 0.074, 0.24, 7.6, 0.2, brick)
      k.box(door, 5.05, 0.074, 2.2, 4.7, 0.2, brick)
      entrance(k, door, 0.05, 2.2)
    }
    k.box(0, eaves, 0.05, w > 17 ? w + 0.04 : w + 0.44, 0.065, 0.344, 'metal:#857462')
    return true
  },
} satisfies BuildingDetail
