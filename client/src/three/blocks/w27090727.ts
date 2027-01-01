import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { at, sheet, stroke, masonry, opening, panel, sash, trim, type Opening } from './botolphMasonry'
import {
  arch,
  between,
  downpipe,
  edge,
  gault,
  iron,
  lead,
  light,
  pitch,
  slate,
  stone,
  wall,
} from './darwinCollege'
import { columns, depth } from '../regional/places/plans/hermitageVeranda'
import { hermitageWisteria } from './hermitageWisteria'
import type { BuildingDetail } from './types'

// The Hermitage. Historic England 1320391 and the Silver Street survey
// elevation in Cambridge's 2 April 2025 plans pack p 23. Dimensions in metres.
const low = 7.46
const high = 10.42
const lintel = 'stock:#ab9b83'
const later = 'stock:#c3b79e'

function course(k: Kit, w: number, top: number, openings: Opening[], brick: string, bow = false) {
  masonry(k, w, -0.46, top, brick, openings)
  for (const o of openings) {
    sash(k, o, o.head > 4 ? '#55616b' : '#424e53')
    if (bow) arch(k, o.x, o.head - 0.036, o.w, 0.072, 0.19)
    else k.box(o.x, o.head + 0.135, 0.012, o.w + 0.16, 0.255, 0.056, lintel)
  }
  if (bow) return
  k.box(0, top - 0.054, 0.041, w + 0.036, 0.162, 0.323, stone)
  k.box(0, top, 0.139, w + 0.084, 0.098, 0.119, iron)
}

// The wide, boarded oriel crosses both bands in the later four-bay part.
// Its sloping cheeks return to the masonry at each side.
function oriel(k: Kit, x: number) {
  k.at(x, 0, 0, 0, () => {
    const a: Vec2 = [-0.703, 0.165],
      b: Vec2 = [0.703, 0.165]
    k.box(0, 4.04, -0.029, 1.824, 5.424, 0.203, trim)
    const apex: Vec2 = [0, -0.016]
    const faces: [Vec2, Vec2][] = [
      [[-0.95, 0], a],
      [a, b],
      [b, [0.95, 0]],
    ]
    for (const [l, r] of faces) {
      edge(k, l, r, (w) => {
        k.box(0, 4.022, -0.04, w + 0.022, 5.423, 0.079, trim)
        for (const y of [2.491, 5.886]) {
          const h = y < 4 ? 1.944 : 1.476
          panel(k, 0, y, 0.012, w - 0.047, h, 'glass:#354657')
          panel(k, 0, y, 0.024, w, 0.05, trim)
          if (w > 1) panel(k, 0, y, 0.026, 0.055, h, trim)
        }
        for (const y of [1.391, 3.497, 5.179, 6.717]) k.box(0, y, 0.041, w + 0.031, 0.078, 0.057, stone)
      })
      pitch(k, l, r, 6.795, apex, apex, 7.013, lead)
    }
    k.box(0, 6.762, 0.098, 2.112, 0.098, 0.456, lead)
  })
}

function front(k: Kit, w: number, west: boolean) {
  const xs = west ? [-2.301, 1.081, 4.148] : [-6.882, -3.474, -0.846, 2.813, 5.436, 7.958]
  const holes: Opening[] = []
  for (const x of xs) {
    const height = west ? 1.935 : 2.269
    holes.push(opening(x, 1.137, 3.372 - height, 3.372), opening(x, 1.096, 5.107, 6.988))
  }
  if (west) for (const x of [-5.481, ...xs]) holes.push(opening(x, 1.111, 8.461, 9.993))
  course(k, w, west ? high : low, holes, west ? later : gault)
  const left = -4.409
  for (const y of [3.781, 4.968]) {
    if (!west) k.box(0, y, 0.026, w, 0.149, 0.129, stone)
    else k.box((left + w / 2) / 2, y, 0.026, w / 2 - left, 0.149, 0.129, stone)
  }
  k.box(0, 0.066, 0.016, w, 0.805, 0.126, 'stock:#b8ad98')
  k.box(0, 0.492, 0.044, w, 0.087, 0.149, stone)
  if (west) {
    k.box(0, 7.412, 0.041, w, 0.138, 0.155, stone)
    oriel(k, -5.382)
    downpipe(k, -0.521, high, -0.199)
  } else {
    downpipe(k, 1.233, low, -0.251)
    k.rod(1.233, 5.263, 0.077, 2.01, 5.813, 0.077, 0.052, iron, 5)
    k.rod(2.01, 5.813, 0.077, 2.01, low, 0.077, 0.052, iron, 5)
  }
}

// The footprint turns in short chords. The pale underside and dark gutter
// continue smoothly over the corners of the bow, under a single conical roof.
function bowRoof(k: Kit, centre: Vec2, west: Vec2) {
  const start = Math.atan2(west[1] - centre[1], west[0] - centre[0])
  const point = (i: number, r: number): Vec2 => [
    centre[0] + r * Math.cos(start - (i * Math.PI) / 24),
    centre[1] + r * Math.sin(start - (i * Math.PI) / 24),
  ]
  const bottom = low - 0.171
  for (let i = 0; i < 24; i++) {
    const a = point(i, 3.99),
      b = point(i + 1, 3.99)
    pitch(k, a, b, low, centre, centre, 9.034, slate)
    sheet(k, at(point(i, 2.88), bottom), at(point(i + 1, 2.88), bottom), at(b, bottom), at(a, bottom), trim)
    sheet(k, at(a, bottom), at(b, bottom), at(b, low - 0.103), at(a, low - 0.103), trim)
    sheet(k, at(a, low - 0.103), at(b, low - 0.103), at(b, low), at(a, low), iron)
  }
}

// Four iron supports with winding cast vines and carved feet (HE 1320391).
function verandaPost(k: Kit, x: number, z: number, head: number) {
  k.box(x, 0.316, z, 0.244, 0.787, 0.244, stone)
  k.box(x, 0.71, z, 0.273, 0.072, 0.273, stone)
  k.cyl(x, (0.727 + head) / 2, z, 0.053, 0.068, head - 0.727, iron, 7)
  k.cyl(x, 0.822, z, 0.076, 0.105, 0.159, iron, 7)
  k.cyl(x, head - 0.098, z, 0.113, 0.062, 0.196, iron, 7)
  for (let i = 0; i < 10; i++) {
    const y = 0.914 + ((head - 1.19) * i) / 10
    const next = y + (head - 1.19) * 0.1
    const r = (i % 2) * 2 - 1
    stroke(k, x + 0.057 * r, y, x - 0.057 * r, next, z + 0.066, 0.024, iron)
    stroke(k, x + 0.057 * r, y, x + 0.11 * r, y + 0.09, z + 0.064, 0.034, iron)
  }
}

function garden(k: Kit, w: number) {
  const holes = [-4.71, -1.856, 1.844, 4.438].map((x) => opening(x, 1.179, 5.08, 6.9))
  holes.push(opening(1.976, 1.302, 0.724, 3.269), opening(4.481, 1.316, 0.724, 3.269))
  course(k, w, low, holes, gault)
  k.box(-4.558, 1.938, 0.036, 3.594, 3.004, 0.153, stone)
  for (const x of [-5.39, -3.724]) k.at(x, 0, 0.111, 0, () => light(k, 0, 2.006, 1.572, 2.591, 3, 4))
  k.box(-4.514, 3.538, 0.077, 4.004, 0.174, 0.584, lead, 0.132)
  k.box(-1.326, 1.455, 0.019, 1.854, 2.749, 0.135, trim)
  k.at(0, 0, 0.098, 0, () => light(k, -1.326, 1.519, 1.639, 2.303, 4, 4))
  k.box(-1.326, 1.477, 0.177, 0.093, 2.567, 0.091, trim)
  k.box(-1.326, 0.096, 0.092, 2.077, 0.142, 0.286, stone)
  // The four feet share the garden plan. The first stands inside the bend of w143469266.
  k.box(3.005, 3.794, 0.643, 6.754, 0.151, 1.479, slate, 0.251)
  k.box(3.005, 3.592, 1.297, 6.803, 0.127, 0.136, iron)
  for (const x of columns) {
    verandaPost(k, x, depth, 3.57)
    k.box(x, 3.621, 0.682, 0.083, 0.117, 1.205, iron)
    k.rod(x, 2.97, depth, x, 3.65, 0.57, 0.041, iron, 5)
  }
}

export default {
  id: 'w27090727',
  name: 'The Hermitage on Silver Street',
  partOf: 'w138164880',
  view: [-297.334, 347.926, -281.264, 369.298, 4.717],
  wall: gault,
  roof: slate,
  eaves: low,
  roofRise: 2.403,
  mass(k, { points: p }) {
    // The tall range is only one room deep. Continue the low roof
    // behind it to the link with the dining hall.
    const change = between(p[14], p[15], 0.613)
    const corner = between(p[13], p[14], 0.593)
    const back = between(corner, p[0], 0.613)
    edge(k, p[14], change, (w) => front(k, w, false))
    edge(k, change, p[15], (w) => front(k, w, true))
    edge(k, p[15], p[0], (w) => wall(k, w, high, later))
    edge(k, back, change, (w) => wall(k, w, high, later, low - 0.04))
    edge(k, p[0], back, (w) => wall(k, w, high, later, low - 0.04))
    const middle = between(change, back),
      outer = between(p[15], p[0])
    const a = between(middle, outer, 0.211),
      b = between(middle, outer, 0.807)
    pitch(k, change, p[15], high, a, b, 12.532, slate)
    pitch(k, p[15], p[0], high, b, b, 12.532, slate)
    pitch(k, p[0], back, high, b, a, 12.532, slate)
    pitch(k, back, change, high, a, a, 12.532, slate)
    edge(k, p[15], p[0], () => {
      k.box(0.92, 11.446, -0.44, 1.348, 3.864, 0.894, later)
      k.box(0.92, 13.39, -0.44, 1.411, 0.123, 0.988, stone)
    })
    // A low screen at the turn towards Newnham Road. Keep the link set
    // back behind it. The street glazing in the 2025 proposal is future work.
    for (let i = 0; i < 3; i++)
      edge(k, p[i], p[i + 1], (w) => {
        wall(k, w, 3.324, later)
        k.box(0, 3.338, 0.018, w + 0.043, 0.114, 0.301, stone)
      })
    pitch(k, p[1], p[2], 3.324, p[0], p[3], 3.375, lead)
    edge(k, p[0], p[3], (w) => {
      wall(k, w, low, gault, 3.321)
      k.box(0, 5.659, 0.008, w - 0.979, 2.35, 0.119, 'glass:#4c565e')
      for (const x of [-0.788, 0.788]) k.box(x, 5.659, 0.084, 0.061, 2.356, 0.062, iron)
    })
    edge(k, p[3], p[4], (w) => wall(k, w, low, gault))
    edge(k, p[4], p[5], (w) => garden(k, w))
    const bow = between(p[5], p[12])
    for (let i = 5; i <= 11; i++) {
      edge(k, p[i], p[i + 1], (w) => {
        const lights = [6, 7, 9].includes(i)
          ? [opening(0, 1.123, 0.824, 3.323), opening(0, 1.122, 4.828, 6.994)]
          : []
        course(k, w, low, lights, gault, true)
        if (i === 7) k.at(-w / 2, 0, 0, 0, () => hermitageWisteria(k))
        k.box(0, 3.881, 0.026, w + 0.055, 0.114, 0.151, stone)
      })
    }
    bowRoof(k, bow, p[5])
    edge(k, p[12], p[13], (w) =>
      course(k, w, low, [opening(0.187, 1.241, 0.752, 3.277), opening(0.187, 1.223, 5.016, 6.966)], gault)
    )
    edge(k, p[13], p[14], (w) => wall(k, w, low, gault))
    const east = between(p[14], p[13])
    // Close the low pitches on the actual bends of the garden wall.
    // The ridge passes behind the return of the taller four-bay range.
    const l = between(east, p[4], 0.186),
      r = between(back, p[4], 0.378)
    const step = between(l, r, 0.789)
    pitch(k, p[14], change, low, l, step, 9.863, slate)
    pitch(k, change, back, low, step, step, 9.863, slate)
    pitch(k, back, p[0], low, step, r, 9.863, slate)
    pitch(k, p[0], p[3], low, r, r, 9.863, slate)
    pitch(k, p[3], p[4], low, r, r, 9.863, slate)
    const left = between(l, r, 0.181)
    const right = between(l, r, 0.47)
    pitch(k, p[4], p[5], low, r, right, 9.863, slate)
    pitch(k, p[5], p[12], low, right, left, 9.863, slate)
    pitch(k, p[12], p[13], low, left, l, 9.863, slate)
    pitch(k, p[13], p[14], low, l, l, 9.863, slate)
    edge(k, p[12], p[5], (w) => k.tri([-w / 2, low, 0], [w / 2, low, 0], [0, 9.034, 0], slate))
    edge(k, p[14], change, () => {
      for (const x of [-5.174, 6.71]) {
        k.box(x, 9.724, -6.915, 0.762, 2.085, 1.136, gault)
        k.box(x, 10.816, -6.915, 0.948, 0.178, 1.297, stone)
        k.cyl(x, 11.015, -6.915, 0.128, 0.178, 0.259, lead, 8)
      }
    })
    return true
  },
} satisfies BuildingDetail
