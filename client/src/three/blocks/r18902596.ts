import type { Vec2 } from '../../geo'
import { buildingLevel } from '../foundations'
import type { Kit } from '../kit'
import { foliage, leafCard, leafyShrub } from '../plants'
import {
  brick,
  concrete,
  court,
  face,
  frame,
  handrail,
  lid,
  panel,
  podium,
  rail,
  stainless,
} from './attenborough'
import type { BuildingDetail } from './types'

// The former Arup Building. The steel windows belong to the cantilevers
// above the mapped brick perimeter. The two don't share a footprint.
// https://architecturetoday.co.uk/laboratory-of-ideas/
// https://cdn.nicholashare.co.uk/uploads/downloads/The-David-Attenborough-Building_University-of-Cambridge.pdf?v=1506608487#page=10
// https://thecambridgeplacebook.com/a-tale-of-two-sites-part-i-new-museums-site/
// https://www.ribaj.com/buildings/regional-awards-2018-the-david-attenborough-building-cambridge-nicholas-hare-architects

const lead = 'metal:#88858b'
const zinc = 'metal:#72707b'
const glass = 'glass:#637987'
const shadow = '#353438'
const beam = 'portland:#bcad96'
const axis = Math.atan2(28.15, 68.98)
const centre = 14
const run = 74.8

// Slender mullions alternate with broader, projecting opening lights.
function ribbon(k: Kit, w: number, y: number, h: number, n: number) {
  k.box(0, y, 0.014, w, h, 0.11, glass)
  for (const s of [-1, 1]) k.box(0, y + (s * h) / 2, 0.079, w + 0.12, 0.125, 0.196, frame)
  for (let i = 0; i <= n; i++) {
    const x = w * (i / n - 0.5)
    if (i === 0 || i === n || i % 4 === 1) k.box(x, y, 0.084, 0.111, h, 0.188, frame)
    else panel(k, x, y, 0.09, i % 2 ? 0.111 : 0.066, h, frame)
  }
}

// The two screen boxes project past the ribbon. Only the left one at
// the southern end carries the stacked lettering.
function cassette(k: Kit, named: boolean) {
  k.box(0, 19.95, -1.04, 8.44, 5.04, 2.1, lead)
  for (let i = -5; i <= 5; i++) panel(k, (i * 8.44) / 12, 19.95, 0.032, 0.042, 5.04, frame)
  panel(k, 0, 20.15, 0.047, 8.44, 0.047, frame)
  k.box(0, 22.47, -1.04, 8.51, 0.091, 2.26, zinc)
  k.box(0, 17.42, -1.04, 8.47, 0.095, 2.16, shadow)
  if (named) {
    const lines = [
      ['DAVID', 2.59],
      ['ATTENBOROUGH', 6.18],
      ['BUILDING', 3.92],
    ] as const
    lines.forEach(([name, w], i) => {
      k.sign(-3.92 + w / 2, 19.19 - i * 0.533, 0.081, w, 0.529, name, 'transparent', '#fffcef', 0, {
        border: false,
        font: 'Arial, sans-serif',
        height: 1.04,
        tracking: 0.081,
        weight: 700,
        pixelsPerMetre: 126,
        raised: true,
      })
    })
  }
}

function end(k: Kit, south: boolean) {
  k.box(0, 9.48, -0.23, 28.27, 0.54, 0.56, concrete)
  k.box(0, 13.68, -0.165, 26.7, 0.37, 0.56, concrete)
  k.box(0, 17.53, 0.16, 27.62, 0.37, 0.82, concrete)
  ribbon(k, 23.48, 12.31, 2.47, 21)
  k.at(0, 0, 0.37, 0, () => ribbon(k, 26.43, 16.05, 2.58, 23))
  for (const [y, w, z] of [
    [10.29, 23.54, 0.051],
    [14.25, 26.53, 0.418],
  ]) {
    k.box(0, y, z, w, 0.98, 0.28, concrete)
    k.box(0, y - 0.31, z + 0.161, w, 0.092, 0.065, beam)
    k.box(0, y + 0.57, z + 0.088, w, 0.173, 0.22, beam)
  }
  ribbon(k, 10.17, 19.59, 2.1, 9)
  k.box(0, 21.22, 0.057, 28.4, 1.095, 0.352, concrete)
  k.box(0, 21.39, 0.26, 28.4, 0.123, 0.141, beam)
  for (let i = -4; i <= 4; i++) k.box(i * 1.134, 21.12, 0.233, 0.11, 0.52, 0.14, beam)
  k.box(0, 18.19, 0.34, 11.05, 0.51, 0.78, concrete)
  k.box(0, 18.78, 0.99, 11, 0.064, 0.098, rail)
  for (let i = -3; i <= 3; i++) k.box(i * 1.53, 18.34, 0.99, 0.07, 0.91, 0.07, rail)
  for (const s of [-1, 1]) {
    k.at(s * 9.12, 0, 1.98, 0, () => cassette(k, south && s < 0))
    k.box(s * 13.9, 13.47, -0.04, 0.61, 16.34, 0.65, concrete)
  }
}

function flanks(k: Kit) {
  // Each of the five structural bays steps out twice. Short opaque
  // recesses take the services, the long faces are paired bands of glass.
  for (let bay = 0; bay < 5; bay++) {
    const x = ((bay - 2) * run) / 5
    k.at(x, 0, -2.22, 0, () => ribbon(k, 13.12, 12.35, 2.34, 11))
    k.at(x, 0, -0.67, 0, () => ribbon(k, 13.33, 16.04, 2.44, 11))
    for (const [z, y] of [
      [-2.09, 10.42],
      [-0.53, 14.31],
    ]) {
      k.box(x, y, z, 13.62, 1.23, 0.35, concrete)
      panel(k, x, y - 0.32, z + 0.2, 13.62, 0.087, beam)
    }
    const width = bay === 0 || bay === 4 ? 11.24 : 10.85
    k.box(x, 19.63, 0.71, width, 4.39, 2.38, bay % 2 === 0 ? lead : zinc)
    k.box(x, 17.39, 0.87, width + 0.1, 0.147, 2.22, beam)
    for (let j = -2; j <= 2; j++) {
      const u = x + j * 2.085
      panel(k, u, 19.75, 1.927, 1.24, 2.17, frame)
      panel(k, u, 19.75, 1.946, 1.026, 1.97, glass)
      panel(k, u + 0.795, 19.63, 1.927, 0.043, 4.39, frame)
    }
    k.box(x, 21.86, 0.68, width + 0.139, 0.126, 2.54, stainless)
  }
  for (let i = 0; i < 6; i++) {
    const x = ((i - 2.5) * run) / 5
    if (i > 0 && i < 5) {
      k.box(x, 13.39, -1.04, 1.91, 16.18, 2.65, zinc)
      panel(k, x, 13.39, 0.32, 0.044, 16.18, shadow)
      k.box(x, 19.64, 0.42, 1.75, 2.62, 0.32, glass)
      k.box(x, 13.36, 0.22, 0.46, 16.2, 0.53, concrete)
      k.box(x, 5.17, -1.57, 1.98, 0.38, 4.17, beam)
    }
    k.box(x, 9.26, -5.2, 0.605, 0.67, 10.79, concrete)
    k.box(x, 13.26, -1.12, 0.611, 0.626, 2.92, concrete)
    k.box(x, 17.1, 0.23, 0.597, 0.58, 3.17, concrete)
  }
}

// The central light well rises above two lower terraces. The rain-screen
// around the upper laboratories hides most of the planting at street level.
function roofscape(k: Kit) {
  for (const x of [6.15, 21.85]) {
    for (const z of [-8, -66.75]) k.box(x, 21.78, z, 14.88, 0.154, 15.57, 'foliage:#859360')
    for (const z of [-22.45, -37.4, -52.35]) {
      k.box(x, 21.79, z, 10.93, 0.196, 10.72, 'foliage:#6d8357')
      for (const side of [-1, 1]) k.box(x + side * 2.28, 22.24, z, 4.17, 0.149, 6.59, 'glass:#435978', -0.095)
    }
    k.box(x, 22.53, -37.4, 2.42, 1.55, 11.58, 'metal:#bdb9ab')
  }
  for (const z of [-20.52, -50.67]) {
    for (const d of [-4, 4]) k.box(centre, 22.62, z + d, 10.85, 1.85, 1.27, 'metal:#b9b4a8')
    k.box(centre, 21.97, z, 7.7, 0.52, 4.87, 'foliage:#4a693b')
  }
  k.at(centre, 21.61, -35.68, 0, () => {
    k.box(0, 1.2, 0, 9.24, 2.4, 9.96, lead)
    k.box(0, 2.94, -4.85, 9.24, 2.44, 0.24, glass)
    for (const x of [-4.61, 4.61]) k.tri([x, 2.4, -4.98], [x, 4.16, -4.98], [x, 2.4, 4.98], lead)
    k.box(0, 3.28, 0, 9.53, 0.16, 10.25, 'glass:#627a87', 0.175)
    for (let i = -3; i <= 3; i++) k.box(i * 1.56, 3.4, 0, 0.118, 0.18, 10.26, stainless, 0.175)
  })
}

function upper(k: Kit) {
  k.box(centre, 11.603, -run / 2, 23.56, 3.94, run, beam)
  k.box(centre, 15.55, -run / 2, 26.66, 3.96, run + 0.71, beam)
  k.box(centre, 19.61, -run / 2, 27.27, 4.16, run, beam)
  k.at(centre, 0, 0, 0, () => end(k, true))
  k.at(centre, 0, -run, Math.PI, () => end(k, false))
  for (const s of [-1, 1]) k.at(centre + s * 14, 0, -run / 2, (s * Math.PI) / 2, () => flanks(k))
  roofscape(k)
}

// https://www.cam.ac.uk/news/encouraging-swifts-into-cambridge
// Both bridges end in a separate octagonal stair. Wide diagonal lights
// alternate with slit windows, and the fluted vents terminate above them.
function tower(k: Kit, x: number, z: number, east: boolean) {
  const r = east ? 3.74 : 4.06,
    half = r * Math.tan(Math.PI / 8)
  const w = 2 * half,
    top = 23.18,
    h = top - podium
  k.at(x, podium, z, 0, () => {
    for (let i = 0; i < 8; i++) {
      const a = (i * Math.PI) / 4
      k.at(r * Math.sin(a), 0, r * Math.cos(a), a, () => {
        k.box(0, h / 2, -0.127, w + 0.02, h, 0.254, i % 2 ? zinc : lead)
        panel(k, 0, h / 2, 0.031, i % 2 ? w - 0.265 : 0.83, h - 0.57, frame)
        panel(k, 0, h / 2 - 1.21, 0.045, i % 2 ? w - 0.392 : 0.669, h - 3.26, glass)
        if (i % 2) {
          for (const j of [-1, 1]) panel(k, j * 0.59, h / 2 - 1.21, 0.058, 0.076, h - 3.26, frame)
          for (let j = -4; j <= 4; j++) panel(k, j * 0.255, h - 1.52, 0.059, 0.104, 2.35, zinc)
        } else {
          for (const j of [-1, 1]) panel(k, j * 0.96, h / 2, 0.059, 0.039, h, frame)
        }
        for (let j = 1; j < 8; j++) panel(k, 0, (j * h) / 8, 0.073, w, 0.084, frame)
      })
    }
    const cap = (r + 0.107) / Math.cos(Math.PI / 8)
    for (const y of [0, h]) k.cyl(0, y, 0, cap, cap, 0.141, frame, 8, 0, Math.PI / 8)
    k.cyl(0, h + 0.296, 0, cap * 0.74, cap * 0.74, 0.54, 'metal:#949591', 8, 0, Math.PI / 8)
  })
  const left = east ? 25.74 : x + r,
    right = east ? x - r : 2.33
  const mid = (left + right) / 2
  k.box(mid, 13.76, z, right - left + 0.07, 16.82, 3.36, 'glass:#415563')
  for (let i = 0; i <= 4; i++) k.box(mid, podium + i * 4.2, z, right - left + 0.16, 0.38, 3.48, zinc)
  for (let i = 0; i <= 4; i++) k.box(left + ((right - left) * i) / 4, 13.72, z, 0.111, 16.85, 3.49, frame)
}

function undercroft(k: Kit) {
  // Babbage Lecture Theatre to the north. The open western terrace
  // passes the museum under the suspended offices to the south stair.
  k.box(centre, 7.43, -61, 20.85, 4.32, 27.53, brick)
  k.box(centre, 7.43, -37.5, 10.56, 4.32, 20.11, zinc)
  k.box(centre + 0.79, 7.43, -18.98, 11.1, 4.32, 17.18, 'glass:#45575c')
  k.box(18.43, 7.43, -5.62, 16.26, 4.32, 11.03, glass)
  for (const z of [-14.98, -29.92, -44.88, -59.84]) {
    k.box(centre, 9.38, z, 28.3, 0.54, 0.61, beam)
    for (const x of [4.44, 23.56]) k.box(x, 7.43, z, 0.57, 4.31, 0.571, concrete)
  }
  k.at(8.89, 0, -37.3, -Math.PI / 2, () => ribbon(k, 9.73, 7.33, 3.49, 7))
  k.at(9.01, 0, -19, -Math.PI / 2, () => ribbon(k, 16.7, 7.33, 3.78, 12))
  k.at(10.29, 0, -5.6, -Math.PI / 2, () => ribbon(k, 10.37, 7.26, 3.69, 8))
  k.at(14.98, 0, -0.103, 0, () => {
    ribbon(k, 9.36, 7.31, 3.76, 9)
    k.box(0, 7.12, 0.084, 9.49, 0.089, 0.11, rail)
    for (const s of [-1, 1]) k.box(4.765 * s, 7.31, 0.015, 0.33, 4.06, 0.42, concrete)
  })
  k.box(5.34, 7.42, -10.95, 9.88, 4.23, 0.35, shadow)
  k.at(5.4, 0, -10.76, 0, () => ribbon(k, 8.31, 7.29, 3.95, 6))
  k.box(5.38, 9.55, -5.32, 10.72, 0.23, 10.65, beam)
}

// A flight starts at the outside edge and runs back into the footprint.
// This leaves the street and the fixed collision perimeter clear.
function flight(k: Kit, width: number, run: number, low: number, high: number, n: number, rails: number[]) {
  const rise = (high - low) / n
  for (let i = 1; i <= n; i++) {
    const y = low + rise * i
    k.box(0, (y - 0.88) / 2, (-run * (i - 0.5)) / n, width - 0.023, y + 0.88, run / n, 'stone:#cbc0ac')
  }
  for (const x of rails) {
    for (let i = 0; i <= 4; i++)
      k.box(x, low + ((high - low) * i) / 4 + 0.49, (-run * i) / 4, 0.055, 1.02, 0.056, rail)
    for (const d of [0.59, 1.02]) k.rod(x, low + d, 0, x, high + d, -run, 0.042, rail, 6)
  }
}

// A notch in the brickwork for a flight, a to b in outside view order.
function notch(a: Vec2, b: Vec2, left: number, right: number, depth: number): Vec2[] {
  const dx = b[0] - a[0],
    dz = b[1] - a[1],
    w = Math.hypot(dx, dz)
  const at = (u: number, v: number): Vec2 => [a[0] + (dx * u + dz * v) / w, a[1] + (dz * u - dx * v) / w]
  return [at(w - right, 0), at(w - right, depth), at(left, depth), at(left, 0)]
}

function stairs(k: Kit, p: Vec2[]) {
  const south = notch(p[34], p[31], 0.86, 0.62, 8.13)
  const east = notch(p[12], p[10], 1.43, 0.7, 4.66)
  const base = [...p.slice(0, 11), ...east, ...p.slice(12, 27), p[31], ...south, ...p.slice(34)]
  lid(k, base, podium, 'flags:#b9afa3')
  for (let i = 0; i < base.length; i++) {
    const a = base[(i + 1) % base.length],
      b = base[i]
    face(k, a, b, (w) => panel(k, 0, (podium - 0.92) / 2, 0, w, podium + 0.92, brick))
  }
  const start = k.scope === 'district' ? k.ground(...p[33]) - buildingLevel('r18902596') : 0
  face(k, south[3], south[0], (w) => {
    flight(k, w, 8.13, start, podium, 30, [-w / 2 + 0.17, 1.31, 1.67, w / 2 - 0.17])
    k.box(-w / 2 - 0.45, 3.14, -4.25, 0.71, 4.52, 7.64, 'foliage:#75804b', 0.28)
  })
  // The street stair doubles back over its landing. The slate is laid
  // on edge in a fan behind it, radiating from the turn.
  // https://www.ackroydandharvey.com/slate-works-david-attenborough-building-corn-exchange-entrance-2016/
  const sill = k.scope === 'district' ? k.ground(...p[11]) - buildingLevel('r18902596') : 0
  face(k, east[3], east[0], (w) => {
    const mid = (podium + sill) / 2
    k.box(0, mid / 2 - 0.41, -4.095, w, mid + 0.82, 1.119, beam)
    k.at(w / 4, 0, 0, 0, () => flight(k, w / 2, 3.54, sill, mid, 14, [0.84, -0.84]))
    k.at(-w / 4, 0, -3.54, Math.PI, () => flight(k, w / 2, 3.54, mid, podium, 14, [0.84, -0.84]))
    k.at(-w / 4, 0, -0.059, 0, () => handrail(k, w / 2, podium))
    k.at(0, 0, -4.548, 0, () => {
      panel(k, 0, 3.81, 0, w, 3.04, 'slate:#b3bac1')
      for (let j = -6; j < 6; j++)
        k.tri(
          [-0.73, mid, 0.027],
          [(w * j) / 12, 5.27, 0.027],
          [(w * (j + 1)) / 12, 5.27, 0.027],
          j % 2 ? 'slate:#dadbe1' : 'slate:#a5a8ac'
        )
    })
  })
}

function courtyard(k: Kit, p: Vec2[]) {
  // The mapped tongue beside Whale Hall is a raised forecourt, not a
  // continuation of the office block. Set the eleven risers into its toe.
  const lower = notch(p[29], p[28], 0.72, 0.96, 3.22)
  const terrace = [p[26], p[27], p[28], ...lower, p[29], p[30], p[31]]
  lid(k, terrace, court, 'herringbone:#cd967a')
  for (let i = 0; i < terrace.length - 1; i++) {
    face(k, terrace[(i + 1) % terrace.length], terrace[i], (w) => {
      panel(k, 0, (court - 0.95) / 2, 0, w, court + 0.95, brick)
      k.box(0, court - 0.137, -0.132, w, 0.24, 0.292, concrete)
    })
  }
  const low =
    k.scope === 'district' ? (k.ground(...p[28]) + k.ground(...p[29])) / 2 - buildingLevel('r18902596') : 0
  face(k, lower[3], lower[0], (w) =>
    flight(k, w, 3.22, low, court, 11, [-w / 2 + 0.17, -0.18, 0.18, w / 2 - 0.17])
  )
  face(k, p[31], p[29], (w) => handrail(k, w - 0.1, court, -0.22))
  face(k, p[31], p[26], (w) => {
    k.box(0, 4.24, 0.018, w - 2.22, 1.42, 0.145, 'glass:#34464c')
    for (let j = -7; j <= 7; j++) k.box(j * 0.465, 4.25, 0.192, 0.1, 1.51, 0.34, concrete)
    k.box(0, 3.52, 0.11, w - 1.96, 0.12, 0.46, beam)
    k.box(0, 5.25, 0.118, w, 0.167, 0.36, concrete)
  })
}

function shutter(k: Kit, w: number, y: number) {
  k.box(0, y + 1.51, 0.054, w + 0.17, 3.3, 0.14, shadow)
  k.box(0, y + 1.39, 0.132, w, 3.02, 0.045, 'metal:#726f6a')
  for (let i = 0; i < 10; i++) panel(k, 0, y + 2 + i * 0.109, 0.171, w - 0.09, 0.056, '#aba397')
  k.box(0, y + 3.17, 0.116, w + 0.384, 0.14, 0.217, beam)
}

function doorway(k: Kit, x: number, y: number) {
  k.box(x, y + 1.14, 0.056, 1.98, 2.57, 0.13, frame)
  k.box(x, y + 1.02, 0.132, 1.76, 2.47, 0.069, 'enamel:#494945')
  k.box(x, y + 1.07, 0.17, 0.049, 2.39, 0.038, shadow)
  for (const s of [-1, 1]) {
    k.box(x + s * 0.44, y + 1.64, 0.171, 0.48, 0.72, 0.047, 'glass:#374556')
    k.box(x + s * 0.12, y + 1.12, 0.197, 0.044, 0.43, 0.067, stainless)
  }
}

// Corn Exchange Street. Paired vents, trailing plants and the glazed lift
// are visible next to the older gault-brick load-in doors.
// https://www.accessable.co.uk/university-of-cambridge/new-museums-site/access-guides/babbage-lecture-theatre-david-attenborough-building
function eastWall(k: Kit, p: Vec2[]) {
  const [y, door, loading] = [4, 20, 60].map((i) =>
    k.scope === 'district' ? k.ground(...p[i]) - buildingLevel('r18902596') : 0
  )
  face(k, p[0], p[59], (w) => {
    k.box(0, podium - 0.09, -0.075, w, 0.153, 0.327, 'stock:#b78d7a')
    handrail(k, w - 0.22, podium, -0.11)
    for (let j = -88; j <= 88; j++) panel(k, j * 0.193, podium + 0.58, -0.108, 0.048, 0.962, rail)
    for (const x of [-10.24, -2.31, 8.57, 10.37])
      k.at(x, 0, 0, 0, () => shutter(k, x === -2.31 ? 2.87 : 1.43, loading))
    for (const [x, size] of [
      [-12.93, 0.73],
      [-8.45, 0.92],
      [-5.29, 0.68],
      [0.91, 1.2],
      [3.25, 1.61],
      [5.66, 1.02],
    ]) {
      leafyShrub(k, [x, podium, -0.78], size * 2.26, 1.78, foliage('#8eaa4f'), {
        cards: 26,
        sides: 5,
        size: 0.73,
      })
      // Trailing stems grow from the terrace and drape over the rails.
      for (let i = -4; i <= 4; i++) {
        const length = size * (1.82 + 0.27 * Math.cos(i * 2.5) - 0.121 * Math.abs(i))
        leafCard(
          k,
          (u, v) => [
            x + size * (i * 0.262 - u * 0.45),
            5.95 - v * length,
            0.25 + u * 0.123 + 0.11 * Math.sin(i),
          ],
          i % 2 ? '#b4bc77' : '#cfcc94',
          [0.92, 0.7]
        )
      }
    }
  })
  face(k, p[5], p[3], (w) => {
    k.box(0, (8.28 + y) / 2, -0.803, w, 8.56 - y, 1.74, brick)
    k.box(0, (8.34 + y) / 2, 0.083, w - 0.447, 8.34 - y, 0.051, 'glass:#3a4d53')
    k.box(0, 8.48, -0.774, w + 0.08, 0.136, 1.86, zinc)
    for (const h of [2.58, 4.06, 5.33, 7.83]) k.box(0, h, 0.113, w - 0.47, 0.092, 0.095, frame)
    for (const s of [-1, 1]) {
      k.box(0.58 * s, 4.3, 0.129, 0.064, 8.12, 0.071, frame)
      k.box(0.571 * s, y + 1.119, 0.162, 0.18, 2.35, 0.136, stainless)
      k.box(0.047 * s, y + 1.128, 0.136, 0.069, 2.172, 0.057, stainless)
    }
    k.box(0, y + 2.314, 0.153, 1.34, 0.215, 0.137, stainless)
    k.box(0, y + 2.303, 0.22, 0.234, 0.1, 0.041, 'enamel:#273665')
    k.box(0.575, y + 1.105, 0.238, 0.098, 0.328, 0.023, rail)
    k.box(0, y + 0.034, 0.128, 1.314, 0.065, 0.219, stainless)
  })
  face(k, p[6], p[5], (w) => handrail(k, w - 0.1, podium, -0.148))
  face(k, p[7], p[6], (w) => handrail(k, w - 0.17, podium, -0.141))
  face(k, p[24], p[18], (w) => {
    doorway(k, 1.157, door)
    handrail(k, w - 0.28, podium, -0.13)
  })
}

function westWall(k: Kit, p: Vec2[]) {
  const [gallery, annex, loading, bridge, corner, service] = [36, 41, 43, 52, 54, 55].map((i) =>
    k.scope === 'district' ? k.ground(...p[i]) - buildingLevel('r18902596') : 0
  )
  face(k, p[39], p[34], (w) => {
    handrail(k, w - 0.42, podium, -0.24)
    k.box(0, podium - 0.13, -0.052, w, 0.214, 0.246, beam)
    for (const x of [-18.06, -11.89]) doorway(k, x, gallery)
    for (const x of [0.1, 14.95]) k.at(x, 0, 0, 0, () => ribbon(k, 10.1, 3.89, 1.6, 13))
    k.box(7.47, 5.83, -0.797, 2.14, 1.19, 1.21, 'foliage:#72824e')
  })
  face(k, p[42], p[40], () => doorway(k, 0, annex))
  face(k, p[44], p[43], (w) => {
    shutter(k, 2.04, loading)
    handrail(k, w - 0.33, podium, -0.21)
  })
  face(k, p[53], p[50], (w) => {
    doorway(k, -w / 2 + 1.13, bridge)
    handrail(k, w - 0.31, podium, -0.138)
  })
  face(k, p[54], p[53], () => doorway(k, 0.92, corner))
  face(k, p[56], p[54], () => shutter(k, 2.89, service))
}

export default {
  id: 'r18902596',
  name: 'David Attenborough Building on Corn Exchange Street',
  view: [224.198, 31.757, 196.482, 28.886, 10.9],
  eaves: 21.7,
  roofRise: 4.2,
  wall: concrete,
  roof: lead,
  mass(k, building) {
    const p = building.points
    stairs(k, p)
    courtyard(k, p)
    eastWall(k, p)
    westWall(k, p)
    k.at(p[34][0], 0, p[34][1], axis, () => {
      undercroft(k)
      upper(k)
      tower(k, -9.32, -59.88, false)
      tower(k, 35.57, -22.43, true)
    })
    return true
  },
} satisfies BuildingDetail
