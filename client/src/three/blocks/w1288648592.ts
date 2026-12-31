import type { Kit } from '../kit'
import { counter, shelves } from './displayJoinery'
import { espresso } from './marketStreetDisplays'
import type { BuildingDetail } from './types'
import { front, upper, soot, fascia, blade, door, display, iron, sans } from '../GreenSouth'

// https://www.geograph.org.uk/photo/7725454
// https://knoops.com/uk/pages/store-locations/cambridge-1
// The entrance spans the chamfer at the lane, the Georgian windows face north.
const black = '#212026'
const cream = '#efe6d6'
const oak = 'weatheredOak:#b18965'

// One continuous floor wraps around the chamfer. Set out in Green Street
// coordinates so the 28A stair and the lane beyond the return stay solid.
function chocolateBar(k: Kit) {
  const outline = [
    [-1.519, 0.032],
    [2.78, 0.032],
    [4.524, -1.494],
    [4.909, -4.58],
    [4.6, -4.58],
    [4.6, -6.176],
    [-1.519, -6.176],
  ]
  for (const y of [0, 2.52]) {
    for (const [i, [x, z]] of outline.entries()) {
      const [u, v] = outline[(i + 1) % outline.length]
      k.tri([1.5, y, -3.09], [x, y, z], [u, y, v], y ? cream : '#b5a897')
    }
  }
  k.box(-1.519, 1.26, -3.07, 0.07, 2.52, 6.218, cream)
  k.box(1.541, 1.26, -6.176, 6.154, 2.52, 0.08, cream)
  k.box(4.6, 1.26, -5.373, 0.08, 2.52, 1.606, cream)
  k.box(4.746, 1.26, -4.58, 0.32, 2.52, 0.067, black)
  k.at(-1.295, 0, -2.046, Math.PI / 2, () => shelves(k, 2.49, oak, [cream, '#d3b790', '#574436', black], 5))
  k.at(0.677, 0, -4.012, 0, () => counter(k, 3.994, oak, '#d2b99a'))
  k.at(-0.593, 0.94, -4.012, 0, () => espresso(k, black, cream))
  // Mixing station and jars graded from white to dark chocolate.
  for (let i = 0; i < 6; i++) {
    const x = 0.11 + i * 0.165
    k.cyl(
      x,
      1.036,
      -3.961,
      0.07,
      0.07,
      0.192,
      ['#e2ce9d', '#ac7349', '#743e2b', '#5a3326', '#42251e', '#2b201c'][i],
      8
    )
    k.cyl(x, 1.146, -3.961, 0.073, 0.073, 0.031, black, 8)
    k.box(x, 1.06, -3.893, 0.081, 0.044, 0.009, cream)
  }
  for (let i = 0; i < 3; i++) {
    const x = -0.542 + i * 1.257
    k.box(x, 1.791, -6.059, 1.207, 1.095, 0.089, black)
    k.sign(x, 2.132, -6.007, 1.02, 0.129, ['Chocolate', 'Milkshakes', 'Coffee'][i], black, cream, 0, sans)
    for (let j = 0; j < 5; j++) {
      k.box(x - 0.16, 1.929 - j * 0.109, -6.009, j % 2 ? 0.559 : 0.683, 0.027, 0.009, cream)
      k.box(x + 0.404, 1.929 - j * 0.109, -6.009, 0.12, 0.027, 0.009, '#b89771')
    }
    k.box(x, 2.483, -3.394, 0.053, 0.064, 4.465, black)
    k.box(x, 2.447, -3.394, 0.046, 0.012, 4.461, '!#ffe4b5')
  }
  k.at(4.689, 0, -3.072, 1.446, () => {
    // The three stools face out of the return window.
    k.box(0, 0.873, -0.25, 2.694, 0.071, 0.432, oak)
    for (const x of [-0.885, 0, 0.885]) {
      k.box(x, 0.721, -0.109, 0.036, 0.262, 0.033, iron)
      k.rod(x, 0.621, -0.109, x, 0.841, -0.347, 0.015, iron, 6)
      k.cyl(x, 0.032, -0.813, 0.191, 0.213, 0.064, iron, 10)
      k.cyl(x, 0.334, -0.813, 0.035, 0.035, 0.566, iron, 8)
      k.cyl(x, 0.64, -0.813, 0.186, 0.186, 0.069, black, 10)
      k.box(x, 2.27, -0.321, 0.012, 0.5, 0.012, black)
      k.cyl(x, 1.941, -0.321, 0.086, 0.127, 0.176, black, 8)
      k.cyl(x, 1.846, -0.321, 0.122, 0.122, 0.019, '!#ffe4b5', 8)
    }
    k.cyl(0.107, 0.987, -0.257, 0.06, 0.045, 0.156, '#663825', 8)
    k.cyl(0.107, 1.073, -0.257, 0.062, 0.062, 0.016, cream, 8)
  })
}

export default {
  id: 'w1288648592',
  name: 'Knoops',
  aliases: ['28 Green Street', 'Knoops Cambridge'],
  view: [97.93, -289.34, 101.51, -285.72, 3.09],
  wall: soot,
  shopOpenings: [
    { from: [105.8, -288.34], to: [101.081, -285.451], head: 2.659, span: [0.226, 1] },
    { from: [101.081, -285.451], to: [100.397, -283.262], head: 2.659 },
    { from: [100.397, -283.262], to: [106.38, -270.02], head: 2.659, span: [0, 0.211] },
  ],
  shell(b) {
    return { ...b, points: [...b.points.slice(0, 4), [101.081, -285.451], [100.397, -283.262], b.points[5]] }
  },
  facade(k, face) {
    const { w } = face
    const room = 'plateGlass:#abb8bf'
    if (front(face)) {
      upper(k, face, [-0.119, 0.269])
      fascia(k, 0.592, w - 1.14, black, 'KNOOPS')
      display(k, 0.592, w - 1.18, black, room, 0.574)
      k.at(0, 0.155, 0, 0, () => chocolateBar(k))
      for (const x of [-0.372, 1.548]) {
        k.box(x, 0.427, -0.212, 1.703, 0.544, 0.445, black)
        k.box(x, 0.726, -0.212, 1.731, 0.092, 0.457, oak)
        k.box(x, 2.55, -0.153, 1.735, 0.174, 0.144, black)
        k.box(x, 2.463, -0.153, 1.717, 0.039, 0.082, '!#ffe094')
        for (let j = 0; j < 8; j++) {
          const u = x + (j - 3.5) * 0.179
          k.box(u, 0.916, -0.126, 0.156, 0.283, 0.102, x > 0 ? black : '#dbcebb')
          const tint = x > 0 ? cream : black
          k.box(u, 0.968, -0.074, 0.1, 0.046, 0.005, tint)
          k.box(u, 0.861, -0.074, 0.084, 0.01, 0.005, tint)
        }
        for (const side of [-1, 1]) {
          const grade = x > 0 ? (side > 0 ? '85%' : '70%') : side > 0 ? '54%' : '34%'
          k.sign(x + side * 0.358, 0.723, 0.021, 0.248, 0.087, grade, black, cream, 0, sans)
        }
      }
      for (const [j, title] of ['Milkshakes', 'Coffees'].entries())
        k.sign(-0.372 + 1.92 * j, 2.151, 0.159, 1.153, 0.132, title, 'transparent', '#f8e9cd', 0, sans)
      k.box(0.592, 1.611, 0.131, 0.061, 2.07, 0.071, black)
      k.box(-w / 2 + 0.59, 1.656, 0.078, 1.156, 3.291, 0.108, 'plaster:#e9dfd5')
      k.box(-w / 2 + 0.59, 1.222, 0.152, 0.914, 2.405, 0.058, black)
      k.sign(-w / 2 + 0.59, 1.768, 0.192, 0.291, 0.139, '28A', 'transparent', '#c9b999', 0, sans)
      blade(k, -w / 2 + 1.396, 3.864, black, 'KNOOPS')
      k.rod(-w / 2 + 1.308, 2.744, 0.103, -w / 2 + 1.308, 2.744, 0.695, 0.029, iron)
      k.cyl(-w / 2 + 1.308, 2.744, 0.698, 0.268, 0.268, 0.069, '#efeee7', 32, 0, 0, Math.PI / 2)
      for (const s of [-1, 1])
        k.sign(
          -w / 2 + 1.308 + s * 0.04,
          2.744,
          0.698,
          0.238,
          0.305,
          'K',
          'transparent',
          black,
          (s * Math.PI) / 2,
          sans
        )
    } else if (w < 2.4 && face.x < 101) {
      door(k, 0, w, black, room)
      fascia(k, 0, w, black, '28')
    } else if (Math.sin(face.yaw) < -0.8 && w > 10) {
      const x = -w / 2 + 1.574
      fascia(k, x, 3.15, black)
      display(k, x, 3.15, black, room, 0.57)
      for (const s of [-1, 1]) k.box(x + s * 0.581, 1.645, 0.158, 0.055, 2.131, 0.077, black)
      k.cyl(x + 1.669, face.h / 2, 0.119, 0.058, 0.058, face.h, iron)
    } else return false
    return true
  },
} satisfies BuildingDetail
