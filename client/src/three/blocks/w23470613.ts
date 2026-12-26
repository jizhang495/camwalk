import { ShapeUtils, Vector2 } from 'three'
import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import {
  block,
  bracket,
  curve,
  disc,
  face,
  punched,
  rect,
  ring,
  soffit,
  spandrel,
  sweep,
} from '../regional/judgeParts'
import { polygon, prism } from '../regional/leysParts'
import { ashlar, greyLead, mid, pale, pediment, reveal, ribbon, slope, wall } from './peterhouse'
import type { BuildingDetail } from './types'

// Cambridge 2000 P4240780 (24 April) and P6171323 (17 June), with the
// four bays and two different gable profiles in RCHME, Cambridge, pp. 157–8.
// The two low walks are separate footprints. The west cornice meets theirs.
const wallTop = 9.45,
  floor = 3.75
const weathered = 'portland:#d4cbb6',
  plinth = 'portland:#c1af92',
  glass = 'leaded:#343e50',
  iron = '#373a39',
  brass = 'metal:#e5bb5b'

// Two symmetric curves. A low crown for the four-centred arches of the
// side walls and a much steeper cusp for the great east window.
function arch(x: number, y: number, r: number, h: number, steep = false): Vec2[] {
  return Array.from({ length: 13 }, (_, i) => {
    const s = (i - 6) / 6,
      t = 1 - Math.abs(s),
      a = steep ? 1.1 : 1.58
    return [x + Math.sign(s) * r * (1 - t * t), y + h * t * (a + (1 - a) * t)]
  })
}

function windowBay(k: Kit, c: number, width: number, base: number, end?: 'east' | 'west') {
  const east = end === 'east',
    west = end === 'west'
  const count = east ? 5 : 3,
    r = east ? 2.13 : west ? 1.2 : 1.46
  const sill = east ? 2.25 : west ? 4.83 : 2.1,
    spring = east ? 6.63 : west ? 7.62 : 6.86
  const rise = east ? 2.59 : west ? 1.43 : 1.53,
    l = c - r,
    u = c + r
  const head = arch(c, spring, r, rise, east)
  const wall = west ? weathered : ashlar
  const back = -0.25
  rect(k, c - width / 2, l, base, wallTop, 0, wall)
  rect(k, u, c + width / 2, base, wallTop, 0, wall)
  rect(k, l, u, base, sill, 0, wall)
  spandrel(k, head, wallTop, 0, wall)
  soffit(k, head, 0.06, back, reveal)
  ribbon(k, head, arch(c, spring, r + 0.16, rise + 0.16, east), 0.055, pale)
  ribbon(k, head, arch(c, spring, r + 0.055, rise + 0.055, east), 0.068, plinth)
  block(k, [l - 0.18, u + 0.18], [sill - 0.14, sill], [back, 0.09], pale, 'flrtu')
  for (const x of [l - 0.08, u + 0.08])
    block(k, [x - 0.08, x + 0.08], [sill, spring], [back, 0.06], pale, 'flr')
  rect(k, l, u, sill, spring + rise, back, glass)

  // The main lights are trefoiled. Between their heads a second row of
  // half-width lights rises under the hood, returning into the mullions.
  const pitch = (2 * r) / count,
    y = spring - 0.25
  for (let i = 0; i < count; i++) {
    const x = l + pitch * (i + 0.5)
    const foil = (s: number): Vec2[] => [
      [x - s, y],
      [x - s * 0.9, y + 0.14],
      [x - s * 0.56, y + 0.23],
      [x - s * 0.57, y + 0.31],
      [x, y + 0.31 + s * 0.44],
      [x + s * 0.57, y + 0.31],
      [x + s * 0.56, y + 0.23],
      [x + s * 0.9, y + 0.14],
      [x + s, y],
    ]
    const outer = foil(pitch / 2).map(([u, v]): Vec2 => [u, v + 0.07])
    ribbon(k, foil(pitch / 2 - 0.07), outer, -0.075, pale)
    if (i)
      block(k, [x - pitch / 2 - 0.055, x - pitch / 2 + 0.055], [sill, y + 0.17], [back, -0.055], pale, 'flr')
  }
  for (let i = 1; i < 2 * count; i++) {
    const x = l + (pitch * i) / 2,
      a = pitch / 4,
      outer = Math.abs(x - c) + a
    const t = 1 - Math.sqrt(Math.max(0, 1 - outer / r))
    const h = spring + rise * (1 - t * (east ? 0.9 + 0.1 * t : 0.42 + 0.58 * t)) - a * 0.87
    if (h <= y + 0.45) continue
    for (const u of [x - a, x + a]) rect(k, u - 0.026, u + 0.026, y + 0.38, h, -0.122, pale)
    ring(k, x, h, -0.118, a - 0.027, a + 0.027, pale, 6, Math.PI)
  }
}

function turret(k: Kit, x: number, z: number, base: number, corner = false) {
  const r = corner ? 0.74 : 0.43,
    head = corner ? 10.54 : 9.87
  prism(k, polygon(x, z, r), [base, head], pale)
  for (const h of [0.56, 4.15, head - 0.13]) prism(k, polygon(x, z, r + 0.055), [h, h + 0.13], plinth, pale)
  const top = polygon(x, z, r * 0.81)
  prism(k, top, [head, head + 0.4], ashlar)
  for (let i = 0; i < 8; i += 2) {
    const a = (i * Math.PI) / 4
    k.box(
      x + Math.sin(a) * r * 0.83,
      head + 0.14,
      z + Math.cos(a) * r * 0.83,
      r * 0.62,
      0.28,
      r * 0.32,
      pale,
      0,
      a
    )
  }
  // Ogee caps with a collar and finial
  k.cyl(x, head + 0.44, z, r * 0.86, r * 0.86, 0.13, plinth, 8)
  k.cyl(x, head + 0.51 + r * 0.38, z, r * 0.37, r * 0.84, r * 0.76, pale, 8)
  k.cyl(x, head + 0.51 + r * 0.93, z, r * 0.14, r * 0.37, r * 0.35, plinth, 8)
  k.cyl(x, head + 0.51 + r * 1.32, z, r * 0.12, r * 0.12, 0.47 * r, pale, 8)
  if (corner) k.box(x, head + 1.55, z, 0.39, 0.095, 0.11, pale)
}

function niche(k: Kit, l: number, r: number, x: number, base: number, west: boolean) {
  const y = west ? 5.02 : 4.08,
    h = west ? 1.93 : 2.7,
    top = y + h
  const apse = { y, w: 0.74, h, rise: 0.37 }
  punched(k, [l, r], [base, wallTop], 0, x, [apse], west ? weathered : ashlar, 0.18, reveal)
  rect(k, x - 0.37, x + 0.37, y, top, -0.18, plinth)
  for (const s of [-1, 1]) {
    const u = x + s * 0.44
    block(k, [u - 0.065, u + 0.065], [y, top - 0.36], [0, 0.11], pale, 'flr')
    k.box(u, top - 0.36, 0.045, 0.24, 0.1, 0.2, ashlar)
    k.cyl(u, top - 0.14, 0.01, 0.02, 0.09, 0.35, pale, 6)
  }
  ring(k, x, top - 0.37, 0.12, 0.37, 0.53, pale, 10, Math.PI)
  block(k, [x - 0.53, x + 0.53], [y - 0.13, y], [-0.04, 0.21], pale, 'flrtu')
  bracket(k, x, 0.52, [y - 0.42, y - 0.13], [0, 0.23], reveal)
  k.cyl(x, top + 0.38, 0, 0.045, 0.27, 0.53, pale, 8)
  k.cyl(x, top + 0.67, 0, 0.1, 0.1, 0.12, plinth, 8)
}

function entrance(k: Kit, c: number) {
  const timber = '#71452e',
    board = '#9a7052'
  const inner = arch(c, 2.21, 0.85, 0.53)
  spandrel(k, inner, 3.26, -0.21, plinth)
  rect(k, c - 0.85, c + 0.85, 0.06, 2.74, -0.25, '#38271f')
  for (const s of [-1, 1]) {
    const x = c + s * 1.03
    block(k, [x - 0.18, x + 0.18], [0, 2.23], [-0.28, -0.09], ashlar, 'flr')
    rect(k, x - 0.18, x + 0.18, 2.23, 3.23, -0.26, pale)
    for (let i = 0; i < 3; i++) {
      const u = c + s * (0.16 + 0.27 * i)
      rect(k, u - 0.125, u + 0.125, 0.15, 1.85, -0.216, timber)
      rect(k, u - 0.097, u + 0.097, 0.27, 1.68, -0.196, board)
      face(
        k,
        [
          [u - 0.097, 1.68, -0.196],
          [u + 0.097, 1.68, -0.196],
          [u, 1.81, -0.196],
        ],
        board
      )
    }
    disc(k, c + s * 0.36, 2.2, -0.19, 0.16, '#22211f')
    ring(k, c + s * 0.36, 2.2, -0.17, 0.155, 0.204, timber)
  }
  ribbon(k, inner, arch(c, 2.21, 1.04, 0.72), -0.08, pale)
  soffit(k, inner, -0.08, -0.25, reveal)
  k.box(c, 1.92, -0.158, 1.69, 0.11, 0.14, timber)
  k.box(c, 1.39, -0.163, 0.06, 2.5, 0.13, timber)
  k.box(c, 0.035, -0.04, 2.07, 0.16, 0.53, plinth)
}

function porch(k: Kit, w: number, base: number) {
  const pitch = w / 3
  for (let i = 0; i < 3; i++) {
    const c = pitch * (i + 0.5),
      half = 1.2
    const opening = { y: 0.01, w: half * 2, h: 3.23, rise: 0.57, steps: 10 }
    punched(k, [c - pitch / 2, c + pitch / 2], [base, floor], 0, c, [opening], ashlar, 0.29, reveal)
    const head = curve(c, 2.67, half, 0.57, 10)
    ribbon(k, head, curve(c, 2.67, half + 0.13, 0.72, 10), 0.08, plinth)
    bracket(k, c, 0.2, [3.18, 3.54], [0.055, 0.16], pale)
    if (i === 1) {
      entrance(k, c)
      continue
    }
    rect(k, c - half, c + half, 0, 3.24, -0.29, weathered)
    for (let row = 0; row < 6; row++) {
      const y = 0.95 + row * 0.32
      rect(k, c - half, c + half, y, y + 0.028, -0.271, '#897760')
      for (const j of [-1, 0, 1]) {
        const x = c + (j + (row % 2 ? 0.26 : -0.26)) * 0.75
        rect(k, x - 0.013, x + 0.013, y + 0.028, y + 0.32, -0.27, '#95836c')
      }
    }
    block(k, [c - half, c + half], [base, 0.85], [-0.32, 0.09], plinth, 'ft')
    block(k, [c - half, c + half], [0.8, 0.95], [0.08, 0.16], pale, 'ftu')
    for (const u of [c - 0.78, c, c + 0.78]) ring(k, u, 0.45, 0.11, 0.18, 0.25, ashlar, 8)
    rect(k, c - 0.37, c + 0.37, 2.03, 2.72, -0.24, pale)
    disc(k, c, 2.375, -0.205, 0.21, '#6b604d')
    ring(k, c, 2.375, -0.193, 0.21, 0.26, plinth)
  }
  for (const x of [0.22, pitch - 0.31, pitch + 0.31, pitch * 2 - 0.31, pitch * 2 + 0.31, w - 0.22]) {
    block(k, [x - 0.226, x + 0.226], [base, 0.92], [-0.14, 0.213], pale, 'flrt')
    k.cyl(x, 1.78, 0.043, 0.14, 0.17, 1.81, plinth, 10)
    for (const y of [0.92, 2.62]) k.box(x, y, 0.052, 0.42, 0.12, 0.38, ashlar)
    bracket(k, x, 0.2, [3.33, 3.75], [0, 0.26], pale)
  }
  sweep(
    k,
    0,
    w,
    [
      [0, 3.65],
      [0.14, 3.75],
      [0.25, 3.75],
      [0.25, 3.95],
      [0, 4.01],
    ],
    pale
  )
}

function clock(k: Kit, c: number) {
  const y = 10.96
  disc(k, c, y, 0.073, 0.86, plinth, 32)
  disc(k, c, y, 0.095, 0.74, '#24262c', 32)
  ring(k, c, y, 0.12, 0.69, 0.724, brass, 32)
  ring(k, c, y, 0.12, 0.435, 0.468, brass, 32)
  ring(k, c, y, 0.126, 0.95, 1.1, pale, 16, Math.PI)
  for (const s of [-1, 1]) bracket(k, c + s * 1.03, 0.25, [y - 0.3, y], [0, 0.17], pale)
  for (let i = 0; i < 12; i++) {
    const t = (Math.PI * i) / 6
    k.box(
      c + Math.sin(t) * 0.575,
      y + Math.cos(t) * 0.575,
      0.14,
      i % 3 ? 0.034 : 0.071,
      0.167,
      0.03,
      brass,
      0,
      0,
      -t
    )
  }
  for (const [t, r] of [
    [Math.PI / 2, 0.49],
    [Math.PI * 0.39, 0.33],
  ])
    k.box(c + (Math.sin(t) * r) / 2, y + (Math.cos(t) * r) / 2, 0.17, r * 0.1, r, 0.04, brass, 0, 0, -t)
  disc(k, c, y, 0.204, 0.078, brass)
}

// The carved rakes turn back into a deep circular notch on each side.
// Close both faces where the shaped parapet rises above the lead roof.
function crown(k: Kit, w: number, west: boolean) {
  const c = w / 2,
    h = west ? 12.78 : 12.68,
    half = west ? 1.64 : 2.1
  const left: Vec2[] = [
    [0, 9.55],
    [0.76, 9.55],
    [1.11, 9.65],
    [1.48, 10.04],
    [1.77, 10.09],
    [1.7, 9.91],
    [1.75, 9.68],
    [1.97, 9.54],
    [2.21, 9.55],
    [2.45, 9.72],
    [2.55, 9.99],
    [2.47, 10.28],
    [2.36, 10.43],
    [c - half - 0.1, 10.43],
    [c - half, 10.62],
    [c - half, h],
  ]
  // The re-entrant scroll edge sits in front of the roof's closed gable.
  const outline: Vec2[] = [...left, ...[...left].reverse().map(([x, y]): Vec2 => [w - x, y])]
  const outline2 = outline.map(([x, y]): Vec2 => [x, y + 0.102])
  const shape = [[0, wallTop], ...outline, [w, wallTop]]
  const indices = ShapeUtils.triangulateShape(
    shape.map(([x, y]) => new Vector2(x, y)),
    []
  )
  for (const z of [0, -0.35]) {
    for (const tri of indices) {
      const order = z === 0 ? tri : [...tri].reverse()
      face(
        k,
        order.map((i) => [shape[i][0], shape[i][1], z]),
        west ? weathered : ashlar
      )
    }
  }
  soffit(k, outline2, -0.35, 0.052, pale)
  ribbon(k, outline, outline2, 0.052, pale)
  ribbon(k, outline2, outline, -0.35, pale)
  if (west) {
    clock(k, c)
    block(k, [c - half - 0.14, c + half + 0.14], [h - 0.14, h + 0.1], [-0.48, 0.24], pale, 'flrtub')
    for (const s of [-1, 1]) {
      for (const [x, y] of [
        [c + s * 1.22, h + 0.1],
        [c + s * (c - 0.23), 9.65],
      ]) {
        k.box(x, y + 0.14, -0.14, 0.33, 0.36, 0.33, pale)
        k.cyl(x, y + 0.44, -0.14, 0.16, 0.19, 0.24, plinth, 8)
        k.cyl(x, y + 0.63, -0.14, 0.015, 0.16, 0.16, ashlar, 8)
      }
      ring(k, c + s * 0.51, h + 0.34, -0.04, 0.11, 0.234, pale)
    }
    pediment(k, c, h + 0.27, 1.14, 0.65, ashlar, 0.29)
    k.rod(c, h + 0.77, 0, c, h + 2.1, 0, 0.027, iron, 6)
    k.box(c, h + 1.56, 0, 0.62, 0.046, 0.046, iron)
    face(
      k,
      [
        [c - 0.28, h + 1.56, 0],
        [c, h + 1.56, 0],
        [c, h + 1.83, 0],
      ],
      brass
    )
    k.cyl(c, h + 2.09, 0, 0.06, 0.06, 0.1, brass, 6)
    return
  }
  for (const y of [10.57, h - 0.25])
    block(k, [c - half - 0.08, c + half + 0.08], [y, y + 0.12], [-0.4, 0.18], pale, 'flrtub')
  rect(k, c - half + 0.27, c + half - 0.27, 10.85, h - 0.47, 0.023, weathered)
  pediment(k, c, h, 4.59, 0.91, pale, 0.31)
  k.box(c, h + 1.38, 0, 0.14, 0.84, 0.16, pale)
  k.box(c, h + 1.46, 0, 0.58, 0.135, 0.16, pale)
  disc(k, c, 10.03, 0.078, 0.415, reveal)
  ring(k, c, 10.03, 0.138, 0.317, 0.46, pale)
  for (let i = 0; i < 8; i++)
    disc(
      k,
      c + Math.sin((i * Math.PI) / 4) * 0.49,
      10.03 + Math.cos((i * Math.PI) / 4) * 0.49,
      0.106,
      0.12,
      weathered,
      6
    )
}

function endWall(k: Kit, w: number, base: number, west: boolean) {
  const c = w / 2,
    edge = west ? 2.96 : 2.57,
    low = west ? floor : base
  if (west) porch(k, w, base)
  else block(k, [0, w], [base, 0.49], [0, 0.09], plinth, 'ft')
  windowBay(k, c, w - edge * 2, low, west ? 'west' : 'east')
  for (const s of [-1, 1]) {
    const x = s === -1 ? 0 : w - edge
    niche(k, x, x + edge, c + s * (west ? 2.76 : 3.16), low, west)
    if (west) {
      const u = s === -1 ? 0.24 : w - 0.24
      block(k, [u - 0.19, u + 0.19], [floor, 9.57], [0, 0.14], pale, 'flr')
      for (const y of [4.65, 9.23]) k.box(u, y, 0.1, 0.56, 0.16, 0.32, plinth)
    } else turret(k, s === -1 ? 0.44 : w - 0.44, -0.5, base, true)
  }
  crown(k, w, west)
}

export default {
  id: 'w23470613',
  name: 'Peterhouse Chapel clock front',
  view: [45.6, 349.15, 68.964, 338.059, 6.15],
  wall: ashlar,
  roof: greyLead,
  eaves: wallTop,
  roofRise: 0.95,
  mass(k, site) {
    const p = site.points
    if (p.length !== 9) return false
    wall(k, site, 0, 2, (w, y) => endWall(k, w, y, true))
    wall(k, site, 5, 6, (w, y) => endWall(k, w, y, false))
    for (const [a, b] of [
      [2, 5],
      [6, 0],
    ])
      wall(k, site, a, b, (w, y) => {
        const pitch = w / 4
        for (let i = 0; i < 4; i++) {
          windowBay(k, (i + 0.5) * pitch, pitch, y)
          if (i) turret(k, i * pitch, -0.209, y)
        }
        if (a === 6) rect(k, w - 4.23, w - 0.07, y, 1.98, 0.02, 'brick:#b08070')
        block(k, [0, w], [y, 0.47], [0, 0.12], plinth, 'ft')
        sweep(
          k,
          0,
          w,
          [
            [0, 8.6],
            [0.17, 8.74],
            [0.17, 8.91],
            [0, 8.91],
          ],
          plinth
        )
        block(k, [0, w], [wallTop - 0.09, wallTop], [-0.25, 0.08], pale, 'ftu')
      })
    const west = mid(p[0], p[2]),
      east = mid(p[5], p[6])
    slope(k, [p[2], p[5]], [east, west], 8.68, 10.4, greyLead)
    slope(k, [p[6], p[0]], [west, east], 8.68, 10.4, greyLead)
    return true
  },
} satisfies BuildingDetail
