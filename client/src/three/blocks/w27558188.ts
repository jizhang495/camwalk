import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { plane } from '../regional/conduitShell'
import { face, wall } from '../regional/trumpingtonRowParts'
import { at, mix, panel, sheet } from './botolphMasonry'
import { band } from './cosinGables'
import type { BuildingDetail } from './types'

// Roberts and Clarke's U around the lawn. The brick piers carry straight
// through the metal bands. The lower rooms sit half a flight above the grass.
const stock = 'stock:#e5c39e',
  light = 'stock:#f0d1ac',
  dark = 'metal:#443830'
const metal = 'metal:#aaa89c',
  aluminium = 'metal:#cac8b9',
  tile = 'slate:#796b64'
const base = -1.1,
  eaves = 9.5,
  ridge = 10.5
const glass = ['glass:#63707e', 'glass:#454f5d', 'glass:#596570', 'glass:#414956']

function eave(k: Kit, w: number) {
  band(k, [-0.028, w + 0.028], [9.25, eaves], 0.45, dark, 0.24)
  band(k, [-0.05, w + 0.05], [9.41, eaves + 0.014], 0.51, '#74645d')
}

// Use single sheets across a run for the narrow ribs in the cladding and
// across the sills. The piers in front hide the ends of the individual panes.
function lawn(k: Kit, w: number, bays: number) {
  const pitch = (w - 0.34) / bays
  const rail = (height: number, out: number, thick: number, tint: string) =>
    panel(k, w / 2, height, out, w - 0.25, thick, tint)
  for (const h of [3.59, 6.52]) {
    band(k, [0.13, w - 0.13], [h - 0.13, h + 1.03], 0.067, metal, 0.45)
    rail(h - 0.035, 0.08, 0.15, dark)
    for (let i = 1; i <= 6; i++) rail(h + i * 0.131, 0.075, 0.027, '#746f66')
    rail(h + 0.94, 0.086, 0.09, aluminium)
    rail(h + 1.49, 0.011, 0.091, aluminium)
    rail(h + 2.76, 0, 0.105, dark)
  }
  for (let i = 0; i <= bays; i++) {
    const x = 0.17 + pitch * i
    k.box(x, 4.22, -0.19, 0.34, 10.54, 0.72, i % 4 === 1 ? light : stock)
    if (i % 4 === 0) k.box(x, 4.2, 0.186, 0.079, 10.47, 0.092, dark)
    if (i === bays) break
    const mid = x + pitch / 2,
      span = pitch - 0.3
    for (let level = 0; level < 3; level++) {
      const low = [1.72, 4.53, 7.46][level],
        high = [3.52, 6.43, 9.37][level]
      const y = (high + low) / 2,
        h = high - low,
        z = level ? -0.09 : -0.39
      const seed = (i * 7 + level * 3 + i * level) % 13
      panel(k, mid, y, z, span, h, glass[seed % 4], 1, 0.72)
      // Curtains sit just behind the rails of the two sliding lights.
      if (seed !== 5) {
        const folds = 2 + (seed % 5)
        const from = mid + (seed % 2 ? span / 2 - 0.22 * folds : -span / 2)
        const fabric = seed % 3 ? '#c4c5ba' : '#b5b9a2'
        for (let i = 0; i < folds; i++) {
          const l = from + i * 0.22,
            r = l + 0.22,
            depth = z + 0.013
          sheet(k, [l, high, depth], [l, low, depth], [r, low, depth], [r, high, depth], fabric, 0.96, 0.62)
        }
      }
      panel(k, mid, y, z + 0.036, 0.067, h, aluminium)
      for (const s of [-1, 1]) panel(k, mid + s * (span / 2 - 0.04), y, z + 0.055, 0.08, h, dark)
    }
    panel(k, mid, 0.42, -0.39, span, 2.68, '#f4f2e6')
    panel(k, mid, 1.75, -0.35, span, 0.099, metal)
    // Compress the steps and terrace screens to the mapped edge.
    const steps = i % 4 === 0 || i % 4 === 3
    if (steps) {
      const side = i % 4 === 0 ? -1 : 1
      k.box(mid + side * 0.51, 0.47, -0.14, span - 1.06, 3.18, 0.68, stock)
      const door = mid - side * (span / 2 - 0.55)
      panel(k, door, 1.23, -0.37, 0.93, 1.09, '#e6e6d9')
      for (let j = 0; j < 5; j++)
        band(
          k,
          [door - 0.53, door + 0.53],
          [0.68 - j * 0.18, 0.86 - j * 0.18],
          -0.14 + j * 0.08,
          '#514d48',
          0.42
        )
    } else k.box(mid, 0.47, -0.14, span, 3.18, 0.68, stock)
  }
  eave(k, w)
}

// A private covered path, w157556286, joins the north and west sides to
// the corner of the lawn. The walk's footprint is still solid here.
function grille(k: Kit, w: number) {
  for (const y of [0.19, 1.03, 2.59]) k.box(w / 2, y, 0, w, 0.07, 0.08, dark)
  const count = Math.round(w / 0.19)
  for (let i = 0; i <= count; i++) k.box((i * w) / count, 0.84, 0, 0.033, 3.63, 0.05, dark)
  k.box(w / 2, 0.84, 0.026, 0.086, 3.63, 0.09, dark)
}

function corner(k: Kit, w: number) {
  grille(k, w)
  panel(k, w / 2, 6.28, -0.22, w, 6.32, 'stock:#a78c70', 0.69, 0.32)
  for (const y of [3.27, 6.32]) band(k, [0, w], [y, y + (y > 5 ? 1.28 : 0.22)], 0.065, stock, 0.31)
  for (const x of [0.1, w - 0.1]) k.box(x, 6.35, -0.15, 0.2, 6.2, 0.48, stock)
  eave(k, w)
}

function outer(k: Kit, w: number, bays: number, gap?: Vec2) {
  if (gap) {
    const [a, b] = gap
    wall(k, [0, a], [base, eaves], stock)
    wall(k, [b, w], [base, eaves], stock)
    wall(k, [a, b], [3.16, eaves], stock)
    k.at(a, 0, 0, 0, () => grille(k, b - a))
  } else wall(k, [0, w], [base, eaves], stock)
  const pitch = w / bays
  for (let i = 0; i < bays; i++) {
    const x = (i + 0.5) * pitch
    for (const y of [2.49, 5.32, 8.25]) {
      if (gap && y < 3 && x > gap[0] - 0.77 && x < gap[1] + 0.77) continue
      const width = i % 4 === 0 ? 0.81 : 1.47
      panel(k, x, y, 0.016, width, 1.51, dark)
      panel(k, x, y, 0.028, width - 0.14, 1.37, glass[i % 4], 1, 0.67)
      panel(k, x, y - 0.26, 0.042, width, 0.055, metal)
      if (width > 1) panel(k, x, y, 0.041, 0.053, 1.38, metal)
      k.box(x, y - 0.76, 0.07, width + 0.06, 0.071, 0.16, aluminium)
    }
    if (i % 4 === 2) k.box(x + pitch / 2, 4.17, 0.047, 0.09, 10.5, 0.106, dark)
  }
  eave(k, w)
}

function gable(k: Kit, w: number) {
  wall(k, [0, w], [base, eaves], stock)
  k.tri([0, eaves, 0], [w, eaves, 0], [w / 2, ridge, 0], stock)
  const angle = Math.atan2(ridge - eaves, w / 2)
  for (const s of [-1, 1]) {
    k.box(w / 2 + (s * w) / 4, 10, 0.052, Math.hypot(1, w / 2) + 0.06, 0.16, 0.14, dark, 0, 0, -s * angle)
    k.box(w / 2 + s * (w / 2 - 0.13), 4.21, 0.046, 0.079, 10.53, 0.107, dark)
  }
}

function slopes(k: Kit, p: Vec2[]) {
  // The ridge turns twice. Join the valley and hip planes at the midpoint
  // of each pair of corners to leave the east side of the court open.
  const inside = [p[47], p[39], p[33], p[27]],
    outside = [p[0], p[9], p[19], p[26]]
  const top = inside.map((v, i) => mix(v, outside[i], 0.5))
  for (let i = 0; i < 3; i++) {
    for (const edge of [inside, outside])
      plane(k, [at(edge[i], eaves), at(edge[i + 1], eaves), at(top[i + 1], ridge), at(top[i], ridge)], tile)
    k.rod(...at(top[i], ridge), ...at(top[i + 1], ridge), 0.079, tile, 6)
  }
  // The 2023 design statement confirms the existing panels on the south
  // pitch of the north range. Leave the other proposed pitches alone.
  const onSlope = (u: number, v: number) =>
    at(mix(mix(inside[2], inside[3], u), mix(top[2], top[3], u), v), eaves + v + 0.08)
  for (let j = 0; j < 12; j++) {
    const a = 0.18 + j * 0.062,
      b = a + 0.061
    plane(k, [onSlope(a, 0.18), onSlope(b, 0.18), onSlope(b, 0.91), onSlope(a, 0.91)], 'metal:#303943')
  }
  for (const v of [top[1], top[2]]) {
    k.box(v[0], 11, v[1], 0.73, 2.15, 0.67, stock)
    k.box(v[0], 12.09, v[1], 0.83, 0.13, 0.79, 'stone:#baad92')
  }
}

export default {
  id: 'w27558188',
  name: 'Cosin Court, Peterhouse',
  view: [194.79, 328.903, 205.854, 354.69, 4.275],
  mass(k, site) {
    const p = site.points
    const dist = (a: number, b: number) => Math.hypot(p[b][0] - p[a][0], p[b][1] - p[a][1])
    face(k, p[47], p[39], (w) => lawn(k, w, 13))
    face(k, p[39], p[33], (w) => lawn(k, w, 10))
    face(k, p[33], p[32], (w) => corner(k, w))
    face(k, p[32], p[27], (w) => lawn(k, w, 8))
    face(k, p[27], p[26], (w) => gable(k, w))
    face(k, p[26], p[19], (w) => outer(k, w, 12, [dist(26, 21), dist(26, 20)]))
    face(k, p[19], p[9], (w) => outer(k, w, 16, [dist(19, 18), dist(19, 17)]))
    face(k, p[9], p[0], (w) => outer(k, w, 15))
    face(k, p[0], p[47], (w) => gable(k, w))
    const tunnel: Vec2[] = [p[33], [172.12, 330.92], p[17], p[18], [170.95, 328.47], p[20], p[21], p[32]]
    for (const i of [0, 1, 3, 4, 6])
      face(k, tunnel[i], tunnel[i + 1], (w) => wall(k, [0, w], [base, 3.18], 'stock:#927357'))
    for (const indices of [
      [0, 1, 4, 5, 6, 7],
      [1, 2, 3, 4],
    ])
      plane(
        k,
        indices.map((i) => at(tunnel[i], 3.16)),
        '#665851',
        true
      )
    slopes(k, p)
    return true
  },
} satisfies BuildingDetail
