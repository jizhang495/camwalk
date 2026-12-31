import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { deck, guard } from '../regional/accordiaParts'
import { flight, railing } from '../regional/boathouseParts'
import { chair, table } from '../regional/girtonReading'
import { silver } from './scienceParkOfficeParts'
import { along } from './trinityCentreParts'

const chalk = '#f0eee5',
  oak = '#a3724e',
  teal = '#33888e'

// Private staff restaurant seen through the two glazed sides. SDC N78
// shows three tiers of wood flooring, a pale fascia below the glass rail,
// tables in oak and cream and a few blue-green seats amongst the white.
// https://www.sdc.co.uk/wp-content/uploads/2024/11/B1836_N78_medium.jpg
function settings(k: Kit, i: number) {
  table(k, 2.14, 0.84, i % 3 === 0 ? oak : chalk, silver)
  for (const s of [-1, 1])
    for (const dx of [-1, 0, 1])
      k.at(dx * 0.677, 0, s * 0.695, s > 0 ? Math.PI : 0, () =>
        chair(k, (i + dx + s) % 4 ? chalk : teal, silver)
      )
  for (const dx of [-0.48, 0.48]) {
    k.box(dx, 0.814, 0, 0.098, 0.148, 0.098, '#ddd8c6')
    k.box(dx + 0.101, 0.8, 0, 0.064, 0.12, 0.058, '#5b5755')
  }
}

// In the contractor view each curved gallery projects over the tables
// below. Estimate the depth behind its edge from the visible columns.
function gallery(k: Kit, y: number, front: number, back: number, tier: boolean) {
  const edge: Vec2[] = [[0.024, -front]]
  if (tier) {
    for (let i = -3; i <= 3; i++) edge.push([3.94 + i * 0.833, -front + 0.785 * (1 - (i * i) / 9)])
    edge.push([7.856, -front])
  }
  edge.push([10.08, -front])
  const floor: Vec2[] = [...edge, [10.08, -back], [0.024, -back]]
  deck(k, floor, y, 'wood:#9e7152')
  deck(k, floor, y - 0.284, chalk, true)
  for (let i = 1; i < edge.length; i++)
    along(k, edge[i - 1], edge[i], (w) => {
      k.box(w / 2, y - 0.142, -0.035, w, 0.284, 0.074, chalk)
      if (tier && i < edge.length - 1) guard(k, w / 2, y, -0.041, w, true)
    })
}

export function cafe(k: Kit) {
  k.box(5.08, 7.416, -8.97, 10.25, 0.148, 17.96, chalk)
  k.box(10.128, 3.56, -9.01, 0.158, 7.87, 18.02, chalk)
  k.box(5.08, 3.56, -17.925, 10.15, 7.87, 0.143, chalk)
  for (const z of [-0.65, -6.21, -12.13, -17.62]) k.cyl(0.496, 3.7, z, 0.234, 0.234, 7.39, chalk, 10)
  const levels = [0.12, 2.41, 4.68]
  const ends = [0.018, 7.87, 12.94, 17.98]
  for (const [i, y] of levels.entries()) {
    const front = ends[i],
      back = ends[i + 1] + (i < 2 ? 3.52 : 0)
    gallery(k, y, front, back, i > 0)
    if (i < 2) k.box(5.06, y + 1.116, -back, 10.03, 2.246, 0.125, '#cfc7b6')
    k.box(9.99, y + 1.61, -front - 1.76, 0.083, 0.907, 1.548, '#323636')
    if (i) {
      k.cyl(7.71, y - 1.146, -front - 0.648, 0.183, 0.183, 2.29, chalk, 10)
      k.at(4.067, levels[i - 1], -front - 1.29, 0, () => settings(k, i))
      flight(k, [8.82, levels[i - 1], front - 3.47], [8.82, y, front], 1.89, silver, oak)
      railing(k, [7.901, levels[i - 1], front - 3.47], [7.901, y, front], { tint: silver, bars: [0.47] })
    }
    for (const [j, x] of [2.37, 5.87].entries())
      for (const z of i ? [front + 2.41] : [2.12, 5.46]) {
        k.at(x, y, -z, 0, () => settings(k, i + j))
        k.cyl(x, 7.32, -z, 0.248, 0.248, 0.085, 'light:#ffefd2', 9)
        if (!i) {
          k.box(x, 6.42, -z, 0.023, 1.771, 0.023, silver)
          k.cyl(x, 5.53, -z, 0.314, 0.388, 0.089, 'light:#ffeecc', 9)
        }
      }
  }
}
