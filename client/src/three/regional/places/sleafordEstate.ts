import type { Vec2 } from '../../../geo'
import { rigid, terrain, type Kit } from '../../kit'
import { coat } from '../homeFinish'
import { homePlans, type HomePlan } from '../homePlan'
import { layPavement, layRoad, noWaiting } from '../laidPavement'
import { bikes, bins as wheeledBins, column, parked } from '../parkerFurniture'
import type { Place } from '../placePainters'
import { hedge, pave, shrub } from '../placeParts'
import { tiled } from '../stationRoadParts'
import { openings } from '../suburbanHome'
import {
  bays,
  bins,
  cars,
  court,
  cycles,
  eastKerb,
  hedges,
  lamps,
  north,
  northBay,
  road,
  shelters,
  shrubs,
  slabs,
  westBack,
  westKerb,
  yard,
} from './plans/sleafordEstate'

// Roads, car parks, slabs, hedges and the last details of the homes on the estate at the
// east end of Sleaford Street. Photographs and survey are listed in the plan, the homes in
// ../streets/w3987015.ts and w48468230.ts.
const black = '#2f3032',
  red = coat('brick:#a8573f').tint,
  boards = coat('board:#36383a').tint,
  steel = 'metal:#8d9292',
  sheeting = 'metal:#7d7a72',
  concrete = 'portland:#9a958b',
  paving = 'flags:#cfc5b2',
  tarmac = 'asphalt:#b3aea5',
  blocks = 'herringbone:#b9a493'

/** Work on one home: X from the left end of its front, Z out of it. */
function front(k: Kit, id: string, paint: (plan: HomePlan) => void) {
  const plan = homePlans.get(id)?.[0]
  if (!plan) return
  const { frame, datum } = plan
  rigid(k, datum, () => k.at(frame.x, 0, frame.z, Math.atan2(-frame.dz, frame.dx), () => paint(plan)))
}
/** Red bricks toothed into the front and round the corner at its left or right end. */
function corner(k: Kit, { wide, eaves }: HomePlan, end: 0 | 1) {
  const s = end ? -1 : 1,
    x = end ? wide : 0
  const foot = -0.15,
    top = eaves - 0.17,
    mid = (foot + top) / 2,
    high = top - foot
  k.box(x + s * 0.164, mid, 0.005, 0.352, high, 0.014, red)
  k.box(x - s * 0.005, mid, -0.17, 0.014, high, 0.34, red)
  for (let y = 0.225; y < top - 0.2; y += 0.45) {
    k.box(x + s * 0.396, y + 0.1125, 0.005, 0.115, 0.225, 0.014, red)
    k.box(x - s * 0.005, y + 0.1125, -0.396, 0.014, 0.225, 0.115, red)
  }
}
/** Black boards and a post at the gable of a porch, or a railing round the top of a flat one. */
function porches(k: Kit, plan: HomePlan) {
  for (const { at, wing } of plan.options.add ?? []) {
    if (typeof wing !== 'object' || Array.isArray(wing)) continue
    const [l, r, near] = at,
      out = -near,
      mid = (l + r) / 2
    const { eaves, ridge } = wing
    if (ridge) {
      const y = eaves + 0.01
      k.tri([l, y, out + 0.014], [r, y, out + 0.014], [mid, ridge - 0.01, out + 0.014], boards)
      for (let i = 1; i < 5; i++) {
        const half = ((r - l) / 2) * (1 - (i * 0.14) / (ridge - eaves)) - 0.03
        if (half > 0.1) k.box(mid, y + i * 0.14, out + 0.018, 2 * half, 0.012, 0.008, '#1f2021')
      }
      k.box(mid, eaves - 0.05, out + 0.03, r - l + 0.12, 0.13, 0.05, black)
      const post = plan.door < plan.wide / 2 ? l + 0.05 : r - 0.05
      k.box(post, eaves / 2 - 0.1, out + 0.045, 0.09, eaves, 0.07, black)
      continue
    }
    const level = eaves + 0.06,
      top = level + 0.95
    const bar = '#26282a'
    for (const [a, b] of [
      [
        [l + 0.06, 0.04],
        [l + 0.06, out - 0.06],
      ],
      [
        [l + 0.06, out - 0.06],
        [r - 0.06, out - 0.06],
      ],
      [
        [r - 0.06, out - 0.06],
        [r - 0.06, 0.04],
      ],
    ] as [Vec2, Vec2][]) {
      const d = Math.hypot(b[0] - a[0], b[1] - a[1]),
        n = Math.round(d / 0.13)
      for (const y of [level + 0.08, top]) k.rod(a[0], y, a[1], b[0], y, b[1], 0.018, bar, 4)
      for (let i = 0; i <= n; i++) {
        const t = i / n
        k.box(
          a[0] + (b[0] - a[0]) * t,
          (level + top) / 2,
          a[1] + (b[1] - a[1]) * t,
          0.016,
          top - level,
          0.016,
          bar
        )
      }
    }
  }
}
/** Black door of boards that meet in a V, with one small light set on its corner. */
function doors(k: Kit, plan: HomePlan) {
  for (const block of plan.wings) {
    if (block.place !== 'front') continue
    for (const edge of block.edges) {
      if (edge.face !== 'front') continue
      const door = openings(plan, block, edge).find((o) => o.kind === 'door')
      if (!door) continue
      const x = edge.p[0] + door.x,
        z = -edge.p[1] - 0.024,
        low = door.low + 0.03
      k.box(x, low + 0.99, z, 0.84, 1.98, 0.012, '#262321')
      for (let i = 0; i < 6; i++)
        for (const s of [-1, 1])
          k.box(x + s * 0.2, low + 0.32 + i * 0.27, z + 0.007, 0.5, 0.012, 0.004, '#141211', 0, 0, s * 0.62)
      k.box(x, low + 1.5, z + 0.009, 0.25, 0.25, 0.01, '#3b3632', 0, 0, Math.PI / 4)
      k.box(x, low + 1.5, z + 0.012, 0.19, 0.19, 0.012, 'glass:#6d7a80', 0, 0, Math.PI / 4)
      k.box(x, low + 0.92, z + 0.012, 0.27, 0.07, 0.014, '#8d8a82')
    }
  }
}
/** Joints of the black boards in the gables of the dormers. */
function gables(k: Kit, plan: HomePlan) {
  const { options, main, side, wide } = plan
  const slope = main.planes.find((p) => p[1] > 0.05)
  if (!slope) return
  for (const dormer of options.dormers ?? []) {
    if (!Array.isArray(dormer)) continue
    const [at, w, , head = 0, high = 0] = dormer
    const half = w / 2 + 0.09,
      x = side > 0 ? wide * (1 - at) : wide * at,
      z = (slope[2] - (head - high - 0.1)) / slope[1]
    for (let up = 0.12; up < half * 0.95 - 0.35; up += 0.15)
      k.box(x, head + 0.09 + up, z + 0.004, 2 * (half - up / 0.95) - 0.1, 0.014, 0.008, '#1d1e1f')
  }
}
/** Homes at the ends of the rows, with the ends of their fronts that carry red corners. */
const ends: [id: string, ...ends: (0 | 1)[]][] = [
  ['w48468227', 0],
  ['w48468224', 1],
  ['w48468238', 0],
  ['w48468243', 1],
  ['w48468222', 0],
  ['w48468219', 1],
  ['w48468234', 0],
  ['w48468258', 1],
  ['w48468253', 0],
  ['w48468246', 1],
  ['w48468251', 0],
  ['w48468247', 1],
  ['w48468249', 1],
  ['w48468266', 0],
  ['w48468282', 1],
  ['w48468284', 0],
  ['w48468217', 1],
  ['w134125330', 0],
  ['w134125336', 1],
  ['w134125334', 0],
  ['w134125332', 1],
  ['w48468264', 1],
  ['w48468267', 0],
  ['w48468272', 0],
  ['w48468268', 1],
]
/** One row of each block, for the ridge over the wall behind it. */
const rows = [
  ['w48468227', 'w48468228', 'w48468229', 'w48468226', 'w48468225', 'w48468224'],
  ['w48468222', 'w48468223', 'w48468221', 'w48468220', 'w48468219'],
  ['w48468251', 'w48468247', 'w48468245', 'w48468244', 'w48468249'],
  ['w48468266', 'w48468214', 'w48468215', 'w48468216', 'w48468281', 'w48468282'],
  ['w134125330', 'w134125335', 'w134125336'],
  ['w48468267', 'w48468274', 'w48468273'],
]
const others = [
  ['w48468238', 'w48468239', 'w48468240', 'w48468241', 'w48468242', 'w48468243'],
  ['w48468234', 'w48468255', 'w48468254', 'w48468256', 'w48468258'],
  ['w48468253', 'w48468252', 'w48468250', 'w48468248', 'w48468246'],
  ['w48468284', 'w48468283', 'w48468286', 'w48468285', 'w48468218', 'w48468217'],
  ['w134125334', 'w134125341', 'w134125332'],
  ['w48468272', 'w48468270', 'w48468269', 'w48468268'],
  ['w48468264'],
]

/** Ribbed roof on posts, curved down behind. It opens towards local -Z. */
function shelter(k: Kit) {
  const wide = 2.5
  const line: Vec2[] = [
    [1.3, 0.82],
    [1.75, 0.76],
    [1.98, 0.55],
    [2.08, 0.2],
    [2.16, -1.05],
  ]
  line.slice(1).forEach(([Y, Z], i) => {
    const [y, z] = line[i]
    const d = Math.hypot(Y - y, Z - z)
    k.box(0, (y + Y) / 2, (z + Z) / 2, wide, 0.03, d + 0.02, sheeting, Math.atan2(y - Y, Z - z) + Math.PI)
  })
  for (const x of [-wide / 2 + 0.12, wide / 2 - 0.12]) {
    k.box(x, 1.0, 0.62, 0.08, 2.1, 0.08, steel)
    k.rod(x, 2.02, 0.6, x, 2.1, -1, 0.04, steel, 6)
  }
}

export default {
  ribbon() {},
  *paint(k) {
    layRoad(k, road)
    yield* layPavement(k, { kerb: westKerb, back: westBack, yaw: 0, finish: 'tar' })
    noWaiting(k, westKerb.slice(0, 5))
    yield
    for (const [outline, finish] of [
      [yard, concrete],
      [bays, concrete],
      [north, tarmac],
      [northBay, concrete],
      [court, blocks],
    ] as const) {
      tiled(k, outline, outline === court ? -0.013 : -0.004, finish)
      yield
    }
    for (const outline of slabs) pave(k, outline, 0.006, paving)
    // Joints between the bays
    terrain(k, () => {
      for (let x = 1807; x < 1823; x += 2.4) k.box(x, 0.0, 55.8, 0.1, 0.012, 4.7, 'stock:#8d7467')
      for (let x = 1808.8; x < 1826; x += 2.4) k.box(x, 0.0, 45.6, 0.1, 0.012, 3.8, 'stock:#8d7467')
      for (let z = 24.4; z < 41; z += 2.4) k.box(1803.2, 0.0, z, 5.8, 0.012, 0.1, 'stock:#8d7467')
      k.box(1804.62, 0.0, 53.4, 0.14, 0.02, 9.6, 'portland:#c9c3b6')
    })
    yield
    for (const [name, line, depth, height] of hedges) {
      hedge(k, line, height, depth, name.startsWith('railway') ? '#86a34e' : '#5d7f42')
      yield
    }
    for (const [x, z, size] of shrubs) shrub(k, x, z, size, size > 1 ? '#5a7a40' : '#688a48')
    yield
    parked(k, cars)
    yield
    wheeledBins(k, bins)
    yield
    for (const [at, yaw] of lamps) column(k, at, yaw, 6)
    for (const [[x, z], yaw] of shelters)
      terrain(k, () => k.at(x, 0, z, yaw, () => rigid(k, k.ground(0, 0), () => shelter(k))))
    bikes(k, cycles)
    yield
    for (const [id, ...at] of ends) front(k, id, (plan) => at.forEach((end) => corner(k, plan, end)))
    yield
    for (const [i, row] of [...rows, ...others].entries()) {
      for (const id of row)
        front(k, id, (plan) => {
          porches(k, plan)
          doors(k, plan)
          gables(k, plan)
          const { wide, depth, ridge } = plan
          if (i < rows.length)
            k.rod(-0.05, ridge + 0.02, -depth, wide + 0.05, ridge + 0.02, -depth, 0.1, '#a59a7c', 6)
        })
      yield
    }
  },
} satisfies Place
