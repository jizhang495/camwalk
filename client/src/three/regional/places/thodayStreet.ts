import type { Vec2 } from '../../../geo'
import { region } from '../../../geo/region'
import { rigid, terrain, type Kit } from '../../kit'
import { foliage, leafyShrub } from '../../plants'
import { length, yawOf } from '../../streetPlan'
import { broadTree } from '../castleEndTrees'
import { homePlans, toWorld } from '../homePlan'
import { kerbside, type Kerbside } from '../kerbside'
import { parkedCar, streetParking } from '../parking'
import type { Place } from '../placePainters'
import { roadSection } from '../roadSection'
import { strip } from '../ruralParts'
import {
  bays,
  beds,
  bollards,
  cars,
  east,
  gates,
  kerbAt,
  lines,
  on,
  onto,
  signs,
  tree,
  west,
  type Edge,
} from './plans/thodayStreet'

// The surface of Thoday Street north of St Philip's Road and what stands on it.
// Photographs:
// - planted island with a kerb and a tree in front of 63, no-entry sign on a grey
//   post, double yellow lines round it, bollards with red bands:
//   https://www.geograph.org.uk/photo/5688452 (22 February 2018)
// - low shrubs in such an island and round signs at the corner of 39, by night:
//   https://www.geograph.org.uk/photo/4956311 (19 February 2016)
// - tarmac pavements and cars half on them inside white marks, south of the crossing:
//   https://www.geograph.org.uk/photo/6499520
// Estimated: the ends of bays and yellow lines, which bays are taken, and the boards
// that close the gaps between the homes.
const way = 'w3959590'
const yellow = 'marking:#cbb057',
  pale = 'marking:#d3d1c8',
  black = 'enamel:#1e2122',
  steel = 'metal:#8d9292'

/** Dropped kerbs in front of the drives beside the semis, read from the gates of their gardens. */
let dropped: Record<'west' | 'east', Vec2[]> | undefined
function drives() {
  if (dropped) return dropped
  dropped = { west: [], east: [] }
  const [x, z] = on(60, 0).at
  for (const p of homePlans.near({ west: x - 34, east: x + 34, north: z - 62, south: z + 62 })) {
    if (p.way.id !== way) continue
    // The front of the garden, where the path of the home starts.
    const front = p.garden?.path?.[0][1]
    if (front === undefined) continue
    for (const [a, b] of p.garden!.gates) {
      if (b - a < 1.9) continue
      const [q, r] = [a, b].map((u) => station(toWorld(p.frame, [u, front])))
      if (!q || !r) continue
      dropped[q.r > 0 ? 'west' : 'east'].push([Math.min(q.s, r.s), Math.max(q.s, r.s)])
    }
  }
  return dropped
}
/** Place along the street and beside it of a point on the map. */
function station([x, z]: Vec2) {
  let best: { s: number; r: number } | undefined
  let start = 0
  const { points } = region.roads.find((f) => f.id === way)!
  points.slice(1).forEach(([u, v], i) => {
    const [a, b] = points[i],
      d = Math.hypot(u - a, v - b),
      [dx, dz] = [(u - a) / d, (v - b) / d]
    const t = Math.max(0, Math.min(d, (x - a) * dx + (z - b) * dz)),
      [ox, oz] = [x - a - dx * t, z - b - dz * t],
      r = Math.hypot(ox, oz) * Math.sign(dx * oz - dz * ox)
    if (!best || Math.abs(r) < Math.abs(best.r)) best = { s: start + t, r }
    start += d
  })
  return best
}
const side = (edge: Edge, drives: Vec2[]): Kerbside => ({
  line: edge.map(([s, kerb, back]) => [s, kerb, kerb, back]),
  // Fairfax Road and St Philip's Road leave no kerb.
  open: [
    [0, 5],
    [349, 354],
  ],
  drives,
})

/** Strips along one side, `inset` metres into the road from the kerb, in whatever pieces its line has. */
function along(
  k: Kit,
  which: -1 | 1,
  from: number,
  to: number,
  inset: number,
  wide: number,
  finish: string,
  y = -0.003
) {
  const edge = which > 0 ? west : east
  const f = region.roads.find((road) => road.id === way)!
  let start = 0
  for (let i = 0; i < f.points.length - 1; i++) {
    const section = roadSection(f, i),
      end = start + section.d,
      [a, b] = [Math.max(from, start), Math.min(to, end)]
    const cuts = [a, ...edge.map((p) => p[0]).filter((s) => s > a && s < b), b]
    if (b > a)
      cuts.slice(1).forEach((q, j) => {
        const p = cuts[j],
          t = (p - start) / section.d,
          u = (q - start) / section.d
        const at = (out: number): Vec2 => [which * (kerbAt(edge, p) - out), which * (kerbAt(edge, q) - out)]
        strip(k, section, at(inset - wide / 2), at(inset + wide / 2), finish, y, t, u)
      })
    start = end
  }
}
/** Height of the pavement over the ground, as in kerbside.ts. */
const pavement = (r: number) => (r < 2.95 ? 0.018 : 0.03 + (0.036 * (r - 2.95)) / 1.48)

/** Upright boards from one map point to another. */
function planks(k: Kit, a: Vec2, b: Vec2, high: number, tints: string[]) {
  const w = length(a, b),
    n = Math.max(2, Math.round(w / 0.15))
  k.at(a[0], 0, a[1], yawOf(a, b), () => {
    for (let i = 0; i < n; i++)
      k.box(
        ((i + 0.5) * w) / n,
        high / 2 - 0.03,
        i % 2 ? 0.012 : 0,
        w / n + 0.01,
        high - (i % 3) * 0.008,
        0.022,
        tints[(i * 5 + (i >> 2)) % tints.length]
      )
  })
}
const boards = [
  ['#6b5a49', '#63533f', '#735f4b'],
  ['#3d4a41', '#384439', '#424f45'],
  ['#5d4436', '#553d31', '#654b3b'],
]

/** Kerbed bed with low shrubs. */
function planter(k: Kit, { s: [s0, s1], r: [r0, r1] }: (typeof beds)[number]) {
  const corners = [on(s0, r0).at, on(s1, r0).at, on(s1, r1).at, on(s0, r1).at]
  terrain(k, () => {
    k.convexGround(corners, 0.13, 'soil:#6a5a49')
    corners.forEach((a, i) => {
      const b = corners[(i + 1) % 4],
        w = length(a, b)
      k.at(a[0], 0, a[1], yawOf(a, b), () => {
        const n = Math.round(w / 0.9)
        for (let j = 0; j < n; j++)
          k.box(((j + 0.5) * w) / n, 0.08, 0, w / n - 0.012, 0.2, 0.14, j % 2 ? '#a7a299' : '#9e998f')
      })
    })
  })
  const green = foliage('#5d7a3a'),
    dark = foliage('#46613a')
  let i = 0
  for (let s = s0 + 0.5; s < s1 - 0.3; s += 0.78)
    for (const r of [r0 + 0.42, r1 - 0.42]) {
      const [x, z] = on(s, r).at
      rigid(k, k.ground(x, z), () =>
        leafyShrub(k, [x, 0.1, z], 0.98, 0.52 + ((i * 7) % 5) * 0.06, i % 3 ? green : dark, {
          size: 0.27,
          cards: 52,
          seed: i * 1.3,
        })
      )
      i++
    }
}

function posts(k: Kit) {
  for (const [x, z] of bollards)
    rigid(k, k.ground(x, z), () =>
      k.at(x, 0, z, 0, () => {
        k.cyl(0, 0.36, 0, 0.082, 0.1, 0.84, black, 10)
        k.cyl(0, 0.84, 0, 0.084, 0.084, 0.13, '#b8322c', 10)
        k.cyl(0, 0.94, 0, 0.1, 0.1, 0.09, black, 10)
        k.cyl(0, 1.0, 0, 0.055, 0.095, 0.05, black, 10)
      })
    )
  // No entry from the crossing. The discs face St Philip's Road.
  const turn = yawOf(on(346, 0).at, on(347, 0).at) + Math.PI / 2
  for (const [x, z] of signs)
    rigid(k, k.ground(x, z), () =>
      k.at(x, 0, z, turn, () => {
        k.cyl(0, 1.35, 0, 0.038, 0.038, 2.75, steel, 8)
        k.box(0, 2.42, 0.045, 0.66, 0.66, 0.012, '#eceded')
        k.cyl(0, 2.42, 0.054, 0.3, 0.3, 0.008, '#c0262b', 24, Math.PI / 2)
        k.box(0, 2.42, 0.062, 0.46, 0.1, 0.006, '#f3f4f4')
      })
    )
}

const place: Place = {
  ribbon(k, f, index, section) {
    kerbside(k, f, index, section, 1, side(west, drives().west))
    kerbside(k, f, index, section, -1, side(east, drives().east))
    streetParking(k, f.id, index)
  },
  *paint(k) {
    terrain(k, () => {
      for (const [which, from, to] of lines)
        for (const inset of [0.2, 0.33]) along(k, which, from, to, inset, 0.05, yellow)
      for (const [which, from, to] of bays) {
        const over = which > 0 ? onto.west : onto.east
        for (let s = from; s < to - 0.5; s += 2) {
          along(k, which, s, s + 0.95, 2.05 - over, 0.07, pale)
          // The inner edge of each bay is marked on the pavement.
          const r = kerbAt(which > 0 ? west : east, s) + over + 0.12
          along(k, which, s + 0.2, s + 0.75, -over - 0.12, 0.06, pale, pavement(r) + 0.004)
        }
      }
    })
    yield
    for (const car of cars) {
      terrain(k, () => parkedCar(k, car))
      yield
    }
    for (const bed of beds) planter(k, bed)
    broadTree(k, {
      ...tree,
      clear: 2.6,
      limbs: 15,
      sprays: 48,
      size: 0.8,
      tints: ['#6f8a48', '#5f7a3e', '#7c9652', '#557038'],
      bark: '#75695a',
    })
    posts(k)
    yield
    terrain(k, () =>
      gates.forEach(([, from, to, high], i) =>
        planks(k, on(...from).at, on(...to).at, high, boards[i % boards.length])
      )
    )
  },
}
export default place
