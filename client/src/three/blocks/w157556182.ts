import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { plane } from '../regional/conduitShell'
import {
  arc,
  chimney,
  downpipe,
  face,
  flush,
  fronted,
  head,
  pipe,
  strip,
  wall,
  white,
} from '../regional/trumpingtonRowParts'
import { at, mix, opening, panel, type Opening } from './botolphMasonry'
import { band, gable, sash, hostelBrick as brick, hostelStone as stone } from './cosinGables'
import type { BuildingDetail } from './types'

// T. H. Lyon's hostel. The 1927 Architects' Journal gives an elevation
// of the entrance, both street views and the two-window rear gable.
const roof = 'slate:#78655b',
  dark = 'brick:#925e4c',
  base = -0.46
const wing = 8.38,
  balcony = 11.34,
  back = 11.96,
  ridge = 14.8

function windowRows(k: Kit, w: number, high: number, holes: Opening[], floor = base) {
  wall(k, [0, w], [floor, high], brick, holes, '#a8735a')
  for (const [i, o] of holes.entries()) {
    sash(k, o, { sill: white, glass: i % 3 ? 'glass:#374453' : 'glass:#455568', blind: i === 4 ? 0.24 : 0 })
    if (o.head < high - 0.24) head(k, o, 0.19, dark)
  }
}
function courses(k: Kit, l: number, r: number) {
  band(k, [l, r], [base, 0.65], 0.048, stone)
  band(k, [l, r], [3.89, 4.16], 0.067, stone)
}
function roundel(k: Kit, x: number, y: number, r: number) {
  k.cyl(x, y, 0.042, r, r, 0.12, stone, 16, Math.PI / 2)
  k.cyl(x, y, 0.11, r * 0.73, r * 0.73, 0.021, 'glass:#3c4651', 16, Math.PI / 2)
  panel(k, x, y, 0.135, 1.41 * r, 0.045, white)
  panel(k, x, y, 0.14, 0.045, 1.41 * r, white)
}

// The round arch has a deep, dark reveal. The grille follows the curve
// shown in the contemporary elevation. Keep the opening closed to the walk.
function entry(k: Kit, x: number, foot: number) {
  const spring = 2.19,
    half = 0.82
  const curve = arc(x, spring, half, half, 0, 12)
  const low = curve.map(([u]): Vec2 => [u, spring])
  panel(k, x, (spring + foot) / 2, -0.37, half * 2, spring - foot, '#1e2021')
  strip(k, low, curve, -0.37, '#181b20')
  const lining = 'stone:#b4ac99'
  const local = k.scope === 'district'
  let run = 0
  for (let i = 1; i < curve.length; i++) {
    const [a, b] = [curve[i - 1], curve[i]]
    const next = run + Math.hypot(b[0] - a[0], b[1] - a[1])
    k.tri(
      [...a, 0.135],
      [...b, 0.135],
      [...b, -0.38],
      lining,
      [
        [run, 0],
        [next, 0],
        [next, 0.515],
      ],
      local ? [1, 1, 0.39] : undefined
    )
    k.tri(
      [...a, 0.135],
      [...b, -0.38],
      [...a, -0.38],
      lining,
      [
        [run, 0],
        [next, 0.515],
        [run, 0.515],
      ],
      local ? [1, 0.39, 0.39] : undefined
    )
    run = next
  }
  strip(
    k,
    curve,
    curve.map(([u]): Vec2 => [u, 3.43]),
    0.134,
    stone
  )
  strip(k, curve, arc(x, spring, half, half, 0.105, 12), 0.164, 'stone:#dad2c4')
  strip(k, arc(x, spring, half, half, 0.115, 12), arc(x, spring, half, half, 0.18, 12), 0.181, stone)
  for (const side of [-1, 1]) {
    const u = x + side * 1.06
    k.box(u, (foot + 3.43) / 2, -0.122, 0.48, 3.43 - foot, 0.52, stone)
    k.box(u - side * 0.18, (foot + spring) / 2, 0.159, 0.11, spring - foot, 0.071, 'stone:#d8cebd')
    k.box(u, 3.95, 0.172, 0.45, 0.91, 0.11, stone)
    k.cyl(u, 3.87, 0.24, 0.132, 0.132, 0.065, 'stone:#d6cfbf', 12, Math.PI / 2)
  }
  for (let i = -5; i <= 5; i++) {
    const dx = i * 0.14,
      h = spring + Math.sqrt(half ** 2 - dx ** 2) - foot
    panel(k, x + dx, foot + h / 2, -0.22, 0.043, h, 'metal:#383b39')
  }
  band(k, [x - 1.32, x + 1.32], [foot - 0.2, foot + 0.016], 0.21, 'stone:#c6bba4', 0.4)
  band(k, [x - 1.3, x + 1.3], [3.42, 4.32], 0.166, stone, 0.14)
  band(k, [x - 1.33, x + 1.33], [3.35, 3.47], 0.22, stone, 0.15)
  band(k, [x - 0.9, x + 0.9], [4.29, 4.53], 0.224, stone, 0.09)
  k.box(x, 3.28, 0.21, 0.23, 0.46, 0.14, stone)
  // Heraldic panel, with the red and gold pales beneath a curved hood.
  k.cyl(x, 4.01, 0.208, 0.596, 0.596, 0.129, 'stone:#d7cebd', 16, Math.PI / 2)
  k.cyl(x, 4.01, 0.287, 0.523, 0.523, 0.06, stone, 16, Math.PI / 2)
  panel(k, x, 4.04, 0.328, 0.59, 0.51, '#a23229')
  k.tri([x - 0.295, 3.79, 0.328], [x, 3.59, 0.328], [x + 0.295, 3.79, 0.328], '#a23229')
  for (const i of [-1, 0, 1]) panel(k, x + i * 0.142, 3.98, 0.337, 0.063, 0.49, '#e5bb56')
}

function wingFront(k: Kit, w: number, x: number, foot?: number) {
  const upper = opening(x, 1.38, 4.73, 7.29, 0.22)
  const lower = foot === undefined ? opening(x, 1.2, 1.21, 3.35) : opening(x, 2.58, foot, 4.29)
  wall(k, [0, w], [base, wing], brick, [lower, upper], '#a7765c')
  sash(k, upper, { sill: white })
  for (const s of [-1, 1]) k.box(x + s * 0.75, 6.01, 0.035, 0.125, 2.69, 0.1, stone)
  const top = arc(x, 7.26, 0.81, 0.166)
  strip(
    k,
    top.map(([u]): Vec2 => [u, 7.25]),
    top,
    0.093,
    stone
  )
  strip(k, top, arc(x, 7.26, 0.81, 0.166, 0.22), 0.097, dark)
  band(k, [0, w], [wing - 0.177, wing], 0.122, stone)
  if (foot !== undefined) {
    courses(k, 0, x - 1.26)
    courses(k, x + 1.26, w)
    entry(k, x, foot)
  } else {
    courses(k, 0, w)
    sash(k, lower, { sill: white })
    head(k, lower, 0.21, dark)
  }
}

function urn(k: Kit, x: number, y: number, z: number) {
  k.box(x, y + 0.11, z, 0.52, 0.22, 0.52, brick)
  k.box(x, y + 0.26, z, 0.55, 0.1, 0.55, stone)
  k.cyl(x, y + 0.407, z, 0.118, 0.193, 0.21, stone, 8)
  k.ball(x, y + 0.621, z, 0.166, 0.18, 0.166, stone)
  k.cyl(x, y + 0.83, z, 0.033, 0.111, 0.19, stone, 8)
}

function centre(k: Kit, w: number) {
  const axes = [1.51, 4.07, w - 4.07, w - 1.51]
  const lights = axes.flatMap((x) => [
    opening(x, 1.23, 1.21, 3.36),
    opening(x, 1.23, 4.77, 7.19),
    opening(x, 1.21, 8.16, 9.82),
  ])
  windowRows(k, w, balcony, lights)
  courses(k, 0, w)
  band(k, [0, w], [10.14, 10.39], 0.081, stone)
  band(k, [0, w], [balcony - 0.075, balcony + 0.04], 0.087, stone, 0.77)
  for (const x of [0.23, w - 0.23]) urn(k, x, balcony, -0.19)
  for (const x of axes) k.box(x, 3.65, 0.042, 0.218, 0.5, 0.081, stone)
  downpipe(k, 0.061, [base, 10.23], false)
  downpipe(k, w - 0.061, [base, 10.23], false)
}

// The central parapet returns on the short walls before the lower wings.
// The top floor is set back behind it under a continuous eave.
function centralRoof(k: Kit, r: Vec2[], left: Vec2, right: Vec2) {
  const a = mix(r[5], r[4], 0.57),
    b = mix(r[6], r[7], 0.79)
  // The highest survey cells lie nearer Trumpington Street than the centre of the range.
  const fraction = 0.34
  const p = mix(a, left, fraction),
    q = mix(b, right, fraction)
  const attic = 12.63
  face(k, a, b, (w) => {
    windowRows(
      k,
      w,
      attic,
      [1.51, 4.07, w - 4.07, w - 1.51].map((x) => opening(x, 1.28, 11.35, 12.53, 0.12)),
      11.24
    )
    band(k, [0, w], [12.53, 12.66], 0.18, pipe)
  })
  plane(k, [at(a, attic), at(b, attic), at(q, ridge), at(p, ridge)], roof)
  const cross = mix(p, q, 0.55)
  plane(k, [at(p, ridge), at(cross, ridge), at(r[15], back), at(left, back)], roof)
  plane(k, [at(cross, ridge), at(q, ridge), at(right, back), at(r[12], back)], roof)
  k.rod(...at(p, ridge), ...at(q, ridge), 0.095, roof)
  for (const [start, end, reverse] of [
    [left, a, false],
    [b, right, true],
  ] as const) {
    face(k, start, end, (w) => {
      const top = reverse ? attic : back,
        endTop = reverse ? back : attic
      const peak = w * (reverse ? fraction : 1 - fraction)
      wall(k, [0, w], [wing - 0.05, back], brick)
      k.tri([0, back, 0], [w, back, 0], [peak, ridge, 0], brick)
      if (reverse) k.tri([0, back, 0], [peak, ridge, 0], [0, attic, 0], brick)
      else k.tri([w, back, 0], [w, attic, 0], [peak, ridge, 0], brick)
      k.rod(0, top, 0, peak, ridge, 0, 0.126, stone)
      k.rod(peak, ridge, 0, w, endTop, 0, 0.126, stone)
      roundel(k, reverse ? 1.34 : w - 1.34, 11.47, 0.37)
    })
  }
  for (const [s, e, index] of [
    [r[4], r[5], 0],
    [r[6], r[7], 1],
  ] as const) {
    face(k, s, e, (w) => {
      const edge: Vec2 = index ? [0, w * 0.79] : [w * 0.43, w]
      wall(k, [0, w], [base, wing - 0.05], brick)
      wall(k, edge, [wing - 0.05, balcony], brick)
      courses(k, 0, w)
      band(k, edge, [10.14, 10.39], 0.081, stone)
      band(k, edge, [balcony - 0.075, balcony + 0.04], 0.081, stone)
    })
  }
  for (const t of [0.028, 0.972])
    chimney(k, mix(p, q, t), [0.77, 1.35], [13.27, 16.04], dark, ['#a6614d', '#a65f48', '#9c5947'], 0.55)
  return cross
}

function side(k: Kit, a: Vec2, b: Vec2, c: Vec2, d: Vec2, left: boolean) {
  // a,b are at the front of the wing. The unattached end has a full
  // coping, a small attic light and a single round light on the return.
  const p = mix(a, d, 0.5),
    q = mix(b, c, 0.5),
    peak = 11.06
  plane(k, [at(a, wing), at(b, wing), at(q, peak), at(p, peak)], roof)
  plane(k, [at(p, peak), at(q, peak), at(c, wing), at(d, wing)], roof)
  k.rod(...at(p, peak), ...at(q, peak), 0.082, roof)
  face(k, left ? d : b, left ? a : c, (w) => {
    wall(k, [0, w], [base, wing], brick)
    gable(k, w, [wing, peak], brick, stone)
    flush(k, w / 2, 8.55, 0.81, 1.17)
    roundel(k, left ? w * 0.76 : w * 0.24, 5.7, 0.32)
    band(k, [0, w], [base, 0.41], 0.036, stone)
  })
}

function rear(k: Kit, r: Vec2[], left: Vec2, right: Vec2, peak: Vec2) {
  const rearPeak = mix(r[13], r[14], 0.5)
  // The two slopes meet the main roof in valleys over the re-entrant corners.
  for (const [a, b] of [
    [r[12], r[13]],
    [r[15], r[14]],
  ]) {
    plane(k, [at(a, back), at(b, back), at(rearPeak, ridge), at(peak, ridge)], roof)
    face(k, a === r[12] ? a : b, a === r[12] ? b : a, (w) => {
      wall(k, [0, w], [base, back], brick)
      band(k, [0, w], [9.34, 9.57], 0.122, stone)
      band(k, [0, w], [base, 0.31], 0.05, stone)
      downpipe(k, w * 0.15, [base, back - 0.05])
    })
  }
  k.rod(...at(peak, ridge), ...at(rearPeak, ridge), 0.09, roof)
  face(k, r[13], r[14], (w) => {
    const holes = [w * 0.29, w * 0.71].flatMap((x) => [
      opening(x, 1.04, 1, 2.86),
      opening(x, 1.04, 4.03, 6.25),
      opening(x, 1.04, 7.42, 8.91),
      opening(x, 1.04, 10.07, 11.58),
    ])
    windowRows(k, w, back, holes)
    band(k, [0, w], [9.34, 9.57], 0.122, stone)
    band(k, [0, w], [base, 0.31], 0.05, stone)
    gable(k, w, [back, ridge], brick, dark, 0.11)
    for (const x of [0.13, w - 0.13]) k.ball(x, back + 0.22, 0, 0.22, 0.23, 0.22, stone)
  })
  for (const [a, b] of [
    [right, r[12]],
    [r[15], left],
  ])
    face(k, a, b, (w) => wall(k, [0, w], [base, back], brick))
  for (const [a, b] of [
    [r[10], right],
    [left, r[0]],
  ])
    face(k, a, b, (w) => {
      const x = w / 2
      windowRows(k, w, wing, [opening(x, 1.13, 1.03, 2.96), opening(x, 1.13, 4.48, 6.64)])
      band(k, [0, w], [base, 0.32], 0.034, stone)
      band(k, [0, w], [wing - 0.13, wing], 0.096, stone)
    })
}

export default {
  id: 'w157556182',
  name: 'Peterhouse Hostel entrance façade',
  view: [112.4, 344.7, 128.25, 332.93, 6.7],
  mass(k, site) {
    fronted(k, site, 5, (r, grade) => {
      const left = mix(r[15], r[0], 0.31),
        right = mix(r[10], r[12], 0.67)
      const x = Math.hypot(r[3][0] - r[2][0], r[3][1] - r[2][1])
      face(k, r[2], r[4], (w) => wingFront(k, w, x, grade(...r[3]) + 0.063))
      centre(k, r[6][0])
      face(k, r[7], r[8], (w) => wingFront(k, w, w / 2))
      side(k, r[2], r[4], left, r[0], true)
      side(k, r[7], r[8], r[10], right, false)
      const cross = centralRoof(k, r, left, right)
      rear(k, r, left, right, cross)
    })
    return true
  },
} satisfies BuildingDetail
