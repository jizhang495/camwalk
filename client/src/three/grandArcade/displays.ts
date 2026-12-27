import { mannequin } from '../blocks/shopDisplays'
import type { Kit } from '../kit'
import { outfit } from './uniqlo'

export type Stock =
  | 'bubble'
  | 'nobody'
  | 'pandora'
  | 'kiko'
  | 'rituals'
  | 'kuoni'
  | 'doughnuts'
  | 'anonymous'
  | 'hollister'
  | 'schuh'
  | 'north'
  | 'miele'
  | 'gant'

const porcelain = '#f9f3e8'
const brass = 'metal:#edbf78'
const silver = 'metal:#ccd2d5'
const dark = '#282632'
const walnut = '#875438'
type Point = [number, number, number]

// Stock and colours are illustrative. Keep the racks against the rear wall,
// leaving a second layer of space for a turned figure or a low island.
// https://www.novaloca.com/propertydocuments/34_191A3U00_5c8e7b6f-c8bb-4243-bff6-ddfa1d23fbe7.pdf#page=4
function clothes(k: Kit, kind: 'nobody' | 'north' | 'hollister' | 'gant', w: number, side: number) {
  const dress = kind === 'nobody'
  const coat = kind === 'north'
  const fabrics = {
    nobody: ['#78283d', '#e3ad85', '#597f65', '#efe4d5'],
    north: ['#202830', '#ff641c', '#cee340', '#707045'],
    hollister: ['#93b8ac', '#eeaf80', '#efe4d3', '#51657e'],
    gant: ['#b9cfdf', '#c19870', '#a24538', '#394766'],
  }[kind]
  const rail = w * 0.94
  k.box(0, 2.09, -1.075, rail, 0.033, 0.032, brass)
  for (const s of [-1, 1]) k.box(s * rail * 0.5, 1.045, -1.075, 0.033, 2.09, 0.033, brass)
  const n = Math.floor(rail / 0.165)
  for (let i = 0; i < n; i++) {
    const x = ((i + 0.5) / n - 0.5) * rail
    const h = (dress ? 1.15 : 0.72) + (i % 3) * 0.056
    // Turn the front fold towards the light and return it to the rail.
    const cloth = fabrics[Math.floor(i / 3) % 4]
    const fold: Point[] = [
      [x - 0.07, 1.95, -1.24],
      [x - 0.056, 1.95, -0.887],
      [x + 0.062, 1.95, -0.92],
      [x + 0.075, 1.95, -1.24],
    ]
    for (let j = 1; j < fold.length; j++) {
      const p = fold[j - 1],
        q = fold[j]
      const low: Point = [p[0] + 0.024, 1.95 - h, p[2]]
      k.tri([x, 2.09, -1.075], p, q, cloth)
      k.tri(p, low, q, cloth)
      k.tri(q, low, [q[0] + 0.024, 1.95 - h, q[2]], cloth)
    }
  }
  const x = dress ? 0 : -side * w * 0.23
  const height = coat ? 0.324 : 0.128
  k.box(x, height / 2, -0.46, 0.793, height, 0.563, dress ? walnut : coat ? dark : porcelain)
  k.at(x, height, -0.46, -0.23 * side, () => {
    if (dress || kind === 'gant')
      k.at(0, 0, -0.215, 0, () => mannequin(k, 0, fabrics[side < 0 ? 0 : 2], dress, 0))
    else if (coat) outfit(k, side < 0 ? '#bdce40' : '#fe5914', dark, 'zip', side < 0 ? '#2b3340' : undefined)
    else outfit(k, side < 0 ? '#efe4d3' : '#93b8ac', '#526882', side < 0 ? 'open' : 'pullover')
  })
  if (dress) return
  // A low table of folded clothes, with one stack slightly askew.
  const u = side * w * 0.234
  const top = coat ? 0.505 : 0.713
  k.box(u, top - 0.032, -0.54, 0.83, 0.064, 0.51, coat ? '#c99361' : walnut)
  for (const s of [-1, 1]) k.box(u + s * 0.349, top / 2 - 0.032, -0.54, 0.047, top - 0.064, 0.41, dark)
  for (let j = 0; j < 4; j++)
    k.box(u + (j % 2) * 0.015, top + 0.037 + j * 0.074, -0.54, 0.455, 0.074, 0.332, fabrics[j], 0, j * 0.037)
}

function counter(k: Kit, w: number, h: number, finish: string, trim: string) {
  k.box(0, (h - 0.038) / 2, -0.58, w * 0.945, h - 0.038, 0.526, finish)
  k.box(0, h - 0.071, -0.311, w * 0.94, 0.023, 0.019, trim)
  k.box(0, h - 0.019, -0.58, w, 0.038, 0.59, trim)
}

function tea(k: Kit, w: number, side: number) {
  counter(k, w, 1, '#8bd7ce', porcelain)
  const flavours = ['#e89948', '#df83ad', '#ae9bdb']
  for (let i = 0; i < 3; i++) {
    const x = (i - 1) * 0.17
    const tint = flavours[side > 0 ? i : 2 - i]
    k.cyl(x, 1.095, -0.465, 0.068, 0.068, 0.19, tint, 6)
    k.cyl(x, 1.2, -0.465, 0.074, 0.074, 0.021, porcelain, 6)
    k.box(x + 0.012, 1.258, -0.465, 0.016, 0.116, 0.016, dark, 0, 0, -0.245)
    for (let j = -1; j <= 1; j++) {
      const u = x + j * 0.027,
        y = 1.023 + (j ? 0 : 0.019),
        z = j ? -0.406 : -0.395
      k.tri([u - 0.011, y, z], [u, y - 0.011, z], [u + 0.011, y, z], dark)
      k.tri([u - 0.011, y, z], [u + 0.011, y, z], [u, y + 0.011, z], dark)
    }
    k.box(x, 1.868, -1.277, 0.157, 0.51, 0.162, tint)
    k.box(x, 1.987, -1.192, 0.104, 0.038, 0.016, '!#fff8df')
  }
}

function necklaces(k: Kit, w: number, side: number) {
  counter(k, w, 0.84, '#e6b8ba', brass)
  for (const i of [-1, 0, 1]) {
    const x = i * w * 0.289
    const rise = 0.145 + (i === side ? 0.18 : i === 0 ? 0.34 : 0)
    const y = 0.84 + rise
    k.box(x, 0.84 + rise / 2, -0.585, 0.32, rise, 0.325, porcelain)
    const velvet = i ? '#7f4958' : dark
    k.box(x, y + 0.144, -0.56, 0.128, 0.288, 0.123, velvet)
    k.box(x, y + 0.245, -0.56, 0.243, 0.12, 0.137, velvet)
    for (const s of [-1, 1])
      k.box(x + s * 0.043, y + 0.213, -0.481, 0.009, 0.214, 0.009, brass, 0, 0, -0.413 * s)
    k.box(x, y + 0.11, -0.468, 0.038, 0.038, 0.014, '!#ffde9b', 0, 0, 0.785)
  }
}

// Tester rows climb away from the glass. The perfume shelves have fewer,
// taller bottles than the close pitch of the cosmetics trays.
function bottles(k: Kit, kind: Stock, w: number) {
  const makeup = kind === 'kiko'
  const tones = makeup
    ? ['#dc3d67', '#ec9c95', '#ef7160', '#a04860', '#d26bb0']
    : ['#d6ae74', '#354e46', '#a24d47', '#f2dfc7', '#5b4551']
  const n = makeup ? 7 : kind === 'anonymous' ? 3 : 5
  const light = makeup ? '!#f5e9ff' : '!#ffdcac'
  counter(k, w, 0.83, makeup ? porcelain : walnut, light)
  for (let j = 0; j < 2; j++) {
    const z = j ? -0.726 : -0.4
    const y = 0.883 + j * (makeup ? 0.184 : 0.364)
    if (j) k.box(0, (y + 0.776) / 2, z, w * 0.94, y - 0.884, 0.231, makeup ? porcelain : dark)
    k.box(0, y - 0.027, z, w * 0.97, 0.054, 0.236, makeup ? dark : brass)
    for (let i = 0; i < n; i++) {
      const x = ((i + 0.5) / n - 0.5) * w * 0.91
      const h = (makeup ? 0.08 : 0.16) + 0.023 * ((i + j) % 3)
      const d = makeup ? 0.072 : 0.147
      k.box(x, y + h / 2, z, d, h, d, tones[(i + j) % 5])
      k.box(x, y + h + 0.025, z, d * 0.61, 0.05, d * 0.61, makeup ? silver : dark)
      if (kind === 'anonymous' && i === 1)
        for (const s of [-1, 0, 1])
          k.box(x + s * 0.044, y + h + 0.15, z, 0.006, 0.288, 0.006, walnut, 0, 0, -0.322 * s)
    }
  }
}

// Small mounted travel prints above upholstered chairs.
function travel(k: Kit, side: number) {
  k.box(0, 1.89, -1.279, 0.934, 1.274, 0.158, brass)
  k.box(0, 1.89, -1.193, 0.888, 1.228, 0.022, porcelain)
  k.box(0, 1.89, -1.174, 0.765, 1.077, 0.019, side < 0 ? '#87b5c8' : '#fbc487')
  k.box(0, 1.523, -1.161, 0.765, 0.342, 0.015, '#327886')
  k.cyl(-side * 0.187, 2.234, -1.151, 0.096, 0.096, 0.015, '#ffecaf', 8, Math.PI / 2)
  k.tri([-0.382, 1.694, -1.15], [0.382, 1.694, -1.15], [0.13 * side, 2.142, -1.15], '#4b676c')
  k.tri([-0.1, 1.541, -1.14], [0.1, 1.541, -1.14], [0.08, 1.828, -1.14], porcelain)
  for (const s of [-1, 1]) k.box(0.309 * s, 0.171, -0.6, 0.071, 0.342, 0.46, walnut)
  k.box(0, 0.397, -0.6, 0.79, 0.177, 0.683, '#844564')
  k.box(0, 0.702, -0.862, 0.787, 0.603, 0.167, '#844564', -0.169)
  k.box(0.114 * side, 0.686, -0.68, 0.48, 0.39, 0.144, '#eb9253', -0.31, 0, 0.116 * side)
}

function bakery(k: Kit, w: number) {
  counter(k, w, 0.752, '#2a6e4d', porcelain)
  const icing = ['#e5ae66', '#774234', '#f794b3', '#fff1bf']
  for (let j = 0; j < 2; j++) {
    const y = 0.793 + j * 0.234
    const z = -0.473 - j * 0.309
    if (j) k.box(0, 0.883, z, w * 0.81, 0.264, 0.153, walnut)
    k.box(0, y, z, w * 0.9, 0.039, 0.23, '#edd8b3', 0.331)
    for (let i = 0; i < 4; i++) {
      const x = (i - 1.5) * w * 0.195
      // Open rings on the sloping tray, with a darker baked edge.
      const point = (a: number, r: number, h: number): Point => {
        const d = r * Math.sin((a * Math.PI) / 4)
        return [x + r * Math.cos((a * Math.PI) / 4), y + h - d * 0.344, z + d]
      }
      for (let a = 0; a < 8; a++) {
        const p = point(a, 0.077, 0.068),
          q = point(a + 1, 0.077, 0.068)
        const inside = point(a, 0.029, 0.052),
          outside = point(a, 0.086, 0.02)
        const tint = icing[(i + j) % 4]
        k.tri(p, inside, q, tint)
        k.tri(q, inside, point(a + 1, 0.029, 0.052), tint)
        k.tri(p, q, outside, '#ce8740')
        k.tri(outside, q, point(a + 1, 0.086, 0.02), '#ce8740')
      }
    }
  }
}

// Stepped lemon and grey shoe plinths, with shoes at different angles.
// https://www.geograph.org.uk/photo/6499384
function shoes(k: Kit, w: number, side: number) {
  const colours = ['#242736', '#ffcb13', '#a3acad', '#e85932']
  for (let i = 0; i < 6; i++) {
    const x = ((i % 3) - 1) * w * 0.292
    const y = 0.27 + (i % 3) * 0.161 + (i > 2 ? 0.52 : 0)
    const z = i < 3 ? -0.412 : -0.923
    k.box(x, y / 2, z, w * 0.276, y, 0.45, colours[i % 4])
    k.at(x, y, z, (i % 3) * 0.344 - 0.21 * side, () => {
      const tint = colours[(i + 2) % 4]
      k.box(0, 0.021, 0, 0.342, 0.042, 0.127, porcelain)
      k.box(-0.008, 0.074, 0, 0.308, 0.074, 0.119, tint)
      k.box(-0.062, 0.122, 0, 0.173, 0.061, 0.116, tint, 0, 0, -0.232)
      k.box(0.032, 0.093, 0, 0.036, 0.088, 0.126, porcelain, 0, 0, -0.51)
    })
  }
}

function appliances(k: Kit, side: number) {
  for (let i = -1; i <= 1; i++) {
    const x = 0.64 * i
    k.box(x, 1.04, -0.923, 0.631, 2.08, 0.641, side < 0 ? '#b5aca2' : '#686363')
    if (side < 0) {
      k.box(x, 0.795, -0.574, 0.619, 0.918, 0.071, porcelain)
      k.cyl(x, 0.742, -0.507, 0.247, 0.247, 0.068, '#c4c9ca', 8, Math.PI / 2)
      k.cyl(x, 0.742, -0.467, 0.206, 0.206, 0.032, '#2d3943', 8, Math.PI / 2)
    } else {
      k.box(x, 0.96, -0.565, 0.613, 0.604, 0.085, '#252934')
      k.box(x, 1.103, -0.498, 0.55, 0.031, 0.068, silver)
      k.box(x, 0.884, -0.517, 0.474, 0.299, 0.017, '#4b4441')
    }
    k.box(x, 1.193, -0.52, 0.181, 0.066, 0.047, dark)
    k.box(x, 1.193, -0.493, 0.095, 0.018, 0.014, '!#ff482a')
  }
}

// Wall furniture at the back of the case. Keep the centre of the
// double doors clear of the islands, even on a grazing view down the mall.
function rear(k: Kit, kind: Stock, door: number) {
  const w = 1.67 * door
  if (kind === 'bubble' || kind === 'doughnuts') {
    const tint = kind === 'bubble' ? '#b35472' : '#205845'
    k.box(0, 0.507, -1.132, w, 1.014, 0.425, tint)
    k.box(0, 1.032, -1.11, w + 0.064, 0.036, 0.46, porcelain)
    k.box(0, 1.18, -1.123, 0.055, 0.26, 0.076, silver)
    k.box(0, 1.28, -1.06, 0.337, 0.246, 0.049, dark, -0.26)
    k.box(0, 2.191, -1.29, w, 0.627, 0.105, dark)
    for (let j = 0; j < 4; j++)
      k.box(0, 2.366 - j * 0.123, -1.232, w * (j % 2 ? 0.47 : 0.797), 0.032, 0.017, j ? porcelain : '!#faad90')
  } else if (kind === 'nobody' || kind === 'kuoni' || kind === 'gant') {
    // Reclaimed cabinetry and a brass-edged mirror.
    k.box(0, 0.452, -1.135, w, 0.904, 0.41, walnut)
    for (const y of [0.304, 0.674]) {
      k.box(0, y, -0.919, w - 0.075, 0.349, 0.042, kind === 'gant' ? '#375067' : '#ab7851')
      for (const s of [-1, 1]) k.box(s * w * 0.258, y, -0.88, 0.107, 0.037, 0.05, brass)
    }
    k.box(0, 1.791, -1.316, w * 0.713, 1.29, 0.085, brass)
    k.box(0, 1.791, -1.273, w * 0.648, 1.203, 0.022, 'metal:#bcced3')
  } else if (kind === 'miele') {
    k.box(0, 0.445, -1.132, w, 0.89, 0.425, walnut)
    k.box(0, 0.918, -1.11, w + 0.064, 0.056, 0.46, dark)
    k.box(0, 2.18, -1.231, 0.42, 0.74, 0.25, silver)
    k.box(0, 1.795, -1.102, 0.96, 0.074, 0.502, silver)
    k.box(0, 1.746, -0.938, 0.71, 0.027, 0.035, '!#fff7e6')
  } else if (kind === 'north' || kind === 'hollister') {
    // Day packs on the wall hooks.
    // https://www.abelectricalonline.co.uk/north-face-grand-arcade/
    for (const s of [-1, 1]) {
      const x = s * 0.402,
        y = 1.655 + 0.177 * s
      const tint = kind === 'north' ? '#595e3b' : '#a27757'
      k.box(x, y + 0.308, -1.286, 0.083, 0.097, 0.144, dark)
      k.box(x, y, -1.215, 0.418, 0.612, 0.276, s > 0 ? dark : tint)
      k.box(x, y - 0.119, -1.038, 0.346, 0.284, 0.093, s > 0 ? tint : dark)
      k.box(x, y - 0.028, -0.985, 0.302, 0.015, 0.015, silver)
      k.box(x, y + 0.168, -1.071, 0.094, 0.072, 0.017, porcelain)
    }
  } else if (kind === 'pandora') {
    k.box(0, 1.69, -1.323, w, 1.653, 0.072, '#9b455c')
    for (let i = 0; i < 3; i++) {
      const d = 0.803 - 0.101 * i
      k.box(0, 1.69, -1.262 + i * 0.05, d, d, 0.052, i === 1 ? '#d97684' : brass, 0, 0, Math.PI / 4)
    }
  } else {
    const shoes = kind === 'schuh'
    const palette =
      kind === 'kiko'
        ? ['#db6878', '#f1b89a', '#a24953']
        : shoes
          ? ['#ffcb13', dark, '#e85932']
          : ['#353f47', '#c58949', '#e2d0b5']
    k.box(0, 1.414, -1.296, w, 2.358, 0.115, kind === 'kiko' || shoes ? porcelain : walnut)
    for (const i of [0, 1]) {
      const y = 1.113 + i * 0.76
      k.box(0, y - 0.025, -1.134, w, 0.05, 0.248, dark)
      k.box(0, y - 0.055, -1.072, w * 0.95, 0.015, 0.022, '!#ffffd7')
      for (let j = 0; j < 3; j++) {
        const h = shoes ? 0.143 : 0.21 + ((j + i) % 3) * 0.069
        k.box((j - 1) * w * 0.29, y + h / 2, -1.144, w * (shoes ? 0.24 : 0.15), h, 0.153, palette[(j + i) % 3])
      }
    }
  }
}

// Local to one bay, with +Z towards the shopper and the glass at Z=0.
export function display(k: Kit, kind: Stock, w: number, door: number) {
  rear(k, kind, door)
  const width = w / 2 - door - (kind === 'anonymous' ? 0.32 : 0.14)
  for (const side of [-1, 1]) {
    k.at(side * (door + width / 2), 0, 0, 0, () => {
      if (kind === 'bubble') tea(k, width, side)
      else if (kind === 'pandora') necklaces(k, width, side)
      else if (kind === 'kiko' || kind === 'rituals' || kind === 'anonymous') bottles(k, kind, width)
      else if (kind === 'kuoni') travel(k, side)
      else if (kind === 'doughnuts') bakery(k, width)
      else if (kind === 'schuh') shoes(k, width, side)
      else if (kind === 'miele') appliances(k, side)
      else clothes(k, kind, width, side)
    })
  }
}
