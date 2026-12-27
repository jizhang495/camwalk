import { Mesh, MeshStandardMaterial, PlaneGeometry } from 'three'
import { paintedSheet, type Kit } from '../kit'
import { libraryPerimeter } from './libraryDeck'
import type { LibraryFit } from './libraryFit'
import type { LibraryLevel } from './libraryPlan'

type Point = [number, number, number]
type Glazing = 'frosted' | 'daylight' | 'roller'
type Run = [left: number, right: number, bays: number, type: Glazing]

const white = '#f4f1ee'
const skirting = '#888680'
const frame = '#373d40'
const sides = [-1, 1]

// Dark frames and privacy bands behind reception. Banked windows with
// opening lights in the study rooms. The sizes and spacing are estimates.
// https://www.accessable.co.uk/cambridgeshire/cambridgeshire-county-council/access-guides/central-library-cambridge
// https://spacefinder.lib.cam.ac.uk/assets/photos/000-212-resized_Central_Library_3rd_floor.jpg
function windows(level: LibraryLevel, s: number, x: number, across: boolean): Run[] {
  if (!across) return level === 3 && x === 126.5 ? [[117.45, 122.54, 1, 'roller']] : []
  if (s === 109.5 || s === 110) return [[79.6, 92.65, 3, 'frosted']]
  if (s === 128) return [[76.8, 83.4, 2, 'daylight']]
  if (s === 124.1 && level !== 3) return [[87.7, 92.6, 1, 'daylight']]
  if (s === 111.65) {
    const bays: Run[] = [
      [99.4, 105.1, 1, 'frosted'],
      [110.88, 115.68, 1, 'frosted'],
      [118.18, 122.6, 1, 'frosted'],
    ]
    if (level === 2) bays.push([134.2, 139.4, 1, 'daylight'], [145.4, 154.9, 2, 'daylight'])
    return bays
  }
  if (s === 126.5) {
    // Keep the teenage and children's areas clear for the wall art.
    if (level === 1) return [[94.1, 116.5, 5, 'daylight']]
    return [
      [94.1, 119.5, 5, 'daylight'],
      [123.3, 154.5, 6, 'daylight'],
    ]
  }
  if (level === 3 && (s === 114 || s === 122.75))
    return [
      [94, 104.8, 2, 'daylight'],
      [105.8, 126.3, 4, 'roller'],
    ]
  return []
}

function face(
  k: Kit,
  l: number,
  r: number,
  low: number,
  high: number,
  z: number,
  tint: string,
  bottom = 1,
  top = 1
) {
  const a: Point = [l, low, z],
    c: Point = [r, high, z]
  k.tri(a, [r, low, z], c, tint, undefined, [bottom, bottom, top])
  k.tri(a, c, [l, high, z], tint, undefined, [bottom, top, top])
}

// The city shell stays intact. A light gradient, reflections and faint
// suggestions of the opposite building give the opaque back some depth.
function glass(k: Kit, w: number, sill: number, head: number, type: Glazing, night: boolean, index: number) {
  const x = w / 2
  const z = -0.054
  if (type === 'frosted') {
    face(k, -x, x, sill, head, z, night ? '!#455160' : '!#899caa', 0.39, 1.28)
    for (let y = sill + 0.15; y < head - 0.22; y += 0.193)
      face(k, -x, x, y, y + 0.068, z + 0.004, night ? '!#73808b' : '!#c8d4dc')
  } else {
    const roof = sill + 0.46 + 0.12 * Math.sin(index * 7.7)
    face(k, -x, x, roof, head, z, night ? '!#223046' : '!#d7eafe', 1.34, 0.82)
    face(k, -x, x, sill, roof, z, night ? '!#313742' : '!#e7dbc5', 0.67, 1.03)
    const n = Math.round(w / 0.73)
    for (let i = 0; i < n; i++) {
      const mid = ((i + 0.5) / n - 0.5) * w
      const tint = night ? ((i + index) % 3 ? '!#1a2532' : '!#ffdc9b') : '!#afbec7'
      face(k, mid - 0.15, mid + 0.15, sill, roof - 0.11, z + 0.003, tint, 0.82, 1.09)
    }
    face(k, -x, x, roof - 0.041, roof, z + 0.004, night ? '!#50505a' : '!#f0e9da')
  }
  // Soft reflections of the two closest rows of fluorescent tubes.
  for (const y of [head - 0.39, head - 0.52]) {
    const a = -x * 0.81,
      b = -x * 0.044
    const p: Point = [a, y, z + 0.007],
      q: Point = [b, y + 0.113, z + 0.007]
    const tint = night ? '!#80899a' : '!#f6f9fa'
    k.tri(p, [b, y + 0.09, p[2]], q, tint)
    k.tri(p, q, [a, y + 0.023, p[2]], tint)
  }
}

function bay(k: Kit, w: number, height: number, type: Glazing, night: boolean, index: number) {
  const x = w / 2
  const sill = type === 'frosted' ? 0.65 : 0.92
  const head = height - 0.195
  face(k, -x, x, 0.126, sill, 0, white, 0.64, 1.05)
  face(k, -x, x, head, height, 0, white, 1.1, 0.78)
  glass(k, w, sill, head, type, night, index)
  k.convexGround(
    [
      [-x, -0.055],
      [x, -0.055],
      [x, 0],
      [-x, 0],
    ],
    head,
    white
  )
  for (const s of sides) {
    const u = s * x,
      a: Point = [u, sill, -0.055],
      b: Point = [u, head, 0]
    k.tri(a, [u, sill, 0], b, white)
    k.tri(a, b, [u, head, a[2]], white)
  }
  const count = Math.max(3, Math.round(w / 1.12))
  for (let i = 0; i <= count; i++) {
    const u = (i / count - 0.5) * (w - 0.072)
    k.box(u, (sill + head) / 2, -0.018, 0.072, head - sill, 0.052, frame)
  }
  for (const y of [sill + 0.033, head - 0.033]) face(k, -x, x, y - 0.033, y + 0.033, -0.034, frame)
  if (type !== 'frosted') face(k, -x, x, head - 0.626, head - 0.578, -0.031, frame)
  // Keep the ledge inside the 150 mm margin behind the top stair rail.
  k.box(0, sill - 0.022, 0.035, w + 0.076, 0.044, 0.184, '#dfddd3')
  if (type !== 'roller') return
  // Half drawn grey blinds behind the blue EverySpace curtains.
  // https://www.cambridgeshire.gov.uk/news/new-community-space-opens-at-cambridge-central-library-and-everyones-invited
  k.box(0, head - 0.057, 0.051, w + 0.045, 0.108, 0.089, '#e3e3de')
  for (const s of sides) {
    const bottom = head - (index % 3 === 1 ? 1.06 : 0.66) - s * 0.044
    const u = (s * x) / 2
    face(k, u - x / 2 + 0.026, u + x / 2 - 0.026, bottom, head - 0.07, 0.04, '#a7a49e', 1.13, 0.68)
    face(k, u - x / 2 + 0.026, u + x / 2 - 0.026, bottom - 0.027, bottom, 0.04, 'metal:#d9d8d2')
  }
}

// An original paper relief for the entrance. The open book and folded
// swifts sit above the river on separate planes, within 45 mm of the wall.
// https://commons.wikimedia.org/wiki/File:Artwork_in_Cambridge_central_library_(27066409716).jpg
function paperFlight(k: Kit) {
  const width = 6.3
  const ink = '#193960',
    ochre = '#ffab2f',
    paper = '#fff4ca',
    coral = '#ee4c50'
  k.box(width / 2, 1, 0.006, width + 0.04, 2.04, 0.012, '#ab805b')
  face(k, 0, width, 0, 2, 0.013, '#6dcace', 1.52, 0.74)
  const sun = (i: number): Point => {
    const angle = (i * Math.PI) / 14
    return [4.83 + 0.65 * Math.cos(angle), 1 + 0.65 * Math.sin(angle), 0.015]
  }
  for (let i = 1; i < 27; i++) k.tri(sun(0), sun(i), sun(i + 1), '#ffc342')
  // Three irregular bands of coloured paper and glints on the water.
  const banks = [
    [0.65, 0.53, 0.35, 0.56, 0.44, 0.65, 0.51, 0.59],
    [0.43, 0.38, 0.29, 0.34, 0.31, 0.45, 0.38, 0.44],
    [0.19, 0.15, 0.24, 0.16, 0.23, 0.17, 0.25, 0.16],
  ]
  for (const [row, heights] of banks.entries()) {
    const tint = ['#198694', ink, '#3660a5'][row]
    const z = 0.017 + row * 0.002
    for (let i = 0; i < 7; i++) {
      const x = i * 0.9,
        a: Point = [x, 0, z],
        c: Point = [x + 0.9, heights[i + 1], z]
      k.tri(a, [c[0], 0, z], c, tint)
      k.tri(a, c, [x, heights[i], z], tint)
    }
  }
  for (let i = 0; i < 5; i++) {
    const x = 4.83 + 0.087 * Math.sin(i * 2),
      y = 0.37 - i * 0.068
    k.tri([x - 0.51 + i * 0.063, y, 0.024], [x + 0.48, y, 0.024], [x, y - 0.032, 0.024], ochre)
  }
  // Pages fan out from the spine. Each fold has a darker reverse.
  for (const side of sides) {
    const p = (u: number, v: number, z: number): Point => [1.16 + side * u, 0.26 + v, z]
    const spine = p(0, 0, 0.035)
    k.tri(spine, p(0.87, 0.16, 0.027), p(1.03, 0.53, 0.032), '#9a1948')
    k.tri(spine, p(1.03, 0.53, 0.032), p(0, 0.29, 0.035), coral)
    for (let i = 0; i < 3; i++) {
      const z = 0.034 + 0.002 * i
      const a = p(0, 0.065 + i * 0.034, z),
        b = p(0.81 - i * 0.16, 0.23 + i * 0.091, z + 0.002)
      const c = p(0.935 - i * 0.21, 0.55 + i * 0.108, z + 0.006)
      k.tri(a, b, c, paper, undefined, [0.63, 1, 1.2])
      k.tri(a, c, p(0, 0.325 + i * 0.069, z), paper, undefined, [0.54, 1.2, 0.87])
    }
  }
  function swift(x: number, y: number, size: number, tilt: number, tint: string) {
    const p = (u: number, v: number, z: number): Point => [
      x + size * (u - v * tilt),
      y + size * (v + u * tilt),
      z,
    ]
    const tail = p(-0.17, 0, 0.033),
      breast = p(0.08, -0.126, 0.038),
      neck = p(0.215, 0.086, 0.031)
    const tip = p(-0.36, 0.52, 0.044),
      fold = p(-0.024, 0.113, 0.039)
    k.tri(tail, p(0.09, 0.41, 0.025), neck, tint, undefined, [0.57, 0.94, 0.43])
    k.tri(p(-0.53, 0.028, 0.028), tail, breast, tint)
    k.tri(p(-0.44, -0.18, 0.035), tail, breast, tint, undefined, [0.95, 0.63, 0.77])
    k.tri(tail, breast, neck, tint, undefined, [0.62, 0.8, 1.12])
    k.tri(neck, breast, p(0.46, 0.034, 0.03), tint)
    k.tri(tail, tip, fold, tint, undefined, [0.56, 1.32, 1])
    k.tri(tip, fold, neck, tint, undefined, [1.28, 0.61, 0.83])
  }
  swift(1.48, 1.23, 0.76, 0.31, paper)
  swift(2.42, 1.46, 0.96, 0.12, coral)
  swift(3.31, 1.02, 0.68, -0.11, ink)
  swift(3.97, 1.54, 0.59, 0.18, paper)
  swift(4.91, 1.18, 1.12, -0.08, ink)
  swift(5.85, 1.38, 0.55, 0.18, coral)
}

// Original illustrated cards, with no dated or attributed notices.
function noticeboard(k: Kit) {
  const colours = ['#e25a39', '#397d97', '#dfa029', '#8a2d61', '#326954', '#5362a0']
  const stock = '#faf2dc'
  k.box(0, 1.49, 0.012, 3.08, 1.49, 0.024, '#dab677')
  face(k, -1.5, 1.5, 0.79, 2.19, 0.026, '#23565c', 0.73, 1.04)
  face(k, -1.5, 1.5, 1.934, 2.19, 0.028, sections[0])
  k.sign(0, 2.064, 0.035, 1.04, 0.199, 'What’s on', 'transparent', '#fffef7', 0, {
    font: 'Arial,sans-serif',
    weight: 600,
  })
  for (let i = 0; i < 6; i++) {
    const x = (i - 2.5) * 0.473
    const top = 1.87 - (i % 3) * 0.032
    const tint = colours[i]
    face(k, x - 0.196, x + 0.196, 1.227, top, 0.03, stock)
    face(k, x - 0.177, x + 0.177, 1.36, top - 0.063, 0.032, tint)
    const p = (u: number, v: number, z = 0.034): Point => [x + u, top - 0.263 + v, z]
    const accent = colours[(i + 2) % 6]
    if (i % 3 === 0) {
      for (const s of sides) {
        const corner = p(s * 0.125, 0.097)
        k.tri(p(0, -0.093), p(s * 0.125, -0.044), corner, stock)
        k.tri(p(0, -0.093), p(0, 0.049), corner, stock, undefined, [0.57, 0.84, 1])
      }
    } else if (i % 3 === 1) {
      k.tri(p(-0.021, 0.155), p(-0.021, -0.048), p(-0.136, -0.048), stock)
      k.tri(p(-0.009, 0.101), p(-0.009, -0.048), p(0.104, -0.048), accent)
      k.tri(p(-0.157, -0.064), p(0.137, -0.064), p(0, -0.135), stock)
    } else {
      k.tri(p(-0.177, -0.17), p(0.177, -0.17), p(i % 2 ? 0.119 : -0.119, 0.103), accent)
      k.tri(p(-0.131, 0, 0.036), p(0.109, -0.064, 0.036), p(-0.035, 0.088, 0.036), stock)
    }
    face(k, x - 0.139, x + 0.139, 1.309, 1.33, 0.033, tint)
    face(k, x - 0.139, x + 0.058, 1.273, 1.282, 0.033, frame)
    face(k, x - 0.012, x + 0.012, top - 0.039, top - 0.015, 0.033, frame)
  }
  // Folded leaflets behind a narrow timber rail.
  for (let i = 0; i < 12; i++) {
    const x = (i - 5.5) * 0.236,
      top = 1.12 + 0.042 * Math.sin(3.7 * i)
    face(k, x - 0.095, x + 0.095, 0.856, top, 0.034, colours[(i + 1) % 6])
    face(k, x - 0.073, x + 0.073, top - 0.055, top - 0.031, 0.037, stock)
    face(k, x - 0.073, x + 0.029, top - 0.084, top - 0.073, 0.037, stock)
  }
  k.box(0, 0.89, 0.042, 2.915, 0.092, 0.011, '#dabe86')
}

// Local +Z points into the room. The clockwise perimeter already leaves
// the opening for the automatic doors. No finishes overlap the threshold.
export function libraryWalls(k: Kit, level: LibraryLevel, night: boolean) {
  if (level === 1) {
    k.at(74.5, 0.615, -112.35, Math.PI / 2, () => paperFlight(k))
    k.at(74.5, 0, -121.59, Math.PI / 2, () => noticeboard(k))
  }
  for (const { a, b, base, top } of libraryPerimeter(level)) {
    const w = Math.hypot(a[0] - b[0], a[1] - b[1]),
      h = top - base
    const x = (a[0] + b[0]) / 2,
      s = (a[1] + b[1]) / 2
    const yaw = Math.atan2(a[1] - b[1], a[0] - b[0])
    const across = a[1] === b[1]
    const axis = across ? 0 : 1
    k.at(x, 0, -s, yaw, () => {
      k.box(0, 0.063, 0.008, w, 0.126, 0.016, skirting)
      const openings: { mid: number; width: number; type: Glazing; index: number }[] = []
      for (const [start, end, count, type] of windows(level, s, x, across)) {
        const step = (end - start) / count
        for (let i = 0; i < count; i++) {
          const mid = (start + (i + 0.5) * step - (across ? x : s)) * Math.sign(a[axis] - b[axis])
          if (Math.abs(mid) + step / 2 > w / 2 + 0.001) continue
          openings.push({ mid, width: step - 0.38, type, index: i })
        }
      }
      function wall(l: number, r: number) {
        face(k, l, r, 0.126, h - 0.6, 0, white, 0.7, 1.16)
        face(k, l, r, h - 0.6, h, 0, white, 1.16, 0.85)
      }
      let left = -w / 2
      for (const { mid, width, type, index } of openings.sort((p, q) => p.mid - q.mid)) {
        wall(left, mid - width / 2)
        k.at(mid, 0, 0, 0, () => bay(k, width, h, type, night, index))
        left = mid + width / 2
      }
      wall(left, w / 2)
    })
  }
}

// The one tall sign uses individually coloured upright letters. A single
// print keeps its seven letters within the normal sign budget.
function teenage(k: Kit, w: number, h: number, z: number) {
  const { map, onBeforeRender } = paintedSheet(144, 896, (ctx) => {
    ctx.font = '110px Arial,sans-serif'
    ctx.textAlign = 'center'
    for (const [i, letter] of Array.from('Teenage').entries()) {
      ctx.fillStyle = ['#23212a', '#c72562', '#7c808d'][i % 3]
      ctx.fillText(letter, 72, 99 + 128 * i)
    }
  })
  const mat = new MeshStandardMaterial({ map, alphaTest: 0.45 })
  mat.onBeforeRender = onBeforeRender
  const sign = new Mesh(new PlaneGeometry(w - 0.034, h - 0.27), mat)
  sign.position.set(0, h / 2 + 0.055, z)
  k.mountSign(sign)
}

// https://spacefinder.lib.cam.ac.uk/assets/photos/000-206-resized_Central_Library_fiction.png
// https://spacefinder.lib.cam.ac.uk/assets/photos/000-210-resized_Central_Library_non-fiction_and_reference_2nd_floor.jpg
const sections = ['#a02151', '#80a73c', '#167886']
export function libraryColumn(k: Kit, f: LibraryFit) {
  const { width: w, depth: d, height: h, label, level } = f
  const teen = label === 'Teenage'
  k.box(0, 0.063, 0, w, 0.126, d, skirting)
  k.box(0, (h + 0.126) / 2, 0, w - 0.024, h - 0.126, d - 0.024, teen ? '#f3dd62' : white)
  if (teen) return teenage(k, w, h, d / 2 - 0.004)
  if (!label) return
  const top = h - 0.064,
    low = top - 0.574
  const colour = sections[level - 1]
  for (let i = 0; i < 4; i++) {
    const span = (i % 2 ? d : w) - 0.028
    const z = (i % 2 ? w : d) / 2 - 0.01
    k.at(0, 0, 0, (i * Math.PI) / 2, () => {
      const cuts = [0, 0.055, 0.097, 0.134, 0.244, 0.32, 0.94, 1]
      const shades = [0.63, 1.22, 0.78, 1.09, 0.87, 1, 0.68]
      for (let j = 0; j < shades.length; j++) {
        const tint = shades[j]
        face(k, (cuts[j] - 0.5) * span, (cuts[j + 1] - 0.5) * span, low, top, z, colour, tint, tint * 0.91)
      }
    })
  }
  const name = label.toLowerCase()
  const space = name.lastIndexOf(' ')
  const lines = name.length > 11 && space > 0 ? [name.slice(0, space), name.slice(space + 1)] : [name]
  for (const [i, line] of lines.entries())
    k.sign(0, top - 0.124 - i * 0.089, d / 2 - 0.004, w - 0.083, 0.094, line, 'transparent', '#fffef7', 0, {
      font: 'Arial,sans-serif',
      weight: 600,
      height: 0.87,
      border: false,
      pixelsPerMetre: 512,
    })
}
