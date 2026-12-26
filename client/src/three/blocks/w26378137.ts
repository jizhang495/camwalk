import type { Feature, Vec2 } from '../../geo'
import { foundationLevel } from '../foundations'
import type { Kit } from '../kit'
import { libraryBays, libraryDoor, parapet } from '../regional/economicsPlan'
import {
  beam,
  black,
  blind,
  brick,
  concrete,
  coping,
  dim,
  doors,
  glazing,
  ledge,
  level,
  light,
  oriel,
  shade,
  slab,
  slot,
  steel,
  topStorey,
  wall,
  white,
  windows,
} from '../regional/economicsFronts'
import { along } from '../regional/sidgwickFronts'
import { length } from '../streetPlan'
import { walkHeight } from '../walkHeight'
import type { BuildingDetail } from './types'

// North part of the Austin Robinson Building, with the Marshall Library of Economics.
// Its reading room rises through two storeys behind tall strips of glass on both
// sides. The court side follows the photograph of 14 April 2008, the north end and
// the west side those of 13 August 2024, listed in regional/economicsFronts.ts.
// Trees hide some of the strip windows, so their deeper parts are estimates. The
// east side of the stair tower, and the wall behind the Raised Faculty Building,
// were not seen.

const soffit = level.soffit
/** The strip windows of the reading room, with the stretches that reach further down. */
type Strip = { from: number; to: number; deeps: [from: number, to: number, foot: number][] }
const sill = -3.6,
  head = -1.3

function strip(k: Kit, { from, to, deeps }: Strip) {
  slab(k, from - 0.1, head, 0.05, to - from + 0.2, -head - 0.03, 0.2, concrete)
  const cuts = [from, ...deeps.flatMap(([l, r]) => [l, r]), to]
  for (let i = 1; i < cuts.length; i++) {
    const l = cuts[i - 1],
      r = cuts[i]
    if (r - l < 0.05) continue
    const foot = deeps.find((d) => d[0] === l)?.[2] ?? sill
    const n = Math.max(1, Math.round((r - l) / 0.78)),
      h = head - foot
    glazing(
      k,
      l,
      foot,
      0.06,
      r - l,
      h,
      Array.from({ length: n - 1 }, (_, j) => ((r - l) * (j + 1)) / n),
      h > 3 ? [h - 1.75] : [],
      { bar: 0.05 }
    )
    slab(k, l - 0.02, foot - 0.06, 0.09, r - l + 0.04, 0.06, 0.1, black)
    for (let j = 0; j < n; j++)
      if ((j * 5 + i * 3) % 7 < 2)
        slab(
          k,
          l + ((r - l) * j) / n + 0.07,
          foot + 0.1,
          0.036,
          ((r - l) / n - 0.14) * 0.6,
          h - 0.2,
          0.01,
          blind
        )
  }
}

/** Entrance hall of the library behind plate glass, between the court and the garden. */
const foyer = 9.85

function court(k: Kit, w: number, foot: number, floor: number) {
  slab(k, 0, soffit, 0, w, -soffit, 0.2, brick)
  coping(k, w)
  // Stair window beside the glass bay, with a dark duct standing below it.
  slot(k, 0.42, 0.01, 0.82, -9.3, -0.4)
  strip(k, {
    from: 6.5,
    to: 20.4,
    deeps: [
      [6.5, 9.9, -6.3],
      [11.6, 12.8, -5.4],
      [16.4, 17.6, -5.4],
    ],
  })
  oriel(k, 6.1, 4.1, level.oriel, 1)
  light(k, 13.4, level.first, 0.7, 1)
  windows(
    k,
    [
      [19.3, 'slim'],
      [21.6, 'slim+wide'],
      [25.4, 'wide'],
    ],
    level.first,
    2
  )
  windows(
    k,
    [
      [21.6, 'slim+wide'],
      [25.4, 'wide'],
    ],
    level.second
  )
  windows(
    k,
    [
      [21.6, 'wide+slim'],
      [25.4, 'wide'],
    ],
    level.third,
    1
  )
  beam(k, 0, w, soffit, level.band)

  slab(k, 0.02, floor, 0.12, 0.56, 2.35, 0.3, 'metal:#2e3338')
  for (let i = 0; i < 17; i++) slab(k, 0.05, floor + 0.12 + i * 0.13, 0.15, 0.5, 0.05, 0.05, 'metal:#434a50')
  for (const x of [0.68, 5.6, foyer]) slab(k, x, foot, 0.06, 0.56, soffit - foot, 0.56, concrete)
  for (const [l, r] of [
    [1.24, 5.6],
    [6.16, foyer],
  ]) {
    slab(k, l, foot, -0.02, r - l, floor + 0.14 - foot, 0.3, concrete)
    slab(k, l, floor + 0.14, -0.12, r - l, soffit - floor - 0.14, 0.02, 'plateGlass:#c4d3d2')
    slab(k, l, soffit - 0.1, -0.06, r - l, 0.1, 0.12, black)
    slab(k, l, floor + 0.14, -0.06, r - l, 0.09, 0.12, black)
    for (const x of [l, (l + r) / 2 - 0.04, r - 0.08])
      slab(k, x, floor + 0.14, -0.06, 0.08, soffit - floor - 0.14, 0.12, black)
  }
  // Brick beyond the hall, with lights to the lower floor at its foot.
  const l = foyer + 0.56
  slab(k, l, foot, 0, w - l, soffit - foot, 0.2, brick)
  for (const [x, y, wide, high] of [
    [l + 0.15, floor + 0.4, 2.9, 0.58],
    [l + 3.45, floor + 0.4, 2.9, 0.58],
    [l + 0.15, soffit - 0.48, 9.4, 0.42],
  ])
    glazing(
      k,
      x,
      y,
      0.045,
      wide,
      high,
      Array.from({ length: Math.round(wide / 1.45) - 1 }, (_, i) => (wide * (i + 1)) / Math.round(wide / 1.45)),
      [],
      { tint: high > 0.5 ? white : black, pane: dim, bar: 0.05 }
    )
}

/** Side towards the garden, from its north end. */
function garden(k: Kit, w: number, foot: number, floor: number) {
  const hall = w - foyer - 0.56
  // The beam shows its underside, so the brick starts inside it.
  slab(k, 0, soffit + 0.02, 0, w, -soffit - 0.02, 0.2, brick)
  coping(k, w)
  strip(k, {
    from: 0.95,
    to: 23.6,
    deeps: [
      [0.95, 3.5, -5.45],
      [8.4, 9.6, -5.4],
      [14.8, 16, -5.4],
      [21.3, 23.6, -6],
    ],
  })
  oriel(k, 0.95, 3.7, [-8.6, -5.5], 1)
  light(k, 13.5, [-7.7, -6.15], 0.9, 1)
  light(k, 16.9, [-7.7, -6.15], 0.7)
  windows(
    k,
    [
      [6.3, 'slim'],
      [9.8, 'slim'],
    ],
    [-7.7, -6.15],
    1
  )
  oriel(k, 24.2, 4, level.oriel, 1)
  slab(k, 24.6, -5.35, 0.7, 3.2, 3.9, 0.7, steel)
  glazing(k, 24.75, -5.2, 0.75, 2.9, 3.6, [1.45], [1.7, 3.2])
  for (const x of [30.2, 33.4]) {
    light(k, x, level.third, 1.5, 1)
    light(k, x, level.second, 1.5)
    light(k, x, level.first, 1.5, 2)
  }
  beam(k, 0, w, soffit, level.band)
  // Concrete posts, a brick plinth and lights in dark metal along the path.
  const plinth = floor + 1.25,
    top = soffit
  slab(k, 0, foot, 0.02, hall, plinth - foot, 0.2, brick)
  slab(k, 0, plinth, -0.06, hall, top - plinth, 0.14, dim)
  slab(k, 0, plinth, 0.06, hall, 0.07, 0.14, black)
  for (let x = 0.6; x < 15.4; x += 0.92) slab(k, x, plinth, 0.03, 0.07, top - plinth, 0.12, black)
  slab(k, 0.6, plinth + 0.75, 0.025, 14.8, 0.07, 0.1, black)
  for (const x of [0, 5, 10, 15.3, hall]) slab(k, x, foot, 0.05, 0.56, top - foot, 0.3, concrete)
  slab(k, 22.6, plinth, 0.01, hall - 22.6, top - plinth, 0.2, brick)
  // Two shallow bays in white frames.
  for (const x of libraryBays.at) {
    slab(k, x, plinth - 0.35, 0.42, 2.6, top - plinth + 0.2, 0.42, steel)
    glazing(k, x + 0.1, plinth - 0.2, 0.47, 2.4, top - plinth - 0.15, [1.2], [top - plinth - 0.55], {
      bar: 0.07,
    })
    for (const s of [0, 1])
      k.at(x + s * 2.6, 0, s ? 0.42 : 0, s ? Math.PI / 2 : -Math.PI / 2, () =>
        glazing(k, 0.06, plinth - 0.2, 0.045, 0.32, top - plinth - 0.15, [], [top - plinth - 0.55])
      )
  }
  // The hall of the library looks out to the garden as well.
  slab(k, hall + 0.56, foot, -0.02, w - hall - 0.56, floor + 0.4 - foot, 0.3, concrete)
  slab(k, hall + 0.56, floor + 0.4, -0.12, w - hall - 0.56, top - floor - 0.4, 0.02, 'plateGlass:#c4d3d2')
  for (const x of [hall + 0.56, hall + 3.6, hall + 6.7, w - 0.6])
    slab(k, x, floor + 0.4, -0.06, 0.08, top - floor - 0.4, 0.12, black)
  slab(k, w - 0.52, foot, 0.05, 0.52, top - foot, 0.5, concrete)
}

/** South side of the hall: the library doors, facing the covered space. */
function library(k: Kit, w: number, foot: number, floor: number) {
  const { wide, box, rail } = libraryDoor,
    l = w / 2 - wide / 2,
    r = l + wide,
    top = soffit + 0.15
  slab(k, 0, foot, 0.02, w, floor - foot, 0.4, shade)
  doors(k, l + 0.06, floor, 0.06, wide - 0.12, 2.12, 4)
  slab(k, l, floor + 2.2, 0.12, wide, 0.3, 0.12, black)
  k.sign(w / 2, floor + 2.35, 0.13, 2.5, 0.24, 'THE MARSHALL LIBRARY OF ECONOMICS', '#17181a', '#eceae2', 0, {
    font: '"Times New Roman", Times, serif',
    weight: 400,
    height: 0.54,
    tracking: 0.03,
    pixelsPerMetre: 500,
  })
  slab(k, l, floor + 2.5, 0.02, wide, top - floor - 2.5, 0.02, 'plateGlass:#c4d3d2')
  for (const x of [l - 0.12, r]) slab(k, x, floor, 0.12, 0.12, top - floor, 0.14, black)
  for (const [x, end] of [
    [0.75, l - 0.12],
    [r + 0.12, w - 0.75],
  ]) {
    slab(k, x, floor + 0.1, 0.02, end - x, top - floor - 0.1, 0.02, 'plateGlass:#c4d3d2')
    slab(k, x, floor, 0.08, end - x, 0.1, 0.12, black)
  }
  slab(k, 0.2, top - 0.02, 0.1, w - 0.4, 0.12, 0.16, black)
  // Blue box for returned books, and rails beside the doors.
  const post = l - box.before
  slab(k, post - box.w / 2, floor - 0.05, box.out, box.w, 1.12, box.d, 'enamel:#2458a6')
  k.box(post, floor + 1.17, 0.62, 0.86, 0.32, 0.5, 'enamel:#2458a6', 0.6)
  for (const [i, text] of ['LIBRARY', 'BOOK RETURN'].entries())
    k.sign(
      post,
      floor + 0.93 - i * 0.12,
      box.out + 0.005,
      i ? 0.62 : 0.42,
      0.11,
      text,
      '#2458a6',
      '#f2f4f6',
      0,
      {
        font: 'Arial, sans-serif',
        weight: 700,
        height: 0.8,
        pixelsPerMetre: 500,
      }
    )
  // Beds of pebbles on both sides of the way in.
  for (const [x, end] of [
    [0.9, l - 0.12],
    [r + 0.12, w - 0.9],
  ])
    slab(k, x, floor - 0.06, 1.4, end - x, 0.072, 1.3, 'cobble:#cdc8bc')
  for (const x of [l - rail.aside, r + rail.aside]) {
    slab(k, x - 0.05, floor - 0.1, rail.out, 0.1, 1.1, 0.1, black)
    for (const y of [0.45, 0.9])
      slab(k, x - 0.03, floor + y, rail.out - 0.05, 0.06, 0.06, rail.out - 0.15, black)
  }
}

/** The room behind the glass: a pale stair hall that people see through to the garden. */
function inside(k: Kit, w: number, floor: number) {
  const deep = foyer,
    low = floor - 0.02
  const cream = 'plaster:#e2ded2',
    wood = 'matte:#8a6a48',
    granite = 'stone:#77787a'
  slab(k, 0.1, low - 0.1, -0.15, w - 0.2, 0.1, deep, 'matte:#b08d5c')
  slab(k, 0.1, soffit + 0.02, -0.15, w - 0.2, 0.1, deep, cream)
  slab(k, 0.1, low, -deep - 0.1, w - 0.2, soffit - low, 0.1, cream)
  slab(k, 3, low + 0.9, -deep - 0.02, 3.4, 1.5, 0.05, wood)
  // The main flight climbs away from the doors, with a pale one above it.
  for (let i = 0; i < 8; i++) slab(k, 3.6, low + i * 0.155, -4.6 - i * 0.32, 2.5, 0.16, 0.4, granite)
  slab(k, 3.4, low, -7.1, 3, 1.2, 2.6, granite)
  k.box(w / 2 - 0.1, soffit - 0.55, -4.4, 2.2, 0.16, 3.4, cream, 0.32)
  for (const x of [3.7, 6]) k.rod(x, low + 0.95, -4.5, x, low + 2.15, -7, 0.03, 'enamel:#56745f', 6)
  // Grey seats beside the court window.
  for (const z of [-1.6, -7.4]) {
    slab(k, w - 1.4, low, z, 0.75, 0.42, 1.9, 'matte:#80848a')
    slab(k, w - 0.85, low + 0.42, z, 0.2, 0.4, 1.9, 'matte:#80848a')
    slab(k, 0.7, low, z, 0.75, 0.42, 1.9, 'matte:#80848a')
  }
}

/** The north end. The stair tower on its left is part of the same wall. */
function northEnd(k: Kit, w: number, foot: number, floor: number) {
  slab(k, 0, soffit, 0, w, -soffit, 0.2, brick)
  coping(k, w)
  slot(k, 0.42, 0.01, 0.95, -9.3, -0.55)
  beam(k, -0.035, w + 0.07, soffit, level.band)
  // Two doors in deep recesses beside concrete posts.
  const [a, b] = [1.72, 2.8],
    [c, d] = [w - 1.72, w - 0.46]
  for (const [l, r] of [
    [0, 0.95],
    [b, c],
  ])
    slab(k, l, foot, 0, r - l, soffit - foot, 0.2, brick)
  slab(k, 0.95, foot, 0.04, a - 0.95, soffit - foot, 0.3, concrete)
  slab(k, d, foot, 0.04, w - d, soffit - foot, 0.3, concrete)
  slab(k, a, floor, -0.35, b - a, soffit - floor, 0.06, shade)
  slab(k, a + 0.06, floor, -0.3, b - a - 0.12, 2.05, 0.06, black)
  slab(k, a, floor + 2.05, -0.05, b - a, 0.55, 0.3, concrete)
  slab(k, a, floor + 2.6, -0.28, b - a, soffit - floor - 2.6, 0.05, dim)
  for (let i = 0; i < 9; i++) slab(k, a + 0.06 + i * 0.12, floor + 2.6, 0, 0.022, 1.15, 0.022, black)
  slab(k, a, floor + 3.72, 0.005, b - a, 0.04, 0.03, black)
  slab(k, c, floor, -0.35, d - c, 2.75, 0.06, 'metal:#2f3f49')
  slab(k, c, floor + 2.75, -0.35, d - c, soffit - floor - 2.75, 0.06, 'matte:#6f4b3a')
  slab(k, c, floor + 2.72, -0.3, d - c, 0.07, 0.08, black)
  for (const x of [c, d - 0.06]) slab(k, x, floor, -0.02, 0.06, soffit - floor, 0.32, black)
  for (const x of [a, b - 0.05]) slab(k, x, floor, -0.02, 0.05, soffit - floor, 0.32, shade)
  slab(k, a, foot, -0.02, b - a, floor + 0.02 - foot, 0.4, shade)
  slab(k, c, foot, -0.02, d - c, floor + 0.02 - foot, 0.4, shade)
  k.box(5.2, floor + 1.3, 0.015, 0.7, 0.45, 0.02, white)
  k.box(w - 3.4, floor + 1.35, 0.015, 0.75, 0.55, 0.02, white)
}

/** Stair tower at the north-east corner, with a walled yard south of it. */
function tower(k: Kit, site: Feature, line: [Vec2, Vec2, Vec2, Vec2, Vec2]) {
  const [, e2, e3, e4] = line
  const reach = 4.5,
    d = length(e3, e4)
  const front = along(e3, e4, 1 - reach / d)
  // The same distance along the main wall, produced to the north.
  const inner: Vec2 = [e2[0] + front[0] - e3[0], e2[1] + front[1] - e3[1]]
  wall(k, site, front, e4, (w, foot) => {
    slab(k, 0, foot, 0, w, -foot, 0.2, brick)
    coping(k, w)
    beam(k, -0.035, w + 0.07, soffit, level.band)
  })
  wall(k, site, inner, front, (w, foot) => {
    slab(k, 0, foot, 0, w, -foot, 0.2, brick)
    coping(k, w)
    beam(k, 0, w, soffit, level.band)
  })
  wall(k, site, e2, inner, (w) => {
    slab(k, 0, soffit, 0, w, -soffit, 0.2, brick)
    coping(k, w)
    windows(k, [[1.2, 'slim+wide']], level.third)
    windows(k, [[1.2, 'slim+wide']], level.second, 1)
    beam(k, 0, w, soffit, level.band)
    slab(k, 0, soffit - 6, 0, w, 6, 0.2, brick)
  })
  // Brick yard wall with a steel screen up to the beam.
  const yard = (a: Vec2, b: Vec2) =>
    wall(k, site, a, b, (w, foot) => {
      const top = foot + 1.75
      slab(k, 0, foot, 0, w, 1.75, 0.25, brick)
      slab(k, -0.02, top, 0.03, w + 0.04, 0.09, 0.31, concrete)
      const n = Math.round(w / 0.13)
      for (let i = 0; i <= n; i++) slab(k, (i * w) / n - 0.011, top, -0.1, 0.022, soffit - top, 0.022, black)
      for (const y of [top + 0.2, soffit - 0.7]) slab(k, 0, y, -0.09, w, 0.05, 0.04, black)
      slab(k, 0, soffit, 0, w, 0.3, 0.25, concrete)
    })
  yard(e2, e3)
  yard(e3, front)
  return { front, inner }
}

const detail: BuildingDetail = {
  id: 'w26378137',
  name: 'Marshall Library of Economics',
  partOf: 'w132558143',
  view: [-622, 262, -622.4, 275.8, 7],
  mass(k, site) {
    const [s0, e1, e2, e3, e4, w5] = site.points
    const step = (p: Vec2) => (k.scope === 'building' ? foundationLevel(site) : walkHeight(...p)) - parapet
    const near = (a: Vec2, b: Vec2, t: number, out = 0.6): Vec2 => {
      const [x, z] = along(a, b, t),
        d = length(a, b)
      return [x - ((b[1] - a[1]) / d) * out, z + ((b[0] - a[0]) / d) * out]
    }
    wall(k, site, e1, e2, (w, foot) => court(k, w, foot, step(near(e1, e2, 0.15))))
    wall(k, site, w5, s0, (w, foot) => garden(k, w, foot, step(near(w5, s0, 0.3))))
    const hall = step(near(s0, e1, 0.5))
    wall(k, site, s0, e1, (w, foot) => {
      library(k, w, foot, hall)
      inside(k, w, hall)
    })
    wall(k, site, e4, w5, (w, foot) => northEnd(k, w, foot, step(near(e4, w5, 0.5))))
    const { front, inner } = tower(k, site, [e1, e2, e3, e4, w5])
    // Main roof up to the north end, and the flat top of the tower.
    const corner = along(e4, w5, length(inner, front) / length(e4, w5))
    ledge(k, site, [s0, e1, e2, inner, corner, w5])
    ledge(k, site, [inner, front, e4, corner])
    topStorey(k, site, [s0, e1], [w5, corner], { north: true })
    return true
  },
}
export default detail
