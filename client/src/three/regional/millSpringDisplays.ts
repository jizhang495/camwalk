import { counter, lining } from '../blocks/displayJoinery'
import type { Kit } from '../kit'
import { bar, bevel, jamb, oval, panel, quad, strip } from './millPanels'
import { bulb, taper } from './millSpiceWindows'
import { menuPanel } from './millTenisonDisplays'
import { letters, plate } from './romseyShopParts'

// 68 and 64 either side of Spring Restaurant. N Chadwick, 16 February 2019.
// https://www.geograph.org.uk/photo/6544165
// The displays reflect that date. Both current fascia designs are uncertain.
// X runs from the left jamb as seen from Mill Road, +Z faces the street.
const blue = '#213b69',
  black = '#24222a',
  white = '#e8e5dc',
  steel = 'metal:#b8b8ac',
  brass = 'metal:#b99561',
  pier = 0.258

/** Stepped corbel and arched cap where each frontage meets No. 66. */
function endCap(k: Kit, x: number, paint: string) {
  bar(k, x, 3.13, 0.168, 0.225, 0.51, 0.264, paint)
  bar(k, x, 3.386, 0.224, 0.2, 0.142, 0.31, paint)
  bar(k, x, 3.447, 0.244, 0.25, 0.04, 0.38, paint)
  oval(k, x, 3.365, 0.231, 0.123, 0.123, paint)
  const base = 3.46
  for (let i = 0; i < 8; i++) {
    const a = (i * Math.PI) / 8,
      b = ((i + 1) * Math.PI) / 8
    const u = x + 0.123 * Math.cos(a),
      y = base + 0.126 * Math.sin(a)
    const v = x + 0.123 * Math.cos(b),
      h = base + 0.126 * Math.sin(b)
    k.tri([x, base, 0.223], [u, y, 0.223], [v, h, 0.223], paint)
    k.tri([x, base, -0.12], [v, h, -0.12], [u, y, -0.12], paint)
    quad(k, [u, y, -0.12], [v, h, -0.12], [v, h, 0.223], [u, y, 0.223], paint)
  }
  oval(k, x, 3.507, 0.23, 0.153, 0.064, '#14151b')
}

function joinery(k: Kit, w: number, left: boolean) {
  const paint = left ? blue : black,
    head = left ? 2.74 : 2.65
  for (const x of [pier / 2, w - pier / 2]) {
    jamb(k, x, 1.68, 0.032, pier, 3.39, 0.174, paint)
    bar(k, x, 0.165, 0.109, pier - 0.005, 0.34, 0.209, paint)
    for (const y of [0.353, head - 0.012]) bar(k, x, y, 0.123, pier - 0.002, 0.061, 0.221, paint)
    bar(k, x, 1.49, 0.081, 0.175, 2.198, 0.043, paint)
  }
  const centre = w / 2
  bar(k, centre, (head + 3.32) / 2, 0.046, w - 2 * pier, 3.32 - head, 0.224, left ? '#111723' : '#ece6d8')
  bar(k, centre, head, 0.088, w - 2 * pier, 0.079, 0.25, paint)
  bar(k, centre, 3.315, 0.133, w - 0.014, 0.09, 0.352, paint)
  bar(k, centre, 3.378, 0.193, w - 0.012, 0.044, 0.456, paint)
  endCap(k, left ? w - pier / 2 : pier / 2, paint)
}

/** A single layer of glazing with the door slightly behind the display. */
function entrance(k: Kit, x: number, w: number, head: number, frame: string) {
  const mid = x + w / 2
  panel(k, mid, head / 2, -0.111, w, head, plate)
  bar(k, mid, 0.021, 0.046, w, 0.064, 0.274, 'stone:#998e80')
  bar(k, mid, 0.161, -0.059, w, 0.221, 0.091, frame)
  bar(k, mid, 2.234, -0.048, w, 0.084, 0.095, frame)
  for (const p of [x + 0.038, x + w - 0.038]) jamb(k, p, head / 2, 0.028, 0.076, head, 0.19, frame)
  for (const y of [0.873, 1.22]) bar(k, x + w - 0.105, y, 0.033, 0.063, 0.033, 0.119, steel)
  bar(k, x + w - 0.099, 1.047, 0.064, 0.032, 0.39, 0.045, steel)
  k.box(mid, 0.009, -0.42, w - 0.09, 0.018, 0.51, '#48413c')
}

function windowBay(k: Kit, l: number, r: number, sill: number, head: number, paint: string) {
  const x = (l + r) / 2
  bar(k, x, sill / 2 - 0.018, 0.039, r - l, sill + 0.04, 0.186, paint)
  if (sill > 0.3) bevel(k, x, sill / 2, 0.055, r - l - 0.093, sill - 0.22, 0.036, 0.016, paint)
  bar(k, x, sill, 0.106, r - l, 0.065, 0.24, paint)
  bar(k, x, sill - 0.07, 0.063, r - l, 0.034, 0.065, paint)
  panel(k, x, (sill + head) / 2, -0.032, r - l, head - sill, plate)
  for (const u of [l + 0.022, r - 0.022]) jamb(k, u, (sill + head) / 2, 0.019, 0.044, head - sill, 0.108, paint)
}

function wallLantern(k: Kit, x: number) {
  bar(k, x, 2.87, 0.105, 0.084, 0.167, 0.09, white)
  k.rod(x, 2.865, 0.082, x, 2.858, 0.244, 0.018, brass, 5)
  k.cyl(x, 2.961, 0.245, 0.065, 0.044, 0.167, 'glass:#d8cfb3', 5)
  for (let i = 0; i < 5; i++) {
    const a = (2 * Math.PI * i) / 5,
      u = Math.sin(a),
      v = Math.cos(a)
    k.rod(x + u * 0.048, 2.877, 0.245 + v * 0.048, x + u * 0.067, 3.043, 0.245 + v * 0.067, 0.009, white, 4)
  }
  k.cyl(x, 3.084, 0.245, 0.014, 0.094, 0.091, white, 5)
  k.cyl(x, 3.151, 0.245, 0.014, 0.014, 0.063, brass, 5)
  k.cyl(x, 2.863, 0.245, 0.063, 0.043, 0.048, white, 5)
}

function pendant(k: Kit, x: number, y: number, z: number) {
  k.box(x, (3.25 + y) / 2, z, 0.014, 3.25 - y, 0.014, '#413128')
  k.cyl(x, y + 0.096, z, 0.029, 0.047, 0.069, brass, 5)
  // Warm opal shades with a shaded rim. Only the shade itself emits.
  k.cyl(x, y, z, 0.075, 0.142, 0.17, 'light:#ffd48f', 7)
  k.cyl(x, y - 0.091, z, 0.146, 0.146, 0.021, '#714125', 7)
  k.cyl(x, y - 0.112, z, 0.133, 0.074, 0.029, 'light:#fff0c3', 7)
}

function pastryCase(k: Kit) {
  // Stainless uprights with staggered trays, see-through ends and a warm
  // strip concealed under each shelf. The shop window is the only clear pane.
  const x = 2.086
  k.box(x, 0.325, -0.656, 0.739, 0.65, 0.548, '#614734')
  for (const u of [x - 0.359, x + 0.359]) {
    jamb(k, u, 1.041, -0.328, 0.028, 0.792, 0.038, steel)
    panel(k, u, 1.041, -0.91, 0.029, 0.792, steel)
  }
  panel(k, x, 1.034, -0.918, 0.71, 0.768, '#614023')
  for (let j = 0; j < 4; j++) {
    const y = 0.661 + j * 0.25
    k.box(x, y, -0.626, 0.728, 0.029, 0.586, steel)
    if (j === 3) break
    panel(k, x, y + 0.216, -0.404, 0.686, 0.031, 'light:#ffb948')
    for (let i = 0; i < 4; i++) {
      const u = x - 0.253 + i * 0.169,
        z = -0.51 - (i % 2) * 0.049
      const tint = j === 0 ? '#a0693e' : i % 2 ? '#d69640' : '#bd7431'
      taper(k, u, y + 0.068, z, 0.079, 0.064, 0.106, tint)
      taper(k, u, y + 0.144, z, 0.052, 0.08, 0.053, j === 0 ? '#844c27' : '#f6b558')
      panel(k, u, y + 0.169, z + 0.046, 0.058, 0.013, '#ffe495')
    }
  }
  // Short stacks of printed cartons on top of the cabinet.
  for (let i = 0; i < 3; i++) {
    const u = x - 0.221 + i * 0.146
    jamb(k, u, 1.532, -0.468, 0.127, 0.213, 0.135, ['#deccb1', '#8da4ac', '#b6a581'][i])
    panel(k, u, 1.532, -0.461, 0.096, 0.063, i % 2 ? '#b9472e' : '#707891')
  }
}

export function cafe(k: Kit, width: number) {
  // The blue frontage and window case follow 2019. Carry a narrower
  // lining behind them to clear the party wall as it slopes towards 66.
  k.at(width / 2, 0, 0, 0, () => lining(k, width - 0.34, 3.25, 3.92, '#cdab81', '#76563d'))
  k.box(width / 2, -0.2, -0.11, width - 0.03, 0.36, 0.22, '#84786a')
  joinery(k, width, true)
  // The photograph crops the left door. Keep a single guessed leaf there.
  const end = width - pier
  entrance(k, pier, 0.896, 2.74, blue)
  windowBay(k, pier + 0.896, end, 0.517, 2.74, blue)
  jamb(k, 2.184, 1.627, 0.025, 0.053, 2.226, 0.11, blue)
  wallLantern(k, width - 0.445)
  letters(k, '68', [0.612, 3.015, 0.059], [0.405, 0.284], ['transparent', white])
  // Small unbranded cup and saucer on the dark fascia.
  const x = width / 2 - 0.048
  oval(k, x + 0.114, 3.001, 0.053, 0.12, 0.086, white)
  oval(k, x + 0.114, 3.001, 0.057, 0.081, 0.054, '#111723')
  quad(
    k,
    [x - 0.078, 2.924, 0.062],
    [x + 0.077, 2.924, 0.062],
    [x + 0.129, 3.067, 0.062],
    [x - 0.131, 3.067, 0.062],
    white
  )
  oval(k, x, 2.902, 0.056, 0.372, 0.032, white)
  for (const u of [x - 0.055, x + 0.016]) strip(k, u, 3.101, u + 0.03, 3.161, 0.055, 0.017, white)
  // Estimated Mr Taco prep counter and griddle. Retain the two warm
  // opal lamps and the coffee machine in the foreground.
  k.at(1.9, 0, -2.49, 0, () => counter(k, 2.69, '#9a4536', '#f7dcb1'))
  for (const u of [2.16, 3.19]) menuPanel(k, u, 1.88, -3.84, 0.96, 'light:#d96242')
  k.box(0.94, 0.466, -3.57, 1.24, 0.932, 0.58, steel)
  k.box(0.94, 0.955, -3.57, 1.26, 0.046, 0.61, black)
  k.box(0.94, 2.792, -3.587, 0.604, 0.916, 0.475, '#86837a')
  k.box(0.94, 2.21, -3.57, 1.38, 0.25, 0.61, steel)
  for (const u of [0.428, 0.672, 0.916, 1.16, 1.404]) panel(k, u, 2.204, -3.26, 0.139, 0.041, '#776954')
  k.box(0.94, 2.071, -3.4, 1.16, 0.028, 0.09, 'light:#ffdda4')
  for (const u of [0.68, 1.17]) k.cyl(u, 1.033, -3.52, 0.154, 0.15, 0.11, '#edc981', 10)
  for (const [i, u] of [0.87, 1.18, 1.49].entries()) {
    k.box(u, 0.994, -2.49, 0.295, 0.108, 0.37, steel)
    k.box(u, 1.055, -2.49, 0.262, 0.014, 0.338, ['#ab4532', '#92a346', '#eac55a'][i])
  }
  pendant(k, 2.752, 2.303, -0.464)
  pendant(k, 3.094, 1.873, -1.087)
  pastryCase(k)

  // Red cloth, folded tacos and a bottled drink in the left window.
  k.cyl(1.396, 0.742, -0.73, 0.258, 0.258, 0.036, '#b54239', 10)
  k.cyl(1.351, 0.777, -0.73, 0.15, 0.116, 0.034, white, 10)
  for (const u of [1.27, 1.35, 1.43]) {
    k.box(u, 0.817, -0.73, 0.056, 0.046, 0.14, '#9c422a')
    for (const side of [-1, 1])
      k.box(u + side * 0.027, 0.829, -0.73, 0.01, 0.07, 0.15, '#f3c866', 0, 0, -0.19 * side)
    k.box(u, 0.848, -0.719, 0.04, 0.016, 0.097, '#80a14d')
  }
  k.cyl(1.57, 0.841, -0.7, 0.033, 0.039, 0.162, '#387443', 7)
  k.cyl(1.57, 0.963, -0.7, 0.015, 0.025, 0.082, '#387443', 7)
  k.box(1.396, 0.366, -0.73, 0.049, 0.732, 0.049, steel)
  for (const u of [1.237, 1.558]) {
    k.box(u, 0.495, -1.156, 0.032, 0.99, 0.044, '#745030')
    k.box(u, 0.47, -1.04, 0.032, 0.041, 0.275, '#745030')
  }
  k.box(1.395, 0.956, -1.156, 0.327, 0.191, 0.048, '#a96936')
  k.box(1.395, 0.488, -1.024, 0.33, 0.036, 0.286, '#76503a')

  // Service shelf and coffee machine set back from the foreground plates.
  k.box(3.028, 0.626, -1.282, 1.236, 1.252, 0.384, '#775437')
  k.box(3.028, 1.27, -1.283, 1.305, 0.036, 0.449, '#c8baa5')
  k.box(2.877, 1.502, -1.376, 0.735, 0.436, 0.118, '#ab9f8b')
  panel(k, 2.877, 1.459, -1.293, 0.592, 0.257, '#3a302b')
  panel(k, 2.877, 1.656, -1.289, 0.563, 0.021, 'light:#efb465')
  for (const u of [2.771, 2.99]) {
    panel(k, u, 1.552, -1.272, 0.044, 0.072, steel)
    taper(k, u, 1.352, -1.181, 0.074, 0.053, 0.129, '#dacdbc')
  }

  const counterX = 3.11
  k.box(counterX, 0.425, -0.751, 1.294, 0.85, 0.501, 'matte:#6e4a31')
  bar(k, counterX, 0.865, -0.24, 1.309, 0.054, 0.788, '#dfcbb1')
  panel(k, counterX, 0.815, -0.486, 1.268, 0.052, '#30251d')
  for (let j = 0; j < 3; j++) {
    const y = 0.915 + j * 0.038
    taper(k, 2.67, y, -0.434, 0.175, 0.128, 0.047, j % 2 ? '#426456' : '#62907b')
    taper(k, 3.085, y, -0.452, 0.124, 0.101, 0.043, j % 2 ? '#bab3a3' : '#f7ecde')
  }
  // Coffee urn and tray of cups.
  k.cyl(3.369, 1.22, -0.809, 0.121, 0.121, 0.656, steel, 7)
  k.cyl(3.369, 1.568, -0.809, 0.083, 0.129, 0.075, black, 7)
  k.box(3.369, 1.11, -0.661, 0.038, 0.048, 0.105, black)
  for (const u of [3.388, 3.505, 3.622]) taper(k, u, 0.975, -0.384, 0.056, 0.04, 0.166, white)
}

// The pink short-sleeved top and long red skirt share a hanger. The pale
// jumper has a straight banded hem. Fold the coats a little over the belt.
type Cut = 'jumper' | 'dress' | 'coat' | 'check'
function garment(k: Kit, x: number, y: number, z: number, length: number, style: Cut) {
  const jumper = style === 'jumper',
    dress = style === 'dress'
  const cloth = jumper ? '#d7d4c8' : dress ? '#ef2773' : style === 'coat' ? '#d7b893' : '#998584'
  const trim = jumper ? '#493e45' : dress ? '#5d282f' : style === 'coat' ? '#78614e' : '#dbccc2'
  k.at(x, y, z, dress ? -0.22 : jumper ? 0.18 : 0.11, () => {
    const drop = 2.365 - y
    panel(k, 0, drop / 2, 0, 0.015, drop + 0.01, steel)
    const ring = (h: number, w: number, offset = 0): [number, number, number][] => [
      [-w + offset, h, -0.073],
      [-w * 0.72 + offset, h + 0.023, 0.063],
      [offset, h, 0.101],
      [w * 0.72 + offset, h - 0.014, 0.069],
      [w + offset, h, -0.071],
    ]
    const belt = jumper ? 0.207 : 0.171
    let top = ring(0, 0.079)
    const hem = ring(-length, jumper ? 0.205 : 0.261, dress ? 0.063 : -0.018)
    for (const low of [ring(-0.105, 0.224), ring(-0.47, belt), hem]) {
      const colour = dress && low === hem ? '#c51f36' : cloth
      for (let i = 0; i < 4; i++) quad(k, top[i], low[i], low[i + 1], top[i + 1], colour)
      top = low
    }
    for (const s of [-1, 1]) {
      k.rod(s * 0.188, -0.109, 0, s * (dress ? 0.286 : 0.26), dress ? -0.291 : -0.618, 0.04, 0.064, cloth, 5)
      if (!jumper && !dress) k.tri([s * 0.067, 0, 0.088], [0, -0.29, 0.117], [s * 0.145, -0.099, 0.105], trim)
    }
    if (jumper) {
      for (const [i, tint] of ['#1c2538', '#ce5336', '#ecb438', '#1e897f'].entries())
        panel(k, -0.013, -length + 0.144 - i * 0.036, 0.108, 0.305, 0.037, tint)
      return
    }
    if (dress) {
      strip(k, -0.093, -0.035, 0, -0.262, 0.114, 0.022, '#f3aa85')
      strip(k, 0.093, -0.035, 0, -0.262, 0.114, 0.022, '#f3aa85')
      oval(k, 0, -0.261, 0.118, 0.09, 0.105, '#45565a', 4)
      for (const s of [-1, 1])
        strip(k, 0.011 * s, -0.498, 0.043 + s * 0.107, -length + 0.053, 0.114, 0.022, '#962334')
    } else {
      for (const h of [-0.287, -0.365, -0.563]) oval(k, 0, h, 0.107, 0.023, 0.024, trim, 6)
    }
    if (style === 'check') {
      for (let j = 0; j < 7; j++) panel(k, 0, -0.618 - j * 0.115, 0.112, 0.305, 0.023, '#59484c')
      for (const u of [-0.12, -0.044, 0.044, 0.12]) panel(k, u, -0.975, 0.117, 0.013, 0.786, trim)
    }
    bar(k, 0, -0.469, 0.112, 0.341, 0.042, 0.057, trim)
    panel(k, 0, -0.469, 0.118, 0.047, 0.048, brass)
  })
}

function rail(k: Kit, x: number, z: number) {
  // The movable rack in the 2019 view sits inside the glass here.
  for (const u of [x - 0.56, x + 0.56]) {
    k.box(u, 0.294, z, 0.075, 0.065, 0.46, steel)
    k.box(u, 0.83, z, 0.028, 1.062, 0.028, steel)
  }
  k.box(x, 1.347, z, 1.17, 0.03, 0.03, steel)
  const cloth = ['#24232d', '#f45c2e', '#472b49', '#e2b8c1', '#f0e5c7', '#26273c', '#ad2751', '#37363d']
  cloth.forEach((tint, i) => {
    const u = x - 0.472 + i * 0.134
    k.at(u, 1.349, z, 0.08 + 0.129 * (i % 4), () => {
      const hem = -0.912 + ((i * 3) % 5) * 0.057
      strip(k, 0, 0, 0.014, -0.129, 0, 0.015, steel)
      quad(k, [0, -0.075, 0], [0.018, -0.075, 0], [0.009, -0.202, 0.193], [-0.009, -0.202, 0.193], '#b3976e')
      for (const s of [-1, 1]) {
        quad(k, [0, hem, 0.202], [s * 0.064, hem, 0], [s * 0.044, -0.111, 0], [0, -0.199, 0.193], tint)
        quad(k, [s * 0.064, hem, 0], [0, hem, -0.207], [0, -0.124, -0.185], [s * 0.044, -0.111, 0], tint)
      }
      if (i === 5)
        for (let j = 0; j < 6; j++) {
          const h = -0.24 - j * 0.083
          for (const s of [-1, 1])
            quad(
              k,
              [0, h, 0.206],
              [s * 0.038, h, 0.115],
              [s * 0.038, h - 0.034, 0.115],
              [0, h - 0.034, 0.206],
              white
            )
        }
    })
  })
}

// Bright red and blue window lights from 2019. Use a small hanger in
// place of a trading-status message on a present-day frontage.
function windowLight(k: Kit, x: number) {
  const z = -0.091
  panel(k, x, 2.404, z - 0.015, 0.459, 0.229, '#232133')
  for (const s of [-1, 1]) {
    panel(k, x + s * 0.184, 2.571, z - 0.019, 0.009, 0.136, steel)
    strip(k, x + 0.163 * s, 2.381, x, 2.459, z, 0.027, '!#ff673e')
  }
  strip(k, x, 2.459, x + 0.037, 2.489, z, 0.02, '!#ff673e')
  panel(k, x, 2.384, z + 0.001, 0.329, 0.019, '!#ff673e')
  panel(k, x, 2.334, z, 0.384, 0.017, '!#567dff')
}

function clothingBoard(k: Kit, w: number) {
  // Framed swatches in place of the photographic collage.
  const accent = '#a2363c',
    x = w / 2 + 0.061
  for (const edge of [0.32, w - 1.231]) {
    for (let i = 0; i < 4; i++)
      for (let j = 0; j < 2; j++) {
        const u = edge + 0.107 + i * 0.227,
          y = 2.853 + j * 0.245
        panel(k, u, y, 0.053, 0.205, 0.219, ['#947d6c', '#d1b79a', '#a59a8c', '#ccb7a1'][(i + j) % 4])
        const tint = (i + j) % 2 ? '#554c48' : '#72645b'
        strip(k, u - 0.081, y - 0.084, u + 0.061, y + 0.077, 0.058, 0.044, tint)
        if (i % 2) panel(k, u, y + 0.052, 0.061, 0.155, 0.016, white)
      }
  }
  letters(k, '64', [x, 2.971, 0.059], [0.571, 0.37], ['transparent', accent], {
    font: 'Georgia,serif',
    weight: 500,
  })
  for (const s of [-1, 1]) {
    const u = x + s * 0.646
    strip(k, u - 0.242, 2.943, u, 3.064, 0.057, 0.026, accent)
    strip(k, u + 0.242, 2.943, u, 3.064, 0.057, 0.026, accent)
    panel(k, u, 2.941, 0.057, 0.491, 0.023, accent)
    strip(k, u, 3.054, u + 0.022, 3.151, 0.058, 0.022, accent)
    strip(k, u + 0.022, 3.151, u - 0.046, 3.156, 0.058, 0.022, accent)
  }
  // Twin gooseneck lamps and a bracketed blade above head height.
  for (const u of [1.651, 3.393]) {
    k.rod(u, 3.304, 0.113, u, 3.286, 0.367, 0.018, steel, 5)
    k.rod(u, 3.286, 0.367, u, 3.089, 0.514, 0.018, steel, 5)
    k.cyl(u, 3.026, 0.506, 0.066, 0.139, 0.148, steel, 8, 0.72)
    k.cyl(u, 2.968, 0.454, 0.13, 0.13, 0.016, '#e8ddca', 8, 0.72)
  }
  k.box(0.159, 3.164, 0.431, 0.054, 0.039, 0.684, black)
  for (const d of [0.297, 0.676]) k.box(0.159, 3.107, d, 0.012, 0.13, 0.012, steel)
  k.box(0.159, 2.812, 0.486, 0.045, 0.489, 0.504, white)
  for (const side of [-1, 1])
    k.at(0.159 + side * 0.027, 2.812, 0.486, (side * Math.PI) / 2, () => {
      letters(k, '64', [0, 0.023, 0.002], [0.331, 0.214], ['transparent', accent], { font: 'Georgia,serif' })
      for (const h of [-0.16, 0.173]) panel(k, 0, h, 0, 0.406, 0.012, black)
    })
}

export function clothing(k: Kit, width: number) {
  joinery(k, width, false)
  clothingBoard(k, width)
  const door = 1.972
  entrance(k, door, 0.956, 2.65, white)
  windowBay(k, pier, door, 0.22, 2.65, black)
  windowBay(k, door + 0.956, width - pier, 0.22, 2.65, black)
  for (const u of [1.117, 3.678]) {
    k.box(u, 0.227, -0.488, 1.492, 0.06, 0.842, '#634836')
    k.box(u, 2.365, -0.567, 1.364, 0.031, 0.03, steel)
    for (const side of [-1, 1]) k.box(u + side * 0.63, 2.807, -0.567, 0.016, 0.901, 0.016, steel)
    for (let j = 0; j < 5; j++) bulb(k, u + (j - 2) * 0.318, 2.145 + 0.056 * (j - 2) ** 2, -1.165, 3.25)
  }
  windowLight(k, 1.605)
  windowLight(k, 3.941)
  garment(k, 0.746, 2.142, -0.567, 0.984, 'jumper')
  garment(k, 1.636, 2.091, -0.567, 1.37, 'dress')
  garment(k, 3.455, 2.176, -0.567, 1.02, 'coat')
  garment(k, 4.089, 2.103, -0.567, 1.411, 'check')
  rail(k, 0.984, -0.322)
  k.box(3.968, 0.416, -0.43, 0.52, 0.318, 0.427, '#a87e53')
  panel(k, 3.968, 0.451, -0.211, 0.129, 0.039, '#4f382b')
}
