import type { Vec2 } from '../../geo'
import { panel, stroke, type Point } from '../blocks/botolphMasonry'
import { counter, lining } from '../blocks/displayJoinery'
import { cornerRoom } from '../blocks/petersfieldBars'
import { roundedCounter } from '../blocks/regentBars'
import type { Kit } from '../kit'
import { bead, bistro, cup, disc, shelves } from './shopProps'

// East side of Regent Street. The display arrangements are estimates.
const black = '#232427'
const steel = 'metal:#a7aaa7'
const brass = 'metal:#be985c'
const porcelain = '#eee9df'
const oak = '#9d6941'
const walnut = '#513022'
const wine = '#883d36'
const sides = [-1, 1]

// Compact fittings shared by the kitchen islands and the dining rooms.
function stool(k: Kit, x: number, z: number, h: number, seat: string) {
  cup(k, x, 0.021, z, 0.134, 0.169, 0.042, black)
  k.box(x, h / 2, z, 0.056, h - 0.036, 0.056, black)
  cup(k, x, h - 0.033, z, 0.173, 0.155, 0.066, seat, 6)
}

function pendant(k: Kit, x: number, z: number, ceiling: number, shade: string) {
  k.box(x, (ceiling + 2.02) / 2, z, 0.024, ceiling - 2.02, 0.024, black)
  cup(k, x, 1.99, z, 0.06, 0.232, 0.16, shade, 8)
  roundFace(k, x, 1.91, z, 0.232, 'light:#ffe7a7', true)
}

// Circular graphics on counters and the luminous undersides of shades.
function roundFace(k: Kit, x: number, y: number, z: number, r: number, tint: string, down = false) {
  const a: Point = [x + r, y, z]
  const rim = (i: number): Point => [
    x + r * Math.cos((i * Math.PI) / 4),
    y,
    z + (down ? r : -r) * Math.sin((i * Math.PI) / 4),
  ]
  for (let i = 1; i < 7; i++) k.tri(a, rim(i), rim(i + 1), tint)
}

// Tom Howley describes a grey Hartford with a curved quartz breakfast bar
// in front, a darker Kavanagh, panelled doors and a Wolf range.
// https://www.tomhowley.co.uk/tom-howley-showroom-cambridge/
// https://www.tomhowley.co.uk/take-look-inside-new-grey-painted-hartford-kitchen/
// The Kutchenhaus Cambridge gallery shows flat charcoal fronts, a pale
// splashback and induction island with a timber dining extension.
// https://uk.kutchenhaus.com/store-finder/cambridge
const shaker = '#99968b'
const charcoal = '#373b3b'
function cupboards(k: Kit, w: number, d: number, h: number, framed: boolean, colour: string) {
  const units = Math.max(1, Math.round(w / 0.59))
  const pitch = (w - 0.06) / units
  k.box(0, 0.06, 0, w - 0.105, 0.12, d - 0.16, charcoal)
  k.box(0, (h + 0.12) / 2, -0.015, w - 0.055, h - 0.12, d - 0.08, black)
  for (let i = 0; i < units; i++) {
    const x = (i + 0.5 - units / 2) * pitch
    panel(k, x, (h + 0.12) / 2, d / 2 - 0.051, pitch - 0.011, h - 0.134, colour)
    if (framed) {
      panel(
        k,
        x,
        (h + 0.12) / 2,
        d / 2 - 0.046,
        pitch - 0.123,
        h - 0.25,
        colour === shaker ? '#848176' : '#363c42'
      )
      panel(k, x, h - 0.049, d / 2 - 0.04, 0.126, 0.017, brass)
    }
  }
}

function kitchen(k: Kit, w: number, classic: boolean) {
  const d = 0.66,
    h = 2.24,
    tint = classic ? '#434b54' : charcoal
  cupboards(k, w, d, 0.864, classic, tint)
  k.box(0, 0.889, 0, w, 0.05, d, porcelain)
  k.box(0, (h + 0.914) / 2, 0.025 - d / 2, w, h - 0.914, 0.05, classic ? '#cec8bc' : '#e0ded6')
  const upper = h - 1.52
  k.box(0, h - upper / 2, 0.207 - d / 2, w, upper, 0.342, tint)
  k.box(0, 1.501, 0.293 - d / 2, w - 0.15, 0.028, 0.057, 'light:#ffead1')
  const bays = Math.max(1, Math.round((w - (classic ? 1 : 0)) / 1.2))
  const span = (w - (classic ? 1 : 0)) / (2 * bays)
  for (const s of sides)
    for (let j = 0; j < bays; j++) {
      const x = s * (w / 2 - (j + 0.5) * span)
      panel(k, x, h - upper / 2, 0.383 - d / 2, span - 0.021, upper - 0.023, classic ? '#515763' : '#4f4d4a')
      if (classic) {
        panel(k, x, h - upper / 2, 0.388 - d / 2, span - 0.117, upper - 0.124, tint)
        panel(k, x, 1.578, 0.393 - d / 2, 0.114, 0.013, brass)
      }
    }
  if (classic) {
    k.box(0, 0.479, d / 2 - 0.034, 0.892, 0.775, 0.053, steel)
    k.box(0, 0.433, d / 2 - 0.005, 0.781, 0.478, 0.01, black)
    k.box(0, 1.78, 0.227 - d / 2, 0.972, 0.514, 0.415, porcelain)
    k.box(0, 1.517, 0.239 - d / 2, 1.036, 0.083, 0.443, '#cac5b9')
  }
}

function cooktop(k: Kit, x: number, h: number, gas: boolean) {
  k.box(x, h + 0.006, 0, gas ? 0.89 : 0.64, 0.012, 0.471, black)
  for (const s of sides)
    for (const t of sides) {
      const u = x + s * (gas ? 0.231 : 0.15)
      roundFace(k, u, h + 0.016, t * 0.116, 0.091, steel)
      roundFace(k, u, h + (gas ? 0.024 : 0.02), t * 0.116, gas ? 0.06 : 0.083, black)
    }
}

function sink(k: Kit, x: number, h: number, tint: string) {
  k.box(x, h + 0.004, 0, 0.486, 0.008, 0.339, tint)
  k.box(x, h + 0.009, 0, 0.432, 0.004, 0.291, '#53595a')
  k.box(x, h + 0.165, -0.2, 0.032, 0.33, 0.032, tint)
  k.box(x, h + 0.316, -0.117, 0.03, 0.03, 0.184, tint)
  k.box(x, h + 0.286, -0.041, 0.032, 0.064, 0.032, tint)
}

function ovenTower(k: Kit, framed: boolean) {
  cupboards(k, 1.8, 0.66, 2.24, framed, framed ? shaker : oak)
  for (const y of [0.91, 1.448]) {
    k.box(0, y, 0.31, 0.6, 0.527, 0.044, black)
    panel(k, 0, y - 0.042, 0.335, 0.508, 0.285, 'glass:#354048')
    k.box(0, y + 0.12, 0.345, 0.553, 0.025, 0.024, steel)
    panel(k, 0, y + 0.19, 0.336, 0.1, 0.023, 'light:#afdad5')
  }
}

function fruitBowl(k: Kit) {
  cup(k, 0, 0.053, 0, 0.173, 0.079, 0.106, porcelain, 8)
  for (const s of sides) bead(k, s * 0.062, 0.115, 0, 0.055, 0.053, 0.055, s < 0 ? '#d68830' : '#b6bf4a')
}

function howley(k: Kit, turn: Vec2[]) {
  // The island can also be seen through the five facets of the corner.
  cornerRoom(k, [...turn, [8.54, 0], [8.54, -6.25], [-2.37, -6.25]], turn.length, 3.05, '#e8e2d5', '#bfaa8a')
  k.at(1.75, 0, -5.71, 0, () => {
    kitchen(k, 4.48, true)
    cooktop(k, 0, 0.914, true)
    for (let i = -2; i <= 2; i++) disc(k, i * 0.143, 0.78, 0.34, 0.029, wine)
  })
  k.at(7.99, 0, -2.31, -Math.PI / 2, () => ovenTower(k, true))
  k.at(6.52, 0, -5.65, 0, () => kitchen(k, 3.25, true))
  k.at(1.38, 0, -2.05, 0, () => {
    roundedCounter(k, 3.9, 1.24, 0.92, shaker, porcelain)
    for (let i = 0; i < 5; i++) {
      const x = -1.56 + 0.62 * i
      k.box(x, 0.449, 0.584, 0.536, 0.686, 0.016, '#85847c')
      k.box(x, 0.755, 0.61, 0.114, 0.024, 0.04, brass)
    }
    sink(k, 0.182, 0.92, brass)
    k.at(1.33, 0.92, 0, 0, () => fruitBowl(k))
    for (const x of [-1.25, -0.52, 0.21]) stool(k, x, 0.84, 0.669, '#675039')
    for (const x of [-1.19, 0, 1.19]) pendant(k, x, 0, 3.05, brass)
  })
  for (const x of [-1.3, 3.88, 7.06]) k.box(x, 3.026, -3.42, 0.072, 0.047, 3.9, 'light:#fff1db')
}

function kutchenhaus(k: Kit) {
  lining(k, 7.57, 3.09, 6.3, '#d2cfc9', '#95928a')
  k.at(-1.1, 0, -5.81, 0, () => {
    kitchen(k, 4.45, false)
    sink(k, 0.4, 0.914, black)
  })
  k.at(2.25, 0, -5.81, 0, () => ovenTower(k, false))
  k.at(3.28, 0, -2.54, -Math.PI / 2, () => kitchen(k, 3.42, false))
  k.at(-1.16, 0, -1.85, 0, () => {
    cupboards(k, 2.97, 1.08, 0.86, false, charcoal)
    k.box(-0.455, 0.89, 0, 2.08, 0.06, 1.08, '#575654')
    k.box(1.04, 0.89, 0, 0.91, 0.06, 1.08, oak)
    k.box(1.456, 0.43, 0, 0.062, 0.86, 1.04, oak)
    cooktop(k, -0.485, 0.92, false)
    k.at(1.06, 0.92, 0, 0, () => fruitBowl(k))
    for (const x of [-0.83, 0.02, 0.87]) pendant(k, x, 0, 3.09, black)
  })
}

// Red and white repair advertising, phone cases, laptop and print services.
// The layout of the counter, trays and replacement parts is inferred.
// https://www.visitcambridge.org/place/smart-service/
// https://www.yell.com/biz/smart-service-ltd-cambridge-10761913/
function phones(k: Kit) {
  const w = 1.74,
    h = 2.13
  k.box(0, h / 2, -0.066, w, h, 0.128, porcelain)
  const n = 8
  const cases = ['#36343f', '#53838d', '#d9b89b', '#af4448', '#a3a2b9']
  panel(k, 0, h - 0.154, 0.002, w - 0.03, 0.161, '#bc3535')
  for (let i = -2; i <= 2; i++) panel(k, i * 0.06, h - 0.154, 0.006, 0.048, 0.096, porcelain)
  for (let j = 0; j < 4; j++) {
    const y = 0.42 + ((h - 0.935) * j) / 3
    k.box(0, y + 0.142, 0.019, w - 0.066, 0.021, 0.048, steel)
    for (let i = 0; i < n; i++) {
      const x = w * ((i + 0.5) / n - 0.5)
      panel(k, x, y - 0.019, 0.004, 0.089, 0.173, cases[(j + 2 * i) % cases.length])
      panel(k, x - 0.022, y + 0.035, 0.009, 0.028, 0.046, black)
    }
  }
}

function smartServices(k: Kit) {
  // The party line steps in behind the small pane south of the entrance.
  cornerRoom(
    k,
    [
      [-2.73, 0],
      [2.81, 0],
      [2.56, -5.7],
      [-2.73, -5.7],
    ],
    1,
    2.81,
    '#dde3e1',
    '#8a8380'
  )
  for (const x of [-1.35, 1.35]) k.box(x, 2.786, -2.91, 0.118, 0.048, 4.2, 'light:#fcfffb')
  for (const x of [-1.65, 0.15]) k.at(x, 0, -5.38, 0, () => phones(k))
  k.at(-2.42, 0, -2.59, Math.PI / 2, () => phones(k))
  k.at(-0.55, 0, -3.88, 0, () => counter(k, 3.55, '#ae3437', porcelain))
  k.at(-0.72, 0, -0.86, 0, () => {
    k.box(0, 0.422, 0, 2.82, 0.844, 0.53, '#d7d8d6')
    k.box(0, 0.859, 0, 2.88, 0.03, 0.57, black)
    k.sign(0, 0.675, 0.273, 2.51, 0.228, 'REPAIRS   •   PRINT   •   ACCESSORIES', '#b43132', porcelain, 0, {
      border: false,
    })
    const h = 0.874
    k.at(-0.97, 0, 0, 0, () => {
      k.box(0, h + 0.152, 0, 0.54, 0.304, 0.424, porcelain)
      k.box(0, h + 0.167, 0.212, 0.423, 0.111, 0.013, black)
      k.box(0, h + 0.318, 0, 0.55, 0.017, 0.431, black)
      k.box(0, h + 0.351, 0, 0.55, 0.049, 0.431, porcelain)
      k.box(0.105, h + 0.121, 0.173, 0.195, 0.025, 0.143, '#faf9f6')
    })
    const x = -0.18
    k.box(x, h + 0.012, 0, 0.363, 0.024, 0.248, steel)
    k.box(x, h + 0.027, -0.021, 0.306, 0.006, 0.133, black)
    k.box(x, h + 0.138, -0.138, 0.363, 0.233, 0.012, black, -0.2)
    k.box(x, h + 0.142, -0.131, 0.327, 0.195, 0.008, 'light:#335581', -0.2)
    k.box(0.67, h + 0.007, 0, 0.432, 0.014, 0.281, '#497a86')
    for (const side of sides) {
      k.box(0.67 + side * 0.057, h + 0.022, 0, 0.091, 0.016, 0.175, black)
      k.box(0.67 + side * 0.057, h + 0.032, 0, 0.076, 0.004, 0.154, side < 0 ? steel : '#48535e')
    }
    k.box(0.67 + 0.156, h + 0.023, 0.031, 0.017, 0.017, 0.131, steel)
    k.box(0.67 + 0.156, h + 0.023, -0.049, 0.024, 0.024, 0.103, '#a43c35')
  })
}

// Kim's and Two Treasure have distinct service areas. Display bowls on both
// passes and frame them with the strip of menu cards over the warming lights.
function bowl(k: Kit, noodles: boolean) {
  const soup = noodles ? '#bc5d2f' : '#eee2bf'
  cup(k, 0, 0.062, 0, 0.132, 0.066, 0.124, noodles ? black : porcelain, 8)
  roundFace(k, 0, 0.129, 0, 0.116, soup)
  bead(k, -0.041, 0.132, 0, 0.048, 0.031, 0.063, '#588748')
  bead(k, 0.021, 0.132, 0.037, 0.043, 0.026, 0.045, '#ce632b')
  for (const s of sides) stroke(k, 0.05, 0.128, 0.193, 0.259, s * 0.018, 0.012, oak)
}

function kitchenPass(k: Kit, w: number, korean: boolean) {
  const face = korean ? oak : charcoal
  k.box(0, 1.17, -0.265, w, 2.34, 0.065, korean ? '#ceb390' : steel)
  k.box(0, 0.461, 0, w, 0.922, 0.53, face)
  k.box(0, 0.946, 0, w, 0.048, 0.6, korean ? porcelain : steel)
  k.box(0, 2.1, -0.015, w, 0.48, 0.57, face)
  k.box(0, 1.842, 0, w - 0.08, 0.033, 0.346, 'light:#ffdb94')
  for (const s of sides) k.box(s * (w / 2 - 0.045), 1.4, 0, 0.09, 0.91, 0.59, face)
  const n = Math.round(w / 0.72),
    span = w / n
  for (let i = 0; i < n; i++) {
    const x = span * (i + 0.5 - n / 2)
    panel(k, x, 2.1, 0.28, span - 0.04, 0.4, korean ? '#384051' : '#672c22')
    disc(k, x - span * 0.236, 2.1, 0.29, 0.103, porcelain, 10)
    disc(k, x - span * 0.236, 2.1, 0.301, 0.082, i % 2 ? '#c98946' : '#9b4d32', 10)
    for (const s of sides)
      panel(k, x + span * 0.18, 2.1 + s * 0.04, 0.29, span * (s > 0 ? 0.32 : 0.25), 0.023, porcelain)
  }
  for (let i = 0; i < 4; i++) cup(k, -w * 0.33, 1.034 + i * 0.052, 0, 0.141, 0.072, 0.128, black, 6)
  k.at(0.54, 0.97, 0, 0, () => bowl(k, !korean))
  if (!korean) {
    k.box(0, 0.986, 0, 0.51, 0.032, 0.36, oak)
    for (let i = -3; i <= 3; i++) {
      const z = i * 0.019
      k.tri([-0.206, 1.01, z], [0.206, 1.01, z + 0.016], [0.206, 1.01, z], '#f2d99a')
      k.tri([-0.206, 1.01, z], [-0.206, 1.01, z + 0.016], [0.206, 1.01, z + 0.016], '#f2d99a')
    }
  }
}

// The two doors at No. 77 share a takeaway counter and a café window bar.
// https://cambridgefoodies.me.uk/2026/09/24/kims-bulgogi-regent-street/
function kims(k: Kit) {
  lining(k, 10.47, 2.93, 6.24, '#dfceaf', '#a68567')
  k.at(-2.45, 0, -5.82, 0, () => kitchenPass(k, 4.67, true))
  k.at(-4.95, 0, -2.39, Math.PI / 2, () => shelves(k, 1.55, oak, ['#e5a943', '#9e4034', '#52775f', '#545a90']))
  k.at(-1.55, 0, -3.7, 0, () => counter(k, 1.46, oak, porcelain))
  k.at(-3.5, 0, -3.7, 0, () => {
    k.box(0, 0.426, 0, 2.36, 0.852, 0.74, oak)
    for (let i = -7; i <= 7; i++) panel(k, i * 0.156, 0.43, 0.38, 0.104, 0.84, '#cc9a64')
    k.box(0, 0.87, 0, 2.36, 0.036, 0.78, steel)
    for (const s of sides) k.box(s * 1.16, 1.11, 0.354, 0.031, 0.46, 0.04, black)
    panel(k, 0, 1.114, 0.354, 2.29, 0.456, 'plateGlass:#cee1d9')
    k.box(0, 1.342, 0.22, 2.36, 0.028, 0.32, steel)
    for (let i = 0; i < 5; i++) {
      const x = (i - 2) * 0.438
      k.box(x, 0.927, 0, 0.404, 0.078, 0.532, steel)
      k.box(x, 0.967, 0, 0.37, 0.015, 0.5, ['#bf5933', '#839751', '#e9d9b2', '#89472e', '#946893'][i])
    }
  })
  k.at(3.42, 0, -0.47, 0, () => {
    k.box(0, 1.009, 0, 2.73, 0.062, 0.49, oak)
    for (const s of sides) k.box(s * 1.304, 0.489, 0, 0.074, 0.978, 0.451, black)
    for (const x of [-0.9, 0, 0.9]) {
      stool(k, x, -0.61, 0.74, '#ce9060')
      pendant(k, x, 0, 2.93, black)
    }
    k.at(-0.91, 1.04, 0, 0, () => bowl(k, false))
  })
  for (const x of [1.34, 3.78]) k.at(x, 0, -4.48, 0, () => bistro(k, oak, wine))
  k.sign(2.51, 1.83, -6.176, 2.52, 0.61, 'KIM’S CAFÉ', '#384051', porcelain)
}

// One run of banquette upholstery per table, with a pair of stools opposite.
function booth(k: Kit, w: number, d: number) {
  k.box(0, 0.22, 0.235 - d / 2, w, 0.44, 0.47, walnut)
  k.box(0, 0.457, 0.303 - d / 2, w, 0.09, 0.453, '#d4c6b1')
  k.box(0, 0.74, 0.078 - d / 2, w, 0.565, 0.15, '#d4c6b1', -0.076)
  k.box(0, 0.35, 0.1, 0.136, 0.7, 0.136, black)
  k.box(0, 0.73, 0.1, w * 0.77, 0.06, 0.68, walnut)
  for (const s of sides) stool(k, s * w * 0.239, d / 2 - 0.195, 0.459, wine)
}

function bottles(k: Kit, w: number) {
  k.box(0, 1.16, -0.14, w, 2.32, 0.03, '#463e35')
  k.box(0, 2.28, 0, w, 0.08, 0.29, walnut)
  k.box(0, 2.229, 0.06, w, 0.022, 0.04, 'light:#ffdd99')
  const shades = ['#5e3726', '#4c5c41', '#84432e', '#302f29']
  for (let row = 0; row < 3; row++) {
    const y = 1.868 - row * 0.422
    k.box(0, y, 0, w, 0.032, 0.252, steel)
    for (let j = 0; j < 6; j++) {
      const x = w * ((j + 0.5) / 6 - 0.5)
      const tint = shades[(row + j) % shades.length]
      cup(k, x, y + 0.112, 0, 0.064, 0.064, 0.193, tint, 4)
      panel(k, x, y + 0.25, 0, 0.037, 0.088, tint)
      panel(k, x, y + 0.11, 0.065, 0.066, 0.082, (row + j) % 2 ? porcelain : '#c7a66c')
    }
  }
}

// Open bar below the wine blind. Keep a sightline from the entrance down
// the side of the curved end to the pale seats at the back of the room.
function deLuca(k: Kit) {
  lining(k, 5.21, 3.04, 6.52, '#a97b61', '#643b2b')
  for (const z of [-1.36, -3.46]) k.at(-2.35, 0, z, Math.PI / 2, () => bottles(k, 1.96))
  k.at(-1.1, 0, -2.33, -Math.PI / 2, () => {
    roundedCounter(k, 3.49, 0.79, 1.071, walnut, wine)
    for (const x of [-1.1, -0.38, 0.34, 1.06]) stool(k, x, -0.727, 0.745, walnut)
    k.at(1.024, 1.071, 0, 0, () => {
      cup(k, -0.204, 0.043, 0, 0.139, 0.068, 0.086, walnut, 6)
      for (const s of sides) bead(k, -0.202 + s * 0.044, 0.104, 0, 0.046, 0.04, 0.039, '#e8c745')
      cup(k, 0.104, 0.088, 0, 0.048, 0.037, 0.176, steel)
      cup(k, 0.104, 0.199, 0, 0.026, 0.048, 0.046, steel)
      cup(k, 0.236, 0.064, 0, 0.022, 0.033, 0.128, brass)
    })
  })
  for (const z of [-0.97, -2.22, -3.47]) pendant(k, -1.1, z, 3.04, brass)
  for (const x of [-1.34, 1.07])
    k.at(x, 0, -5.45, 0, () => {
      booth(k, 1.94, 1.7)
      for (const dx of [-0.28, 0.28]) cup(k, dx, 0.776, 0.13, 0.125, 0.093, 0.032, porcelain, 6)
    })
  k.sign(0, 1.81, -6.46, 2.1, 0.48, 'DE LUCA', wine, porcelain, 0, { font: 'Georgia,serif' })
}

// The service pass and noodle prep face the tables beneath the gable.
// https://myfoodhunt.com/2026/03/29/two-treasures-hand-pulled-noodle-bar-in-cambridge/
function twoTreasure(k: Kit) {
  lining(k, 5.1, 2.92, 6.13, '#ecc890', '#93694a')
  k.at(-0.23, 0, -5.69, 0, () => kitchenPass(k, 4.06, false))
  k.at(0.92, 0, -4.28, 0, () => counter(k, 1.36, charcoal, oak))
  for (const z of [-1.21, -3.31]) {
    k.at(-1.47, 0, z, Math.PI / 2, () => {
      booth(k, 1.68, 1.78)
      for (const dx of [-0.287, 0.287]) k.at(dx, 0.76, 0.1, 0, () => bowl(k, true))
    })
    k.box(-1.39, 2.64, z, 0.024, 0.56, 0.024, black)
    cup(k, -1.39, 2.14, z, 0.187, 0.187, 0.44, 'light:#ff9e61', 8)
    roundFace(k, -1.39, 1.92, z, 0.187, black, true)
    cup(k, -1.39, 2.35, z, 0.191, 0.191, 0.033, black, 8)
  }
}

// Frontage offsets and lettering follow each bay in regentTerrace.ts.
// Reference for the blue noodle bar sign: April 2026 shopfront application.
// https://docs.planning.org.uk/20260415/179/TCVBCGDX0CX00/q0opb6o9pdgl8csn.pdf
const type = { border: false, height: 0.78, pixelsPerMetre: 144 }
export function armstrongHouse(k: Kit, turn: Vec2[]) {
  k.at(0, 0.1, 0, 0, () => howley(k, turn))
  k.at(14.075, 0.1, -0.08, 0, () => kims(k))
  k.at(22.375, 0.1, -0.08, 0, () => smartServices(k))
  k.sign(4.35, 3.15, 0.155, 4.85, 0.49, 'TOM HOWLEY', 'transparent', '#343636', 0, {
    ...type,
    font: 'Georgia,serif',
  })
  k.sign(11.475, 3.18, 0.155, 4.79, 0.43, 'KIM’S BULGOGI', '#23262a', porcelain, 0, type)
  k.sign(16.825, 3.15, 0.155, 4.49, 0.49, 'KIM’S CAFÉ', '#23262a', porcelain, 0, type)
  k.sign(22.375, 3.15, 0.155, 4.66, 0.49, 'Smart Services', 'transparent', porcelain, 0, type)
}

export function regentGables(k: Kit) {
  k.at(4, 0.1, -0.08, 0, () => kutchenhaus(k))
  k.at(10.75, 0.1, -0.08, 0, () => deLuca(k))
  k.at(16.2, 0.1, -0.08, 0, () => twoTreasure(k))
  k.sign(4, 3.25, 0.155, 5.48, 0.61, 'KUTCHENHAUS', 'transparent', porcelain, 0, { ...type, tracking: 0.061 })
  k.sign(10.75, 3.18, 0.155, 4.42, 0.43, 'DE LUCA  CUCINA & BAR', 'transparent', porcelain, 0, {
    ...type,
    font: 'Georgia,serif',
  })
  k.sign(16.2, 3.15, 0.155, 4.65, 0.5, 'TWO TREASURE', '#23548a', porcelain, 0, type)
}
