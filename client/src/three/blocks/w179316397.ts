import type { Kit } from '../kit'
import { glazed, pitched, sheet } from '../regional/placeParts'
import { opening, panel, stroke } from './botolphMasonry'
import { collegeGlazing } from './collegeGlazing'
import { run } from './grantchesterCottages'
import { cornice, face, iron, lights, pipe, red, rooflight, stock, surround, white } from './grantchesterSchool'
import type { BuildingDetail } from './types'

// 1867 village school. N Chadwick, 17 February 2017, and John Sutton,
// 1 January 2019. https://www.geograph.org.uk/photo/5394653 and /6013606.
const tile = 'agedClay:#493e31'
const w = 12.43,
  half = 3.56,
  eaves = 4.293,
  top = 8.478
const over = 0.203,
  foot = eaves - (over * (top - eaves)) / half

function front(k: Kit) {
  const left = opening(2.73, 1.484, 2.056, 3.48),
    right = opening(9.944, 1.519, 2.056, 3.48)
  const door = opening(6.357, 1.854, 1.049, 3.48, 0.215)
  face(k, w, eaves, [left, door, right])
  for (const [i, o] of [left, right].entries()) lights(k, o, 3, 'school', i + 5)
  // The central opening is a glazed pair with full-height sidelights.
  surround(k, door, false)
  const y = (door.head + door.sill) / 2,
    h = door.head - door.sill
  const paint = 'enamel:#b75647'
  collegeGlazing(k, door.x, y, -door.depth, door.w, h, { style: 'sash', seed: 4, curtain: 'parted' })
  for (const dx of [-0.886, -0.459, 0, 0.459, 0.886]) k.box(door.x + dx, y, -0.162, 0.081, h, 0.096, paint)
  for (const dy of [-1, 0, 1])
    k.box(door.x, y + (dy * (h - 0.084)) / 2, -0.126, dy ? door.w : 0.977, 0.09, 0.077, paint)
  k.box(door.x, door.sill - 0.038, 0.016, 2.03, 0.083, 0.237, '#a79a85')
  k.box(door.x - 0.093, y + 0.071, -0.065, 0.111, 0.035, 0.033, iron)
  cornice(k, w, 3.992)
  for (const x of [0.173, 4.423, 8.392, w - 0.194]) {
    k.box(x, 1.95, 0.091, 0.321, 4.112, 0.233, stock)
    k.box(x, 1.014, 0.254, 0.36, 2.282, 0.404, stock)
    k.box(x, 2.953, 0.207, 0.326, 1.696, 0.261, stock, -0.145)
    k.box(x, 3.515, 0.32, 0.324, 0.356, 0.086, 'stone:#d0c7af')
    for (const t of [-1, 1])
      stroke(k, x - 0.099, 3.513 + t * 0.111, x + 0.099, 3.513 - t * 0.111, 0.367, 0.032, '#887760')
  }
  for (const x of [4.075, 8.733]) pipe(k, x, foot)
  for (const x of [2.51, 10.011]) {
    k.box(x, 0.237, 0.124, 2.044, 0.446, 0.146, 'metal:#bfc3bf', -0.293)
    k.box(x, 0.237, 0.156, 1.968, 0.377, 0.153, 'glass:#a8bed3', -0.293)
  }
}

// The tall east window crosses the eaves. Make a real recess into
// the gable as well as the wall, below the pierced white verge.
function end(k: Kit, east: boolean) {
  const hole = opening(half, 1.844, 2.19, 5.345, 0.192)
  const rise = hole.head - eaves
  const reach = (half * rise) / (top - eaves)
  face(k, reach, eaves)
  k.at(2 * half - reach, 0, 0, 0, () => face(k, reach, eaves))
  k.at(reach, 0, 0, 0, () => face(k, 2 * (half - reach), hole.head, [{ ...hole, x: half - reach }]))
  for (const s of [-1, 1]) {
    const edge = half + s * half,
      x = edge - s * reach
    k.tri([Math.min(edge, x), eaves, 0], [Math.max(edge, x), eaves, 0], [x, hole.head, 0], stock)
    const run = half + over
    const len = Math.hypot(run, top - foot)
    const angle = -s * Math.atan2(top - foot, run)
    k.box(half + (s * run) / 2, (top + foot) / 2 - 0.094, 0.211, len + 0.09, 0.206, 0.076, white, 0, 0, angle)
    if (east) {
      for (let j = 1; j <= 14; j++) {
        const t = j / 15,
          u = half + s * run * t,
          y = top + (foot - top) * t - 0.135
        const a = 0.092 * Math.cos(angle),
          b = 0.092 * Math.sin(angle)
        k.tri([u - a, y - b, 0.251], [u + b, y - a, 0.251], [u + a, y + b, 0.251], '#393937')
      }
    }
  }
  k.tri([reach, hole.head, 0], [2 * half - reach, hole.head, 0], [half, top, 0], stock)
  lights(k, hole, 3, 'school', 8)
  k.box(half, 6.679, 0.018, 0.791, 0.85, 0.074, red)
  panel(k, half, 6.678, 0.059, 0.491, 0.647, '#4c4039')
  for (let i = -3; i <= 3; i++) k.box(half, 6.674 + i * 0.088, 0.083, 0.518, 0.041, 0.072, '#ac795d', 0.321)
  for (const x of [0.78, 6.34]) panel(k, x, 3.73, 0.012, 1.558, 0.062, '#9d6046')
  k.box(half, top - 0.017, 0.231, 0.114, 0.326, 0.103, white)
}

function wing(k: Kit) {
  // Rear return across the north-east corner of the main room.
  const left = 8.85,
    right = 15.132,
    back = -16.732
  const mid = (left + right) / 2
  k.box(mid, 1.798, (back - 7.12) / 2, right - left, 4.542, -back - 7.12, stock)
  k.at(mid, 0, (back - 7.12) / 2, Math.PI / 2, () =>
    pitched(k, {
      w: (-back - 7.12) / 2,
      d: (right - left) / 2,
      eaves: 4.07,
      ridge: 7.71,
      finish: tile,
      wall: stock,
      over: 0.25,
      verge: 0.153,
    })
  )
  k.at(right, 0, -7.12, Math.PI / 2, () => {
    for (const x of [2.051, 5.013, 7.862]) glazed(k, x, 1.83, 1.373, 1.661, { lights: 3, transom: 0.64 })
  })
  k.box(13.831, 1.261, -7.091, 1.931, 2.599, 0.13, 'matte:#844138')
  for (const x of [12.82, 13.831, 14.842]) k.box(x, 1.26, -7.002, 0.084, 2.55, 0.102, '#5c3029')
}

export default {
  id: 'w179316397',
  name: 'The Old School, Grantchester',
  view: [-1611.586, 2625.581, -1601.576, 2616.781, 3.46],
  wall: stock,
  roof: tile,
  eaves,
  roofRise: top - eaves,
  mass(k, b) {
    run(k, b.points[7], b.points[0], () => {
      front(k)
      for (const s of [-1, 1]) {
        k.at(s === 1 ? w : 0, 0, s === 1 ? 0 : -2 * half, (s * Math.PI) / 2, () => end(k, s === 1))
        const z = -half + s * (half + over)
        const a = s > 0 ? -0.236 : w + 0.236,
          d = w - a
        sheet(
          k,
          [
            [a, foot, z],
            [d, foot, z],
            [d, top, -half],
            [a, top, -half],
          ],
          tile
        )
        k.box(w / 2, foot - 0.069, z - 0.11 * s, w + 0.496, 0.157, 0.318, '#3b3631')
        k.box(w / 2, foot - 0.041, z + 0.07 * s, w + 0.574, 0.11, 0.129, iron)
      }
      k.rod(-0.241, top, -half, w + 0.241, top, -half, 0.091, '#8f6f58', 7)
      k.at(w, 0, -2 * half, Math.PI, () => {
        face(k, w, eaves)
        for (const x of [5.77, 9.686]) glazed(k, x, 1.81, 1.425, 1.663, { lights: 3, transom: 0.64 })
      })
      const v = 0.858
      rooflight(
        k,
        6.344,
        foot + (v * (top - eaves)) / half,
        over - v,
        Math.atan2(top - eaves, half),
        1.962,
        1.047,
        3
      )
      wing(k)
    })
    return true
  },
} satisfies BuildingDetail
