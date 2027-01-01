import type { Kit } from '../kit'
import { arched, flat, onSite, plate, sides } from '../regional/hillsVillas'
import { pitched } from '../regional/placeParts'
import { length } from '../streetPlan'
import { grocery } from './brookfieldsGroceries'
import { counter, lining } from './displayJoinery'
import { radialStock } from './radialStock'
import type { BuildingDetail } from './types'

// Hazelwood Close. The post-office photographs supersede the older
// Londis fascia. The full west wall is visible only in the earlier view.
// https://www.locaji.co.uk/cambridgeshire/cambridge/londis/95688/
// https://www.postoffice.co.uk/branch-finder/2841134/hazelwood-close
const eaves = 3.075,
  ridge = 4.964
const brick = 'brick:#948fac:#574d49:1',
  tile = 'concreteTile:#554b4a'
const black = '#242128',
  grey = 'metal:#bdbbb6',
  green = '#00724f',
  red = '#c91e37',
  cream = '#f8f2ea'
const type = { font: 'Arial,sans-serif', border: false, height: 0.91 }

function postalDisc(k: Kit, r: number) {
  k.cyl(0, 0, 0, r, r, 0.081, red, 20, Math.PI / 2)
  for (const [i, word] of ['POST', 'OFFICE'].entries())
    k.sign(0, (0.244 - i * 0.488) * r, 0.046, r * 1.74, r * 0.459, word, 'transparent', cream, 0, {
      ...type,
      weight: 500,
    })
}

function fascia(k: Kit) {
  k.box(3.996, 3.315, 0.054, 4.542, 0.692, 0.116, '#125238')
  k.box(3.996, 3.315, 0.117, 4.461, 0.636, 0.016, green)
  k.sign(3.632, 3.418, 0.132, 3.6, 0.338, 'HAZELWOOD STORES LTD', 'transparent', cream, 0, type)
  k.sign(
    3.614,
    3.194,
    0.131,
    3.476,
    0.111,
    'Grocer · Tobacconist · Newsagents · Off Licence',
    'transparent',
    '#f9ca52',
    0,
    type
  )
  k.sign(3.614, 3.07, 0.131, 1.342, 0.087, 'OPEN 7 DAYS', 'transparent', '#f9ca52', 0, type)
  k.at(5.846, 3.315, 0.122, 0, () => postalDisc(k, 0.285))
  // Round projecting sign, lottery light and the security lamp above the board.
  k.box(1.084, 3.094, 0.167, 0.16, 0.336, 0.342, black)
  k.at(1.084, 3.094, 0.411, -0.513, () => postalDisc(k, 0.263))
  k.cyl(6.827, 3.143, 0.101, 0.203, 0.203, 0.205, '#24478c', 14, Math.PI / 2)
  k.cyl(6.827, 3.143, 0.207, 0.162, 0.162, 0.024, cream, 14, Math.PI / 2)
  k.cyl(6.827, 3.143, 0.222, 0.079, 0.079, 0.016, '#6697b8', 10, Math.PI / 2)
  for (const x of [1.56, 7.207]) {
    k.box(x, 2.838, 0.052, 0.209, 0.146, 0.112, '#71696a')
    k.box(x, 2.838, 0.116, 0.187, 0.109, 0.074, 'light:#efe9d9')
  }
  k.rod(1.37, 2.845, 0.044, 1.37, 3.052, 0.044, 0.012, grey, 5)
  k.rod(1.37, 3.052, 0.044, 1.114, 3.083, 0.044, 0.012, grey, 5)
  k.box(4.113, 3.913, 0.177, 0.103, 0.132, 0.353, black)
  k.box(4.113, 3.953, 0.378, 0.337, 0.206, 0.085, black, 0.71)
  k.box(4.113, 3.924, 0.414, 0.277, 0.155, 0.018, 'light:#c6cbcf', 0.71)
  k.box(3.946, 4.418, 0.061, 0.231, 0.219, 0.125, '#ded5c9')
}

// Keep the changing offers and opening times illegible.
function notices(k: Kit) {
  for (const [i, x] of [0.318, 0.811, 1.311, 7.016, 7.569].entries()) {
    const paper = ['#e9dfbe', '#39413e', '#d88c5e', '#d9c9a1', '#b0bcb4'][i]
    k.box(x, 1.703, 0.03, 0.418, 0.572, 0.062, grey)
    k.box(x, 1.703, 0.064, 0.373, 0.527, 0.013, paper)
    k.box(x, 1.909, 0.075, 0.334, 0.047, 0.012, i % 2 ? cream : green)
    k.cyl(x, 1.723, 0.076, 0.091, 0.091, 0.014, i % 2 ? '#a2a69d' : '#9f775a', 10, Math.PI / 2)
    for (const s of [-1, 1])
      k.box(x + s * 0.137, 1.709, 0.077, 0.013, 0.202, 0.01, i % 2 ? '#7b7b75' : '#ae8d70')
    for (const y of [1.516, 1.559]) k.box(x, y, 0.077, 0.287, 0.021, 0.012, i % 2 ? cream : '#837460')
  }
  k.box(2.203, 1.657, 0.074, 1.162, 0.816, 0.156, black)
  for (const s of [-1, 1]) {
    const x = 2.203 + s * 0.265
    k.box(x, 1.657, 0.157, 0.491, 0.717, 0.018, '#635754')
    for (let j = 0; j < 2; j++) {
      const y = 1.485 + j * 0.338
      k.box(x, y, 0.17, 0.412, 0.306, 0.01, j === 1 && s === 1 ? '#c4d2d6' : '#eeece5')
      for (let l = 0; l < 5; l++)
        k.box(x, y + 0.089 - l * 0.04, 0.178, 0.244 + (l % 3) * 0.041, 0.009, 0.008, '#bcb7b0')
    }
    flat(k, x - 0.223, x + 0.223, 1.328, 1.986, 0.19, 'plateGlass:#b3bbbf')
  }
  k.box(2.201, 1.657, 0.191, 0.19, 0.035, 0.029, grey)
}

function cashpoint(k: Kit) {
  k.box(0, 1.154, 0.017, 0.923, 2.401, 0.039, '#e6e7e1')
  k.box(0, 1.611, 0.044, 0.914, 1.501, 0.035, '#122e22')
  k.box(0, 2.198, 0.083, 0.846, 0.29, 0.054, '#a5cf27')
  k.sign(0, 2.198, 0.115, 0.696, 0.221, 'cash', 'transparent', cream, 0, type)
  k.box(0, 1.407, 0.092, 0.807, 0.941, 0.088, grey)
  k.box(0, 1.426, 0.142, 0.731, 0.64, 0.042, '#363837')
  k.box(-0.079, 1.489, 0.164, 0.303, 0.238, 0.039, 'glass:#425456')
  k.box(0.193, 1.426, 0.177, 0.154, 0.043, 0.054, '#8baa72')
  k.box(-0.016, 1.223, 0.173, 0.246, 0.061, 0.042, black)
  k.box(-0.081, 1.151, 0.193, 0.232, 0.048, 0.104, grey, 0.1)
  k.box(0, 1.817, 0.146, 0.672, 0.081, 0.027, '#303942')
  k.box(-0.204, 1.819, 0.162, 0.173, 0.028, 0.012, cream)
  for (const s of [-1, 1])
    for (let j = 0; j < 3; j++) k.box(-0.079 + s * 0.187, 1.412 + j * 0.076, 0.177, 0.032, 0.025, 0.041, grey)
  k.box(0.877, 1.451, 0.03, 0.562, 0.914, 0.067, '#252431')
  k.box(0.877, 1.476, 0.071, 0.491, 0.525, 0.019, '#493751')
  for (let i = 0; i < 4; i++)
    k.box(
      0.732 + i * 0.092,
      1.444 + (i % 2) * 0.081,
      0.085,
      0.067,
      0.296,
      0.017,
      i % 2 ? '#926778' : '#b4a3be',
      0,
      0,
      -0.31
    )
  for (const y of [1.094, 1.15, 1.833]) k.box(0.877, y, 0.072, 0.454, 0.045, 0.014, cream)
}

// Four lights in the recessed frontage. A Post Office Local trades
// from a low-screened position at the shop till. The layout is inferred.
function shop(k: Kit, span: number) {
  lining(k, 5.793, 2.553, 4.888, '#f2ebe2', '#90857a')
  for (const x of [-1.863, 0.061, 1.975]) k.at(x, 0, -4.527, 0, () => grocery(k, 1.744, x > 0 ? green : red))
  k.at(-2.451, 0, -1.682, Math.PI / 2, () => grocery(k, 1.948, green))
  k.at(2.586, 0, -0.972, -Math.PI / 2, () => grocery(k, 1.362, '#335d85'))
  k.at(1.062, 0, -2.135, 0, () => counter(k, 2.572, red, '#c0b7ab'))
  k.box(0.358, 0.966, -2.062, 0.431, 0.052, 0.316, grey)
  k.box(0.361, 1.096, -2.062, 0.348, 0.209, 0.217, '#bd9768')
  k.box(0.361, 1.096, -1.949, 0.123, 0.077, 0.013, cream)
  for (const x of [-0.167, 0.971]) k.box(x, 1.239, -1.819, 0.036, 0.601, 0.039, grey)
  k.box(0.402, 1.561, -1.819, 1.174, 0.044, 0.039, grey)
  flat(k, -0.149, 0.953, 1.096, 1.539, -1.819, 'plateGlass:#a8c3c8')
  k.box(-0.289, 2.245, -2.002, 1.389, 0.308, 0.116, red)
  for (const x of [-0.754, 0.176]) k.box(x, 2.473, -2.002, 0.024, 0.179, 0.024, grey)
  k.sign(-0.289, 2.245, -1.937, 1.231, 0.173, 'POST OFFICE', 'transparent', cream, 0, type)
  const pitch = span / 4
  for (let i = 0; i < 5; i++) k.box((i - 2) * pitch, 1.264, 0, 0.064, 2.528, 0.09, black)
  for (const [y, h] of [
    [0.121, 0.242],
    [0.913, 0.055],
    [2.381, 0.298],
  ])
    k.box(0, y, 0, span, h, 0.078, black)
  for (let i = 0; i < 4; i++) {
    const x = (i - 1.5) * pitch,
      w = pitch - 0.057
    flat(k, x - w / 2, x + w / 2, 0.922, 2.25, -0.024, 'plateGlass:#a8bac0')
    k.box(x, 0.565, -0.007, w, 0.66, 0.044, i === 1 ? red : '#b4c4ba')
    if (i === 1) {
      k.at(x, 0.566, 0.016, 0, () => postalDisc(k, 0.273))
      k.box(x + w / 2 - 0.032, 1.165, 0.065, 0.037, 0.433, 0.076, grey)
    } else {
      k.box(x, 0.344, 0.016, w, 0.211, 0.028, green)
      k.box(x, 0.468, 0.016, w, 0.037, 0.029, '#ebbf45')
      if (i === 2) k.at(x, 0.686, 0.013, 0, () => postalDisc(k, 0.178))
    }
  }
  for (const [i, word] of ['bread & cakes', 'off licence', 'groceries', 'frozen foods'].entries()) {
    const x = (i === 3 ? 1.5 : 0.5) * pitch,
      y = i === 3 ? 1.791 : 1.957 - i * 0.157
    k.sign(x, y, 0.009, pitch - 0.173, 0.146, word, ['#b57339', '#a53645', green, '#316291'][i], cream, 0, {
      ...type,
      height: 0.718,
    })
  }
}

function porch(k: Kit, w: number, base: number) {
  const l = 2.812,
    r = 6.616,
    span = r - l,
    cx = (l + r) * 0.5,
    recess = 0.938
  const inner = arched(cx, 0, span, 2.702, 0.221, 14).slice(2).reverse()
  const outer = arched(cx, 0, span + 0.127, 2.902, 0.224, 14)
    .slice(2)
    .reverse()
  plate(k, [[0, base], [l, base], ...inner, [r, base], [w, base], [w, eaves], [0, eaves]], [], 0, brick)
  radialStock(k, inner, outer, brick, { front: 0.021, back: -0.227, rim: 0 })
  for (const [x, s] of [
    [l, 1],
    [r, -1],
  ])
    k.at(x, 0, -recess / 2, (s * Math.PI) / 2, () => flat(k, -recess / 2, recess / 2, base, 2.504, 0, brick))
  k.box(cx, 2.749, -recess / 2, span, 0.104, recess, '#3a3436')
  k.box(cx, 2.552, -(recess + 0.229) / 2, span, 0.296, recess - 0.229, '#343236')
  k.box(cx, -0.083, -recess / 2, span, 0.176, recess + 0.026, 'pavers:#776668')
  k.box(cx - 0.431, 0.014, -recess / 2, 1.224, 0.013, 0.735, '#312f33')
  k.at(cx, 0, -recess, 0, () => shop(k, span))
  fascia(k)
  notices(k)
}

const model: BuildingDetail = {
  id: 'w124104756',
  name: 'Hazelwood Stores',
  aliases: ['Hazelwood General Store', 'Hazelwood Close Post Office'],
  view: [-287.342, -2708.6, -279.1, -2723.3, 2.36],
  wall: brick,
  roof: tile,
  eaves,
  roofRise: ridge - eaves,
  mass(k, { points }) {
    if (points.length !== 4) return false
    const [a, b, c] = points,
      w = length(a, b),
      depth = length(b, c)
    const base = k.scope === 'building' ? -0.12 : -0.437
    onSite(k, a, b, () => {
      porch(k, w, base)
      sides(k, [0, w], [-depth, 0], (span, side) => {
        if (side === 'front') return
        flat(k, -span / 2, span / 2, base, eaves, 0, brick)
        if (side === 'left') k.at(depth / 2 - 1.615, 0, 0, 0, () => cashpoint(k))
        if (side === 'back') {
          k.box(0, 1.061, 0.013, 1.246, 2.171, 0.042, black)
          k.box(0, 1.047, 0.041, 1.126, 2.083, 0.029, '#596363')
          k.box(0.419, 0.989, 0.074, 0.039, 0.211, 0.068, grey)
        }
        if (side === 'left' || side === 'right') {
          const s = side === 'left' ? 1 : -1
          for (const u of [s * (span / 2 - 5.237), -s * (span / 2 - 0.223)]) {
            k.cyl(u, 1.468, 0.084, 0.042, 0.042, 3.02, black, 7)
            k.rod(u, 2.872, 0.084, u, 2.961, 0.283, 0.044, black, 7)
          }
        }
      })
      k.at(w / 2, 0, -depth / 2, Math.PI / 2, () =>
        pitched(k, {
          w: depth / 2,
          d: w / 2,
          eaves,
          ridge,
          finish: tile,
          wall: brick,
          over: 0.226,
          verge: 0.213,
          trim: '#302832',
        })
      )
    })
    return true
  },
}
export default model
