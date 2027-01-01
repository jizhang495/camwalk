import type { Kit } from '../kit'
import { coat } from '../regional/homeFinish'
import { onPlot, wall } from '../regional/millRoadWork'
import { sheet, type P3 } from '../regional/placeParts'
import { posts, projection } from '../regional/places/plans/abbeyClinic'
import type { BuildingDetail } from './types'

// The clinic is behind the staff bays at the north edge of the car park.
// Hugh Venables, 1 November 2015. https://www.geograph.org.uk/photo/4829837
const cladding = 'ribbedMetal:#343d46'
const trim = 'metal:#4e5354'
const postsFinish = 'enamel:#514539'
const blockwork = { ...coat('painted:#dfc599'), scale: 0.416 }
const shutter = 'enamel:#c4beb0'
const pitch = Math.atan2(5.64 - 2.17, 4.396)

// Each short end rises first as a shallow hip and then more steeply to
// the ridge. Two rooflights sit just below that ridge on the south pitch.
function roof(k: Kit) {
  const z = 0.746,
    back = -8.046,
    centre = -3.65
  const low = 2.17,
    middle = 3.921,
    high = 5.64
  const cut = z - (middle - low) / Math.tan(pitch)
  const left = 1.41,
    right = 10.09
  const west: P3 = [1.54, high, centre],
    east: P3 = [9.96, high, centre]
  for (const s of [1, -1]) {
    const u = s === 1 ? z : back
    const v = s === 1 ? cut : 2 * centre - cut
    const slope: P3[] = [[-0.79, low, u], [12.29, low, u], [right, middle, v], east, west, [left, middle, v]]
    // Split at the two re-entrant corners. An eleven-rib inset keeps
    // the 200 mm standing seams aligned on both trapezoids.
    for (const [a, b, c, d] of [
      [0, 1, 2, 5],
      [5, 2, 3, 4],
    ]) {
      const order = s === 1 ? [a, b, c, d] : [b, a, d, c]
      sheet(
        k,
        order.map((i) => slope[i]),
        cladding
      )
    }
    k.box(5.75, low - 0.12, u, 13.14, 0.232, 0.103, postsFinish)
    k.box(5.75, low - 0.02, u + s * 0.058, 13.176, 0.082, 0.085, trim)
    for (const [a, b] of [
      [0, 5],
      [1, 2],
      [5, 4],
      [2, 3],
    ]) {
      k.rod(...slope[a], ...slope[b], 0.033, trim, 6)
    }
  }
  for (const [x, m, ridge] of [
    [-0.79, left, west],
    [12.29, right, east],
  ] as const) {
    const side: P3[] = [
      [x, low, back],
      [x, low, z],
      [m, middle, cut],
      [m, middle, 2 * centre - cut],
    ]
    sheet(k, x < 0 ? side : [side[1], side[0], side[3], side[2]], cladding)
    sheet(k, x < 0 ? [side[3], side[2], ridge] : [side[2], side[3], ridge], trim)
    k.box(x, low - 0.121, centre, 0.115, 0.233, z - back, postsFinish)
  }
  k.box(5.75, 1.979, centre, 13.08, 0.058, z - back, '#544e40')
  k.box(5.75, high, centre, 8.49, 0.089, 0.127, trim)
  // The standing seams cast narrow shadows down the photographed pitch.
  // The outer ones stop on the hips instead of crossing the return.
  for (let j = 1; j <= 64; j++) {
    const x = -0.79 + j * 0.2
    const inset = Math.min(x + 0.79, 12.29 - x)
    const run =
      inset < 2.2 ? ((z - cut) * inset) / 2.2 : z - cut + (cut - centre) * Math.min(1, (inset - 2.2) / 0.13)
    const rise = run * Math.tan(pitch)
    k.box(x, low + rise / 2 + 0.013, z - run / 2, 0.029, 0.05, Math.hypot(run, rise), 'metal:#293238', pitch)
  }
  for (const x of [4.948, 6.631]) {
    // A dark kerb turns up from the sheet with the glass held inside it.
    const height = low + Math.tan(pitch) * (z + 1.954)
    k.box(x, height + 0.045, -1.954, 0.663, 0.157, 0.844, 'metal:#2e3436', pitch)
    k.box(x, height + 0.108, -1.881, 0.52, 0.029, 0.696, 'glass:#5f737a', pitch)
    k.box(x, height + 0.347, -2.163, 0.683, 0.081, 0.103, trim, pitch)
  }
}

// Both the roller shutters and the metal gate are closed in the photograph.
// Keep the building solid. The appointments and phone numbers on the two
// boards have since changed. Retain just the clinic name.
function front(k: Kit) {
  for (const x of posts) {
    k.box(x, 0.938, projection, 0.079, 2.138, 0.084, postsFinish)
    k.box(x, 1.893, projection / 2, 0.079, 0.088, projection, postsFinish)
  }
  for (const [x, y, w, h] of [
    [3.51, 1.283, 0.892, 0.764],
    [5.654, 0.981, 2.02, 1.856],
    [10.436, 1.279, 0.892, 0.773],
  ]) {
    k.box(x, y, 0.044, w + 0.062, h + 0.054, 0.109, trim)
    k.box(x, y, 0.1, w, h, 0.034, shutter)
    const n = Math.ceil(h / 0.054)
    for (let j = 1; j < n; j++) k.box(x, y - h / 2 + (h * j) / n, 0.121, w, 0.012, 0.011, 'metal:#908c85')
    k.box(x, y - h / 2, 0.135, w + 0.061, 0.034, 0.085, shutter)
  }
  const x = 8.818
  k.box(x, 1.006, 0.042, 0.985, 1.91, 0.118, postsFinish)
  k.box(x, 1.011, 0.103, 0.86, 1.788, 0.026, '#273954')
  for (let j = -5; j <= 5; j++) k.box(x + 0.09 * j, 1.014, 0.223, 0.021, 1.876, 0.026, shutter)
  for (const y of [0.086, 0.591, 1.401, 1.934]) k.box(x, y, 0.242, 0.963, 0.026, 0.031, shutter)
  k.rod(x - 0.436, 0.586, 0.242, x + 0.441, 1.407, 0.242, 0.013, shutter, 5)
  k.box(9.24, 0.82, 0.274, 0.081, 0.14, 0.055, trim)
  k.box(9.729, 1.284, 0.137, 0.361, 0.423, 0.214, 'metal:#bdb3a0')
  k.box(9.729, 1.409, 0.247, 0.232, 0.039, 0.015, postsFinish)
  for (const [u, w, h, finish] of [
    [1.09, 0.751, 0.778, '#393d46'],
    [7.143, 0.769, 0.824, '#284a73'],
  ] as const) {
    k.box(u, 1.138, 0.054, w, h, 0.055, finish)
    const style = { font: 'Arial, sans-serif', height: 0.927, weight: 800 }
    k.sign(u, 1.38, 0.093, 0.629, 0.173, 'RSPCA', 'transparent', '#f7f3ec', 0, style)
    k.sign(u, 1.247, 0.093, 0.481, 0.112, 'CLINIC', 'transparent', '#f7f3ec', 0, style)
    for (let i = 0; i < 6; i++)
      k.box(u, 1.112 - i * 0.052, 0.087, i % 2 ? 0.482 : 0.626, 0.014, 0.008, '#b9bdba')
  }
}

const model: BuildingDetail = {
  id: 'w720861783',
  name: 'RSPCA Clinic',
  aliases: ['RSPCA', 'RSPCA Cambridge and District Branch'],
  view: [2618.62, -609.05, 2615.74, -623.5, 2.45],
  wall: blockwork.tint,
  roof: cladding,
  eaves: 2.17,
  roofRise: 3.47,
  mass(k, site) {
    onPlot(k, site, site.points[0], site.points[1], (plot) => {
      for (const [p, q] of [
        [
          [0, 0],
          [11.5, 0],
        ],
        [
          [11.5, 0],
          [11.5, 7.3],
        ],
        [
          [11.5, 7.3],
          [0, 7.3],
        ],
        [
          [0, 7.3],
          [0, 0],
        ],
      ] as const)
        wall(plot, { p: [...p], q: [...q], tops: 2.012, paint: blockwork })
      roof(k)
      front(k)
    })
    return true
  },
}
export default model
