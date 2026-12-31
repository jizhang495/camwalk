import type { BuildingDetail } from './types'
import type { Kit } from '../kit'
import { panel, stroke } from './botolphMasonry'
import { mole } from '../regional/cavendishMole'
import { sheet, pave, gravelUV, hedge, type P3 } from '../regional/placeParts'
import { quad, hole, pierced, glass } from '../regional/wychfieldParts'

// 18 Cavendish Avenue. The 4 May 2009 view and 2006 committee sections
// fix the relative sizes of the opaque screen, stair window and projecting
// room. Estimate the backs and the limited room views.
const { width, front, rear, music } = mole
const zinc = 'metal:#595f65'
const frame = '#76675b'
const wall = 'render:#dedbd4'
const opaque = 'enamel:#c4dce0'
const timber = 'weatheredOak:#865639'
const clear = 'plateGlass:#6e8992'

// The shingle courses climb onto a truncated pyramid. Work up each face
// from its bottom edge, staggering the vertical joints between lifts.
const cedar = ['#9b7358', '#a67a59', '#9d6e4f', '#ac805e', '#976749'].map((c) => 'weatheredOak:' + c)
function shingles(k: Kit, a: P3, b: P3, c: P3, d: P3) {
  const count = Math.round((c[1] - a[1]) / 0.185)
  const between = (p: P3, q: P3, f: number): P3 => [
    p[0] + (q[0] - p[0]) * f,
    p[1] + (q[1] - p[1]) * f,
    p[2] + (q[2] - p[2]) * f,
  ]
  sheet(k, [a, b, c, d], '#4f382e')
  const dx = b[0] - a[0],
    dz = b[2] - a[2],
    span = Math.hypot(dx, dz)
  const course = (y: number, f: number, offset: number): P3 => {
    const [x, h, z] = between(between(a, d, y / count), between(b, c, y / count), f)
    return [x - (dz * offset) / span, h, z + (dx * offset) / span]
  }
  for (let j = 0; j < count; j++) {
    const l = between(a, d, j / count),
      r = between(b, c, j / count)
    const n = Math.max(1, Math.round(Math.hypot(r[0] - l[0], r[2] - l[2]) / 0.235))
    for (let i = 0; i < n + (j % 2); i++) {
      const s = Math.max(0, (i - (j % 2) * 0.5) / n),
        t = Math.min(1, (i + 1 - (j % 2) * 0.5) / n)
      sheet(
        k,
        [
          course(j, s, 0.017),
          course(j, t - 0.016 / n, 0.017),
          course(j + 0.953, t - 0.016 / n, 0.004),
          course(j + 0.953, s, 0.004),
        ],
        cedar[(i * 7 + j * 3 + i * j) % cedar.length]
      )
    }
  }
}

function lantern(k: Kit) {
  const projection = -front
  const sill = 1.17,
    lintel = 3.135,
    eaves = 3.52
  k.box(music / 2, 0.12, front / 2, music - 0.32, 0.78, projection - 0.26, 'brick:#3e3430')
  // Leave the near corner free for the wraparound glass.
  const face = (length: number, l: number, r: number) => {
    const run = (s: number, t: number, y: number, Y: number) => {
      if (t > s) shingles(k, [s, y, 0], [t, y, 0], [t, Y, 0], [s, Y, 0])
    }
    run(0, l, 0.48, eaves)
    run(r, length, 0.48, eaves)
    if (r === l) return
    run(l, r, 0.48, sill)
    run(l, r, lintel, eaves)
    glass(k, hole((l + r) / 2, r - l, sill, lintel - sill), -0.075, {
      frame,
      lights: 2,
      tint: clear,
      bar: 0.075,
    })
    k.box((l + r) / 2, sill, 0.002, r - l, 0.085, 0.24, zinc)
  }
  face(music, 3.32, music)
  k.at(music, 0, 0, Math.PI / 2, () => face(projection, 0, 2.07))
  k.at(0, 0, front, -Math.PI / 2, () => face(projection, 0, 0))
  k.box(music / 2, 1.91, front + 0.25, music, 3.02, 0.19, '#352e28')
  k.box(music / 2, 0.489, front / 2, music, 0.046, projection, '#4f3e33')
  k.box(music / 2, eaves - 0.035, front / 2, music, 0.07, projection, '#342d2a')
  k.box(1.76, 1.98, -1.4, 2.6, 2.93, 2.51, '#4b3d34')
  k.box(music - 0.69, 2.11, -2.43, 1.36, 2.45, 0.11, '#594639')
  // A light folio on a dark stand can just be seen through the corner.
  k.at(3.49, 0, -0.63, -0.2, () => {
    k.box(0, 1.09, 0, 0.024, 1.167, 0.024, '#28231e')
    k.box(0, 1.785, 0, 0.446, 0.329, 0.024, '#262422', -0.23)
    for (const sign of [-1, 1]) k.box(sign * 0.102, 1.79, 0.021, 0.192, 0.283, 0.007, '#aaa798', -0.23)
  })
  // The lead upstand keeps a distinct dark edge below the rooflight.
  const base: P3[] = [
    [0, eaves, 0],
    [music, eaves, 0],
    [music, eaves, front],
    [0, eaves, front],
  ]
  const top: P3[] = [
    [1, 6.78, -0.76],
    [3.2, 6.78, -0.76],
    [3.2, 6.78, -2.72],
    [1, 6.78, -2.72],
  ]
  for (let i = 0; i < 4; i++) {
    const j = (i + 1) % 4
    shingles(k, base[i], base[j], top[j], top[i])
  }
  k.box(2.1, 6.82, -1.74, 2.29, 0.118, 2.06, zinc)
  k.box(2.1, 6.958, -1.74, 2.09, 0.167, 1.86, 'glass:#718690')
  k.box(2.1, 7.073, -1.74, 2.18, 0.071, 1.95, zinc)
}

// Glass rainscreen with fixing studs on the vertical seams. The windows
// look through to a second plane behind the face, not into the street.
function frontage(k: Kit) {
  const door = hole(7.875, 1.69, 0.19, 2.66)
  const stair = hole(5.94, 2.16, 3.14, 3.23)
  const landing = hole(7.58, 1.12, 6.48, 2.02)
  pierced(k, [0, width], [0.15, 8.57], [door, stair, landing], opaque, 0.138)
  for (const [y, Y, l, r] of [
    [0.19, 3.07, 7.03, 8.72],
    [3.14, 6.37, 4.86, 7.02],
    [6.48, 8.5, 7.02, 8.14],
  ]) {
    for (const [a, b] of [
      [0, l],
      [r, width],
    ]) {
      const n = Math.round((b - a) / 1.04)
      for (let i = 0; i <= n; i++) {
        const x = a + ((b - a) * i) / n
        if (i > 0 && i < n) panel(k, x, (y + Y) / 2, 0.008, 0.012, Y - y, '#8aa0a8')
        for (const t of [y + 0.14, (y + Y) / 2, Y - 0.14]) {
          if (i > 0) panel(k, x - 0.077, t, 0.015, 0.037, 0.031, '#77858a')
          if (i < n) panel(k, x + 0.077, t, 0.015, 0.037, 0.031, '#77858a')
        }
      }
    }
  }
  for (const y of [3.1, 6.425, 8.55]) k.box(width / 2, y, 0.02, width + 0.05, 0.097, 0.136, '#c0c1be')

  // A run of timber steps is visible through the tall clear panel.
  for (const opening of [stair, landing]) {
    glass(k, opening, -0.117, { frame: '#5f6465', tint: clear })
    panel(k, (opening.l + opening.r) / 2, (opening.y + opening.Y) / 2, -2.36, 4, 3.52, '#696c6a')
  }
  k.box(6.4, 3.06, -1.22, 4, 0.18, 2.34, '#63503f')
  k.box(6.4, 6.414, -1.22, 4, 0.15, 2.34, '#474039')
  panel(k, 5.96, 5.917, -2.29, 3.17, 1.188, '#91a5aa')
  panel(k, 7.53, 7.34, -2.32, 2.8, 1.83, '#768180')
  for (let i = 0; i < 19; i++) {
    k.box(4.25 + i * 0.148, 5.81, -1.87, 0.031, 1.075, 0.044, '#4b4640')
  }
  for (let i = 0; i < 15; i++) {
    const x = 4.47 + i * 0.219,
      y = 3.28 + i * 0.19
    k.box(x, y, -1.18, 0.224, 0.077, 0.91, '#714936')
    k.box(x, y + 0.48, -0.75, 0.031, 0.96, 0.034, frame)
  }
  stroke(k, 4.38, 3.05, 7.72, 5.94, -0.685, 0.23, '#966743')
  stroke(k, 4.38, 4.13, 7.72, 7.02, -0.68, 0.062, '#976441')

  panel(k, 7.875, 1.52, -0.16, 1.7, 2.69, '#39291e')
  sheet(
    k,
    [
      [7.18, 0.19, -0.12],
      [8.2, 0.19, -0.12],
      [8.2, 2.56, -0.12],
      [7.18, 2.56, -0.12],
    ],
    timber
  )
  glass(k, hole(8.446, 0.409, 0.38, 2.16), -0.114, { frame: '#643e2d', tint: 'glass:#344142' })
  k.box(7.876, 2.814, 0.32, 1.78, 0.145, 0.925, zinc)
  k.box(7.694, 1.03, -0.09, 0.315, 0.089, 0.051, 'metal:#b2b5b6')
  k.box(8.016, 1.287, -0.058, 0.128, 0.047, 0.127, zinc)

  // The number is printed directly onto the glass beside the door.
  const ink = '#88969a'
  stroke(k, 9.119, 1.576, 9.23, 1.576, 0.024, 0.05, ink)
  stroke(k, 9.23, 0.967, 9.23, 1.6, 0.024, 0.052, ink)
  for (const y of [1.119, 1.427]) {
    const q = (i: number) => (i * Math.PI) / 7
    for (let i = 0; i < 14; i++)
      stroke(
        k,
        9.655 + 0.177 * Math.cos(q(i)),
        y + 0.15 * Math.sin(q(i)),
        9.655 + 0.177 * Math.cos(q(i + 1)),
        y + 0.15 * Math.sin(q(i + 1)),
        0.024,
        0.048,
        ink
      )
  }
}

function house(k: Kit) {
  const depth = front - rear
  k.box(width / 2, -0.089, (front + rear) / 2, width, 0.48, depth, 'brick:#624835')
  k.at(0, 0, front, 0, () => frontage(k))
  for (const [x, turn] of [
    [0, -1],
    [width, 1],
  ]) {
    k.at(x, 0, (front + rear) / 2, (turn * Math.PI) / 2, () => {
      quad(k, -depth / 2, depth / 2, 0.15, 6.4, 0, wall)
      quad(k, -depth / 2 + 2.7 * (turn < 0 ? 1 : 0), depth / 2 - 2.7 * (turn > 0 ? 1 : 0), 6.4, 8.58, 0, wall)
      glass(k, hole(-turn * 0.93, 1.87, 4.42, 0.53), 0.018, { frame, tint: 'glass:#52606a' })
    })
  }
  k.at(width, 0, rear, Math.PI, () => {
    quad(k, 0, width, 0.15, 6.4, 0, wall)
    quad(k, 0, width, 6.4, 8.57, -2.7, wall)
    for (const y of [0.23, 3.34]) {
      for (const x of [2.18, 5.53, 8.88]) glass(k, hole(x, 3.13, y, 2.51), 0.025, { frame, lights: 3 })
    }
    for (let i = 0; i < 8; i++) {
      const x = 0.57 + i * 1.408
      k.box(x, 3.26, 1.92, 0.087, 6.27, 0.094, '#86614d')
      k.box(x, 6.35, 0.99, 0.087, 0.14, 2, '#966951')
    }
    for (let i = 0; i < 9; i++) k.box(width / 2, 6.43, 0.2 + 0.21 * i, width, 0.075, 0.084, '#966951')
    glass(k, hole(5.53, 5.25, 6.56, 1.8), -2.67, { frame, lights: 4 })
  })
  k.box(width / 2, 6.37, rear + 1.35, width, 0.089, 2.7, zinc)
  k.box(width / 2, 8.616, (front + rear + 2.7) / 2, width + 0.07, 0.115, depth - 2.59, zinc)
}

function court(k: Kit) {
  for (let i = 0; i < 14; i++) {
    const w = mole.gate / 14
    k.box(width + w * (i + 0.5), 1.131, front - 0.06, w - 0.008, 2.67, 0.12, timber)
  }
  hedge(
    k,
    [
      [-0.295, 2.62],
      [-0.295, front],
    ],
    1.8,
    0.29,
    '#385826'
  )
  pave(
    k,
    [
      [0, 0.46],
      [7.25, 0.46],
      [7.25, front],
      [13.25, front],
      [13.25, 11],
      [7.11, 11],
      [5.22, 2.66],
      [0, 2.66],
    ],
    0.015,
    'looseGravel:#dbd9ce',
    gravelUV
  )
  pave(
    k,
    [
      [0, -0.11],
      [music, -0.11],
      [music, front],
      [7.25, front],
      [7.25, 0.46],
      [0, 0.46],
    ],
    0.018,
    'looseGravel:#695747',
    gravelUV
  )
  // Broad dark flags. The landing stays level against the fixed threshold
  // and meets a run of three courses falling towards the path.
  const end = front + 2.42
  const path = '#6c6a6b'
  k.box(8.427, -0.041, front + 1.21, 3.846, 0.45, 2.42, path)
  const corner = (u: number, v: number): [number, number] => [8.785 + 1.538 * u - 1.73 * v, end + 6.29 * v]
  pave(k, [corner(0, 0), corner(1, 0), corner(1, 1), corner(0, 1)], 0.045, '#a3a19b')
  for (let j = 0; j < 11; j++) {
    const v = j / 11,
      V = (j + 0.972) / 11
    for (let i = 0; i < 3; i++) {
      const u = i / 3,
        U = (i + 0.973) / 3
      pave(k, [corner(u, v), corner(U, v), corner(U, V), corner(u, V)], 0.054, path)
    }
  }
  pave(k, [corner(0, 1), corner(1, 1), [8.563, 11], [7.025, 11]], 0.052, path)
}

export default {
  id: 'w172294727',
  name: '18 Cavendish Avenue',
  view: [1702.766, 2134.065, 1709.7, 2146.5, 3.68],
  wall,
  roof: zinc,
  eaves: 8.68,
  roofRise: 0,
  mass(k, site) {
    if (site.points.length !== 6) return false
    k.at(mole.origin[0], 0, mole.origin[1], mole.yaw, () => {
      house(k)
      lantern(k)
      if (k.scope === 'district') court(k)
    })
    return true
  },
} satisfies BuildingDetail
