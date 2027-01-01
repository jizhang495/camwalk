import type { Kit } from '../../kit'
import { archRing, plate, reveal, type Pt } from '../bodleyMasonry'
import { boards } from '../coleridgeVillasParts'
import { lights, opening } from '../gwydirParts'
import { coat, face, panel, type Point } from '../homeFinish'
import type { Place } from '../placePainters'
import { hedge, pave } from '../placeParts'
import plan, { origin, at, yaw } from './plans/fraserCorner'

// John Sutton's view of the corner, 12 May 2016.
// https://www.geograph.org.uk/photo/4946813
// The 2022 EA roof patch puts the chimney on the hip, about 8 m
// above terrain. The two green gables face Chesterfield Road.
// Estimate the far wall and the openings behind the trees.
const plaster = coat('render:#f3f2ee')
const skirt = coat('painted:#343334')
const tile = coat('rolledClay:#446d48')
const steel = 'metal:#222c2d'
const trim = '#d8d9d3'
const ridge = 'matte:#385d3b'
const eaves = 5.34
const door = { x: -2.92, sill: 0.095, w: 1.19, spring: 1.88, apex: 2.475 }

function entrance(k: Kit) {
  const outer = archRing(door),
    inner = archRing(door, -0.089, -0.03)
  reveal(k, outer, outer, 0, 0.228, '#bebeb5')
  plate(k, outer, [inner], -0.22, coat('board:#272d28'))
  plate(k, inner, [], -0.236, coat('board:#3e4b41'))
  for (const dx of [-0.216, 0.216]) {
    k.box(door.x + dx, 1.56, -0.211, 0.37, 0.53, 0.042, 'plateGlass:#393834')
    k.box(door.x + dx, 0.572, -0.222, 0.339, 0.61, 0.036, '#314036')
  }
  k.box(door.x, 1.034, -0.183, 0.337, 0.069, 0.064, 'metal:#b19c6f')
  k.cyl(door.x + 0.333, 0.901, -0.168, 0.037, 0.037, 0.117, 'metal:#c9b489', 7)
  k.box(door.x, 0.053, 0.052, 1.298, 0.111, 0.409, 'stone:#958f83')
}

function wall(k: Kit, left: number, right: number, windows: number[][], front = false) {
  const holes = windows.map(([x, w, sill, head]) => opening(x, w, sill, head, 0.124))
  const ring = (a: number, b: number, l: number, h: number): Pt[] => [
    [a, l],
    [b, l],
    [b, h],
    [a, h],
  ]
  const cut = holes.map(({ x, w, low, top }) => ring(x - w / 2, x + w / 2, low, top))
  if (front) cut.push(archRing(door))
  plate(k, ring(left, right, -0.211, eaves), cut, 0, plaster)
  for (const [a, b] of front
    ? [
        [left, door.x - door.w / 2],
        [door.x + door.w / 2, right],
      ]
    : [[left, right]])
    panel(k, a, b, -0.22, 0.319, 0.006, skirt)
  if (front) entrance(k)
  for (const [i, o] of holes.entries()) {
    reveal(k, cut[i], cut[i], 0, o.deep, '#cecdc7')
    lights(k, o, { frame: steel, parts: Math.max(1, Math.round(o.w / 0.63)), transom: o.top - 0.33 })
    k.box(o.x, o.low - 0.031, 0.014, o.w + 0.099, 0.078, 0.178, trim)
  }
}

function house(k: Kit) {
  const near = Math.PI / 2
  k.at(0, 0, 0, -near, () =>
    wall(
      k,
      -6.03,
      1.03,
      [
        [-4.62, 2.03, 0.898, 2.31],
        [-4.67, 1.98, 3.765, 5.009],
        [-2.19, 1.76, 3.743, 5.009],
        [-0.332, 1.143, 3.743, 5.009],
      ],
      true
    )
  )
  k.at(8.28, 0, 0.67, near, () =>
    wall(k, 0, 6.7, [
      [1.64, 1.524, 0.811, 2.31],
      [4.95, 1.761, 0.811, 2.31],
      [1.773, 1.74, 3.725, 4.98],
      [4.96, 1.803, 3.725, 4.98],
    ])
  )
  k.at(8.28, 0, -6.03, Math.PI, () =>
    wall(k, 0, 8.28, [
      [1.42, 1.201, 1.014, 2.29],
      [4.25, 0.697, 1.422, 2.27],
      [6.49, 1.123, 3.834, 4.93],
    ])
  )
  k.at(4.16, 0, 1.03, near, () => wall(k, 0, 0.36, []))
  for (const [a, b, z, top] of [
    [0, 4.16, 1.03, 6.79],
    [4.16, 8.28, 0.67, 6.59],
  ]) {
    const mid = (a + b) / 2
    k.at(0, 0, z, 0, () => {
      wall(k, a, b, [
        [mid - 0.411, 0.711, 1.28, 2.314],
        [mid + 0.81, 0.565, 1.29, 2.296],
        [mid - 0.29, 1.22, 3.844, 4.992],
      ])
      plate(
        k,
        [
          [a, eaves],
          [b, eaves],
          [mid, top],
        ],
        [],
        0,
        plaster
      )
      for (const side of [-1, 1]) {
        const edge = side < 0 ? a : b
        k.rod(mid, top, 0.147, edge, eaves, 0.147, 0.074, steel, 6)
        k.rod(mid, top - 0.107, 0.124, edge, eaves - 0.107, 0.124, 0.065, trim, 6)
      }
      k.rod(mid, top, 0.127, mid, top, -3.48, 0.073, ridge, 7)
    })
  }
  for (const [x, z] of [
    [-0.082, -5.94],
    [4.26, 0.771],
    [8.348, 0.591],
  ])
    k.rod(x, 0.027, z, x, eaves, z, 0.05, steel, 7)
  roof(k)
}

// Project the pantile courses along each eave so they run straight
// up the changing widths of the hips without pinching at the apex.
function roof(k: Kit) {
  const h = 5.355
  function slope(a: Point, b: Point, c: Point, d?: Point) {
    const dx = b[0] - a[0],
      dz = b[2] - a[2],
      length = Math.hypot(dx, dz)
    const corners = d ? [a, b, c, d] : [a, b, c]
    face(
      k,
      corners,
      tile,
      corners.map(
        ([x, y, z]): Pt => [
          ((x - a[0]) * dx + (z - a[2]) * dz) / length,
          Math.hypot(((z - a[2]) * dx - (x - a[0]) * dz) / length, y - a[1]),
        ]
      )
    )
  }
  const A: Point = [-0.153, h, 1.091],
    B: Point = [8.422, h, 1.091]
  const C: Point = [8.422, h, -6.192],
    D: Point = [-0.153, h, -6.192]
  const L: Point = [3.11, 7.119, -2.563],
    R: Point = [5.127, 7.119, -2.563]
  slope(A, B, R, L)
  slope(B, C, R)
  slope(C, D, L, R)
  slope(D, A, L)
  for (const [a, b] of [
    [A, L],
    [B, R],
    [C, R],
    [D, L],
    [L, R],
  ]) {
    k.rod(...a, ...b, 0.078, ridge, 7)
  }
  for (const [x, y, z] of [A, B]) {
    k.rod(x, y - 0.035, z, x, y - 0.035, C[2], 0.062, steel, 7)
    k.box(x, y - 0.091, (C[2] + z) / 2, 0.061, 0.098, z - C[2], trim)
  }
  k.rod(...C, ...D, 0.062, steel, 7)
  for (const [a, b, z, top] of [
    [0, 4.16, 1.03, 6.79],
    [4.16, 8.28, 0.67, 6.59],
  ]) {
    const x = (a + b) / 2,
      v = z + 0.164
    slope([a, h, -2.51], [a, h, v], [x, top, v], [x, top, -2.51])
    slope([b, h, v], [b, h, -2.51], [x, top, -2.51], [x, top, v])
  }
  k.box(2.847, 6.926, -4.113, 0.746, 1.681, 0.851, 'render:#eeece5')
  for (const y of [7.454, 7.755]) k.box(2.847, y, -4.113, 0.802, 0.091, 0.917, trim)
  for (const z of [-4.31, -3.916]) {
    k.cyl(2.846, 7.876, z, 0.112, 0.146, 0.269, '#995541', 8)
    k.cyl(2.846, 8.015, z, 0.133, 0.133, 0.044, '#743926', 8)
  }
}

export default {
  homes: {
    w131066096(k) {
      k.at(origin[0], 0, origin[1], yaw, () => house(k))
    },
  },
  *paint(k) {
    pave(
      k,
      [at(-4.689, -3.53), at(0.078, -3.53), at(0.078, -2.349), at(-4.689, -2.349)],
      0.012,
      'aggregate:#9b9386'
    )
    for (const [id, line, deep, high] of plan.walls) {
      if (id === 'hedge') hedge(k, line, high, deep, '#405331')
      else boards(k, line, high, '#5f4f41', '#4c4136')
      yield
    }
  },
} satisfies Place
