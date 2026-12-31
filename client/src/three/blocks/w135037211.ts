import type { Kit } from '../kit'
import { bevel, panel as face, strip as stripe } from '../regional/millPanels'
import { ovalBorder } from '../regional/millWillisJoinery'
import { paintedLine } from '../regional/millLettering'
import { display, post, privateDoor, shopDoor, willisShop } from '../regional/millWillisShops'
import { bistro, counter } from './displayJoinery'
import { bottles, frontRoom, millOpening, shade } from '../regional/millTownRooms'
import type { BuildingDetail } from './types'

// The 2017 existing elevation and the restaurant photo agree on the
// unequal bays, large paired console heads and separate right-hand door.
// https://democracy.cambridge.gov.uk/documents/s40925/Drawing%20Pack%20December%202017.pdf#page=73
// https://www.tucasatapas.co.uk/
// https://cambridgefoodies.me.uk/2024/07/12/tu-casa-tapas-on-mill-road/
// https://www.google.com/maps/@?api=1&map_action=pano&pano=kDKgX2K48oLrqacfi1PbGA&heading=213&pitch=11&fov=65
const white = '#f4f2e9',
  charcoal = '#404556',
  gold = '#eabc62',
  etch = '#cee4df'

// A banded barrel by the host stand, crockery and ornaments behind the
// small tables. The view between the tables continues through to the bar.
// https://cambridgefoodies.me.uk/2024/07/12/tu-casa-tapas-on-mill-road/
function tapas(k: Kit, x: number, w: number) {
  const wood = '#64422e',
    tomato = '#a34732'
  frontRoom(k, x, w, 6.317, '#deb981', '#91654a', () => {
    for (const z of [-0.59, -2.563, -4.511]) {
      k.box(0, 2.825, z, w, 0.17, 0.196, '#59402f')
      for (const side of [-1, 1]) {
        if (z === -0.59) {
          for (const dx of [-0.323, 0.323]) shade(k, side * 1.294 + dx, z, 2.274, '#bb8153')
        } else shade(k, side * 1.191, z, 2.24, '#bb8153')
      }
    }
    for (const s of [-1, 1]) {
      const u = s * 1.331
      for (const z of s === 1 ? [-3.136] : [-1.183, -3.136]) {
        k.at(u, 0, z, Math.PI / 2, () => bistro(k, wood, '#593b32'))
        k.cyl(u, 0.773, z + 0.139, 0.117, 0.086, 0.046, '#edc483', 10)
        k.cyl(u, 0.798, z + 0.139, 0.089, 0.089, 0.009, tomato, 10)
      }
      k.box(s * (w / 2 - 0.074), 1.58, -2.584, 0.102, 0.092, 4.62, wood)
      for (const z of [-0.873, -2.241, -3.619]) {
        const a = s * (w / 2 - 0.135)
        k.cyl(a, 1.798, z, 0.146, 0.146, 0.062, '#fff2de', 10, 0, 0, Math.PI / 2)
        k.cyl(
          a - s * 0.035,
          1.798,
          z,
          0.085,
          0.085,
          0.015,
          z === -2.241 ? tomato : charcoal,
          10,
          0,
          0,
          Math.PI / 2
        )
      }
    }
    // Tapered staves and dark hoops of the barrel just inside the right light.
    for (const s of [-1, 1]) {
      k.cyl(
        1.281,
        0.459 + s * 0.229,
        -0.868,
        s < 0 ? 0.342 : 0.286,
        s < 0 ? 0.286 : 0.342,
        0.459,
        '#965e39',
        12
      )
      k.cyl(1.281, 0.459 + s * 0.306, -0.868, 0.317, 0.317, 0.065, charcoal, 12)
    }
    k.cyl(1.281, 0.459, -0.868, 0.347, 0.347, 0.056, charcoal, 12)
    k.cyl(1.281, 0.935, -0.868, 0.348, 0.348, 0.034, wood, 12)
    k.box(1.266, 0.981, -0.855, 0.331, 0.056, 0.251, '#f2e0c6', 0, -0.19)
    k.at(-0.253, 0, -4.906, 0, () => counter(k, 3.061, tomato, wood))
    for (const y of [1.117, 1.572]) {
      k.box(0, y, -6.109, 3.358, 0.056, 0.322, wood)
      for (const side of [-1, 1]) bottles(k, side * 0.735, y + 0.028, -6.042, 8)
    }
  })
}

// The two printed sprays are mirrored. Draw the outlines of the leaves in
// the plane of the signboard, keeping the fascia visible through the petals.
function fan(k: Kit, x: number) {
  for (let i = -4; i <= 4; i++) {
    const a = i * 0.339,
      c = Math.cos(a),
      s = Math.sin(a)
    const tip = x + s * 0.457,
      y = 2.817 + c * 0.433
    const stem = x + s * 0.158,
      b = 2.817 + c * 0.159
    for (const side of [-1, 1]) {
      const u = x + s * 0.334 + side * c * 0.049,
        v = 2.817 + c * 0.315 - side * s * 0.044
      stripe(k, stem, b, u, v, 0.291, 0.014, gold)
      stripe(k, u, v, tip, y, 0.291, 0.014, gold)
    }
    stripe(k, x, 2.817, stem, b, 0.291, 0.016, gold)
  }
}

function roundel(k: Kit, x: number) {
  ovalBorder(k, x, 1.557, 0.241, 0.886, 1.101, 0.029, etch, 20)
  for (const s of [-1, 1]) {
    face(k, x, 1.557 + s * 0.099, 0.242, 0.592, 0.018, etch)
    for (let i = -2; i <= 2; i++) {
      const dx = i * 0.101
      const y = 1.557 + s * (0.336 - 0.037 * Math.abs(i))
      stripe(k, x, 1.557 + s * 0.135, x + dx, y, 0.242, 0.017, etch)
      k.tri(
        [x + dx, y + 0.028 * s, 0.242],
        [x + dx * 0.824 - 0.034, y - 0.046 * s, 0.242],
        [x + dx * 0.824 + 0.034, y - 0.046 * s, 0.242],
        etch
      )
    }
  }
  paintedLine(k, x, 1.557, 0.246, 0.601, 0.107, 'TU CASA', etch)
}

function restaurant(k: Kit, w: number) {
  for (const y of [4.223, 5.827]) k.box(0, y, 0.019, w, 0.108, 0.061, 'brick:#a65d47')
  const left = 0.145 - w / 2,
    right = w / 2 - 1.173,
    entry = (left + right) / 2
  k.box(0, 3.096, 0.132, w - 0.025, 0.693, 0.242, charcoal)
  k.box(0, 3.453, 0.138, w - 0.015, 0.106, 0.322, '#2c2c33')
  for (const y of [3.323, 3.377, 3.427]) k.box(0, y, 0.247, w - 0.049, 0.031, 0.121, '#343845')
  face(k, entry, 3.046, 0.272, right - left, 0.547, '#515667')
  k.sign(entry, 3.055, 0.291, 1.529, 0.418, 'TU CASA', 'transparent', white, 0, {
    weight: 600,
    tracking: 0.042,
    height: 0.944,
    raised: true,
    pixelsPerMetre: 258,
  })
  privateDoor(k, right + 0.644, 0.952, '#9e254b', '#672331')
  tapas(k, entry, right - left - 0.195)
  shopDoor(k, entry, 0.981, white, null, 0.198)
  // Air grille over the door and the dark glazed menu case.
  face(k, entry, 2.464, 0.092, 0.417, 0.349, '#d7c5a7')
  for (let row = 0; row < 7; row++) face(k, entry, 2.601 - row * 0.045, 0.098, 0.385, 0.028, '#5f5247')
  k.box(entry, 1.147, 0.127, 0.419, 0.631, 0.04, '#27282b')
  bevel(k, entry, 1.147, 0.153, 0.411, 0.623, 0.016, 0.004, '#d1b887')
  for (let i = 0; i < 12; i++) {
    const section = i % 4 === 0
    face(
      k,
      entry,
      1.408 - i * 0.046,
      0.156,
      section ? 0.157 : 0.26 + 0.052 * Math.sin(3 * i),
      section ? 0.019 : 0.009,
      section ? gold : '#e4daca'
    )
  }
  face(k, entry, 0.146, 0.137, 0.271, 0.065, '#94877b')
  // Small bell box below the left console.
  k.box(left, 2.384, 0.283, 0.122, 0.135, 0.074, '#e5bf78')
  ovalBorder(k, left, 2.389, 0.327, 0.085, 0.085, 0.027, '#255074', 8)
  for (const s of [-1, 1]) {
    const pier = s < 0 ? left : right
    post(k, pier, white, charcoal, 0.234)
    fan(k, pier - s * 0.664)
    const a = s < 0 ? left + 0.116 : entry + 0.49,
      b = s < 0 ? entry - 0.49 : right - 0.116
    const x = display(k, s, a, b, 0.415, 0.227, white, white, null, false)
    face(k, x, 0.532, 0.128, b - a - 0.059, 0.127, '#3c3027')
    k.box(x, 0.208, 0.232, b - a - 0.087, 0.288, 0.033, white)
    roundel(k, x)
  }
}
const model: BuildingDetail = {
  id: 'w135037211',
  name: 'Tu Casa',
  aliases: ['Tu Casa Tapas Restaurant', '8 Mill Road'],
  shopOpenings: millOpening([1080.9, 277.1], [1076.2, 273.9], 0.243, 1.271, 2.733),
  view: [1085.04, 265.66, 1078.55, 275.5, 3.3],
  ...willisShop({ number: 8, front: [1080.9, 277.1], bay: white, span: 1.391, dormer: 1.794 }, restaurant),
}
export default model
