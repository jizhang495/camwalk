import type { Feature, Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { outerCourt } from '../regional/jesusGround'
import {
  both,
  copingTop,
  courtEdge,
  courtParapet,
  courtPipe,
  courtQuoins,
  courtRoof,
  courtStack,
  courtString,
  courtWall,
  level,
  overhead,
  parapetString,
  plinthCourse,
  roundDoor,
  storeys,
  tudorMixed,
  type CourtLight,
} from '../regional/jesusWork'
import { creeper } from '../regional/selwynIvy'
import type { BuildingDetail } from './types'

// North range of Outer Court, Jesus College, 1638–43. It repeats the older
// range opposite. The front has twelve bays and two staircase doorways. The
// north side has four pointed chimney breasts under tall panelled stacks.
// https://www.geograph.org.uk/photo/1062931 (12 May 2007, through the gate)
// https://www.geograph.org.uk/photo/4261869 (28 August 2009, west end of the front)
// https://www.geograph.org.uk/photo/1041955 (28 June 2003, west gable and creeper)
// https://www.british-history.ac.uk/rchme/cambs/pp81-98
// Bays are scaled from a frontal view of 2000 at Cambridge 2000. The stack
// tops and the bays of the north side are estimates.
const { ground, first, top } = storeys,
  strings = [4.04, 7.15],
  hood = 'stone' as const
const light = (
  x: number,
  [sill, h]: readonly [number, number],
  more: Partial<CourtLight> = {}
): CourtLight => ({
  x,
  sill,
  h,
  ...more,
})
const upper = (x: number, more: Partial<CourtLight> = {}) => light(x, top, { arch: true, hood, ...more })
const gable = (w: number): Vec2[] => [
  [0, copingTop],
  [w / 2, copingTop + 0.6],
  [w, copingTop],
]
/** The link to the cloister range covers the last metres of this front. */
const covered = 3.8

function front(k: Kit, b: Feature) {
  const p = b.points
  courtEdge(k, b, p[15], p[0], (full, base, step) => {
    const w = full - covered,
      bays = Array.from({ length: 12 }, (_, i) => 2.52 + (w - 4.42) * ((i + i * i * 0.004) / 11.48)),
      doors = [bays[2], bays[9]]
    courtWall(
      k,
      w,
      base,
      level(w, parapetString),
      tudorMixed,
      [
        ...bays.filter((x) => !doors.includes(x)).map((x) => light(x, ground)),
        ...bays.map((x) => light(x, first)),
        ...bays.map((x) => upper(x)),
      ],
      doors.map((x) => roundDoor.hole(x, base, step(x)))
    )
    for (const x of doors) roundDoor(k, x, base, step(x), tudorMixed)
    plinthCourse(
      k,
      w,
      base,
      doors.map((x): Vec2 => [x - 0.86, x + 0.86]),
      0.8
    )
    for (const y of strings) courtString(k, w, y)
    courtParapet(k, w, { ends: [0.08, 0] })
    courtQuoins(k, 0, 1, 0.85, copingTop - 0.15)
    for (const x of [
      (bays[1] + bays[2]) / 2 - 0.1,
      (bays[5] + bays[6]) / 2,
      (bays[9] + bays[10]) / 2,
      w - 0.16,
    ])
      courtPipe(k, x, base)
    // The old creeper between the two doors reaches the first-floor sills.
    const from = bays[3] - 0.7,
      to = bays[7] + 0.9,
      wide = to - from,
      m = (from + to) / 2
    k.at(m, 0, 0.012, 0, () =>
      creeper(
        k,
        wide,
        (x) => 7.1 - 5.2 * Math.abs((2 * x) / wide) ** 2.4 - 0.9 * Math.sin(x * 1.7 + 0.6) ** 2,
        [
          ...bays.slice(3, 8).map((x) => ({ x: x - m, w: 1.28, sill: 0.98, head: 2.86 })),
          ...bays.slice(3, 8).map((x) => ({ x: x - m, w: 1.28, sill: 4.1, head: 6.08 })),
        ],
        6.3,
        0.3
      )
    )
  })
}

/** The side to Second Court: nine bays between four pointed chimney breasts. */
function back(k: Kit, b: Feature) {
  const p = b.points
  for (const i of [1, 4, 7, 10, 13])
    courtEdge(k, b, p[i], p[i + 1], (w, base) => {
      const n = i === 7 ? 3 : i === 4 || i === 10 ? 2 : 1,
        bays = Array.from({ length: n }, (_, j) => (w * (j + 0.5)) / n)
      courtWall(k, w, base, level(w, parapetString), tudorMixed, [
        ...bays.map((x) => light(x, ground)),
        ...bays.map((x) => light(x, first)),
        ...bays.map((x) => upper(x)),
      ])
      plinthCourse(k, w, base, [], 0.8)
      for (const y of strings) courtString(k, w, y)
      courtParapet(k, w, { ends: [i === 1 ? 0.08 : 0, i === 13 ? 0.08 : 0] })
      if (i === 1) courtQuoins(k, 0, 1, 0.85, copingTop - 0.15)
      if (i === 13) courtQuoins(k, w, -1, 0.85, copingTop - 0.15)
      if (n > 1) courtPipe(k, w - 0.35, base)
    })
  for (const i of [2, 5, 8, 11]) {
    for (const j of [0, 1])
      courtEdge(k, b, p[i + j], p[i + j + 1], (w, base) => {
        courtWall(k, w, base, level(w, parapetString), tudorMixed, [])
        plinthCourse(k, w, base, [], 0.8)
        for (const y of strings) courtString(k, w, y)
        courtParapet(k, w, { ends: j ? [0.12, 0] : [0, 0.12] })
        // Stones on the salient edge, long and short in turn on its two faces.
        courtQuoins(k, j ? 0 : w, j ? 1 : -1, 0.85, copingTop - 0.15)
      })
    // The shaft stands square to the range, over the flues.
    const [a, c] = [p[i], p[i + 2]]
    overhead(k, b, () =>
      courtStack(k, (a[0] + c[0]) / 2 - 0.12, (a[1] + c[1]) / 2 + 0.85, 9.6, 14.1, {
        size: 1.2,
        yaw: -0.127,
        pots: 6,
      })
    )
  }
}

function ends(k: Kit, b: Feature) {
  const p = b.points
  courtEdge(k, b, p[0], p[1], (w, base) => {
    // One light in each half. The northern ones above the ground are blocked.
    const single = { lights: 1 },
      blind = { lights: 1, blind: tudorMixed }
    courtWall(k, w, base, level(w, parapetString), tudorMixed, [
      light(2.3, ground, single),
      light(5.1, ground, single),
      light(2.3, first, single),
      light(5.1, first, blind),
      upper(2.3, single),
      upper(5.1, blind),
    ])
  })
  courtEdge(k, b, p[14], p[15], (w, base) => {
    courtWall(k, w, base, level(w, parapetString), tudorMixed, [light(w / 2, first), upper(w / 2)])
    courtPipe(k, 0.42, base)
  })
  for (const [i, j] of [
    [0, 1],
    [14, 15],
  ])
    courtEdge(k, b, p[i], p[j], (w, base) => {
      plinthCourse(k, w, base, [], 0.8)
      for (const y of strings) courtString(k, w, y)
      courtParapet(k, w, { top: gable(w), ends: [0.08, 0.08] })
      for (const s of both) courtQuoins(k, s < 0 ? 0 : w, -s, 0.85, copingTop - 0.15)
    })
}

export default {
  id: 'w161063732',
  name: 'First Court North Range, Jesus College',
  partOf: 'w161063724',
  view: [404, -592, 401.3, -610.8, 5],
  wall: tudorMixed,
  mass: (k, b) => {
    const p = b.points
    front(k, b)
    back(k, b)
    ends(k, b)
    overhead(k, b, () => courtRoof(k, [p[15], p[0], p[1], p[14]], 11.05, { eave: 10.15 }))
    outerCourt(k, b)
    return true
  },
} satisfies BuildingDetail
