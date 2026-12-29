import type { Feature, Vec2 } from '../../geo'
import type { Elevation } from '../blocks/types'
import type { Kit } from '../kit'
import { length } from '../streetPlan'
import { panel, windowGlass } from '../wallPanel'
import { rect, wall } from './magdaleneRiver'
import { sheet, threshold } from './placeParts'
import { pierced, type Hole } from './quaysideParts'

// Marque House, southwest corner and Hills Road. Mr Ignavy, 14 March 2026.
// https://www.geograph.org.uk/photo/8271460
// One buff bond reaches the pavement. The pale fourth floor steps back
// behind a terrace, widest above the last shop. Keep the tower slab level.
const brick = 'stock:#dec092:#af8c67:0.79'
const bronze = 'metal:#504640'
const frame = 'enamel:#272629'
const returnStep = 8.65
const streetStep = 56.9

function casement(k: Kit, hole: Hole, index: number) {
  const { x, sill, w, h } = hole
  const y = sill + h / 2
  panel(k, x, y, -0.134, w, h, frame)
  windowGlass(k, x, y, -0.121, w - 0.13, h - 0.13, index)
  // A few half-drawn curtains and open top-hung lights break up the
  // mirrored panes. Keep every projecting leaf above the shop head.
  if (index % 3 === 1) {
    const side = index % 2 ? 1 : -1
    const shade = index % 4 === 1 ? '#b4ad95' : '#828977'
    panel(k, x + side * w * 0.314, y, -0.108, w * 0.275, h - 0.15, shade)
    panel(k, x + side * w * 0.271, y, -0.104, 0.033, h - 0.15, '#736c60')
  }
  const divide = w * (index % 2 ? -0.16 : 0.16)
  panel(k, x + divide, y, -0.094, 0.093, h, bronze)
  if (w > 1.6) panel(k, x - divide, y, -0.094, 0.052, h, bronze)
  if (index % 9 === 5 && sill > 4) {
    const u = x + (w > 1.6 ? w * 0.321 : -w * 0.325)
    const span = w * 0.33 - 0.04
    k.box(u, y, 0.027, span, h - 0.115, 0.048, bronze, -0.126)
    k.box(u, y, 0.055, span - 0.081, h - 0.23, 0.012, 'glass:#798887', -0.126)
  }
  k.box(x, sill, -0.045, w + 0.07, 0.061, 0.22, 'metal:#847669')
}

// Shallow glazed displays. At the corner a tea counter and its menu
// boards replace the shelves. Contents of the other units are estimates.
function display(k: Kit, x: number, w: number, low: number, top: number, index: number, door: boolean) {
  const left = x - w / 2
  const right = x + w / 2
  const paints = ['#665748', '#474d4c', '#595857', '#3c3c3e']
  const inside = paints[index % 4]
  panel(k, x, (low + top) / 2, -0.54, w, top - low, inside)
  for (const [a, b, u, v] of [
    [left, low, right, low],
    [right, low, right, top],
    [right, top, left, top],
    [left, top, left, low],
  ]) {
    sheet(
      k,
      [
        [a, b, -0.137],
        [u, v, -0.137],
        [u, v, -0.54],
        [a, b, -0.54],
      ],
      inside
    )
  }
  if (door) {
    panel(k, x, low + 1.073, -0.41, w - 0.2, 2.1, 'glass:#374349')
    for (const side of [-1, 1]) panel(k, x + side * 0.451, low + 1.11, -0.018, 0.778, 0.037, '#c3c2aa')
    return
  }
  if (index === 18) {
    k.box(x, low + 0.48, -0.344, w - 0.13, 0.96, 0.37, 'wood:#9b7053')
    k.box(x, low + 0.985, -0.326, w - 0.09, 0.05, 0.41, 'stone:#d0c2ae')
    for (const side of [-1, 1]) {
      const u = x + side * w * 0.22
      panel(k, u, low + 1.99, -0.525, 1.09, 0.595, '#2d302d')
      for (let i = 0; i < 4; i++)
        panel(
          k,
          u - 0.03 * i,
          low + 2.164 - i * 0.116,
          -0.515,
          0.89 - i * 0.06,
          0.034,
          i ? '#b9b5a8' : '#dbb26d'
        )
      for (const d of [-0.09, 0.09]) k.cyl(u + d, low + 1.105, -0.238, 0.069, 0.052, 0.19, '#ece4d5', 6)
    }
    return
  }
  if (index % 3 === 0) {
    const ink = index >= 12 ? '#556d41' : '#694a42'
    k.box(x, low + 0.36, -0.335, w - 0.035, 0.72, 0.37, ink)
    for (const s of [-1, 1]) {
      const u = x + s * 0.73
      panel(k, u, low + 1.61, -0.176, 0.83, 1.12, '#e3dbbe')
      panel(k, u, low + 1.762, -0.171, 0.665, 0.586, s > 0 ? '#b66d50' : ink)
      panel(k, u, low + 1.258, -0.171, 0.56, 0.068, ink)
    }
    return
  }
  const colours = ['#9e5143', '#b69862', '#e3d6bb', '#687862']
  const height = low + (index % 2 ? 0.91 : 1.23)
  k.box(x, height, -0.31, w - 0.09, 0.061, 0.44, 'wood:#9d7858')
  for (let j = 0; j < 5; j++) {
    const tall = 0.17 + ((index + j) % 3) * 0.098
    const u = x + ((j - 2) * w) / 6.3
    k.box(u, height + 0.03 + tall / 2, -0.258, 0.21, tall, 0.17, colours[(index + j) % 4])
    panel(k, u, height + 0.031 + tall * 0.6, -0.165, 0.13, 0.057, '#ded1bb')
  }
}

// Keep the existing double door axes. The green lettering is too small
// to identify the other businesses. Use just the coloured fascia edges.
function shop(k: Kit, hole: Hole, index: number, door: boolean, corner: boolean) {
  const { x, w, sill, h } = hole
  const green = index >= 10 && !corner
  const head = sill + h
  const lintel = head - (corner || green ? 0.73 : 0.51)
  const height = lintel - sill
  const y = sill + height / 2
  display(k, x, w, sill, lintel, index, door)
  panel(k, x, y, -0.008, w - 0.06, height, 'plateGlass:#859597')
  for (const s of [-1, 1]) {
    k.box(x + s * (w / 2 - 0.042), y, -0.028, 0.084, height, 0.17, frame)
    if (door) {
      if (w > 2.2) k.box(x + s * 0.92, y, 0.013, 0.075, height, 0.066, frame)
      k.box(x + s * 0.144, sill + 1.12, 0.079, 0.04, 0.57, 0.09, 'metal:#c3bbae')
    }
  }
  k.box(x, y, 0.012, 0.066, height, 0.07, frame)
  k.box(x, Math.min(2.41, lintel - 0.12), 0.011, w, 0.074, 0.074, frame)
  k.box(x, sill + 0.055, 0.01, w, 0.11, 0.073, frame)
  const board = green || corner ? 'enamel:#373439' : index < 5 ? 'enamel:#555951' : 'enamel:#635753'
  k.box(x, (head + lintel) / 2, 0.013, w + 0.04, head - lintel, 0.245, board)
  if (green) {
    panel(k, x, head - 0.038, 0.144, w, 0.066, 'enamel:#ab4638')
    panel(k, x, lintel + 0.074, 0.144, w, 0.14, 'enamel:#89c553')
    if (index === 13 || index === 16) {
      // Estimate the pale emblem between the red and green edges.
      for (const side of [-1, 1])
        k.box(x + side * 0.116, head - 0.287, 0.154, 0.223, 0.117, 0.036, '#dedbc1', 0, 0, side * 0.575)
    }
  }
  if (corner)
    k.sign(x, head - 0.366, 0.15, w - 0.29, 0.571, 'YI FANG', 'transparent', '#f3efdc', 0, {
      font: 'Georgia',
      height: 0.87,
      weight: 700,
      tracking: 0.055,
      border: false,
    })
}

export function marqueFront(
  k: Kit,
  site: Feature,
  face: Elevation,
  base: number,
  ground: number,
  rise: number,
  hills: boolean
) {
  const half = face.w / 2
  const deck = ground + 3 * rise
  const top = deck + rise + 0.3
  const cut = hills ? half - streetStep : returnStep - half
  const holes: Hole[] = []
  const opening = (x: number, sill: number, w: number, h: number) => {
    const hole = { x, sill, w, h }
    holes.push(hole)
    return hole
  }
  const bays = hills ? 19 : 5
  const step = face.w / bays
  const returnLights = [2.81, 6.94, 10.26, 12.37, 15.54]
  for (let i = 0; i < bays; i++) {
    const x = (i + 0.5) * step - half
    const foot = Math.max(base + 0.035, threshold(k, site, face, x) + 0.029)
    if (hills) {
      const door = i === 2 || i === 9 || i === 15
      if (i !== 4 && i !== 11 && i !== 17) {
        const sill = foot + (door ? 0 : 0.092)
        shop(k, opening(x, sill, step - (i === 18 ? 0.63 : 0.29), ground - 0.041 - sill), i, door, i === 18)
      }
    } else if (i === 1) {
      shop(k, opening(x, foot, 1.98, 2.84 - foot), i, true, false)
    } else if (i === 0 || i === 2) {
      casement(k, opening((i === 0 ? 2.81 : 7.73) - half, 1.36, 2.05, 2.02), i)
    }

    const centre = hills ? x : returnLights[i] - half
    const skinny = hills ? i % 5 === 1 || i === 17 : i > 0 && i < 4
    const balcony = hills && i === 2
    const width = balcony ? 2.65 : skinny ? 1.17 : 2.15
    const levels = (hills ? centre < cut : centre > cut) ? 4 : 3
    for (let floor = 0; floor < levels; floor++) {
      casement(
        k,
        opening(centre, ground + floor * rise + (balcony ? 0.09 : 0.44), width, balcony ? 2.38 : 2.03),
        i * 13 + 11 * floor
      )
    }
  }
  const low = deck + 0.17
  const left = hills ? top : low
  const right = hills ? low : top
  pierced(
    k,
    [
      [-half, base],
      [half, base],
      [half, right],
      [cut, right],
      [cut, left],
      [-half, left],
    ],
    holes,
    brick,
    0.137,
    bronze
  )
  for (const [a, b, h] of [
    [-half, cut, left],
    [cut, half, right],
  ]) {
    k.box((a + b) / 2, h, -0.062, b - a, 0.069, 0.23, 'metal:#766e68')
    if (h !== low) continue
    const n = Math.ceil((b - a) / 2)
    for (let j = 0; j <= n; j++) k.box(a + ((b - a) * j) / n, deck + 0.61, -0.135, 0.035, 1.025, 0.035, bronze)
    k.box((a + b) / 2, deck + 1.121, -0.135, b - a, 0.047, 0.048, bronze)
  }
}

// The inset follows both street axes. Split the old cap into the terrace
// and upper roof so views from above see the same step as pedestrians.
export function marqueTerrace(k: Kit, ring: Vec2[], deck: number, top: number) {
  const [corner, end] = ring
  const north = ring[ring.length - 1]
  const point = (u: number, v: number): Vec2 => {
    const x = u / length(corner, end)
    const z = v / length(corner, north)
    return [
      corner[0] + x * (end[0] - corner[0]) + z * (north[0] - corner[0]),
      corner[1] + x * (end[1] - corner[1]) + z * (north[1] - corner[1]),
    ]
  }
  const line = [
    point(0, streetStep),
    point(1.95, streetStep),
    point(1.95, 9.25),
    point(returnStep, 9.25),
    point(returnStep, 0),
  ]
  for (let i = 1; i < line.length; i++) {
    wall(k, line[i - 1], line[i], (w) => {
      const openings: Hole[] = []
      const count = Math.round(w / 3.45)
      for (let j = 0; j < count; j++) {
        const x = ((j + 0.5) * w) / count - w / 2
        const hole = { x, sill: deck + 0.115, w: Math.min(w / count - 0.35, j % 3 ? 1.31 : 2.15), h: 2.47 }
        openings.push(hole)
        casement(k, hole, j)
      }
      pierced(k, rect(-w / 2, deck, w / 2, top + 0.3), openings, 'render:#e2dfd2', 0.137, bronze)
      k.box(0, top + 0.303, -0.065, w, 0.074, 0.239, 'metal:#756f65')
    })
  }
  return { roof: [...ring.slice(1), ...line], terrace: [corner, ...line.slice().reverse()] }
}
