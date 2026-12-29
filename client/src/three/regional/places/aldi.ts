import type { Vec2 } from '../../../geo'
import { rigid, terrain, type Kit } from '../../kit'
import { clump, foliage, leafyShrub } from '../../plants'
import { yawOf } from '../../roadPlan'
import { lampColumn } from '../placeParts'
import type { Place } from '../placePainters'
import { at, lamp, shelter, sign, stands } from './plans/aldi'

// Newmarket Road w3875475. Mr Ignavy, 12 August 2026,
// https://www.geograph.org.uk/photo/8383167. Estimate the planting,
// shelter, directory and cycle parking from the view across the road.
const yaw = yawOf(at(0, 0), at(10, 0))
const steel = 'metal:#a8aaab'
const dark = 'enamel:#373c42'
const pane = 'plateGlass:#9da5a2'

function pad(k: Kit, a: number, b: number, front: number, rear: number, y: number, finish: string) {
  k.convexGround([at(a, front), at(b, front), at(b, rear), at(a, rear)], y, finish)
}

function approach(k: Kit) {
  // Meet the back of the 1.88 m pavement, leaving its kerb and the
  // service roads w3875472 and w4678120 to the ordinary road painter.
  const paving = 'asphalt:#ada9a2'
  const tarmac = 'asphalt:#868480'
  pad(k, 44, 94, 5.88, 6.93, -0.023, paving)
  pad(k, 44, 46, 6.93, 8.27, -0.023, paving)
  pad(k, 78.5, 92.34, 6.93, 8.27, -0.023, paving)
  // The narrow planted return starts beyond the last stand. Leave the
  // car park aisle behind it and the through pavement in front untouched.
  pad(k, 92.34, 95.86, 6.93, 8.27, -0.023, '#524939')
  k.convexGround([at(44, 8.27), at(85.9, 8.27), at(85.9, 16.88), at(44, 13.16)], -0.023, paving)
  pad(k, 85.9, 94, 8.27, 10.1, -0.031, tarmac)
  k.convexGround(
    [at(85.9, 10.1), at(103, 10.1), at(103, 14), at(99, 17.75), at(92, 18.74), at(85.9, 18.74)],
    -0.031,
    tarmac
  )
  // Return along the shop, keeping the vehicle aisle open.
  k.convexGround([at(83.7, 16.685), at(85.9, 16.88), at(85.9, 18.74), at(83.53, 18.74)], -0.031, tarmac)
  k.convexGround([at(83.53, 18.74), at(90.45, 18.74), at(88.95, 38.2), at(81.94, 38.2)], -0.031, tarmac)
  for (let t = 92.8; t <= 102.8; t += 2.5) pad(k, t, t + 0.085, 10.6, 14, -0.024, 'marking:#e0dccc')
}

function planter(k: Kit) {
  const edges: Vec2[] = [at(46, 6.93), at(78.5, 6.93), at(78.5, 8.27), at(46, 8.27)]
  for (let i = 0; i < 4; i++) {
    const [x, z] = edges[i],
      [u, v] = edges[(i + 1) % 4]
    k.groundWall([x, 0.3, z], [x, -0.08, z], [u, -0.08, v], [u, 0.3, v], 'stock:#d0c8bc')
    k.groundWall([x, 0.38, z], [x, 0.3, z], [u, 0.3, v], [u, 0.38, v], 'brick:#d0a28a')
  }
  pad(k, 46, 78.5, 6.93, 8.27, 0.36, '#514637')
  for (const d of [6.93, 8.08]) pad(k, 46, 78.5, d, d + 0.19, 0.38, 'brick:#cf9e86')
  for (const t of [46, 78.31]) pad(k, t, t + 0.19, 7.12, 8.08, 0.38, 'brick:#cf9e86')
}

function stop(k: Kit) {
  // Open to the road with transparent returns and a bench against the back.
  for (const x of [-1.6, -0.54, 0.54, 1.6]) k.box(x, 1.04, 0, 0.061, 2.14, 0.066, steel)
  k.box(0, 1.15, 0, 3.17, 1.96, 0.012, pane)
  for (const y of [0.52, 1.09, 2.08]) k.box(0, y, 0, 3.24, 0.055, 0.071, steel)
  for (const x of [-1.6, 1.6]) {
    k.box(x, 1.04, 0.85, 0.062, 2.14, 0.062, steel)
    k.box(x, 1.15, 0.42, 0.012, 1.96, 0.82, pane)
    k.box(x, 1.09, 0.42, 0.072, 0.055, 0.85, steel)
  }
  k.box(0, 0.48, 0.22, 2.68, 0.065, 0.38, dark)
  for (const x of [-1.05, 1.05]) k.box(x, 0.21, 0.22, 0.12, 0.49, 0.32, steel)
  // Three dark crown panels between silver ribs. The camera only
  // resolves the near pitch, so mirror it over the existing shelter.
  k.box(0, 2.075, 0.43, 3.29, 0.09, 1.01, steel)
  for (const side of [-1, 1]) {
    const z = 0.43 + side * 0.246
    const pitch = side * 0.257
    k.box(0, 2.18, z, 3.19, 0.027, 0.512, 'enamel:#292c32', pitch)
    for (const x of [-1.6, -0.54, 0.54, 1.6]) k.box(x, 2.18, z, 0.066, 0.059, 0.518, steel, pitch)
  }
  k.box(0, 2.254, 0.43, 3.25, 0.039, 0.068, steel)
}

function pylon(k: Kit) {
  k.box(0, 1.88, 0, 0.45, 3.86, 1.34, dark)
  for (const y of [0.45, 1.85, 2.31, 3.38]) k.box(0, y, 0, 0.47, 0.027, 1.36, steel)
  for (const side of [-1, 1])
    k.at(side * 0.23, 0, 0, (side * Math.PI) / 2, () => {
      // Only the top tenant can be identified from this angle.
      k.box(0, 2.99, 0.018, 1.04, 1.12, 0.04, 'enamel:#ee9d44')
      k.box(0, 2.99, 0.05, 0.96, 1.03, 0.04, 'enamel:#132e5c')
      for (let i = 0; i < 3; i++) k.box((i - 1) * 0.135, 3.14, 0.081, 0.082, 0.46, 0.03, '#91bcd2', 0, 0, 0.42)
      k.sign(0, 2.711, 0.075, 0.84, 0.29, 'ALDI', 'transparent', '#fcfcf4', 0, { weight: 900 })
      k.box(0, 2.078, 0.012, 1.28, 0.41, 0.032, '#233359')
      k.box(0, 1.149, 0.012, 1.28, 1.33, 0.032, '#a22734')
    })
}

export default {
  paint(k) {
    terrain(k, () => {
      approach(k)
      planter(k)
    })
    function stand(t: number, d: number, draw: () => void) {
      const [x, z] = at(t, d)
      rigid(k, k.ground(x, z), () => k.at(x, 0, z, yaw, draw))
    }
    stand(shelter, 8.08, () => stop(k))
    stand(sign, 7.35, () => pylon(k))
    // Silver column with a dark foot and a small pale notice by the
    // shelter. Height inferred from the full street view.
    lampColumn(k, ...lamp, yaw, 12.31, 'metal:#c8c9c7')
    rigid(k, k.ground(...lamp), () =>
      k.at(lamp[0], 0, lamp[1], yaw, () => {
        k.cyl(0, 0.124, 0, 0.093, 0.098, 0.34, dark, 10)
        k.box(0, 2.78, 0.063, 0.228, 0.56, 0.058, 'enamel:#e4e3da')
        k.box(0, 2.74, 0.097, 0.128, 0.187, 0.014, '#516478')
      })
    )
    for (const t of stands)
      stand(t, 7.37, () => {
        for (const z of [-0.44, 0.44]) k.cyl(0, 0.346, z, 0.032, 0.032, 0.795, steel, 6)
        k.box(0, 0.75, 0, 0.064, 0.065, 0.937, steel)
      })
    // Continuous low planting, with the two larger shrubs and a fan of
    // pale leaves roughly opposite the fourth glazed bay in the photo.
    for (let i = 0; i < 34; i++)
      stand(46.67 + i * 0.94, 7.61 + Math.cos(i) * 0.1, () => {
        const tall = i === 18 || i === 32
        leafyShrub(
          k,
          [0, 0.345, 0],
          tall ? 1.55 : 1.25,
          tall ? 1.33 : 0.49 + 0.09 * Math.cos(i),
          foliage(tall ? '#748043' : i % 4 ? '#849051' : '#636e3f'),
          { seed: i + 37, cards: tall ? 42 : 11, sides: tall ? 6 : 5 }
        )
        if (i === 25) clump(k, [0, 0.36, 0], 1.49, 1.24, '#cac37d', { cards: 15, seed: 4 })
        else if (!tall) clump(k, [0.45, 0.36, 0.08], 0.37, 0.61, '#9d9f63', { cards: 4, seed: i })
      })
    for (const t of [92.84, 93.57, 94.65, 95.4])
      stand(t, 7.61, () => {
        leafyShrub(k, [0, -0.035, 0], 1.13, 0.84, foliage('#687639'), { seed: Math.round(t * 4), cards: 24 })
      })
  },
} satisfies Place
