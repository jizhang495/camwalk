import type { Kit } from '../kit'
import { school } from '../regional/places/plans/kestrelRise'
import { panel, sheet } from './botolphMasonry'
import { edge } from './kestrelRiseFlats'
import { schoolFront, slate } from './kestrelRiseSchoolFront'
import { flatRoof } from './sidneyCourts'
import type { BuildingDetail } from './types'

const zinc = 'metal:#80868a'
const lime = 'render:#eee4cf'
const eaves = 3.708

// Mono-pitches fall from the square towards the courts. The long
// classroom ranges turn their high sides towards the central street.
function slope(k: Kit, w: number, d: number, high: number, low: number, front = true) {
  const angle = Math.atan2(high - low, d)
  const length = Math.hypot(high - low, d)
  sheet(k, [0, high, 0], [w, high, 0], [w, low, -d], [0, low, -d], zinc)
  if (front) panel(k, w / 2, (high + eaves) / 2, 0, w, high - eaves, slate)
  if (low > eaves) k.box(w / 2, (low + eaves) / 2, -d, w, low - eaves, 0.071, slate)
  for (const x of [0, w]) {
    sheet(k, [x, eaves, 0], [x, eaves, -d], [x, low, -d], [x, high, 0], slate)
    k.box(x, (high + low) / 2, -d / 2, 0.069, 0.096, length + 0.018, zinc, -angle)
  }
  const n = Math.ceil(w / 0.785)
  for (let i = 1; i < n; i++)
    k.box((w * i) / n, (high + low) / 2 + 0.024, -d / 2, 0.029, 0.052, length, zinc, -angle)
}

function roofs(k: Kit) {
  slope(k, 18.19, 11.144, 6.481, 3.749, false)
  k.at(35.592, 0, 0, 0, () => slope(k, 28.34, 11.17, 6.487, 3.731, false))
  k.at(29.463, 0, 0, 0, () => slope(k, 6.141, 11.218, 9.028, 6.834, false))
  // The glass in the sides of the entrance continues back above
  // the adjoining roofs. Its upper edge follows the pitch.
  for (const x of [29.402, 35.667])
    for (let i = 0; i < 6; i++) {
      const d = 0.949 + i * 1.775
      const top = 8.509 - 0.192 * d
      k.box(x, (6.442 + top) / 2, -d, 0.038, top - 6.442, 1.654, 'glass:#58646a')
    }
  k.box(23.831, 4.629, -5.575, 11.341, 1.744, 11.077, slate)
  k.box(23.831, 5.478, -5.555, 11.482, 0.13, 11.193, zinc)
  // The EA roof returns locate the taller assembly range and the
  // stepped spine behind it. The two cross wings meet at lower eaves.
  k.box(32.936, 4.108, -53.512, 7.102, 0.948, 84.72, zinc)
  k.box(19.268, 4.103, -17.435, 10.941, 0.89, 12.617, zinc)
  k.at(-0.398, 0, -23.624, 0, () => slope(k, 29.934, 10.029, 7.289, 6.871))
  for (let i = 0; i < 7; i++) {
    k.box(2.077 + i * 4.056, 6.013, -33.695, 3.439, 0.986, 0.091, 'glass:#59666d')
    k.box(2.076 + i * 4.056, 5.477, -33.72, 3.52, 0.082, 0.205, slate)
  }
  k.at(29.383, 0, -40.118, Math.PI / 2, () => slope(k, 55.729, 9.273, 6.357, 3.744))
  k.at(36.638, 0, -95.87, -Math.PI / 2, () => slope(k, 28.38, 10.47, 6.294, 3.767))
  k.at(36.65, 0, -49.646, 0, () => slope(k, 32.582, 10.834, 5.813, 4.137))
  k.at(36.63, 0, -39.187, 0, () => slope(k, 32.572, 10.459, 5.319, 3.792))
}

// Direct outside doors are part of the teaching wings. Each pane has
// a closed back. No walk-through into private classrooms or courtyards.
function teachingWing(k: Kit, w: number, i: number) {
  const floor = -0.375
  panel(k, w / 2, (floor + eaves) / 2, 0, w, eaves - floor, i === 8 ? 'weatheredOak:#b09370' : lime)
  k.box(w / 2, eaves - 0.114, -0.022, w, 0.232, 0.146, slate)
  k.box(w / 2, 0.057, -0.039, w, 0.476, 0.108, 'concreteBlock:#a9a196')
  if (i === 5 || i === 11 || i === 14) return
  const n = Math.max(1, Math.floor(w / 4.44))
  const bay = w / n
  for (let j = 0; j < n; j++) {
    const x = bay * (j + 0.5)
    const width = Math.min(3.061, bay * 0.668)
    const sill = (i + j) % 3 === 0 ? 0.081 : 0.675
    const h = 3.18 - sill
    panel(k, x, sill + h / 2, 0.033, width, h, slate)
    panel(k, x, sill + h / 2, 0.044, width - 0.135, h - 0.136, 'glass:#778e94', 0.597, 1.031)
    k.box(x, 2.503, 0.056, width, 0.069, 0.068, slate)
    k.box(x + width * 0.132, sill + h / 2, 0.061, 0.065, h, 0.072, slate)
    if (sill < 0.2) k.box(x + width * 0.191, 1.166, 0.103, 0.037, 0.591, 0.068, 'metal:#b4b8b8')
  }
}

const model: BuildingDetail = {
  id: 'w532900372',
  name: 'Trumpington Meadows Primary School',
  view: [-866.309, 3859.788, -852.114, 3871.909, 3.817],
  wall: lime,
  roof: zinc,
  eaves: 6.486,
  roofRise: 2.542,
  mass(k, { points }) {
    if (points.length !== 20) return false
    for (const [i, a] of points.entries()) {
      edge(k, a, points[(i + 1) % points.length], (w) => {
        if (i === 18) {
          schoolFront(k)
          roofs(k)
        } else teachingWing(k, w, i)
      })
    }
    // Keep the lower roof clear of the full-height curtain wall rooms.
    flatRoof(k, [...points.slice(0, 18), school(63.931, -11.146)], eaves, zinc)
    return true
  },
}
export default model
