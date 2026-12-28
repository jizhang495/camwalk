import type { BuildingDetail } from './types'
import { at, elevation, masonry, opening, panel, sheet } from './botolphMasonry'
import { casement } from './kingStreet'
import { bicycle } from '../furniture'
import { rigid, terrain, type Kit } from '../kit'
import { foliage, leafyShrub } from '../plants'
import { coat, soldiers } from '../regional/homeFinish'
import { doorway, glazing, room } from '../regional/millTenisonShops'

// Hugh Venables, 14 March 2024, https://www.geograph.org.uk/photo/7728791.
// The dark door numbered 100 and the glazed entrance lie either side of
// a broad stretcher brick pier. Scale from the mapped 4.9 m front and
// brick courses. No EA fit. Retain the estimated roof and return walls.
const wall = 'brick:#e9d2c1:#baa495:0.94'
const lead = 'metal:#4a5054'
const frame = '#384c48'
const pale = '#e4e1d3'
const eaves = 2.82
const white = '#e9ebeb'
const iron = 'enamel:#1e1d1d'

function band(k: Kit, l: number, r: number, foot: number, z: number) {
  const top = foot + 0.21
  soldiers(
    k,
    [
      [l, foot, z],
      [r, foot, z],
      [r, top, z],
      [l, top, z],
    ],
    coat('brick:#925639:#b19885:0.86'),
    0.21,
    l,
    r
  )
}

function bench(k: Kit) {
  k.box(-0.69, 0.445, -1.9, 2.53, 0.84, 0.55, '#654e3d')
  k.box(-0.69, 0.89, -1.9, 2.64, 0.075, 0.61, '#b89666')
  for (const x of [-1.56, -0.7, 0.16]) {
    for (const y of [0.31, 0.67]) {
      k.box(x, y, -1.61, 0.79, 0.32, 0.035, '#8e6349')
      k.box(x, y + 0.07, -1.58, 0.22, 0.035, 0.035, lead)
    }
  }
  // Tools hang on a rail above the bench. Small machine oil bottles
  // share the space at the other end.
  k.box(-0.6, 1.79, -2.19, 2.34, 0.05, 0.12, lead)
  for (const x of [-1.5, -1.27, -1.04, -0.81]) {
    k.cyl(x, 1.65, -2.12, 0.021, 0.021, 0.31, 'metal:#c7c6b4', 6)
    k.cyl(x, 1.46, -2.12, 0.041, 0.041, 0.17, '#af5035', 6)
  }
  for (const [index, colour] of ['#36445d', '#9c552f', '#c1a954'].entries()) {
    const x = -0.15 + index * 0.2
    k.box(x, 1.055, -1.92, 0.13, 0.25, 0.12, colour)
    k.cyl(x, 1.21, -1.92, 0.031, 0.031, 0.06, lead, 6)
  }
  // Bike on a low service stand, bright enough to read through the glass.
  k.box(-0.29, 0.075, -0.73, 1.14, 0.08, 0.49, lead)
  k.cyl(-0.29, 0.36, -0.73, 0.03, 0.03, 0.55, lead, 6)
  k.at(-0.29, 0.31, -0.73, -1.43, () => bicycle(k, '#328990', false))
  k.box(-0.68, 2.34, -0.85, 1.69, 0.08, 0.11, pale)
  k.box(-0.68, 2.28, -0.85, 1.65, 0.04, 0.085, 'light:#fff1ce')
}

// The small horseshoe above the number and the curls on the gate use
// short spans of the same painted metal.
function hoop(k: Kit, x: number, y: number, r: number, tint: string, gap = 0) {
  const point = (i: number) => {
    const angle = gap + (i / 10) * (2 * Math.PI - 2 * gap)
    return [x + r * Math.sin(angle), y + r * Math.cos(angle), 0] as const
  }
  for (let i = 0; i < 10; i++) k.rod(...point(i), ...point(i + 1), 0.007, tint, 5)
}

function number100(k: Kit) {
  k.box(0, 1.07, -0.105, 0.96, 2.14, 0.095, '#342a27')
  for (let i = -4; i <= 4; i++) panel(k, i * 0.095, 1.05, -0.052, 0.009, 2.08, '#130e0e')
  k.box(0.293, 0.94, -0.051, 0.057, 0.175, 0.015, 'metal:#b3a893')
  k.box(0.308, 0.94, -0.021, 0.025, 0.115, 0.05, 'metal:#d9d6ce')
  k.at(0, 1.8, -0.041, 0, () => hoop(k, 0, 0, 0.047, '#ad342e', 0.58))
  k.sign(0, 1.59, -0.039, 0.31, 0.115, '100', 'transparent', '#bb9262', 0, {
    border: false,
    height: 1,
    weight: 400,
    tracking: 0.23,
  })
}

function shop(k: Kit, step: number) {
  room(k, { l: -0.39, r: 2.35, head: 2.44, depth: 2.25, tint: '#424340', floor: '#525351' })
  k.at(1.62, 0, 0, 0, () => bench(k))
  // The two sheets meet in a wide white stile. A lever and exposed
  // hinges distinguish the narrower door from the fixed shop light.
  k.at(0.24, 0, -0.034, 0, () => glazing(k, 1.14, step, 2.4, white, { stile: 0.14, rail: 0.13 }))
  k.at(1.54, 0, -0.034, 0, () => glazing(k, 1.46, step, 2.4, white))
  for (const y of [0.28, 1.29, 2.18]) k.cyl(-0.289, y, 0.021, 0.016, 0.016, 0.094, lead, 6)
  k.box(0.736, 1.14, 0.052, 0.033, 0.065, 0.088, 'metal:#a6aab0')
  k.box(0.676, 1.14, 0.093, 0.15, 0.023, 0.027, 'metal:#e8e6df')
  // Paper notices sit just inside the glass. Their text is illegible.
  for (const [x, y, w, h, paper] of [
    [0.24, 1.96, 0.27, 0.24, '#d3d9d3'],
    [0.24, 1.73, 0.34, 0.075, '#3a7cab'],
    [1.11, 1.78, 0.32, 0.25, '#d9d5cb'],
    [1.08, 1.47, 0.21, 0.32, '#91b8c0'],
  ] as const) {
    panel(k, x, y, -0.078, w, h, paper)
    for (let i = -1; i <= 1; i++) panel(k, x, y + i * h * 0.19, -0.073, w * (0.66 + i * 0.1), 0.009, '#606360')
  }
  k.box(0.97, 2.61, 0.037, 2.6, 0.426, 0.128, white)
  const ink = '#a01b22'
  k.sign(1.025, 2.61, 0.11, 1.82, 0.4, 'AVENUE CYCLES', 'transparent', ink, 0, {
    font: 'Arial,sans-serif',
    border: false,
    height: 1.12,
    weight: 700,
  })
  for (const [i, text] of ['ACCESSORIES', 'REPAIRS', 'SALES'].entries())
    k.sign(-0.112 - 0.035 * i, 2.737 - i * 0.128, 0.11, 0.41 - i * 0.07, 0.096, text, 'transparent', ink, 0, {
      font: 'Arial,sans-serif',
      border: false,
      height: 1,
    })
}

// The mapped footway w1448079276 reaches further east than the photo
// suggests. Set the gate back to clear it, keeping the left half open.
function apron(k: Kit, w: number) {
  const boundary = 4.1
  terrain(k, () => {
    // The adjoining drive at w169320773 skews slightly to the north.
    // Continue its concrete finish to the seam visible by the door.
    k.convexGround(
      [
        [-2.50239, 0.01912],
        [-2.58851, 4.92824],
        [-0.75, 4.97],
        [-0.75, 0],
      ],
      -0.014,
      'asphalt:#e6dfd0'
    )
    k.convexGround(
      [
        [-0.75, 0],
        [-0.75, 4.97],
        [w / 2, 5.04],
        [w / 2, 0],
      ],
      -0.014,
      'asphalt:#dfcbb6'
    )
  })
  rigid(k, k.ground(1.39, boundary), () => {
    const brick = 'brick:#bfb2a2:#b2aaa0:0.87'
    k.box(1.91, 0.465, boundary, 0.67, 1.08, 0.22, brick)
    band(k, 1.575, 2.245, 0.795, boundary + 0.117)
    k.box(1.91, 1.038, boundary, 0.685, 0.066, 0.233, 'castConcrete:#675e56')
    k.box(1.39, 0.55, boundary, 0.37, 1.28, 0.36, brick)
    k.box(1.39, 1.213, boundary, 0.415, 0.05, 0.41, 'castConcrete:#898079')
  })
  rigid(k, k.ground(0.605, boundary), () =>
    k.at(0.605, 0, boundary, 0, () => {
      for (const y of [0.025, 0.26, 0.89, 1]) k.box(0, y, 0, 1.2, 0.013, 0.022, iron)
      for (let i = -5; i <= 5; i++) k.box(0.12 * i, 0.51, 0, 0.012, 0.98, 0.019, iron)
      for (const side of [-1, 1]) {
        for (const h of [0.09, 0.945, 1.055]) hoop(k, side * 0.058, h, 0.057, iron)
        for (const h of [0.34, 0.685]) hoop(k, side * 0.54, h, 0.06, iron)
      }
      k.box(-0.6, 0.54, 0, 0.043, 0.1, 0.049, iron)
    })
  )
  // The low spreading boughs obscure part of the display, but the
  // upright leader clears the sign. Keep the foot of the plant inboard.
  rigid(k, k.ground(1.96, 3), () => {
    leafyShrub(k, [1.96, 0, 3], 1.21, 1.92, foliage('#4c662e'), { seed: 3, cards: 55 })
    leafyShrub(k, [1.96, 1.15, 3], 2.16, 1.65, foliage('#597838'), { seed: 5, cards: 124 })
    leafyShrub(k, [2.06, 1.98, 3], 1.1, 1.56, foliage('#658842'), { seed: 8, cards: 68 })
  })
}

export default {
  id: 'w175584096',
  name: 'Stretten Avenue cycle workshop',
  view: [59.64, -1794.3, 64.7, -1792.25, 1.5],
  eaves,
  roofRise: 0,
  wall,
  roof: 'felt:#5c605f',
  mass(k, site) {
    const [rearRight, rearLeft, left, right] = site.points
    // The common north wall meets the taller house. Close it for
    // individual exports too, keeping it entirely free of openings.
    elevation(k, site, rearLeft, left, (w, base) => {
      masonry(k, w, base, eaves, wall)
      // The bungalow gutter overhangs the workshop roof. Include it
      // only with the neighbour present, following the skew party line.
      if (k.scope === 'district') {
        k.rod(-w / 2, 3.38, -0.102, w / 2, 3.38, -0.102, 0.051, white, 7)
        for (let i = 1; i <= 5; i++) k.box(w / 2 - i * 1.34, 3.37, -0.073, 0.048, 0.117, 0.172, '#a9aca9')
      }
    })
    elevation(k, site, right, rearRight, (w, base) => {
      masonry(k, w, base, eaves, wall)
      for (const x of [-1.5, 1.25]) casement(k, x, 1.78, 1.35, 0.72, pale, 2)
      k.box(0, eaves, 0, w, 0.11, 0.12, lead)
    })
    elevation(k, site, rearRight, rearLeft, (w, base, grade) => {
      const step = Math.max(0, grade(-1.18)) + 0.045
      masonry(k, w, base, eaves, wall, [opening(-1.18, 1, step, 2.28)])
      k.at(0, step, 0, 0, () =>
        doorway(k, -1.18, 1, 2.28 - step, frame, { solid: true, transom: 2.28 - step, z: -0.105 })
      )
      casement(k, 0.88, 1.55, 1.58, 1, pale, 2)
      k.box(0, eaves, 0, w, 0.11, 0.12, lead)
      k.cyl(2.15, (eaves + base) / 2, 0.08, 0.048, 0.048, eaves - base, lead, 7)
    })
    sheet(k, at(left, eaves), at(right, eaves), at(rearRight, eaves), at(rearLeft, eaves), 'felt:#5c605f')
    elevation(k, site, left, right, (w, base, grade) => {
      const home = Math.max(0, grade(-1.87)) + 0.025
      const step = Math.max(0, grade(0.24)) + 0.025
      masonry(
        k,
        w,
        base,
        eaves,
        wall,
        [opening(-1.87, 0.96, home, home + 2.14), opening(0.97, 2.6, step, 2.4)],
        '#87604e'
      )
      k.at(-1.87, home, 0, 0, () => number100(k))
      band(k, -2.35, -1.39, 2.46, 0.012)
      shop(k, step)
      for (const [x, y, width] of [
        [-1.87, home, 0.96],
        [0.97, step, 2.6],
      ])
        k.box(x, (y + base) / 2, -0.014, width, y - base, 0.225, 'castConcrete:#8d8782')
      k.box(0, eaves, 0.017, w + 0.025, 0.057, 0.156, lead)
      k.box(-1.39, eaves - 0.095, 0.026, 2.12, 0.135, 0.09, iron)
      if (k.scope === 'district') apron(k, w)
    })
    return true
  },
} satisfies BuildingDetail
