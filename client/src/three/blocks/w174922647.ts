import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { limestone } from '../limestone'
import {
  archLine,
  archRing,
  buttress,
  decorated,
  plate,
  pointedWindow,
  ribbon,
  tileSlope,
  windowHole,
  type Arch,
  type Pt,
} from '../regional/bodleyMasonry'
import { coat } from '../regional/homeFinish'
import { sheet, type P3 } from '../regional/placeParts'
import { length, yawOf } from '../streetPlan'
import type { BuildingDetail } from './types'

// St Mark's, Barton Road. John Sutton, 10 February 2022, looking south-west.
// https://www.geograph.org.uk/photo/7092141
// West foyer, south vestry and bellcote in the 2019 REACH Ely study, pp 1–3.
// https://d3hgrlq6yacptf.cloudfront.net/5f0f7281dadce/content/pages/documents/reach-ely-case-study---st-mark-newnham.pdf
// The 1 m EA composite resolves the two roof tiers but misses the finial.
// Its cross-sections and the OSM outline do not register exactly. Keep all
// outer corners on the map, fitting the lantern and bays to the road view.
const brick = coat('brick:#986351:#b1a18e:0.65').tint
const worn = coat('brick:#826353:#9b907e:0.6').tint
const foot = coat('brick:#785b4b:#887b67:0.6').tint
const tiles = coat('agedClay:#60544e').tint
const lowTiles = 'plainClay:#514c42'
const stone = limestone('#cdb897', 0.16),
  mould = limestone('#a99981', 0.54)
const iron = 'metal:#484646',
  lead = 'metal:#827e74',
  glass = 'leaded:#767f8c'
const base = -0.51,
  eaves = 9.48,
  ridge = 14.9,
  low = 4.72,
  high = 6.66
const west = 23.81,
  shoulder = 4.25,
  inset = 3.65
const reach = (a: Vec2, b: Vec2, x: number): Vec2 => [x, a[1] + ((b[1] - a[1]) * (x - a[0])) / (b[0] - a[0])]
const up = ([x, z]: Vec2, y: number): P3 => [x, y, z]

function along(k: Kit, a: Vec2, b: Vec2, paint: (w: number) => void) {
  k.at(a[0], 0, a[1], yawOf(a, b), () => paint(length(a, b)))
}

type Bay = Arch & { kind?: 'door' | 'pair' }
const door = (x: number): Bay => ({ x, sill: 0.08, w: 0.98, spring: 1.89, apex: 2.55, kind: 'door' })
const aislePair = (mid: number) =>
  [-0.495, 0.495].map(
    (d): Bay => ({
      x: mid + d,
      w: 0.62,
      sill: 1.46,
      spring: 3.14,
      apex: 3.65,
    })
  )

// Carve the pointed lights into the shell. The clerestory has simple
// coupled lancets, the gabled porch has a pierced two-light stone plate.
function face(k: Kit, w: number, bottom: number, top: number, bays: Bay[], peak = top) {
  const profile: Pt[] = [
    [0, bottom],
    [w, bottom],
    [w, top],
  ]
  if (peak > top) profile.push([w / 2, peak])
  profile.push([0, top])
  const drop = (a: Bay) => (a.kind === 'door' ? 0.035 : 0.15)
  plate(
    k,
    profile,
    bays.map((a) => windowHole(a, drop(a))),
    0,
    brick
  )
  for (const a of bays) {
    const { x, w: span, sill, spring, kind } = a
    const timber = kind === 'door'
    const depth = timber ? 0.32 : 0.17
    const traceried = kind === 'pair'
    pointedWindow(
      k,
      a,
      traceried ? decorated(a, 2) : undefined,
      { stone, mould, glass },
      { depth, drop: drop(a), hood: !!kind }
    )
    if (!traceried) plate(k, archRing(a), [], -depth, timber ? '#47362c' : glass)
    if (timber) {
      for (let i = -2; i <= 2; i++) k.box(x + i * 0.16, 0.98, -depth + 0.007, 0.012, 1.8, 0.017, '#2c251f')
      for (const y of [0.51, 1.46]) k.box(x - 0.19, y, -depth + 0.025, 0.55, 0.052, 0.035, iron)
      k.box(x, 0.035, -0.08, span + 0.24, 0.09, 0.54, mould)
    } else {
      k.box(x, sill - 0.14, 0.035, span + 0.4, 0.11, 0.18, stone)
      if (!traceried) {
        for (let y = sill + 0.66; y < spring; y += 0.66) k.box(x, y, -depth + 0.009, span, 0.022, 0.018, iron)
        ribbon(k, archLine(a, 0.14, 4), 0.082, -0.012, 0.043, stone)
      }
    }
  }
  if (!bays.some((a) => a.kind === 'door') && bottom === base) {
    k.box(w / 2, 0.42, -0.02, w, 1.12, 0.075, foot)
    k.box(w / 2, 0.26, 0.015, w, 0.088, 0.065, worn)
  }
}

function pier(k: Kit, x: number, tall = false) {
  buttress(
    k,
    x,
    tall ? 0.56 : 0.48,
    base,
    [
      [1.25, 0.29],
      [tall ? 3.9 : 2.77, 0.23],
      [tall ? 7.45 : 4.05, 0.16],
    ],
    worn,
    mould
  )
}

// Five canted faces around the sanctuary. Two short shoulders return to
// the narrower clerestory. Each facet has its own sloping tile courses.
function apse(k: Kit, p: Vec2[], north: Vec2, south: Vec2) {
  const edges: Vec2[] = [[shoulder, -inset], south, ...p.slice(4, 10), north, [shoulder, inset]]
  for (let i = 0; i < edges.length - 1; i++) {
    const a = edges[i],
      b = edges[i + 1]
    along(k, a, b, (w) => {
      const light: Bay = { x: w / 2, w: 0.64, sill: 3.33, spring: 7.01, apex: 7.61 }
      face(k, w, base, eaves, i >= 2 && i <= 6 ? [light] : [])
      if (i >= 2 && i <= 7) pier(k, 0.04, true)
      k.box(w / 2, eaves - 0.055, 0.04, w + 0.04, 0.12, 0.15, iron)
      if (i === 7) {
        const pipe = w - 0.16
        k.cyl(pipe, 4.78, 0.12, 0.064, 0.064, 9.32, iron, 7)
        k.cyl(pipe, 9.21, 0.11, 0.14, 0.07, 0.26, iron, 7)
        for (const y of [1.2, 4.35, 7.48]) k.box(pipe, y, 0.086, 0.155, 0.064, 0.21, iron)
      }
    })
    sheet(k, [up(a, eaves), up(b, eaves), [shoulder, ridge, 0]], tiles)
    if (i >= 2 && i <= 7) k.rod(a[0], eaves, a[1], shoulder, ridge, 0, 0.047, '#68554c', 5)
  }
}

function flank(k: Kit, side: number, outerA: Vec2, outerB: Vec2, gapA: Vec2, gapB: Vec2) {
  const a: Vec2 = [shoulder, side * inset],
    b: Vec2 = [west, side * inset]
  along(k, side > 0 ? a : b, side > 0 ? b : a, (w) => {
    const upper: Bay[] = []
    for (const centre of [2.58, 4.36, 7.02, 10.2, 14.37, 17.64]) {
      const one = centre === 7.02 || centre === 10.2
      for (const d of one ? [0] : [-0.39, 0.39])
        upper.push({
          x: centre + d,
          w: 0.455,
          sill: 7.1,
          spring: 8.18,
          apex: 8.69,
        })
    }
    face(k, w, high - 0.14, eaves, upper)
    for (const x of [1.05, 5.6, 8.57, 12.15, 15.74, 19.09]) {
      k.box(x, 7.55, 0.045, 0.5, 2.07, 0.16, brick)
      k.box(x, 8.66, 0.09, 0.54, 0.34, 0.25, stone)
    }
    k.box(w / 2, eaves - 0.045, 0.045, w, 0.13, 0.17, iron)
  })
  const slope = (l: Vec2, r: Vec2, y: number, peak: number, z: number, finish: string) => {
    const [start, end] = side > 0 ? [l, r] : [r, l]
    tileSlope(k, up(start, y), up(end, y), [end[0], peak, z], [start[0], peak, z], finish)
  }
  slope(a, b, eaves, ridge, 0, tiles)

  for (const [l, r] of [
    [outerA, gapA],
    [gapB, outerB],
  ]) {
    along(k, side > 0 ? l : r, side > 0 ? r : l, (w) => {
      // On the road side Sutton's pairs sit towards the west of each run.
      const centres = side > 0 ? (l === outerA ? [4.67] : [5.25, 8.42]) : w > 8 ? [w / 4, (3 * w) / 4] : []
      face(k, w, base, low, centres.flatMap(aislePair))
      if (centres.length) {
        pier(k, centres.length === 1 ? 1.75 : 0.29)
        if (centres.length === 2) pier(k, (centres[0] + centres[1]) / 2)
        pier(k, w - 0.29)
      }
      k.box(w / 2, low - 0.065, 0.04, w, 0.13, 0.16, iron)
    })
    slope(l, r, low, high, inset * side, lowTiles)
    k.box((l[0] + r[0]) / 2, high + 0.025, inset * side, r[0] - l[0], 0.11, 0.15, lead)
  }
}

// Gabled transepts follow the mapped splays. The northern doorway is
// east of the centre line, below a coupled light and a quatrefoil.
function returnWing(k: Kit, [a, l, r, b]: Vec2[], north: boolean) {
  const peak = north ? 7.71 : 6.53
  const depth = north ? inset : -inset
  const left: Vec2 = [a[0], depth],
    right: Vec2 = [b[0], depth]
  along(k, l, r, (w) => {
    const mid = w / 2
    const tracery: Bay = { x: mid, sill: 3.24, spring: 5.22, apex: 6.18, w: 1.29, kind: 'pair' }
    const bays = north
      ? [door(0.99), tracery]
      : [
          door(mid),
          ...[-1.67, 1.67].map((dx) => ({
            x: mid + dx,
            sill: 1.2,
            spring: 3.1,
            apex: 3.72,
            w: 0.68,
          })),
        ]
    face(k, w, base, low, bays, peak)
    for (const end of [-0.04, w + 0.04]) pier(k, end)
    ribbon(
      k,
      [
        [0, low],
        [mid, peak],
        [w, low],
      ],
      0.15,
      -0.08,
      0.095,
      mould
    )
    if (north) {
      k.box(mid, 3.04, 0.026, w, 0.079, 0.135, stone)
      k.box(mid, peak + 0.32, 0, 0.081, 0.71, 0.125, stone)
      k.box(mid, peak + 0.48, 0, 0.45, 0.077, 0.125, stone)
      k.cyl(mid, peak + 0.09, 0, 0.081, 0.18, 0.21, mould, 6)
    }
  })
  for (const [u, v] of [
    [left, l],
    [r, right],
  ])
    along(k, u, v, (w) => {
      face(
        k,
        w,
        base,
        low,
        !north
          ? [2.8, 5.55, 8.25].map((x) => ({
              x,
              w: 0.7,
              sill: 1.38,
              spring: 3.07,
              apex: 3.67,
            }))
          : []
      )
      k.box(w / 2, low - 0.06, 0.031, w, 0.13, 0.15, iron)
    })
  const front: P3 = [(l[0] + r[0]) / 2, peak, (l[1] + r[1]) / 2]
  const back: P3 = [(a[0] + b[0]) / 2, peak, depth]
  tileSlope(k, up(left, low), up(l, low), front, back, tiles)
  tileSlope(k, up(r, low), up(right, low), back, front, tiles)
  k.rod(...front, ...back, 0.071, lead, 6)
}

// A glazed, gently curved narthex below the older, tile-hung west gable.
// Keep the glazing inside a door's threshold of the mapped drive frontage.
function foyer(k: Kit, p: Vec2[], north: Vec2, south: Vec2) {
  const head = 3.38
  k.at(west, 0, 0, Math.PI / 2, () => {
    plate(
      k,
      [
        [-north[1], head - 0.05],
        [-north[1], low],
        [-inset, high],
        [-inset, eaves],
        [inset, eaves],
        [inset, high],
        [-south[1], low],
        [-south[1], head - 0.05],
      ],
      [],
      0,
      brick
    )
    plate(
      k,
      [
        [-inset, eaves],
        [0, ridge],
        [inset, eaves],
      ],
      [],
      0,
      'slate:#94918f'
    )
    ribbon(
      k,
      [
        [-inset, eaves],
        [0, ridge],
        [inset, eaves],
      ],
      0.13,
      -0.05,
      0.12,
      lead
    )
  })
  for (const [a, b] of [
    [north, p[14]],
    [p[15], south],
  ])
    along(k, a, b, (w) => face(k, w, base, head, []))
  along(k, p[14], p[15], (w) => {
    const station = (i: number): Vec2 => [(i * w) / 10, 0.17 * (1 - ((i - 5) / 5) ** 2)]
    for (let i = 0; i < 10; i++)
      along(k, station(i), station(i + 1), (length) => {
        const door = i === 4 || i === 5
        k.box(length / 2, 1.33, -0.064, length, 2.88, 0.1, door ? 'glass:#526069' : 'glass:#3b4c50')
        k.box(length / 2, 3.04, -0.08, length + 0.01, 0.68, 0.18, brick)
        k.box(0, 1.3, 0, 0.06, 2.9, 0.11, iron)
        k.box(length / 2, 2.23, 0, length, 0.06, 0.11, iron)
        if (door) k.box(i === 4 ? length - 0.11 : 0.11, 1.18, 0.068, 0.031, 0.72, 0.034, lead)
      })
    k.box(w / 2, head, 0.015, w + 0.12, 0.098, 0.41, lead)
  })
  sheet(
    k,
    [north, p[14], p[15], south].map((q) => up(q, head)),
    'matte:#928a82'
  )
}

// Low octagonal brick drum on the ridge, weathered bell louvres above
// and a steep faceted spire. The slender tip is from the photograph.
function fleche(k: Kit) {
  const dark = 'metal:#3d4046'
  k.cyl(0, 14.49, 0, 1.07, 1.07, 3.16, brick, 8)
  k.cyl(0, 16.1, 0, 0.93, 1.14, 0.17, 'metal:#c1c3c1', 8)
  k.cyl(0, 17.01, 0, 0.83, 0.83, 1.7, '#262c32', 8)
  for (let j = 0; j < 7; j++) k.cyl(0, 16.3 + 0.22 * j, 0, 0.81, 0.89, 0.145, dark, 8)
  const point = (j: number): Vec2 => [1.09 * Math.sin((j * Math.PI) / 4), 1.09 * Math.cos((j * Math.PI) / 4)]
  // Lead apron follows both slopes at the foot of the octagonal drum.
  const flashing = (j: number): P3 => {
    const [x, z] = point(j)
    return [x, ridge - (Math.abs(z) * (ridge - eaves)) / inset + 0.055, z]
  }
  for (let i = 0; i < 8; i++) {
    const [x, z] = point(i)
    k.rod(...flashing(i), ...flashing(i + 1), 0.067, 'metal:#bfc3bf', 5)
    k.box(0.835 * x, 17.03, 0.835 * z, 0.084, 1.82, 0.084, dark)
    sheet(k, [up(point(i), 17.88), up(point(i + 1), 17.88), [0, 23.8, 0]], 'slate:#c3c5c4')
    k.rod(x, 17.88, z, 0, 23.8, 0, 0.027, dark, 4)
  }
  k.cyl(0, 17.87, 0, 1.13, 1.01, 0.12, dark, 8)
  k.cyl(0, 24.47, 0, 0.013, 0.038, 1.67, dark, 6)
  for (const y of [23.78, 24.36, 24.59]) k.cyl(0, y, 0, 0.068, 0.068, 0.115, dark, 6)
}

const model: BuildingDetail = {
  id: 'w174922647',
  name: "St Mark's (Newnham Parish Church)",
  aliases: ["St Mark's Church, Newnham"],
  view: [-618.31, 809.41, -632.15, 838.7, 8.35],
  wall: brick,
  roof: tiles,
  eaves,
  roofRise: ridge - eaves,
  mass(k, { points }) {
    if (points.length !== 16) return false
    // Local X runs west from the apse. Positive Z faces Barton Road.
    const p = points.map(([x, z]): Vec2 => [-620 - x, 841.1 - z])
    const n1 = reach(p[9], p[10], shoulder),
      n2 = reach(p[13], p[14], west)
    const s1 = reach(p[4], p[3], shoulder),
      s2 = reach(p[0], p[15], west)
    k.at(-620, 0, 841.1, Math.PI, () => {
      apse(k, p, n1, s1)
      flank(k, 1, n1, n2, p[10], p[13])
      flank(k, -1, s1, s2, p[3], p[0])
      returnWing(k, p.slice(10, 14), true)
      returnWing(k, p.slice(0, 4), false)
      foyer(k, p, n2, s2)
      k.box((west + shoulder) / 2, ridge, 0, west - shoulder, 0.12, 0.16, lead)
      k.at(7.03, 0, 0, 0, () => fleche(k))
    })
    return true
  },
}
export default model
