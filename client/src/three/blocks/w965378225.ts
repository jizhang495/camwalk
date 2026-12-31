import { streetThreshold } from '../coreFrontage'
import type { Kit } from '../kit'
import { panel } from '../wallPanel'
import { dressForm } from './displayForms'
import { counter, lining } from './displayJoinery'
import { glazedEntrance } from './shopDisplays'
import { checkout, coatStand, knitTable } from './trinityOutfitters'
import { sash } from './trumpingtonSashes'
import type { BuildingDetail } from './types'

// Two walls at the bend, facing the corresponding Bridge Street stops.
// The door axes are the fifth and third bays of the earlier elevations.
// https://capturingcambridge.org/centre/bridge-street/4-bridge-street/
// https://sohofineart.co.uk/gallery/cambridge/
const id = 'w965378225'
const ink = '#202022'
const iron = 'metal:#464544'
const oak = 'weatheredOak:#a47754'
const brass = 'metal:#c59b65'
const cream = '#efeadd'
const sides = [-1, 1]

function menswear(k: Kit, w: number, h: number) {
  lining(k, w, h, 7.45, '#bba58c', oak)
  const cloth = ['#34434c', '#7f8361', '#374b6b', '#c2ab8f', '#934c33']
  const wool = ['#a47950', '#413b3b', '#d5c7ac', '#7b3e31', '#525c51']
  k.at(0, -0.22, 0, 0, () => {
    for (const s of sides) {
      coatStand(k, s * (w / 2 - 0.405), -2.66, (-s * Math.PI) / 2, cloth)
      coatStand(k, s * (w / 2 - 0.405), -5.02, (-s * Math.PI) / 2, wool)
      coatStand(k, s * 2.82, -6.949, 0, cloth)
    }
    checkout(k, 0, -5.842, 0, '#403b33')
    knitTable(k, -2.939, -2.988, 0.126, wool)
    knitTable(k, 0.364, -3.247, -0.183, cloth)
    knitTable(k, 3.781, -0.689, 0, wool)
  })
  // Window plinth with workwear and knitwear, then a low run of shoes.
  k.box(-2.17, 0.174, -0.412, 5.832, 0.348, 0.842, ink)
  for (const [i, x] of [-4.113, -2.831, -0.453].entries()) {
    k.at(x, 0, -0.635, (1 - i) * 0.241, () =>
      dressForm(k, 0, 0.348, [cloth[1], cloth[2], wool[3]][i], i === 1 ? 'breton' : 'jacket')
    )
  }
  for (let j = 0; j < 3; j++) {
    const y = 0.522 + j * 0.349
    k.box(-1.632, y, -0.38, 1.04, 0.039, 0.454, oak)
    for (const s of sides) {
      const x = -1.632 + s * 0.219
      k.box(x, y + 0.039, -0.361, 0.321, 0.038, 0.14, cream)
      k.box(x, y + 0.098, -0.361, 0.315, 0.081, 0.132, wool[j + 1])
      k.box(x + 0.061, y + 0.169, -0.361, 0.151, 0.076, 0.127, wool[j + 1])
    }
  }
  for (const s of sides) k.box(-1.632 + 0.495 * s, 0.793, -0.514, 0.03, 0.891, 0.03, iron)
  k.sign(0, 1.882, -7.397, 2.326, 0.249, 'SEVENWOLVES', 'transparent', ink, 0, {
    border: false,
    tracking: 0.086,
  })
}

// Original abstract landscapes in shadow-box frames. Keep the frame,
// slip, canvas and marks at separate depths behind the shop glazing.
function canvas(k: Kit, x: number, y: number, z: number, w: number, h: number, index: number) {
  const palettes = [
    ['#516d85', '#9bacac', '#26424e', '#de9b5c'],
    ['#c88b66', '#e2b689', '#7d3e3d', '#f0d495'],
    ['#aaa395', '#7c9293', '#465c5a', '#f6d8a0'],
  ]
  const [sky, hill, land, sun] = palettes[index % 3]
  k.box(x, y, z, w, h, 0.083, index % 2 ? ink : '#765a45')
  panel(k, x, y, z + 0.043, w - 0.061, h - 0.061, cream)
  const a = (w - 0.163) / 2,
    b = (h - 0.163) / 2
  panel(k, x, y, z + 0.046, 2 * a, 2 * b, sky)
  const sign = index % 2 ? -1 : 1
  const radius = Math.min(a, b) * 0.285
  k.cyl(x + sign * 0.42 * a, y + 0.387 * b, z + 0.053, radius, radius, 0.008, sun, 16, Math.PI / 2)
  k.tri([x - a, y - b, z + 0.061], [x + a, y - b, z + 0.061], [x + sign * a, y + 0.163 * b, z + 0.061], hill)
  k.tri([x - a, y - b, z + 0.064], [x + a, y - b, z + 0.064], [x - sign * a, y + 0.011 * b, z + 0.064], land)
  for (let i = 0; i < 3; i++)
    panel(
      k,
      x - sign * (0.415 - 0.117 * i) * a,
      y - (0.65 + i * 0.106) * b,
      z + 0.067,
      a * (0.479 + 0.112 * i),
      0.014,
      sun
    )
}

function gallery(k: Kit, w: number, h: number) {
  lining(k, w, h, 6.82, '#efe9df', 'weatheredOak:#bfa685')
  for (let j = 0; j < 5; j++) canvas(k, (j - 2) * 1.717, 1.53, -6.732, 1.376, j % 2 ? 1.662 : 1.154, j + 1)
  for (const s of sides) {
    k.at(s * (w / 2 - 0.088), 0, -3.195, (-s * Math.PI) / 2, () => {
      for (let i = -1; i <= 1; i++) canvas(k, 1.664 * i, 1.445, 0, 1.215, 1.482, i + 3 + s)
    })
  }
  k.at(-2.777, 0, -4.701, -0.144, () => counter(k, 1.713, '#787775', cream))
  // Thin suspended frames leave an open sightline into the rear gallery.
  for (const [index, x] of [-3.161, -0.797, 3.094].entries()) {
    const y = index === 1 ? 1.417 : 1.573
    const height = index === 1 ? 1.405 : 1.049
    const top = y + height / 2
    for (const s of sides) k.cyl(x + s * 0.468, (h + top) / 2, -0.426, 0.008, 0.008, h - top, iron, 5)
    canvas(k, x, y, -0.426, index === 1 ? 1.124 : 1.631, height, index)
    k.box(x, y - height / 2 - 0.064, -0.422, 0.192, 0.094, 0.014, cream)
  }
  // A loop of burnished bronze on a narrow pedestal.
  k.box(1.226, 0.491, -2.979, 0.705, 0.982, 0.678, cream)
  k.box(1.226, 1.016, -2.979, 0.611, 0.071, 0.504, ink)
  const p = (i: number): [number, number, number] => {
    const a = (i * Math.PI) / 10
    return [1.226 + 0.283 * Math.sin(a), 1.576 + 0.492 * Math.cos(a), -2.979 + 0.149 * Math.sin(2 * a)]
  }
  for (let i = 0; i < 20; i++) k.rod(...p(i), ...p(i + 1), 0.061, brass, 7)
}

function shop(k: Kit, w: number, axis: number, floor: number, fashion: boolean) {
  const trim = fashion ? ink : '#29323d'
  const width = fashion ? 1.26 : 1.3
  const head = 2.815
  const sill = floor + (fashion ? 0.269 : 0.364)
  const base = k.scope === 'district' ? -0.458 : 0
  k.at(0, floor, 0.026, 0, () => (fashion ? menswear : gallery)(k, w - 0.153, head - floor))
  k.at(axis, floor - 0.009, -0.027, 0, () => glazedEntrance(k, width, head - floor, trim, false, true))
  k.box(axis, (floor + base) / 2, 0.094, width, floor - base, 0.239, 'stone:#a99985')
  for (const s of sides) {
    const edge = axis + (s * width) / 2
    const span = w / 2 - s * edge
    const x = edge + (s * span) / 2
    const panes = fashion ? (s < 0 ? 4 : 2) : s < 0 ? 2 : 1
    k.box(x, (sill + base) / 2, 0.106, span, sill - base, 0.259, trim)
    k.box(x, sill, 0.115, span, 0.061, 0.31, trim)
    panel(k, x, (head + sill) / 2, 0.158, span, head - sill, 'plateGlass:#bfced0')
    for (let i = 0; i <= panes; i++) {
      const jamb = i === 0 || i === panes
      k.box(
        edge + s * (0.089 + ((span - 0.178) * i) / panes),
        (head + base) / 2,
        0.102,
        jamb ? 0.181 : 0.052,
        head - base,
        jamb ? 0.272 : 0.153,
        trim
      )
    }
    k.box(x, head - 0.381, 0.176, span, 0.066, 0.093, trim)
  }
  k.box(0, head + 0.25, 0.092, w, 0.51, 0.243, trim)
  for (const y of [head, head + 0.5]) k.box(0, y, 0.129, w + 0.052, 0.068, 0.321, trim)
  k.sign(
    0,
    head + 0.245,
    0.222,
    fashion ? 3.429 : 3.152,
    0.292,
    fashion ? 'SEVENWOLVES' : 'SOHO FINE ART',
    'transparent',
    cream,
    0,
    { border: false, tracking: 0.078, weight: fashion ? 600 : 400 }
  )
}

const menswearSpan: [number, number] = [0.332, 0.987]
const gallerySpan: [number, number] = [0.119, 0.946]
export default {
  id,
  name: '3–4 Bridge Street',
  view: [109.2, -436.8, 110.02, -440.63, 1.68],
  shopOpenings: [
    { from: [103.49, -451.19], to: [112.19, -437.11], span: menswearSpan, head: 2.815 },
    { from: [112.19, -437.11], to: [119.45, -428.39], span: gallerySpan, head: 2.815 },
  ],
  facade(k, face) {
    const { a, b, w, h } = face
    const fashion = a[0] === 103.49 && b[0] === 112.19
    if (!fashion && !(a[0] === 112.19 && b[0] === 119.45)) return false
    const [left, right] = fashion ? menswearSpan : gallerySpan
    const centre = w * ((left + right) / 2 - 0.5)
    const axis = w * (fashion ? 0.25 : 0.125)
    const floor = streetThreshold(k, id, face, axis) + 0.076
    k.at(centre, 0, 0, 0, () => shop(k, w * (right - left), axis - centre, floor, fashion))

    // Keep the earlier six and four upstairs bays and the pair of ground
    // lights north of the menswear shop. The roof follows the height survey.
    const n = fashion ? 6 : 4
    for (let i = 0; i < n; i++) {
      const x = w * ((i + 0.5) / n - 0.5)
      sash(k, x, h * 0.765, 1.405, 1.818, 0, 3)
      if (fashion && i < 2) sash(k, x, 1.891, 1.384, 1.769, 0, 3)
    }
    k.box(0, h - 0.14, 0.042, w, 0.24, 0.255, '#60584f')
    k.box(0, h - 0.126, 0.166, w, 0.097, 0.121, iron)
    const pipe = -w / 2 + 0.214
    const low = streetThreshold(k, id, face, pipe) - 0.035
    k.cyl(pipe, (h + low) / 2, 0.198, 0.049, 0.052, h - low - 0.112, iron, 8)
    k.box(pipe, h - 0.36, 0.201, 0.204, 0.278, 0.19, iron)
    k.box(pipe, low + 0.226, 0.174, 0.143, 0.452, 0.161, 'metal:#393738')
    return true
  },
} satisfies BuildingDetail
