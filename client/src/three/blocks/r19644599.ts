import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { beam, prism, slope } from '../regional/conduitShell'
import { origin, turn } from '../regional/places/plans/thomasGrahamHouse'
import { panel, windowGlass } from '../wallPanel'
import { charcoal, silver } from './scienceParkOfficeParts'
import { glazedEntrance } from './shopDisplays'
import { blue, brick, entrance, white } from './thomasGrahamCourt'
import { along } from './trinityCentreParts'
import type { BuildingDetail } from './types'

// D09 B005. Carter Jonas, March 2026, pp. 1, 2, 4, 10 and 12.
// The front pair of shallow pediments are separate from the central
// louvres. The two long roof ridges turn in over the open courts.
const eaves = 7.146,
  ridge = 11.61,
  roof = 'concreteTile:#796f6e',
  frame = 'metal:#252c38'
const door = 8.652

function windowBay(k: Kit, x: number, y: number, seed: number) {
  const w = 1.83,
    h = 1.936
  windowGlass(k, x, y, 0.025, w, h, seed, y < 3)
  for (const dx of [-0.905, 0, 0.905]) panel(k, x + dx, y, 0.063, 0.064, h, frame)
  for (const dy of [0, 0.94]) panel(k, x, y + dy, 0.065, w, 0.056, frame)
  k.box(x, y - 0.945, 0.062, w + 0.073, 0.081, 0.126, frame)
}

// Both plaques were still present on the corner in the sale brochure.
function plaque(k: Kit, x: number) {
  k.box(x, 4.571, 0.058, 2.14, 0.522, 0.079, white)
  k.box(x - 0.861, 4.592, 0.107, 0.217, 0.234, 0.036, '#1d628b', 0, 0, 0.824)
  for (const [i, label] of ['ROYAL SOCIETY', 'OF CHEMISTRY'].entries())
    k.sign(x + 0.175, 4.675 - i * 0.189, 0.125, 1.504, 0.183, label, 'transparent', '#1d3857', 0, {
      weight: 700,
      height: 0.94,
    })
}

function wall(k: Kit, w: number, side = false, first = false, court = false) {
  panel(k, w / 2, 1.142, 0, w, 4.284, brick)
  panel(k, w / 2, 5.249, 0, w, 3.93, white)
  const n = Math.max(1, Math.round(w / 3.843)),
    bay = w / n
  // The skirt projects from the white storey over the brick plinth.
  const depth = court ? 0.356 : 0.887
  slope(
    k,
    [
      [0, 4.37, 0],
      [w, 4.37, 0],
      [w, 3.331, depth],
      [0, 3.331, depth],
    ],
    white,
    '#bcb9b0'
  )
  k.box(w / 2, 3.295, depth, w, 0.13, 0.086, white)
  k.box(w / 2, 7.045, 0, w, 0.22, 0.174, white)
  if (w < 2.23) return
  for (let i = 0; i < n; i++) {
    const x = bay * (i + 0.5)
    windowBay(k, x, 6.002, 5 + i)
    if (!side && (!first || i % 2 === 1)) windowBay(k, x, 1.964, 53 + i)
    if (!court && i % 3 === 1) k.cyl(i * bay, 3.39, 0.123, 0.063, 0.063, 7.19, white, 6)
  }
  if (side) {
    plaque(k, w - 1.314)
    for (const x of [w * 0.293, w * 0.746]) {
      for (const s of [-1, 1]) windowBay(k, x + s * 1.78, 1.889, 5)
      k.at(x, 0.022, 0.018, 0, () => glazedEntrance(k, 1.773, 2.839, blue, true))
    }
  }
}

// Alternating clipped gables and hips. UVs follow the slope on all
// four faces so the courses line up at the change of pitch.
function range(k: Kit, left: number, right: number, d: number, pv = false) {
  const r = 4.53,
    level = (ridge + eaves) / 2
  for (const s of [-1, 1]) {
    slope(
      k,
      [
        [left, eaves, s * d],
        [right, eaves, s * d],
        [right - r, level, (s * d) / 2],
        [left + r, level, (s * d) / 2],
      ],
      roof,
      white
    )
    slope(
      k,
      [
        [left + r, level, (s * d) / 2],
        [right - r, level, (s * d) / 2],
        [right - r, ridge, 0],
        [left + r, ridge, 0],
      ],
      roof,
      white
    )
    k.box((left + right) / 2, 7.058, s * d, right - left, 0.183, 0.173, white)
    const x = s < 0 ? left : right,
      u = x - s * r
    slope(
      k,
      [
        [x, eaves, -d],
        [x, eaves, d],
        [u, level, d / 2],
        [u, level, -d / 2],
      ],
      roof,
      white
    )
    k.box(x, 7.058, 0, 0.146, 0.183, d * 2, white)
    k.at(u, 0, 0, (s * Math.PI) / 2, () => {
      k.tri([-d / 2, level, 0], [d / 2, level, 0], [0, ridge, 0], white)
      for (const end of [-1, 1]) beam(k, [(end * d) / 2, level, 0], [0, ridge, 0], 0.141, 0.156, charcoal)
    })
  }
  k.box((left + right) / 2, ridge, 0, right - left - 2 * r, 0.116, 0.156, charcoal)
  if (pv) {
    const a = Math.atan((ridge - eaves) / (2 * r))
    for (let row = 0; row < 2; row++)
      for (let i = -4; i <= 4; i++) {
        const run = 0.924 + row * 1.491
        k.box(
          left + run,
          eaves + 0.135 + run * Math.tan(a),
          i * 1.156,
          1.598,
          0.068,
          1.119,
          'glass:#354258',
          0,
          0,
          a
        )
      }
  }
}

function roofing(k: Kit) {
  k.at(0, 0, -8.064, 0, () => range(k, -23.274, 40.787, 9.228, true))
  k.at(0, 0, -38.25, 0, () => range(k, -23.589, 40.775, 9.472))
  k.at(48.931, 0, -7.26, Math.PI / 2, () => range(k, -0.21, 49.693, 8.994))
  // The narrow links have independent flat roofs, leaving the three
  // mapped inner courts open down to the ground.
  for (const [x, w] of [
    [-16.02, 4.71],
    [35.12, 4.084],
  ])
    k.box(x, 7.079, -23.56, w, 0.251, 14.513, roof)
  k.box(door, 7.555, -23.524, 7.442, 0.499, 14.019, '#858584')
  for (const s of [-1, 1]) {
    const x = door + s * 3.732,
      u = door + s * 12.94
    slope(
      k,
      [
        [x, 11.713, 0.113],
        [u, 7.372, 0.113],
        [u, 7.372, -47.057],
        [x, 11.713, -47.057],
      ],
      roof,
      white
    )
    k.box(x, 9.468, -23.455, 0.119, 4.54, 47.136, white)
    for (const z of [0.198, -47.11]) {
      const a = Math.min(x, u),
        b = Math.max(x, u)
      prism(
        k,
        [
          [a, 7.376],
          [b, 7.376],
          [x, 11.791],
        ],
        z - 0.113,
        z,
        white
      )
      beam(k, [x, 11.801, z], [u, 7.386, z], 0.092, 0.153, charcoal)
    }
  }
  panel(k, door, 10.01, -4.621, 7.428, 3.329, charcoal)
  for (let i = 0; i < 24; i++) k.box(door, 8.527 + i * 0.131, -4.51, 7.464, 0.073, 0.137, 'metal:#989999')
  prism(
    k,
    [
      [door - 2.038, 11.602],
      [door + 2.038, 11.602],
      [door, 12.685],
    ],
    -5.704,
    -4.533,
    silver
  )
  for (const z of [-7.173, -37.28])
    for (const x of [-14.65, -13.54, -11.03]) {
      k.box(x, 11.257, z, 0.828, 0.116, 1.049, 'glass:#758293', 0.457)
    }
}

const model: BuildingDetail = {
  id: 'r19644599',
  name: 'Thomas Graham House',
  aliases: ['290 Cambridge Science Park'],
  view: [1608.45, -3574.95, 1596.426, -3545.085, 4.026],
  wall: brick,
  roof,
  eaves,
  roofRise: ridge - eaves,
  mass(k, site) {
    const outline = site.points
    for (let i = 0; i < outline.length; i++) {
      if (i >= 7 && i <= 9) continue
      along(k, outline[i], outline[(i + 1) % outline.length], (w) => wall(k, w, i === 6))
    }
    for (const ring of site.holes ?? [])
      for (let i = 0; i < ring.length; i++) {
        along(k, ring[i], ring[(i + 1) % ring.length], (w) => wall(k, w, false, false, true))
      }
    k.at(origin[0], 0, origin[1], turn, () => {
      const left: Vec2 = [door - 2.774, 0.136],
        right: Vec2 = [door + 2.774, 0.136]
      along(k, [-22.23, 0.759], left, (w) => {
        wall(k, w, false, true)
        plaque(k, 1.314)
      })
      along(k, right, [40.443, 0], (w) => wall(k, w, false, true))
      k.at(door, 0, 0.136, 0, () => entrance(k))
      roofing(k)
    })
    return true
  },
}
export default model
