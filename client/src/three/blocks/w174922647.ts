import type { Vec2 } from '../../geo'
import { later, type Kit } from '../kit'
import { limestone } from '../limestone'
import {
  archLine,
  archRing,
  buttress,
  decorated,
  plate,
  pointedWindow,
  reveal,
  ribbon,
  tileSlope,
  windowHole,
  type Arch,
  type Pt,
} from '../regional/bodleyMasonry'
import { coat } from '../regional/homeFinish'
import { sheet, type P3 } from '../regional/placeParts'
import { stMarksNave } from '../regional/stMarksNave'
import { curve, entry, gap, lobby, origin, porch } from '../regional/stMarksPlan'
import { length, yawOf } from '../streetPlan'
import type { BuildingDetail } from './types'

// St Mark's, Barton Road. John Sutton, 10 February 2022, looking south-west.
// https://www.geograph.org.uk/photo/7092141
// West foyer, south vestry and bellcote in the 2019 REACH Ely study, p. 5.
// https://d3hgrlq6yacptf.cloudfront.net/5f0f7281dadce/content/pages/documents/reach-ely-case-study---st-mark-newnham.pdf
// The 1 m EA composite resolves the two roof tiers but misses the finial.
// Its cross-sections and the OSM outline do not register exactly. Keep all
// outer corners on the map, fitting the lantern and bays to the road view.
const brick = coat('brick:#986351:#b1a18e:0.65').tint
const worn = coat('brick:#826353:#9b907e:0.6').tint
const foot = coat('brick:#785b4b:#887b67:0.6').tint
const inside = coat('brick:#c08669:#d3b49f:0.54').tint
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
function face(k: Kit, w: number, bottom: number, top: number, bays: Bay[], peak = top, room = false) {
  const profile: Pt[] = [
    [0, bottom],
    [w, bottom],
    [w, top],
  ]
  if (peak > top) profile.push([w / 2, peak])
  profile.push([0, top])
  const drop = (a: Bay) => (a.kind === 'door' ? 0.035 : 0.15)
  const holes = bays.map((a) => windowHole(a, drop(a)))
  plate(k, profile, holes, 0, brick)
  if (room) plate(k, profile, holes, -0.276, inside)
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
    if (room) insideLight(k, a)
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

// The existing external leaded panes remain dark. Seen from the nave the
// clear lights are much brighter, with coloured panels in the five lancets.
function insideLight(k: Kit, a: Arch) {
  reveal(k, windowHole(a, 0.15), archRing(a), -0.276, -0.086, 'portland:#d9c4a9')
  plate(k, archRing(a), [], -0.19, 'light:#ffefcf')
  const tall = a.spring - a.sill > 3
  for (let y = a.sill + 0.654; y < a.spring; y += 0.66) k.box(a.x, y, -0.199, a.w, 0.014, 0.014, iron)
  if (!tall) return
  for (let i = 0; i < 5; i++) {
    const y = a.sill + 0.334 + 0.66 * i
    for (const side of [-1, 1]) k.box(a.x + side * 0.238, y, -0.198, 0.039, 0.647, 0.013, '#b39751')
    k.box(a.x, y, -0.204, 0.227, 0.227, 0.012, i % 2 ? '#b65840' : '#d8a443', 0, 0, Math.PI / 4)
    k.box(a.x, y, -0.216, 0.132, 0.132, 0.013, i % 2 ? 'light:#ffeabe' : '#6a8594', 0, 0, Math.PI / 4)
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
      face(k, w, base, eaves, i >= 2 && i <= 6 ? [light] : [], eaves, true)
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
    face(k, w, high - 0.14, eaves, upper, eaves, true)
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
  // Continue the lean-to through both intersections with the gabled
  // wings. From the aisles this closes the former slit to the sky.
  slope(gapA, gapB, low, high, inset * side, lowTiles)

  for (const [l, r] of [
    [outerA, gapA],
    [gapB, outerB],
  ]) {
    const end = r === outerB ? reach(l, r, lobby) : r
    along(k, side > 0 ? l : end, side > 0 ? end : l, (w) => {
      // On the road side Sutton's pairs sit towards the west of each run.
      const centres = side > 0 ? (l === outerA ? [4.67] : [2.61, 5.64]) : w > 8 ? [w / 4, (3 * w) / 4] : []
      face(k, w, base, low, centres.flatMap(aislePair), low, true)
      if (centres.length) {
        pier(k, centres.length === 1 ? 1.75 : 0.29)
        if (centres.length === 2) pier(k, (centres[0] + centres[1]) / 2)
        pier(k, w - 0.29)
      }
      k.box(w / 2, low - 0.065, 0.04, w, 0.13, 0.16, iron)
    })
    if (end !== r)
      along(k, side > 0 ? end : r, side > 0 ? r : end, (w) => {
        face(k, w, 3.33, low, [], low, true)
        k.box(w / 2, low - 0.065, 0.04, w, 0.13, 0.16, iron)
      })
    slope(l, r, low, high, inset * side, lowTiles)
    k.box((l[0] + r[0]) / 2, high + 0.025, inset * side, r[0] - l[0], 0.11, 0.15, lead)
  }
  // The south arcade borrows light through a pair of lancets beside
  // the choir. The porch on the opposite side remains screened off.
  if (side < 0) along(k, gapB, gapA, (w) => face(k, w, base, low, aislePair(w - 3.18), low, true))
  else along(k, gapA, gapB, (w) => face(k, w, base, low, [], low, true))
}

// Gabled transepts follow the mapped splays. The northern doorway is
// east of the centre line, below a coupled light and a quatrefoil.
function returnWing(k: Kit, [a, l, r, b]: Vec2[], north: boolean) {
  const peak = north ? 7.71 : 7.32
  const depth = north ? inset : -inset
  along(k, l, r, (w) => {
    const mid = w / 2
    const tracery: Bay = { x: mid, sill: 3.24, spring: 5.22, apex: 6.18, w: 1.29, kind: 'pair' }
    const bays = north
      ? [door(0.99), tracery]
      : [-0.57, 0.57].map((dx) => ({
          x: mid + dx,
          sill: 1.79,
          spring: 4.06,
          apex: 4.65,
          w: 0.84,
        }))
    face(k, w, base, low, bays, peak)
    if (north) for (const end of [-0.04, w + 0.04]) pier(k, end)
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
    } else {
      // The south gable ends in a paired stack between the slates.
      for (const s of [-1, 1]) {
        k.box(mid + s * 0.214, peak + 0.225, -0.245, 0.413, 1.51, 0.571, worn)
        k.box(mid + s * 0.214, peak + 0.996, -0.245, 0.462, 0.123, 0.616, stone)
        k.box(mid + s * 2.734, 4.32, 0.012, 0.351, 0.68, 0.125, stone)
      }
      k.box(mid, 1.525, 0.011, w, 0.071, 0.08, foot)
    }
  })
  for (const [u, v] of [
    [a, l],
    [r, b],
  ])
    along(k, u, v, (w) => {
      face(
        k,
        w,
        base,
        low,
        !north && u === a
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
  // Cut the valley where the two roof planes meet. A rectangular slope
  // would poke right through the ceiling of the side aisle.
  const valley = (x: number): P3 => [x + ((back[0] - x) * (high - low)) / (peak - low), high, depth]
  sheet(k, [up(a, low), up(l, low), front, back, valley(a[0])], tiles)
  sheet(k, [up(r, low), up(b, low), valley(b[0]), back, front], tiles)
  k.rod(...front, ...back, 0.071, lead, 6)
}

// The timber door is in a lower cross-gable on the east return. Its
// projection is estimated from the courtyard photograph and kept shut.
function vestryPorch(k: Kit) {
  k.at(4.23, 0, -12.58, -Math.PI / 2, () => {
    const w = 2.28,
      peak = 5.82,
      h = 3.92
    face(k, w, base, h, [{ x: 1.18, w: 0.48, sill: 2.52, spring: 3.58, apex: 4.12 }], peak)
    const gable: Pt[] = [
      [0, h],
      [w / 2, peak],
      [w, h],
    ]
    ribbon(k, gable, 0.113, -0.067, 0.061, mould)
    plate(k, gable, [], -1.69, brick)
    k.at(0, 0, -1.69, -Math.PI / 2, () => face(k, 1.69, base, h, [door(0.851)]))
    k.at(w, 0, 0, Math.PI / 2, () => face(k, 1.69, base, h, []))
    for (const x of [0, w])
      tileSlope(k, [x, h, 0], [x, h, -1.71], [w / 2, peak, -1.71], [w / 2, peak, 0], lowTiles)
    k.cyl(0.037, 1.93, 0.05, 0.051, 0.051, 4.05, iron, 6)
  })
}

// The west end has two slender high lights above a modern timber gallery.
// The narthex below it turns from a glazed porch into a brick-framed curve.
function foyer(k: Kit, north: Vec2, south: Vec2) {
  const head = 3.38
  k.at(west, 0, 0, Math.PI / 2, () => {
    const outline: Pt[] = [
      [-north[1], head - 0.05],
      [-north[1], low],
      [-inset, high],
      [-inset, eaves],
      [inset, eaves],
      [inset, high],
      [-south[1], low],
      [-south[1], head - 0.05],
    ]
    const lights = [-1.16, 1.16].map((x): Arch => ({ x, sill: 4.41, spring: 7.16, apex: 7.58, w: 0.58 }))
    const holes = lights.map((a) => windowHole(a, 0.15))
    plate(k, outline, holes, 0, brick)
    plate(k, outline, holes, -0.276, inside)
    for (const a of lights) {
      pointedWindow(k, a, undefined, { stone: worn, mould, glass }, { drop: 0.15, depth: 0.17, hood: false })
      plate(k, archRing(a), [], -0.17, glass)
      insideLight(k, a)
    }
    const gable: Pt[] = [
      [-inset, eaves],
      [0, ridge],
      [inset, eaves],
    ]
    plate(k, gable, [], 0, 'slate:#94918f')
    plate(k, gable, [], -0.17, inside)
    ribbon(k, gable, 0.13, -0.05, 0.12, lead)
  })

  // The parish reports that the etched glass was replicated when the
  // door leaves were replaced (SEEK, January 2026, p. 15). Fold both
  // against their returns to leave an unobstructed opening for visitors.
  const pane = (w: number, top: number, bottom: number) => {
    plate(
      k,
      [
        [0, bottom],
        [w, bottom],
        [w, top],
        [0, top],
      ],
      [],
      0,
      'plateGlass:#97adb0'
    )
  }
  const silver = 'metal:#959a99'
  for (const s of [-1, 1]) {
    const x = entry + s * gap
    k.box(x, 1.4, porch, 0.067, 3.13, 0.086, iron)
    k.at(x, 0, porch, (-Math.PI * s) / 2, () => {
      // Both leaves swing into the lobby.
      const t = s > 0 ? -gap : 0
      k.at(t, 0, 0, 0, () => {
        pane(gap, 2.38, 0.098)
        for (const h of [0.142, 2.342]) k.box(gap / 2, h, 0, gap, 0.064, 0.053, silver)
        for (let i = 0; i < 5; i++) k.box(0.136 + i * 0.166, 1.375, 0, 0.106, 0.036, 0.017, '#dbddd7')
        const handle = gap / 2 - s * 0.312
        k.box(handle, 1.034, 0.07, 0.026, 0.546, 0.026, silver)
        for (const y of [0.802, 1.27]) k.box(handle, y, 0, 0.031, 0.037, 0.154, silver)
      })
    })
    const edge = s > 0 ? 24.3 : lobby
    k.at(Math.min(edge, x), 0, porch, 0, () => pane(Math.abs(edge - x), 2.897, -0.081))
  }
  k.at(entry - gap, 0, porch, 0, () => pane(2 * gap, 2.901, 2.38))
  k.box(entry, 2.395, porch, 2 * gap, 0.094, 0.071, iron)
  k.box(entry + 0.14, 2.931, 3.134, 3.47, 0.091, 4.16, 'render:#d9d8c9')
  k.box(entry + 0.14, 3.121, 3.134, 3.5, 0.321, 4.16, 'metal:#564f48')
  k.box(entry + 0.14, 3.288, 3.134, 3.55, 0.055, 4.21, lead)
  k.box(24.293, 1.327, porch, 0.102, 3.26, 0.104, silver)
  along(k, [24.3, porch], [24.3, 1.36], (w) => {
    pane(w, 2.921, -0.082)
    for (let j = 1; j < 4; j++) k.box((j * w) / 4, 1.378, 0, 0.057, 3.08, 0.061, iron)
    k.box(w / 2, 0.153, 0, w, 0.073, 0.059, iron)
  })

  // Solid returns and the curved run of full-height glass. Each facet
  // has only one pane, with a continuous soldier course and slim cap.
  k.box(24.231, 1.464, 0.898, 0.243, 3.708, 0.937, brick)
  k.box(24.073, 1.427, -4.48, 0.374, 3.828, 1.238, brick)
  k.box(22.823, 1.42, -4.626, 2.657, 3.871, 0.947, brick)
  for (let i = 1; i < curve.length; i++) {
    along(k, curve[i - 1], curve[i], (w) => {
      const end = i === 1 || i === curve.length - 1
      if (!end) {
        pane(w, 2.679, 0.148)
        k.box(w / 2, 0.021, -0.04, w + 0.014, 0.249, 0.13, worn)
        k.box(w / 2, 0.448, 0, w + 0.014, 0.051, 0.052, iron)
      } else k.box(w / 2, 1.183, -0.044, w + 0.014, 3.07, 0.135, brick)
      k.box(0, 1.36, 0, 0.047, 2.663, 0.067, iron)
      k.box(w / 2, 2.677, 0, w + 0.018, 0.076, 0.068, iron)
      k.box(w / 2, 3.008, -0.046, w + 0.033, 0.63, 0.186, brick)
      k.box(w / 2, 3.344, -0.046, w + 0.049, 0.067, 0.227, lead)
    })
  }
  k.box(22.629, 3.33, -0.044, 2.464, 0.138, 10.26, 'matte:#e1daca')
  sheet(
    k,
    [
      [23.76, 3.324, 4.84],
      [24.35, 3.324, 4.84],
      ...curve.map((p) => up(p, 3.324)),
      [24.26, 3.324, -5.1],
      [23.76, 3.324, -5.1],
    ],
    'matte:#e1daca'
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
    const p = points.map(([x, z]): Vec2 => [origin[0] - x, origin[1] - z])
    const n1 = reach(p[9], p[10], shoulder),
      n2 = reach(p[13], p[14], west)
    const s1 = reach(p[4], p[3], shoulder),
      s2 = reach(p[0], p[15], west)
    k.at(origin[0], 0, origin[1], Math.PI, () => {
      apse(k, p, n1, s1)
      flank(k, 1, n1, n2, p[10], p[13])
      flank(k, -1, s1, s2, p[3], p[0])
      returnWing(k, p.slice(10, 14), true)
      returnWing(k, p.slice(0, 4), false)
      vestryPorch(k)
      foyer(k, n2, s2)
      k.box((west + shoulder) / 2, ridge, 0, west - shoulder, 0.12, 0.16, lead)
      k.at(7.03, 0, 0, 0, () => fleche(k))
      later(k, () => stMarksNave(k))
    })
    return true
  },
}
export default model
