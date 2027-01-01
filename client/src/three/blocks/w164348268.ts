import type { Feature } from '../../geo'
import { foundationLevel } from '../foundations'
import type { Kit } from '../kit'
import { envelope } from '../regional/babbageParts'
import { glazed, pitched } from '../regional/placeParts'
import { frameAt } from '../regional/solidSpans'
import { length, yawOf } from '../roadPlan'
import { panel, windowGlass } from '../wallPanel'
import type { BuildingDetail } from './types'

// Atlas, looking west from the path off High Cross. Hugh Venables, 25 June 2021.
// https://www.geograph.org.uk/photo/6886230
// The two ridges run at right angles. The EA metre survey puts the nearer
// one 5 m behind the east wall and the higher one above the long rear hall.
const wall = 'render:#f5f1e2',
  roof = 'ribbedMetal:#8b9baa',
  trim = 'metal:#565861',
  paint = '#f1eee1',
  eaves = 4.72

/** The steel bars divide each pair of opening lights much more finely than the middle post. */
function light(k: Kit, x: number, w: number, bay: number, high: boolean) {
  const bottom = high ? 2.94 : 1.15,
    top = high ? 3.56 : 2.49,
    mid = (bottom + top) / 2,
    h = top - bottom
  windowGlass(k, x, mid, -0.124, w, h, bay, true, bay % 3 ? 'glass:#343b40' : 'glass:#384449')
  // Three of the left-hand high lights are blanked off in the photograph.
  if (high && bay % 2) panel(k, x - w / 4, mid, -0.106, w / 2, h, 'render:#dfd8c9')
  for (const side of [-1, 1]) {
    k.box(x + side * (w / 2 - 0.03), mid, -0.073, 0.06, h, 0.11, paint)
    if (!(high && bay % 2 && side < 0)) panel(k, x + (side * w) / 4, mid, -0.084, 0.032, h, paint)
  }
  k.box(x, mid, -0.061, 0.088, h, 0.116, paint)
  for (const y of [bottom + 0.035, top - 0.035]) panel(k, x, y, -0.042, w, 0.07, paint)
  if (!high) panel(k, x, mid, -0.066, w, 0.037, '#d4d2c8')
  k.box(x, bottom - 0.042, 0.015, w + 0.1, 0.104, 0.31, 'render:#e1dccf')
  if (!high && bay === 1) panel(k, x + 0.42, bottom - 0.05, 0.175, 0.81, 0.043, '#aa8167')
}

/** Face the car park, measuring from the south corner along OSM edge 6. */
function yard(k: Kit, w: number, floor: number) {
  const pier = (l: number, r: number, low: number, high: number) =>
    k.box((l + r) / 2, (low + high) / 2, -0.08, r - l, high - low, 0.16, wall)
  pier(0, w, 3.56, eaves)
  pier(0, w, 2.49, 2.94)
  const centres = [2.12, 6.06, 10, 13.94, 17.88, 21.82, 25.23]
  let end = 0
  for (const [i, x] of centres.entries()) {
    const width = i === 6 ? 1.74 : 2.48
    pier(end, x - width / 2, 2.94, 3.56)
    light(k, x, width, i, true)
    end = x + width / 2
  }
  pier(end, w, 2.94, 3.56)
  end = 0
  for (const i of [1, 2, 3, 4, 5]) {
    const door = i === 3,
      x = door ? 14.72 : centres[i],
      half = door ? 0.52 : 1.24
    pier(end, x - half, -0.25, 2.49)
    if (door) {
      panel(k, x, (2.49 + floor) / 2, -0.095, 1.04, 2.49 - floor, 'enamel:#dbdede')
      for (const s of [-1, 1]) k.box(x + s * 0.49, 1.18, -0.043, 0.06, 2.55, 0.1, paint)
      k.box(x, 2.47, 0.04, 1.15, 0.09, 0.26, paint)
      k.box(x, floor, 0.02, 1.05, 0.09, 0.38, 'castConcrete:#999586')
      k.box(x - 0.36, floor + 0.95, -0.048, 0.058, 0.18, 0.12, trim)
      k.box(x - 0.3, floor + 0.98, 0.016, 0.16, 0.034, 0.037, trim)
      panel(k, x, 1.97, -0.083, 0.31, 0.18, '#415e58')
      k.box(x - 0.9, floor + 0.65, 0.1, 0.73, 1.36, 0.23, 'enamel:#846553')
    } else {
      pier(x - half, x + half, -0.25, 1.15)
      light(k, x, 2 * half, i, false)
    }
    end = x + half
  }
  pier(end, w, -0.25, 2.49)
  k.box(w / 2, 4.19, 0.102, w + 0.12, 0.63, 0.3, 'ribbedMetal:#787f89')
  k.box(w / 2, 3.87, 0.225, w + 0.14, 0.065, 0.095, trim)
  for (const x of [0.52, 12.36]) {
    k.cyl(x, 1.99, 0.117, 0.056, 0.056, 4, 'metal:#5c4841', 8)
    for (const y of [0.72, 2.25, 3.68]) k.box(x, y, 0.085, 0.152, 0.05, 0.194, trim)
  }
}

function atlas(k: Kit, site: Feature) {
  const p = site.points,
    yaw = yawOf(p[6], p[7]),
    at = frameAt(p[6], yaw),
    w = length(p[6], p[7])
  // Retain the steps of the service wings and leave the party walls against
  // w1187640412 and w1187640413 unglazed. The rear windows are estimates.
  const rear = at(0.36, -49.75)
  const long = [p[0], p[1], p[2], p[3], at(-2.18, -10.28), at(26.31, -10.28), p[8], p[9], p[10], rear]
  envelope(k, { ...site, points: long }, 3.06, wall, ({ w }, i) => {
    if (i === 1)
      for (let j = 0; j < 10; j++) glazed(k, (j - 4.5) * (w / 10), 1.12, 2.36, 1.2, { lights: 4, transom: 0.5 })
    if (i === 2) glazed(k, 0.51, 1.29, 1.28, 0.81)
  })
  // The west range stands 23 cm lower. Set its plinth on its own foundation
  // while keeping the surveyed roof level relative to the whole building.
  const west = { ...site, points: [rear, ...p.slice(10)] },
    step = k.scope === 'building' ? 0 : foundationLevel(west) - foundationLevel(site)
  k.at(0, step, 0, 0, () =>
    envelope(k, west, 3.87 - step, wall, ({ w }, i) => {
      if (i === 3) for (let j = -2; j <= 2; j++) glazed(k, (j * w) / 5, 1.41, 2.48, 1.12, { lights: 4 })
    })
  )
  envelope(k, { ...site, points: [p[3], p[4], p[5], at(0.15, -10.58)] }, 2.39, wall, (_, i) => {
    if (i !== 1) return
    panel(k, -0.23, 1.14, 0.05, 1.87, 2.28, 'metal:#655f55')
    k.box(-0.23, 1.12, 0.082, 0.054, 2.27, 0.076, trim)
    k.box(0, 2.35, 0.31, 2.69, 0.13, 0.81, paint)
  })
  // Fit the rear pitch to the returns on both flanks. Its ridge crosses
  // the yard axis at 8.7 m and falls 0.41 m per metre to either eave.
  const [x, z] = at(8.7, -29.62)
  k.at(x, 0, z, yaw + Math.PI / 2, () => {
    k.box(0, 3.39, 0, 36.4, 0.98, 17.6, wall)
    pitched(k, {
      w: 18.2,
      d: 8.8,
      eaves: 3.88,
      ridge: 7.49,
      finish: 'ribbedMetal:#90989e',
      wall,
      trim,
      over: 0.12,
    })
  })
  k.at(p[6][0], 0, p[6][1], yaw, () => {
    k.box(w / 2, (eaves - 0.25) / 2, -5.27, w, eaves + 0.25, 10.22, wall)
    k.at(w / 2, 0, -5.19, 0, () => {
      const ridge = 7.02,
        d = 5.19,
        over = 0.63
      pitched(k, { w: w / 2, d, eaves, ridge, finish: roof, wall: 'render:#d5d5d1', trim, over, verge: 0.23 })
      // The wide sheet joints sit proud of the fine folds on the yard pitch.
      const slope = Math.atan2(ridge - eaves, d),
        run = (d + over) / Math.cos(slope),
        y = ridge - (run * Math.sin(slope)) / 2
      for (let i = 1; i < 21; i++)
        k.box(w * (i / 21 - 0.5), y + 0.006, (d + over) / 2, 0.022, 0.014, run, 'metal:#a0aab2', slope)
    })
    k.at(0, 0, -5.19, -Math.PI / 2, () => {
      for (const x of [-0.89, 2.39]) glazed(k, x, 1.14, 1.88, 1.39, { lights: 3, transom: 0.5 })
      k.box(0, 3.79, 0.048, 10.41, 0.048, 0.116, trim)
      for (const u of [3.83, 4.49]) k.box(u, 2.07, 0.09, 0.037, 3.48, 0.1, trim)
      for (let i = 0; i < 12; i++) k.box(4.16, 0.52 + 0.28 * i, 0.13, 0.66, 0.025, 0.037, trim)
    })
    yard(k, w, k.scope === 'building' ? 0 : k.ground(14.72, 0.33) - foundationLevel(site))
  })
  return true
}

export default {
  id: 'w164348268',
  name: 'Atlas Building',
  view: [-2564.05, -710.14, -2594.15, -730.55, 2.64],
  wall,
  roof,
  eaves,
  roofRise: 2.3,
  mass: atlas,
} satisfies BuildingDetail
