import type { Kit } from '../kit'
import { counter, lining, shelves } from '../blocks/displayJoinery'
import { marketRoom, pendant } from '../blocks/marketHillRooms'
import { framedPrint } from '../blocks/shopDisplays'
import { panel } from '../wallPanel'
import { hairCare, planter, stylingChair } from './millTenisonDisplays'
import { millEvenDining } from './millEvenDining'
import { quad } from './millPanels'
import type { ShopRoom } from './parade'
import type { P3 } from './placeParts'
import { cup } from './shopProps'
import { turned } from './turnedStone'

// Mill Road, south side between Stockwell Street and Hope Street Yard.
// Door axes and transoms belong to the existing parade. The first rooms
// stop short of the yards and narrower rear returns. Furnishings estimated.
const oak = '#a8774a'
const walnut = '#543527'
const ivory = '#f3e7cc'
const brass = 'metal:#c1995c'
const sides = [-1, 1]
const covers = ['#844449', '#4a6557', '#355172', '#d1964a', '#84575a', '#718990', '#c45c3f', '#58442f']

// Full shelves read as blocks of paperbacks with individual heavier
// volumes breaking the runs. Face the larger jackets out at the window.
function bookcase(k: Kit, w: number) {
  shelves(k, w, walnut, [], 6)
  for (let j = 0; j < 6; j++) {
    const y = 0.144 + j * 0.326
    const n = Math.round(w / 0.168)
    const pitch = (w - 0.068) / n
    for (let i = 0; i < n; i++) {
      const x = (i + 0.5 - n / 2) * pitch
      const h = 0.178 + ((i * 2 + j) % 5) * 0.021
      const index = (i * 3 + j) % covers.length
      k.box(x, y + h / 2, 0.018, pitch - 0.003, h, 0.22, covers[index])
      if (index % 2) panel(k, x, y + h - 0.051, 0.132, pitch * 0.72, 0.018, ivory)
      else panel(k, x - 0.03, y + h / 2, 0.132, 0.044, h, covers[index + 1])
    }
  }
}

// 188. The long party line on the right inclines towards the shelves.
// https://www.geograph.org.uk/photo/8157690
function books(k: Kit, w: number, h: number) {
  const edge = w / 2 - 0.21
  marketRoom(
    k,
    [
      [-edge, 0],
      [edge, 0],
      [2.39, -6.6],
      [-3.58, -6.6],
    ],
    1,
    h,
    '#d8bf98',
    '#8c7162'
  )
  k.box(0, h + 0.322, 0.291, w - 0.338, 0.48, 0.027, '#ebeae2')
  k.sign(0, h + 0.324, 0.313, w - 0.783, 0.421, 'RSPCA   Bookshop', 'transparent', '#203972', 0, {
    border: false,
    font: 'Arial,sans-serif',
    weight: 800,
  })
  k.at(-0.16, 0, -6.36, 0, () => bookcase(k, 3.8))
  k.at(2.37, 0, -3.28, -1.489, () => bookcase(k, 3.22))
  k.at(-1.85, 0, -4.76, 0.19, () => counter(k, 1.93, '#415768', oak))
  k.at(-3.135, 0, -2.61, 1.667, () => framedPrint(k, 0, 1.56, 0, 1.22, 0.91, 1))
  for (const x of [-1.6, 1.2]) pendant(k, x, -2.18, h, '#51627e')
  k.at(0.69, 0, -0.52, 0, () => {
    k.box(0, 0.79, 0, 3.41, 0.06, 0.81, oak)
    for (const s of sides) k.box(s * 1.51, 0.38, 0, 0.085, 0.76, 0.713, walnut)
    k.box(0, 0.95, -0.203, 3.28, 0.26, 0.31, '#5c5142')
    for (let i = 0; i < 8; i++) {
      const x = (i - 3.5) * 0.402
      const height = 0.32 + (i % 3) * 0.043
      k.box(x, 1.08 + height / 2, -0.146, 0.273, height, 0.058, covers[i])
      panel(k, x, 1.02 + height, -0.114, 0.201, 0.034, ivory)
      panel(k, x, 1.19, -0.114, 0.152, 0.116, covers[(i + 3) % 8])
      for (let j = 0; j < 2 + (i % 4); j++) {
        const y = 0.848 + j * 0.056
        k.box(x, y, 0.187, 0.33 - j * 0.013, 0.056, 0.242, covers[(i + 2 * j) % 8])
        panel(k, x, y, 0.31, 0.303 - j * 0.013, 0.034, ivory)
      }
    }
  })
}

// 194. Fruit, peppers and aubergines in stepped timber crates.
// https://www.geograph.org.uk/photo/6927597
function produce(k: Kit) {
  for (let j = 0; j < 2; j++) {
    const y = 0.704 + j * 0.264
    const z = -0.485 * j
    k.box(0, y / 2, z, 2.47, y, 0.482, '#3f5d42')
    for (let i = 0; i < 4; i++) {
      const x = (i - 1.5) * 0.602
      k.box(x, y + 0.043, z, 0.588, 0.086, 0.464, oak)
      k.box(x, y + 0.088, z + 0.224, 0.588, 0.064, 0.025, '#d6a567')
      const colour = ['#b3402a', '#76a049', '#e99332', '#54344b', '#809841', '#c94525', '#488040', '#dbc64f'][
        4 * j + i
      ]
      for (let n = 0; n < 6; n++) {
        const u = x + ((n % 3) - 1) * 0.17
        k.ball(u, y + 0.161, z + (n < 3 ? -0.108 : 0.102), 0.083, 0.081, i === 3 ? 0.109 : 0.081, colour)
      }
      panel(k, x, y + 0.036, z + 0.246, 0.18, 0.095, ivory)
      panel(k, x, y + 0.041, z + 0.249, 0.12, 0.024, '#372c25')
    }
  }
}

function bazar(k: Kit, w: number, h: number) {
  lining(k, w - 0.43, h, 6.91, '#d7cda6', '#999487')
  const groceries = ['#d24622', '#eeb64b', '#579269', '#c8c591', '#ac302a', '#598aa3']
  k.at(-0.82, 0, -0.23, 0, () => produce(k))
  k.at(-2.24, 0, -3.55, Math.PI / 2, () => shelves(k, 4.32, ivory, groceries, 5))
  k.at(2.23, 0, -4.24, -Math.PI / 2, () => shelves(k, 2.97, '#385742', groceries, 4))
  k.at(-0.44, 0, -2.39, 0, () => counter(k, 1.54, '#7f493b', ivory))
  k.box(-0.39, 0.468, -5.53, 2.98, 0.936, 0.806, '#adaea3')
  k.box(-0.39, 1.103, -5.15, 2.96, 0.334, 0.012, 'plateGlass:#b2c6c3')
  k.box(-0.39, 1.28, -5.53, 3.02, 0.042, 0.81, ivory)
  for (let i = 0; i < 6; i++) {
    const x = -0.39 + (i - 2.5) * 0.48
    k.box(x, 0.967, -5.51, 0.454, 0.062, 0.53, ivory)
    k.box(x, 1.066, -5.51, 0.39, 0.136, 0.46, i % 2 ? '#bb665a' : '#d09478')
  }
  k.sign(-0.39, 1.94, -6.86, 2.54, 0.38, 'BUTCHERS', '#7d3130', ivory, 0, { border: false })
  // Green panel and round projecting sign over the rolled-out awning.
  k.box(0, h + 0.351, 0.294, w - 0.158, 0.482, 0.036, '#31724d')
  k.sign(0, h + 0.352, 0.321, w - 0.712, 0.385, 'Notun Bangla Bazar', 'transparent', ivory, 0, {
    border: false,
  })
  k.box(w / 2 - 0.244, h + 0.567, 0.685, 0.033, 0.048, 0.906, '#332e2c')
  k.cyl(w / 2 - 0.244, h + 0.338, 0.871, 0.331, 0.331, 0.106, ivory, 16, 0, 0, Math.PI / 2)
  for (const s of sides)
    k.at(w / 2 - 0.244 + s * 0.054, h + 0.338, 0.871, (s * Math.PI) / 2, () => {
      k.cyl(0, 0, 0, 0.294, 0.294, 0.014, '#31724d', 16, Math.PI / 2)
      k.sign(0, 0, 0.012, 0.522, 0.162, 'BAZAR', 'transparent', ivory, 0, { border: false })
    })
}

// 202–206. Cream on brown lettering at Bamboo, a dark empty window
// at 204 and fine lettering above the tiled risers of the chemist.
// https://www.geograph.org.uk/photo/8157519
function bamboo(k: Kit, w: number, h: number) {
  lining(k, w - 0.44, h, 6.82, '#dbe0d0', '#998678')
  k.box(0, h + 0.312, 0.294, w - 0.095, 0.541, 0.032, '#422e2a')
  k.sign(0, h + 0.327, 0.321, 3.257, 0.481, 'BAMBOO', 'transparent', ivory, 0, {
    border: false,
    tracking: 0.114,
    weight: 500,
  })
  k.at(-0.43, 0, -1.42, 0, () => counter(k, 1.79, '#ded7bf', oak))
  k.at(-1.804, 0, -0.51, 0.16, () => hairCare(k, false))
  k.at(-0.88, 0, -6.59, 0, () => hairCare(k, true))
  planter(k, 0.716, 0, -0.49, 0.205, 2, 1.252)
  planter(k, -1.016, 0.94, -1.4, 0.104, 1)
  for (const side of sides)
    for (const z of [-2.92, -5.128])
      k.at(side * (w / 2 - 0.273), 0, z, (-side * Math.PI) / 2, () => stylingChair(k, false, side * 0.17))
  framedPrint(k, 0.64, 1.53, -6.773, 1.31, 0.965, 1)
}

// 204. A run of hanging scarves with a contrasting woven border,
// stacks of bright fabrics and small hammered bowls in the window.
// The recent photograph is between tenancies. Leave the fascia plain.
function himalaya(k: Kit, w: number, h: number) {
  lining(k, w - 0.42, h, 6.1, '#bb875f', '#7a5140')
  const cloth = ['#993122', '#db8c28', '#206970', '#a74561', '#382f53', '#7b9539']
  k.at(-0.281, 0, -5.86, 0, () => shelves(k, 2.59, walnut, cloth, 5))
  k.at(-0.725, 0, -4.49, 0, () => counter(k, 1.446, '#79342a', oak))
  k.box(1.534, 2.185, -2.893, 0.057, 0.057, 4.348, brass)
  for (const z of [-0.803, -4.94]) k.box(1.534, (2.185 + h) / 2, z, 0.033, h - 2.185, 0.033, brass)
  for (let i = 0; i < 14; i++) {
    const z = -0.946 - i * 0.3
    const drop = 1.34 + 0.128 * (i % 4)
    k.at(1.534, 2.185, z, -1.194, () => {
      k.box(0, -drop / 2, 0, 0.285, drop, 0.067, cloth[i % 6])
      for (const y of [0.089, 0.17]) panel(k, 0, y - drop, 0.037, 0.285, 0.026, i % 2 ? ivory : '#db9d52')
    })
  }
  k.box(0.596, 0.39, -0.389, 1.851, 0.78, 0.698, walnut)
  k.box(0.596, 0.822, -0.389, 1.907, 0.084, 0.726, oak)
  for (let i = 0; i < 3; i++) {
    const x = i * 0.602
    for (let j = 0; j <= i + 1; j++) {
      const y = 0.906 + j * 0.084
      k.box(x, y, -0.469, 0.544 - j * 0.018, 0.084, 0.394, cloth[(j * 2 + i) % 6])
      panel(k, x + 0.099, y, -0.267, 0.042, 0.084, ivory)
    }
    k.cyl(x, 0.498, 0.143, 0.119, 0.059, 0.148, brass, 10)
    k.cyl(x, 0.573, 0.143, 0.103, 0.103, 0.009, walnut, 10)
    k.rod(x - 0.082, 0.58, 0.142, x + 0.13, 0.644, 0.142, 0.017, oak, 6)
  }
}

// 206. A gilt clock with brass hands, framed watercolours and
// blue-and-white china behind the pharmacy's retained cases.
function clock(k: Kit) {
  k.box(0, 0.078, 0, 0.52, 0.156, 0.251, walnut)
  k.cyl(0, 0.255, 0, 0.222, 0.222, 0.224, walnut, 16, Math.PI / 2)
  k.cyl(0, 0.255, 0.116, 0.205, 0.205, 0.024, brass, 16, Math.PI / 2)
  k.cyl(0, 0.255, 0.134, 0.171, 0.171, 0.014, ivory, 16, Math.PI / 2)
  for (let i = 0; i < 12; i++) {
    const a = (i * Math.PI) / 6
    k.box(Math.cos(a) * 0.146, 0.255 + Math.sin(a) * 0.146, 0.144, 0.022, 0.012, 0.006, walnut, 0, 0, a)
  }
  k.rod(0, 0.255, 0.151, -0.065, 0.307, 0.151, 0.009, walnut, 5)
  k.rod(0, 0.255, 0.151, 0.087, 0.335, 0.151, 0.008, walnut, 5)
}

// The vase changes glaze at the shoulder and neck. Only the lid needs a cap.
const vase = [
  [0.068, 0],
  [0.112, 0.194],
  [0.041, 0.29],
  [0.058, 0.346],
  [0, 0.364],
] as const

function china(k: Kit, x: number, y: number, z: number, colour: string) {
  for (const [i, glaze] of [ivory, colour, ivory, brass].entries())
    turned(k, [vase[i], vase[i + 1]], x, y, z, 1, glaze, 8)
}

// Stand a plate on its edge, leaning back slightly. The ivory rim curves
// forward from the painted centre, sharing its inside edge with the glaze.
function plate(k: Kit, x: number, y: number, colour: string) {
  const centre: P3 = [x, y + 0.183, 0]
  const point = (i: number, r: number, lip: number): P3 => {
    const a = (i * Math.PI) / 5
    const dy = -r * Math.cos(a)
    return [x + r * Math.sin(a), centre[1] + dy, lip - 0.115 * dy]
  }
  let inner = point(0, 0.127, 0)
  let outer = point(0, 0.183, 0.025)
  for (let i = 1; i <= 10; i++) {
    const next = point(i, 0.127, 0)
    const rim = point(i, 0.183, 0.025)
    k.tri(centre, inner, next, colour)
    quad(k, inner, outer, rim, next, ivory)
    inner = next
    outer = rim
  }
}

export function antiquesRoom(k: Kit, w: number, h: number, d: number, wood: string) {
  const edge = w / 2
  marketRoom(
    k,
    [
      [-edge, 0],
      [edge, 0],
      [edge, -d],
      [-edge, -d],
    ],
    1,
    h - 0.012,
    '#937357',
    '#624338'
  )
  for (const s of sides) {
    const x = 1.552 * s
    pendant(k, x, -1.653, h, '#8b4b34')
    k.box(x, 0.474, -0.29, 1.684, 0.948, 0.575, wood)
    k.box(x, 0.979, -0.29, 1.721, 0.062, 0.619, oak)
    for (const y of [0.585, 0.818]) {
      k.box(x, y, 0.011, 1.567, 0.202, 0.054, '#865137')
      for (const a of sides) k.cyl(x + a * 0.43, y, 0.062, 0.031, 0.028, 0.051, brass, 8, Math.PI / 2)
    }
    if (s < 0) k.at(x + 0.414, 1.01, -0.178, 0.095, () => clock(k))
    else {
      k.cyl(x - 0.418, 1.069, -0.234, 0.093, 0.137, 0.118, brass, 10)
      k.cyl(x - 0.418, 1.284, -0.234, 0.027, 0.039, 0.312, brass, 8)
      k.cyl(x - 0.418, 1.498, -0.234, 0.116, 0.208, 0.205, '#42735c', 10)
      k.cyl(x - 0.418, 1.397, -0.234, 0.201, 0.201, 0.016, 'light:#ffe7b6', 10)
    }
    china(k, x, 1.01, -0.169, '#405674')
    framedPrint(k, x + s * 0.393, 1.406, -0.373, 0.68, 0.792, 1 + s)
    k.at(s * (edge - 0.253), 0, -3.158, (-s * Math.PI) / 2, () => {
      shelves(k, 3.625, wood, [], 4)
      for (let row = 0; row < 4; row++) {
        const y = 0.144 + row * 0.489
        for (let i = 0; i < 8; i++) {
          const u = (i - 3.5) * 0.423
          if ((i + row) % 3 === 0) china(k, u, y, 0, row % 2 ? '#405674' : '#427569')
          else plate(k, u, y, row % 2 ? '#79908d' : '#34435e')
        }
      }
    })
    framedPrint(k, 1.26 * s, 1.554, 0.058 - d, 1.452, 0.925, 1 - s)
  }
  k.at(0.426, 0, -5.34, 0, () => counter(k, 1.952, wood, oak))
  k.box(0, 0.367, -3.015, 0.76, 0.734, 1.879, walnut)
  k.box(0, 0.918, -3.015, 0.774, 0.368, 1.892, 'plateGlass:#bccdcb')
  for (let j = 0; j < 5; j++) {
    const z = -2.293 - j * 0.36
    cup(k, 0.144, 0.79, z, 0.138, 0.092, 0.112, brass, 8)
    cup(k, -0.144, 0.836, z, 0.088, 0.058, 0.204, ivory, 9)
  }
}

export const millEvenRooms: Record<string, ShopRoom[]> = {
  w1074526448: [books],
  w133151961: [bazar],
  w133151953: [bamboo],
  w133151958: [himalaya],
  ...millEvenDining,
}
