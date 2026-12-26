import type { Vec2 } from '../../geo'
import { foundationLevel, wallProfile } from '../foundations'
import { terrain, type Kit } from '../kit'
import {
  batemanId,
  corner,
  courtPlan,
  depth,
  gateway,
  laneDoor,
  piers,
  porch,
  reach,
  shop,
  stair,
  step,
  streetDoors,
  undercroft,
  type Court,
  type Range,
} from '../regional/batemanPlan'
import {
  black,
  board,
  boards,
  braces,
  brickwork,
  buff,
  doorway,
  envelope,
  eye,
  office,
  onEnd,
  oriel,
  pane,
  rafter,
  red,
  sides,
  sillStone,
  slate,
  slot,
  strut,
  type Gap,
  type Plane,
} from '../regional/batemanParts'
import { footway } from '../regional/bridgeLaneParts'
import { tiled } from '../regional/hillsRoadStreet'
import { strip as band } from '../regional/madingleyRoad'
import { paveWay } from '../regional/quaysideParts'
import { pitch, plate, rect, type Point } from '../regional/magdaleneRiver'
import { along, strip } from '../regional/wallFrame'
import type { BuildingDetail } from './types'

// Bishop Bateman Court, Trinity Hall, by Cambridge Design, 1980 to 1982: buff brick with black timber
// oriels, tall slots and round windows, on brick piers along Thompson's Lane.
// https://cambridge2000.com/cambridge2000/html/0009/P9262624.html (26 September 2000)
// https://www.geograph.org.uk/photo/748132 and /748146 (22 March 2008)
// https://www.geograph.org.uk/photo/4368661 (20 February 2015)
// https://www.geograph.org.uk/photo/6297012 (15 October 2019)
// https://www.geograph.org.uk/photo/6615540 (24 September 2020)
//
// The round timber structure on the corner was taken down in March 2026 for a lift, as Cambridge 2000
// reports. No dated picture of its replacement was found, so `roundCorner` keeps the corner as last
// photographed on 15 October 2019. Remove that one call when the new corner is documented.
//
// Eaves, ridges and stacks follow the 2022 height survey. The court side, the yard and the low store
// at the east end were not photographed closely and are estimates.
const eaves = 8.35,
  rise = 0.52,
  ridge = 6.3,
  low = 5.6,
  court = 5.15,
  over = 0.8
const peak = eaves + rise * ridge
// Across both ranges: up to the ridge, a gentle slope behind it, then a steep one to the court.
const front: Plane = [eaves, 0, rise],
  behind: Plane = [peak + 0.535 * ridge, 0, -0.535],
  steep = (court - (peak - 0.535 * 2.2)) / (depth - 8.5),
  back: Plane = [court - steep * depth, 0, steep]
/** Where a dormer or a stack meets the steep slope: depth at a height. */
const inSlope = (y: number) => (y - back[0]) / back[2]

const model: BuildingDetail = {
  id: batemanId,
  name: 'Bishop Bateman Court',
  view: [48.2, -713.4, 53.4, -704.3, 4.6],
  wall: buff,
  roof: slate,
  eaves,
  mass(k, site) {
    const plan = courtPlan(site)
    if (!plan) return false
    const { lane, street } = plan,
      p = site.points
    const foot = (a: Vec2, b: Vec2) =>
      k.scope === 'building' ? -0.12 : wallProfile(a, b, foundationLevel(site), -0.12).base
    laneFront(k, lane, foot)
    streetFront(k, street, foot)
    roofs(k, plan)
    gable(k, lane, foot(lane.at(lane.end, 0), p[0]))
    eastEnd(k, street, p, foot)
    courtSide(k, plan, p, foot)
    roundCorner(k, plan)
    return true
  },
}
export default model
type Foot = (a: Vec2, b: Vec2) => number

// Upper floors are the same in both fronts. S is measured from the outer corner beside the round end.
const first = 3.35,
  second = 5.98
const both = (make: (y: number, i: number) => Gap) => [first, second].map(make)
const narrow = (x: number) => both((y, i) => slot(x, y, 0.4, 1.6, 0.15, i === 1))
const wide = (x: number) => both((y) => slot(x, y - 0.16, 0.92, 1.92, 0.48))
const start = [3.05, 3.92, 9.2, 10.1]

/** Brick courses on end over the ground-floor openings, and the pipes at the corners. */
function trim(k: Kit, spans: Vec2[]) {
  for (const [l, r, y = 2.02] of spans as [number, number, number?][])
    onEnd(k, Math.min(l, r), Math.max(l, r), y)
}
const cornerPipe = (k: Kit, x: number, top: number) => {
  k.cyl(x, top / 2, 0.08, 0.05, 0.05, top, black, 7)
  for (let y = 0.6; y < top; y += 1.8) k.cyl(x, y, 0.08, 0.066, 0.066, 0.07, black, 7)
}

/**
 * Flags, a stone kerb and double yellow lines along the lane front. The mapped carriageway runs up to
 * the wall, so they lie on its edge, like those on the west side in `bridgeLaneStreet.ts`.
 */
function pavement(k: Kit, lane: Range) {
  if (k.scope === 'building') return
  const wide = 1.25,
    line = (d: number) => [lane.at(corner + 0.3, -d), lane.at(lane.end + 0.4, -d)],
    [a, b] = line(0),
    [c, d] = line(wide),
    long = Math.hypot(b[0] - a[0], b[1] - a[1])
  tiled(k, [a, c, d, b], -0.003, 'flags:#c4bdb0', [(b[0] - a[0]) / long, (b[1] - a[1]) / long])
  terrain(k, () => {
    band(k, line(wide), -0.06, 0.06, -0.001, -0.001, 'stone:#a7a298')
    for (const r of [0.22, 0.36]) band(k, line(wide + r), -0.03, 0.03, 0.001, 0.001, 'marking:#d7b653')
  })
}
function laneFront(k: Kit, lane: Range, foot: Foot) {
  const [a, b] = [lane.at(corner, 0), lane.at(lane.end, 0)],
    base = foot(a, b)
  pavement(k, lane)
  // X is S here. The front runs from the round corner on the left to the gable on the right.
  along(k, a, b, (w) => {
    const at = (q: number) => q - corner,
      { from, clear, pier, deep } = undercroft
    const gaps = [
      ...start.flatMap(narrow),
      ...[5.93, 7.35, 17.7].flatMap(wide),
      ...[20.1, 21.25].flatMap(narrow),
      eye(14.95, first + 0.75, 0.5),
      eye(14.95, second + 0.75, 0.5),
      office(1.85, 1.8),
      office(5.05, 1.9),
      office(8.35, 1.9),
      doorway(laneDoor.s, laneDoor.w, 2.35, laneDoor.deep),
    ]
    const stands = [...piers.map(([l, r]): Vec2 => [at(l), at(r)]), [w - 0.7, w] as Vec2]
    const outline: Vec2[] = [
      [0, base],
      [at(from), base],
    ]
    for (const [l, r] of stands)
      outline.push(
        ...([
          [outline.at(-1)![0], clear],
          [l, clear],
          [l, base],
          [r, base],
        ] as Vec2[])
      )
    outline.push([w, 8.15], [2, 8.15], [0, 8.03])
    brickwork(k, outline, gaps)
    trim(k, [
      [0.95, 2.75],
      [4.1, 6],
      [7.4, 9.3],
      [10.95, 12.25, 2.35] as unknown as Vec2,
      [at(from), w, clear] as unknown as Vec2,
    ])
    oriel(k, 1.3)
    oriel(k, 12.6)
    oriel(k, 23.7)
    cornerPipe(k, w - 0.1, 7.9)
    // Two small round vents near the first oriel are on the return. A notice plate hangs on each pier.
    for (const [l, r] of stands) {
      const x = (l + r) / 2
      k.box(x, 1.72, 0.012, 0.42, 0.13, 0.02, '#d9dad6')
      // Three hidden faces of each pier.
      k.at(l, 0, 0, -Math.PI / 2, () => plate(k, rect(-pier, base, 0, clear), [], buff))
      k.at(l, 0, -pier, Math.PI, () => plate(k, rect(l - r, base, 0, clear), [], buff))
      if (r < w - 0.1) k.at(r, 0, 0, Math.PI / 2, () => plate(k, rect(0, base, pier, clear), [], buff))
    }
    // Open floor behind the piers: brick back wall with a slatted black cycle store.
    const l = at(from),
      mid = (l + w) / 2,
      long = w - l
    k.at(0, 0, -deep, 0, () => {
      brickwork(k, rect(l, base, w, clear), [doorway(l + 1.1, 1.1, 2.15, 0.12)])
      k.box(l + 6.3, 1.12, 0.02, 7.2, 2.05, 0.04, 'matte:#121315')
      for (let i = 0; i <= 48; i++) k.box(l + 2.7 + i * 0.15, 1.12, 0.07, 0.055, 2.05, 0.05, black)
      for (const y of [0.25, 1.1, 2.05]) k.box(l + 6.3, y, 0.05, 7.26, 0.08, 0.05, black)
    })
    k.at(l, 0, 0, Math.PI / 2, () => plate(k, rect(0, base, deep, clear), [], buff))
    k.box(mid, clear + 0.03, -deep / 2 - 0.02, long, 0.05, deep - 0.06, 'matte:#54504a')
    footwayIn(k, l, w, deep)
  })
}
/** Flags under the first floor. */
function footwayIn(k: Kit, l: number, r: number, deep: number) {
  k.at(0, 0, -deep, 0, () => k.at(l, 0, 0, 0, () => footway(k, r - l, deep)))
}

function streetFront(k: Kit, street: Range, foot: Foot) {
  const [a, b] = [street.at(street.end, 0), street.at(corner, 0)],
    base = foot(a, b)
  along(k, a, b, (w) => {
    // Flags in the recesses and up to the brick.
    paveWay(k, 0, w, 0.2, 'flags:#c4bdb0', 1.3)
    // S runs from the round corner on the right to the low east end on the left.
    const at = (s: number) => w - s,
      drop = at(step - corner)
    const gate = gateway.s,
      half = gateway.w / 2,
      head = 2.95
    const arch: Vec2[] = [
      [at(gate) - half, 0],
      [at(gate) + half, 0],
      [at(gate) + half, head - 0.55],
      [at(gate) + half - 0.16, head - 0.16],
      [at(gate) + half - 0.55, head],
      [at(gate) - half + 0.55, head],
      [at(gate) - half + 0.16, head - 0.16],
      [at(gate) - half, head - 0.55],
    ]
    const gaps: Gap[] = [
      ...[...start, 22, 22.95].flatMap((s) => narrow(at(s))),
      ...[5.93, 7.35, 20.2].flatMap((s) => wide(at(s))),
      eye(at(17.6), first + 0.75, 0.5),
      eye(at(17.6), second + 0.75, 0.5),
      eye(at(18.5), 1.42, 0.3),
      ...[1.85, 5.05, 8.35, 21.4, 24.6].map((s) => office(at(s), s < 20 ? 1.9 : 1.7)),
      office(at(27.6), 1.15),
      ...streetDoors.map(({ s, w, deep }) => doorway(at(s), w, 2.35, deep)),
      doorway(at(gate + 3.3), 0.95, 2.15, 0.3),
      eye(at(gate + 3.4), 4.1, 0.44),
      slot(at(gate - 0.6), 3.7, 0.36, 1.05, 0.15),
      {
        ring: arch,
        deep: 1.7,
        fill(k) {
          // Dark way to the court with an iron gate across it.
          const x = at(gate)
          k.box(x, head / 2, -1.7, half * 2, head, 0.03, 'matte:#17181a')
          for (let i = 0; i <= 17; i++) k.box(x + (i / 17 - 0.5) * 2.5, 1.1, -1.5, 0.025, 2.1, 0.025, black)
          for (const y of [0.15, 1.15, 2.12]) k.box(x, y, -1.5, 2.56, 0.05, 0.04, black)
          k.box(x, 0.02, -0.85, half * 2, 0.04, 1.7, 'setts:#a9a49c')
        },
      },
    ]
    brickwork(
      k,
      [
        [0, base],
        [w, base],
        [w, 8.03],
        [w - 2, 8.15],
        [drop, 8.15],
        [drop, low - 0.1],
        [0, low - 0.1],
      ],
      gaps
    )
    trim(k, [
      ...[1.85, 5.05, 8.35].map((s): Vec2 => [at(s) - 0.95, at(s) + 0.95]),
      ...[21.4, 24.6].map((s): Vec2 => [at(s) - 0.85, at(s) + 0.85]),
      ...[11.6, 15.2].map((s) => [at(s) - 0.85, at(s) + 0.85, 2.35] as unknown as Vec2),
    ])
    oriel(k, at(1.3))
    oriel(k, at(12.6))
    oriel(k, at(24.72))
    cornerPipe(k, 0.12, low - 0.2)
    // Low eaves of the east end, then the brick return above its slope.
    k.box(drop / 2, low - 0.6, 0.38, drop, 0.12, 0.12, black)
    k.box(drop / 2, low - 0.62, 0.17, drop, 0.04, 0.34, rafter)
    k.at(drop, 0, 0, -Math.PI / 2, () => {
      const turn = (d: number): number => -d
      plate(
        k,
        [
          [turn(3.1), low + 1.56 * 3.1 - 0.25],
          [turn(0), low - 0.3],
          [turn(0), eaves - 0.04],
          [turn(3.1), eaves + rise * 3.1 - 0.03],
        ],
        [],
        buff
      )
      strip(
        k,
        [turn(3.05), eaves + rise * 3.05 + 0.02, 0.065],
        [turn(-over), eaves - rise * over + 0.02, 0.065],
        0.16,
        0.1,
        black
      )
    })
  })
}

/** The mitred roofs of both ranges, the slope over the low east end, eaves and stacks. */
function roofs(k: Kit, plan: Court) {
  const { lane, street, half } = plan
  const edge = depth + 0.35,
    mitre = (edge - reach) / Math.tan(half)
  const joint: Vec2[] = [
    [mitre, edge],
    [0, reach],
  ]
  const slopes = [front, behind, back]
  const fall = (low - 9.884) / -2.95
  for (const [range, end] of [
    [lane, lane.end + 0.1],
    [street, step],
  ] as [Range, number][]) {
    const place = (p: Vec2) => range.at(...p)
    const eave = -over
    envelope(k, [[0, eave], [end, eave], [end, edge], ...joint], slopes, place, slate)
    // Boards under the open eaves.
    pitch(
      k,
      (
        [
          [0, eave, 0.13],
          [end, eave, 0.13],
          [end, 0.02, 0.13],
          [0, 0.02, 0.13],
        ] as Point[]
      ).map(([q, d, t]): Point => {
        const [x, z] = place([q, d])
        return [x, eaves + rise * d - t, z]
      }),
      'matte:#4b3b31'
    )
    const flip = range === street
    const [a, b] = flip ? [range.at(end, 0), range.at(0, 0)] : [range.at(0, 0), range.at(end, 0)]
    along(k, a, b, (w) => {
      const n = Math.round(w / 0.46),
        lean = Math.atan(rise)
      for (let i = 0; i < n; i++) k.box(((i + 0.5) * w) / n, eaves - 0.38, 0.38, 0.075, 0.15, 0.9, rafter, lean)
      // Slate edge and a black gutter board.
      k.box(w / 2, eaves - rise * over - 0.06, over + 0.02, w, 0.2, 0.05, black)
    })
    const [c, d] = flip
      ? [range.at(mitre, edge), range.at(end, edge)]
      : [range.at(end, edge), range.at(mitre, edge)]
    along(k, c, d, (w) => k.box(w / 2, court - 0.52, 0.02, w, 0.1, 0.12, black))
  }
  const place = (p: Vec2) => street.at(...p),
    out = street.end + 0.35
  const hip = (9.884 - low) / 2.7
  envelope(
    k,
    [
      [step, -0.38],
      [out, -0.38],
      [out, edge],
      [step, edge],
    ],
    [
      front,
      behind,
      back,
      [low, 0, fall],
      [low + hip * street.end, -hip, 0],
      [9.884 + rise * (street.end - 2.7), -rise, 0],
    ],
    place,
    slate
  )
  // Lead over the break of the hipped end, and a rooflight in the steep slope.
  const lead = 'metal:#a8adaf'
  const corners = [
    [street.end - 2.7, 2.95],
    [street.end - 2.7, 8.95],
  ].map(([q, d]): Point => {
    const [x, z] = place([q, d])
    return [x, 9.9, z]
  })
  strip(k, corners[0], corners[1], 0.07, 0.16, lead)
  along(k, street.at(step + 4.4, 1.45), street.at(step + 3.2, 1.45), (w) => {
    k.box(w / 2, low + fall * 1.45 + 0.05, 0, w, 1.15, 0.07, 'metal:#83888a', -Math.atan(1 / fall))
    k.box(w / 2, low + fall * 1.45 + 0.07, 0.03, w - 0.16, 1, 0.07, pane, -Math.atan(1 / fall))
  })
  // Broad brick stacks on the ridges.
  const stacks: [Range, number, number, number, number, number][] = [
    [lane, 10.6, 6.3, 1.8, 0.95, 13],
    [street, 11.6, 6.2, 1.8, 0.95, 13],
    [street, step + 0.65, 6.1, 1.9, 1.2, 13],
    [street, 1.05, 7.4, 1.7, 2.6, 13.55],
  ]
  for (const [range, q, d, w, deep, top] of stacks) {
    const [a, b] = [range.at(q - w / 2, d), range.at(q + w / 2, d)]
    along(k, a, b, () => {
      k.box(w / 2, (top + 10) / 2, 0, w, top - 10, deep, buff)
      k.box(w / 2, top + 0.03, 0, w + 0.06, 0.07, deep + 0.06, 'stone:#7d7a72')
    })
  }
}

/** South gable towards WYNG Gardens, with its broad stack and a covered stair at the first floor. */
function gable(k: Kit, lane: Range, base: number) {
  const { deep, clear, pier } = undercroft
  along(k, lane.at(lane.end, 0), lane.at(lane.end, depth), (w) => {
    const top = (d: number) =>
      Math.min(eaves + rise * d, behind[0] + behind[2] * d, back[0] + back[2] * d) - 0.03
    const arched: Vec2[] = [
      [5.35, 8.95],
      [6.45, 8.95],
      ...Array.from({ length: 9 }, (_, i): Vec2 => {
        const a = (Math.PI * i) / 8
        return [5.9 + 0.55 * Math.cos(a), 9.55 + 0.5 * Math.sin(a)]
      }),
    ]
    brickwork(
      k,
      [
        [0, base],
        [pier, base],
        [pier, clear],
        [deep, clear],
        [deep, base],
        [w, base],
        [w, top(w)],
        [8.5, top(8.5)],
        [ridge, top(ridge)],
        [0, top(0)],
      ],
      [
        {
          ring: arched,
          deep: 0.16,
          fill(k) {
            k.box(5.9, 9.5, -0.16, 1.1, 1.12, 0.03, 'glass:#8e9ba6')
            for (const [y, h] of [
              [8.99, 0.08],
              [9.55, 0.06],
            ])
              k.box(5.9, y, -0.12, 1.08, h, 0.06, black)
            for (const s of sides) k.box(5.9 + s * 0.51, 9.3, -0.12, 0.08, 0.7, 0.06, black)
          },
        },
      ]
    )
    // Verge boards.
    for (const [c, d] of [
      [-over, ridge],
      [ridge, 8.5],
      [8.5, w + 0.3],
    ])
      strip(k, [c, top(c) + 0.02, 0.07], [d, top(d) + 0.02, 0.07], 0.13, 0.12, 'matte:#3a3733')
    // The stack rises in the plane of the gable.
    k.box(5.75, 12.05, -0.42, 3.1, 2.7, 0.84, buff)
    k.box(5.75, 13.43, -0.42, 3.16, 0.07, 0.9, 'stone:#7d7a72')
    // Covered stair: a brick cheek on the lane side, timber posts and a door under a slated gable.
    const { l, r, out } = porch,
      mid = (l + r) / 2,
      ridgeY = 5.75,
      eaveY = 2.85,
      slope = (ridgeY - eaveY) / (mid - l)
    const under = (x: number) => ridgeY - slope * Math.abs(x - mid) - 0.14
    plate(
      k,
      [
        [l, base],
        [4.9, base],
        [4.9, under(4.9)],
        [l, under(l)],
      ],
      [],
      buff,
      out
    )
    k.at(l, 0, 0, -Math.PI / 2, () => plate(k, rect(0, base, out, under(l)), [], buff))
    plate(
      k,
      [
        [4.9, base],
        [r, base],
        [r, under(r)],
        [r, 2.6],
        [4.9, 2.6],
      ],
      [],
      buff,
      out - 0.02
    )
    k.at(r, 0, out - 0.02, Math.PI / 2, () => plate(k, rect(0, base, out - 0.02, under(r)), [], buff))
    plate(
      k,
      [
        [4.9, 2.6],
        [r, 2.6],
        [r, under(r)],
        [mid, under(mid)],
        [4.9, under(4.9)],
      ],
      [],
      'matte:#6a4b36',
      0.35
    )
    k.box((4.9 + r) / 2, 2.62, out / 2, r - 4.9, 0.06, out - 0.06, 'matte:#6f675c')
    k.box(6.1, 3.68, 0.38, 1, 2.05, 0.05, 'matte:#7c3524')
    k.box(6.95, 3.68, 0.38, 0.6, 2.05, 0.05, pane)
    for (const x of [4.95, 5.55, 7.35, r - 0.06])
      k.box(x, (2.6 + under(x)) / 2, out - 0.06, 0.12, under(x) - 2.6, 0.12, 'matte:#8a6a4c')
    for (let i = 0; i < 24; i++) {
      const x = 5.05 + i * 0.182
      if (under(x) > 3.5) k.box(x, 3.1, out - 0.06, 0.035, 0.9, 0.035, 'matte:#8a6a4c')
    }
    k.box(6.9, 3.55, out - 0.06, 3.9, 0.07, 0.07, 'matte:#8a6a4c')
    for (const s of sides) {
      const e = mid + s * (mid - l + 0.35),
        y = ridgeY - slope * (mid - l + 0.35)
      pitch(
        k,
        [
          [e, y, out + 0.25],
          [mid, ridgeY, out + 0.25],
          [mid, ridgeY, 0],
          [e, y, 0],
        ],
        slate
      )
      strip(k, [e, y - 0.02, out + 0.22], [mid, ridgeY - 0.02, out + 0.22], 0.16, 0.06, 'matte:#3a3733')
    }
  })
}

/** The low east end with its glazed canopy, the yard wall on the street and the store behind. */
function eastEnd(k: Kit, street: Range, p: Vec2[], foot: Foot) {
  const [a, b] = [street.at(street.end, depth), street.at(street.end, 0)]
  along(k, a, b, (w) => {
    brickwork(k, rect(0, foot(a, b), w, low - 0.1), [])
    k.box(w / 2, low - 0.58, 0.37, w, 0.1, 0.12, 'metal:#a8adaf')
    k.box(w / 2, low - 0.62, 0.17, w, 0.04, 0.34, rafter)
    // Canopy of ribbed glass over the bins.
    const [l, r, y0, y1, out] = [w - 5, w - 0.5, 3.5, 2.95, 1.35]
    pitch(
      k,
      [
        [l, y1, out],
        [r, y1, out],
        [r, y0, 0.02],
        [l, y0, 0.02],
      ],
      'glass:#5a615c'
    )
    for (let i = 0; i <= 7; i++) {
      const x = l + ((r - l) * i) / 7
      k.rod(x, y0 + 0.03, 0.02, x, y1 + 0.03, out, 0.03, 'matte:#6b665b', 4)
    }
    k.box((l + r) / 2, y1 - 0.03, out, r - l, 0.1, 0.07, black)
  })
  // Yard wall with a blue gate between two pale piers.
  const wallTop = 2.05
  const yard = (c: Vec2, d: Vec2, gate: boolean) =>
    along(k, c, d, (w) => {
      const base = foot(c, d)
      plate(
        k,
        rect(0, base, w, wallTop),
        gate ? [rect(w / 2 - 0.5, 0.02, w / 2 + 0.5, wallTop - 0.05)] : [],
        'stock:#cdbd9c'
      )
      k.box(w / 2, wallTop + 0.04, -0.11, w + 0.02, 0.1, 0.27, 'stock:#a39a86')
      if (!gate) return
      for (const s of sides) k.box(w / 2 + s * 0.62, 1.12, 0, 0.26, 2.24, 0.3, 'stock:#f3e6c6')
      k.box(w / 2, 1.02, -0.08, 1, 2.02, 0.05, 'enamel:#23479a')
      for (let i = 1; i < 7; i++) k.box(w / 2 - 0.5 + i / 7, 1.02, -0.05, 0.012, 1.96, 0.012, 'enamel:#1b3777')
      k.box(w / 2 + 0.38, 1.05, -0.04, 0.05, 0.14, 0.04, '#c8cbc8')
    })
  yard(p[9], street.at(street.end, 0), true)
  yard(p[8], p[9], false)
  yard(p[7], p[8], false)
  const open = [street.at(street.end, 0), p[9], p[8], p[7], street.at(street.end, 5.4)]
  pitch(
    k,
    open.map(([x, z]): Point => [x, wallTop - 0.12, z]),
    'matte:#4c4b48'
  )
  // Low store of brick under a lean-to roof.
  const ring = [p[2], p[3], p[4], p[5], p[6], p[7], street.at(street.end, 5.4), street.at(street.end, depth)]
  const [o, e, f] = [street.at(0, 0), street.at(1, 0), street.at(0, 1)]
  const local = ([x, z]: Vec2): Vec2 => [
    (x - o[0]) * (e[0] - o[0]) + (z - o[1]) * (e[1] - o[1]),
    (x - o[0]) * (f[0] - o[0]) + (z - o[1]) * (f[1] - o[1]),
  ]
  const planes: Plane[] = [
    [4.5 + 0.36 * street.end, -0.36, 0],
    [4.5 + 0.75 * (depth - 0.6), 0, -0.75],
  ]
  envelope(k, ring.map(local), planes, (q) => street.at(...q), slate)
  const height = (q: Vec2) => {
    const [u, v] = local(q)
    return Math.min(...planes.map(([h, a, b]) => h + a * u + b * v))
  }
  for (let i = 0; i < 6; i++) {
    const [c, d] = [ring[i], ring[i + 1]]
    along(k, c, d, (w) => {
      const [y0, y1] = [height(c), height(d)]
      brickwork(
        k,
        [
          [0, foot(c, d)],
          [w, foot(c, d)],
          [w, y1 - 0.02],
          [0, y0 - 0.02],
        ],
        w > 6
          ? [office(2, 1.3, 0.9, 1), doorway(5.2, 1, 2.1, 0.14)]
          : w > 4.2
            ? [slot(w / 2, 0.9, 0.5, 1.1, 0.14)]
            : []
      )
      strip(k, [-0.02, y0, 0.065], [w + 0.02, y1, 0.065], 0.12, 0.1, black)
    })
  }
}

/** Two storeys of brick to the court, and bands of dormer lights in the steep slope above. */
function courtSide(k: Kit, { lane, street }: Court, p: Vec2[], foot: Foot) {
  // The wall goes up to the underside of the slates, wherever the mapped line leaves their level edge.
  const top = (range: Range, q: Vec2) => back[0] + back[2] * range.local(q)[1] - 0.02
  const runs: [Vec2, Vec2, Range][] = [
    [p[0], p[1], lane],
    [p[1], p[2], street],
  ]
  // Above the store the same wall closes the roof of the east end.
  along(k, p[2], street.at(street.end, depth), (w) =>
    plate(
      k,
      [
        [0, 1.5],
        [w, 1.5],
        [w, court - 0.02],
        [0, top(street, p[2])],
      ],
      [],
      buff
    )
  )
  for (const [a, b, range] of runs) {
    along(k, a, b, (w) => {
      const gaps: Gap[] = []
      const n = Math.floor(w / 3.7)
      for (let i = 0; i < n; i++) {
        const x = ((i + 0.5) * w) / n
        gaps.push(slot(x - 0.4, 3, 0.4, 1.5, 0.15), slot(x + 0.4, 3, 0.4, 1.5, 0.15))
        gaps.push(i % 3 === 1 ? doorway(x, 1.2, 2.15, 0.4) : office(x, 1.5, 0.85, 1.15))
      }
      brickwork(
        k,
        [
          [0, foot(a, b)],
          [w, foot(a, b)],
          [w, top(range, b)],
          [0, top(range, a)],
        ],
        gaps
      )
      cornerPipe(k, w * 0.52, court - 0.3)
      // Dormers follow the depth of the slope, not the line of the wall, which leaves it a little.
      const z = inSlope(6.75) - depth
      for (let i = 0; i < Math.floor(w / 6.5); i++) {
        const x = ((i + 0.5) * w) / Math.floor(w / 6.5)
        k.box(x, 7.42, z - 0.62, 3.1, 1.36, 1.3, black)
        k.box(x, 8.14, z - 0.7, 3.3, 0.09, 1.7, 'metal:#85898a')
        for (let j = 0; j < 4; j++) {
          const c = x + (j - 1.5) * 0.74
          k.box(c, 7.42, z + 0.035, 0.62, 1.06, 0.03, j % 2 ? 'glass:#8b949b' : pane)
        }
        k.box(x, 6.82, z + 0.05, 3.14, 0.07, 0.12, 'metal:#a8adaf')
      }
    })
  }
}

const rad = Math.PI / 180
const polar = (turn: number, r: number, y: number): Point => [
  r * Math.sin(turn * rad),
  y,
  r * Math.cos(turn * rad),
]

/** The round timber corner, as last photographed in October 2019. Taken down in March 2026. */
function roundCorner(k: Kit, plan: Court) {
  const { lane, street, centre, yaw, half } = plan
  const R = 6.55,
    ends = [-33, 41.5],
    under = 4.7,
    rail = 6.02,
    head = 7.42
  const inner = 4.35
  // Brick returns at both ends of the fronts, and the wall at the back of the open corner.
  // They end under the slates of the cone.
  const tall = [0, 1.1, 2.4, inner].map(
    (d): Vec2 => [d, eaves + rise * (reach - Math.hypot(corner, reach - d)) - 0.03]
  )
  const returns = (a: Vec2, b: Vec2, outerLeft: boolean, gaps: Gap[]) =>
    along(k, a, b, (w) => {
      const x = (d: number) => (outerLeft ? d : w - d)
      const line = tall.map(([d, y]): Vec2 => [x(d), y])
      brickwork(k, [[x(0), -0.3], ...line, [x(inner), -0.3]], gaps)
    })
  returns(street.at(corner, 0), street.at(corner, inner), true, [])
  returns(lane.at(corner, inner), lane.at(corner, 0), false, [])
  along(k, lane.at(corner, inner), lane.at(corner, 0), (w) => {
    for (const x of [w - 1.35, w - 1])
      k.cyl(x, 2.45, 0.02, 0.105, 0.105, 0.05, 'matte:#141516', 12, Math.PI / 2)
    // Brick stair to the first floor along the return, with a black handrail.
    const n = 18,
      top = 3.35
    for (let i = 0; i < n; i++) {
      const y = ((i + 1) * top) / n,
        x = w + 0.05 - ((i + 0.5) * stair.long) / n
      k.box(x, y / 2 - 0.06, stair.wide / 2, stair.long / n + 0.001, y + 0.12, stair.wide, 'stock:#dcbf94')
      k.box(
        x + 0.012,
        y - 0.02,
        stair.wide / 2,
        stair.long / n + 0.03,
        0.05,
        stair.wide + 0.02,
        'stock:#c7a173'
      )
    }
    const z = stair.wide - 0.05
    k.rod(w + 0.1, 1.05, z, w - stair.long + 0.2, top + 0.9, z, 0.028, black, 7)
    for (const t of [0.02, 0.5, 0.96])
      k.rod(w - t * (stair.long - 0.2), t * top, z, w - t * (stair.long - 0.2), t * top + 1, z, 0.024, black, 6)
  })
  along(k, street.at(corner, inner), lane.at(corner, inner), (w) => {
    brickwork(k, rect(0, 2.4, w, under + 0.05), [])
    for (const x of [w * 0.27, w * 0.72]) {
      k.box(x, 4.02, 0.02, 1.12, 1.3, 0.06, black)
      k.box(x, 4.02, 0.05, 0.94, 1.12, 0.03, pane)
    }
  })

  if (k.scope === 'district')
    terrain(k, () => {
      // Pavement round the shop, inside the mapped outline.
      const edge = [-42, -28, -14, 0, 14, 28, 42].map((t) => plan.round(t, 11.5))
      for (let i = 1; i < edge.length; i++)
        k.convexGround([plan.round(0, 2), edge[i - 1], edge[i]], -0.034, 'flags:#c4bdb0')
    })
  k.at(centre[0], 0, centre[1], yaw, () => {
    const wall = (turn: number, r: number, paint: () => void) => {
      const [x, , z] = polar(turn, r, 0)
      k.at(x, 0, z, turn * rad, paint)
    }
    const quad = (a: Point, b: Point, c: Point, d: Point, tint: string) => pitch(k, [a, b, c, d], tint)
    drum(k, wall, R, ends, under, rail, head)

    // Dark floor of the drum over the corner.
    const p = (q: Vec2): Point => {
      const [x, z] = [q[0] - centre[0], q[1] - centre[1]],
        [c, s] = [Math.cos(yaw), Math.sin(yaw)]
      return [x * c - z * s, under + 0.02, x * s + z * c]
    }
    const arc = Array.from({ length: 9 }, (_, i) =>
      polar(ends[0] + ((ends[1] - ends[0]) * i) / 8, R - 0.03, under + 0.02)
    )
    pitch(k, [p(street.at(corner, inner)), ...arc, p(lane.at(corner, inner))], 'matte:#33251f')
    // Raking struts in dark red from the head of the skirt roof to the rim.
    const feet = [-27, -17, -5, 6, 16],
      heads = [-31, -22, -5, 12, 24]
    feet.forEach((f, i) => {
      const [a, b] = [polar(f, 4.45, 3.5), polar(heads[i], 6.25, under + 0.05)]
      k.rod(...a, ...b, 0.115, strut, 4)
      k.rod(...polar(f, 4.4, 3.4), ...polar(f, 4.4, under + 0.05), 0.1, strut, 4)
    })
    k.rod(...polar(-17, 4.45, 3.5), ...polar(-9, 6.2, under + 0.05), 0.1, strut, 4)
    k.rod(...polar(6, 4.45, 3.5), ...polar(0, 6.2, under + 0.05), 0.1, strut, 4)

    skirt(k, wall, quad)
    cone(k, half, quad)
  })
}

type Turn = (turn: number, r: number, paint: () => void) => void
/** The black drum: four bays of two windows, boarded and braced below, on red blocks. */
function drum(k: Kit, wall: Turn, R: number, ends: number[], under: number, rail: number, head: number) {
  const bays = 4,
    bay = (ends[1] - ends[0]) / bays,
    facet = bay / 2,
    r = R * Math.cos((facet / 2) * rad),
    w = 2 * R * Math.sin((facet / 2) * rad),
    top = 8.55
  for (let i = 0; i < bays * 2; i++)
    wall(ends[0] + (i + 0.5) * facet, r, () => {
      k.box(0, (under + top) / 2, -0.1, w + 0.01, top - under, 0.14, board)
      boards(k, 0, under + 0.1, rail - 0.05, w - 0.04, 0)
      // One brace rises towards the post in the middle of the bay.
      const s = i % 2 ? 1 : -1,
        run = Math.hypot(w - 0.1, rail - under - 0.3)
      k.box(
        0,
        (under + rail) / 2,
        0.045,
        run,
        0.09,
        0.05,
        black,
        0,
        0,
        -s * Math.atan2(rail - under - 0.3, w - 0.1)
      )
      for (const y of [under + 0.07, rail, head + 0.05]) k.box(0, y, 0.03, w + 0.02, 0.13, 0.1, black)
      const pale = i === 2 || i === 3 || i === 4
      k.box(
        0,
        (rail + head) / 2,
        -0.01,
        w - 0.2,
        head - rail - 0.1,
        0.03,
        pale ? 'glass:#93a7bb' : i === 5 ? 'glass:#a9adad' : pane
      )
      for (const t of sides) k.box(t * (w / 2 - 0.09), (rail + head) / 2, 0.025, 0.09, head - rail, 0.09, black)
      for (const t of sides)
        k.box(0, (rail + head) / 2 + t * ((head - rail) / 2 - 0.09), 0.02, w - 0.24, 0.05, 0.07, board)
      boards(k, 0, head + 0.12, top - 0.1, w - 0.02, 0)
    })
  for (let i = 0; i <= bays; i++) {
    const turn = ends[0] + i * bay
    wall(turn, R, () => {
      const last = i === 0 || i === bays
      k.box(0, (under + top) / 2, last ? 0.03 : 0.01, last ? 0.34 : 0.2, top - under, 0.14, black)
      for (const s of sides) {
        k.box(s * 0.09, under - 0.02, 0.1, 0.12, 0.26, 0.24, red)
        k.box(s * 0.09, head + 0.3, 0.1, 0.09, 0.22, 0.2, red)
        // Raking struts to the wide eaves.
        if (i > 0 && i < bays) k.rod(s * 0.09, head + 0.2, 0.1, s * 0.16, 7.9, 1.15, 0.045, strut, 4)
      }
      if (i > 0 && i < bays) k.box(0, (rail + head) / 2 - 0.2, 0.1, 0.13, head - rail + 0.35, 0.06, '#dcdfdf')
    })
    if (i < bays)
      wall(turn + bay / 2, R, () => k.box(0, (under + top) / 2, 0, 0.11, top - under + 0.12, 0.16, black))
  }
}

/** The bow of shop windows on its brick plinth, under a wide skirt of slates. */
function skirt(k: Kit, wall: Turn, quad: (a: Point, b: Point, c: Point, d: Point, tint: string) => void) {
  const n = 9,
    { left, right, glass, plinth } = shop
  const turn = (i: number) => left + ((right - left) * i) / n
  const foot = -0.25,
    sill = 0.66,
    top = 2.42,
    w = 2 * glass * Math.sin(((right - left) / n / 2) * rad)
  for (let i = 0; i < n; i++) {
    const [a, b] = [turn(i), turn(i + 1)],
      mid = (a + b) / 2,
      door = i === 1,
      slim = i === 0 || i === 5
    if (!door) {
      quad(
        polar(a, plinth, foot),
        polar(b, plinth, foot),
        polar(b, glass + 0.16, sill),
        polar(a, glass + 0.16, sill),
        'stock:#e3bf92'
      )
      wall(mid, glass + 0.06, () => k.box(0, sill + 0.03, 0, w + 0.08, 0.08, 0.28, 'stone:#c9bea9'))
    } else
      for (const t of [a, b]) {
        const [p, q, r, s] = [
          polar(t, plinth, foot),
          polar(t, glass - 0.3, foot),
          polar(t, glass - 0.3, sill),
          polar(t, glass + 0.16, sill),
        ]
        k.tri(p, q, r, 'stock:#e3bf92')
        k.tri(p, r, s, 'stock:#e3bf92')
      }
    wall(mid, glass, () => {
      const low = door ? 0.02 : sill + 0.07,
        y = (low + top) / 2,
        h = top - low
      k.box(0, y, -0.12, w, h, 0.03, 'matte:#17181a')
      k.box(0, y, -0.03, w - 0.1, h - 0.1, 0.03, door ? 'glass:#2b323b' : i % 3 ? 'glass:#33404a' : pane)
      for (const s of sides) k.box(s * (w / 2 - 0.03), y, 0, 0.07, h, 0.12, black)
      for (const s of sides) k.box(0, y + s * (h / 2 - 0.05), 0, w - 0.13, 0.1, 0.1, black)
      if (door) {
        k.box(0.18, y, 0.01, 0.07, h, 0.09, black)
        k.box(0.32, 1.05, 0.06, 0.03, 0.3, 0.05, 'metal:#b9bcbc')
      }
      if (slim) k.box(0, y, 0.01, 0.1, h, 0.1, black)
    })
  }
  // Brick cheeks behind the ends of the bow, up to the slates.
  for (const [t, s] of [
    [left, -1],
    [right, 1],
  ]) {
    const [a, b] = [polar(t, glass, 0), polar(t, 4.45, 0)],
      line: [Point, Point] = s < 0 ? [b, a] : [a, b]
    along(k, [line[0][0], line[0][2]], [line[1][0], line[1][2]], (long) => {
      const rise = (x: number) =>
        2.35 + ((s < 0 ? x : long - x) < 0 ? 0 : 0) + (1.4 * (s < 0 ? long - x : x)) / long
      plate(
        k,
        [
          [0, foot],
          [long, foot],
          [long, rise(long) + 0.12],
          [0, rise(0) + 0.12],
        ],
        [],
        s < 0 ? buff : black
      )
    })
  }
  const [r0, y0, r1, y1] = [7.35, 2.42, 4.4, 3.86]
  const m = 8,
    [l, r] = [-33.5, 25.5],
    [lt, rt] = [-29, 17]
  for (let i = 0; i < m; i++) {
    const lower = (j: number) => l + ((r - l) * j) / m,
      upper = (j: number) => lt + ((rt - lt) * j) / m
    quad(
      polar(lower(i), r0, y0),
      polar(lower(i + 1), r0, y0),
      polar(upper(i + 1), r1, y1),
      polar(upper(i), r1, y1),
      slate
    )
    quad(
      polar(lower(i), r0, y0 - 0.07),
      polar(lower(i + 1), r0, y0 - 0.07),
      polar(upper(i + 1), r1, y1 - 0.1),
      polar(upper(i), r1, y1 - 0.1),
      'matte:#3d2c25'
    )
    const wide = 2 * r0 * Math.sin((((r - l) / m) * rad) / 2)
    wall((lower(i) + lower(i + 1)) / 2, r0 * Math.cos((((r - l) / m) * rad) / 2), () => {
      k.box(0, y0 - 0.02, 0.02, wide + 0.02, 0.09, 0.05, 'metal:#9ba0a2')
      for (const s of sides) k.box(s * wide * 0.25, y0 - 0.14, -0.22, 0.09, 0.13, 0.5, rafter, 0.45)
    })
  }
  // Black post under the free end of the skirt, a cheek wall with a rail beside the door.
  k.rod(...polar(24.5, 7.1, 2.35), ...polar(24, 6.7, 0), 0.05, black, 6)
  const [a, b] = [polar(-31.5, 6.4, 0), polar(-34.5, 7.4, 0)]
  k.rod(a[0], 1.12, a[2], b[0], 0.98, b[2], 0.025, black, 6)
  k.rod(b[0], 0, b[2], b[0], 1, b[2], 0.025, black, 6)
}

/** Two cones of slate with a ring of small lights between them, and rafters under wide eaves. */
function cone(k: Kit, half: number, quad: (a: Point, b: Point, c: Point, d: Point, tint: string) => void) {
  const spread = 90 - half / rad,
    n = 14,
    turn = (i: number) => -spread + (2 * spread * i) / n
  const at = (r: number) => eaves + rise * (reach - r)
  const [ring, lip, out] = [4.6, 5, reach + over]
  for (let i = 0; i < n; i++) {
    const [a, b] = [turn(i), turn(i + 1)]
    quad(
      polar(a, out, at(out)),
      polar(b, out, at(out)),
      polar(b, ring - 0.1, at(ring - 0.1)),
      polar(a, ring - 0.1, at(ring - 0.1)),
      slate
    )
    quad(
      polar(a, out, at(out) - 0.13),
      polar(b, out, at(out) - 0.13),
      polar(b, 6.4, at(6.4) - 0.13),
      polar(a, 6.4, at(6.4) - 0.13),
      'matte:#2b2724'
    )
    const wide = 2 * out * Math.sin(((b - a) * rad) / 2),
      mid = (a + b) / 2,
      [x, , z] = polar(mid, out * Math.cos(((b - a) * rad) / 2), 0)
    k.at(x, 0, z, mid * rad, () => {
      k.box(0, at(out) - 0.06, 0.02, wide + 0.02, 0.2, 0.05, black)
      for (const s of [-1, 0, 1])
        k.box((s * wide) / 3, at(out) - 0.12, -0.5, 0.085, 0.16, 1.25, rafter, Math.atan(rise))
    })
  }
  // Behind the ridges the same ring stands on a slated wall down to the valley of the two roofs.
  const m = 24,
    each = 360 / m,
    [y0, y1, apex] = [at(ring), 10.32, 12.9]
  for (let i = 0; i < m; i++) {
    const a = (i - m / 2) * each,
      b = a + each,
      mid = a + each / 2,
      open = Math.abs(mid) < 100
    quad(polar(a, lip, y1 - 0.08), polar(b, lip, y1 - 0.08), polar(b, 0.02, apex), polar(a, 0.02, apex), slate)
    quad(
      polar(a, lip, y1 - 0.15),
      polar(b, lip, y1 - 0.15),
      polar(b, ring - 0.1, y1 + 0.02),
      polar(a, ring - 0.1, y1 + 0.02),
      'matte:#2b2724'
    )
    const w = 2 * ring * Math.tan((each / 2) * rad),
      [x, , z] = polar(mid, ring, 0)
    k.at(x, 0, z, mid * rad, () => {
      const base = open ? y0 - 0.15 : 7.4
      k.box(0, (base + y1) / 2, -0.06, w, y1 - base, 0.12, open ? black : 'slate:#7d7b79')
      if (open) {
        k.box(0, y0 + 0.36, 0.012, w - 0.2, 0.34, 0.02, 'glass:#5c4a4a')
        for (const s of sides) k.box(0, y0 + 0.36 + s * 0.18, 0.02, w - 0.14, 0.03, 0.03, '#b9b9b6')
        for (const s of sides) k.box(s * (w / 2 - 0.08), y0 + 0.36, 0.02, 0.03, 0.36, 0.03, '#b9b9b6')
      }
    })
    const lipWide = 2 * lip * Math.sin((each / 2) * rad),
      [u, , v] = polar(mid, lip * Math.cos((each / 2) * rad), 0)
    k.at(u, 0, v, mid * rad, () => k.box(0, y1 - 0.1, 0, lipWide + 0.02, 0.1, 0.05, black))
  }
}
