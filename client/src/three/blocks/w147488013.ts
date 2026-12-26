import type { Kit } from '../kit'
import { pantileUV, type P3 } from '../regional/placeParts'
import { panel } from '../wallPanel'
import { cream, freestone, iron, shadow, sides, white, worn } from './christsCourts'
import type { BuildingDetail } from './types'

// The Darwin Portico at the end of the water channel in the Master's Garden.
// Both square-headed doors and all three arches open onto the same exhibition.
const lime = 'paintedStock:#f5ead9'
const red = 'brick:#b76247'
const inside = 'brick:#854632'
const tile = 'pantile:#c88660'
const spring = 2.103
const cornice = 3.064
const pitch = 1.59
const radius = 0.585
const outer = 0.753
const eye = 0.261

// The unpainted red brick continues round the soffit and across the inside.
// Take the spandrels to the cornice, or down to the lintel below a round eye.
function head(k: Kit, x: number, y: number, r: number, edge: number, round = false) {
  const count = round ? 16 : 12
  const step = ((round ? 2 : 1) * Math.PI) / count
  const point = (i: number, d: number, z: number): P3 => [
    x + Math.cos(i * step) * d,
    y + Math.sin(i * step) * d,
    z,
  ]
  for (let i = 0; i < count; i++) {
    const top = round && i >= count / 2 ? spring : cornice
    const a = point(i, r, 0),
      b = point(i + 1, r, 0)
    const u = point(i, edge, 0),
      v = point(i + 1, edge, 0)
    const c = point(i, r, -0.36),
      d = point(i + 1, r, -0.36)
    k.tri(a, u, v, red)
    k.tri(a, v, b, red)
    k.tri(u, [u[0], top, 0], [v[0], top, 0], lime)
    k.tri(u, [v[0], top, 0], v, lime)
    const p = point(i, edge, -0.36),
      q = point(i + 1, edge, -0.36)
    k.tri(c, d, q, inside)
    k.tri(c, q, p, inside)
    k.tri(p, q, [q[0], top, -0.36], inside)
    k.tri(p, [q[0], top, -0.36], [p[0], top, -0.36], inside)
    const m = i * step * r,
      n = m + step * r
    k.tri(a, b, d, inside, [
      [m, 0],
      [n, 0],
      [n, 0.36],
    ])
    k.tri(a, d, c, inside, [
      [m, 0],
      [n, 0.36],
      [m, 0.36],
    ])
  }
  if (!round) k.box(x, 2.806, 0.013, 0.155, 0.271, 0.083, 'brick:#cf8a64')
}

function arcade(k: Kit) {
  const pier = (x: number, w: number) => {
    k.box(x, 0.983, -0.18, w, 1.982, 0.36, lime)
    k.box(x, 2.006, -0.179, w + 0.041, 0.12, 0.41, red)
    k.box(x, 2.076, -0.177, w + 0.139, 0.069, 0.491, inside)
  }
  const fill = (l: number, r: number) => {
    const mid = (spring + cornice) / 2
    panel(k, (l + r) / 2, mid, 0, r - l, cornice - spring, lime)
    panel(k, (l + r) / 2, mid, -0.36, r - l, cornice - spring, inside)
  }
  // Shallow hanging cords mark the limit of the solid building footprint.
  const cord = (x: number, half: number) => {
    for (const s of sides) k.rod(x, 0.799, -0.043, x + s * half, 0.905, -0.043, 0.013, '#6e3828', 5)
  }
  for (const x of [-pitch, 0, pitch]) {
    head(k, x, spring, radius, outer)
    cord(x, radius)
  }
  for (const s of sides) {
    pier((s * pitch) / 2, pitch - 2 * radius)
    pier(s * 2.417, 0.484)
    const door = s * 3.033
    k.box(door, 2.003, -0.178, 0.748, 0.2, 0.377, red)
    k.box(s * 3.8625, 1.04, -0.18, 0.911, 2.126, 0.36, lime)
    head(k, door, 2.561, 0.179, eye, true)
    cord(door, 0.374)
    for (const [l, r] of [
      [outer, pitch - outer],
      [pitch + outer, 3.033 - eye],
      [3.033 + eye, 4.318],
    ])
      fill(s > 0 ? l : -r, s > 0 ? r : -l)
    k.at(s * 4.318, 0, -0.18, (s * Math.PI) / 2, () =>
      panel(k, 0, (spring + cornice) / 2, 0, 0.36, cornice - spring, lime)
    )
  }
}

function display(k: Kit) {
  // Part of the display in the view from the garden. No readable reproduction.
  panel(k, 0, 1.569, -2.86, 8.041, 3.071, 'paintedStock:#dec9ad')
  for (const [x, colour] of [
    [-2.482, '#ab552a'],
    [-1.553, '#7b8542'],
    [2.563, '#954032'],
  ] as const) {
    k.box(x, 1.453, -2.83, 0.903, 1.472, 0.037, '#e2cc9e')
    panel(k, x, 2.101, -2.801, 0.85, 0.115, colour)
    for (let i = 0; i < 4; i++) panel(k, x - 0.193, 1.891 - i * 0.113, -2.8, 0.351, 0.039, '#a08f69')
    panel(k, x + 0.183, 1.671, -2.8, 0.275, 0.431, '#937a57')
  }
  k.box(1.486, 1.056, -2.854, 0.787, 2.059, 0.126, shadow)
  for (const x of [1.25, 1.486, 1.722]) panel(k, x, 1.876, -2.785, 0.191, 0.369, 'glass:#5b6173')

  // Dark bronze beard and coat over a stepped stone pedestal.
  k.at(0, 0, -1.561, 0, () => {
    const bronze = 'metal:#384337'
    k.box(0, 0.174, 0, 0.77, 0.193, 0.724, worn)
    k.box(0, 0.623, 0, 0.598, 0.806, 0.557, freestone)
    k.box(0, 1.043, 0, 0.757, 0.113, 0.648, cream)
    k.box(0, 1.144, 0, 0.621, 0.117, 0.538, freestone)
    k.box(0, 1.242, 0, 0.469, 0.101, 0.381, bronze)
    k.cyl(0, 1.451, 0, 0.229, 0.154, 0.346, bronze, 8)
    k.ball(0, 1.606, 0, 0.329, 0.196, 0.189, bronze)
    k.ball(0, 1.885, 0.014, 0.137, 0.19, 0.148, bronze)
    k.ball(0, 1.741, 0.112, 0.122, 0.184, 0.083, 'metal:#27382e')
    k.ball(0, 1.884, 0.163, 0.039, 0.046, 0.039, bronze)
  })
}

function roof(k: Kit) {
  // Half-tile strips rise to the ridge or meet a hip first. Cap the four cuts.
  const half = 0.1425,
    hip = 12 * half,
    rise = 0.942
  const slope = Math.hypot(hip, rise)
  const eaves = 3.16
  const rolls = (n: number) => {
    const run = (i: number) => Math.min(12, i, n - i) / 12
    const point = (i: number, t: number): P3 => [
      (i - n / 2) * half,
      eaves + t * rise + (i % 2) * 0.045,
      -t * hip,
    ]
    for (let i = 0; i < n; i++) {
      const a = point(i, 0),
        b = point(i + 1, 0),
        c = point(i + 1, run(i + 1)),
        d = point(i, run(i))
      const u = pantileUV(i / 2, 0),
        v = pantileUV((i + 1) / 2, 0)
      const U = pantileUV(i / 2, run(i) * slope),
        V = pantileUV((i + 1) / 2, run(i + 1) * slope)
      if (i < n - 1) k.tri(a, b, c, tile, [u, v, V])
      if (i > 0) k.tri(a, c, d, tile, [u, V, U])
    }
  }
  const end = 31 * half,
    ridge = end - hip,
    cap = '#945a3d'
  k.box(0, 3.108, 0, 2 * end, 0.122, 2 * hip, white)
  for (const s of sides) {
    k.at(0, 0, s * hip, s > 0 ? 0 : Math.PI, () => rolls(62))
    k.at(s * end, 0, 0, (s * Math.PI) / 2, () => rolls(24))
    k.box(0, eaves, s * hip, 2 * end, 0.097, 0.095, iron)
    k.box(s * end, eaves, 0, 0.079, 0.096, 2 * hip - 0.071, iron)
    for (const t of sides)
      k.rod(s * end, eaves + 0.036, t * hip, s * ridge, eaves + rise + 0.032, 0, 0.059, cap, 6)
  }
  k.rod(-ridge, eaves + rise + 0.033, 0, ridge, eaves + rise + 0.033, 0, 0.072, cap, 8)
}

export default {
  id: 'w147488013',
  name: "Christ's College Darwin Portico",
  view: [301.548, -237.018, 294.475, -241.906, 1.986],
  wall: lime,
  roof: tile,
  eaves: 3.16,
  roofRise: 0.942,
  mass(k) {
    k.at(294.5, 0, -241.84, Math.atan2(7.18, 4.8), () => {
      k.box(0, -0.053, -1.56, 8.689, 0.305, 3.347, 'flags:#c3b5a2')
      k.box(0, 1.512, -3.031, 8.636, 3.104, 0.318, inside)
      for (const s of sides) {
        k.box(s * 4.17, 1.512, -1.616, 0.296, 3.104, 2.512, red)
        k.box(s * 4.081, 1.548, -3.247, 0.073, 3.177, 0.079, iron)
      }
      arcade(k)
      display(k)
      k.at(0, 0, -1.595, 0, () => roof(k))
    })
    return true
  },
} satisfies BuildingDetail
