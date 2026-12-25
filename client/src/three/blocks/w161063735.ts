import type { Feature, Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { foundationLevel } from '../foundations'
import { foliage, leafyShrub } from '../plants'
import { length, yawOf } from '../streetPlan'
import { passageLamp, passagePlaster, passageRoom, type Room } from '../regional/jesusPassage'
import { passages } from '../regional/jesusPassagePlan'
import {
  brickPlinth,
  passage,
  rangeBrown,
  rangeGault,
  rangeStack,
  rangeWall,
  sillString,
  squareDoor,
  squareHole,
  wayDeep,
  wayHole,
  type Bay,
  type Way,
} from '../regional/jesusRange'
import {
  archLine,
  collegeShift,
  copingTop,
  courtEdge,
  courtLight,
  courtHole,
  courtLead,
  courtParapet,
  courtPipe,
  courtQuoins,
  courtRoof,
  courtStack,
  courtStone,
  courtWorn,
  haunches,
  level,
  lift,
  moulding,
  overhead,
  parapetString,
  plinthCourse,
  wall,
  type CourtLight,
  type Hole,
} from '../regional/jesusWork'
import { walkHeight } from '../walkHeight'
import type { BuildingDetail } from './types'

// East range of Cloister Court and Pump Court, Jesus College, 69 m long and
// built in three parts. The dormitory of the priory at the south end was cased
// in brown brick about 1500. James Webster added 22 m in grey gault in 1822.
// The brown bays beyond the northern passage are of the 20th century.
// https://cambridge2000.com/cambridge2000/html/0003/P3190306.html (2000, Pump Court side)
// https://cambridge2000.com/cambridge2000/html/0009/P9172544.html (2000, over the cloister)
// https://www.geograph.org.uk/photo/1057669 (6 October 2002, Chapel Court side)
// https://www.geograph.org.uk/photo/4261737 (28 August 2009, over the cloister walk)
// https://commons.wikimedia.org/wiki/File:Jesus_College,_Cambridge,_England-LCCN2002696456.jpg (1890s, stacks)
// https://www.british-history.ac.uk/rchme/cambs/pp81-98
// Bays are placed by map Z. The mapped paths fix both passages. Perspective
// leaves about half a metre of doubt on the others.
const brown = rangeBrown,
  newBrown = 'stock:#d9d3c1',
  crestOld = 'stock:#e2dcc4'
/** Joints between the three parts, by map Z. */
const joints = [-607.4, -630.1]

type Part = { from: number; to: number; brick: string; crest: string; plinth: number; dark: string }
const ground: Vec2 = [1.1, 1.5],
  first: Vec2 = [4.2, 1.62],
  top: Vec2 = [7.42, 1.5],
  panes: [number, number] = [3, 5]
/** Strings at the feet of the upper windows. */
const strings = [4.12, 7.32]
const archway: Omit<Way, 'x'> = { half: 1.12, spring: 2.02, rise: 0.62 }
/** Both passages behind their arches. */
const room: Room = { half: 1.42, high: 2.95, wall: passagePlaster }

type Side = {
  ground: number[]
  first: number[]
  top: number[]
  /** Windows of a single light. */
  slim?: { first?: number[]; top?: number[] }
  /** Tall transomed windows of the Combination Room. */
  tall?: number[]
  ways: number[]
  doors?: number[]
  pipes: number[]
  /** Nothing below this level, where the cloister roof hides the wall. */
  plain?: [from: number, to: number]
}

/** One long wall in its three bricks. `at` turns map Z into metres along it. */
function front(k: Kit, site: Feature, a: Vec2, b: Vec2, o: Side, at: (z: number) => number): number[] {
  let levels: number[] = []
  courtEdge(k, site, a, b, (w, base, step) => {
    const inside = (z: number, l: number, r: number) => at(z) > l && at(z) <= r
    const cuts = [-570, ...joints, -640].map((z) => Math.max(0, Math.min(w, at(z)))).sort((p, q) => p - q)
    const north = at(-640) < at(-570)
    for (let i = 0; i < 3; i++) {
      const [l, r] = [cuts[i], cuts[i + 1]],
        n = north ? 2 - i : i,
        part: Part = [
          { from: l, to: r, brick: brown, crest: crestOld, plinth: 0.82, dark: '' },
          { from: l, to: r, brick: rangeGault, crest: rangeGault, plinth: 0.98, dark: 'stock:#b3b9b1' },
          { from: l, to: r, brick: newBrown, crest: newBrown, plinth: 0.98, dark: 'stock:#aca797' },
        ][n]
      const row = (zs: number[], [sill, h]: Vec2, more: Partial<CourtLight> = {}): Bay[] =>
        zs.filter((z) => inside(z, l, r)).map((z) => ({ x: at(z) - l, sill, h, panes, ...more }))
      const slim = { lights: 1, w: 0.5 }
      const low = row(o.ground, ground),
        mid = [...row(o.first, first), ...row(o.slim?.first ?? [], first, slim)],
        high = [...row(o.top, top, { arch: true }), ...row(o.slim?.top ?? [], top, { arch: true, ...slim })],
        tall = row(o.tall ?? [], [3.55, 2.62], { w: 1.24, transoms: [1.22], panes: [3, 7] })
      const ways = o.ways.filter((z) => inside(z, l, r)).map((z): Way => ({ x: at(z) - l, ...archway })),
        doors = (o.doors ?? []).filter((z) => inside(z, l, r)).map((z) => at(z) - l)
      const holes: Hole[] = [
        ...ways.map((v) => wayHole(v, base, step(l + v.x))),
        ...doors.map((x) => squareHole(x, base, step(l + x))),
      ]
      k.at(l, 0, 0, 0, () => {
        const run = r - l
        rangeWall(
          k,
          run,
          base,
          level(run, parapetString),
          part.brick,
          [...low, ...mid, ...high, ...tall],
          holes
        )
        for (const v of ways) passage(k, v, base, step(l + v.x), part.brick, room)
        for (const x of doors) squareDoor(k, x, base, step(l + x))
        const gaps = [
          ...ways.map((v): Vec2 => [v.x - 1.55, v.x + 1.55]),
          ...doors.map((x): Vec2 => [x - 0.79, x + 0.79]),
        ]
        const hidden = o.plain ? o.plain.map((z) => at(z) - l).sort((p, q) => p - q) : [0, 0]
        if (hidden[1] > 0 && hidden[0] < run) gaps.push([Math.max(0, hidden[0]), Math.min(run, hidden[1])])
        gaps.sort((p, q) => p[0] - q[0])
        if (n) brickPlinth(k, run, base, gaps, part.plinth, part.dark)
        else plinthCourse(k, run, base, gaps, part.plinth)
        sillString(k, run, strings[0], [...mid, ...tall])
        sillString(k, run, strings[1], high)
        courtParapet(k, run, { brick: part.crest })
      })
    }
    levels = o.ways.map((z) => step(at(z)))
    // Long and short stones mark the end of the old range and the outer corner.
    for (const z of [joints[0], -640])
      courtQuoins(k, Math.max(0, Math.min(w, at(z))), north ? 1 : -1, 0.95, copingTop - 0.14)
    for (const z of o.pipes) courtPipe(k, at(z), o.plain && z > Math.min(...o.plain) ? 3.9 : base)
  })
  return levels
}

const clunch = (k: Kit, l: number, r: number, low: number, high: number) =>
  k.box((l + r) / 2, (low + high) / 2, 0.012, r - l, high - low, 0.04, 'portland:#ddd4c0')

/** A small light set across the corner on an arch, where the Hall meets the range. */
function squinch(k: Kit, x: number, z: number) {
  const leg = 1.35,
    a: Vec2 = [x - leg, z],
    b: Vec2 = [x, z + leg],
    w = length(a, b),
    foot = 6.95
  k.at(a[0], 0, a[1], yawOf(a, b), () => {
    const arch = { half: w / 2 - 0.14, spring: foot - 0.8, rise: 0.66 },
      light: CourtLight = {
        x: w / 2,
        sill: 7.6,
        h: 0.85,
        w: 0.42,
        lights: 1,
        arch: true,
        hood: 'none',
        panes: [2, 3],
        jamb: 0.14,
      },
      line = (g: number) => archLine(arch, arch.spring, g, 4)
    wall(k, w, foot, level(w, 9.3), brown, [courtHole(light)])
    courtLight(k, light, brown)
    k.at(w / 2, 0, 0, 0, () => moulding(k, [line(0.13), line(0.05), line(0)], [0.03, 0.03, -0.25], courtStone))
    haunches(k, w / 2, line(0.13), foot, brown)
    k.box(w / 2, 9.33, -0.1, w + 0.08, 0.1, 0.5, courtWorn, 0.5)
  })
  k.tri(lift(a, 9.42), lift(b, 9.42), [x, 9.75, z], courtLead)
}

/** Evergreens along the foot of the wall in Chapel Court. */
function shrubs(k: Kit, site: Feature, x: number) {
  const tints = ['#4d6433', '#5d7440', '#3f562f', '#75813f', '#6a6f3c', '#56703b']
  const plants: [z: number, w: number, h: number][] = [
    [-577.8, 1.9, 1.3],
    [-579.4, 2.3, 1.15],
    [-581.1, 2.5, 1.6],
    [-582.9, 2.2, 1.1],
    [-584.6, 2.4, 1.2],
    [-586.4, 2, 1],
    [-588.6, 2, 1.4],
    [-590.4, 2.3, 2.6],
    [-592.1, 2.4, 2.8],
    [-593.8, 2.3, 2.7],
    [-595.6, 2, 1.4],
    [-597.3, 2.1, 1.1],
    [-599.3, 2.4, 1.9],
    [-601.2, 2, 1.1],
    [-603, 2.6, 1.7],
    [-605.1, 2.5, 1.9],
    [-607.2, 2.2, 1.3],
  ]
  plants.forEach(([z, w, h], i) => {
    const u = x + 0.3 + w / 2,
      floor = k.scope === 'building' ? 0 : walkHeight(u, z) - foundationLevel(site)
    leafyShrub(k, [u, floor - 0.02, z], w, h, foliage(tints[(i * 5) % 6]), {
      seed: i * 3 + 1,
      size: 0.3 + 0.05 * h,
    })
  })
}

export default {
  id: 'w161063735',
  name: 'Pump Court, Jesus College',
  partOf: 'w161063724',
  view: [428.5, -622, 448.8, -612, 6],
  wall: brown,
  mass: (k, site) => {
    const [se, ne, nw, sw] = site.points
    // Towards Chapel Court, from the chapel on the left.
    const east = front(
      k,
      site,
      se,
      ne,
      {
        ground: [
          -571.7, -579.1, -582.7, -586.3, -589.6, -597, -600, -603.4, -606, -610.1, -614.1, -618.2, -622.3,
          -626.4, -636.4,
        ],
        first: [
          -571.7, -575.1, -579.1, -582.7, -586.3, -600, -603.4, -606, -610.1, -614.1, -618.2, -622.3, -626.4,
          -632.1, -636.4,
        ],
        top: [
          -571.7, -575.1, -579.1, -582.7, -586.3, -591.7, -594.6, -600, -603.4, -606, -610.1, -614.1, -618.2,
          -622.3, -626.4, -632.1, -636.4,
        ],
        slim: { top: [-589.4, -597.1] },
        tall: [-591.7, -594.6],
        ways: [-575.1, -632.1],
        pipes: [-573.3, -581, -587.95, -595.8, -601.7, -608.1, -616.2, -624.4],
      },
      (z) => se[1] - z
    )
    // Towards Pump Court and the cloister, from the north end on the left.
    const [pump, walk] = front(
      k,
      site,
      nw,
      sw,
      {
        ground: [-636.4, -626.4, -622.3, -614.1, -610.1, -604.6, -599.6, -572],
        first: [-636.4, -632.2, -626.4, -622.3, -618.2, -614.1, -610.1, -603.7, -599.9, -583.2, -579.8, -571.9],
        top: [
          -636.4, -632.2, -626.4, -622.3, -618.2, -614.1, -610.1, -603.7, -599.9, -582.6, -579, -575.4, -571.9,
        ],
        slim: { first: [-576.6, -575.1] },
        ways: [-632.2, -575.1],
        doors: [-618.2, -602.1],
        pipes: [-624.4, -612.1, -601, -575.85],
        plain: [-588, -570],
      },
      (z) => z - nw[1]
    )
    const shift = collegeShift(site),
      { chapel, north } = passages
    passageRoom(k, chapel, shift, [wayDeep, wayDeep], room, [east[0], walk])
    passageRoom(k, north, shift, [wayDeep, wayDeep], room, [east[1], pump])
    overhead(k, site, () => {
      for (const way of [chapel, north]) passageLamp(k, way, room.high - 0.05)
      // The north wall of the passage beside the chapel is timber-framed, of about 1500.
      const z = chapel.from[1] - room.half + 0.05,
        oak = 'matte:#4a3c2f'
      for (let i = 0; i < 12; i++)
        k.box(449.2 + 0.7 * i, (east[0] + room.high) / 2, z, 0.17, room.high - east[0], 0.09, oak)
      for (const y of [east[0] + 0.14, 1.5]) k.box(453.05, y, z, 7.9, 0.2, 0.1, oak)
    })
    courtEdge(k, site, nw, sw, (_w, base) => {
      // Small loop beside the joint of 1822.
      const loop = -606.4 - nw[1]
      k.box(loop, 7.75, -0.01, 0.42, 0.52, 0.09, courtStone)
      k.box(loop, 7.72, 0.04, 0.14, 0.28, 0.01, '#23282b')
      // Carved shield over the northern passage.
      const x = -632.2 - nw[1]
      k.box(x, 3.62, 0, 1.02, 0.82, 0.14, courtStone)
      k.box(x, 3.62, 0.055, 0.8, 0.62, 0.05, courtWorn)
      k.box(x, 3.64, 0.09, 0.4, 0.42, 0.05, courtStone)
      k.box(x, 3.42, 0.09, 0.24, 0.2, 0.05, courtStone, 0, 0, Math.PI / 4)
      // The wall of the priory under the walk is pale clunch, with a passage and a window.
      const cut = [-588, -576.7, -573.5, -572.9, -571.1, -570.25].map((z) => z - nw[1])
      for (let i = 0; i < 6; i += 2) clunch(k, cut[i], cut[i + 1], base, 3.55)
      clunch(k, cut[1], cut[2], 3.1, 3.55)
      clunch(k, cut[3], cut[4], base, 0.9)
      clunch(k, cut[3], cut[4], 3.0, 3.55)
    })
    // North end, over the roof of the offices.
    courtEdge(k, site, ne, nw, (w, base) => {
      wall(k, w, base, level(w, parapetString), newBrown)
      courtParapet(k, w, {
        brick: newBrown,
        top: [
          [0, copingTop],
          [w / 2, copingTop + 0.75],
          [w, copingTop],
        ],
        ends: [0.05, 0.05],
      })
      courtQuoins(k, 0, 1, 7, copingTop - 0.14)
      courtQuoins(k, w, -1, 7, copingTop - 0.14)
    })
    overhead(k, site, () => {
      courtRoof(k, [se, ne, nw, sw], 11.45, { eave: 10.15 })
      // Red stacks along the ridge. The one by the chapel is slimmer.
      for (const [z, size, crown] of [
        [-572.6, 0.86, 13.6],
        [-583, 1.15, 14.3],
        [-596.6, 1.15, 14.3],
        [-609.6, 1.15, 14.5],
        [-630, 1.15, 14.3],
        [-638, 1.0, 14.2],
      ]) {
        const x = se[0] + ((ne[0] - se[0]) * (z - se[1])) / (ne[1] - se[1]) - 4.65
        courtStack(k, x, z, 10.4, crown, { size, pots: size < 0.9 ? 2 : 4, tint: rangeStack })
      }
      squinch(k, 448.45, -587.95)
    })
    shrubs(k, site, 457.7)
    return true
  },
} satisfies BuildingDetail
