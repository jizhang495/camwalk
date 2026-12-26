import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { coat, roof, rooflight } from '../regional/defrevilleParts'
import { backSlopes, grid, gridWall, sited, slates } from '../regional/napierParts'
import { corner } from '../regional/napierPlan'
import type { BuildingDetail } from './types'

// Wellington Court, the detached gable between the southern pair and the
// east end. Samskara Architects' 2025 statement, existing photos 1 to 3.
// The facade in those photos has charcoal frames, even on the front bay.
const eaves = 6.7,
  ridge = 9,
  width = 7.35,
  depth = 8.29
const frame = 'enamel:#2e3035',
  cladding = 'enamel:#424751',
  sill = 'brick:#954d38'
const look = { brick: coat('brick:#a96148'), red: coat('brick:#94523a'), stone: sill, frame }
const gable: Vec2[] = [
  [0, eaves],
  [width / 2, ridge],
  [width, eaves],
]

// Shallow projecting front and flush rear strip. The upper glass stops at
// the boards of the smaller gable, with two clapboards below the panes.
function bay(k: Kit, front: boolean) {
  const w = front ? 3.42 : 2.69,
    z = front ? 0.158 : 0.04,
    head = front ? 6.24 : 6.12,
    peak = front ? 8.28 : 7.82
  const x = width / 2
  k.box(x, (0.14 + head) / 2, z / 2 - 0.013, w + 0.08, head - 0.14, z + 0.026, cladding)
  k.box(x, 0.066, z / 2, w + 0.17, 0.25, z + 0.08, sill)
  k.tri([x - w / 2 - 0.04, head, z], [x + w / 2 + 0.04, head, z], [x, peak, z], cladding)
  for (const s of [-1, 1]) {
    const run = w / 2 + 0.19
    const rake = Math.atan2(peak - head, run)
    k.box(
      x + (s * run) / 2,
      (head + peak) / 2 + 0.065,
      z + 0.052,
      Math.hypot(run, peak - head) + 0.1,
      0.163,
      0.172,
      frame,
      0,
      0,
      -s * rake
    )
  }
  backSlopes(k, x, w / 2 + 0.19, head + 0.12, peak + 0.145, z + 0.14, 0.16, slates)
  grid(k, { x, w, cols: 6, rows: 3, low: front ? 4.01 : 4.05, top: head }, z + 0.009, frame, 0.064)
  for (let i = 1; i < 6; i++) k.box(x + (i / 6 - 0.5) * w, 3.47, z + 0.017, 0.029, 1.05, 0.032, frame)
  if (!front) {
    grid(k, { x, w, low: 0.23, top: 2.49, cols: 6, rows: 3 }, z + 0.011, frame, 0.068)
    grid(k, { x, w, low: 2.49, top: 2.88, cols: 12, rows: 1 }, z + 0.008, frame, 0.04)
    k.box(x, 3.32, z + 0.029, w, 0.046, 0.045, frame)
    return
  }
  for (const side of [-1, 1]) {
    const u = x + (side * w) / 3
    grid(k, { x: u, w: w / 3, low: 0.2, top: 2.62, cols: 2, rows: 3 }, z + 0.007, frame, 0.065)
    grid(k, { x: u, w: w / 3, low: 2.62, top: 2.98, cols: 4, rows: 1 }, z + 0.007, frame, 0.042)
  }
  k.box(x, 1.568, z + 0.024, w / 3, 2.814, 0.055, frame)
  k.box(x, 1.384, z + 0.055, w / 3 - 0.115, 2.318, 0.03, '#382c2d')
  k.box(x, 0.147, 0.1, 1.14, 0.079, 0.29, 'stone:#bdafa3')
  k.box(x - 0.411, 1.285, z + 0.084, 0.055, 0.16, 0.045, 'metal:#a69d84')
}

export default {
  id: 'w137144569',
  partOf: corner.id,
  name: 'Wellington Court, south gable',
  view: [1217.23, -415.771, 1219.366, -407.792, 3.56],
  eaves,
  roofRise: ridge - eaves,
  mass(k, { id, points }) {
    sited(k, { id, left: points[2], right: points[3] }, () => {
      const windows = [1.09, width - 1.09].flatMap((x) => [
        { x, w: 1.23, low: 1.03, top: 2.9, cols: 2, rows: 3, blinds: true },
        { x, w: 1.23, low: 4.01, top: 5.74, cols: 2, rows: 3 },
      ])
      gridWall(k, [0, 0], [width, 0], gable, look, windows, () => bay(k, true))
      gridWall(k, [width, depth], [0, depth], gable, look, [], () => bay(k, false))
      gridWall(k, [width, 0], [width, depth], eaves, look, [])
      gridWall(k, [0, depth], [0, 0], eaves, look, [])
      for (const u of [-0.053, width + 0.053]) {
        k.box(u, 3.206, -0.19, 0.079, 6.65, 0.088, frame)
        k.box(u, 3.206, -depth + 0.23, 0.079, 6.65, 0.088, frame)
      }
      roof(k, {
        u: [0, width],
        v: [0, depth],
        along: 'v',
        eaves,
        ridge,
        ends: ['gable', 'gable'],
        over: 0.25,
        verge: 0.24,
        cover: slates,
        board: '#30333b',
        gutter: '#222527',
      })
      k.rod(width / 2, ridge, 0.24, width / 2, ridge, -depth - 0.24, 0.074, '#515256', 6)
      const pitch = Math.atan2(ridge - eaves, width / 2)
      for (const v of [2.14, 5.86])
        rooflight(k, width - 1.76, eaves + 1.76 * Math.tan(pitch), v, Math.PI / 2, pitch, 1.08, 1.03)
    })
    return true
  },
} satisfies BuildingDetail
