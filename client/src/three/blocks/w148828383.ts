import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { deck, onEdge, pane, pierced, lining, type Hole } from '../regional/regentRoad'
import { length } from '../streetPlan'
import { counter, lining as room, shelves } from './displayJoinery'
import type { BuildingDetail } from './types'

// Janus House, 1964 to 1966 by Fitzroy Robinson, reclad in 2012. Panels, fins,
// shopfronts and the glazed top: geograph.org.uk/photo/7061696 (2021) and
// 7135391 (April 2022), history: cambridge2000.com/cambridge2000/html/0010/
// PA042658.html. Heights: 1 m survey of the Environment Agency. The rear, the
// podium and individual window divisions are estimates. The April 2025
// letting particulars show two retail bays either side of the offices.
// https://s3-eu-west-1.amazonaws.com/agents-society-assets-files/83b7f96297bcf65c7f75d64cb2088fd9-50-st-andrews-street-april-2025.pdf
const panel = 'matte:#e6e7e7',
  fin = 'matte:#3e434a',
  rail = 'matte:#8f9599',
  dark = 'matte:#2b2e32',
  render = 'plaster:#d9d7d3',
  glass = 'glass:#33414a',
  felt = 'matte:#75777a'
const foot = -0.6,
  shop = 4,
  top = 13,
  band = 11.9,
  loft = 16
// Fascia and door position of each bay, from north to south
const bays: [fascia: string, door: number][] = [
  ['matte:#efeee7', 3.6],
  ['matte:#efeee7', 0.9],
  ['matte:#2f3337', 3.4],
  ['matte:#343638', 1.7],
  ['matte:#343638', 3.5],
]
const turquoise = '#177e98'
const orange = '#ec8029'
const clear = 'plateGlass:#a1b7be'

// The sawtooth runs back between bays. Fit each section to its own
// survey edge to avoid carrying a window or cabinet into a neighbour.
function salesFloor(k: Kit, w: number, i: number) {
  const beauty = i < 2
  const checkout = i === 1 || i === 3
  const label = ['Hair care', 'Fragrance', '', 'Meal deal', 'Fresh food'][i]
  const stock = [
    ['#2b8097', '#f1ebd7', '#e9b1b0', '#405cb1', '#7c5189'],
    ['#e1b18c', '#282d53', '#c1a1b4', '#b86348'],
    [],
    ['#bd5c39', '#eae2cc', '#839d5c', '#b38142'],
    ['#7a9848', '#bc5542', '#9cbc7a', '#e1a949'],
  ][i]
  const colour = beauty ? turquoise : '#503546'
  room(k, w - 0.613, 2.97, 4.363, beauty ? '#ecedeb' : '#d9cbb8', beauty ? '#b1ae9d' : '#ad9889')
  k.at(0, 0, -4.129, 0, () => shelves(k, w - 1.041, beauty ? '#e6e7e4' : '#413d3f', stock, 4))
  k.sign(0, 2.324, -4.016, 2.73, 0.367, label, colour, '#fffbe3')
  if (checkout) {
    k.at(0.655, 0, -1.756, 0, () => counter(k, 2.482, beauty ? '#e6e5df' : '#494447', dark))
    k.box(0.655, 0.732, -1.432, 2.437, 0.124, 0.021, beauty ? '#b82a39' : orange)
    // Stack of hand baskets beside the till.
    for (let j = 0; j < 7; j++)
      k.box(-1.53, 0.047 + 0.09 * j, -1.596, 0.598, 0.079, 0.458, beauty ? turquoise : orange)
    k.box(-1.53, 0.637, -1.596, 0.498, 0.037, 0.364, dark)
  } else if (beauty) {
    // Shampoo bottles with contrasting caps above a red ticket strip.
    k.box(-0.724, 0.334, -1.007, 1.921, 0.668, 0.727, '#f1e8dc')
    for (let j = 0; j < 2; j++) {
      const y = 0.686 + j * 0.391
      k.box(-0.724, y, -1.007, 1.945, 0.048, 0.751, '#d54143')
      for (let n = 0; n < 9; n++) {
        const x = -1.524 + 0.2 * n
        k.cyl(x, y + 0.158, -0.827, 0.065, 0.076, 0.269, stock[Math.floor(n / 3) + j], 7)
        k.cyl(x, y + 0.309, -0.827, 0.043, 0.043, 0.043, '#deb94a', 7)
        k.box(x, y + 0.152, -0.758, 0.089, 0.107, 0.013, '#f4ecda')
      }
    }
    for (const x of [-1.628, 0.18]) k.box(x, 0.853, -1.302, 0.056, 0.418, 0.069, dark)
  } else {
    // Sloping wooden crates of fruit beside the grocery entrance.
    k.box(-0.774, 0.292, -1.451, 1.963, 0.584, 1.257, '#503e2b')
    for (let j = 0; j < 3; j++) {
      const y = 0.631 + 0.185 * j
      const z = -1.011 - j * 0.433
      k.box(-0.774, y, z, 2.001, 0.113 + j * 0.37, 0.419, '#865131')
      const top = y + 0.057 + j * 0.185
      k.box(-0.774, top + 0.041, z + 0.202, 2.021, 0.109, 0.041, '#bc8b57')
      for (let n = 0; n < 10; n++) {
        const x = -1.628 + n * 0.188
        k.ball(x, top + 0.084, z, 0.092, 0.092, 0.086, ['#c54927', '#87a44b', '#ef962f'][j])
      }
    }
    // Self-checkout screen and bagging platform.
    k.box(1.468, 0.453, -2.127, 0.782, 0.906, 0.534, '#605963')
    k.box(1.468, 0.926, -2.127, 0.811, 0.063, 0.578, rail)
    k.box(1.468, 1.148, -2.212, 0.386, 0.383, 0.115, dark, -0.143)
    k.box(1.468, 1.17, -2.132, 0.307, 0.244, 0.027, '#9db9b8', -0.143)
  }
}

/** One tooth of the street front, white on the left and finned glass on the right. */
function tooth(k: Kit, w: number, i: number) {
  // White panels with dark joints that step from bay to bay
  const joints = [shop + 0.12, 6.9 + (i % 2) * 0.35, 9.9 - (i % 2) * 0.3, band - 0.05]
  k.box(0.9, (shop + top) / 2, -0.12, 1.8, top - shop, 0.24, dark)
  for (let j = 1; j < joints.length; j++) {
    const [y, Y] = [joints[j - 1] + 0.03, joints[j] - 0.03]
    k.box(0.88, (y + Y) / 2, 0.05, 1.68, Y - y, 0.16, panel)
  }
  k.box(w / 2, (band + top) / 2 + 0.1, -0.02, w, top - band + 0.2, 0.3, panel)
  k.at(0, 0, -0.16, 0, () => pierced(k, [1.75, w], [shop, band], [], glass))
  for (const y of [7, 10]) {
    k.box((w + 1.8) / 2, y, -0.1, w - 1.8, 0.5, 0.1, fin)
    k.box((w + 1.8) / 2, y + 0.28, -0.02, w - 1.8, 0.07, 0.22, rail)
  }
  const n = 4
  for (let j = 0; j < n; j++) {
    const x = 1.95 + (j * (w - 2.1)) / (n - 1)
    k.box(x, (shop + band) / 2, 0.06, 0.13, band - shop, 0.46, fin)
    k.box(x - 0.075, (shop + band) / 2, 0.06, 0.02, band - shop, 0.42, rail)
  }
  k.box(w / 2, shop - 0.04, 0.02, w + 0.02, 0.22, 0.4, dark)

  const [fascia, door] = bays[i]
  const office = i === 2
  if (office) k.box(w / 2, (foot + 3) / 2, -0.6, w, 3 - foot, 0.1, 'matte:#514f4c')
  else k.at(w / 2, 0.028, -0.055, 0, () => salesFloor(k, w, i))
  for (const x of [0.2, w - 0.2]) k.box(x, (foot + 3) / 2, -0.25, 0.4, 3 - foot, 0.6, dark)
  k.box(w / 2, 3.44, -0.02, w, 0.9, 0.24, fascia)
  const lettering = { font: 'Arial,sans-serif', weight: 700, border: false }
  if (i < 2) {
    k.sign(w / 2, 3.48, 0.111, 2.842, 0.672, 'savers', 'transparent', turquoise, 0, lettering)
    k.box(w / 2, 3.165, 0.11, 1.76, 0.038, 0.02, '#ba4243')
  } else if (i === 4) {
    k.sign(w * 0.382, 3.44, 0.111, w * 0.687, 0.643, 'Sainsbury’s', 'transparent', orange, 0, lettering)
    k.sign(w * 0.847, 3.44, 0.111, w * 0.217, 0.625, 'Local', 'transparent', '#fcf2de', 0, lettering)
  }
  if (i === 4) {
    // N Chadwick, 5 June 2021. The cash machine is immediately right of
    // the door, inset in the end panel beneath a small projecting sign.
    const x = w - 0.489
    k.box(x, 1.352, 0.064, 0.743, 2.422, 0.095, '#b95025')
    k.sign(x, 2.124, 0.128, 0.661, 0.244, 'Cash machine', '#f8f2db', dark)
    k.box(x, 1.358, 0.145, 0.651, 0.887, 0.116, dark)
    k.box(x, 1.493, 0.21, 0.523, 0.456, 0.083, rail)
    k.box(x, 1.511, 0.258, 0.384, 0.274, 0.022, '#49616b')
    k.box(x, 1.199, 0.254, 0.507, 0.064, 0.173, rail, -0.293)
    k.box(x, 1.05, 0.207, 0.376, 0.047, 0.026, 'metal:#b9b7ac')
    k.box(x, 2.688, 0.419, 0.124, 0.541, 0.787, dark)
    for (const s of [-1, 1])
      k.at(x + 0.074 * s, 2.688, 0.419, (s * Math.PI) / 2, () =>
        k.sign(0, 0, 0, 0.711, 0.306, 'Local', 'transparent', orange, 0, lettering)
      )
  }
  // Ceiling from the board back over the doorway
  k.box(w / 2, 3.025, -0.38, w, 0.06, 0.54, dark)
  // Windows either side of a doorway that is set back behind them
  const spans: Vec2[] = [
    [0.4, door - 0.55],
    [door + 0.55, w - 0.4],
  ]
  spans.forEach(([l, r], j) => {
    if (r - l < 0.3) return
    k.box((l + r) / 2, (foot + 0.35) / 2, -0.12, r - l, 0.35 - foot, 0.2, dark)
    k.at(0, 0, -0.06, 0, () => pierced(k, [l, r], [0.35, 2.98], [], office ? 'glass:#5c6a70' : clear))
    for (const x of [l, (l + r) / 2, r]) k.box(x, 1.65, -0.03, 0.06, 2.7, 0.09, dark)
    // Retain the colour blocks of the photographed window graphics as
    // low bands so the sales areas can be seen through the glass.
    if (j && (i === 1 || i === 3)) {
      k.box((l + r) / 2, 0.721, -0.098, r - l, 0.744, 0.012, i === 1 ? turquoise : '#59445b')
      if (i === 1)
        k.sign((l + r) / 2, 0.724, -0.085, 2.83, 0.494, 'savers', 'transparent', '#fffcef', 0, lettering)
      else
        for (let n = 0; n < 5; n++)
          k.cyl(
            l + 0.352 + 0.516 * n,
            n % 2 ? 0.789 : 0.656,
            -0.084,
            0.215,
            0.215,
            0.016,
            ['#b66e31', '#c9a348', '#924439', '#6e8b44', '#d48236'][n],
            10,
            Math.PI / 2
          )
    }
    k.box((l + r) / 2, 2.6, -0.03, r - l, 0.05, 0.07, dark)
  })
  if (office) k.box(door, 1.4, -0.5, 1.1, 3.1, 0.06, 'glass:#4a565c')
  else {
    k.box(door, 1.504, -0.476, 1.1, 2.965, 0.012, clear)
    for (const s of [-1, 1]) k.box(door + 0.517 * s, 1.497, -0.261, 0.067, 2.994, 0.491, dark)
    k.box(door, 0.062, -0.469, 1.1, 0.124, 0.045, rail)
    k.box(door, 2.95, -0.465, 1.1, 0.084, 0.061, dark)
  }
  k.box(door, 2.3, -0.45, 1.1, 0.07, 0.06, dark)
  k.box(door + 0.36, 1.15, -0.43, 0.03, 0.7, 0.05, 'metal:#b6baba')
}

/** Side wall: white at the street corner, then dark glass between grey panels. */
function side(k: Kit, w: number, corner: 'left' | 'right', depth: number) {
  const [a, b] = corner === 'left' ? [1.8, depth - 0.6] : [w - depth + 0.6, w - 1.8]
  const holes = [4.9, 7.9, 10.75].map((y): Hole => ({ x: a, y, w: b - a, h: y > 10 ? 1.4 : 1.7 }))
  pierced(k, [w - (corner === 'left' ? w : depth), corner === 'left' ? depth : w], [foot, top], holes, fin)
  for (const hole of holes) {
    lining(k, hole, 0.12, fin)
    pane(k, hole, 0.12, fin, glass, 0.05)
    const n = Math.round(hole.w / 1.6)
    for (let i = 1; i < n; i++)
      k.box(hole.x + (i * hole.w) / n, hole.y + hole.h / 2, -0.078, 0.07, hole.h, 0.1, fin)
    k.box((a + b) / 2, hole.y - 0.65, 0.025, b - a, 0.9, 0.07, 'matte:#7d8388')
  }
  const x = corner === 'left' ? 0.88 : w - 0.88
  for (const [y, Y] of [
    [4.15, 7],
    [7.06, 9.9],
    [9.96, 13.2],
  ])
    k.box(x, (y + Y) / 2, 0.05, 1.74, Y - y, 0.14, panel)
  k.box((a + b) / 2, 12.75, 0.05, b - a + 0.1, 0.9, 0.12, panel)
}

const model: BuildingDetail = {
  id: 'w148828383',
  name: 'Janus House',
  view: [468, 155, 478.8, 152.7, 6.5],
  wall: panel,
  eaves: top,
  roofRise: 0,
  mass(k, site) {
    const p = site.points
    if (p.length !== 16) return false
    const edge = (i: number, paint: (w: number) => void) => onEdge(k, p[i], p[(i + 1) % 16], paint)
    for (const [i, e] of [15, 1, 3, 5, 7].entries()) edge(e, (w) => tooth(k, w, i))
    for (const e of [0, 2, 4, 6])
      edge(e, (w) => {
        k.box(w / 2, (shop + top) / 2 + 0.1, -0.06, w + 0.1, top - shop + 0.2, 0.2, panel)
        k.box(w / 2, (foot + shop) / 2, -0.1, w + 0.04, shop - foot, 0.2, dark)
      })
    edge(8, (w) => {
      side(k, w, 'left', w)
      // Empty black frame for a poster at the foot of the wall
      k.box(4.2, 1.7, 0.05, 2.6, 1.7, 0.1, dark)
      k.box(4.2, 1.7, 0.105, 2.35, 1.45, 0.01, 'matte:#6d7478')
    })
    edge(14, (w) => side(k, w, 'right', w))
    // Rear of the slab above the podium
    onEdge(k, p[9], p[14], (w) => {
      const holes = [4.95, 7.95, 10.8].map((y): Hole => ({ x: 0.8, y, w: w - 1.6, h: 1.5 }))
      pierced(k, [0, w], [4.2, top + 0.2], holes, render)
      for (const hole of holes) {
        lining(k, hole, 0.12, render)
        pane(k, hole, 0.12, fin, glass)
        for (let x = 2.6; x < w - 1; x += 1.8) k.box(x, hole.y + 0.75, -0.088, 0.07, 1.5, 0.08, fin)
      }
    })
    const slab = [p[15], ...p.slice(0, 10), p[14]]
    deck(k, slab, top + 0.02, felt)

    // The glazed top stands back from every side under a thin pale roof.
    const along: Vec2 = [(p[8][0] - p[15][0]) / 25.25, (p[8][1] - p[15][1]) / 25.25],
      into: Vec2 = [0.8, -0.6]
    const spot = (s: number, d: number): Vec2 => [
      p[15][0] + along[0] * s + into[0] * d,
      p[15][1] + along[1] * s + into[1] * d,
    ]
    const box = (s: number, S: number, d: number, D: number) => [spot(s, d), spot(S, d), spot(S, D), spot(s, D)]
    const walls = box(1.6, 23.4, 4.4, 12.4)
    walls.forEach((a, i) =>
      onEdge(k, a, walls[(i + 1) % 4], (w) => {
        pierced(k, [0, w], [top, loft - 0.3], [], 'glass:#3a4a55')
        const n = Math.round(w / 1.5)
        for (let j = 0; j <= n; j++) k.box((j * w) / n, 14.4, 0.03, 0.09, 2.8, 0.12, fin)
        k.box(w / 2, top + 0.2, 0.03, w, 0.4, 0.1, fin)
      })
    )
    const roof = box(0.9, 24.1, 3.6, 13.2)
    deck(k, roof, loft, felt)
    roof.forEach((a, i) =>
      onEdge(k, a, roof[(i + 1) % 4], (w) => {
        k.box(w / 2, loft - 0.12, -0.05, w + 0.04, 0.26, 0.14, 'matte:#c9cccd')
        k.box(w / 2, loft - 0.26, -0.55, w, 0.03, 1, 'matte:#b9bcbd')
      })
    )
    const guard = box(0.6, 24.4, 1.8, 14.6)
    guard.forEach((a, i) =>
      onEdge(k, a, guard[(i + 1) % 4], (w) => {
        for (const y of [0.6, 1.1]) k.box(w / 2, top + y, 0, w, 0.035, 0.035, 'metal:#9aa0a2')
        const n = Math.round(w / 2)
        for (let j = 0; j < n; j++) k.box((j * w) / n, top + 0.55, 0, 0.04, 1.1, 0.04, 'metal:#9aa0a2')
      })
    )

    // Podium behind, with high strip windows on the lane
    const podium = [p[9], p[10], p[11], p[12], p[13], p[14]]
    for (const e of [9, 10, 11, 12, 13])
      edge(e, (w) => {
        const holes: Hole[] = e === 9 || e === 11 ? [{ x: 1, y: 2.3, w: w - 2, h: 1 }] : []
        pierced(k, [0, w], [foot, 4.5], holes, render)
        for (const hole of holes) {
          lining(k, hole, 0.12, render)
          pane(k, hole, 0.12, fin, glass)
        }
        k.box(w / 2, 4.52, -0.1, w + 0.1, 0.08, 0.3, rail)
      })
    edge(9, () => {
      k.box(3.2, 1.05, 0.03, 2.4, 2.1, 0.08, 'matte:#5b6266')
      k.box(3.2, 1.05, 0.075, 0.03, 2.1, 0.01, dark)
    })
    deck(k, podium, 4.3, felt)
    if (length(p[15], p[8]) < 20) return false
    return true
  },
}
export default model
