import type { Kit } from '../kit'
import { bistro, counter, lining } from './displayJoinery'
import { spray } from './planting'
import type { BuildingDetail } from './types'
import { front, upper, fascia, blade, door, display, sans } from '../GreenSouth'

// https://www.tagvenue.com/venues/cambridge/58252/bill-s-cambridge-restaurant
// https://www.opentable.com/r/bills-restaurant-and-bar-cambridge
const wood = 'weatheredOak:#a67248'
const brass = 'metal:#be9659'
const ivory = '#fff2da'
const glow = '!#ffe29d'

// The tables are set back from the multi-light windows. Leave a sightline
// from the offset doors to the green bar and its illuminated bottle shelves.
function diningRoom(k: Kit, w: number) {
  lining(k, w - 0.235, 2.52, 7.58, '#e4cba9', 'weatheredOak:#80563f')
  const green = '#355648'
  k.at(0.33, 0, -5.68, 0, () => counter(k, 5.215, green, wood))
  k.box(0.33, 1.25, -7.47, 5.9, 2.5, 0.106, green)
  for (const s of [-1, 1]) {
    const x = 0.33 + s * 1.39
    k.box(x, 1.514, -7.4, 2.684, 1.608, 0.071, brass)
    k.box(x, 1.514, -7.357, 2.584, 1.504, 0.041, 'glass:#716453')
    for (const y of [1.107, 1.678]) {
      k.box(x, y, -7.197, 2.649, 0.059, 0.295, wood)
      k.box(x, y + 0.503, -7.102, 2.545, 0.019, 0.045, glow)
      for (let i = -5; i <= 5; i++) {
        const u = x + 0.216 * i
        const tint = ['#794528', '#365441', '#903723', '#ab733a'][(i + 6 + s) % 4]
        const h = 0.198 + (i % 2 ? 0.052 : 0)
        k.cyl(u, y + 0.03 + h / 2, -7.156, 0.054, 0.061, h, tint, 6)
        k.cyl(u, y + h + 0.087, -7.156, 0.019, 0.036, 0.115, tint, 6)
        k.box(u, y + 0.135, -7.098, 0.076, 0.092, 0.009, i % 3 ? ivory : '#d39849')
      }
    }
    // Brass-framed mirrors and trailing plants above the side panelling.
    k.at(s * (w / 2 - 0.39), 0, -3.426, (-s * Math.PI) / 2, () => {
      k.box(0, 1.26, -0.109, 6.6, 2.52, 0.222, '#e4cba9')
      k.box(0, 0.509, 0.034, 6.6, 1.018, 0.06, green)
      k.box(0, 1.037, 0.064, 6.6, 0.055, 0.124, wood)
      for (const x of [-2.14, 0, 2.14]) {
        k.box(x, 1.687, 0.03, 1.387, 1.076, 0.054, brass)
        k.box(x, 1.687, 0.063, 1.283, 0.964, 0.016, 'glass:#778077')
        spray(k, x - 0.525, 2.205, 0.148, 0.267)
      }
    })
  }
  for (const [x, z, turn] of [
    [-2.676, -1.196, 0.16],
    [-0.949, -1.544, -0.49],
    [2.589, -1.327, -0.2],
    [-2.099, -3.558, -0.116],
    [2.234, -3.543, 0.24],
  ]) {
    k.at(x, 0, z, turn, () => {
      bistro(k, wood, turn < 0 ? '#b75834' : '#927439')
      k.cyl(-0.182, 0.761, 0, 0.111, 0.087, 0.021, ivory, 10)
      k.box(-0.182, 0.779, 0, 0.072, 0.014, 0.154, '#d5a584')
      k.cyl(0, 0.833, -0.168, 0.033, 0.059, 0.165, '#487066', 8)
      spray(k, 0, 0.994, -0.166, 0.128, '#c74c4a')
    })
    const y = turn < 0 ? 1.878 : 2.022
    k.box(x, (2.52 + y) / 2, z, 0.014, 2.52 - y, 0.014, brass)
    k.cyl(x, y, z, 0.133, 0.235, 0.242, '#c18646', 10)
    k.cyl(x, y - 0.127, z, 0.224, 0.224, 0.013, glow, 10)
  }
  // Host desk at the left of the path, with upright menus.
  k.box(-0.476, 0.51, -2.804, 0.739, 1.02, 0.482, green)
  k.box(-0.476, 1.043, -2.804, 0.792, 0.046, 0.518, wood)
  for (let j = 0; j < 5; j++)
    k.box(-0.633 + j * 0.039, 1.221, -2.842, 0.032, 0.321, 0.222, j % 2 ? '#843742' : '#733b2f', 0, 0, -0.17)
}

export default {
  id: 'w1288648591',
  name: 'Bill’s',
  aliases: ["Bill's", 'Bill’s Cambridge', '34 Green Street', '35 Green Street', '34–35 Green Street'],
  view: [123.92, -306.2, 126.92, -301.27, 3.08],
  wall: 'stock:#cebc9a',
  shopOpenings: [{ from: [130.36, -303.39], to: [123.47, -299.16], head: 2.659, span: [0.012, 0.988] }],

  facade(k, face) {
    const { w } = face
    if (!front(face)) return false
    upper(k, face, [-0.263, 0.226], 'stock:#cebc9a')
    const green = '#355648',
      frame = '#6f8d7b',
      gold = '#edd583',
      room = 'plateGlass:#aab6b3'
    fascia(k, 0, w, green)
    k.sign(-2.118, 3.013, 0.276, 1.638, 0.532, 'Bill’s', 'transparent', gold, 0, {
      border: false,
      weight: 500,
      font: 'Georgia',
      height: 0.997,
      raised: true,
    })
    k.sign(0.941, 3, 0.276, 3.438, 0.147, '• CAFÉ • RESTAURANT • BAR •', 'transparent', gold, 0, sans)
    k.sign(3.49, 3, 0.276, 0.71, 0.141, 'Nº 34–35', 'transparent', gold, 0, sans)
    door(k, 0.56, 1.571, frame, room)
    display(k, (-w / 2 - 0.222) / 2, w / 2 - 0.222, frame, room, 0.386)
    display(k, (w / 2 + 1.347) / 2, w / 2 - 1.347, frame, room, 0.386)
    for (const x of [-2.953, -2.064, -1.179, 1.773]) k.box(x, 1.545, 0.137, 0.081, 2.244, 0.083, frame)
    // The orange valance seen from the pavement has a scalloped lower
    // edge. Small bulbs hang from the underside facing the dining room.
    k.box(0, 2.698, 0.535, w - 0.213, 0.074, 0.981, '#dc601f', 0.303)
    k.box(0, 2.441, 0.99, w - 0.213, 0.248, 0.049, '#ec6b22')
    const count = 36
    for (let i = 0; i < count; i++) {
      const x = (w - 0.213) * ((i + 0.5) / count - 0.5)
      k.cyl(x, 2.346, 0.985, 0.113, 0.113, 0.046, '#ec6b22', 12, Math.PI / 2)
      if (i % 2 === 0) k.ball(x, 2.28, 0.942, 0.031, 0.042, 0.031, '!#ffd68e')
    }
    blade(k, 0.07, 4.021, green, 'Bill’s', gold)
    k.at(0, 0.155, 0.032, 0, () => diningRoom(k, w))
    // Cut-stone urn silhouetted in the broad right-hand display.
    const urn = 2.959
    k.box(urn, 0.284, -0.219, 0.746, 0.257, 0.518, frame)
    k.box(urn, 0.458, -0.219, 0.384, 0.094, 0.367, 'portland:#bdac8a')
    k.box(urn, 0.554, -0.219, 0.154, 0.161, 0.159, 'portland:#ddc7ac')
    k.ball(urn, 0.781, -0.219, 0.326, 0.188, 0.21, 'portland:#e6d6b6')
    k.box(urn, 0.89, -0.219, 0.688, 0.086, 0.45, 'portland:#caba9a')
    for (let j = 0; j < 16; j++) {
      const a = j * 2.4,
        x = urn + 0.39 * Math.cos(a),
        y = 1.27 + 0.211 * Math.sin(a)
      k.rod(urn, 0.905, -0.219, x, y, -0.219, 0.013, '#45502e')
      k.ball(x, y, -0.219, 0.097, 0.143, 0.059, j % 2 ? '#465834' : '#758249')
    }
    return true
  },
} satisfies BuildingDetail
