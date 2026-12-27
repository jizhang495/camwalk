import type { Vec2 } from '../../geo'
import { bridgeStart, hallEnd, hallHalf } from '../arcadePlan'
import { mannequin } from '../blocks/shopDisplays'
import type { Kit } from '../kit'
import { escalator } from './courtFixtures'
import { escalatorBank } from './courtFurniture'
import { courtFronts } from './courtRetail'
import { jlEntrance } from './jlApproach'
import { beautyWall } from './jlBeauty'
import { first, second } from './levels'
import { mallDisplay } from './mallDisplays'
import { galleryLights, galleryPaving, galleryRail, galleryScreen } from './mallGallery'
import { shopWindow } from './mallShops'
import { court, south } from './plan'
import { castleEscalator, courtDeck, courtSides } from './upperCourt'
import { andrewsHead, crossingHead, galleryHead } from './upperGalleries'

// The court is a skewed four-sided vault. Its support lines follow the
// ground-floor shop edges of w375384960 and the two open gallery levels
// w1539977595/96 and w1541037816. Heights and display depths are estimates.
// https://www.love-cambridge.com/down-your-street-grand-arcade/
// https://www.geograph.org.uk/photo/6499387
const buff = 'portland:#f6d8ac',
  foot = 'stone:#8e7869',
  rail = 'metal:#333943',
  silver = 'metal:#d4d0c6',
  lamp = '!#fff1ce',
  soffit = '#fff4de',
  pane = 'plateGlass:#bad6df'
const eaves = 16.32
type Point = [number, number, number]

// The mid-point is on the shop glass. Local +Z faces the shoppers.
function edge(k: Kit, [x, s]: Vec2, [u, t]: Vec2, paint: (width: number) => void) {
  k.at((x + u) / 2, 0, -(s + t) / 2, Math.atan2(t - s, u - x), () => paint(Math.hypot(u - x, t - s)))
}

function panel(k: Kit, x: number, y: number, z: number, w: number, h: number, tint: string, low = 1, high = 1) {
  const a = x - w / 2,
    b = x + w / 2
  k.tri([a, y, z], [b, y, z], [b, y + h, z], tint, undefined, [low, low, high])
  k.tri([a, y, z], [b, y + h, z], [a, y + h, z], tint, undefined, [low, high, high])
}

// Interpolate the actual four edges. Bends coincide with glazing nodes, so
// the lattice reaches both arms and the John Lewis curtain wall exactly.
// https://www.geograph.org.uk/photo/6660579
function* vault(k: Kit, glass: string) {
  const [, a, b, c, d, e, f, g, , h, i] = court
  const mix = (a: Vec2, b: Vec2, t: number): Vec2 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]
  function at(col: number, row: number): Point {
    const u = col / 16,
      v = row / 18
    const near = col <= 7 ? mix(a, i, col / 7) : mix(i, h, (col - 7) / 9)
    const far = col <= 6 ? mix(c, d, col / 6) : col <= 11 ? mix(d, e, (col - 6) / 5) : mix(e, f, (col - 11) / 5)
    const left = row <= 7 ? mix(a, b, row / 7) : mix(b, c, (row - 7) / 11)
    const right = row <= 9 ? mix(h, g, row / 9) : mix(g, f, (row - 9) / 9)
    const along = mix(near, far, v),
      across = mix(left, right, u)
    const base = mix(mix(a, h, u), mix(c, f, u), v)
    return [
      along[0] + across[0] - base[0],
      eaves + 1.39 * 16 * u * (1 - u) * v * (1 - v),
      base[1] - along[1] - across[1],
    ]
  }
  const shade = ([x, y, z]: Point) => 1.1 - 0.19 * (y - eaves) + 0.13 * Math.cos(x * 0.48 + z * 0.37)
  const nodes = Array.from({ length: 19 }, (_, row) => Array.from({ length: 17 }, (_, col) => at(col, row)))
  for (let row = 0; row < 18; row++) {
    for (let col = 0; col < 16; col++) {
      const flip = (col + row) % 2
      const p = nodes[row + flip][col],
        q = nodes[row + 1 - flip][col + 1]
      const r = nodes[row + flip][col + 1],
        s = nodes[row + 1 - flip][col]
      k.tri(p, q, r, glass, undefined, [shade(p), shade(q), shade(r)])
      k.tri(p, s, q, glass, undefined, [shade(p), shade(s), shade(q)])
      const dx = q[0] - p[0],
        dy = q[1] - p[1],
        dz = q[2] - p[2]
      k.box(
        (p[0] + q[0]) / 2,
        (p[1] + q[1]) / 2 - 0.087,
        (p[2] + q[2]) / 2,
        0.108,
        0.14,
        Math.hypot(dx, dy, dz) + 0.038,
        '#e2eaec',
        -Math.atan2(dy, dz),
        Math.atan2(dx, Math.hypot(dy, dz))
      )
      // The fine wires run between opposite nodes of each diamond.
      if (!flip) {
        panelWire(k, p, r)
        panelWire(k, s, q)
      }
    }
    if (row % 6 === 5) yield
  }
}

function panelWire(k: Kit, a: Point, b: Point) {
  const p: Point = [a[0], a[1] - 0.06, a[2]],
    q: Point = [b[0], b[1] - 0.06, b[2]]
  const r: Point = [p[0], p[1], p[2] + 0.019],
    s: Point = [q[0], q[1], q[2] + 0.019]
  k.tri(p, q, r, 'metal:#a6aeb7')
  k.tri(q, s, r, 'metal:#a6aeb7')
}

// Solid blue-grey parapet above the department store, horizontal blades
// along the other three edges. Both openings remain clear to 12.6 metres.
function cornice(k: Kit, w: number, solid: boolean, base: number) {
  k.box(0, (base + 14.5) / 2, 0, w + 0.025, 14.5 - base, 0.12, buff)
  k.box(0, 14.48, 0.077, w, 0.117, 0.213, 'portland:#e6bf8b')
  k.box(0, (14.5 + eaves) / 2, -0.029, w + 0.025, eaves - 14.45, 0.11, solid ? '#8295ab' : rail)
  if (!solid) for (let j = 1; j < 9; j++) k.box(0, 14.5 + j * 0.2, 0.083, w, 0.043, 0.154, '#95a0ac', 0.27)
  const n = Math.ceil(w / 2.25)
  for (let i = 0; i <= n; i++)
    k.box(w * (i / n - 0.5), 15.4, 0.137, solid ? 0.101 : 0.24, 1.77, 0.125, '#758598')
  k.box(0, eaves - 0.081, 0.085, w + 0.08, 0.182, 0.29, rail)
}

function pier(k: Kit, x: number, width: number, gallery = false) {
  k.box(x, 0.42, -0.301, width, 0.84, 0.739, foot)
  if (gallery) {
    k.box(x, 2.7, -0.302, width, 3.72, 0.724, buff)
    k.box(x, 8.95, 0, width, 8.94, 0.204, buff)
    k.box(x, first + 0.309, 0, width + 0.019, 0.618, 0.228, foot)
  } else k.box(x, 6.755, -0.302, width, 11.83, 0.724, buff)
  if (width < 0.5) return
  for (const y of [3.69, 8.57]) {
    k.box(x, y, 0.094, 0.171, 0.462, 0.077, rail)
    k.box(x, y - 0.229, 0.099, 0.142, 0.014, 0.056, lamp)
  }
}

function blade(k: Kit, name: string, width: number) {
  k.box(0, 6.91, 0.112, width, 5.386, 0.132, '#242731')
  k.sign(0, 6.91, 0.196, 4.77, width * 0.68, name, 'transparent', '#fff9ee', 0, {
    font: 'Arial',
    weight: 500,
    vertical: true,
    tracking: 0.059,
  })
}

// Black lacquer counters, lit tester racks and warm pendants either
// side of the ground entrance. The side window looks into cosmetics.
// https://www.retail-week.com/health-and-beauty/watch-inside-john-lewis-new-beauty-studio-concept/7030557.article
function beautyCase(k: Kit, w: number, directory: boolean) {
  const brass = 'metal:#edb776',
    black = '#242127'
  const x = directory ? -0.248 : 0.129
  const span = w - (directory ? 0.792 : 0.526)
  panel(k, 0, 0.028, -0.996, w, 4.466, directory ? '#6a4c3b' : '#c89765', 0.53, 1.8)
  k.box(x, 0.444, -0.542, span, 0.84, 0.636, directory ? black : '#f2d7b3')
  k.box(x, 0.104, -0.542, span + 0.035, 0.115, 0.656, brass)
  k.box(x, 0.903, -0.542, span + 0.078, 0.091, 0.694, black)
  panel(k, x, 0.917, -0.186, span, 0.019, lamp)
  panel(k, x, 0.953, -0.958, span, 1.749, black)
  for (const sign of [-1, 1]) {
    const u = x + sign * (span / 2 - 0.033)
    k.box(u, 1.796, -0.751, 0.066, 1.746, 0.377, brass)
    panel(k, u, 0.95, -0.552, 0.029, 1.637, lamp)
  }
  const colours = ['#c78868', '#e7c689', '#cab6b4', '#ebddd1', '#a14f52', '#b49980']
  for (let j = 0; j < 4; j++) {
    const top = 1.016 + j * 0.398
    k.box(x, top - 0.023, -0.762, span - 0.112, 0.046, 0.342, brass)
    panel(k, x, top - 0.021, -0.582, span - 0.134, 0.017, lamp)
    for (let i = -3; i <= 3; i++) {
      const u = x + (i * (span - 0.168)) / 7
      const h = 0.148 + ((i + j + 3) % 3) * 0.047
      panel(k, u, top, -0.774, 0.114, h, colours[(i + 3 + 2 * j) % 6], 0.61, 1.54)
      panel(k, u, top + h, -0.772, 0.071, 0.048, j % 2 ? brass : silver)
      panel(k, u, top + 0.05, -0.763, 0.081, 0.043, '#ffffed')
    }
  }
  k.box(x, 2.71, -0.725, span + 0.032, 0.221, 0.505, black)
  panel(k, x, 2.556, -0.574, span - 0.114, 0.042, lamp)
  for (const u of directory ? [-0.287, 0.14] : [-0.23]) {
    const y = directory && u < 0 ? 3.174 : 3.521
    k.box(u, (4.54 + y) / 2, -0.316, 0.012, 4.54 - y, 0.012, brass)
    k.cyl(u, y, -0.316, 0.052, 0.127, 0.321, lamp, 6)
    k.cyl(u, y + 0.177, -0.316, 0.044, 0.052, 0.044, brass, 6)
  }
  if (!directory) return
  const u = w / 2 - 0.465
  k.box(u, 1.044, -0.141, 0.641, 2.041, 0.096, '#7a695c')
  k.sign(u - 0.152, 1.934, -0.082, 0.196, 0.212, 'G', 'transparent', '#fffef5', 0, {
    font: 'Georgia',
    height: 0.96,
  })
  for (let i = 0; i < 5; i++) {
    const y = 1.497 - i * 0.302
    panel(k, u, y, -0.087, 0.598, 0.276, i === 2 ? '#473e3b' : '#f3eddf')
    for (let j = 0; j < 3; j++)
      panel(
        k,
        u - 0.023 * j,
        y + 0.069 + j * 0.057,
        -0.081,
        0.427 - 0.046 * j,
        0.018,
        i === 2 ? '#f9eedd' : '#857873'
      )
  }
}

// The short length of gallery left of the white display wall continues
// into the adjoining bay. Layer the glass, garment rails and upper
// lighting display within the metre behind the curtain wall.
function lewisGallery(k: Kit, x: number, width: number) {
  for (const y of [4.94, 8.79]) {
    const upper = y > 8
    panel(k, x, y, -0.988, width, upper ? 2.14 : 3.7, upper ? '#d7aa7e' : '#c58951', 0.21, 1.36)
    k.box(x, y - 0.18, -0.602, width, 0.36, 0.816, '#f4eee0')
    k.box(x, y - 0.387, -0.663, width - 0.108, 0.035, 0.06, lamp)
    k.box(x, y + 0.494, -0.211, width, 0.94, 0.013, pane)
    k.box(x, y + 0.971, -0.211, width, 0.043, 0.06, silver)
    const count = Math.ceil(width / 1.37)
    for (let i = 0; i < count; i++) {
      const u = x + width * ((i + 0.5) / count - 0.5)
      panel(k, u, y, -0.188, 0.035, 0.959, silver)
      if (upper) {
        const h = 1.18 + (i % 3) * 0.163
        panel(k, u, y + h, -0.74, 0.021, 2 - h, rail)
        panel(k, u, y + h, -0.73, 0.312, 0.235, i % 2 ? '#524239' : '#e4bc8e')
        panel(k, u, y + h, -0.72, 0.303, 0.038, lamp)
      } else {
        panel(k, u - 0.119, y + 2.397, -0.828, 0.097, 0.078, lamp)
        panel(k, u + 0.217, y + 3.054, -0.614, 0.173, 0.074, lamp)
      }
    }
    if (upper) continue
    panel(k, x, y + 1.57, -0.792, width, 0.037, rail)
    panel(k, x, y + 2.433, -0.843, width, 0.083, '#865e43')
    const hues = ['#614633', '#473e3f', '#341f17', '#c0aa91', '#526066', '#9d6440', '#41332b']
    const items = Math.round(width / 0.154)
    for (let i = 0; i < items; i++) {
      if (i % 12 > 8) continue
      const u = x + width * ((i + 0.5) / items - 0.5)
      const h = 0.81 + ((i + 2) % 4) * 0.083
      const tint = hues[(Math.floor(i / 3) + (i % 2)) % hues.length]
      panel(k, u, y + 1.556 - h, -0.781, 0.142, h, tint, 0.46, 1.06)
    }
  }
}

// A single deep teal fashion window and five mannequins behind the
// pale curtain wall. Leave the metal uprights between the figures.
function lewisFashion(k: Kit, width: number) {
  const chalk = '#e9ede0'
  const left = -2.523
  const right = 2.931
  const line = left - 0.114
  const span = width / 2 - line
  const centre = (line + width / 2) / 2
  const wall = width / 2 - right - 0.114
  k.box(centre, 4.755, -0.595, span, 0.37, 0.819, chalk)
  k.box(centre, 9.98, -0.545, span, 5.094, 0.552, chalk)
  k.box((width - wall) / 2, 6.17, -0.545, wall, 2.588, 0.552, chalk)
  lewisGallery(k, (line - width / 2) / 2, width / 2 + line)
  const mid = (left + right) / 2
  const w = right - left
  const y = 4.94
  panel(k, mid, y, -0.998, w, 2.52, '#077a80', 0.64, 1.83)
  for (const u of [left, right]) k.box(u, y + 1.245, -0.609, 0.228, 2.55, 0.803, chalk)
  k.box(mid, y + 2.494, -0.609, w, 0.095, 0.803, chalk)
  for (const dx of [-1, 0, 1]) k.box(mid + dx * 1.52, y + 2.435, -0.539, 0.47, 0.034, 0.084, lamp)
  const clothes = ['#812937', '#293847', '#c7c0b7', '#34343f', '#e6dacd']
  for (const [i, x] of [-1.83, -0.721, 0.047, 0.878, 1.974].entries()) {
    const step = i % 2 ? 0.231 : 0
    if (step) k.box(x, y + step / 2, -0.562, 0.62, step, 0.561, '#d4b343')
    k.at(0, 0, -0.777, 0, () => mannequin(k, x, clothes[i], i === 1 || i === 3, y + step))
  }
  k.box(mid, y + 0.93, -0.167, w - 0.205, 0.039, 0.05, silver)
  for (const u of [left + 0.13, right - 0.13]) k.box(u, y + 0.475, -0.174, 0.029, 0.95, 0.04, silver)
}

// The modern marks sit above the open threshold and high on the right.
// https://www.love-cambridge.com/down-your-street-grand-arcade/
function johnLewis(k: Kit, width: number, entrance: boolean, night: boolean) {
  const w = width - 0.78,
    panes = entrance ? 5 : 4,
    pitch = w / panes
  const ivory = '#fff4dc',
    graphite = 'metal:#30393a'
  for (const side of [-1, 1]) {
    // The first jamb backs onto the two upper John Lewis landings.
    pier(k, (side * (width - 0.39)) / 2, 0.39, !entrance && side < 0)
    k.box((side * w) / 2, 6.31, -0.51, 0.11, 12.62, 1.04, buff)
    k.box(side * (w / 2 + 0.09), 6.31, -0.011, 0.081, 12.62, 0.184, 'portland:#dfb57f')
  }
  // The lobby begins at the glass line. Keep the full width between
  // the illuminated jambs clear, including the strip of floor below.
  const portal = 3 * pitch,
    [a, b] = jlEntrance,
    clear = Math.hypot(b[0] - a[0], b[1] - a[1])
  if (entrance) {
    const cheek = (w - clear) / 2
    panel(k, 0, 3.18, -1.02, w, 9.47, '#ceb991', 0.98, 1.52)
    k.box(0, 3.21, -0.51, clear, 0.06, 1.02, ivory)
    for (const side of [-1, 1]) {
      const x = (side * (clear + cheek)) / 2
      panel(k, x, 0, -1.02, cheek, 3.18, '#ceb991')
      k.box(x, 0.012, -0.51, cheek, 0.024, 1.02, ivory)
    }
  } else {
    panel(k, 0, 0, -1.02, w, 12.65, '#ceb991', 0.76, 1.52)
    k.box(0, 0.012, -0.51, w, 0.024, 1.02, ivory)
  }
  k.box(0, 12.59, -0.51, w, 0.079, 1.04, buff)
  if (entrance) {
    k.later(() => lewisFashion(k, w))
    for (const side of [-1, 1]) k.at(side * 2 * pitch, 0, 0, 0, () => beautyCase(k, pitch - 0.074, side < 0))
  } else {
    lewisGallery(k, 0, w)
    panel(k, 0, 0.025, -0.996, w, 4.54, '#7c5750', 0.66, 1.93)
    k.at(-2.988, 0, 0, 0, () => beautyCase(k, 2.683, false))
    k.at(1.31, 0.023, -0.547, 0, () => k.later(() => beautyWall(k, 1)))
    for (let i = -1; i <= 1; i++) k.box(1.31 + 1.497 * i, 3.88, -0.438, 0.111, 0.052, 0.102, lamp)
  }
  // The crossed reflections of the crown glazing sit high up the
  // windows, above the sign and the two balconies on the return.
  panel(k, 0, 10.83, -0.187, w, 1.8, night ? 'glass:#37465c' : 'glass:#b3cad0', 0.85, 1.29)
  const grid = pitch / 2
  for (let i = 0; i < 2 * panes; i++) {
    const x = (i - panes + 0.5) * grid
    for (const side of [-1, 1]) {
      const a = x - (side * grid) / 2,
        b = x + (side * grid) / 2
      k.tri([a, 10.83, -0.15], [b, 12.54, -0.15], [a, 10.88, -0.15], '#7a929a')
      k.tri([b, 12.54, -0.15], [b, 12.59, -0.15], [a, 10.88, -0.15], '#7a929a')
    }
  }
  for (let j = 0; j < panes; j++) {
    const x = (j + 0.5 - panes / 2) * pitch
    const display = !entrance || j === 0 || j === panes - 1
    if (display) k.box(x, 2.32, -0.014, pitch - 0.022, 4.64, 0.011, pane)
    const start = entrance && (j === 2 || j === 3) ? 4.62 : 0
    if (j) k.box(x - pitch / 2, (12.64 + start) / 2, -0.021, 0.076, 12.64 - start, 0.129, graphite)
  }
  k.box(0, 8.62, -0.012, w, 7.96, 0.012, pane)
  for (const y of [4.64, 6.087, 7.584, 8.72, 10.76, 11.67, 12.58]) k.box(0, y, 0.016, w, 0.031, 0.066, graphite)
  if (!entrance) return
  // The illuminated portal is framed by a pair of white cheeks.
  const jamb = (portal - clear) / 2
  for (const side of [-1, 1]) {
    k.box((side * (clear + jamb)) / 2, 1.59, 0.011, jamb, 3.18, 0.094, '!#fff8ec')
    k.box(side * (clear / 2 + 0.037), 1.59, -0.521, 0.074, 3.18, 1.04, silver)
  }
  k.box(0, 3.89, 0.018, portal, 1.39, 0.12, '!#fff8ec')
  k.sign(0, 4.028, 0.094, 5.95, 0.582, 'JOHN LEWIS', 'transparent', '#22232a', 0, {
    font: 'Arial',
    weight: 600,
    tracking: 0.248,
    height: 0.88,
  })
  k.sign(0, 3.557, 0.094, 3.14, 0.33, '& PARTNERS', 'transparent', '#22232a', 0, {
    font: 'Arial',
    weight: 600,
    tracking: 0.224,
    height: 0.94,
  })
  const plaque = 2 * pitch
  k.box(plaque, 9.719, -0.153, pitch - 0.179, 1.81, 0.085, ivory)
  for (let j = 0; j < 3; j++) k.box(pitch + 0.57 + 0.197 * j, 9.719, -0.153, 0.08, 1.81, 0.074, ivory)
  for (const [y, text, h] of [
    [10.17, 'JOHN', 0.52],
    [9.632, 'LEWIS', 0.52],
    [9.183, '& PARTNERS', 0.219],
  ] as const)
    k.sign(plaque, y, -0.093, 2.15, h, text, 'transparent', '#413f3a', 0, {
      font: 'Arial',
      tracking: 0.157,
      weight: 600,
    })
}

type Front = (typeof courtFronts)[keyof typeof courtFronts]

// Behind part of the glazing the usable room steps around a stair or
// bridge pier. Close only these shallow display pockets, leaving the
// opening and the full sales floor clear.
function reveal(k: Kit, { plan, width }: Front, tint: string) {
  for (const side of [-1, 1]) {
    const trim = (width - plan.width) / 2 + side * plan.door
    if (trim < 0.15) continue
    const x = (side * (width - trim)) / 2
    k.box(x, plan.head / 2, -1.063, trim, plan.head, 0.053, tint)
    k.box(x, -0.02, -0.52, trim, 0.04, 1.04, tint)
  }
}

// The rounded jewellery windows turn back into the doorway. The recent
// turquoise fascia replaces the brown one in earlier views of the court.
// https://www.novaloca.com/propertydocuments/34_191A3U00_5c8e7b6f-c8bb-4243-bff6-ddfa1d23fbe7.pdf#page=4
function shop(k: Kit, width: number, kind: 'fraser' | 'martens') {
  const front = courtFronts[kind]
  const { width: w, plan } = front
  const jewellery = kind === 'fraser'
  const tint = jewellery ? '#fff1d9' : '#302f34',
    door = plan.opening / 2 + 0.02
  reveal(k, front, tint)
  k.box(0, plan.head + 0.036, -0.519, w, 0.072, 1.078, tint)
  k.box(0, plan.head + 0.019, 0.03, w, 0.033, 0.024, lamp)
  mallDisplay(k, kind, w, door)
  // The curved glass projects just beyond the foot of the pier. Its
  // recessed jamb still leaves space for the leaves to slide behind it.
  const radius = jewellery ? 0.094 : 0
  const face = jewellery ? 0.052 : 0
  for (const side of [-1, 1]) {
    pier(k, side * (width / 2 - 0.18), 0.36, true)
    k.box((side * w) / 2, 2.136, -0.5, 0.072, 4.272, 1, tint)
    const span = w / 2 - door - radius
    const mid = (side * (w - span)) / 2
    k.box(mid, 1.6, face, span, 3.2, 0.012, pane)
    k.box(mid, 0.07, face, span, 0.14, 0.048, jewellery ? foot : rail)
    if (jewellery) {
      const cabinet = w / 2 - door - 0.148
      k.box(side * (door + cabinet / 2), 0.973, -0.236, cabinet, 0.023, 0.017, lamp)
      k.box(mid, 3.141, -0.32, span, 0.039, 0.41, '#f6eee3')
      for (let i = -2; i <= 2; i++)
        k.cyl(mid + (i * span) / 5, 3.119, -0.267, 0.071, 0.071, 0.019, '!#fff9ed', 6)
      for (let j = 0; j < 4; j++) {
        const a = ((j + 0.5) * Math.PI) / 8
        const x = side * (door + radius * (1 - Math.sin(a))),
          z = face + radius * (Math.cos(a) - 1)
        k.box(x, 1.6, z, 0.038, 3.2, 0.012, pane, 0, -side * a)
        k.box(x + side * 0.012 * Math.sin(a), 0.07, z, 0.038, 0.14, 0.048, foot, 0, -side * a)
      }
    } else {
      // Suspend the boot campaigns from the black soffit.
      for (const end of [-1, 1]) k.box(mid - side * 0.074 + end * 0.46, 2.88, -0.971, 0.016, 0.526, 0.02, rail)
    }
    k.box(side * door, 1.58, face - radius, 0.04, 3.16, 0.058, silver)
  }
  if (jewellery) {
    k.box(0, 3.74, -0.099, w, 1.08, 0.26, '#dcb684')
    panel(k, 0, 3.246, 0.037, w - 0.08, 0.985, 'perforated:#42a7b2')
    k.sign(0.88, 3.74, 0.064, 4.26, 0.541, 'FRASER HART', 'transparent', '#fff9ef', 0, {
      font: 'Arial',
      weight: 700,
      height: 0.93,
      tracking: 0.035,
      raised: true,
    })
  } else {
    k.box(0, 3.73, -0.116, w, 1.08, 0.12, 'glass:#46535c')
    k.box(0, 3.71, 0, 2.94, 0.98, 0.096, '#121317')
    k.sign(0, 3.71, 0.071, 2.75, 0.57, 'Dr. Martens', 'transparent', '#ffda31', 0, {
      weight: 900,
      height: 0.94,
      tracking: -0.025,
    })
  }
}

function rear(k: Kit) {
  const [, , , left, lifts, boots, right] = court
  for (const [a, b] of [
    [left, south[0]],
    [south[3], lifts],
  ]) {
    edge(k, a, b, (w) => {
      panel(k, 0, 0.841, 0, w, 3.475, buff)
      panel(k, 0, 0, 0, w, 0.841, foot)
      if (a === south[3]) {
        // Wayfinding on the stone return beside Fraser Hart.
        const x = w / 2 - 1.07
        k.box(x, 1.89, 0.027, 0.89, 1.58, 0.049, rail)
        k.box(x, 1.89, 0.055, 0.72, 0.013, 0.008, silver)
        for (const [height, text] of [
          [2.22, '← South Lifts'],
          [1.56, 'Lion Yard →'],
        ] as const)
          k.sign(x, height, 0.064, 0.84, 0.153, text, 'transparent', '#fffaf1', 0, {
            font: 'Arial',
            height: 0.92,
          })
      }
    })
  }
  edge(k, left, lifts, (w) => {
    for (const s of [-1, 1]) pier(k, s * (w / 2 - 0.18), 0.36, true)
  })
  edge(k, lifts, boots, (w) => {
    shop(k, w, 'fraser')
  })
  edge(k, boots, right, (w) => {
    shop(k, w, 'martens')
  })
}

function turn(k: Kit) {
  const [, , , , , , , near, corner, back, door] = court
  edge(k, near, corner, (w) => pier(k, 0, w, true))
  edge(k, corner, back, (w) => {
    const start = -w / 2
    const { offset, width } = courtFronts.sunglass
    pier(k, start + 0.6, 1.2, true)
    k.at(offset, 0, 0, 0, () => shopWindow(k, 'sunglass', width))
    pier(k, start + 9.54, 0.44, true)
    k.box(offset, 4.286, -0.046, width, 0.096, 0.124, buff)
    k.box(start + 12.11, 2.28, -0.11, 4.83, 4.56, 0.13, buff)
  })
  edge(k, back, door, (w) => {
    k.box(0, 2.28, -0.123, w, 4.56, 0.264, buff)
    k.box(0, 0.42, -0.065, w, 0.84, 0.185, foot)
  })
  k.at(escalator.x, 0, -escalator.s, escalator.yaw, () => {
    k.box(-5.08, 0.42, 3.73, 0.78, 0.84, 0.78, foot)
    k.box(-5.08, 7.13, 3.73, 0.78, 12.58, 0.78, buff)
    k.at(-5.08, 0, 3.34, Math.PI, () => blade(k, 'THE WHITE COMPANY', 0.672))
  })
}

// The White Company and Hobbs have bright, nearly frameless windows.
// The counters and suspended paintings stay behind the side panes.
// https://s3-eu-west-1.amazonaws.com/agents-society-assets-files/912eb9002c357e108ed2bac70214850a-letting33570.pdf#page=10
// https://www.novaloca.com/propertydocuments/34_191A3U00_e9fc649e-1a96-42a2-8766-664a7a75cea5.pdf#page=2
type Unit = 'white' | 'sostrene' | 'hobbs' | 'starbucks' | 'castle'
function upperWindow(k: Kit, height: number, unit: Unit) {
  const front = courtFronts[unit]
  const { width: w, plan } = front
  const art = unit === 'castle',
    coffee = unit === 'starbucks',
    home = unit === 'sostrene',
    white = unit === 'white'
  const name = coffee ? 'STARBUCKS COFFEE' : plan.name.toUpperCase()
  const dark = coffee || home || art
  const finish = coffee ? '#164331' : home ? '#453126' : art ? '#1c2228' : '#fffaef'
  const y = plan.head + 0.03
  const door = plan.opening / 2 + 0.024
  const span = w / 2 - door - 0.146
  const inside = (side: number) => plan.width / 2 - side * plan.door - door
  reveal(k, front, coffee ? '#654932' : '#e9e0cf')
  k.box(0, -0.288, -0.052, w, 0.564, 0.104, '#ddc6ac')
  k.box(0, y, -0.516, w, 0.06, 1.061, soffit)
  k.box(0, (y + height) / 2, -0.09, w, height - y + 0.03, 0.208, finish)
  for (const side of [-1, 1]) {
    const x = side * (door + span / 2)
    k.box(side * (w / 2 - 0.078), y / 2, -0.493, 0.156, y, 1.084, finish)
    k.box(side * door, y / 2, 0, 0.048, y, 0.083, silver)
    k.box(x, y - 0.04, -0.54, span - 0.26, 0.024, 0.056, lamp)
    k.box(x, y / 2, -0.01, span, y, 0.011, pane)
    k.box(x, 0.044, -0.018, span, 0.088, 0.077, silver)
  }
  k.sign(
    0,
    y + (art ? 0.34 : white ? 0.71 : 0.536),
    0.037,
    Math.min(w - 0.78, name.length * 0.343),
    art ? 0.352 : 0.481,
    name,
    'transparent',
    dark ? '#fffaeb' : '#2c2626',
    0,
    {
      font: home || unit === 'hobbs' ? 'Georgia,serif' : 'Arial,sans-serif',
      weight: coffee ? 800 : 500,
      tracking: art ? 0.19 : 0.086,
      height: 0.86,
    }
  )
  if (white)
    k.sign(0, y + 0.344, 0.038, 1.29, 0.157, 'LONDON', 'transparent', '#2c2626', 0, {
      font: 'Arial,sans-serif',
      tracking: 0.173,
    })
  if (art) {
    // Pair each suspended landscape with another facing into the gallery.
    for (const j of [-4, -3, -2, -1, 1, 2, 3, 4]) {
      const side = Math.sign(j)
      const x = side * (door + ((Math.abs(j) - 0.5) * inside(side)) / 4)
      const y = 0.847 + (j % 2) * 0.105
      const h = plan.head - y - 1.25
      k.box(x, plan.head - h / 2, -0.966, 0.028, h, 0.026, silver)
      k.box(x, y + 0.57, -0.967, 1.417, 1.36, 0.112, '#ab7747')
      for (const reverse of [0, 1])
        k.at(x, y, -0.967, reverse * Math.PI, () => {
          const sky = ['#c5b4ae', '#96bcc4', '#f2b367'][(j + 4 + reverse) % 3]
          panel(k, 0, -0.071, 0.07, 1.36, 1.283, '#fff6de')
          panel(k, 0, 0, 0.089, 1.214, 1.133, sky)
          k.tri([-0.605, 0, 0.11], [0.605, 0, 0.11], [0.128 * j, 0.746, 0.11], '#536b75')
          k.tri([-0.605, 0, 0.121], [0.605, 0, 0.121], [-0.117 * j, 0.39, 0.121], j % 2 ? '#ae4931' : '#233345')
        })
      if (Math.abs(j) === 2) k.box(side * (door + span / 2), 1.32, -0.024, 0.036, 2.64, 0.041, rail)
    }
  } else if (coffee) {
    // A slatted counter beneath the café roundel and menu board.
    for (const side of [-1, 1]) {
      const x = side * (door + span / 2)
      k.box(x, 0.54, -0.578, span - 0.137, 1.08, 0.537, '#76482e')
      k.box(x, 1.102, -0.547, span - 0.081, 0.069, 0.667, '#272a2c')
      for (let j = -4; j <= 4; j++)
        panel(k, x + (j * (span - 0.336)) / 8, 0.093, -0.297, 0.14, 0.947, '#ad744d')
      k.box(side * (door + inside(side) / 2), 1.34, -0.606, 0.78, 0.43, 0.39, side < 0 ? silver : '#372d26')
      if (side < 0) continue
      k.box(x, 2.926, -0.985, 0.038, 0.412, 0.046, silver)
      k.box(x, 2.286, -0.986, 1.483, 0.892, 0.039, '#1f2826')
      for (let j = 0; j < 6; j++)
        panel(k, x, 1.987 + j * 0.111, -0.961, j % 2 ? 1.087 : 1.209, 0.029, '#ddd3ae')
    }
    k.at(-w / 2 + 0.773, 2.438, -0.124, 0, () => {
      k.cyl(0, 0, 0, 0.578, 0.578, 0.094, '#007155', 18, Math.PI / 2)
      const milk = '!#fffaed'
      k.tri([-0.21, -0.265, 0.064], [0.21, -0.265, 0.064], [-0.272, 0.089, 0.064], milk)
      k.tri([0.272, 0.089, 0.064], [0.21, -0.265, 0.064], [-0.272, 0.089, 0.064], milk)
      panel(k, 0, -0.342, 0.064, 0.646, 0.041, milk)
      for (const x of [-0.126, 0, 0.126])
        k.tri([x - 0.044, 0.158, 0.064], [x + 0.029, 0.158, 0.064], [x - 0.057, 0.358, 0.064], milk)
    })
  } else {
    // Stacked homewares or a single garment stand at each end.
    const colours = ['#ece0c9', '#80523f', '#b57451', '#8fa5a6', '#ceb380']
    for (const side of [-1, 1]) {
      const x = side * (door + inside(side) / 2)
      const width = inside(side) - 0.219
      if (!home) {
        const fabric = white ? (side < 0 ? '#f3e9d5' : '#b2a99f') : side < 0 ? '#a32d45' : '#243b59'
        k.box(x, 0.137, -0.526, width - 0.12, 0.248, 0.76, '#f6e8cd')
        k.at(x, 0, -0.698, 0, () => mannequin(k, side * 0.266, fabric, !white || side > 0, 0.258))
      }
      if (!white && !home) {
        // Box pleats on a brass rail behind the Hobbs mannequins.
        const dresses = ['#775255', '#344870', '#ebcd9e', '#604738', '#918f89', '#73252b']
        k.box(x, 2.07, -0.887, width, 0.028, 0.031, 'metal:#c79c60')
        for (const end of [-1, 1])
          k.box(x + end * width * 0.41, 2.595, -0.887, 0.021, 1.05, 0.022, 'metal:#c79c60')
        for (const [i, tint] of dresses.entries()) {
          const u = x + width * ((i + 0.5) / dresses.length - 0.5)
          const bottom = i % 3 === 2 ? 0.896 : 0.511 + (i % 2) * 0.116
          panel(k, u, bottom, -0.84, 0.265, 1.88 - bottom, tint, 0.82, 1.11)
          k.tri([u - 0.152, 1.876, -0.84], [u + 0.152, 1.876, -0.84], [u, 2.071, -0.885], tint)
          k.tri(
            [u - 0.13, bottom, -0.84],
            [u + 0.06, bottom, -0.795],
            [u - 0.038, 1.45, -0.84],
            tint,
            undefined,
            [0.73, 1.38, 1.04]
          )
        }
        continue
      }
      for (const end of [-1, 1])
        k.box(x + end * (width / 2 - 0.019), 1.16, -0.827, 0.038, 2.32, 0.282, '#a37856')
      for (let j = 0; j < 4; j++) {
        const y = 0.51 + 0.482 * j
        k.box(x, y, -0.827, width, 0.052, 0.287, '#e6c393')
        for (let i = -2; i <= 2; i++) {
          const u = x + (i * width) / 5
          const h = 0.183 + ((i + 2 + j) % 3) * 0.063
          const tint = white ? (i % 2 ? '#e7e0d5' : '#bdb3a8') : colours[(i + j + 3 + side) % 5]
          panel(k, u, y + 0.026, -0.701, width / 5 - 0.067, h, tint)
          panel(k, u, y + h + 0.025, -0.692, width / 5 - 0.042, 0.046, '#faf1e4')
        }
      }
      if (home) {
        k.box(x, 0.783, -0.372, 1.81, 0.084, 0.48, '#b3855d')
        for (const end of [-1, 1]) k.box(x + end * 0.773, 0.379, -0.372, 0.051, 0.755, 0.424, rail)
        for (const i of [-2, 0, 2]) {
          const h = 0.337 + 0.079 * i * side
          const u = x + i * 0.254
          k.cyl(u, 0.825 + h / 2, -0.372, 0.144, 0.092, h, colours[i + 2], 7)
          k.cyl(u, 0.825 + h, -0.372, 0.117, 0.117, 0.012, '#605549', 7)
        }
      }
    }
  }
}

// Finished gallery surfaces and soffits use the same quads as the
// walkable slabs. Thin stone fascia panels close the exposed edges.
function* galleries(k: Kit) {
  for (const [i, slab] of courtDeck.slabs.entries()) {
    if (typeof slab.y !== 'number') continue
    if (!slab.ceiling) galleryPaving(k, slab.points, slab.y)
    const y = slab.ceiling ? slab.y : slab.y - 0.57
    k.convexGround(
      slab.points.map(([x, s]) => [x, -s]),
      y,
      soffit
    )
    if (y > first) {
      const x = slab.points.reduce((x, p) => x + p[0] / 4, 0)
      const s = slab.points.reduce((s, p) => s + p[1] / 4, 0)
      galleryLights(k, x, y, s)
    }
    if (i % 9 === 8) yield
  }

  for (const [i, side] of courtSides.entries()) {
    if (side.kind === 'mall') continue
    if (side.kind === 'corner') {
      // The edge above Sunglass Hut cuts the corner of the ground plan.
      const y = side.base === first ? first - 0.57 : crossingHead
      k.tri([court[8][0], y, -court[8][1]], [side.a[0], y, -side.a[1]], [side.b[0], y, -side.b[1]], soffit)
    }
    edge(k, side.a, side.b, (w) => {
      if (side.guard) {
        k.box(0, side.base - 0.483, 0, w, 0.174, 0.119, soffit)
        galleryRail(k, w, side.base)
      } else k.at(0, side.base, 0, 0, () => upperWall(k, w, side))
    })
    if (i % 4 === 3) yield
  }
  // The St Andrew's bridge ceiling rises above the side gallery.
  k.box(
    hallHalf,
    (andrewsHead + crossingHead) / 2,
    -(bridgeStart + hallEnd) / 2,
    0.14,
    andrewsHead - crossingHead + 0.024,
    hallEnd - bridgeStart + 0.02,
    buff
  )
  // The bridge handrail is set in from the slab edge. Carry the court
  // piers a little further round the two corners to receive its ends.
  for (const [x, s] of [court[6], court[7]]) {
    k.box(x + 0.085, 8.95, -s, 0.206, 8.94, 0.226, buff)
    k.box(x + 0.085, first + 0.309, -s, 0.216, 0.618, 0.242, foot)
  }
  const { x, s, yaw, depth, width } = castleEscalator
  k.at(x, second - 0.57, -s, yaw, () => {
    const z = -depth / 2
    k.box(0, -0.427, z, width, 0.739, 0.092, rail)
    k.box(0, -0.799, z, width, 0.021, 0.082, lamp)
    k.sign(
      0,
      -0.427,
      z - 0.061,
      width - 0.24,
      0.328,
      '2    Castle Fine Art  ·  WCs',
      'transparent',
      '#fff8eb',
      Math.PI,
      {
        font: 'Arial,sans-serif',
        weight: 500,
        height: 0.85,
      }
    )
  })
}

function upperWall(k: Kit, w: number, side: (typeof courtSides)[number]) {
  const height = side.top - side.base
  const firstFloor = side.base === first
  const draw = (unit: Unit) => k.at(courtFronts[unit].offset, 0, 0, 0, () => upperWindow(k, height, unit))
  if (side.kind === 'window') {
    if (firstFloor) {
      draw('sostrene')
      draw('white')
    } else draw('castle')
    return
  }
  if (firstFloor && side.kind === 'hobbs') return draw('hobbs')
  if (firstFloor && side.kind === 'coffee') {
    // Set back the first window from the South Lifts stair landing.
    const jamb = w - courtFronts.starbucks.width
    k.box((jamb - w) / 2, height / 2 - 0.28, -0.04, jamb, height + 0.58, 0.08, buff)
    draw('starbucks')
    return
  }
  if (side.kind === 'coffee' || side.kind === 'hobbs') {
    galleryScreen(k, w, height)
    return
  }
  if (side.kind === 'timber') {
    // The escalator photographs show broad amber boards with fine
    // horizontal reveals. Keep the lining just outside the moving belt.
    // https://www.accessable.co.uk/cambridgeshire/cambridgeshire-county-council/access-guides/grand-arcade
    const h = height + 0.57
    const count = Math.ceil(h / 0.59)
    k.box(0, height - h / 2, -0.048, w, h, 0.096, '#623e29')
    for (let i = 0; i < count; i++) {
      const y = height - h + (i * h) / count
      const tint = ['matte:#c18453', 'matte:#ca8857', 'matte:#b97a4b'][i % 3]
      panel(k, 0, y, 0.004, w, h / count - 0.012, tint, 0.84, 1.13)
      if (firstFloor && side.a[1] < side.b[1]) panel(k, 0, y, -0.108, w, h / count - 0.012, tint, 0.86, 1.07)
    }
    return
  }
  // Over Townhouse the gallery aligns with the lower shop ceiling.
  const depth = side.kind === 'wc' || side.kind === 'return' ? second - galleryHead : 0.57
  k.box(0, (height - depth) / 2, -0.04, w, height + depth + 0.01, 0.08, buff)
  k.box(0, 0.24, 0.014, w, 0.48, 0.043, foot)
  const count = Math.ceil(w / 1.42)
  for (let j = 0; j < count; j++) {
    const x = w * ((j + 0.5) / count - 0.5)
    panel(k, x, 0.53, 0.015, w / count - 0.023, height - 0.77, 'portland:#f8ddb8', 0.87, 1.15)
  }
  if (side.kind === 'south') {
    k.box(0, 1.738, 0.041, 3.17, 0.699, 0.049, rail)
    k.sign(0, 1.738, 0.079, 2.7, 0.343, 'South Lifts →', 'transparent', '#fff4e5', 0, { weight: 500 })
  }
  if (side.kind === 'wc') {
    k.box(0, 2.76, 0.049, w, 0.637, 0.062, rail)
    k.sign(0, 2.76, 0.093, 3.142, 0.357, 'Customer WCs', 'transparent', '#fff4e5')
    for (const x of [-2.46, 0, 2.46]) {
      panel(k, x, 0, 0.052, 1.28, 2.35, rail)
      panel(k, x, 0, 0.061, 1.173, 2.297, '#7a5c48', 0.88, 1.26)
      k.box(x + 0.416, 1.039, 0.092, 0.132, 0.063, 0.071, silver)
      k.box(x, 1.644, 0.086, 0.172, 0.261, 0.021, silver)
    }
  }
}

export function atrium(k: Kit, night = false, rain = false) {
  k.later(() => vault(k, night ? '!#263753' : rain ? '!#b9cbd5' : '!#b3d6f6'))
  for (let i = 0; i < court.length; i++) {
    edge(k, court[i], court[(i + 1) % court.length], (w) => {
      cornice(k, w, i <= 2, i <= 2 ? 12.6 : i === 10 ? andrewsHead : crossingHead)
      if ((i >= 3 && i <= 5) || i === 8) k.box(0, 4.426, -0.081, w, 0.252, 0.24, soffit)
    })
  }
  edge(k, court[0], court[1], (w) => {
    pier(k, 0, w, true)
    blade(k, 'JOHN LEWIS', w - 0.06)
  })
  for (const i of [1, 2]) edge(k, court[i], court[i + 1], (w) => k.later(() => johnLewis(k, w, i === 2, night)))
  k.later(() => rear(k))
  k.later(() => turn(k))
  k.later(() => galleries(k))
  k.later(() => escalatorBank(k, castleEscalator))
}
