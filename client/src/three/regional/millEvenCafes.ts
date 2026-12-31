import type { Kit } from '../kit'
import { bistro, counter, lining } from '../blocks/displayJoinery'
import { spray } from '../blocks/planting'
import { framedPrint } from '../blocks/shopDisplays'
import { bar } from './kingstonTerraces'
import { panel, quad } from './millPanels'
import { cup, disc, shelves } from './shopProps'
import { turned, type Profile } from './turnedStone'

// Mill Road, south side. Dimensions and placement inside the surveyed
// plots are estimates. The shop fronts share a few types of food equipment.
const sides = [-1, 1]
const iron = '#28272a'
const steel = 'metal:#b6b9bc'
const oak = '#bd8853'
const pine = '#e1c193'
const china = '#fff7e9'
const cocoa = '#593427'
const rose = '#ecacb5'
const leaf = '#71935b'
const berry = '#b63435'
const brass = 'metal:#c88948'
const glass = 'plateGlass:#d3e1e2'

export function pendant(k: Kit, x: number, h: number, z: number, shade: string) {
  k.cyl(x, h - 0.19, z, 0.009, 0.009, 0.38, iron, 4)
  k.cyl(x, h - 0.425, z, 0.053, 0.166, 0.154, shade, 10)
  k.cyl(x, h - 0.514, z, 0.155, 0.148, 0.024, 'light:#ffe1ab', 10)
}

export function espresso(k: Kit, colour: string) {
  k.box(0, 0.028, 0, 0.566, 0.056, 0.397, steel)
  k.box(0, 0.206, -0.134, 0.556, 0.3, 0.133, iron)
  k.box(0, 0.326, 0, 0.571, 0.169, 0.401, colour)
  for (const s of sides) {
    k.cyl(s * 0.12, 0.217, 0.094, 0.044, 0.044, 0.05, steel, 8)
    k.box(s * 0.12, 0.353, 0.206, 0.088, 0.054, 0.012, 'light:#ffe6b6')
    k.cyl(s * 0.12, 0.112, 0.097, 0.052, 0.036, 0.112, china, 8)
    k.cyl(s * 0.16, 0.481, 0, 0.046, 0.055, 0.14, china, 8)
  }
}

export function menu(k: Kit, w: number, name: string, colour: string) {
  k.box(0, 0, 0, w, 0.91, 0.05, colour)
  k.sign(0, 0.285, 0.029, w - 0.1, 0.219, name, colour, china, 0, { border: false, tracking: 0.075 })
  for (const s of sides) {
    const x = w * 0.236 * s
    k.box(x, 0.14, 0.03, w * 0.419, 0.015, 0.01, brass)
    for (let j = 0; j < 4; j++) {
      const y = 0.039 - j * 0.118
      k.box(x - w * 0.053, y, 0.03, w * (j % 2 ? 0.203 : 0.262), 0.024, 0.01, china)
      k.box(x + w * 0.148, y, 0.03, 0.078, 0.024, 0.01, pine)
    }
  }
}

// The Grillhouse window and the pizza counter serve different queues.
// https://grillhousecambridge.co.uk/ lists chicken and lamb doner.
// Fit the hot equipment into the rear bays, with the hoods below the lid.
export function cooking(k: Kit, w: number, spit: boolean) {
  const d = 0.72,
    h = 2.12
  k.box(0, 0.413, 0, w - 0.033, 0.826, d - 0.051, steel)
  k.box(0, 0.851, 0, w, 0.05, d, iron)
  k.box(0, (h + 0.876) / 2, 0.037 - d / 2, w, h - 0.876, 0.074, steel)
  k.box(0, h - 0.135, 0, w, 0.27, d, iron)
  k.box(0, h - 0.281, 0, w - 0.18, 0.022, 0.15, '!#ffdb95')
  for (const s of sides) {
    const x = w * 0.23 * s
    k.box(x, 0.66, d / 2 - 0.021, 0.311, 0.032, 0.041, iron)
    if (spit) {
      k.box(x, 1.36, 0.086 - d / 2, 0.394, 0.732, 0.04, '!#c55930')
      k.cyl(x, (h + 0.59) / 2, 0, 0.017, 0.017, h - 1.154, steel, 8)
      k.cyl(x, 0.891, 0, 0.201, 0.201, 0.03, steel, 10)
      k.cyl(x, 1.347, 0, 0.163, 0.095, 0.628, s < 0 ? '#8d4726' : '#d48c4b', 10)
      for (const y of [1.169, 1.366, 1.561]) {
        const r = 0.101 + (y - 1.02) * 0.109
        k.cyl(x, y, 0, r, r, 0.038, '#a56032', 10)
      }
    } else {
      const y = 1.29 + s * 0.206
      k.box(0, y, 0, w - 0.15, 0.406, d - 0.072, '#464448')
      k.box(-0.068, y, d / 2 - 0.032, w - 0.36, 0.217, 0.035, iron)
      k.box(-0.068, y - 0.054, d / 2 - 0.014, w - 0.465, 0.031, 0.018, '!#f68c35')
      k.cyl(w / 2 - 0.17, y, d / 2 - 0.019, 0.049, 0.049, 0.03, steel, 8, Math.PI / 2)
    }
  }
}

// Bravo's two-tier trays of pistachio cups and chocolate slices contrast
// with the large iced cakes and purple boxes at 174.
// https://cambridgefoodies.me.uk/2023/01/03/bravo-patisserie-mill-road/
// https://cambridgefoodies.me.uk/2023/08/29/breakfast-bravo-patisserie/
function cake(k: Kit, i: number) {
  const icing = [china, rose, '#925744', '#ead4ba'][i % 4]
  // The board rests directly on the tray. Keep its bevel and exposed
  // rim, with a contrasting ribbon around the iced drum.
  cup(k, 0, 0.009, 0, 0.149, 0.132, 0.018, steel, 10)
  cup(k, 0, 0.091, 0, 0.132, 0.132, 0.146, icing, 10)
  cup(k, 0, 0.105, 0, 0.134, 0.134, 0.021, i % 2 ? china : cocoa, 10)
  for (let j = 0; j < 5; j++) {
    const a = (j * 2 * Math.PI) / 5
    cup(k, 0.095 * Math.cos(a), 0.183, 0.095 * Math.sin(a), 0, 0.027, 0.038, i % 2 ? china : berry, 6)
  }
  quad(k, [-0.03, 0.155, 0.024], [0.03, 0.155, 0.002], [0.03, 0.231, -0.024], [-0.03, 0.231, -0.002], cocoa)
}

// Faint glass over stepped shelves, so that the lower trays are
// visible over the stall riser at each of the three different frontages.
function casework(k: Kit, w: number, shop: 'bravo' | 'botany' | 'cake') {
  const base = shop === 'cake' ? '#5b2a78' : shop === 'botany' ? '#244738' : cocoa
  k.box(0, 0.254, 0, w - 0.034, 0.508, 0.628, base)
  k.box(0, 0.09, 0.322, w - 0.068, 0.026, 0.016, brass)
  const extra = shop === 'botany' ? 0.318 : 0
  k.box(0, 0.869 + extra / 2, 0.325, w - 0.06, 0.634 + extra, 0.01, glass)
  for (const s of sides) {
    const x = s * (w / 2 - 0.015)
    k.box(x, 0.869 + extra / 2, 0, 0.03, 0.634 + extra, 0.66, steel)
  }
  k.box(0, 1.208 + extra, 0, w, 0.044, 0.66, steel)
  const count = Math.floor(w / (shop === 'cake' ? 0.402 : 0.347))
  const levels = shop === 'botany' ? [0.552, 0.87, 1.188] : [0.552, 0.87]
  for (const [row, y] of levels.entries()) {
    k.box(0, y - 0.022, 0, w - 0.06, 0.044, 0.63, steel)
    k.box(0, y + (row === levels.length - 1 ? 0.306 : 0.265), 0.269, w - 0.08, 0.018, 0.057, 'light:#ffe3ad')
    for (let j = 0; j < count; j++) {
      const x = (w - 0.084) * ((j + 0.5) / count - 0.5)
      panel(k, x, y - 0.019, 0.322, 0.083, 0.035, china)
      if (shop === 'cake') k.at(x, y, 0.067, 0, () => cake(k, j + row))
      else if (shop === 'bravo' && row) {
        for (const s of sides) {
          const u = x + s * 0.082
          k.cyl(u, y + 0.069, 0.057, 0.076, 0.061, 0.138, leaf, 8)
          k.cyl(u, y + 0.085, 0.057, 0.075, 0.072, 0.034, cocoa, 8)
          k.box(u, y + 0.164, 0.057, 0.061, 0.077, 0.014, cocoa, -0.19, 0, 0.695)
        }
      } else if (shop === 'botany' && row === 1) {
        cup(k, x, y + 0.025, 0.075, 0.109, 0.119, 0.05, '#b86a31', 8)
        cup(k, x, y + 0.06, 0.075, 0.097, 0.109, 0.02, '#ebae57', 8)
        for (const s of sides) k.box(x + s * 0.036, y + 0.074, 0.075, 0.016, 0.009, 0.106, pine, 0, -0.52)
      } else {
        const sweet = shop === 'bravo' || row === 2
        bar(k, [x - 0.129, x + 0.129], [y, y + 0.022], [-0.129, 0.199], china, 'lrt')
        for (const s of sides) {
          const z = 0.035 + s * 0.078
          bar(
            k,
            [x - 0.095, x + 0.095],
            [y + 0.022, y + 0.116],
            [z - 0.06, z + 0.06],
            sweet ? cocoa : '#bc7437',
            'lr'
          )
          bar(
            k,
            [x - 0.095, x + 0.095],
            [y + 0.116, y + 0.144],
            [z - 0.06, z + 0.06],
            sweet ? china : '#efa946',
            'lrt'
          )
          quad(
            k,
            [x - 0.054, y + 0.148, z - 0.018],
            [x - 0.036, y + 0.148, z + 0.04],
            [x + 0.054, y + 0.154, z + 0.018],
            [x + 0.036, y + 0.154, z - 0.04],
            sweet ? cocoa : leaf
          )
        }
      }
    }
  }
}

export function bravo(k: Kit, w: number, h: number) {
  k.at(w / 2, 0, 0, 0, () => lining(k, w, h, 5.45, '#e4bf92', '#926849'))
  for (const x of [0.64, 1.71, 2.8]) pendant(k, x, h, -0.56, brass)
  k.at(1.21, 0, -0.51, 0, () => casework(k, 2.12, 'bravo'))
  k.at(1.18, 0, -2.12, 0, () => bistro(k, oak, '#8c3836'))
  k.at(2.88, 0, -1.88, Math.PI / 2, () => bistro(k, oak, '#8c3836'))
  k.at(2.38, 0, -3.91, 0, () => counter(k, 3.59, cocoa, pine))
  k.at(1.51, 0.94, -3.91, 0, () => espresso(k, '#87402d'))
  k.at(2.18, 1.798, -5.365, 0, () => menu(k, 2.42, 'BRAVO  PATISSERIE', cocoa))
  k.at(0.095, 1.54, -2.52, Math.PI / 2, () => framedPrint(k, 0, 0, 0, 1.04, 0.74, 1))
}

export function grillhouse(k: Kit, w: number, h: number) {
  k.at(w / 2, 0, 0, 0, () => lining(k, w, h, 5.23, '#ddbea0', '#816752'))
  k.at(1.02, 0, -1.06, 0, () => bistro(k, oak, '#aa3836'))
  for (const x of [0.64, 1.74]) pendant(k, x, h, -0.71, '#963328')
  k.at(1.73, 0, -3.41, 0, () => counter(k, 3.01, '#a52a2a', steel))
  k.at(0.92, 0, -4.78, 0, () => cooking(k, 1.63, true))
  k.at(2.62, 1.58, -5.126, 0, () => menu(k, 1.46, 'GRILLHOUSE', iron))
  for (const [j, tint] of [berry, china, '#ebad3a'].entries()) {
    const x = 1.46 + j * 0.112
    k.cyl(x, 1.045, -3.34, 0.039, 0.048, 0.21, tint, 8)
    k.cyl(x, 1.178, -3.34, 0.009, 0.033, 0.056, iron, 8)
  }
  k.at(0.94, 0.94, -3.32, 0, () => {
    k.box(0, 0.026, 0, 0.352, 0.052, 0.228, china)
    k.cyl(0.042, 0.061, 0, 0.097, 0.097, 0.026, pine, 9)
    for (let j = 0; j < 6; j++) {
      k.box(-0.044 + j * 0.033, 0.082 + (j % 2) * 0.014, 0, 0.042, 0.028, 0.129, '#894629', 0, j * 0.174)
      k.box(-0.112, 0.072, -0.077 + j * 0.031, 0.073, 0.049, 0.031, j % 3 ? leaf : berry, 0, 0.295)
    }
  })
}

// Left half booths facing a case and counter. The Turkish breakfast has
// a sesame bread ring, small dishes, cucumber, tomato and tea.
// https://desktop.sociability.app/venuedetails/botany-foodie-mill-road-cambridge
// https://cambridgefoodies.me.uk/2025/08/06/botany-foodie-mill-road/
function breakfast(k: Kit) {
  cup(k, -0.084, 0.015, 0, 0.201, 0.167, 0.03, china, 10)
  const bread: Profile = [
    [0.041, 0.03],
    [0.072, 0.091],
    [0.107, 0.03],
  ]
  turned(k, bread, -0.108, 0, 0, 1, '#bc7131', 10)
  for (let j = 0; j < 10; j++) {
    const a = (j * Math.PI) / 5
    const x = -0.108 + 0.073 * Math.cos(a),
      z = 0.073 * Math.sin(a)
    k.tri([x - 0.008, 0.091, z], [x, 0.093, z + 0.006], [x + 0.008, 0.091, z], pine)
  }
  for (const s of sides) {
    for (let j = 0; j < 3; j++)
      cup(k, 0.025, 0.039 + 0.015 * j, s * (0.045 + j * 0.024), 0, 0.034, 0.018, s < 0 ? leaf : berry, 7)
    cup(k, 0.212, 0.033, 0.087 * s, 0.061, 0.044, 0.066, china, 8)
    cup(k, 0.212, 0.068, 0.087 * s, 0.055, 0.055, 0.004, s < 0 ? '#a56c34' : iron, 8)
  }
  cup(k, -0.129, 0.009, 0.259, 0.079, 0.068, 0.018, china, 8)
  cup(k, -0.129, 0.07, 0.259, 0.034, 0.048, 0.104, '#9b482a', 8)
}

// Four framed food pictures and roses around the return light, after
// John Sutton's view from Mill Road on 12 February 2025.
// https://www.geograph.org.uk/photo/7974368
export function botanyMenu(k: Kit) {
  k.box(5.9, 1.3, 0.03, 0.8, 2.3, 0.06, '#ebe9e2')
  for (const [i, tint] of ['#ac7143', '#673f32', '#c99858', '#886043'].entries()) {
    const y = 0.45 + i * 0.564
    panel(k, 5.9, y, 0.067, 0.738, 0.512, tint)
    // Flat plates on the printed menus. Vary the garnish and accompaniments.
    for (const side of sides) {
      const x = 5.9 + side * (side < 0 ? 0.135 : 0.207)
      const v = y + side * (i % 2 ? 0.055 : -0.049)
      const r = side < 0 ? 0.181 : 0.116
      disc(k, x, v, 0.074, r, china, 12)
      disc(k, x, v, 0.08, r * 0.83, i % 2 ? oak : leaf, 10)
      for (let j = 0; j < 3; j++) {
        const a = i + 2.17 * j
        disc(
          k,
          x + r * 0.45 * Math.cos(a),
          v + r * 0.45 * Math.sin(a),
          0.086,
          r * 0.28,
          [berry, pine, cocoa][j],
          6
        )
      }
    }
  }
}

export function botanyGarland(k: Kit) {
  const roses = (x: number, y: number, i: number) => {
    for (let j = 0; j < 8; j++) {
      const a = i + (j * Math.PI) / 4,
        dx = Math.cos(a) * 0.155,
        dy = Math.sin(a) * 0.155
      quad(
        k,
        [x, y, 0.03],
        [x + dx / 2 + dy / 3, y + dy / 2 - dx / 3, 0.078],
        [x + dx, y + dy, 0.042],
        [x + dx / 2 - dy / 3, y + dy / 2 + dx / 3, 0.078],
        j % 2 ? leaf : '#305334'
      )
    }
    for (const s of sides) {
      rosette(k, x + s * 0.055, y + s * 0.045, 0.069, [rose, china, berry][(i + s + 1) % 3])
    }
  }
  for (let i = 0; i < 11; i++) roses(0.869 + i * 0.215, 2.421 + Math.sin(i) * 0.03, i)
  for (const x of [0.823, 3.077]) for (let j = 0; j < 6; j++) roses(x, 2.216 - j * 0.218, j)
}

function rosette(k: Kit, x: number, y: number, z: number, tint: string) {
  const tip = (j: number): [number, number, number] => {
    const a = (j * Math.PI) / 4
    return [x + 0.052 * Math.cos(a), y + 0.052 * Math.sin(a), z + (j % 2 ? 0.052 : 0.072)]
  }
  for (let j = 0; j < 8; j++) k.tri([x, y, z], tip(j), tip(j + 1), tint)
  disc(k, x, y, z + 0.055, 0.018, pine, 6)
}

// The side light looks into this same room from Campbell Street. Its sill
// and lintel are fixed in the house frame, 1.55 and 0.2 m below the head.
export function botanyFoodie(k: Kit, w: number, h: number) {
  const wall = '#e1cfab',
    green = '#234738',
    teal = '#577462'
  k.box(w / 2, -0.02, -3.12, w, 0.04, 6.24, '#926546')
  k.box(w / 2, h + 0.02, -3.12, w, 0.04, 6.24, '#f5e5ca')
  k.box(w / 2, h / 2, -6.22, w, h, 0.04, wall)
  k.box(0.02, h / 2, -3.1, 0.04, h, 6.2, wall)
  k.box(w - 0.02, h / 2, -0.4, 0.04, h, 0.8, wall)
  k.box(w - 0.02, h / 2, -4.55, 0.04, h, 3.3, wall)
  k.box(w - 0.02, (h - 1.55) / 2, -1.85, 0.04, h - 1.55, 2.1, wall)
  k.box(w - 0.02, h - 0.1, -1.85, 0.04, 0.2, 2.1, wall)
  k.box((5.21 + w) / 2, h / 2, -0.016, w - 5.21, h, 0.032, wall)
  k.box(w - 0.082, h - 1.58, -1.85, 0.164, 0.06, 2.2, pine)
  for (const x of [1.56, 3.27, 4.88]) {
    k.box(x, h - 0.019, -3.71, 0.097, 0.038, 3.66, 'light:#ffedc9')
    pendant(k, x, h, -1.43, brass)
  }
  // Hanging baskets over the outside ends of the serving case.
  for (const x of [1.48, 4.78]) {
    for (const s of sides) k.rod(x, h, -0.29, x + s * 0.102, h - 0.42, -0.29, 0.008, cocoa, 4)
    k.cyl(x, h - 0.49, -0.29, 0.115, 0.077, 0.14, '#b86139', 8)
    spray(k, x, h - 0.381, -0.35, 0.225)
    spray(k, x - 0.07, h - 0.541, -0.22, 0.141)
  }
  k.at(3.22, 0, -0.61, 0, () => casework(k, 3.46, 'botany'))
  // Oak tables and individual stools against the upholstered banquette.
  k.box(0.326, 0.189, -3.55, 0.556, 0.378, 4.55, green)
  k.box(0.12, 0.718, -3.55, 0.147, 0.68, 4.55, teal)
  for (let i = 0; i < 7; i++) k.box(0.398, 0.43, -1.6 - i * 0.65, 0.404, 0.104, 0.638, teal)
  for (const z of [-2.08, -3.83, -5.12]) {
    cup(k, 1.06, 0.357, z, 0.066, 0.097, 0.714, iron, 8)
    k.box(1.06, 0.739, z, 0.778, 0.05, 1.058, oak)
    cup(k, 1.83, 0.2, z, 0.059, 0.161, 0.4, iron, 8)
    cup(k, 1.83, 0.442, z, 0.218, 0.204, 0.084, teal, 10)
  }
  k.at(1.06, 0.764, -2.08, 0, () => breakfast(k))
  k.at(4.88, 0, -2.25, 0, () => bistro(k, oak, green))
  k.at(4.88, 0.75, -2.25, -0.786, () => breakfast(k))
  k.at(4.23, 0, -4.68, 0, () => counter(k, 3.26, green, pine))
  k.at(3.49, 0.94, -4.68, 0, () => espresso(k, brass))
  k.at(3.88, 1.67, -6.12, 0, () => menu(k, 2.1, 'BOTANY  FOODIE', green))
  k.at(5.52, 0, -5.99, 0, () => shelves(k, 0.986, oak, [green, berry, leaf, pine]))
  k.at(0.051, 1.64, -3.7, Math.PI / 2, () => framedPrint(k, 0, 0, 0, 1.21, 0.83, 2))
}

// https://www.cakebox.com/storelocator/cambridge
export function cakeBox(k: Kit, w: number, h: number) {
  const purple = '#5b2a78'
  k.at(w / 2, 0, 0, 0, () => lining(k, w, h, 5.18, '#eddee2', '#c2ada1'))
  k.at(2.62, 0, -0.48, 0, () => casework(k, 2.59, 'cake'))
  // Counter sign and tiered cake in the right light, 28 August 2025.
  // https://www.geograph.org.uk/photo/8157693
  k.box(2.67, 0.617, -0.057, 2.184, 0.282, 0.024, purple)
  for (const [row, text] of ['CELEBRATION CAKES · CHEESECAKE', 'CUPCAKES · CAKE SLICES'].entries())
    k.sign(2.67, 0.684 - row * 0.127, -0.039, 2.05, 0.12, text, purple, china, 0, {
      border: false,
      height: 0.81,
    })
  for (let i = 0; i < 3; i++) {
    const radius = 0.221 - i * 0.048
    k.cyl(3.527, 1.315 + i * 0.17, -0.475, radius, radius, 0.17, china, 14)
    k.cyl(3.527, 1.264 + i * 0.17, -0.475, radius + 0.002, radius + 0.002, 0.041, rose, 14)
  }
  k.at(3.527, 1.74, -0.475, 0, () => {
    spray(k, 0, 0.058, -0.081, 0.113)
    for (let i = 0; i < 5; i++)
      rosette(k, 0.056 * Math.cos(i * 2.51), 0.058 + 0.052 * Math.sin(i * 2.51), -0.028, rose)
  })

  k.at(3.78, 0, -2.13, -Math.PI / 2, () => casework(k, 2.46, 'cake'))
  k.at(2.36, 0, -3.91, 0, () => counter(k, 3.45, purple, china))
  k.at(2.26, 1.86, -5.1, 0, () => menu(k, 2.036, 'CAKE BOX', purple))
  k.at(2.04, 0.94, -3.84, 0, () => cake(k, 0))
  for (let j = 0; j < 3; j++) {
    k.box(1.184, 1.033 + j * 0.186, -3.91, 0.403, 0.186, 0.409, j === 1 ? rose : china)
    k.box(1.184, 1.033 + j * 0.186, -3.701, 0.044, 0.186, 0.01, purple)
    k.box(1.184, 1.082 + j * 0.186, -3.698, 0.408, 0.027, 0.009, purple)
  }
  for (const x of [1.84, 3.36]) pendant(k, x, h, -0.63, purple)
}
