import type { Kit } from '../kit'
import { bistro, counter, lining, shelves } from '../blocks/displayJoinery'
import { spray } from '../blocks/planting'
import { panel } from '../wallPanel'
import { cooking, espresso, menu, pendant } from './millEvenCafes'
import { lightBicycle } from './stEdmundsCycles'
import type { ShopRoom } from './parade'

// Mill Road from the Baptist church eastward. The existing paired and
// single leaves and their display bays still follow street w256285896.
const sides = [-1, 1]
const iron = '#28272a'
const steel = 'metal:#b6b9bc'
const oak = '#bd8853'
const pine = '#e1c193'
const china = '#fff7e9'
const cocoa = '#593427'
const berry = '#b63435'
const green = '#314f3e'

function pizza(k: Kit) {
  k.cyl(0, 0.014, 0, 0.183, 0.157, 0.028, china, 12)
  k.cyl(0, 0.046, 0, 0.162, 0.15, 0.036, '#c3743e', 12)
  k.cyl(0, 0.068, 0, 0.136, 0.143, 0.015, '#ffcb64', 12)
  for (let i = 0; i < 7; i++) {
    const a = i * 2.398
    k.cyl(0.1 * Math.sin(a), 0.082, 0.1 * Math.cos(a), 0.025, 0.025, 0.013, berry, 7)
  }
}

// https://the-pizzacompany.co.uk/ — the paired doors leave a dining
// window either side, facing the two decks of the oven at the back.
const pizzaCompany: ShopRoom = (k, w, h) => {
  k.sign(0, h + 0.32, 0.31, 4.67, 0.36, 'THE PIZZA COMPANY', 'transparent', china, 0, {
    border: false,
    font: 'Georgia,serif',
    weight: 700,
    height: 0.83,
    tracking: 0.089,
  })
  lining(k, w - 0.48, h, 5.96, '#ca9e76', '#8c6553')
  for (const s of sides) {
    const x = 1.997 * s
    k.at(x, 0, -1.196, 0, () => bistro(k, cocoa, green))
    k.at(x - 0.109, 0.75, -1.299, 0, () => pizza(k))
    pendant(k, x, h, -1.209, '#982f24')
    k.at(s * (w / 2 - 0.33), 1.652, -2.201, (-s * Math.PI) / 2, () => menu(k, 1.77, 'PIZZA', green))
  }
  k.at(-1.42, 0, -5.511, 0, () => cooking(k, 2.46, false))
  k.at(1.372, 1.698, -5.864, 0, () => menu(k, 2.343, 'THE PIZZA COMPANY', green))
  k.at(0.128, 0, -3.986, 0, () => counter(k, 4.836, green, pine))
  k.at(-0.47, 0.94, -3.912, 0, () => pizza(k))
  for (const s of sides) {
    for (let j = 0; j < (s < 0 ? 7 : 4); j++) {
      const x = -1.488 + s * 0.219
      k.box(x, 0.966 + j * 0.052, -4, 0.409, 0.052, 0.412, j % 2 ? pine : '#d9ad75')
      panel(k, x, 0.966 + j * 0.052, -3.789, 0.184, 0.018, berry)
    }
  }
}

function produce(k: Kit, x: number, colour: string) {
  k.box(x, 0.372, 0, 0.739, 0.744, 0.644, oak)
  for (let row = 0; row < 2; row++) {
    const z = 0.15 - row * 0.314,
      y = 1.058 + row * 0.144
    const height = y - 0.744 - 0.028
    k.box(x, 0.744 + height / 2, z, 0.696, height, 0.298, '#765336')
    k.box(x, y - 0.079, z + 0.151, 0.71, 0.137, 0.02, pine)
    for (let i = 0; i < 5; i++)
      for (let j = 0; j < 2; j++) {
        k.cyl(
          x + (i - 2) * 0.128,
          y + ((i + j) % 2) * 0.018,
          z + (j - 0.5) * 0.127,
          0.051,
          0.061,
          0.096,
          colour,
          6
        )
      }
    panel(k, x, y - 0.054, z + 0.167, 0.202, 0.069, iron)
  }
}

// Green Nest’s grocery shelves and café share one continuous floor
// behind two separate painted bays. https://www.gnest.co.uk/
const greenNestCafe: ShopRoom = (k, w, h) => {
  k.sign(0, h + 0.32, 0.31, 3.27, 0.442, 'GREEN NEST', 'transparent', '#d3e8b3', 0, {
    border: false,
    font: 'Arial,sans-serif',
    weight: 700,
    height: 0.78,
    tracking: 0.122,
  })
  k.at(w / 2, 0, 0, 0, () => {
    lining(k, 2 * w - 0.48, h, 6.218, '#ded4b5', '#907353')
    k.at(-2.866, 0, -1.037, 0, () => bistro(k, oak, green))
    pendant(k, -2.871, h, -1.034, green)
    k.at(-3.726, 0, -3.62, Math.PI / 2, () => counter(k, 2.891, green, pine))
    k.at(-3.726, 0.94, -2.94, Math.PI / 2, () => espresso(k, green))
    k.at(-2.766, 1.612, -6.14, 0, () => menu(k, 2.125, 'GREEN NEST', green))
    k.at(-0.756, 0, -4.259, Math.PI / 2, () => shelves(k, 2.08, oak, [green, berry, pine, '#a45c39']))
    k.at(1.66, 0, -5.981, 0, () => shelves(k, 4.66, oak, ['#668d45', '#be6f43', '#dfaa51', green, china]))
    k.at(2.842, 0, -0.596, 0, () => {
      produce(k, -0.767, '#89a045')
      produce(k, 0, '#c74535')
      produce(k, 0.767, '#ec9331')
    })
    k.at(3.976, 0, -3.611, -Math.PI / 2, () => shelves(k, 3.405, green, [oak, '#efe0b8', '#968251', berry]))
  })
}

// The right-hand light sits beneath the existing striped awning.
const greenNestMarket: ShopRoom = (k, _w, h) => {
  for (const x of [0.16, 1.279]) {
    k.box(x, h - 0.232, -0.577, 0.009, 0.464, 0.009, iron)
    k.cyl(x, h - 0.551, -0.577, 0.126, 0.091, 0.174, '#b8633f', 8)
    spray(k, x, h - 0.469, -0.652, 0.248)
  }
}

// https://cattelatte.co.uk/ shows a ginger rescue on a raised shelf
// next to a slatted rope bridge. Olive wall and tabby from
// https://cattelatte.co.uk/blog/first-visit-what-to-expect/.
// Pose the cats at rest on their own furniture, clear of walking space.
function cat(k: Kit, ginger: boolean, asleep: boolean) {
  const fur = ginger ? '#cd793e' : '#736153'
  const stripe = ginger ? '#99522c' : '#3a332d'
  const x = asleep ? 0.108 : 0.064
  const y = asleep ? 0.135 : 0.263
  k.ball(-0.033, asleep ? 0.099 : 0.121, -0.016, 0.157, asleep ? 0.096 : 0.121, 0.117, fur)
  if (!asleep) k.ball(x, 0.159, 0.041, 0.084, 0.123, 0.079, fur)
  k.ball(x, y, 0.065, 0.089, 0.08, 0.079, fur)
  for (const s of sides) {
    k.cyl(x + s * 0.054, y + 0.072, 0.061, 0.002, 0.036, 0.076, fur, 4, 0, 0, -s * 0.281)
    k.box(x + s * 0.023, y + 0.047, 0.126, 0.009, 0.034, 0.012, stripe, -0.42, 0, -s * 0.34)
    k.ball(x + s * 0.035, y + 0.003, 0.136, 0.012, asleep ? 0.003 : 0.015, 0.008, iron)
    k.ball(x + s * 0.016, y - 0.027, 0.137, 0.022, 0.019, 0.016, china)
    k.ball(x + s * 0.038, 0.024, 0.117, 0.033, 0.024, 0.053, china)
    if (!asleep) {
      k.cyl(x + s * 0.038, 0.093, 0.089, 0.035, 0.024, 0.132, fur, 7)
      k.ball(x + s * 0.035 - 0.002, y + 0.007, 0.143, 0.003, 0.003, 0.003, china)
    }
  }
  k.ball(x, y - 0.018, 0.154, 0.012, 0.008, 0.009, '#9a5451')
  k.rod(-0.137, 0.103, -0.042, -0.192, 0.044, 0.064, 0.026, fur)
  k.rod(-0.192, 0.044, 0.064, -0.132, 0.028, 0.135, 0.025, fur)
  k.rod(-0.132, 0.028, 0.135, -0.057, 0.028, 0.149, 0.023, stripe)
}

function tree(k: Kit, w: number, d: number, h: number) {
  k.box(0, 0.055, 0, w - 0.04, 0.11, d - 0.04, pine)
  k.box(0, 0.362, 0, w * 0.732, 0.504, 0.496, oak)
  k.box(0, 0.635, 0, w * 0.803, 0.042, 0.562, pine)
  k.cyl(0, 0.344, 0.25, 0.183, 0.183, 0.012, cocoa, 12, Math.PI / 2)
  k.cyl(0, 0.344, 0.258, 0.153, 0.153, 0.01, iron, 12, Math.PI / 2)
  for (const s of sides) {
    const top = h - (s < 0 ? 0.49 : 0)
    const x = s * 0.236
    k.cyl(x, (top + 0.574) / 2, 0, 0.076, 0.076, top - 0.734, pine, 9)
    k.cyl(x, top - 0.052, 0, 0.24, 0.24, 0.064, oak, 12)
    k.cyl(x, top - 0.01, 0, 0.227, 0.227, 0.02, '#c4b597', 12)
  }
}

function climbingWall(k: Kit, w: number, d: number, h: number) {
  k.box(0, h / 2, 0.024 - d / 2, w, h, 0.048, green)
  k.box(0, 0.174, 0, w, 0.348, d, pine)
  const y = h - 0.535
  const span = w - 1.04
  for (const s of sides) {
    const x = s * (w / 2 - 0.26)
    k.box(x, y - 0.026, 0, 0.52, 0.052, d - 0.018, pine)
    k.box(x, y - (s < 0 ? 0.789 : 0.376), 0, 0.484, 0.049, d - 0.029, pine)
    k.cyl(s * (w / 2 - 0.069), (y + 0.301) / 2, -0.124, 0.053, 0.053, y - 0.389, oak, 9)
  }
  // Follow the sag of the two ropes with short, tangent timber treads.
  const count = Math.max(5, Math.round(span / 0.135))
  const step = span / count
  const level = (x: number) => y - 0.138 * (1 - ((2 * x) / span) ** 2)
  for (let j = 0; j < count; j++) {
    const a = j * step - span / 2
    const b = a + step
    const slope = Math.atan2(level(b) - level(a), step)
    k.box((a + b) / 2, (level(a) + level(b)) / 2 - 0.021, 0, step - 0.009, 0.042, 0.382, pine, 0, 0, slope)
    for (const s of sides) k.rod(a, level(a) - 0.033, s * 0.18, b, level(b) - 0.033, s * 0.18, 0.021, oak, 6)
  }
}

const catteLatte: ShopRoom = (k, w, h) => {
  lining(k, w - 0.48, h, 6.345, '#9caa77', '#a57956')
  k.at(-0.744, 0, -0.669, 0, () => {
    tree(k, 1.153, 0.831, 1.499)
    k.at(0.236, 1.499, 0, -0.311, () => cat(k, false, false))
  })
  k.at(-0.887, 0, -2.183, 0, () => bistro(k, oak, '#d7a456'))
  k.at(0.754, 0, -3.49, 0, () => bistro(k, oak, '#d7a456'))
  k.at(-0.108, 0, -4.901, 0, () => counter(k, 2.672, green, pine))
  k.at(-0.582, 0.94, -4.913, 0, () => espresso(k, green))
  k.at(0.025, 0, -5.927, 0, () => {
    climbingWall(k, 3.065, 0.517, 2.356)
    k.at(-1.274, 1.821, 0, 0, () => cat(k, true, true))
  })
  pendant(k, -0.737, h, -2.181, green)
  k.sign(0.155, h + 0.323, 0.317, w - 0.968, 0.358, 'CATTE LATTE', '#284870', china, 0, {
    border: false,
    tracking: 0.077,
  })
}

// Cream fascia, dark red joinery and coloured notices after Anthony
// Parkes, 13 September 2022. https://www.geograph.org.uk/photo/7286703
// The shop survey at https://capturingcambridge.org/mill-road-area/mill-road/186-mill-road/
// informs the workbench and cycle stands. Their exact positions are estimates.
const gregsCycles: ShopRoom = (k, w, h, door) => {
  const red = '#6a3447'
  lining(k, w - 0.48, h, 5.862, '#c8b595', '#6e6259')
  k.box(0, h + 0.322, 0.334, w - 0.292, 0.372, 0.032, '#eadabc')
  k.sign(0, h + 0.322, 0.354, w - 0.58, 0.365, 'GREGS CYCLES', '#eadabc', red, 0, {
    border: false,
    font: 'Georgia,serif',
    weight: 700,
    height: 0.853,
  })
  for (const s of sides) {
    const x = s * (w / 2 - 0.113)
    for (const y of [0.891, 1.943]) {
      k.box(x, y, 0.311, 0.144, 0.847, 0.012, '#d4b575')
      k.box(x, y, 0.32, 0.114, 0.808, 0.01, red)
    }
  }
  // Side-on bicycle in the main window, with its wheels in a steel
  // channel and a little fluorescent price ticket on the crossbar.
  k.at(-0.634, 0, -0.377, 0, () => {
    k.box(0, 0.284, 0, 1.937, 0.568, 0.568, '#584237')
    k.box(0, 0.597, 0, 1.972, 0.058, 0.593, oak)
    k.box(0, 0.648, 0, 1.837, 0.044, 0.092, steel)
    k.at(0, 0.67, 0, 0, () => lightBicycle(k, 8))
    k.box(0.054, 1.401, 0.056, 0.136, 0.092, 0.009, '#dff471', 0, 0, 0.125)
    for (const x of [-0.52, 0.53]) {
      k.cyl(x, 1.005, 0.014, 0.037, 0.037, 0.075, steel, 7, Math.PI / 2)
      k.box(x, 0.85, -0.032, 0.028, 0.357, 0.035, steel)
    }
  })
  for (const [i, tint] of [china, '#d2ef78', '#de8c56', china].entries()) {
    const x = i === 3 ? door - 0.066 : -1.524 + i * 0.304
    const y = i === 3 ? 1.557 : 1.953 + (i % 2) * 0.115
    const z = i === 3 ? 0.064 : 0.273
    panel(k, x, y, z, 0.224, 0.297, tint)
    for (let j = 0; j < 4; j++)
      panel(k, x, y + 0.081 - j * 0.047, z + 0.003, j % 2 ? 0.112 : 0.167, j ? 0.011 : 0.017, iron)
  }
  for (const s of sides) {
    k.at(s * 1.363, 0, -2.675, -s * 1.302, () => {
      k.box(0, 0.038, 0, 1.823, 0.076, 0.313, iron)
      k.at(0, 0.076, 0, 0, () => lightBicycle(k, s < 0 ? 2 : 7))
    })
  }
  k.at(-0.056, 0, -4.481, 0, () => counter(k, 3.076, red, oak))
  // Red bench vice, parts tray and graduated steel spanners above.
  k.box(-0.925, 1.004, -4.396, 0.287, 0.128, 0.184, berry)
  for (const s of sides) k.box(-0.925 + s * 0.084, 1.116, -4.396, 0.061, 0.105, 0.157, steel)
  k.box(-0.925, 1.029, -4.292, 0.326, 0.023, 0.024, iron)
  k.box(-0.316, 0.981, -4.421, 0.337, 0.082, 0.238, '#326389')
  for (const s of sides) k.cyl(-0.316 + s * 0.077, 1.043, -4.421, 0.064, 0.064, 0.042, steel, 8)
  k.box(-0.549, 1.611, -5.751, 2.013, 0.912, 0.104, '#294964')
  for (let i = 0; i < 9; i++) {
    const x = -1.354 + i * 0.2
    const size = 0.553 - (i % 5) * 0.046
    k.box(x, 1.906 - size / 2, -5.684, 0.031, size, 0.029, steel)
    k.cyl(x, 1.906, -5.683, 0.052, 0.052, 0.025, steel, 8, Math.PI / 2)
    k.cyl(x, 1.906, -5.665, 0.024, 0.024, 0.013, iron, 7, Math.PI / 2)
    for (const s of sides) k.box(x + s * 0.027, 1.9 - size, -5.684, 0.024, 0.079, 0.026, steel, 0, 0, s * 0.509)
  }
  k.at(1.039, 0, -5.598, 0, () => shelves(k, 0.95, oak, [steel, berry, green, pine]))
}

export const millEven178Rooms = {
  w133151966: [pizzaCompany],
  w133151967: [greenNestCafe, greenNestMarket],
  w133151983: [catteLatte],
  w133151981: [gregsCycles],
}
