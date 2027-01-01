import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { cream, frame } from '../regional/centralMosque'
import { coat, panel, sheet } from '../regional/homeFinish'
import { alongEdge } from '../regional/homeRoof'
import { onPlot } from '../regional/millRoadWork'
import type { BuildingDetail } from './types'

// Reception booth at the drive of Cambridge Central Mosque. The three-sided
// window and low relief of the brickwork are clearest from across Mill Road.
// N Chadwick, 3 October 2020, https://www.geograph.org.uk/photo/6923018
// John Sutton, 16 February 2021, https://www.geograph.org.uk/photo/6755407
const high = 3,
  low = 1.2,
  head = 2.38
const gault = coat('gault:#bfa47e:#937955:0.36')
const rail = 'metal:#342f2c'

// Buff projecting headers trace shallow diamonds. The bold, red square
// Kufic of the main building stops on the opposite side of the garden.
function wall(k: Kit, w: number, base: number, opening?: Vec2) {
  const [left, right] = opening ?? [0, 0]
  if (opening) {
    panel(k, 0, w, base, low, 0, gault)
    panel(k, 0, w, head, high, 0, gault)
    if (left > 0) panel(k, 0, left, low, head, 0, gault)
    if (right < w) panel(k, right, w, low, head, 0, gault)
  } else {
    panel(k, 0, w, base, high, 0, gault)
    return
  }
  for (let row = 2; row < 38; row += 2) {
    const y = (row + 0.5) / 13
    const turn = Math.abs(5 - ((row / 2) % 10))
    const offsets = turn === 0 || turn === 5 ? [turn] : [turn, 10 - turn]
    for (const offset of offsets)
      for (let x = (offset + 1) / 9; x < w - 0.06; x += 10 / 9) {
        if (x > left - 0.14 && x < right + 0.14 && y > low - 0.12 && y < head + 0.12) continue
        k.box(x, y, 0.014, 0.103, 0.064, 0.034, 'portland:#a4835e')
      }
  }
}

function windowBand(k: Kit, w: number, [left, right]: Vec2, front: boolean) {
  const mid = (left + right) / 2,
    span = right - left
  const y = (low + head) / 2
  for (const h of [low - 0.034, head + 0.034]) k.box(mid, h, -0.03, span + 0.13, 0.068, 0.19, cream)
  if (left > 0) k.box(left - 0.035, y, -0.03, 0.07, head - low, 0.19, cream)
  if (right < w) k.box(right + 0.035, y, -0.03, 0.07, head - low, 0.19, cream)
  sheet(k, left, right, low, head, -0.022, 'plateGlass:#52646a')
  for (const h of [low + 0.025, head - 0.025]) k.box(mid, h, -0.033, span, 0.05, 0.088, rail)
  for (const x of [left + 0.028, right - 0.028]) k.box(x, y, -0.03, 0.058, head - low, 0.088, rail)
  if (front) {
    for (const x of [w / 3, (2 * w) / 3]) k.box(x, y, -0.053, 0.044, head - low, 0.09, rail)
    // Unlettered sheets on the inside of the glass. The notices change.
    for (const [x, h, width, height] of [
      [0.4, 1.82, 0.33, 0.32],
      [0.87, 1.88, 0.25, 0.21],
      [w - 0.4, 1.52, 0.34, 0.33],
    ]) {
      sheet(k, x - width / 2, x + width / 2, h - height / 2, h + height / 2, -0.031, '#95aca9')
      for (const line of [0.054, 0.016, -0.01])
        sheet(k, x - width * 0.39, x + width * 0.33, h + line, h + line + 0.009, -0.029, '#73878a')
    }
  }
}

function reception(k: Kit, w: number) {
  // Shallow closed room behind the corner glazing. Fittings are estimates.
  k.box(w / 2 - 0.06, 1.76, -1.64, w - 0.047, 1.5, 0.08, '#3b3530')
  k.box(w / 2 - 0.03, low - 0.02, -0.82, w - 0.1, 0.065, 1.58, '#785638')
  k.box(w / 2 - 0.03, head + 0.02, -0.82, w - 0.1, 0.08, 1.58, '#50463c')
  k.box(0.018, 1.77, -1.02, 0.04, 1.25, 1.22, '#403732')
  k.box(w - 0.102, 1.77, -1.39, 0.055, 1.25, 0.47, '#403732')
  k.box(w / 2, 1.31, -0.76, 0.08, 0.23, 0.09, rail)
  k.box(w / 2, 1.55, -0.76, 0.48, 0.3, 0.061, '#211f1d')
  for (let j = 0; j < 4; j++)
    k.box(0.24 + j * 0.084, 1.375, -0.73, 0.077, 0.341, 0.262, j % 2 ? '#71665b' : '#465a5b')
}

const model: BuildingDetail = {
  id: 'w905010884',
  name: 'Mosque Gatehouse',
  partOf: 'w674380818',
  view: [2388.6, 802.6, 2385.3, 794.9, 1.8],
  wall: 'portland:#faeabe',
  roof: 'metal:#8a867b',
  eaves: high,
  mass(k, site) {
    const [b, c, d, a] = site.points
    onPlot(k, site, a, b, (plot) => {
      const plan = [a, b, c, d].map(([x, z]): Vec2 => {
        const { x: ox, z: oz, dx, dz } = plot.frame
        return [(x - ox) * dx + (z - oz) * dz, (x - ox) * dz - (z - oz) * dx]
      })
      plan.forEach((p, i) => {
        const q = plan[(i + 1) % 4]
        const base = plot.foot(p, q)
        alongEdge(k, p, q, (w) => {
          const span: Vec2 | undefined =
            i === 0 ? [0, w] : i === 1 ? [0, 1.17] : i === 3 ? [w - 0.4, w] : undefined
          wall(k, w, base, span)
          if (span) windowBand(k, w, span, i === 0)
          k.box(w / 2, high + 0.03, -0.09, w + 0.1, 0.13, 0.3, cream)
          k.box(w / 2, high - 0.045, 0.01, w, 0.025, 0.043, '#77583e')
          if (i === 0) {
            reception(k, w)
            k.box(0.21, 2.61, 0.071, 0.085, 0.105, 0.152, '#c3c3bd')
            k.rod(0.26, 2.68, 0.11, 0.1, 2.62, 0.32, 0.061, '#e2e4e1', 8)
            k.rod(0.1, 2.62, 0.32, 0.091, 2.617, 0.332, 0.042, '#293239', 8)
          }
          // Service door on the garden side, an estimate.
          if (i === 2) {
            const y = Math.max(0, base + 0.12)
            k.box(w / 2, y + 1.03, 0.02, 0.95, 2.06, 0.06, frame)
            k.box(w / 2 + 0.34, y + 1, 0.06, 0.04, 0.16, 0.04, 'metal:#b9b6aa')
          }
        })
      })
      // The narrow roof follows the surveyed splay of both long walls.
      const roof = plan.map(([x, v]): [number, number, number] => [x, high - 0.03, -v])
      k.tri(roof[0], roof[1], roof[2], 'metal:#8a867b')
      k.tri(roof[0], roof[2], roof[3], 'metal:#8a867b')
    })
    return true
  },
}
export default model
