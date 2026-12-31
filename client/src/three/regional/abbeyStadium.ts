import type { Feature } from '../../geo'
import type { Kit } from '../kit'
import { length } from '../streetPlan'
import { onPlot } from './millRoadWork'
import { sheet, type P3 } from './placeParts'

// The four stands share an empty pitch but have different roof sections.
// Cross-sections in metres from the EA 1 m last-return surface (TL4555).
// John Sutton's approach from Coldham's Common shows the exposed ends.
// https://www.geograph.org.uk/photo/7658822
// https://cdn.cambridgeunited.com/sites/default/files/2026-08/Search%20Policy.pdf#page=1
type Side = 'north' | 'south' | 'habbin' | 'main'
const stands = {
  north: { edge: 3, front: 6.17, back: 4.97, rows: 17, start: 0.17, rise: 0.15, bays: 6 },
  south: { edge: 1, front: 9.83, back: 9.12, rows: 12, start: 1.62, rise: 0.43, bays: 10 },
  habbin: { edge: 0, front: 6.58, back: 5.3, rows: 18, start: 0.17, rise: 0.15, bays: 10 },
  main: { edge: 2, front: 8.38, back: 8.36, rows: 18, start: 0.38, rise: 0.304, bays: 10 },
}
const steel = 'metal:#797d7b'
const yellow = 'enamel:#d3a329'
const roof = 'ribbedMetal:#abaeaa'
const shade = 'metal:#474945'
const cinder = 'concreteBlock:#797c76'

// Front is the pitch edge. V increases towards the outer wall.
// A continuous riser and a back per block of seats leave the aisles open.
function terraces(k: Kit, side: Side, w: number, d: number, foot: number) {
  const { rows, rise, start } = stands[side]
  const step = (d - 0.79) / rows
  for (let i = 0; i < rows; i++) {
    const h = start + i * rise
    const z = -0.23 - (i + 0.5) * step
    k.box(w / 2, (h + foot) / 2, z, w - 0.13, h - foot, step, i % 2 ? '#737470' : '#787871')
    const blocks = side === 'main' ? 8 : side === 'south' ? 6 : 0
    for (let j = 0; j < blocks; j++) {
      if (side === 'main' && j === 4 && i < 6) continue
      const x = ((j + 0.5) * w) / blocks
      const paint = side === 'main' && i > 7 && (j === 3 || j === 4) ? '#373832' : '#bc8921'
      k.box(x, h + 0.27, z - 0.16, w / blocks - 1.09, 0.5, 0.105, paint, -0.103)
      k.box(x, h + 0.24, z + 0.033, w / blocks - 1.09, 0.081, 0.309, paint)
    }
    // Small seated area at the south end of the Habbin.
    if (side === 'habbin' && i < 9 && i % 2 === 0) k.box(6.82, h + 0.32, z, 11.82, 0.46, 0.21, '#bd922e')
    if (!blocks && (i === 4 || i === 11)) {
      for (let x = side === 'habbin' ? 14.7 : 1.46; x < w - 2.95; x += 5.85) {
        for (const s of [-1, 1]) k.box(x + 1.14 + s * 1.07, h + 0.487, z, 0.065, 0.975, 0.069, yellow)
        k.box(x + 1.14, h + 0.96, z, 2.34, 0.068, 0.064, yellow)
      }
    }
  }
  if (side === 'main') {
    k.box(w / 2 + 3.2, 1.275, -0.27, 3.71, 2.55, 0.34, '#232525')
    for (const s of [-1, 1]) {
      const x = w / 2 + 3.2 + s * 7.71
      k.box(x, 1.912, 0.26, 6.92, 0.12, 1.24, shade)
      for (const dx of [-3.36, 3.36]) k.box(x + dx, 0.943, 0.208, 0.091, 1.87, 1.127, 'glass:#82908c')
      k.box(x, 0.576, 0.235, 6.55, 0.52, 0.47, '#4a453d')
    }
  }
}

function canopy(k: Kit, side: Side, w: number, d: number) {
  const { front, back, bays } = stands[side]
  const slope = (a: number, b: number, y: number, top: number) =>
    k.box(
      w / 2,
      (y + top) / 2 - 0.09,
      -(a + b) / 2,
      w + 0.34,
      0.18,
      Math.hypot(b - a, top - y) + 0.12,
      roof,
      Math.atan2(top - y, b - a)
    )
  const ridge = 0.454 * d
  if (side === 'main') {
    slope(0, ridge, front, 11.04)
    slope(ridge, d, 11.04, back)
    k.box(w / 2, 11.04, -ridge, w + 0.47, 0.135, 0.295, steel)
  } else slope(0, d, front, back)
  k.box(w / 2, front - 0.232, 0.069, w + 0.32, 0.428, 0.154, side === 'south' ? roof : yellow)
  k.box(w / 2, back - 0.154, -d - 0.075, w + 0.39, 0.274, 0.217, steel)
  const depth = side === 'main' ? 1.86 : d * 0.395
  const bearing = front + ((back - front) * depth) / d - 0.247
  for (let j = 0; j <= bays; j++) {
    const x = 0.13 + ((w - 0.26) * j) / bays
    k.box(x, back / 2 - 0.19, -d - 0.062, 0.145, back + 0.36, 0.17, steel)
    // The family stand is clear of posts. The canopy hangs from a
    // row of raking stays and masts behind the seating.
    if (side === 'south') {
      k.box(x, 6.22, -d + 0.072, 0.19, 12.91, 0.194, steel)
      k.rod(x, 12.612, -d + 0.072, x, 9.71, -2.78, 0.063, steel, 6)
      k.rod(x, 10.16, -d + 0.072, x, 7.57, -d - 1.24, 0.076, steel, 6)
      k.rod(x, 7.57, -d - 1.24, x, 6.97, -d + 0.072, 0.067, steel, 6)
    } else {
      k.box(x, bearing / 2 - 0.035, -depth, 0.143, bearing + 0.07, 0.154, yellow)
      k.rod(x, bearing - 1.21, -depth, x, front - 0.38, -0.63, 0.059, shade, 5)
    }
    k.box(
      x,
      (front + back) / 2 - 0.38,
      -d / 2,
      0.127,
      0.421,
      Math.hypot(d, back - front),
      shade,
      Math.atan2(back - front, d)
    )
  }
  if (side === 'south') k.box(w / 2, 12.597, -d + 0.072, w - 0.13, 0.092, 0.087, steel)
}

function enclosure(k: Kit, side: Side, w: number, d: number, foot: number) {
  const { front, back, bays } = stands[side]
  const low = side === 'main' ? 5.86 : 2.86
  const cladding = side === 'north' ? 'brick:#e7bdb2' : 'ribbedMetal:#868d90'
  k.box(w / 2, (low + foot) / 2, -d + 0.082, w, low - foot, 0.168, side === 'south' ? cinder : 'brick:#d6b5a4')
  k.box(w / 2, (low + back) / 2 - 0.07, -d + 0.085, w, back - low - 0.14, 0.17, cladding)
  for (let i = 0; i < bays; i++) {
    const x = ((i + 0.5) * w) / bays
    if (side === 'main') {
      k.box(x, 4.32, -d - 0.032, 5.44, 1.31, 0.107, 'glass:#505d62')
      for (let j = -2; j <= 2; j++) k.box(x + j * 1.35, 4.32, -d - 0.084, 0.07, 1.33, 0.064, '#d6d3c7')
      k.box(x, 3.637, -d - 0.09, 5.53, 0.103, 0.18, '#b8b4a5')
    }
    if (i % 3 === 1 || (side === 'north' && i % 3 === 0)) {
      k.box(x, 1.155, -d - 0.026, 2.49, 2.39, 0.086, shade)
      for (const s of [-1, 1]) k.box(x + 0.59 * s, 1.123, -d - 0.101, 1.142, 2.298, 0.109, 'enamel:#575c57')
      k.box(x, 2.461, -d - 0.12, 2.63, 0.112, 0.262, '#9f9d93')
      if (side === 'north') {
        k.box(x, 3.389, -d - 0.092, 3.61, 1.029, 0.114, 'enamel:#c1c1b8')
        for (const dx of [-0.122, 0.122]) k.box(x + dx, 1.078, -d - 0.205, 0.048, 0.391, 0.119, steel)
        for (const dx of [-1.37, 1.37]) k.box(x + dx, 2.768, -d - 0.17, 0.221, 0.126, 0.23, '#9c9071')
      }
    }
  }
  for (const x of [0, w]) {
    const end = (ring: P3[], finish: string) => sheet(k, x ? ring : ring.reverse(), finish)
    // The end plate rises with the bank of seats, leaving a view
    // under the family stand roof from the public crossing.
    const rise = side === 'south' ? 7.73 : side === 'main' ? 5.98 : 3.21
    const start = side === 'south' ? 1.67 : 0.48
    end(
      [
        [x, foot, 0],
        [x, foot, -d],
        [x, rise, -d],
        [x, start, 0],
      ],
      side === 'south' ? cladding : cinder
    )
    if (side === 'main') {
      end(
        [
          [x, start, 0],
          [x, rise, -d],
          [x, back, -d],
          [x, 11.04, -0.454 * d],
          [x, front, 0],
        ],
        'ribbedMetal:#735947'
      )
    } else if (side === 'habbin' && !x) {
      k.box(1.083, 4.69, -d + 2.14, 2.2, 2.814, 4.23, 'brick:#d5ac8c')
      k.box(1.05, 6.119, -d + 2.14, 2.375, 0.152, 4.43, shade)
      k.box(-0.024, 5.069, -d + 1.49, 0.05, 0.526, 1.18, 'glass:#536364')
    }
    k.rod(x, start, 0, x, rise, -d, 0.072, steel, 6)
  }
}

export function abbeyStand(k: Kit, site: Feature, side: Side) {
  const index = stands[side].edge
  const a = site.points[index],
    b = site.points[(index + 1) % 4]
  const w = length(a, b),
    d = length(b, site.points[(index + 2) % 4])
  onPlot(k, site, a, b, ({ foot }) => {
    const base = Math.min(foot([0, 0], [w, 0]), foot([0, d], [w, d]))
    terraces(k, side, w, d, base)
    enclosure(k, side, w, d, base)
    canopy(k, side, w, d)
  })
  return true
}
