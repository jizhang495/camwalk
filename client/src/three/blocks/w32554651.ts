import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { east, office418, west } from '../regional/places/plans/sciencePark418'
import { panel } from '../wallPanel'
import { reception } from './sciencePark418'
import { spiralEscape } from './scienceParkEscape'
import { ribbon, silver } from './scienceParkOfficeParts'
import { along } from './trinityCentreParts'
import type { BuildingDetail } from './types'

type Point = [number, number, number]
type Wing = [Vec2, Vec2, Vec2, Vec2]
const wall = 'stock:#c99e6b',
  white = 'metal:#e8e2d8',
  trim = 'metal:#82878a'
const offices: Wing = [
  [34.776, -8.646],
  [52.443, -10.973],
  [43.802, -34.396],
  [33.774, -33.559],
]

// Both wings have barrel roofs. The lower wing narrows and the crown
// flattens as it approaches the end of the short entrance walk.
function vault(k: Kit, [l, r, b, a]: Wing, h: number, rise: number, end: number) {
  const zinc = 'metal:#838286'
  const spot = ([x, z]: Vec2, [u, v]: Vec2, t: number, bulge: number): Point => [
    x + (u - x) * t,
    h + bulge * Math.sin(t * Math.PI),
    z + (v - z) * t,
  ]
  for (let i = 0; i < 14; i++) {
    const s = i / 14,
      t = (i + 1) / 14
    const p = spot(l, r, s, rise),
      q = spot(l, r, t, rise),
      u = spot(a, b, s, end),
      v = spot(a, b, t, end)
    k.tri(p, q, v, zinc)
    k.tri(p, v, u, zinc)
    k.rod(...p, ...q, 0.151, white, 7)
    k.rod(...p, ...u, 0.041, 'metal:#717375', 5)
    // Sheets and standing seams below the curved lip.
    for (const [m, n] of [
      [p, q],
      [v, u],
    ]) {
      const y = h - 0.238
      k.tri([m[0], y, m[2]], [n[0], y, n[2]], n, white)
      k.tri([m[0], y, m[2]], n, m, white)
      k.rod(m[0], y, m[2], m[0], m[1], m[2], 0.015, trim, 4)
    }
  }
  k.rod(r[0], h, r[1], b[0], h, b[1], 0.167, white, 7)
  k.rod(l[0], h, l[1], a[0], h, a[1], 0.144, silver, 7)
}

function curtain(k: Kit, l: number, r: number, n: number) {
  const colours = ['glass:#24616a', 'glass:#35625e', 'glass:#306a6e', 'glass:#3b6765']
  const bay = (r - l) / n
  k.box((l + r) / 2, 0.021, -0.061, r - l, 0.378, 0.192, 'castConcrete:#bba790')
  for (let i = 0; i < n; i++) {
    const x = l + bay * (i + 0.5)
    panel(k, x, 4.382, 0, bay, 8.495, colours[i % 4])
    // Lowered blinds finish at the transoms on sunny bays.
    if (i % 4 !== 3) {
      const h = i % 2 ? 1.878 : 0.939
      panel(k, x, 2.979 - h / 2, 0.018, bay, h, 'glass:#76aca4')
    }
    if (i % 5 > 1) panel(k, x, 6.735, 0.018, bay, 1.878, 'glass:#88b2ab')
  }
  for (let i = 0; i <= n; i++) k.box(l + i * bay, 4.397, 0.021, 0.046, 8.527, 0.081, trim)
  for (let i = 0; i <= 9; i++) k.box((l + r) / 2, 0.162 + 0.939 * i, 0.038, r - l, 0.049, 0.089, silver)
  k.box((l + r) / 2, 9.016, -0.081, r - l, 0.801, 0.186, white)
}

function lowerWing(k: Kit) {
  const [l, r, b, a] = offices
  vault(k, offices, 9.567, 2.261, 1.022)
  along(k, l, r, (w) => curtain(k, 0, w, 12))
  along(k, r, b, (w) => {
    k.box(2.232, 4.606, -0.091, 4.464, 9.702, 0.176, 'metal:#b8b6ad')
    for (let j = 1; j <= 9; j++) k.box(2.232, 0.154 + 0.94 * j, 0.014, 4.464, 0.048, 0.056, trim)
    for (const y of [0.112, 5.179]) {
      panel(k, 3.207, y + 1.144, 0.021, 1.154, 2.288, 'glass:#475256')
      k.box(3.207, y + 2.517, 0.081, 0.318, 0.094, 0.136, 'light:#eee9d6')
      for (const x of [2.629, 3.787]) k.box(x, y + 1.144, 0.038, 0.071, 2.288, 0.074, silver)
    }
    for (let i = 0; i < 3; i++) {
      const x = 4.464 + (i * (w - 4.464)) / 3
      curtain(k, x, x + (w - 4.464) / 3, 5)
      k.box(x, 4.748, 0.021, 0.283, 9.658, 0.289, white)
    }
  })
  along(k, b, a, (w) => {
    k.box(w / 2, 4.714, -0.146, w, 9.643, 0.261, 'metal:#dbd6c9')
    for (const y of [0.363, 5.264]) ribbon(k, 0.711, w - 0.703, y, y + 2.864, 6, trim)
  })
  along(k, a, l, (w) => k.box(w / 2, 4.697, -0.044, w, 9.667, 0.096, white))
  k.at(east[0], 0, east[1], Math.atan2(23.423, -8.641), () => spiralEscape(k, 5.217, 1.041))
}

function highWing(k: Kit) {
  const wide = 25.409
  vault(
    k,
    [
      [0, 0],
      [wide, 0],
      [wide, -42.042],
      [0, -42.042],
    ],
    11.571,
    2.964,
    2.887
  )
  k.box(wide / 2, 5.609, -0.146, wide, 11.761, 0.237, 'metal:#d9d6c9')
  k.box(0.142, 5.605, -20.879, 0.307, 11.698, 41.756, wall)
  along(k, [31.486, -42.702], [0, -42.042], (w) =>
    k.box(w / 2, 5.621, -0.121, w, 11.796, 0.233, 'ribbedMetal:#afa99a')
  )
  for (const y of [0.324, 5.268]) {
    ribbon(k, 1.659, 14.689, y, y + 2.739, 8, trim)
    ribbon(k, 17.923, wide, y, y + 3.556, 5, trim)
    k.box(16.086, y + 0.892, 0.021, 1.217, 2.111, 0.097, 'glass:#41535c')
    k.box(21.61, y + 3.548, 0.369, 7.651, 0.098, 0.832, silver)
  }
  k.at(wide, 0, 0, Math.PI / 2, () => {
    for (const y of [0.172, 5.183]) ribbon(k, 0, 8.782, y, y + 4.667, 6, trim)
    for (const y of [2.717, 5.072, 7.277, 8.743, 9.864]) k.box(4.384, y, 0.037, 8.77, 0.064, 0.119, silver)
    panel(k, 4.391, 10.686, -0.017, 8.782, 1.692, 'ribbedMetal:#88847c')
  })
  for (const x of [4.648, 14.194])
    for (const z of [-9.813, -24.216, -38.406]) {
      k.box(x, 14.122, z, 1.965, 1.391, 1.871, 'ribbedMetal:#888582')
      k.box(x, 15.957, z, 1.779, 2.352, 1.673, white)
      k.box(x, 17.119, z, 1.859, 0.113, 1.735, trim)
    }
  k.at(west[0], 0, west[1], -Math.PI / 2, () => spiralEscape(k, 5.319, 1.246, 2, west[1]))
}

function centre(k: Kit) {
  k.box(30.041, 4.163, -19.517, 9.399, 8.813, 21.67, wall)
  k.box(30.036, 8.521, -19.463, 9.736, 0.197, 21.824, 'metal:#aca49a')
  k.box(25.313, 10.018, -25.378, 0.18, 3.105, 33.231, 'metal:#c2bba8')
  k.at(25.368, 0, -8.599, 0, () => {
    ribbon(k, 0.952, 7.736, 0.112, 7.606, 5, trim)
    for (const y of [1.874, 3.853, 5.865]) k.box(4.377, y, 0.028, 6.894, 0.081, 0.093, silver)
  })
  k.box(-1.49, 5.267, -42.154, 3.681, 11.036, 7.727, 'ribbedMetal:#a9aaa4')
  k.box(-1.484, 10.842, -42.202, 3.898, 0.224, 7.968, silver)
  along(k, [33.774, -33.559], [31.486, -42.702], (w) => reception(k, w))
}

export default {
  id: 'w32554651',
  name: '418 Cambridge Science Park',
  aliases: ['Cerevance'],
  view: [1399.57, -3475.5, 1367.32, -3522.11, 6.126],
  wall,
  roof: '#797b79',
  eaves: 11.572,
  roofRise: 2.964,
  mass(k) {
    k.at(...office418, () => {
      highWing(k)
      lowerWing(k)
      centre(k)
    })
    return true
  },
} satisfies BuildingDetail
