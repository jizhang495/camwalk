import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { band, lettering, shield } from '../regional/johnsLibraryWork'
import { roundArch } from '../regional/johnsThirdFront'
import {
  courtLevel,
  courtPitch,
  crossing,
  lineOf,
  on,
  passage,
  southBack,
  southCourt,
  southEnd,
  southParty,
  southRiver,
  southWing,
  throughSouth,
  type Line,
} from '../regional/johnsThirdPlan'
import {
  boarded,
  cornerStones,
  crest,
  face,
  gable,
  honey,
  ketton,
  leadPipe,
  mould,
  onCourt,
  opening,
  pale,
  parapet,
  pierced,
  plum,
  river,
  rosy,
  roundMerlons,
  sashWall,
  shapedGable,
  slate,
  slope,
  spandrels,
  squareDormer,
  stack,
  stained,
  storeys,
  strings,
  tallLight,
  topLight,
  upperString,
  type Sash,
} from '../regional/johnsThirdWork'
import {
  hole as holeOf,
  lead,
  sheet,
  stoneLight,
  up,
  wall,
  type Light,
  type Point,
} from '../regional/magdaleneCourt'
import { walkHeight } from '../walkHeight'
import type { BuildingDetail } from './types'

// South range of Third Court, St John's College, 1669–73. Its wing by the
// river is an older building remodelled in 1670. Eight bays face the court,
// with the way through to the bridges in the sixth. The big gable of 1671
// stands over the river. The spacing follows the map, the 2022 survey and
// photographs. The Royal Commission describes the sides that no photograph
// was found for: the court front and the back towards the lane.
// https://www.british-history.ac.uk/rchme/cambs/pp187-202
// https://historicengland.org.uk/listing/the-list/list-entry/1332216
// River front, 23 May 2026 and 16 February 2011:
// https://commons.wikimedia.org/wiki/File:1332216_I_ST_JOHN%27S_COLLEGE,_THE_BUILDINGS_SURROUNDING_THE_THIRD_COURT_Cambridge_20260523_0001.jpg
// https://commons.wikimedia.org/wiki/File:1332216_I_ST_JOHN%27S_COLLEGE,_THE_BUILDINGS_SURROUNDING_THE_THIRD_COURT_Cambridge_20260523_0003.jpg
// https://commons.wikimedia.org/wiki/File:Bridge_of_Sighs_(Cambridge),_view_from_02.JPG
const both = [-1, 1]
const { string, embrasure, gutter } = storeys
const ridge = 14.7
// The wing has lower upper storeys and a roof of its own.
const low = { string: 9.6, embrasure: 10.24, gutter: 9.95, ridge: 12.05 }
/** The wing begins where the back wall of the range would meet the river. */
const joint = crossing(southRiver, southBack)
const jointAt = 10.05
const flat = 'stock:#b58f84',
  top = 'stock:#9c8678',
  quay = 'stock:#a59b8c'
const bandAt = (y: number): [number, number, number, string][] => [
  [y, 0.16, 0.05, flat],
  [y + 0.16, 0.05, 0.07, top],
]
const turn = (l: Line) => Math.atan2(l.n[0], l.n[1])

function courtFront(k: Kit, w: number, base: number, step: (x: number) => number) {
  const centres = Array.from({ length: 8 }, (_, i) => courtPitch * (i + 0.5))
  const door = centres[2],
    way = passage.court
  const set: Sash[] = centres.flatMap((x, i) => [
    ...(i === 2 || i === 5 ? [] : [{ x, sill: 1.1, h: 1.62, transom: 1.05 }]),
    tallLight(x),
    topLight(x),
  ])
  sashWall(
    k,
    w,
    base,
    [
      [0, string],
      [w, string],
    ],
    plum,
    set,
    [
      // prettier-ignore
      { x: door, w: 1.12, low: base, high: 2.42 },
      { x: way, w: 2 * passage.half, low: base, high: passage.spring + passage.half },
    ]
  )
  for (const x of centres)
    for (const [a, b] of [
      [4.2, 5.18],
      [7.56, 8.31],
    ])
      k.box(x, (a + b) / 2, 0, 1.62, b - a, 0.07, plum)
  strings(k, 0, w, bandAt(3.98))
  strings(
    k,
    0,
    w,
    upperString,
    centres.map((x): Vec2 => [x, 1.5])
  )

  // Doorway with an eared architrave between slim strips and long brackets.
  const y = step(door)
  k.box(door, (y + 2.4) / 2, -0.26, 1.1, 2.4 - y, 0.06, 'enamel:#25262a')
  for (const s of both)
    for (const [v, h] of [
      [0.5, 0.62],
      [1.5, 0.98],
    ])
      k.box(door + s * 0.25, y + v, -0.225, 0.38, h, 0.03, '#37383c')
  k.ball(door + 0.4, y + 1.02, -0.19, 0.04, 0.04, 0.035, 'metal:#8c8166')
  for (const s of both) {
    k.box(door + s * 0.66, (base + 2.42) / 2, -0.09, 0.22, 2.42 - base, 0.34, ketton)
    k.box(door + s * 0.72, 2.3, -0.06, 0.32, 0.42, 0.3, ketton)
    k.box(door + s * 0.93, (y + 2.5) / 2, 0.02, 0.2, 2.5 - y, 0.09, honey)
    k.box(door + s * 0.93, y + 0.12, 0.03, 0.26, 0.24, 0.13, stained)
    // Console brackets below the cornice.
    k.box(door + s * 0.93, 2.72, 0.09, 0.15, 0.5, 0.18, ketton)
    k.rod(door + s * 0.85, 2.92, 0.17, door + s * 1.01, 2.92, 0.17, 0.075, ketton, 8)
    k.rod(door + s * 0.86, 2.55, 0.1, door + s * 1.0, 2.55, 0.1, 0.055, ketton, 8)
  }
  k.box(door, 2.52, -0.06, 1.54, 0.22, 0.3, ketton)
  for (const s of [-0.16, 0, 0.16])
    k.box(door + s, 2.6, 0.07, 0.13, 0.4, 0.14, s ? ketton : honey, 0, 0, -s * 0.6)
  k.box(door, 2.83, 0.0, 1.7, 0.22, 0.1, honey)
  k.box(door, 3.02, 0.12, 2.24, 0.08, 0.3, ketton)
  k.box(door, 3.09, 0.16, 2.36, 0.08, 0.38, stained)

  // Archway to the bridges, between Tuscan pilasters.
  const half = passage.half,
    floor = step(way)
  roundArch(k, way, base, { half, spring: passage.spring, back: -0.45 })
  for (const s of both) {
    const x = way + s * 1.36
    k.box(way + s * (half + 0.12), (base + 3.2) / 2, 0.0, 0.24, 3.2 - base, 0.07, ketton)
    k.box(x, (base + 2.9) / 2, 0.02, 0.44, 2.9 - base, 0.16, ketton)
    k.box(x, floor + 0.12, 0.04, 0.54, 0.24, 0.22, stained)
    k.box(x, 2.8, 0.04, 0.48, 0.04, 0.17, ketton)
    k.box(x, 2.98, 0.05, 0.56, 0.1, 0.22, ketton)
    k.box(x, 3.07, 0.06, 0.6, 0.09, 0.26, honey)
  }
  strings(k, way - 1.62, way + 1.62, [
    [3.12, 0.13, 0.05, ketton],
    [3.25, 0.12, 0.08, ketton],
    [3.37, 0.34, 0.05, honey],
    [3.71, 0.08, 0.12, ketton],
    [3.79, 0.1, 0.2, ketton],
    [3.89, 0.07, 0.25, stained],
  ])
  parapet(k, roundMerlons(0, w, embrasure, [0.42, ...centres.slice(1).map((x) => x - courtPitch / 2), centres[7] + courtPitch / 2]), string, rosy) // prettier-ignore
  centres.forEach((x) => squareDormer(k, x, embrasure - 0.1, -0.85, { w: 1.4, h: 1.2, deep: 1.2 }))
  leadPipe(k, 0.16, base + 0.15, 10.0)
  leadPipe(k, centres[7] + courtPitch / 2, base + 0.15, 10.0)
}

/** River front: three bays under the great gable, then two of the lower wing. */
function riverFront(k: Kit, w: number, base: number) {
  const main = [1.75, 5.1, 8.45],
    wing = [12.7, 16.35]
  const part = { w: 1.1, tone: pale }
  const set: Sash[] = [
    ...[...main, ...wing].map((x): Sash => ({ ...part, x, sill: 1.6, h: 1.75, transom: 1.18, flat: true })),
    ...main.map((x): Sash => ({ ...part, x, sill: 4.95, h: 1.7, transom: 1.14, flat: true })),
    ...wing.map((x): Sash => ({ ...part, x, sill: 4.62, h: 1.62, transom: 1.06, flat: true })),
    ...main.map((x): Sash => ({ ...part, x, sill: 8.2, h: 1.42 })),
    ...wing.map((x): Sash => ({ ...part, x, sill: 7.62, h: 1.36 })),
  ]
  const line: Vec2[] = [[0, string], [jointAt, string], [jointAt, low.string], [w, low.string]] // prettier-ignore
  sashWall(k, w, base, line, river, set)
  // Bands of brick, with a step down to the lower wing.
  strings(k, 0, w, bandAt(4.12))
  strings(k, 0, jointAt + 0.1, bandAt(7.32))
  strings(k, jointAt - 0.1, w, bandAt(6.78))
  k.box(jointAt, 7.13, 0.0, 0.2, 0.7, 0.1, flat)
  strings(k, 0, jointAt, [
    [string - 0.16, 0.16, 0.06, flat],
    [string, 0.05, 0.1, stained],
  ])
  strings(k, jointAt, w, [
    [low.string - 0.16, 0.08, 0.05, ketton],
    [low.string - 0.08, 0.09, 0.12, stained],
    [low.string, 0.04, 0.14, stained],
  ])

  const eye: Vec2 = [5.1, 12.2]
  gable(k, shapedGable(0.02, jointAt + 0.12, { low: string, foot: 11.15, shoulder: 14.05, head: 1.42, apex: 15.75 }), string, river, { eye, r: 0.76 }) // prettier-ignore
  // The arms of the College over the round window, and the date beside it.
  shield(k, eye[0], 14.45, 0.02, 1.5, false)
  for (const [c, x] of [['1', -1.86], ['6', -1.32], ['7', 1.3], ['1', 1.84]] as const) // prettier-ignore
    lettering(k, c, eye[0] + x, 11.98, 0.46, 0.02, pale)

  const spots = [10.95, 14.52, 18.05]
  parapet(k, roundMerlons(jointAt + 0.12, w, low.embrasure, spots), low.string, river)
  for (const x of wing) squareDormer(k, x, low.embrasure - 0.05, -0.95, { w: 1.3, h: 1.05, deep: 1.3 })
  leadPipe(k, 0.2, 0.7, 10.2, 0.14)
  leadPipe(k, 14.52, 0.45, 9.5)
  cornerStones(k, w, -1, 0.6, 9.4)

  // The old quay: grey brick on stone, with a weathered top.
  band(k, [[0, 0.34], [w + 0.1, 0.34]], base, [[0, 0.3], [w + 0.1, 0.3]], -1.05, 'portland:#a1967f') // prettier-ignore
  band(k, [[0, 0.3], [w + 0.1, 0.3]], -1.05, [[0, 0.24], [w + 0.1, 0.24]], 0.36, quay) // prettier-ignore
  band(k, [[0, 0.3], [w + 0.1, 0.3]], 0.36, [[0, 0.3], [w + 0.1, 0.3]], 0.44, stained) // prettier-ignore
  band(k, [[0, 0.3], [w + 0.1, 0.3]], 0.44, [[0, 0], [w + 0.1, 0]], 0.6, 'portland:#b3a78e') // prettier-ignore
}

/** South end of the wing, blind and partly refaced, seen from Wren's bridge. */
function endWall(k: Kit, w: number, base: number) {
  wall(k, w, base, [[0, low.string], [w, low.string]], 'stock:#c9a196') // prettier-ignore
  // Newer brick below a stone course.
  pierced(k, 0, w, base, 7.02, 0.012, 'stock:#d9a593', [])
  strings(k, 0, w, [
    [7.0, 0.17, 0.05, 'portland:#c9bda5'],
    [low.string - 0.16, 0.16, 0.06, flat],
    [low.string, 0.05, 0.1, stained],
  ])
  gable(k, shapedGable(0, w, { low: low.string, foot: 10.4, shoulder: 12.15, head: 1.05, apex: 13.2 }), low.string, 'stock:#c49f96') // prettier-ignore
  cornerStones(k, 0, 1, 7.2, 9.4)
}

const fourCentred = (x: number, sill: number, h: number, hood: boolean, w = 1.36): Light => ({
  x,
  sill,
  w,
  h,
  lights: 2,
  jamb: 0.17,
  splay: 0.16,
  tone: ketton,
  hood: hood ? 'square' : undefined,
})
/** The back of the range towards the lane, five bays. */
function backWall(k: Kit, w: number, base: number) {
  const x0 = passage.back
  const pitch = (w - x0 - 1.7) / 4
  const at = [x0, ...Array.from({ length: 4 }, (_, i) => x0 + pitch * (i + 1))]
  const lights = at.flatMap((x, i) => [
    ...(i ? [fourCentred(x, 1.35, 1.7, true)] : []),
    fourCentred(x, 4.95, 1.75, true),
    fourCentred(x, 8.15, 1.5, false),
  ])
  const half = passage.half,
    high = passage.spring + half
  pierced(k, 0, w, base, string, 0, plum, [
    ...lights.map(holeOf),
    { x: x0, w: 2 * half + 0.4, low: base, high: high + 0.2 },
  ])
  for (const o of lights) stoneLight(k, o, plum)
  const line = (grow: number) => opening(2 * half, base, high, grow, { rise: half, crown: 0 })
  mould(k, x0, [line(0.2), line(0.13), line(0), line(0)], [0.015, 0.015, -0.13, -0.45], ketton)
  spandrels(k, x0, line(0.2), high + 0.2, 0, plum)
  const label = (grow: number) => opening(2 * half, passage.spring - 0.1, high, grow, { rise: half, crown: 0 })
  mould(k, x0, [label(0.38), label(0.38), label(0.29), label(0.2)], [0, 0.1, 0.12, 0.02], stained)
  strings(k, x0 + half + 0.3, w, [[0.55, 0.1, 0.09, stained]])
  strings(k, 0, w, [
    [string - 0.62, 0.1, 0.06, ketton],
    [string - 0.52, 0.12, 0.14, stained],
  ])
  parapet(k, [[0, 11.15], [w, 11.15]], string, plum, { cap: 0.12 }) // prettier-ignore
  for (const i of [0, 1, 2, 3]) leadPipe(k, (at[i] + at[i + 1]) / 2, base + 0.15, 9.7)
  for (let i = 1; i < 5; i++) squareDormer(k, at[i], 11.0, -1.15, { w: 1.3, h: 1.0, deep: 1.2 })
}

function wingBack(k: Kit, w: number, base: number) {
  const lights = [1.75, 5.2].flatMap((x) => [
    fourCentred(x, 1.35, 1.7, true),
    fourCentred(x, 4.6, 1.6, true),
    fourCentred(x, 7.45, 1.35, false),
  ])
  wall(k, w, base, [[0, low.string], [w, low.string]], plum, lights.map(holeOf)) // prettier-ignore
  for (const o of lights) stoneLight(k, o, plum)
  // Relieving arches over the ground-floor windows only.
  for (const x of [1.75, 5.2]) {
    const head = { rise: 0.34, crown: 0 }
    const ring = (grow: number) => opening(1.9, 3.3, 3.95, grow, head)
    mould(k, x, [ring(0.2), ring(0)], [0.006, 0.006], 'stock:#d8a392')
  }
  strings(k, 0, w, [
    [0.55, 0.1, 0.09, stained],
    [low.string - 0.5, 0.1, 0.06, ketton],
    [low.string - 0.4, 0.12, 0.14, stained],
  ])
  parapet(k, [[0, 10.4], [w, 10.4]], low.string, plum, { cap: 0.12 }) // prettier-ignore
  leadPipe(k, w - 0.35, base + 0.15, 9.0)
}

/** The passage between the court and the lane. */
function through(k: Kit, base: number) {
  const [ce, cw, bw, be] = throughSouth
  const high = 3.3,
    cream = '#b3a993'
  for (const [a, b] of [
    [bw, cw],
    [ce, be],
  ]) {
    const l = lineOf(a, b)
    k.at(a[0], 0, a[1], turn(l), () => {
      pierced(k, 0, l.w, base, high, 0, cream, [])
      k.box(l.w / 2, (base + 0.85) / 2, 0.01, l.w - 0.9, 0.85 - base, 0.03, 'enamel:#2a2b2e')
      // One dark door to a staircase on each side.
      const x = l.w * 0.5,
        p = on(l, x, 0.4),
        y = (k.scope === 'building' ? 0 : walkHeight(...p) - courtLevel) + 0.02
      const leaf = opening(0.92, y, y + 2.05, 0, { rise: 0.3, crown: 0.2 })
      const rim = opening(0.92, y, y + 2.05, 0.13, { rise: 0.3, crown: 0.2 })
      mould(k, x, [rim, rim, leaf], [0, 0.07, 0.07], ketton)
      boarded(k, x, y, leaf, 0.04)
    })
  }
  sheet(k, up(cw, high), up(ce, high), up(be, high), up(bw, high), cream)
  sheet(k, up(cw, high - 0.001), up(bw, high - 0.001), up(be, high - 0.001), up(ce, high - 0.001), cream)
  // Masonry above the arches, inside both walls.
  for (const [line, from, to, deep] of [
    [southCourt, passage.court - 1.1, passage.court + 1.1, 0.45],
    [southBack, passage.back - 1.1, passage.back + 1.1, 0.45],
  ] as const) {
    const a = on(line, to, -deep)
    k.at(a[0], 0, a[1], turn(line) + Math.PI, () => {
      const w = to - from,
        x = w / 2
      const half = passage.half,
        t = passage.spring + half
      pierced(k, 0, w, base, high, 0, cream, [{ x, w: 2 * half, low: base, high: t }])
      spandrels(k, x, opening(2 * half, base, t, 0, { rise: half, crown: 0 }), t, 0, cream)
    })
  }
}

function roofs(k: Kit) {
  const court = (x: number, d: number, y: number): Point => up(on(southCourt, x, -d), y)
  const back = (x: number, d: number, y: number): Point => up(on(southBack, x, -d), y)
  // The ridge lies midway between both walls. It runs into the river gable.
  const mid = (t: number): Vec2 => {
    const p = on(southParty, southParty.w / 2),
      q = on(southRiver, 5.0, -0.36)
    return [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t]
  }
  const nearCourt = crossing(lineOf(on(southRiver, 0, -0.36), on(southRiver, 9, -0.36)), lineOf(on(southCourt, 0, -0.62), on(southCourt, 9, -0.62))) // prettier-ignore
  const nearWing = crossing(lineOf(on(southRiver, 0, -0.36), on(southRiver, 9, -0.36)), lineOf(on(southBack, 0, -0.6), on(southBack, 9, -0.6))) // prettier-ignore
  slope(k, court(0, 0.62, gutter), up(nearCourt, gutter), up(mid(1), ridge), up(mid(0), ridge), slate)
  slope(k, up(nearWing, gutter), back(southBack.w, 0.6, gutter), up(mid(0), ridge), up(mid(1), ridge), slate)
  crest(k, up(mid(0), ridge), up(mid(1), ridge))
  sheet(k, court(0, 0.2, gutter), court(southCourt.w, 0.2, gutter), court(southCourt.w, 0.75, gutter), court(0, 0.75, gutter), lead) // prettier-ignore
  sheet(k, back(0, 0.2, gutter), back(southBack.w, 0.2, gutter), back(southBack.w, 0.75, gutter), back(0, 0.75, gutter), lead) // prettier-ignore
  // Close the end by Second Court.
  k.tri(court(0, 0.4, gutter), up(mid(0), ridge), back(southBack.w, 0.4, gutter), plum)
  // The wall of the range above the roof of the wing.
  const wallLine = lineOf(joint, southBack.a)
  k.at(joint[0], 0, joint[1], turn(southBack), () =>
    pierced(k, 0, wallLine.w, low.gutter - 0.6, gutter + 0.02, 0, plum, [])
  )
  // The gutter behind it, which would be open to the sky in the corner of the wing.
  sheet(k, back(-wallLine.w, 0, gutter), back(0, 0, gutter), back(0, 0.75, gutter), back(-wallLine.w, 0.75, gutter), lead) // prettier-ignore

  // The roof of the wing runs into the slope behind.
  const river = (x: number, d: number, y: number): Point => up(on(southRiver, x, -d), y)
  const yard = (x: number, d: number, y: number): Point => up(on(southWing, x, -d), y)
  const end = southRiver.w - 0.36
  const tip = (x: number): Vec2 => {
    const p = on(southEnd, southEnd.w / 2, -0.36),
      q: Vec2 = [(joint[0] + southBack.a[0]) / 2, (joint[1] + southBack.a[1]) / 2]
    const w = Math.hypot(q[0] - p[0], q[1] - p[1])
    return [p[0] + ((q[0] - p[0]) * x) / w, p[1] + ((q[1] - p[1]) * x) / w]
  }
  const run = Math.hypot(
    joint[0] / 2 + southBack.a[0] / 2 - tip(0)[0],
    joint[1] / 2 + southBack.a[1] / 2 - tip(0)[1]
  )
  const peak = up(tip(run + 2.1), low.ridge),
    foot = up(tip(0), low.ridge)
  slope(k, river(jointAt - 0.9, 0.6, low.gutter), river(end, 0.6, low.gutter), foot, peak, slate)
  slope(k, yard(0.36, 0.6, low.gutter), yard(southWing.w + 0.6, 0.6, low.gutter), peak, foot, slate)
  crest(k, foot, peak)
  sheet(k, river(jointAt - 0.4, 0.2, low.gutter), river(end, 0.2, low.gutter), river(end, 0.75, low.gutter), river(jointAt - 0.4, 0.75, low.gutter), lead) // prettier-ignore
  sheet(k, yard(0.3, 0.2, low.gutter), yard(southWing.w, 0.2, low.gutter), yard(southWing.w, 0.75, low.gutter), yard(0.3, 0.75, low.gutter), lead) // prettier-ignore

  // Two stacks stand on the ridge of the range.
  for (const x of [10.9, 17.6]) {
    const p = on(southCourt, x, -5.6)
    k.at(p[0], 0, p[1], turn(southCourt), () => stack(k, 0, 0, { w: 1.7, d: 1.25, base: 13.2, top: 18.2 }))
  }
}

const model: BuildingDetail = {
  id: 'w158913908',
  name: 'Third Court south range, St John’s College',
  partOf: 'w158913891',
  view: [-92.2, -476.5, -100.4, -463.4, 5.4],
  wall: plum,
  roof: slate,
  eaves: string,
  mass(k, site) {
    onCourt(k, site, () => {
      face(k, site, southCourt, (w, base, step) => courtFront(k, w, Math.min(base, -1.2), step))
      face(k, site, southRiver, (w) => riverFront(k, w, -2.3))
      face(k, site, southEnd, (w, base) => endWall(k, w, Math.min(base, -0.4)))
      face(k, site, southWing, (w, base) => wingBack(k, w, Math.min(base, -0.4)))
      face(k, site, southBack, (w, base) => backWall(k, w, Math.min(base, -0.4)))
      face(k, site, southParty, (w, base) => wall(k, w, base, [[0, gutter], [w / 2, ridge], [w, gutter]], plum)) // prettier-ignore
      through(k, -0.8)
      roofs(k)
    })
    return true
  },
}
export default model
