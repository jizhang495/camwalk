import type { Kit } from '../kit'
import type { BuildingDetail } from './types'
import { elevation, pane } from './jesusNorthernGrounds'

// David Roberts' North Court, 1963–65. The building presents a different
// face to a walker going in each direction. Glass turns the projecting
// corner, then the solid balcony screens stop short of the next point.
// https://historicengland.org.uk/listing/the-list/list-entry/1126004
// https://www.design.upenn.edu/sites/default/files/uploads/From_Sentiment_to_Science_Lecture_2012_John_Allan_0.pdf#page=4
const brick = 'stock:#ebd9b4',
  reveal = 'metal:#c6c2b4',
  sill = 'stone:#d6c9ae'
const glazing = ['glass:#485666', 'glass:#677784', 'glass:#3a4953', 'glass:#59636a']
const top = 12.76
const decks = [1.98, 4.63, 7.28, 9.93]

// First edge of each tooth, including the pairs of small projections on
// the two ends. Short pieces between points are brick returns.
const teeth = [
  2, 5, 9, 12, 15, 18, 21, 26, 29, 32, 35, 40, 44, 47, 51, 54, 57, 61, 64, 67, 70, 73, 76, 79, 82, 86, 89, 92,
  95, 98, 101, 104,
]
const balconies = [
  11, 14, 17, 20, 23, 25, 28, 31, 34, 37, 39, 42, 53, 56, 59, 60, 66, 69, 72, 75, 78, 81, 88, 91, 94, 97, 100,
  103,
]
// Q to W, on the illustrated college plan. Individual door offsets are approximate.
const stairs = [42, 37, 31, 25, 23, 17, 11]

function stair(k: Kit, x: number, grade: number) {
  k.at(x, grade, 0.02, 0, () => {
    k.box(0, 1.13, 0, 1.67, 2.26, 0.072, '#392f26')
    k.box(-0.22, 1.12, 0.05, 1, 2.12, 0.042, '#765239')
    pane(k, -0.22, 1.38, 0.083, 0.86, 1.42, 'glass:#2c3e48')
    pane(k, 0.535, 1.13, 0.06, 0.432, 2.07, 'glass:#4c5c60')
    k.box(0.15, 1.04, 0.125, 0.042, 0.38, 0.075, reveal)
    for (const s of [-1, 1]) k.box(s * 0.89, 1.14, 0.052, 0.116, 2.28, 0.26, brick)
    k.box(0, -0.047, 0.06, 1.84, 0.17, 0.28, sill)
    k.box(0, 2.33, 0.53, 2.53, 0.16, 1.53, sill)
    k.box(0, 2.24, 0.51, 2.49, 0.065, 1.47, '#675744')
  })
}

// Carry the thin aluminium corner profiles through all four levels.
// The low basement lights are separate from this curtain wall.
function lights(k: Kit, edge: number, x: number, w: number, landing: boolean) {
  const base = landing ? 2.55 : decks[0]
  const h = top - 0.38 - base
  for (const s of [-1, 1]) k.box(x + s * (w / 2 - 0.04), base + h / 2, 0.065, 0.077, h, 0.118, reveal)
  if (w > 1.9) {
    k.box(x - w / 2 + 0.9, base + h / 2, 0.065, 0.072, h, 0.108, reveal)
    if (w > 3.4) k.box(x + w / 2 - 1.01, base + h / 2, 0.065, 0.067, h, 0.107, reveal)
  }
  decks.forEach((level, i) => {
    const low = i ? level : base
    const high = decks[i + 1] ?? top - 0.38
    pane(k, x, (low + high) / 2, 0.023, w, high - low, glazing[(edge + 3 * i) % 4])
    k.box(x, low + 0.063, 0.074, w - 0.01, 0.125, 0.137, i ? sill : reveal)
  })
  if (!landing && w > 1.02) {
    const width = Math.min(w - 0.22, 1.28)
    pane(k, x, 1.12, 0.032, width, 0.92, 'glass:#263239')
    k.box(x, 0.65, 0.06, width + 0.14, 0.083, 0.18, sill)
  }
}

function balcony(k: Kit, edge: number, w: number) {
  const landing = stairs.includes(edge)
  if (landing) stair(k, 0, edge === 11 ? 0.005 : edge === 42 || edge === 37 ? 0.085 : 0.048)
  lights(k, edge, 0, w - 0.28, landing)
  // Keep the soffits above the walk. The survey clips some of the
  // projecting points more closely along the orchard.
  const reach = edge >= 25 && edge <= 37 ? 1.16 : edge >= 60 ? 0.89 : 0.78
  const screen = w - 0.12
  decks.forEach((y, i) => {
    if (!i && landing) return
    k.box(0, y + 0.065, reach / 2 - 0.035, screen, 0.156, reach + 0.07, 'stone:#ae9f84')
    k.box(0, y + 0.565, reach, screen + 0.04, 1.01, 0.19, (edge + i) % 3 ? brick : 'stock:#e0cea7')
    for (const s of [-1, 1]) {
      // Returns sit in shadow against the corner glazing.
      const u = s * (screen / 2 - 0.062)
      k.at(u, y + 0.6, reach / 2, (s * Math.PI) / 2, () => pane(k, 0, 0, 0, reach, 0.92, 'stock:#bfae8f'))
    }
  })
}

export default {
  id: 'w161063757',
  name: 'North Court, Jesus College',
  partOf: 'w161063724',
  view: [368, -671, 373.965, -695.658, 5.7],
  wall: brick,
  eaves: top,
  roofRise: 0,
  roof: '#6b7075',
  facade: () => true,
  extra(k, b) {
    const p = b.points
    for (const [edge, a] of p.entries()) {
      const tip = teeth.includes(edge),
        back = teeth.includes(edge - 1)
      const span = balconies.includes(edge)
      if (!tip && !back && !span) continue
      elevation(k, a, p[(edge + 1) % p.length], (w) => {
        if (span) balcony(k, edge, w)
        else if (tip && w > 0.95) lights(k, edge, 0, w - 0.108, false)
        else if (back && w > 1.38) {
          const width = Math.min(w - 0.42, 0.79)
          lights(k, edge, (width - w) / 2 + 0.06, width, false)
        }
      })
    }
    // Diagonal rooflights along the two spines of the court.
    k.at(p[85][0], top, p[85][1], -0.254, () => {
      const rooflight = (x: number, z: number) => {
        k.box(x, 0.095, z, 2.24, 0.2, 2.24, 'metal:#9f9c92', 0, Math.PI / 4)
        k.box(x, 0.205, z, 2.02, 0.063, 2.02, 'glass:#869193', 0, Math.PI / 4)
      }
      for (const x of [11.48, 18.37, 25.26, 32.15, 39.04, 45.93]) rooflight(x, 5)
      for (const z of [11.8, 18.69, 25.58, 32.47, 39.36]) rooflight(5, z)
    })
  },
} satisfies BuildingDetail
