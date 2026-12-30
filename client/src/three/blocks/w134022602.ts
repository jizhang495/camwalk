import type { Feature, Vec2 } from '../../geo'
import { terrain, type Kit } from '../kit'
import { foliage, leafyShrub } from '../plants'
import { block, deck, face, glazing, onSide, punched, rect, ring, sweep } from '../regional/judgeParts'
import type { P3 } from '../regional/placeParts'
import { bistro, counter, lining } from './displayJoinery'
import { backBar } from './regentShopRooms'
import type { BuildingDetail } from './types'

// Browns, 23 Trumpington Street: the former outpatients' department of the old
// Addenbrooke's Hospital, one tall storey behind an open stone colonnade.
// https://www.geograph.org.uk/photo/7780784 (16 July 2023): colonnade, court and signs.
// https://www.geograph.org.uk/photo/6535877: the whole front, its awnings, gable
// and banners, from which the bays are scaled.
// Outline: OpenStreetMap. Nave, cupola and flat roofs: Environment Agency 1 m
// survey. The sides, the rear and the back of the court are estimates.
const brick = 'stock:#cdd2c8',
  gable = 'stock:#dcdccb',
  stone = 'portland:#d2c9b8',
  cream = 'portland:#d9c89c',
  white = '#ece8dd',
  glass = 'glass:#3a444a',
  slate = 'slate:#7f8692',
  felt = 'matte:#77756e',
  awning = '#6f7378',
  bench = '#44555f',
  timber = '#4a2f24'
const foot = -0.45,
  ground = -0.12,
  /** Flat roofs behind the parapet. */
  flat = 4.3,
  wide = 22.12
const lettering = { font: 'Georgia,serif', weight: 600, border: false }

const brass = 'metal:#cdad69',
  glow = 'light:#ffdfa4'

// The same frames as above, with a clear single sheet between the stiles.
function tallLight(
  k: Kit,
  x: number,
  width: number,
  low: number,
  top: number,
  z: number,
  wood: string,
  rail: number,
  post: number,
  edge = 0.08
) {
  const h = top - low,
    y = (top + low) / 2
  for (const s of [-1, 1]) {
    k.box(x + (s * (width - edge)) / 2, y, z, edge, h, 0.058, wood)
    k.box(x, y + (s * (h - edge)) / 2, z, width - 2 * edge, edge, 0.058, wood)
  }
  if (post) k.box(x, y, z + 0.017, post, h - edge * 2, 0.063, wood)
  if (rail) k.box(x, low + rail * h, z + 0.022, width - edge * 2, 0.045, 0.064, wood)
  rect(k, x - width / 2 + edge, x + width / 2 - edge, low + edge, top - edge, z + 0.012, 'plateGlass:#9faeaf')
}

// Timber bar, red stools, teal banquette and warm globe fittings.
// https://www.visitcambridge.org/place/browns-brasserie-bar/
function wing(k: Kit, bar: boolean) {
  lining(k, 4.49, 3.56, 6.82, '#b49774', '#674535')
  if (bar) {
    k.at(0.18, 0, -5.34, 0, () => counter(k, 3.55, timber, 'honedStone:#efdcb9'))
    k.at(0.27, 0, -6.57, 0, () => backBar(k, 3.52, timber))
    for (const x of [-0.95, -0.17, 0.61, 1.39]) {
      k.cyl(x, 0.022, -4.65, 0.176, 0.202, 0.044, brass, 8)
      k.cyl(x, 0.372, -4.65, 0.037, 0.037, 0.656, brass, 6)
      k.cyl(x, 0.735, -4.65, 0.189, 0.189, 0.07, '#882f35', 10)
    }
  } else {
    k.box(0, 0.471, -6.59, 4.27, 0.942, 0.24, '#285c5e')
    k.box(0, 0.251, -6.207, 4.27, 0.502, 0.53, '#486e6c')
    for (const x of [-1.08, 1.08]) k.at(x, 0, -5.46, 0, () => bistro(k, '#966741', '#365270'))
  }
  for (const s of [-1, 1]) {
    const x = 0.996 * s
    k.at(x, 0, s < 0 ? -1.37 : -1.01, 0.29 * s, () => bistro(k, '#966741', bar ? '#843d3c' : '#277273'))
    k.box(x, 2.788, -1.18, 0.02, 1.544, 0.02, brass)
    k.ball(x, 1.899, -1.18, 0.154, 0.154, 0.154, glow)
  }
  k.at(0.15, 0, -3.17, 0.87, () => bistro(k, '#966741', '#34516b'))
}

function brasserie(k: Kit) {
  lining(k, 10.28, 3.89, 6.25, '#beac87', '#624637')
  k.at(2.29, 0, -1.13, -0.17, () => counter(k, 1.66, timber, '#dac7a2'))
  for (const s of [-1, 1]) {
    const x = s * 3.57
    k.box(x, 1.945, -2.31, 0.423, 3.89, 0.423, '#e2d9c7')
    k.box(x, 3.53, -2.31, 0.575, 0.26, 0.575, '#d2bf9e')
    k.at(x, 0, -4.08, 0.18 * s, () => bistro(k, '#966741', '#315d75'))
    k.at(s * 1.13, 0, -4.94, 0, () => bistro(k, '#966741', '#8f423e'))
  }
  k.at(-2.74, 0, -1.06, 0, () => bistro(k, '#966741', '#2e6567'))
  // Chandelier on axis with the court.
  k.box(0, 3.22, -3.03, 0.036, 1.34, 0.036, brass)
  for (let i = 0; i < 7; i++) {
    const a = (i * Math.PI * 2) / 7,
      x = Math.sin(a) * 0.64,
      z = Math.cos(a) * 0.64 - 3.03
    k.rod(0, 2.559, -3.03, x, 2.299, z, 0.014, brass, 5)
    k.ball(x, 2.278, z, 0.132, 0.132, 0.132, glow)
  }
  k.box(0, 1.585, -6.142, 4.18, 1.99, 0.113, timber)
  k.box(0, 1.585, -6.072, 4.04, 1.85, 0.045, 'metal:#75857a')
  for (const x of [-1.235, 0, 1.235]) k.box(x, 1.585, -6.042, 0.051, 1.88, 0.02, brass)
}

/** Low bay beside the colonnade: two tall windows under a sloping awning. */
function shop(k: Kit, x: number, X: number) {
  const mid = (x + X) / 2
  k.at(mid, 0.1, -0.22, 0, () => wing(k, x === 0))
  for (const s of [-1, 1]) {
    const c = mid + s * 0.95
    punched(k, s < 0 ? [x, mid] : [mid, X], [foot, 3.75], 0, c, [{ y: 0.75, w: 1.1, h: 2.3 }], brick, 0.22)
    tallLight(k, c, 1.1, 0.75, 3.05, -0.22, '#23282b', 0.68, 0.045)
    block(k, [c - 0.65, c + 0.65], [0.63, 0.75], [0, 0.07], stone, 'ftlr')
  }
  block(k, [x, X], [3.75, 4], [-0.1, 0.09], stone, 'fut')
  rect(k, x, X, 4, 4.55, 0, brick)
  block(k, [x, X], [4.55, 4.68], [-0.35, 0.06], stone, 'ftb')
  // The canvas falls from below the stone band and ends in a short valance.
  const [l, r] = [mid - 1.9, mid + 1.9],
    out = 0.66,
    y = 3.7,
    low = 2.72
  const canvas = [
    [l, low, out],
    [r, low, out],
    [r, y, 0.03],
    [l, y, 0.03],
  ] as P3[]
  face(k, canvas, awning)
  // Seen from below, in its own shade and just under the cloth
  face(k, canvas.map(([u, v, z]): P3 => [u, v - 0.008, z - 0.008]).reverse(), '#565a5f')
  for (const [q, side] of [
    [l, 1],
    [r, -1],
  ]) {
    const end: P3[] = [
      [q, low, out],
      [q, y, 0.03],
      [q, low, 0.03],
    ]
    face(k, side > 0 ? end : end.reverse(), '#5d6166')
  }
  rect(k, l, r, low - 0.22, low, out, '#64686d')
  k.sign(mid, low - 0.11, out + 0.012, 2, 0.17, 'BRASSERIE & BAR', 'transparent', '#f0ede6', 0, {
    ...lettering,
    height: 0.8,
  })
  // The name stands upright, just clear of the canvas at its foot.
  k.sign(mid, 3.18, 0.5, 2.3, 0.34, 'BROWNS', 'transparent', '#f3f0e8', 0, {
    ...lettering,
    height: 0.92,
    tracking: 0.08,
  })
}

/** Rusticated brick pier. */
function pier(k: Kit, x: number, X: number) {
  block(k, [x, X], [foot, 4.62], [-0.9, 0.05], brick, 'flr')
  for (let i = 0; i < 6; i++)
    block(k, [x - 0.03, X + 0.03], [0.22 + i * 0.71, 0.68 + i * 0.71], [-0.6, 0.12], brick, 'flrtu')
  block(k, [x - 0.08, X + 0.08], [4.62, 4.8], [-0.95, 0.18], stone, 'flrtu')
}

function colonnade(k: Kit, x: number, X: number) {
  const z = -0.42,
    low = 3.35,
    r = 0.21,
    supports = [[x + 0.24], [9.14, 9.7], [12.42, 12.98], [X - 0.24]]
  for (const pair of supports) {
    const [a, b] = [pair[0] - 0.29, pair[pair.length - 1] + 0.29]
    block(k, [a, b], [foot, 0.12], [z - 0.3, z + 0.3], stone, 'flrtb')
    for (const c of pair) {
      k.cyl(c, 0.17, z, r * 1.12, r * 1.3, 0.12, stone, 12)
      k.cyl(c, 1.67, z, r * 0.86, r, 2.9, stone, 14)
      k.cyl(c, 3.18, z, r * 1.25, r * 0.92, 0.14, stone, 12)
      k.box(c, 3.3, z, 0.56, 0.1, 0.56, stone)
      ring(k, c, 3.62, z + 0.315, 0.15, 0.19, 'portland:#aaa08c', 12)
    }
    // Paired blocks under the cornice.
    for (const c of pair) block(k, [c - 0.2, c + 0.2], [3.86, 3.98], [z + 0.3, z + 0.52], stone, 'flru')
  }
  // Entablature on both sides, since the court behind it is open.
  for (const s of [1, -1])
    k.at(s > 0 ? 0 : x + X, 0, z, s > 0 ? 0 : Math.PI, () => {
      sweep(
        k,
        x,
        X,
        [
          [0, low],
          [0.3, low],
          [0.3, 3.96],
          [0.48, 4.02],
          [0.48, 4.12],
          [0.3, 4.16],
          [0.3, 4.72],
          [0, 4.76],
        ],
        stone
      )
      if (s > 0)
        k.sign((x + X) / 2, 4.42, 0.312, 6.4, 0.36, 'OUT-PATIENTS', 'transparent', '#9b8f78', 0, {
          ...lettering,
          weight: 700,
          height: 0.86,
          tracking: 0.5,
          raised: true,
        })
    })
  // Lantern between the middle columns, and another nearer the north pier.
  for (const c of [7.6, 14.5]) {
    k.cyl(c, 3.1, z, 0.01, 0.01, 0.5, '#26282a', 4)
    k.cyl(c, 2.86, z, 0.05, 0.2, 0.14, '#26282a', 6)
    k.cyl(c, 2.58, z, 0.19, 0.13, 0.42, 'glass:#8b9698', 6)
  }
}

/** Open court between the colonnade and the nave. */
function court(k: Kit, x: number, X: number, back: number) {
  const front = -0.75
  block(k, [x, X], [foot, 0.08], [back, 0], 'flags:#cfc4b0', 'tf')
  // These sides end at the back of the piers.
  block(k, [x - 1, x], [ground, flat], [back, -0.9], cream, 'r')
  block(k, [X, X + 1], [ground, flat], [back, -0.9], cream, 'l')
  // Joint lines stop at the two sidelights and the projecting timber door.
  const mid = (x + X) / 2
  k.at(mid, 0.08, back, 0, () => brasserie(k))
  for (const [l, r] of [
    [x, mid - 3.8],
    [mid - 2.6, mid - 1.5],
    [mid + 1.5, mid + 2.6],
    [mid + 3.8, X],
  ]) {
    rect(k, l, r, ground, 2.4, back, cream)
    for (let i = 1; i <= 4; i++) rect(k, l, r, i * 0.5 - 0.01, i * 0.5 + 0.02, back + 0.008, '#a99768')
  }
  rect(k, x, X, 2.4, flat - 0.1, back, cream)
  for (let i = 5; i < 8; i++) rect(k, x, X, i * 0.5 - 0.01, i * 0.5 + 0.02, back + 0.008, '#a99768')
  for (const s of [-1, 1]) {
    const c = mid + s * 1.225
    k.box(c, (ground + 2.3) / 2, back + 0.25, 0.55, 2.3 - ground, 0.5, timber)
    rect(k, mid + s - 0.05, mid + s + 0.05, ground, 2.3, back + 0.51, '#1d1512')
    k.box(mid + s * 0.148, 1.182, back + 0.606, 0.034, 0.472, 0.045, brass)
    for (const y of [1.002, 1.361]) k.box(mid + s * 0.114, y, back + 0.579, 0.089, 0.028, 0.057, brass)
  }
  block(k, [mid - 1.5, mid + 1.5], [2.3, 3], [back, back + 0.5], timber, 'flrtu')
  rect(k, mid - 1.05, mid + 1.05, 2.3, 2.35, back + 0.51, '#1d1512')
  tallLight(k, mid, 1.9, ground, 2.3, back + 0.52, timber, 0, 0.18, 0.14)
  k.sign(mid, 2.72, back + 0.53, 2.5, 0.4, 'BROWNS', 'transparent', '#c99a3d', 0, {
    ...lettering,
    height: 0.9,
    tracking: 0.1,
  })
  for (const s of [-1, 1]) tallLight(k, mid + s * 3.2, 1.2, ground, 2.4, back + 0.02, '#2a2522', 0.75, 0)
  // Pergola beams, and small bulbs hung below them.
  for (let i = 0; i < 4; i++) {
    const c = x + 1.4 + (i * (X - x - 2.8)) / 3
    k.box(c, 3.2, (back + front) / 2, 0.14, 0.24, front - back, '#6b4331')
  }
  // Hang each run between the four pergola timbers.
  const span = (X - x - 2.8) / 3
  for (const z of [-2.6, -4.4]) {
    for (let bay = 0; bay < 3; bay++) {
      const left = x + 1.4 + bay * span
      let last = 3.14
      for (let i = 1; i <= 4; i++) {
        const y = 3.14 - 0.38 * (1 - (i / 2 - 1) ** 2)
        const u = left + (i * span) / 4
        k.rod(u - span / 4, last, z, u, y, z, 0.011, '#362f25', 4)
        if (i < 4) k.box(u, y - 0.047, z, 0.07, 0.103, 0.07, glow)
        last = y
      }
    }
  }
  // Blue-grey benches with planters. The way in at the centre stays open to view.
  for (const s of [-1, 1]) {
    const c = mid + s * 3.1
    k.box(c, 0.42, -1.6, 3, 1.05, 0.14, bench)
    k.box(c, 0.959, -1.594, 3.037, 0.048, 0.213, '#58707a')
    for (let i = -7; i <= 7; i++)
      rect(k, c + i * 0.193 - 0.008, c + i * 0.193 + 0.008, 0.085, 0.934, -1.524, '#2a3740')
    k.box(c, 0.28, -1.95, 2.8, 0.12, 0.55, '#58707a')
    k.box(c, 0.62, -2.9, 1.5, 0.07, 0.8, '#7a5236')
    k.box(c, 0.25, -2.9, 0.5, 0.7, 0.4, '#3b3a38')
    k.box(c, 0.28, -3.85, 2.8, 0.12, 0.55, '#58707a')
    k.box(c, 0.6, -4.15, 3, 1.4, 0.1, bench)
    if (k.scope === 'district')
      leafyShrub(k, [c + s * 0.6, 0.9, -1.6], 1.1, 0.5, foliage('#6f7f4c'), { seed: s + 1, cards: 18 })
  }
}

/** Olive in a grey tub. */
function olive(k: Kit, x: number, z: number, height: number) {
  k.cyl(x, ground + 0.26, z, 0.25, 0.19, 0.54, '#5b6064', 10)
  k.cyl(x, 0.75, z, 0.03, 0.04, 0.9, '#7b6f5d', 5)
  leafyShrub(k, [x, height - 0.85, z], 0.85, 0.85, foliage('#72805a'), { seed: x, cards: 34 })
}

function banner(k: Kit, x: number) {
  const pole = '#f1efe9'
  k.cyl(x, 4.7, 0.42, 0.03, 0.035, 4.6, pole, 6)
  for (const y of [2.7, 4.4]) k.box(x, y, 0.25, 0.05, 0.05, 0.4, pole)
  k.box(x + 0.05, 6.92, 0.66, 0.04, 0.04, 0.6, pole)
  k.box(x + 0.05, 4.72, 0.66, 0.04, 0.04, 0.6, pole)
  k.box(x + 0.05, 5.82, 0.68, 0.015, 2.16, 0.5, '#cfcac0')
}

/** Tall brick nave behind the court, with a pedimented gable to the street. */
function nave(k: Kit, x: number, X: number, front: number, back: number) {
  const eave = 6.9,
    ridge = 9.3,
    mid = (x + X) / 2,
    half = (X - x) / 2,
    over = 0.45,
    slope = (ridge - eave) / half
  k.at(0, 0, front, 0, () => {
    const cols = [mid - 3.4, mid - 1.15, mid + 1.15, mid + 3.4],
      edge = [x, mid - 2.27, mid, mid + 2.27, X]
    cols.forEach((c, i) => {
      punched(k, [edge[i], edge[i + 1]], [flat - 0.1, eave], 0, c, [{ y: 4.75, w: 1.25, h: 1.5 }], gable, 0.14)
      glazing(k, [c - 0.62, c + 0.62], [4.75, 6.25], -0.14, white, glass, {
        posts: [0.33, 0.67],
        rails: [0.33, 0.67],
      })
    })
    face(
      k,
      [
        [x, eave, 0],
        [X, eave, 0],
        [mid, ridge, 0],
      ],
      gable
    )
    // Oval window with thin bars.
    const oval = (a: number, b: number, z: number, tint: string) =>
      face(
        k,
        Array.from({ length: 16 }, (_, i): P3 => {
          const t = (i * Math.PI) / 8
          return [mid + a * Math.cos(t), 7.75 + b * Math.sin(t), z]
        }),
        tint
      )
    oval(0.78, 0.54, 0.02, white)
    oval(0.62, 0.38, 0.032, glass)
    oval(0.26, 0.16, 0.044, white)
    oval(0.2, 0.1, 0.056, glass)
    for (const t of [0, Math.PI / 4, Math.PI / 2, (3 * Math.PI) / 4]) {
      const c = Math.cos(t),
        s = Math.sin(t)
      for (const e of [-1, 1])
        k.box(
          mid + e * c * 0.43,
          7.75 + e * s * 0.27,
          0.04,
          0.38 - 0.12 * s,
          0.03,
          0.02,
          white,
          0,
          0,
          Math.atan2(s * 0.7, c)
        )
    }
    // Broad white verge with a level return at each foot.
    for (const s of [-1, 1]) {
      const at = (rise: number, foot = false): Vec2 =>
        foot ? [mid + s * (half + over), eave - slope * over + rise] : [mid, ridge + rise]
      const band: P3[] = [
        [...at(-0.12, true), 0.42],
        [...at(0.24, true), 0.42],
        [...at(0.24), 0.42],
        [...at(-0.12), 0.42],
      ]
      face(k, s > 0 ? band : band.reverse(), white)
      const under: P3[] = [
        [...at(-0.12, true), 0],
        [...at(-0.12, true), 0.42],
        [...at(-0.12), 0.42],
        [...at(-0.12), 0],
      ]
      face(k, s > 0 ? under : under.reverse(), white)
      const l = mid + s * (half + over)
      block(k, s > 0 ? [X - 0.7, l] : [l, x + 0.7], [eave - 0.34, eave - 0.1], [0, 0.42], white, 'flrtu')
    }
  })
  const long = front - back
  for (const s of [-1, 1]) {
    const out = mid + s * (half + over),
      low = eave - slope * over + 0.24
    const plane: P3[] = [
      [out, low, front + 0.42],
      [out, low, back],
      [mid, ridge + 0.24, back],
      [mid, ridge + 0.24, front + 0.42],
    ]
    face(k, s > 0 ? plane : plane.reverse(), slate)
    // Clerestory over the flat aisles.
    onSide(k, s > 0 ? [X, front] : [x, back], s > 0 ? [X, back] : [x, front], () => {
      rect(k, 0, long, flat, eave, 0, gable)
      for (let i = 0; i < 6; i++) {
        const c = ((i + 0.5) * long) / 6
        glazing(k, [c - 0.7, c + 0.7], [5, 6.2], 0.012, white, glass, { posts: [0.33, 0.67], rails: [0.5] })
      }
      block(k, [0, long], [eave - 0.32, eave - 0.1], [0, over], white, 'fu')
    })
  }
  // Gable over the cross range at the back.
  k.at(0, 0, back, Math.PI, () =>
    face(
      k,
      [
        [-X, flat, 0],
        [-x, flat, 0],
        [-x, eave, 0],
        [-mid, ridge + 0.2, 0],
        [-X, eave, 0],
      ],
      gable
    )
  )
  // Louvred cupola.
  k.at(mid, 0, -20, 0, () => {
    const y = 9
    k.box(0, y + 0.55, 0, 1.3, 1.3, 1.3, white)
    for (const s of [-1, 1])
      for (let i = 0; i < 4; i++) {
        k.box(0, y + 0.45 + i * 0.16, s * 0.655, 0.9, 0.05, 0.02, '#9a9b98')
        k.box(s * 0.655, y + 0.45 + i * 0.16, 0, 0.02, 0.05, 0.9, '#9a9b98')
      }
    k.box(0, y + 1.24, 0, 1.6, 0.1, 1.6, white)
    k.cyl(0, y + 1.6, 0, 0.02, 1.12, 0.65, slate, 4, 0, Math.PI / 4)
  })
}

/** Plain gault side with white windows at an even pitch. */
function side(k: Kit, a: Vec2, b: Vec2, top: number, bays: number) {
  onSide(k, a, b, (w) => {
    for (let i = 0; i < bays; i++) {
      const size = w / bays,
        c = (i + 0.5) * size
      punched(k, [i * size, i * size + size], [foot, top], 0, c, [{ y: 1.2, w: 1.2, h: 1.9 }], gable, 0.12)
      glazing(k, [c - 0.6, c + 0.6], [1.2, 3.1], -0.12, white, glass, { posts: [0.5], rails: [0.33, 0.67] })
      block(k, [c - 0.7, c + 0.7], [1.1, 1.2], [0, 0.07], stone, 'ftlr')
    }
    if (!bays) rect(k, 0, w, foot, top, 0, gable)
    block(k, [0, w], [top, top + 0.12], [-0.3, 0.05], stone, 'ftbu')
  })
}

const model: BuildingDetail = {
  id: 'w134022602',
  name: 'Browns Brasserie, Trumpington Street',
  aliases: ['Browns Cambridge'],
  view: [250.6, 501.2, 259.05, 496.55, 3],
  wall: brick,
  eaves: flat,
  roofRise: 0,
  mass(k: Kit, site: Feature) {
    if (site.points.length !== 8) return false
    // X runs south along the front from its north corner and Z faces the street.
    const [x, z] = site.points[7],
      yaw = -1.1172,
      c = Math.cos(yaw),
      s = Math.sin(yaw)
    const p = site.points.map(([u, v]): Vec2 => [(u - x) * c - (v - z) * s, (u - x) * s + (v - z) * c])
    const from = 5.8,
      to = 16.3,
      deep = -7.5,
      rear = -32,
      nave0 = 5.3,
      nave1 = 15.9
    k.at(x, 0, z, yaw, () => {
      shop(k, 0, 4.9)
      shop(k, 17.2, wide)
      pier(k, 4.9, from)
      pier(k, to, 17.2)
      court(k, from, to, deep)
      colonnade(k, from, to)
      nave(k, nave0, nave1, deep, rear)
      for (const x of [5.35, 16.75]) banner(k, x)
      // Flags from the street paving to the foot of the front.
      if (k.scope === 'district')
        terrain(k, () =>
          k.convexGround(
            [
              [0, 0],
              [0, 2.1],
              [wide, 2.1],
              [wide, 0],
            ],
            0.02,
            'flags:#cfc6b8'
          )
        )
      if (k.scope === 'district')
        for (const [x, h] of [
          [7.7, 1.95],
          [10.35, 2.1],
          [14.4, 1.9],
        ])
          olive(k, x, 0.3, h)
      // Sides, the taller cross range at the back and all flat roofs.
      const cross = 6.8
      side(k, p[6], p[7], flat, 7)
      side(k, p[0], p[1], flat, 0)
      side(k, p[1], p[2], cross, 0)
      side(k, p[2], p[3], cross, 2)
      side(k, p[3], p[4], cross, 4)
      side(k, p[4], p[5], cross, 0)
      side(k, p[5], p[6], flat, 2)
      onSide(k, p[5], [p[1][0], rear], (w) => rect(k, 0, w, flat, cross, 0, gable))
      onSide(k, [p[1][0], rear], p[1], (w) => rect(k, 0, w, flat, cross, 0, gable))
      deck(k, [p[7], [from, 0], [from, deep], [nave0, deep], [nave0, rear], p[6]], flat, felt)
      deck(k, [[to, 0], p[0], [p[1][0], rear], [nave1, rear], [nave1, deep], [to, deep]], flat, felt)
      deck(k, [p[1], p[2], p[3], p[4], p[5], [p[1][0], rear]], cross, felt)
    })
    return true
  },
}
export default model
