import { buildingLevel } from '../foundations'
import type { Kit } from '../kit'
import { fisher } from './plan'
import { churchWindow, gates, fisherScreen, streetHead as head } from './portals'

// Keep the painted surrounds with the Lion Yard building detail.
// Only the shared masonry cuts are needed before the district loads.
const sides = [-1, 1]
const white = 'plaster:#f3f2eb'
const steel = 'metal:#b5aea4'
const frame = 'metal:#3a3431'
const lamp = '!#fff4d5'
const granite = 'portland:#c3c1bd'

// The window of unit 34 turns the corner towards the church before
// the splayed wall. Estimate the shoe shelves behind its three panes.
// https://democracy.cambridge.gov.uk/documents/s11869/PTWP%20-%20report.pdf#page=10
function sportsWindow(k: Kit) {
  const dark = 'metal:#303136'
  k.box(0, 1.79, -0.424, 4.62, 4.01, 0.16, '#d4d1c7')
  for (const side of sides) k.box(side * 2.216, 1.71, -0.172, 0.093, 2.48, 0.473, dark)
  k.box(0, 0.122, -0.164, 4.525, 0.75, 0.49, dark)
  k.box(0, 3.375, -0.157, 4.53, 0.884, 0.5, dark)
  k.box(0, 2.92, -0.176, 4.41, 0.042, 0.182, lamp)
  k.box(0, 1.71, 0.028, 4.49, 2.446, 0.02, 'plateGlass:#bbd5dd')
  for (const i of [-3, -1, 1, 3]) k.box(i * 0.74, 1.71, 0.039, 0.055, 2.45, 0.068, steel)
  const shoes = ['#bb2d2a', '#203c6d', '#36373c']
  for (let i = 0; i < 3; i++) {
    const y = 0.918 + i * 0.469
    k.box(0, y, -0.209, 4.41, 0.044, 0.276, '#f7f5ed')
    for (let j = 0; j < 3; j++) {
      const x = (j - 1) * 1.48,
        colour = shoes[(i + j) % 3]
      k.box(x, y + 0.05, -0.187, 0.406, 0.061, 0.155, '#fffaf1')
      k.box(x, y + 0.107, -0.187, 0.384, 0.066, 0.146, colour)
      k.box(x + 0.074, y + 0.154, -0.187, 0.214, 0.079, 0.14, colour, 0, 0, 0.19)
    }
  }
}

// The older grille at Church Walk has a bowed pair of rails, three
// inset solid panels and a shallow fan of struts above the verticals.
// https://www.geograph.org.uk/photo/7009260
// https://www.geograph.org.uk/photo/6025077
function grille(k: Kit, w: number) {
  const paint = '#fcfbf7'
  const r = w / 2
  const arch = (u: number) => 0.81 - 0.65 * u * u
  k.box(0, 0.055, 0.342, w, 0.11, 0.116, paint)
  k.box(0, 1.35, 0.284, w, 0.98, 0.037, '#d9d9d5')
  for (const y of [1.52, 2.47]) k.box(0, y, 0.338, w, 0.072, 0.101, paint)
  for (let i = -12; i <= 12; i++) {
    const x = (i * r) / 12,
      y = arch(i / 12)
    const wide = i % 4 === 0
    k.box(x, 1.258, 0.354, wide ? 0.066 : 0.028, 2.388, 0.054, paint)
    if (i === 12) continue
    const b = ((i + 1) * r) / 12,
      h = arch((i + 1) / 12)
    for (const lift of [0, 0.135]) {
      k.box(
        (x + b) / 2,
        lift + (y + h) / 2,
        0.396,
        Math.hypot(b - x, h - y) + 0.008,
        0.052,
        0.05,
        paint,
        0,
        0,
        Math.atan2(h - y, b - x)
      )
    }
    if (i < -9 || i > 8 || i === -5 || i === 4) continue
    k.tri([x, 0.09, 0.386], [b, 0.09, 0.386], [b, h, 0.386], paint)
    k.tri([x, 0.09, 0.386], [b, h, 0.386], [x, y, 0.386], paint)
  }
  for (const side of sides)
    for (let i = 0; i < 5; i++) {
      const span = 0.42 + i * 0.52
      k.box(
        (side * span) / 2,
        2.47 + span * 0.115,
        0.352,
        Math.hypot(span, span * 0.23),
        0.032,
        0.05,
        paint,
        0,
        0,
        -side * 0.226
      )
    }
  k.box(0, 2.763, 0.357, 0.05, 0.59, 0.054, paint)
}

// A later Petty Cury photograph shows the copper panel above the open
// mouth, two dark ribbons of windows and the broad white spandrels.
// https://fmx.co.uk/wp-content/uploads/Cambridge-Petty-Cury.pdf#page=6
function lionGate(k: Kit, w: number, h: number, petty: boolean) {
  const top = h - head
  for (const side of sides) {
    // The adjacent shop piers are asymmetric at the bend in Petty Cury.
    const width = petty ? (side > 0 ? 0.22 : 0.62) : 0.436
    const x = (side * (w + width)) / 2
    k.box(x, (h - 0.22) / 2, -0.106, width, h + 0.22, 0.362, granite)
    k.box(x, h - top / 2, 0.212, width, top, 0.442, granite)
    k.box(x, 0.013, -0.105, width + 0.02, 0.49, 0.376, '#503831')
    k.box(x, 0.13, 0.085, width + 0.018, 0.012, 0.01, '#927e71')
    k.box(side * (w / 2 + 0.016), head / 2, -0.096, 0.045, head, 0.38, steel)
    if (side < 0) {
      k.box(x, 2.51, 0.083, 0.132, 0.26, 0.018, steel)
      k.box(x, 2.25, 0.083, 0.15, 0.213, 0.018, '#eab72a')
      k.tri([x - 0.058, 2.242, 0.094], [x + 0.058, 2.242, 0.094], [x, 2.345, 0.094], '#322c29')
    }
  }
  k.at(0, head, 0, 0, () => {
    k.box(0, 0.134, 0.048, w, 0.162, 0.659, frame)
    k.box(0, 0.049, 0.037, w - 0.09, 0.044, 0.551, white)
    for (const side of sides) k.cyl(side * w * 0.185, 0.017, 0.257, 0.084, 0.084, 0.033, lamp)
    k.box(0, top / 2, 0.134, w, top, 0.116, 'glass:#554c4b')
    for (let i = -3; i <= 3; i++) k.box((i * w) / 7, top / 2, 0.217, 0.042, top, 0.069, frame)
    const first = petty ? 3.25 : 3.05
    k.box(0, first + 0.42, 0.292, w, 0.846, 0.39, white)
    k.box(0, first + 1.236, 0.374, w + 0.044, 0.621, 0.491, white)
    k.box(0, top - 0.29, 0.267, w, 0.58, 0.421, white)
    if (!petty) return grille(k, w)
    k.box(0, 0.213, 0.366, w, 0.336, 0.115, steel)
    k.box(0, 1.09, 0.327, w, 1.423, 0.246, '#c18b67')
    const style = { border: false, raised: true, height: 1.09 }
    k.sign(0, 1.454, 0.459, 1.62, 0.329, 'Welcome to', 'transparent', '#fff9ed', 0, style)
    k.sign(0, 0.943, 0.46, 3.01, 0.615, 'Lion Yard', 'transparent', '#fff9ed', 0, style)
  })
}

// The north lift exit turns the corner by the cycle stands. Its brick
// reveals and metal-lined ceiling are estimates from the access survey.
const stock = 'stock:#ffe0ac'
function northGate(k: Kit, w: number) {
  for (const side of sides) {
    const x = side * (w / 2 + 0.13)
    k.box(x, 1.96, -0.095, 0.26, 4.324, 0.357, stock)
    k.box(x, 0.053, -0.093, 0.273, 0.525, 0.373, 'stone:#a69888')
    k.box(side * (w / 2 + 0.018), head / 2, -0.073, 0.06, head, 0.324, frame)
    k.cyl(side * 0.786, head + 0.014, 0.175, 0.077, 0.077, 0.027, lamp)
  }
  k.box(0, head + 0.239, 0, w + 0.75, 0.431, 0.535, stock)
  k.box(0, head + 0.098, 0.006, w + 0.113, 0.155, 0.574, steel)
  k.box(0, head + 0.444, 0.019, w + 0.831, 0.076, 0.592, 'stone:#cdc0ad')
}

// The silver screen stands clear of four tall dark panes. The old pink
// lettering is absent in the January 2025 view. Keep the street plates.
// https://www.geograph.org.uk/photo/7965662
// https://www.geograph.org.uk/photo/6484144
function fisherSquare(k: Kit, w: number, h: number) {
  const middle = fisherScreen.middle
  const left = middle - fisher[4][0],
    right = middle - fisher[3][0]
  for (const side of sides) {
    const jamb = side < 0 ? left : right
    const width = w / 2 - side * jamb
    const mid = jamb + (side * width) / 2
    // The wider return is in shadow behind a low course of brickwork.
    const recess = side < 0 ? 0 : 0.37
    k.box(mid, 1.767, -0.031 - recess, width + 0.056, 3.96, 0.21, side < 0 ? stock : 'stock:#ddb58d')
    k.box(mid, 0.061, -0.23, width, 0.55, 0.625, 'stock:#e5be92')
    k.box(jamb + 0.045 * side, head / 2, -0.232, 0.114, head, 0.577, frame)
    const edge = side * (w / 2 - 0.21)
    k.box(edge, (h - 0.24) / 2, -0.235, 0.476, h + 0.24, 0.639, stock)
    k.box(edge, head + 0.624, 0.091, 0.456, 0.122, 0.02, '#ede7d4')
    k.sign(edge, head + 0.624, 0.108, 0.443, 0.104, 'LION YARD', 'transparent', '#2a3131', 0, {
      border: false,
      font: 'Arial',
      height: 0.75,
    })
  }
  const screen = w - 0.93
  k.box(0, head + 0.309, -0.074, screen + 0.048, 0.545, 0.837, white)
  for (let i = -2; i <= 2; i++) k.cyl(i * 1.08, head + 0.025, 0.135, 0.064, 0.064, 0.047, lamp)
  const low = head + 0.568,
    height = h - low - 0.34
  k.box(0, low + height / 2, 0.14, screen, height, 0.095, 'glass:#2e3941')
  for (let i = -2; i <= 2; i++) k.box((i * screen) / 4, low + height / 2, 0.29, 0.04, height, 0.242, frame)
  for (let i = 0; i < 34; i++)
    k.box(0, low + (height * (i + 0.5)) / 34, 0.39, screen, 0.032, 0.21, 'metal:#c4cacf', 0.23)
  k.box(0, h - 0.18, 0.253, screen + 0.092, 0.375, 0.542, 'metal:#7a8186')
}

export function lionPortals(k: Kit, eaves: number) {
  const level = buildingLevel('w40937938')
  function place({ x, z, y, yaw, w }: typeof gates.churchWalk, paint: (k: Kit, w: number, h: number) => void) {
    const step = y - level
    k.at(x, step, z, yaw, () => paint(k, w, eaves - step))
  }
  place(gates.pettyCury, (k, w, h) => lionGate(k, w, h, true))
  place(gates.churchWalk, (k, w, h) => lionGate(k, w, h, false))
  place(churchWindow, sportsWindow)
  place(fisherScreen, fisherSquare)
  place(gates.arcadeFisher, northGate)
}
