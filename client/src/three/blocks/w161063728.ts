import type { Feature, Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { archway, archwayDeep, archwayHole, cloisterDoor, ogeeDoor, type Archway } from '../regional/jesusDoors'
import { passageLamp, passagePlaster, passageRoom, type Room } from '../regional/jesusPassage'
import { passages } from '../regional/jesusPassagePlan'
import {
  collegeShift,
  copingTop,
  courtEdge,
  courtLead,
  courtParapet,
  courtPipe,
  courtQuoins,
  courtRoof,
  courtStack,
  courtString,
  courtWall,
  level,
  lift,
  lodgeBrown,
  overhead,
  parapetString,
  plinthCourse,
  sheet,
  storeys,
  tudorPatch,
  tudorRed,
  type CourtLight,
} from '../regional/jesusWork'
import type { BuildingDetail } from './types'

// West range of Cloister Court, Jesus College. The walls are of the 13th
// century, rebuilt about 1500 with the Old Library on the top floor. The west
// front closes Outer Court. The east side stands over the west walk of the
// cloister, which the Hall model draws.
// https://www.british-history.ac.uk/rchme/cambs/pp81-98
// https://commons.wikimedia.org/wiki/File:Cambridge._Jesus_College,_Bird's_Eye_View_(3611517396).jpg
// Cambridge 2000 shows the north end of the front beside the north range.
// The Royal Commission gives the number of windows. The spacing of the
// middle bays and the stacks are estimates.
const { ground, first, top } = storeys,
  strings = [4.04, 7.15],
  plaster = 'plaster:#ddd5c3'
const row = (
  xs: number[],
  [sill, h]: readonly [number, number],
  more: Partial<CourtLight> = {}
): CourtLight[] => xs.map((x) => ({ x, sill, h, ...more }))
const arched = { arch: true, hood: 'stone' } as const

/** Sixteen windows on the upper floors, from the angle with the north range. */
const bays = [
    ...Array.from({ length: 8 }, (_, i) => 4.1 + 2.24 * i),
    22.5,
    ...Array.from({ length: 7 }, (_, i) => 25.4 + 2.35 * i),
  ],
  doorAt = 22.5
/** The ways into the cloister and to Pump Court. */
const lobby: Room = { half: 1.2, high: 3, wall: passagePlaster },
  link: Room = { half: 1.38, high: 3.45, wall: passagePlaster }
const northArch: Archway = {
  x: 1.62,
  half: 1.18,
  spring: 2.15,
  rise: 0.88,
  jamb: 0.36,
  room: link,
  gates: true,
}

/** Each side gives the levels of its thresholds: the cloister way, then the link. */
function front(k: Kit, b: Feature, p: Vec2, q: Vec2): Vec2 {
  let levels: Vec2 = [0, 0]
  courtEdge(k, b, p, q, (w, base, step) => {
    // The lodge covers the last metre or so.
    const gaps: Vec2[] = [
      [0.06, 3.18],
      [doorAt - 1.78, doorAt + 1.78],
    ]
    const ways = [archwayHole(northArch, base), archwayHole({ ...cloisterDoor, x: doorAt }, base)]
    courtWall(
      k,
      w,
      base,
      level(w, parapetString),
      lodgeBrown,
      [
        ...row(
          bays.filter((x) => x !== doorAt),
          ground
        ),
        ...row(bays, first),
        ...row(bays, top, arched),
      ],
      ways,
      ways
    )
    levels = [step(doorAt), step(northArch.x)]
    archway(k, northArch, base, step(northArch.x), lodgeBrown, '#4d463b')
    ogeeDoor(k, doorAt, base, step(doorAt), lobby)
    plinthCourse(k, w, base, gaps, 0.8)
    for (const y of strings) courtString(k, w, y)
    courtParapet(k, w, { brick: tudorPatch })
    for (const x of [3.05, 12.94, 24.37, 32.45, 40.75]) courtPipe(k, x, base)
  })
  return levels
}

/** Cloister side. The ground floor is plastered as the back wall of the walk. */
function cloisterSide(k: Kit, b: Feature, p: Vec2, q: Vec2): number {
  let level0 = 0
  courtEdge(k, b, p, q, (w, base, step) => {
    const hall = 27.3,
      pump = 35.9,
      passage: Archway = { x: 24.9, half: 0.95, spring: 1.75, rise: 0.6, jamb: 0.24, room: lobby },
      doors: Archway[] = [17, 7].map((x) => ({ x, half: 0.55, spring: 1.65, rise: 0.4, jamb: 0.2 }))
    const plain = { hood: 'none' } as const
    const low = row([4.2, 9.5, 14, 20], [1.2, 1.35], plain)
    k.at(0, 0, 0, 0, () => {
      const way = archwayHole(passage, base)
      courtWall(
        k,
        hall,
        base,
        level(hall, 4.6),
        plaster,
        low,
        [...doors.map((d) => archwayHole(d, base)), way],
        [way]
      )
      level0 = step(passage.x)
      for (const d of [...doors, passage]) archway(k, d, base, step(d.x), plaster)
    })
    // Red brick closes the southern bays, the library beyond is yellow.
    const library = Array.from({ length: 10 }, (_, i) => 1.6 + 2.65 * i),
      middle = library.filter((_, i) => i !== 4 && i !== 8),
      seam = 8.22
    for (const [l, r, brick] of [
      [0, seam, tudorRed],
      [seam, hall, lodgeBrown],
    ] as const)
      k.at(l, 0, 0, 0, () => {
        const own = (xs: number[]) => xs.filter((x) => x > l && x < r).map((x) => x - l)
        courtWall(k, r - l, 4.6, level(r - l, parapetString), brick, [
          ...row(own(middle), [5.2, 1.3]),
          ...row(own(library), l ? [7.2, 1.72] : top, arched),
        ])
      })
    // The end beside Pump Court has all its storeys in view.
    k.at(pump, 0, 0, 0, () => {
      const r = w - pump,
        xs = [1.35, 4.05, 6.75]
      courtWall(k, r, base, level(r, parapetString), lodgeBrown, [
        ...row(xs, ground),
        ...row(xs, first),
        ...row(xs, top, arched),
      ])
      plinthCourse(k, r, base, [], 0.8)
      for (const y of strings) courtString(k, r, y)
      courtQuoins(k, r, -1, 0.85, copingTop - 0.15)
      courtPipe(k, 0.3, base)
    })
    k.at(hall, 0, 0, 0, () =>
      sheet(
        k,
        [0, 9, 0],
        [pump - hall, 9, 0],
        [pump - hall, parapetString, 0],
        [0, parapetString, 0],
        lodgeBrown
      )
    )
    courtParapet(k, w, { brick: tudorPatch, ends: [0, 0.08] })
    for (const x of [seam, 18.83]) courtPipe(k, x, 4.7)
  })
  return level0
}

/** North end, and the link over the way to Second Court. */
function northEnd(k: Kit, b: Feature): number {
  const p = b.points
  let level0 = 0
  courtEdge(k, b, p[2], p[3], (w, base) => {
    const xs = [1.6, 4.1]
    courtWall(k, w, base, level(w, parapetString), lodgeBrown, [
      ...row(xs, ground),
      ...row(xs, first),
      ...row(xs, top, arched),
    ])
    plinthCourse(k, w, base, [], 0.8)
    for (const y of strings) courtString(k, w, y)
    courtParapet(k, w, { brick: tudorPatch, ends: [0.08, 0] })
    courtQuoins(k, 0, 1, 0.85, copingTop - 0.15)
  })
  courtEdge(k, b, p[3], p[4], (w, base, step) => {
    const arch: Archway = { x: w / 2, half: 1, spring: 2.15, rise: 0.75, jamb: 0.3, room: link },
      way = archwayHole(arch, base)
    level0 = step(w / 2)
    courtWall(
      k,
      w,
      base,
      level(w, parapetString),
      lodgeBrown,
      [...row([w / 2], first), ...row([w / 2], top, arched)],
      [way],
      [way]
    )
    archway(k, arch, base, step(w / 2), lodgeBrown, '#4d463b')
    for (const y of strings) courtString(k, w, y)
    courtParapet(k, w, { brick: tudorPatch })
  })
  return level0
}

function roof(k: Kit, b: Feature) {
  const p = b.points,
    eave = 10.18,
    ridge = 11.2,
    north: Vec2 = [416.41, -605.5]
  overhead(k, b, () => {
    courtRoof(k, [north, p[8], p[1], p[2]], ridge, { eave })
    // Lead covers the link. Low brick gables close both ends of the slates.
    sheet(k, lift(p[5], 10.2), lift(p[4], 10.2), lift(p[3], 10.2), lift(north, 10.2), courtLead)
    for (const [r, l] of [
      [p[2], north],
      [p[8], p[1]],
    ])
      k.tri(
        lift(r, eave - 0.3),
        lift(l, eave - 0.3),
        lift([(l[0] + r[0]) / 2, (l[1] + r[1]) / 2], ridge + 0.04),
        tudorPatch
      )
    courtStack(k, 417.4, -585, 10, 14, { size: 1.15, yaw: 0.02, pots: 4 })
    courtStack(k, 419.2, -566.2, 10, 14.2, { size: 1.9, deep: 0.95, yaw: 0.02, pots: 3 })
  })
}

export default {
  id: 'w161063728',
  name: 'Old Library, Jesus College',
  partOf: 'w161063724',
  view: [398, -588, 416, -586.3, 5],
  wall: lodgeBrown,
  mass: (k, b) => {
    const p = b.points
    const [west, far] = front(k, b, p[5], p[7]),
      shift = collegeShift(b)
    // Two ways lead under the range: into the cloister, and to Pump Court.
    const inner = cloisterSide(k, b, p[1], p[2]),
      { cloister, pump } = passages
    passageRoom(k, cloister, shift, [archwayDeep, archwayDeep], lobby, [west, inner])
    passageRoom(k, pump, shift, [archwayDeep, archwayDeep], link, [far, northEnd(k, b)])
    overhead(k, b, () => passageLamp(k, cloister, lobby.high - 0.05))
    roof(k, b)
    return true
  },
} satisfies BuildingDetail
