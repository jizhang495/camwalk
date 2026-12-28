import type { Vec2 } from '../../geo'
import { streetThreshold } from '../coreFrontage'
import type { Kit } from '../kit'
import { flatArch, houseSash } from '../regional/jesusLaneHouses'
import { block, face, punched, rect, soffit, spandrel } from '../regional/judgeParts'
import { turned, type Profile } from '../regional/turnedStone'
import { tudor } from '../regional/wesleyChurchStone'
import { opening } from './botolphMasonry'
import { collegeGlazing } from './collegeGlazing'
import { ashlar, ketton, pale, panels, reveal } from './peterhouse'
import { balusters } from './trinityEssex'
import type { Elevation } from './types'

// Former Museum of Classical Archaeology, the college side of PET029.
// Eight bays in Ketton stone, paired ends and a doorway in the last bay.
// https://historicengland.org.uk/listing/the-list/list-entry/1126153
// John Sutton, 28 April 2017, https://www.geograph.org.uk/photo/5367952
// The camera fit puts the end of the screen 20 m from the south corner.
// The break in the survey line is collinear and falls within the arcade.
const screen = 20.08,
  pitch = (screen - 1.88) / 8,
  axis = (i: number) => 0.94 + i * pitch,
  doorway = axis(7.5),
  plinth = 1.51,
  brick = 'brick:#ffe3b2:#af8561:0.72',
  stock = 'stock:#eefef1:#aaa68b:0.56',
  footStone = 'portland:#afa58d',
  drip = 'portland:#837459',
  iron = 'enamel:#252628'

// Revolved silhouettes keep all twelve vases in the shared stone mesh.
const vase: Profile = [
  [0.18, 0],
  [0.15, 0.07],
  [0.085, 0.18],
  [0.23, 0.43, 0.18],
  [0.29, 0.54, 0.16],
  [0.25, 0.63, 0.09],
  [0.12, 0.68],
  [0.07, 0.78],
  [0.1, 0.84],
  [0.065, 0.89],
  [0.1, 0.98],
  [0, 1.12],
]

/** Plain Ionic half columns and the smaller independent pair in the doorcase. */
function ionic(k: Kit, x: number, porch = false) {
  const r = porch ? 0.145 : 0.205,
    z = porch ? 0.415 : 0.073,
    head = porch ? 4.28 : 5.12,
    base = plinth + r,
    collar = head - 1.3 * r
  k.cyl(x, plinth + 0.21 * r, z, 1.18 * r, 1.26 * r, 0.42 * r, reveal, 12)
  k.cyl(x, plinth + 0.48 * r, z, 1.21 * r, 1.19 * r, 0.12 * r, drip, 12)
  k.cyl(x, plinth + 0.77 * r, z, r, 1.23 * r, 0.46 * r, pale, 12)
  k.cyl(x, (base + collar) / 2, z, 0.85 * r, r, collar - base, ashlar, 16)
  k.cyl(x, collar + 0.21 * r, z, 1.08 * r, 0.89 * r, 0.42 * r, reveal, 12)
  k.box(x, head - 0.46 * r, z, 2.72 * r, 0.92 * r, 2.1 * r, ketton)
  for (const s of [-1, 1]) {
    const u = x + s * 1.02 * r,
      y = head - 0.87 * r
    k.cyl(u, y, z, 0.46 * r, 0.46 * r, 2.14 * r, ashlar, 10, Math.PI / 2)
    for (const [radius, out, tint] of [
      [0.31, 1.1, reveal],
      [0.13, 1.13, pale],
    ] as const) {
      const disc = Array.from({ length: 8 }, (_, j): [number, number, number] => {
        const angle = (j * Math.PI) / 4
        return [u + radius * r * Math.cos(angle), y + radius * r * Math.sin(angle), z + out * r]
      })
      face(k, disc, tint)
    }
  }
}

/** Balusters, square piers and the line of vases over the moulded cornice. */
function skyline(k: Kit, h: number, centres: number[]) {
  block(k, [0, screen], [5.12, h], [-0.02, 0.21], ketton)
  for (const [lo, hi] of [
    [5.24, 5.26],
    [5.36, 5.42],
    [5.8, 5.88],
    [5.97, 6.1],
    [6.32, 6.5],
  ])
    rect(k, 0, screen, lo, hi, 0.214, drip)
  for (const [y, height, out] of [
    [5.12, 0.12, 0.32],
    [5.26, 0.1, 0.27],
    [5.42, 0.08, 0.32],
    [5.88, 0.09, 0.29],
    [6.1, 0.14, 0.41],
    [6.24, 0.08, 0.47],
    [6.5, 0.2, 0.32],
  ])
    block(k, [0, screen], [y, y + height], [0.17, out], y >= 6.24 ? pale : ashlar, 'flrtu')
  for (let x = 0.1; x < screen; x += 0.14)
    block(k, [x - 0.037, x + 0.037], [5.97, 6.1], [0.204, 0.327], ketton, 'flru')
  block(k, [0.06, screen - 0.06], [h + 0.84, h + 0.96], [-0.08, 0.34], ashlar, 'flrtub')
  block(k, [0.02, screen - 0.02], [h + 0.96, h + 1.01], [-0.1, 0.395], pale, 'flrtub')
  for (const [i, x] of centres.entries()) {
    block(k, [x - 0.21, x + 0.21], [h, h + 0.86], [-0.045, 0.305], ashlar, 'flrb')
    k.box(x, h + 1.035, 0.13, 0.5, 0.08, 0.5, pale)
    turned(k, vase, x, h + 1.075, 0.13, 1, ashlar, 10)
    if (!i) continue
    const left = centres[i - 1] + 0.21,
      width = x - 0.21 - left
    if (width > 0.22) balusters(k, left + width / 2, h, h + 0.84, 0.23, width, Math.round(width / 0.36))
  }
}

// Unpainted sculpture. Retain the shield silhouettes, flanking lions and
// stepped springing over the door without guessing the heraldic charges.
function cartouche(k: Kit, x: number, y: number, z: number, lion: boolean) {
  const relief: Vec2[] = [
    [0, -0.235],
    [0.135, -0.14],
    [0.18, -0.045],
    [0.18, 0.115],
    [0.12, 0.18],
    [0, 0.2],
    [-0.12, 0.18],
    [-0.18, 0.115],
    [-0.18, -0.045],
    [-0.135, -0.14],
  ]
  // Rake the two lips back into the support so the shields have a
  // continuous stone edge seen obliquely from either end of the lane.
  const rim = (scale: number, out: number) =>
    relief.map(([u, v]): [number, number, number] => [x + u * scale, y + v * scale, z + out])
  let back = rim(1, -0.075)
  for (const [out, scale, finish] of [
    [0.024, 1, reveal],
    [0.052, 0.8, pale],
    [0.015, 0.62, drip],
  ] as const) {
    const lip = rim(scale, out)
    for (let i = 0; i < lip.length; i++) {
      const j = (i + 1) % lip.length
      face(k, [back[i], back[j], lip[j], lip[i]], finish)
    }
    back = lip
  }
  face(k, back, ashlar)
  for (const s of [-1, 1]) {
    k.rod(x + s * 0.13, y - 0.15, z - 0.05, x + s * 0.205, y + 0.18, z - 0.07, 0.053, ashlar, 6)
    k.ball(x + s * 0.18, y + 0.17, z - 0.03, 0.07, 0.08, 0.07, ketton)
  }
  if (lion) {
    k.ball(x, y + 0.23, z - 0.13, 0.16, 0.18, 0.16, reveal)
    k.ball(x, y + 0.25, z, 0.106, 0.1, 0.086, ashlar)
    k.ball(x, y + 0.215, z + 0.076, 0.067, 0.048, 0.051, pale)
    for (const s of [-1, 1]) {
      k.ball(x + s * 0.092, y + 0.32, z - 0.02, 0.047, 0.065, 0.057, ketton)
      k.rod(x + s * 0.17, y + 0.164, z, x + s * 0.13, y + 0.136, z + 0.045, 0.045, ashlar, 6)
    }
  }
}

// Battered faces above the weathered feet, including both splayed returns.
function bevel(k: Kit, x: number, low: number, high: number, back: number, foot: Vec2, neck: Vec2) {
  const [a, z] = foot,
    [b, Z] = neck
  face(
    k,
    [
      [x - a, low, z],
      [x + a, low, z],
      [x + b, high, Z],
      [x - b, high, Z],
    ],
    ashlar
  )
  face(
    k,
    [
      [x - a, low, back],
      [x - a, low, z],
      [x - b, high, Z],
      [x - b, high, back],
    ],
    ashlar
  )
  face(
    k,
    [
      [x + a, low, z],
      [x + a, low, back],
      [x + b, high, back],
      [x + b, high, Z],
    ],
    ashlar
  )
}

// A separate pair projects in front of the last bay. Keep the feet inside
// the 0.58 m reveal so the clear strip beside the college entrance stays open.
function porch(k: Kit, low: number) {
  const x = doorway
  block(k, [x - 0.77, x + 0.77], [low - 0.07, low + 0.05], [0, 0.51], ashlar)
  panels(k, x, low + 0.05, 1.54, 3.55 - low, 0.03, 3, 'matte:#755238', 'matte:#46301f')
  for (const s of [-1, 1]) {
    const u = x + s * 0.96
    block(k, [u - 0.19, u + 0.19], [low - 0.08, 3.6], [0, 0.21], ashlar)
    const jamb = x + s * 0.788
    block(k, [jamb - 0.037, jamb + 0.037], [low + 0.05, 3.6], [0.175, 0.237], pale)
    const foot: Vec2 = [u - 0.23, u + 0.23]
    block(k, foot, [low - 0.08, 0.47], [0.18, 0.575], footStone, s < 0 ? 'lr' : 'flr')
    if (s < 0) {
      // Small arched recess at the foot of the left-hand pier.
      punched(
        k,
        foot,
        [low - 0.08, 0.47],
        0.575,
        u,
        [{ y: low - 0.04, w: 0.2, h: 0.34, rise: 0.1 }],
        footStone,
        0.08,
        drip
      )
      rect(k, u - 0.103, u + 0.103, low - 0.05, low + 0.34, 0.494, '#241e15')
    }
    bevel(k, u, 0.47, 0.57, 0.18, [0.23, 0.575], [0.2, 0.54])
    block(k, [u - 0.2, u + 0.2], [0.57, plinth], [0.19, 0.54], ketton)
    block(k, [u - 0.22, u + 0.22], [plinth - 0.17, plinth - 0.11], [0.18, 0.56], drip, 'flrtu')
    block(k, [u - 0.23, u + 0.23], [plinth - 0.11, plinth], [0.18, 0.575], ashlar, 'flrtu')
    ionic(k, u, true)
    block(k, [u - 0.25, u + 0.25], [4.27, 4.71], [0.26, 0.63], ketton, 'flrtu')
    for (const [y, high, depth, tint] of [
      [4.27, 0.075, 0.66, ashlar],
      [4.35, 0.04, 0.641, drip],
      [4.53, 0.07, 0.665, reveal],
      [4.6, 0.08, 0.69, pale],
    ] as const)
      block(k, [u - 0.27, u + 0.27], [y, y + high], [0.23, depth], tint, 'flrtu')
    block(k, [u - 0.23, u + 0.23], [4.71, 5.0], [0.16, 0.51], ketton)
    cartouche(k, u, 4.94, 0.56, true)
  }
  block(k, [axis(7), axis(8)], [3.6, 5.12], [-0.01, 0.18], ketton, 'flrtu')
  for (const [y, high, out, tint] of [
    [3.6, 0.1, 0.24, pale],
    [3.72, 0.065, 0.21, ashlar],
    [4.28, 0.41, 0.54, ketton],
    [4.3, 0.07, 0.59, ashlar],
    [4.54, 0.06, 0.58, drip],
    [4.6, 0.13, 0.615, pale],
  ] as const) {
    const half = y >= 4.6 ? 0.69 : y >= 4.28 ? 0.71 : 0.83
    block(k, [x - half, x + half], [y, y + high], [0.15, out], tint, 'flrtu')
  }
  block(k, [x - 0.21, x + 0.21], [4.72, 5.12], [0.17, 0.535], ketton)
  cartouche(k, x, 4.97, 0.55, false)
  k.box(x - 0.96, 1.14, 0.543, 0.54, 0.19, 0.025, iron)
  k.sign(x - 0.96, 1.14, 0.563, 0.51, 0.18, 'LIBRARY', '#191818', '#f6f4ee', 0, {
    font: 'Georgia, serif',
    border: false,
    pixelsPerMetre: 400,
    tracking: 0.045,
  })
}

// The sash range recedes to the north. The two nearest bays, sill boxes
// and cellar light are visible in the 2017 view. Continue the spacing to the corner.
function sashRange(k: Kit, w: number, h: number, ground: (x: number) => number) {
  const pitch = (w - screen) / 4,
    first = screen + pitch / 2 + 0.21,
    front = 0.225,
    depth = front - 0.03,
    paint = '#edece7'
  for (let i = 0; i < 4; i++) {
    const l = screen + i * pitch,
      x = first + i * pitch,
      sashes = [
        { y: 0.96, h: 2.08, w: 1.09 },
        { y: 4.15, h: 2.05, w: 1.09 },
      ],
      cellar = i === 1 ? [{ y: 0.045, h: 0.33, w: 0.73 }] : []
    punched(k, [l, l + pitch], [-0.39, h], front, x, [...cellar, ...sashes], stock, depth, 'stock:#baaf97')
    k.at(0, 0, front, 0, () => {
      for (const bay of sashes) {
        const o = opening(x, bay.w, bay.y, bay.y + bay.h, depth)
        const lower = o.sill < 2
        houseSash(k, o, { glass: lower ? 'glass:#545f50' : 'glass:#627684', trim: paint })
        flatArch(k, o, 0.24, 0.145, stock)
        if (i > 1) continue
        if (lower) {
          const half = bay.h / 2 - 0.05
          collegeGlazing(
            k,
            x,
            o.sill + bay.h / 2 + ((i === 0 ? 1 : -1) * half) / 2,
            -depth + (i === 0 ? 0.041 : 0.019),
            bay.w - 0.15,
            half - 0.04,
            { style: 'sash', seed: i, curtain: 'drawn' }
          )
        } else {
          k.box(x, o.sill + 0.07, 0.035, 0.79, 0.14, 0.136, 'matte:#986142')
          k.box(x, o.sill + 0.156, 0.035, 0.835, 0.035, 0.16, 'matte:#b67550')
          block(k, [x - 0.38, x + 0.38], [o.sill + 0.17, o.sill + 0.179], [-0.027, 0.098], 'matte:#554333', 't')
        }
      }
      // One horizontal light with a central mullion, too shallow for a hung sash.
      for (const b of cellar) {
        const mid = b.y + b.h / 2
        rect(k, x - b.w / 2, x + b.w / 2, b.y, b.y + b.h, -depth + 0.01, 'glass:#617078')
        for (const u of [-1, 0, 1]) k.box(x + u * (b.w / 2 - 0.02), mid, -depth + 0.045, 0.04, b.h, 0.07, paint)
        for (const s of [-1, 1]) k.box(x, mid + s * (b.h / 2 - 0.02), -depth + 0.045, b.w, 0.04, 0.074, paint)
        k.box(x, b.y - 0.025, 0.025 - depth / 2, b.w + 0.1, 0.05, 0.1 + depth, paint)
      }
    })
  }
  block(k, [screen, screen + 0.03], [-0.39, h], [0, front], stock, 'l')
  block(k, [w - 0.03, w], [-0.39, h], [0, front], stock, 'r')
  block(k, [screen, w], [h - 0.12, h], [0, front + 0.06], iron, 'flrtu')
  // Two cast-iron stacks, one from a hopper where brick meets ashlar,
  // the other returning to the first above the cellar window.
  const pipe = screen + 0.21,
    second = first + 0.73,
    z = front + 0.06
  for (const x of [pipe, second]) {
    const low = x === pipe ? ground(x) - 0.03 : 0.68,
      top = x === pipe ? 5.12 : h
    k.cyl(x, (low + top) / 2, z, 0.058, 0.058, top - low, iron, 8)
    for (let y = low + 0.15; y < top; y += 1.68) k.cyl(x, y, z, 0.074, 0.074, 0.063, iron, 8)
  }
  k.box(pipe, 5.14, z + 0.02, 0.25, 0.25, 0.25, iron)
  k.rod(pipe, 0.32, z, second, 0.68, z, 0.057, iron, 8)
}

// The mapped service lane ends between the library p2 and the low Fen
// Court range w157556170 p3. The existing walls carry the arch. No piers
// extend into either road. The spring and coping are estimates from Sutton.
function boundaryArch(k: Kit) {
  const dx = 0.05,
    dz = 3.402,
    span = Math.hypot(dx, dz)
  // In the east wall's frame the opening faces north along local +X.
  k.at(dx, 0, dz, Math.atan2(dz, -dx), () => {
    const shape = { x: span / 2, w: span, sill: 0, spring: 3.86, rise: 0.78 },
      inside = tudor(shape, 0, 12).reverse(),
      outside = tudor({ ...shape, spring: 4.04, rise: 0.93 }, 0.21, 12).reverse(),
      front = 0.039,
      back = -0.383,
      top = 6.99,
      wall = 'stock:#cbc6b8:#958970:0.84',
      band = 'stock:#b9ac97:#bfb39d:0.9'
    soffit(k, inside, front, back, 'stock:#a69882')
    spandrel(k, outside, top, front, wall)
    spandrel(k, [...outside].reverse(), top, back, wall)
    // Turn the brick courses through the arch on both faces. Measure
    // distance around the intrados so the joints follow the curve.
    let along = 0
    for (let i = 1; i < inside.length; i++) {
      const [x, y] = inside[i - 1],
        [X, Y] = inside[i],
        [u, v] = outside[i - 1],
        [U, V] = outside[i],
        next = along + Math.hypot(X - x, Y - y),
        a: Vec2 = [0, along],
        b: Vec2 = [0, next],
        c: Vec2 = [Math.hypot(U - X, V - Y), next],
        d: Vec2 = [Math.hypot(u - x, v - y), along]
      k.tri([x, y, front], [X, Y, front], [U, V, front], band, [a, b, c])
      k.tri([x, y, front], [U, V, front], [u, v, front], band, [a, c, d])
      k.tri([x, y, back], [U, V, back], [X, Y, back], band, [a, c, b])
      k.tri([x, y, back], [u, v, back], [U, V, back], band, [a, d, c])
      along = next
    }
    for (const [x, X] of [
      [-0.21, 0],
      [span, span + 0.21],
    ]) {
      block(k, [x, X], [shape.spring, top], [back, front], wall, x < 0 ? 'lu' : 'ru')
      for (const z of [front, back]) {
        const triangle: [number, number, number][] =
          x < 0
            ? [
                [x, shape.spring, z],
                [X, shape.spring, z],
                [x, 4.04, z],
              ]
            : [
                [x, shape.spring, z],
                [X, shape.spring, z],
                [X, 4.04, z],
              ]
        face(k, z === front ? triangle : triangle.reverse(), wall)
      }
    }
    block(k, [-0.21, span + 0.21], [top, top + 0.1], [back - 0.015, front + 0.015], drip, 'flrbu')
    block(k, [-0.245, span + 0.245], [top + 0.1, top + 0.23], [back - 0.046, front + 0.046], reveal, 'flrtub')
  })
}

export function wardLibraryEast(k: Kit, front: Elevation, id: string) {
  const { w, h } = front,
    ground = (x: number) => streetThreshold(k, id, front, x - w / 2, 0.34)
  k.at(-w / 2, 0, 0, 0, () => {
    const centres = [0.32, ...Array.from({ length: 9 }, (_, i) => axis(i)), screen - 0.32]
    for (const [l, r] of [
      [0, axis(7)],
      [axis(8), screen],
    ]) {
      block(k, [l, r], [-0.1, plinth], [0, 0.105], ketton)
      block(k, [l, r], [plinth - 0.16, plinth], [0.1, 0.21], ashlar, 'flrtu')
    }
    // Red infill stops at the paired end columns.
    block(k, [0, axis(0)], [plinth, 5.12], [0, 0.076], ketton, 'fl')
    rect(k, axis(0), axis(7), plinth, 5.12, 0.076, brick)
    block(k, [axis(8), screen], [plinth, 5.12], [0, 0.076], ketton, 'fr')
    for (const x of centres) {
      block(k, [x - 0.278, x + 0.278], [ground(x) - 0.08, 0.51], [0.065, 0.363], footStone, 'flr')
      bevel(k, x, 0.51, 0.61, 0.065, [0.278, 0.363], [0.251, 0.304])
      block(k, [x - 0.251, x + 0.251], [0.61, 1.39], [0.065, 0.304], ketton)
      block(k, [x - 0.272, x + 0.272], [1.334, 1.39], [0.065, 0.334], drip, 'flru')
      block(k, [x - 0.284, x + 0.284], [1.39, plinth], [0.065, 0.36], ashlar, 'flrtu')
      ionic(k, x)
    }
    porch(k, ground(doorway))
    skyline(
      k,
      h,
      [...centres, doorway].sort((a, b) => a - b)
    )
    sashRange(k, w, h, ground)
    if (k.scope === 'district') boundaryArch(k)
  })
}
