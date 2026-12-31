import type { Feature, Vec2 } from '../../geo'
import { mix, panel, type Point } from '../blocks/botolphMasonry'
import type { Kit } from '../kit'
import { fanlight } from './jesusLaneHouses'
import { glazed, sheet, stack } from './placeParts'
import { deck, fronted, wall } from './regentShopParts'

// No. 61 stands opposite the island. Blue-green sheeting still hangs over
// the thatch in August 2026. Use the earlier view for the shields, timber
// panels, door, left window and canopy hidden by a van and the summer crown.
// https://www.geograph.org.uk/photo/8376621 John Sutton, 3 August 2026
// https://www.geograph.org.uk/photo/8219397 Mr Ignavy, 26 December 2025
// https://www.geograph.org.uk/photo/7565259 Chris, 11 August 2023
const lime = 'render:#eeeae2'
const ochre = 'render:#e4c99e'
const frame = '#404a44'
const reed = 'thatch:#6e6051'
const edge = 'thatch:#534738'
const blue = 'render:#465662'
const cover = '#2c8072'

function front(k: Kit) {
  // Two different wall finishes meet at the right jamb of the low arch.
  panel(k, 5.41, 1.93, 0.012, 4.38, 3.02, ochre)
  panel(k, 1.61, 3.965, 0.026, 3.22, 1.09, lime)
  k.tri([2.45, 3.42, 0.011], [7.6, 3.42, 0.011], [5.11, 6.82, 0.011], ochre)
  for (const x of [0.04, 0.6, 2, 3.22, 3.78, 4.35, 4.92, 5.49, 6.06, 6.63, 7.2, 7.56]) {
    const top = x < 3.22 ? 4.47 : 6.82 - 1.31 * Math.abs(x - 5.11)
    k.box(x, (top + 0.4) / 2, 0.042, 0.06, top - 0.4, 0.081, frame)
  }
  for (const [x, y, w] of [
    [3.8, 2.41, 7.6],
    [5.1, 4.91, 2.99],
    [5.1, 6.27, 0.9],
  ])
    k.box(x, y, 0.058, w, 0.084, 0.092, frame)
  k.box(1.29, 1.36, 0.038, 0.079, 1.95, 0.075, frame)
  k.at(0, 0, 0.055, 0, () => {
    for (const y of [1.24, 3.5]) {
      glazed(k, 1.29, y, 1.33, 0.84, { sill: frame, glass: 'glass:#c1b9aa' })
      for (const x of y === 3.5 ? [1.61] : [0.97, 1.61]) {
        panel(k, x, y + 0.42, 0.032, 0.561, 0.71, '#dcd7c7')
        for (const dx of [-0.18, 0, 0.18]) panel(k, x + dx, y + 0.42, 0.035, 0.042, 0.701, '#c5beac')
      }
    }
    panel(k, 0.97, 3.92, 0.032, 0.561, 0.71, 'glass:#3d413b')
  })
  k.box(1.65, 0.77, 0.07, 0.54, 0.69, 0.102, 'enamel:#526058')

  const x = 2.77,
    door = '#25322c'
  k.box(x, 1.04, 0.068, 0.84, 2.02, 0.056, door)
  for (const s of [-1, 1]) k.box(x + s * 0.45, 1.04, 0.072, 0.078, 2.08, 0.089, '#f5f3eb')
  fanlight(k, x, 2.05, 0.42, 0.17, 0.1, 0, door)
  for (let i = -2; i <= 2; i++) k.box(x + i * 0.15, 0.96, 0.101, 0.014, 1.77, 0.015, '#1e2823')
  k.box(x, 1.87, 0.117, 0.83, 0.06, 0.036, frame)
  k.box(x + 0.309, 0.97, 0.13, 0.037, 0.174, 0.056, 'metal:#c29b68')
  k.box(x, 0.052, 0.121, 0.98, 0.112, 0.262, 'stone:#9d8c77')

  for (const u of [4.08, 5.81]) {
    panel(k, u, 4.12, 0.03, 0.215, 0.214, '#c09b6c')
    k.tri([u - 0.108, 4.015, 0.03], [u + 0.108, 4.015, 0.03], [u, 3.898, 0.03], '#b09264')
    for (const y of [4.075, 4.17]) panel(k, u, y, 0.036, 0.118, 0.036, '#926e4a')
  }

  // The short return to the right of the gable is set back under the covered eaves.
  k.box(7.29, 3.86, -0.162, 1.058, 1.19, 0.24, lime)
  for (const u of [7.33, 7.79]) k.box(u, 3.86, -0.025, 0.055, 1.19, 0.067, frame)
  k.box(7.29, 4.01, -0.021, 1.082, 0.063, 0.065, frame)

  // The shallow ridged canopy cuts across the front below the shields.
  k.box(4.12, 3.24, 0.28, 7.04, 0.081, 0.653, 'metal:#706d62', 0.654)
  for (let i = 0; i <= 37; i++) k.box(0.6 + i * 0.19, 3.274, 0.313, 0.024, 0.03, 0.655, 'metal:#8c8779', 0.654)
  for (const u of [0.63, 2.04, 3.23, 4.93, 6.65, 7.53]) k.rod(u, 2.69, 0.035, u, 3.036, 0.463, 0.032, frame, 5)
}

// Keep a solid dark lip below the thatch. The visible cover on the left
// fans out towards the valley where the gable meets the higher ridge.
function fall(k: Kit, a: Point, b: Point, c: Point, d: Point, finish = reed) {
  const under = ([x, y, z]: Point): Point => [x, y - 0.235, z]
  const soffit = ([x, y, z]: Point, [u, , v]: Point): Point => [
    x + (u - x) * 0.173,
    y - 0.235,
    z + (v - z) * 0.173,
  ]
  sheet(k, [a, b, c, d], finish)
  sheet(k, [a, b, under(b), under(a)], edge)
  sheet(k, [a, d, under(d), under(a)], edge)
  sheet(k, [b, c, under(c), under(b)], edge)
  sheet(k, [under(a), under(b), under(c), under(d)], edge)
  sheet(k, [under(a), under(b), soffit(b, c), soffit(a, d)], edge)
}

function roof(k: Kit) {
  // The EA upper returns show a transverse ridge of 6.8m and a long
  // east wing at much the same height, dropping to low eaves at the back.
  const ridge: Point = [5.11, 6.99, -2.68],
    tip: Point = [5.11, 6.99, 0.075]
  fall(k, [-0.17, 4.57, 0.281], [0.94, 4.57, 0.281], [1.1, 6.99, -2.68], [-0.17, 6.99, -2.68])
  fall(k, [0.94, 4.57, 0.281], [3.34, 4.57, 0.281], ridge, [1.1, 6.99, -2.68], cover)
  for (let i = 0; i < 7; i++) {
    const x = 1.04 + 0.328 * i,
      u = 1.3 + 0.527 * i
    k.tri([x - 0.053, 4.565, 0.293], [x + 0.022, 4.516, 0.34], [u, 6.91, -2.529], i % 2 ? '#36867e' : '#387e7b')
    k.tri([x + 0.022, 4.516, 0.34], [x + 0.083, 4.565, 0.293], [u, 6.91, -2.529], '#2d7672')
  }
  fall(k, [6.86, 4.57, 0.281], [8.2, 4.57, 0.281], [8.2, 6.99, -2.68], ridge, '#55534f')
  fall(k, [-0.17, 4.57, -5.64], [8.2, 4.57, -5.64], [8.2, 6.99, -2.68], [-0.17, 6.99, -2.68])
  fall(k, [3.34, 4.57, 0.281], [3.34, 4.57, 0.336], tip, ridge, cover)
  fall(k, [7.81, 3.34, 0.195], [7.81, 3.34, -2.68], ridge, tip)

  const bend: Point = [5.33, 6.9, -9.3],
    back: Point = [5.56, 6.8, -16.43]
  fall(k, [2.18, 2.58, -2.68], [2.5, 2.58, -9.3], bend, ridge)
  fall(k, [2.5, 2.58, -9.3], [2.88, 2.58, -17.17], back, bend)
  fall(k, [8.17, 2.58, -2.68], [8.56, 2.58, -9.3], bend, ridge)
  fall(k, [8.56, 2.58, -9.3], [8.26, 2.58, -15.59], back, bend)
  stack(k, 5.1, -0.164, 6.04, 8.14, 'stock:#eed3a1', 1)
  k.box(5.1, 6.17, -0.136, 0.704, 0.112, 0.686, 'metal:#787669')
  stack(k, 2.68, -2.83, 5.94, 6.98, 'stock:#8e785f', 1)
}

function gable(k: Kit, w: number) {
  const h = 4.48,
    top = 6.825
  k.tri([0, h, 0], [w, h, 0], [w / 2, top, 0], lime)
  for (let i = 0; i <= 8; i++) {
    const y = top - 2 * Math.abs(i / 8 - 0.5) * (top - h)
    k.box((w * i) / 8, (y + 2.4) / 2, 0.028, 0.064, y - 2.4, 0.074, frame)
  }
  for (const y of [2.41, 4.46]) k.box(w / 2, y, 0.045, w, 0.09, 0.076, frame)
}

export function greenManHouse(k: Kit, site: Feature) {
  fronted(k, site, 6, (ring, foot) => {
    const face = (a: Vec2, b: Vec2, high: number, trim?: (w: number) => void) =>
      wall(k, a, b, [foot, high], lime, {
        trim(w) {
          k.box(w / 2, (foot + 0.415) / 2, 0.032, w, 0.415 - foot, 0.069, blue)
          trim?.(w)
        },
      })
    const [a, b, c, d, e, f, g] = ring
    const end = mix(a, b, 0.58)
    face(g, a, 3.42, () => front(k))
    face(f, g, 4.48, (w) => gable(k, w))
    face(a, end, 4.48, (w) => gable(k, w))
    face(e, f, 4.48)
    face(end, b, 2.55, (w) => glazed(k, w / 2, 0.87, 1.34, 1.12))
    face(b, c, 2.55, (w) => glazed(k, w / 2, 0.85, 1.4, 1.1))
    face(c, d, 2.55, (w) => glazed(k, w / 2, 0.83, 1.26, 1.08))
    face(d, e, 2.55, (w) => {
      for (const u of [0.24, 0.74]) glazed(k, w * u, 0.81, 1.35, 1.12)
    })
    k.tri([c[0], 2.55, c[1]], [d[0], 2.55, d[1]], [5.56, 6.77, -16.18], lime)
    k.box(5.19, 3.46, -5.401, 5.58, 2.022, 0.094, lime)
    deck(k, ring, 2.48, lime)
    roof(k)
  })
}
