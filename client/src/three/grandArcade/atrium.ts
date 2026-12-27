import type { Vec2 } from '../../geo'
import { mannequin } from '../blocks/shopDisplays'
import type { Kit } from '../kit'
import { escalator } from './courtFixtures'
import { mallDisplay } from './mallDisplays'
import { galleryRail } from './mallGallery'
import { shopWindow } from './mallShops'
import { court, south } from './plan'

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
const deck = 5.12,
  upper = 10.08,
  eaves = 16.32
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
function cornice(k: Kit, w: number, solid: boolean) {
  k.box(0, 13.55, 0, w + 0.025, 1.9, 0.12, buff)
  k.box(0, 14.48, 0.077, w, 0.117, 0.213, 'portland:#e6bf8b')
  k.box(0, (14.5 + eaves) / 2, -0.029, w + 0.025, eaves - 14.45, 0.11, solid ? '#8295ab' : rail)
  if (!solid) for (let j = 1; j < 9; j++) k.box(0, 14.5 + j * 0.2, 0.083, w, 0.043, 0.154, '#95a0ac', 0.27)
  const n = Math.ceil(w / 2.25)
  for (let i = 0; i <= n; i++)
    k.box(w * (i / n - 0.5), 15.4, 0.137, solid ? 0.101 : 0.24, 1.77, 0.125, '#758598')
  k.box(0, eaves - 0.081, 0.085, w + 0.08, 0.182, 0.29, rail)
}

function pier(k: Kit, x: number, width: number) {
  k.box(x, 0.42, -0.301, width, 0.84, 0.739, foot)
  k.box(x, 6.755, -0.302, width, 11.83, 0.724, buff)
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

// Upper galleries, with lit recesses on the first floor and slotted
// acoustic panels over the second. Shop depths stop short of the shell.
function gallery(k: Kit, w: number, shop: 'timber' | 'coffee' | 'glass' | 'landing' | 'side') {
  const depth = shop === 'timber' ? 2.25 : 2.8
  const displayScreens = shop !== 'landing' && shop !== 'side'
  for (const y of [deck, upper]) {
    k.box(0, y - 0.285, -depth / 2, w, 0.57, depth, soffit)
    if (displayScreens) galleryRail(k, w - 0.72, y)
  }
  for (const side of [-1, 1]) k.box(side * (w / 2 - 0.046), 8.58, -depth / 2, 0.092, 8.14, depth, buff)
  k.box(0, 12.59, -depth / 2, w, 0.18, depth, buff)
  k.box(0, 8.59, -depth + 0.048, w, 8.14, 0.096, '#81583f')
  const n = Math.ceil(w / 1.59),
    pitch = w / n
  for (let i = 0; i < n; i++) {
    const x = (i + 0.5) * pitch - w / 2
    if (!displayScreens)
      panel(k, x, 10.16, -depth + 0.12, pitch - 0.108, 2.14, 'perforated:#9da9ae', 0.87, 1.31)
    else {
      panel(k, x, 11.43, -0.08, pitch - 0.042, 1.12, 'perforated:#a8b8c5', 0.93, 1.48)
      k.box(x - pitch / 2, 11.99, -0.05, 0.062, 1.22, 0.185, '#dbac73')
    }
    if (shop === 'timber') continue
    const white = shop === 'landing'
    const tint = white ? '#f7e1c0' : i % 3 ? 'glass:#a3b3b6' : 'glass:#75685d'
    panel(k, x, deck, -depth + 0.12, pitch - 0.058, 4.39, tint, 0.69, 1.34)
    panel(k, x, 5.43, -depth + 0.17, pitch - 0.19, 0.73, white ? '#e5cfbd' : i % 2 ? '#46352c' : '#965e43')
    if (white) {
      for (let j = -1; j <= 1; j++)
        panel(k, x + j * 0.372, 6.2, -depth + 0.21, 0.329, 0.72 + j * 0.139, j % 2 ? '#af9f91' : '#fdf7ed')
    }
    k.box(x, 8.66, -depth + 0.28, pitch - 0.19, 0.038, 0.043, lamp)
  }
  if (displayScreens) k.box(0, 11.41, -0.038, w, 0.078, 0.19, '#dbac73')
  if (shop === 'timber') {
    const wood = '#814b37'
    k.box(0, 6.35, -0.52, w - 0.29, 2.43, 0.28, wood)
    for (let j = -17; j <= 17; j++) {
      const h = 2.75 + 0.23 * Math.cos(j * 3.9) + 0.51 * Math.sin(j * 1.63)
      k.box((j * (w - 0.77)) / 34, deck + h / 2, -0.31, 0.112, h, 0.19, j % 3 ? '#996048' : '#623e33')
    }
    k.sign(0, 7.19, -0.193, 6.59, 0.54, 'STARBUCKS COFFEE', 'transparent', '#fffaf2', 0, {
      font: 'Arial',
      weight: 800,
      tracking: 0.064,
    })
  }
  if (shop === 'coffee') {
    for (const side of [-1, 1]) {
      k.box(side * 2.22, 5.86, -1.21, 1.62, 0.074, 0.69, '#cf965a')
      for (const u of [-0.54, 0.54]) k.box(side * 2.22 + u, 5.5, -1.21, 0.12, 0.72, 0.12, rail)
    }
  }
}

// Pale slab edges, lit stock and the reflected diamond grid all sit behind
// a single glazed skin. The side unit is shallower than the entrance bay.
// https://www.novaloca.com/propertydocuments/34_191A3U00_5c8e7b6f-c8bb-4243-bff6-ddfa1d23fbe7.pdf#page=2
function johnLewis(k: Kit, width: number, entrance: boolean, night: boolean) {
  const w = width - 0.78,
    panes = entrance ? 5 : 4,
    pitch = w / panes
  const ivory = '#fff4dc',
    graphite = 'metal:#30393a'
  for (const side of [-1, 1]) {
    pier(k, (side * (width - 0.39)) / 2, 0.39)
    k.box((side * w) / 2, 6.31, -0.51, 0.11, 12.62, 1.04, buff)
    k.box(side * (w / 2 + 0.09), 6.31, -0.011, 0.081, 12.62, 0.184, 'portland:#dfb57f')
  }
  // A deeper pocket fits behind the central glass doors. Keep the stock
  // at the sides so the gates and the recessed entrance remain visible.
  const portal = 3 * pitch,
    clear = portal - 1.81
  if (entrance) {
    const cheek = (w - clear) / 2
    panel(k, 0, 3.18, -1.02, w, 9.47, '#ceb991', 0.98, 1.52)
    panel(k, 0, 0, -2.74, clear, 3.19, '#b19576', 0.58, 1.42)
    k.box(0, 0.012, -1.88, clear, 0.024, 1.72, ivory)
    k.box(0, 3.18, -1.86, clear, 0.098, 1.81, ivory)
    for (const side of [-1, 1]) {
      panel(k, (side * (clear + cheek)) / 2, 0, -1.02, cheek, 3.18, '#ceb991')
      k.box(side * (clear / 2 + 0.012), 1.59, -1.87, 0.056, 3.18, 1.76, '#c59e78')
      k.box(side * 1.37, 3.103, -1.84, 2.43, 0.062, 0.068, lamp)
    }
  } else panel(k, 0, 0, -1.02, w, 12.65, '#ceb991', 0.76, 1.52)
  k.box(0, 0.012, -0.51, w, 0.024, 1.02, ivory)
  k.box(0, 12.59, -0.51, w, 0.079, 1.04, buff)
  for (const y of [4.94, 9.77, 12.55]) {
    k.box(0, y - 0.19, -0.66, w, 0.38, 0.76, ivory)
    k.box(0, y - 0.416, -0.64, w - 0.14, 0.037, 0.065, lamp)
  }
  for (let j = 0; j < panes; j++) {
    const x = (j + 0.5 - panes / 2) * pitch
    const display = !entrance || j === 0 || j === panes - 1
    if (display) {
      const tint = ['#4e4844', '#825648', '#bd9271', '#505767'][j % 4]
      panel(k, x, 0.04, -0.972, pitch - 0.11, 3.78, tint, 0.57, 1.51)
      k.box(x, 0.204, -0.52, pitch - 0.22, 0.37, 0.71, '#e7ceab')
      k.box(x, 2.79, -0.43, pitch - 0.36, 0.047, 0.059, lamp)
      if (j % 2 || (!j && entrance)) {
        const fabric = j === 3 ? '#dcb96c' : j ? '#b3534c' : '#32626f'
        k.at(x, 0, -0.726, 0, () => mannequin(k, 0, fabric, j === 1, 0.389))
        for (const side of [-1, 1]) k.box(x + side * 0.721, 1.48, -0.911, 0.035, 2.19, 0.027, lamp)
      } else {
        // Backlit shelves on the approach from St Andrew's Street.
        for (let n = 0; n < 3; n++) {
          const y = 0.62 + 0.581 * n
          k.box(x, y, -0.61, 1.41, 0.05, 0.45, ivory)
          const finishes = ['#c28d52', '#f6debf', '#966050', '#6f9695', '#39576d']
          for (let i = -1; i <= 1; i++) {
            const h = 0.257 + ((i + 1 + n + j) % 3) * 0.052
            const mid = x + i * 0.415
            k.box(mid, y + h / 2 + 0.025, -0.55, 0.303, h, 0.21, finishes[(i + 1 + n + j) % finishes.length])
            k.box(mid, y + h + 0.025, -0.55, 0.316, 0.034, 0.227, ivory)
          }
        }
      }
    } else if (j !== 2) {
      const u = (j - 2) * (clear / 2 - 0.853)
      k.box(u, 0.49, -1.49, 1.589, 0.93, 0.569, '#efdebc')
      k.box(u, 0.99, -1.49, 1.629, 0.07, 0.609, '#594644')
      panel(k, u, 0.16, -2.716, 1.629, 2.44, j === 1 ? '#474a57' : '#795843')
      for (const y of [0.64, 1.13, 1.62, 2.11]) {
        k.box(u, y, -2.49, 1.588, 0.036, 0.376, ivory)
        for (let r = -2; r <= 2; r++)
          panel(
            k,
            u + r * 0.281,
            y + 0.02,
            -2.369,
            0.184,
            0.249 + (r % 3) * 0.048,
            (r + j) % 3 ? '#dfa373' : '#fcf5e4'
          )
      }
      k.box(u, 2.53, -2.48, 1.6, 0.067, 0.38, lamp)
      k.box(u, 1.16, -1.41, 0.74, 0.279, 0.284, j === 1 ? '#41535e' : '#d8b078')
    } else {
      panel(k, 0, 0, -2.71, 2.45, 2.6, 'glass:#69564d', 0.42, 1.68)
      k.box(0, 2.637, -2.655, 2.47, 0.082, 0.091, lamp)
    }
    panel(k, x, 4.94, -0.973, pitch - 0.089, 3.73, j % 3 ? '#796250' : '#53555d', 0.65, 1.82)
    k.box(x, 7.29, -0.648, pitch - 0.371, 0.059, 0.053, lamp)
    const fabrics = ['#9a543a', '#533d41', '#f6e5c1', '#c99258', '#40564d']
    for (let i = -2; i <= 2; i++) {
      const u = x + i * 0.319
      const h = 0.97 + 0.08 * ((i + j + 2) % 4)
      const tint = fabrics[(i + j + 2) % fabrics.length]
      panel(k, u, 6.37 - h, -0.801, 0.292, h, tint, 0.83, 1.14)
      k.tri([u - 0.146, 6.37, -0.801], [u + 0.146, 6.37, -0.801], [u, 6.5, -0.729], tint)
    }
    k.box(x, 5.883, -0.235, pitch, 0.046, 0.031, graphite)
    const start = entrance && (j === 2 || j === 3) ? 4.62 : 0
    if (j) k.box(x - pitch / 2, (12.64 + start) / 2, -0.021, 0.076, 12.64 - start, 0.129, graphite)
    if (display) k.box(x, 1.59, -0.014, pitch - 0.022, 3.18, 0.011, pane)
  }
  const sky = night ? 'glass:#37465c' : 'glass:#a4b8b7'
  panel(k, 0, 9.65, -0.187, w, 2.96, sky, 0.84, 1.24)
  for (let j = 0; j < panes; j++) {
    for (const side of [-1, 1]) {
      const x = (j + 0.5 - panes / 2) * pitch
      const a = x - (side * pitch) / 2,
        b = x + (side * pitch) / 2
      k.tri([a, 9.66, -0.15], [b, 12.54, -0.15], [a, 9.72, -0.15], '#637881')
      k.tri([b, 12.54, -0.15], [b, 12.6, -0.15], [a, 9.72, -0.15], '#637881')
    }
  }
  k.box(0, 7.89, -0.012, w, 9.42, 0.012, pane)
  for (const y of [3.18, 4.64, 6.68, 8.72, 10.76, 12.58]) k.box(0, y, 0.016, w, 0.041, 0.071, graphite)
  if (!entrance) return
  // The illuminated portal is framed by a pair of white cheeks.
  for (const side of [-1, 1]) {
    k.box((side * (portal - 0.91)) / 2, 1.59, 0.011, 0.91, 3.18, 0.094, '!#fff8ec')
    for (const t of [0.2, 0.43]) {
      const x = side * clear * t
      k.box(x, 0.67, -0.286, 0.076, 1.34, 0.323, silver)
      k.box(x, 0.064, -0.286, 0.143, 0.128, 0.443, graphite)
    }
  }
  k.box(0, 1.59, -0.017, clear, 3.18, 0.01, pane)
  for (let i = -2; i <= 2; i++) k.box((i * clear) / 4, 1.59, -0.005, 0.038, 3.18, 0.049, silver)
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
  k.box(pitch, 7.71, -0.153, pitch - 0.179, 1.81, 0.085, ivory)
  for (let j = 0; j < 3; j++) k.box(0.57 + 0.197 * j, 7.71, -0.153, 0.08, 1.81, 0.074, ivory)
  for (const [y, text] of [
    [7.99, 'JOHN'],
    [7.44, 'LEWIS'],
  ] as const)
    k.sign(pitch, y, -0.093, 2.15, 0.54, text, 'transparent', '#413f3a', 0, {
      font: 'Arial',
      tracking: 0.157,
      weight: 600,
    })
}

// The rounded jewellery windows turn back into the doorway. The recent
// turquoise fascia replaces the brown one in earlier views of the court.
// https://www.novaloca.com/propertydocuments/34_191A3U00_5c8e7b6f-c8bb-4243-bff6-ddfa1d23fbe7.pdf#page=4
function shop(k: Kit, width: number, kind: 'fraser' | 'martens') {
  const w = width - 0.72,
    jewellery = kind === 'fraser'
  const tint = jewellery ? '#fff1d9' : '#302f34',
    door = jewellery ? 1.14 : 1.17
  panel(k, 0, 0, -1, w, 4.31, tint, jewellery ? 0.94 : 0.65, jewellery ? 2.1 : 1.68)
  k.box(0, 0.01, -0.5, w, 0.02, 1, jewellery ? '#f2e8cf' : '#bd9162')
  k.box(0, 4.244, -0.5, w, 0.114, 1, tint)
  k.box(0, 3.16, -0.5, w, 0.033, 0.052, lamp)
  k.at(0, 0.02, 0, 0, () => mallDisplay(k, kind, w, door))
  const radius = jewellery ? 0.188 : 0
  for (const side of [-1, 1]) {
    pier(k, side * (width / 2 - 0.18), 0.36)
    k.box((side * w) / 2, 2.136, -0.5, 0.072, 4.272, 1, tint)
    const span = w / 2 - door - radius
    const mid = (side * (w - span)) / 2
    k.box(mid, 1.6, 0, span, 3.2, 0.012, pane)
    k.box(mid, 0.07, 0, span, 0.14, 0.071, jewellery ? foot : rail)
    if (jewellery) {
      const cabinet = w / 2 - door - 0.148
      k.box(side * (door + cabinet / 2), 0.973, -0.236, cabinet, 0.023, 0.017, lamp)
      k.box(mid, 3.141, -0.32, span, 0.039, 0.41, '#f6eee3')
      for (let i = -2; i <= 2; i++)
        k.cyl(mid + (i * span) / 5, 3.119, -0.267, 0.071, 0.071, 0.019, '!#fff9ed', 6)
      for (let j = 0; j < 4; j++) {
        const a = ((j + 0.5) * Math.PI) / 8
        const x = side * (door + radius * (1 - Math.sin(a))),
          z = radius * (Math.cos(a) - 1)
        k.box(x, 1.6, z, 0.076, 3.2, 0.012, pane, 0, -side * a)
        k.box(x, 0.07, z, 0.076, 0.14, 0.071, foot, 0, -side * a)
      }
    }
    k.box(side * door, 1.58, -radius, 0.041, 3.16, 0.074, silver)
    k.box(side * 0.09, 1.18, 0.046 - radius, 0.031, 0.71, 0.035, silver)
  }
  k.box(0, 1.58, -radius, 2 * door, 3.16, 0.013, pane)
  k.box(0, 1.58, -radius, 0.019, 3.16, 0.037, silver)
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

// The ground-floor seating and escalators share this frame. Leave a full
// 3.60 m slot through the first slab for the tread and the two handrails.
function landing(k: Kit) {
  k.at(escalator.x, 0, -escalator.s, escalator.yaw, () => {
    // The back of the soffit follows the shop line, skew to the treads.
    const back = (x: number) => 7.04 + ((x + 6.98) * 0.44) / 10.69
    function slab(l: number, r: number, front: number, y: number, open = false) {
      const x = (l + r) / 2
      k.box(x, y - 0.2, (front + 7.53) / 2, r - l, 0.39, 7.53 - front, soffit)
      k.box(x, y - 0.48, front, r - l, 0.18, 0.078, soffit)
      k.convexGround(
        [
          [l, front],
          [r, front],
          [r, back(r)],
          [l, back(l)],
        ],
        y - 0.57,
        soffit
      )
      if (!open) k.at(x, 0, front, Math.PI, () => galleryRail(k, r - l, y))
    }
    slab(-5.47, -1.8, 3.3, deck)
    slab(1.8, 3.72, 2.67, deck)
    slab(-1.8, 1.8, 6.4, deck, true)
    slab(-5.47, 3.72, 3.3, upper)
    for (const y of [deck, upper]) {
      k.convexGround(
        [
          [-6.98, 7.04],
          [-5.47, 3.3],
          [-5.47, back(-5.47)],
        ],
        y - 0.57,
        soffit
      )
      k.at(-6.22, 0, 5.17, -1.955, () => galleryRail(k, 4.04, y))
    }
    k.box(-5.08, 0.42, 3.73, 0.78, 0.84, 0.78, foot)
    k.box(-5.08, 5.18, 3.73, 0.78, 8.68, 0.78, buff)
    k.at(-5.08, 0, 3.34, Math.PI, () => blade(k, 'THE WHITE COMPANY', 0.672))
    for (let j = -3; j <= 3; j++) {
      const x = -0.83 + 1.26 * j
      k.cyl(x, 9.503, 4.89, 0.084, 0.084, 0.023, lamp, 6)
    }
    k.box(-0.38, 8.66, 9.195, 6.23, 0.68, 0.11, '#fffcf5')
    k.sign(-0.38, 8.66, 9.122, 4.31, 0.412, 'THE WHITE COMPANY', 'transparent', '#322d28', Math.PI, {
      font: 'Arial',
      tracking: 0.09,
    })
  })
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
    gallery(k, w, 'timber')
    for (const s of [-1, 1]) pier(k, s * (w / 2 - 0.18), 0.36)
  })
  edge(k, lifts, boots, (w) => {
    gallery(k, w, 'coffee')
    shop(k, w, 'fraser')
  })
  edge(k, boots, right, (w) => {
    gallery(k, w, 'glass')
    shop(k, w, 'martens')
  })
}

function turn(k: Kit) {
  const [, , , , , , , near, corner, back, door] = court
  edge(k, near, corner, (w) => pier(k, 0, w))
  edge(k, corner, back, (w) => {
    gallery(k, w, 'side')
    const start = -w / 2
    for (const y of [deck, upper]) {
      const span = (y === deck ? 9.32 : 10.34) - 1.2
      k.at(start + 1.2 + span / 2, 0, 0, 0, () => galleryRail(k, span, y))
    }
    pier(k, start + 0.6, 1.2)
    k.at(start + 5.26, 0, 0, 0, () => shopWindow(k, 'sunglass', 8.12))
    pier(k, start + 9.54, 0.44)
    k.box(start + 5.26, 4.286, -0.046, 8.12, 0.096, 0.124, buff)
    k.box(start + 12.11, 2.28, -0.11, 4.83, 4.56, 0.13, buff)
  })
  edge(k, back, door, (w) => {
    k.box(0, 2.28, -0.123, w, 4.56, 0.264, buff)
    k.box(0, 0.42, -0.065, w, 0.84, 0.185, foot)
    gallery(k, w, 'landing')
  })
  landing(k)
}

export function atrium(k: Kit, night = false, rain = false) {
  k.later(() => vault(k, night ? '!#263753' : rain ? '!#b9cbd5' : '!#b3d6f6'))
  for (let i = 0; i < court.length; i++) {
    edge(k, court[i], court[(i + 1) % court.length], (w) => {
      cornice(k, w, i <= 2)
      if ((i >= 3 && i <= 5) || i === 8) k.box(0, 4.426, -0.081, w, 0.252, 0.24, soffit)
    })
  }
  edge(k, court[0], court[1], (w) => {
    pier(k, 0, w)
    blade(k, 'JOHN LEWIS', w - 0.06)
  })
  for (const i of [1, 2]) edge(k, court[i], court[i + 1], (w) => k.later(() => johnLewis(k, w, i === 2, night)))
  k.later(() => rear(k))
  k.later(() => turn(k))
}
