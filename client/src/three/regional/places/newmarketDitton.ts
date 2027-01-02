import type { Vec2 } from '../../../geo'
import { rigid, terrain, type Kit } from '../../kit'
import { clump, foliage, leafyShrub } from '../../plants'
import { across, signal } from '../coleridgeRoadParts'
import { bollard, column, cycle } from '../madingleyFurniture'
import { bend, blisters, strip } from '../madingleyRoad'
import type { Place } from '../placePainters'
import { pave } from '../placeParts'
import { stand, stripe } from '../yardParts'
import { offset } from '../yardPlan'
import { island, lamps, noses, radius, toucan } from './plans/newmarketDitton'

// The low course of concrete blocks rises to a planted drum, with dark
// crowns behind the red-tipped shrubs seen from the Newmarket Road arm.
function* centre(k: Kit) {
  const rim = (r: number) => Array.from({ length: 48 }, (_, i) => island(r, i * 7.5))
  const line = rim(radius)
  terrain(k, () => {
    strip(k, line, 0, 0.09, -0.035, 0.107, 'stone:#b8afa2', true)
    strip(k, line, 0.09, 0.27, 0.107, 0.116, 'pavement:#aca59a', true)
    strip(k, line, 0.27, 1.27, 0.116, 0.54, 'setts:#948e7b', true)
    strip(k, line, 1.27, 1.42, 0.54, 0.56, 'stone:#807b70', true)
    for (const degrees of [20, 103, 193, 305]) {
      const [x, z] = island(8.64, degrees)
      k.at(x, 0.54, z, Math.PI / 2 - (degrees * Math.PI) / 180, () => bollard(k, 0, 0, 0))
    }
    // Low sponsor boards on the lip. The lettering is indistinct.
    for (const degrees of [32, -40]) {
      const [x, z] = island(8.54, degrees)
      k.at(x, 0.54, z, Math.PI / 2 - (degrees * Math.PI) / 180, () => {
        for (const u of [-0.31, 0.31]) k.box(u, 0.37, 0, 0.034, 0.86, 0.045, 'metal:#626469')
        k.box(0, 0.69, 0, 0.98, 0.51, 0.044, 'enamel:#4d4141')
        k.box(0, 0.533, 0.025, 0.92, 0.13, 0.011, 'enamel:#c9c8b9')
      })
    }
  })
  pave(k, rim(8.84), 0.548, 'aggregate:#6a5543')
  yield

  // Low, uneven shoots around older stems. Use one ground sample for
  // each crown so the leaf cards are never sliced against terrain.
  const shrubs: [number, number, number, number, string][] = [
    [0, 0, 6.2, 3.64, '#637141'],
    [4, -52, 5.3, 3.83, '#61763e'],
    [4, 140, 5.86, 3.25, '#766842'],
    [4.5, 42, 4.6, 3.28, '#995f4b'],
    [4.34, 216, 4.83, 3.13, '#677537'],
    [5.2, -4, 4.09, 3.51, '#9b7662'],
    [5.9, -30, 4.21, 3.89, '#a26050'],
    [5.86, 78, 3.99, 2.73, '#944841'],
    [6.35, 8, 2.53, 1.48, '#879d4b'],
    [6.56, -22, 2.42, 1.63, '#759435'],
    [6.47, -59, 3.14, 1.88, '#736f42'],
    [6.65, 173, 2.53, 1.31, '#678139'],
    [5.72, -8, 1.32, 1.85, '#978259'],
    [6.47, -49, 2.26, 1.67, '#625f3a'],
    [6.54, 57, 2.18, 1.05, '#6a7132'],
    [6.83, 114, 2.78, 0.88, '#64892d'],
    [6.58, -98, 3.04, 1.36, '#716845'],
    [5.52, -142, 4.03, 0.93, '#637838'],
    [4.32, -37, 3.65, 1.47, '#49582c'],
    [3.54, 11, 2.94, 1.32, '#697746'],
  ]
  for (const [i, [r, angle, wide, h, colour]] of shrubs.entries()) {
    const [x, z] = island(r, angle)
    const lift = h > 2 ? 0.73 + (i % 4) * 0.18 : 0
    rigid(k, k.ground(x, z) + 0.54, () => {
      if (lift)
        for (let j = 0; j < 7; j++) {
          const a = i + j * 2.4,
            u = Math.cos(a),
            v = Math.sin(a)
          const top = 0.72 + 0.28 * v
          k.rod(x + v * 0.26, -0.06, z + u * 0.23, x + u * 0.51, top, z + v * 0.51, 0.036, '#685336', 5)
          k.rod(x + u * 0.51, top, z + v * 0.51, x + u * 1.29, 2.07, z + v * 1.29, 0.022, '#7b6948', 5)
        }
      leafyShrub(k, [x, lift, z], wide, h - lift, foliage(colour), {
        seed: 184 + i,
        sides: 10,
        size: h > 2 ? 0.53 : 0.34,
        cards: Math.round(38 * wide * (h - lift)),
      })
    })
    yield
  }
  // Daffodils on the south-eastern rim beside the board.
  const [x, z] = island(8.21, -35)
  rigid(k, k.ground(x, z) + 0.54, () => {
    clump(k, [x, 0, z], 0.42, 0.71, '#91ac43', { spikes: true })
    for (let i = 0; i < 13; i++) {
      const dx = Math.cos(i * 2.4) * i * 0.025,
        dz = Math.sin(i * 2.4) * i * 0.025
      k.cyl(x + dx, 0.34 + 0.047 * (i % 4), z + dz, 0.067, 0.026, 0.089, '#f7d138', 5, 0.72, i)
    }
  })
}

function splitter(k: Kit) {
  // Join the two generic strips of paving on the broad east splitter.
  // The reflector at the tip shows a black back on the eastward view.
  const line = bend(
    [
      3128.8, -935.08, 0.62, 3144.89, -933.13, 0, 3148.2, -933.05, 0.18, 3148.1, -929.61, 0.18, 3145.6, -929.58,
      0, 3132.25, -929.13, 0.42, 3129.4, -930.72, 0.75,
    ],
    true
  )
  pave(k, line, 0.077, 'flags:#aaa397')
  terrain(k, () => strip(k, line, -0.095, 0, -0.026, 0.077, 'stone:#958e80', true))
  for (const [i, [at, yaw]] of noses.entries())
    stand(k, at, yaw, () => {
      bollard(k, 0, 0, 0)
      if (!i) {
        k.box(0, 0.66, -0.112, 0.337, 0.79, 0.036, 'matte:#30312f')
        k.box(0, 0.247, -0.112, 0.194, 0.18, 0.036, 'matte:#30312f')
      }
    })
  const old: Vec2[] = [
    [3120.2, -941.5],
    [3144.8, -937.4],
  ]
  stripe(k, old, [6.86, 24.91], -0.62, {
    wide: 1.06,
    dash: 2.54,
    gap: 0.74,
    finish: 'asphalt:#c58976',
    y: -0.004,
  })
  stripe(k, old, [8.43, 24.91], 3.25, { wide: 0.11, dash: 1, gap: 1.02 })
}

// The stagger is still mapped as two separate button-operated stages,
// with lowered tactile approaches on all four kerbs. Do not re-create
// the long guard rails of the 2008 view without newer evidence.
// https://www.geograph.org.uk/photo/746949
function crossing(k: Kit) {
  for (const [at, yaw] of toucan) signal(k, at, [yaw], true)
  const east: Vec2[] = [
    [3167, -937.1],
    [3216.1, -936.2],
  ]
  const west: Vec2[] = [
    [3173.65, -925.41],
    [3146.6, -925.3],
  ]
  for (const axis of [east, west]) {
    across(k, axis, -3.26, [-3.86, 3.86])
    for (const side of [-1, 1]) {
      // Rows of crossing studs 3 m apart and 40 cm blister tiles.
      stripe(k, [offset(axis, side * 1.5, -3.78), offset(axis, side * 1.5, 3.78)], [0, 7.56], 0, {
        wide: 0.105,
        dash: 0.1,
        gap: 0.42,
        y: 0.001,
      })
      terrain(k, () =>
        k.at(0, -0.017, 0, 0, () =>
          blisters(k, offset(axis, -1.4, 4.12 * side), offset(axis, 1.4, 4.12 * side), side * 0.8)
        )
      )
    }
  }
  stripe(k, west, [-9.5, -3.3], 0, { dash: 2, gap: 2 })
  stripe(k, west, [2.3, 26.96], 0, { dash: 2.85, gap: 2.83 })
  const span: Vec2 = [2.07, 17.72]
  stripe(k, east, span, -0.68, { wide: 1.25, finish: 'asphalt:#b77768', y: -0.005 })
  for (const r of [-0.055, -1.305]) stripe(k, east, span, r, { y: 0.001 })
  terrain(k, () => cycle(k, ...offset(east, 7.42, -0.68), -1.589))
}

export default {
  *paint(k) {
    yield* centre(k)
    splitter(k)
    yield
    crossing(k)
    yield
    for (const [at, yaw] of lamps) terrain(k, () => column(k, ...at, yaw))
  },
} satisfies Place
