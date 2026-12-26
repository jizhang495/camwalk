import { terrainHeight } from '@camwalk/shared'
import type { Feature, Vec2 } from '../../geo'
import { region } from '../../geo/region'
import { axes } from './quaysidePlan'
import { foundationLevel } from '../foundations'
import { bayRing, solidLine, solidPost, solidQuad, type Solid } from './solidSpans'

// Plan of the hotel on Park Street, the synagogue and the terraces of Portugal Street:
// where people can walk, and what stops them. Nothing in this file draws anything, so
// that navigation can read it.
const site = (id: string) => region.buildings.find((b) => b.id === id)

// The hotel of 2025 fills the block between Park Street, Round Church Street and the
// gardens of Portugal Place. New Jordan's Yard leads through it: from Jordan's Yard over
// an open floor with one block of rooms in it, across the court, and out to Park Street
// under a glazed link. The map gives the outline and the ways. The walls of the open
// floor are drawn 1.5 m to both sides of those ways, which is an estimate.
export const hotelId = 'r18226032'
const outer = site(hotelId)?.points ?? [],
  hole = site(hotelId)?.holes?.[0] ?? []
export const hotelFits = outer.length === 15 && hole.length === 7
/** S runs along the front to Jordan's Yard from its north end, D into the building. */
export const yard = hotelFits ? axes(outer[1], outer[2]) : axes([0, 0], [1, 0])
const at = (s: number, d: number) => yard.map([s, d])
/** Open floor behind the front to Jordan's Yard, in metres S and D. The court begins at `courtEdge`. */
export const undercroft = {
  from: 1.25,
  to: 10.7,
  walk: 3,
  first: [1.25, 4.6] as Vec2,
  second: [7.6, 10.7] as Vec2,
  clear: 3,
}
/** The front to the court is not quite parallel to the one on Jordan's Yard. */
export const courtEdge = (s: number): Vec2 => {
  const [f, g] = hotelFits
    ? [yard.local(hole[5]), yard.local(hole[6])]
    : [
        [1, 0],
        [0, 0],
      ]
  return at(s, f[1] + ((s - f[0]) * (g[1] - f[1])) / (g[0] - f[0]))
}
/** Brick piers under the front to Jordan's Yard: middle in S and D, and size. */
export const piers = [4.7, 7.5].map((s) => ({ s, d: 0.24, size: 0.4 }))
/** Cut a corner of a ring off in a curve. */
export function rounded(a: Vec2, p: Vec2, b: Vec2, r: number, n = 5): Vec2[] {
  const to = (q: Vec2): Vec2 => {
    const d = Math.hypot(q[0] - p[0], q[1] - p[1])
    return [(q[0] - p[0]) / d, (q[1] - p[1]) / d]
  }
  const u = to(a),
    v = to(b),
    half = Math.acos(u[0] * v[0] + u[1] * v[1]) / 2,
    run = r / Math.tan(half),
    mid = [u[0] + v[0], u[1] + v[1]],
    size = Math.hypot(mid[0], mid[1]),
    reach = r / Math.sin(half),
    c: Vec2 = [p[0] + (mid[0] / size) * reach, p[1] + (mid[1] / size) * reach],
    start: Vec2 = [p[0] + u[0] * run, p[1] + u[1] * run],
    end: Vec2 = [p[0] + v[0] * run, p[1] + v[1] * run]
  const angle = (q: Vec2) => Math.atan2(q[1] - c[1], q[0] - c[0])
  const from = angle(start)
  let turn = angle(end) - from
  while (turn > Math.PI) turn -= 2 * Math.PI
  while (turn < -Math.PI) turn += 2 * Math.PI
  return [
    start,
    ...Array.from({ length: n - 1 }, (_, i): Vec2 => {
      const t = from + (turn * (i + 1)) / n
      return [c[0] + r * Math.cos(t), c[1] + r * Math.sin(t)]
    }),
    end,
  ]
}
/** Curved brick corners on both sides of the way in from Park Street. */
export const southBow = hotelFits ? rounded(outer[6], outer[7], outer[8], 1.3) : [],
  northBow = hotelFits ? rounded(outer[9], outer[10], outer[11], 1.3) : []

type Open = { solid: Vec2[][]; ceilings: Vec2[][]; walks: Vec2[][] }
export const laneOpen = new Map<Feature, Open>()
const hotel = site(hotelId)
if (hotel && hotelFits) {
  const p = outer,
    [A, B, C, D, E, F, G] = hole,
    { from, to, walk, first, second } = undercroft
  laneOpen.set(hotel, {
    solid: [
      [p[0], p[1], at(from, 0), courtEdge(from), G, A, B, p[9], ...northBow, p[11], p[12], p[13], p[14]],
      [p[2], p[3], p[4], p[5], p[6], ...southBow, p[8], C, D, E, F, courtEdge(to), at(to, 0)],
      [at(first[1], walk), at(second[0], walk), courtEdge(second[0]), courtEdge(first[1])],
      ...piers.map(({ s, d, size: q }) =>
        [
          [s - q / 2, d - q / 2],
          [s + q / 2, d - q / 2],
          [s + q / 2, d + q / 2],
          [s - q / 2, d + q / 2],
        ].map(([u, v]) => at(u, v))
      ),
    ],
    ceilings: [
      [at(from, 0), at(to, 0), at(to, walk), at(from, walk)],
      [at(first[0], walk), at(first[1], walk), courtEdge(first[1]), courtEdge(first[0])],
      [at(second[0], walk), at(second[1], walk), courtEdge(second[1]), courtEdge(second[0])],
      [B, C, p[8], p[9]],
    ],
    walks: [
      [at(2.8, -1.8), at(2.95, 13.4)],
      [at(2.8, 1.5), at(9.15, 1.5), at(9.2, 13.4)],
      [
        [121.4, -595.4],
        [125.3, -598.3],
      ],
    ],
  })
}

/** The court: corten beds along its brown walls and tables under parasols. */
const court = hotelFits ? axes(hole[0], hole[1]) : axes([0, 0], [1, 0])
export const beds = {
  /** Along the north-west walls of the court, in metres from the corner and in front of the wall. */
  north: { l: 0.2, r: 7.4, deep: 0.95, high: 0.55 },
}
export const bedRing = (): Vec2[] => {
  const { l, r, deep } = beds.north
  return [court.map([l, 0]), court.map([r, 0]), court.map([r, -deep]), court.map([l, -deep])]
}
/** Timber bench along the front of the bed. */
export const benchRing = (): Vec2[] => {
  const { l, r, deep } = beds.north,
    [near, far] = [-deep, -deep - 0.42]
  return [
    court.map([l + 0.2, near]),
    court.map([r - 0.2, near]),
    court.map([r - 0.2, far]),
    court.map([l + 0.2, far]),
  ]
}
export const tables: Vec2[] = [
  [116.4, -578.6],
  [119.6, -580.4],
  [116.2, -583.4],
]
/** Clipped hedge in a corten trough before the front on the south side of the court. */
export const hedge: [Vec2, Vec2] = hotelFits
  ? (() => {
      const f = axes(hole[4], hole[5])
      return [f.map([0.8, -0.75]), f.map([8.6, -0.75])]
    })()
  : [
      [0, 0],
      [1, 0],
    ]

// The two terraces of Portugal Street, with railed areas, stone bays and steps to raised
// doors. Bays, doors and dormers are read from photographs of 2012 to 2024, in metres from
// the left end of each front as seen from the street:
// https://www.geograph.org.uk/photo/6586631 https://www.geograph.org.uk/photo/3928365
// https://www.geograph.org.uk/photo/7795857
export const oddId = 'w165739069',
  evenId = 'w165739070'
export type Row = {
  id: string
  front: ReturnType<typeof axes>
  bays: { x: number; tall?: boolean }[]
  /** Half width of a bay at the wall and in front, and its depth. */
  bay: { half: number; front: number; out: number }
  doors: number[]
  dormers: number[]
  stacks: number[]
  /** Railing in front of the wall, and the ground floor above the foundation. */
  rail: number
  floor: number
  /** Where the railing begins, from the left end of the front. */
  start: number
}
const none = axes([0, 0], [1, 0])
const oddRing = site(oddId)?.points ?? [],
  evenRing = site(evenId)?.points ?? []
export const oddFits = oddRing.length === 23,
  evenFits = evenRing.length === 24
// The mapped front of 1 to 11 bends by 2 degrees at its north end. The houses stand in one line.
export const oddRow: Row = {
  id: oddId,
  front: oddFits ? axes(oddRing[0], oddRing[2]) : none,
  bays: [{ x: 2.1 }, { x: 8.9, tall: true }, { x: 13.1 }, { x: 20.7 }, { x: 25.1 }, { x: 32.4 }, { x: 37.1 }],
  bay: { half: 1.28, front: 0.74, out: 0.8 },
  doors: [5.35, 16.3, 17.5, 28.15, 29.35],
  dormers: [5.35, 8.9, 13.1, 20.7, 25.1, 32.4],
  stacks: [11, 16.9, 28.75, 35.1],
  rail: 1.62,
  floor: 0.78,
  // The path w136040019 passes the corner of the house.
  start: 0.45,
}
/** The map draws the bays of 4 to 10 as steps in the front. The wall behind them is one line. */
export const evenRow: Row = {
  id: evenId,
  front: evenFits ? axes(evenRing[6], evenRing[23]) : none,
  bays: [{ x: 3.05, tall: true }, { x: 6.9 }, { x: 13.7 }, { x: 18 }],
  bay: { half: 1.15, front: 0.66, out: 0.9 },
  doors: [9.75, 10.95, 21],
  dormers: [6.9, 13.7, 18],
  stacks: [5, 12.3, 20],
  rail: 1.62,
  floor: 0.78,
  start: 0.05,
}
export const railHigh = 1.1
/** One flight for each door or pair of doors. */
export const flights = ({ doors }: Row) => {
  const groups: { l: number; r: number }[] = []
  for (const x of doors) {
    const last = groups[groups.length - 1]
    if (last && x - last.r < 1) last.r = x + 0.6
    else groups.push({ l: x - 0.6, r: x + 0.6 })
  }
  return groups
}
/** Treads of a flight from the door down: distances from the wall and heights above the foundation. */
export function treads(row: Row, { l, r }: { l: number; r: number }) {
  const f = site(row.id)
  if (!f) return []
  const ground = terrainHeight(...row.front.map([(l + r) / 2, -1.9])) - foundationLevel(f),
    n = Math.max(2, Math.round((row.floor - ground) / 0.16))
  const landing = Math.max(0.4, row.rail - (n - 1) * 0.28)
  return Array.from({ length: n }, (_, i) => ({
    from: i ? landing + (i - 1) * 0.28 : 0,
    to: landing + i * 0.28,
    y: row.floor - (i * (row.floor - ground)) / n,
    ground,
  }))
}
/** Railings from the wall, as distances along the front and out from it. They leave the steps open. */
export function railings(row: Row): Vec2[][] {
  const o = row.rail,
    lines: Vec2[][] = []
  let from: Vec2[] = [
    [row.start, 0.05],
    [row.start, o],
  ]
  for (const { l, r } of flights(row)) {
    lines.push([...from, [l - 0.06, o], [l - 0.06, 0.05]])
    from = [
      [r + 0.06, 0.05],
      [r + 0.06, o],
    ]
  }
  const w = row.front.w - 0.05
  if (w - from[1][0] > 0.4) lines.push([...from, [w, o], [w, 0.05]])
  else lines.push(from)
  return lines
}
const rowSolids = (row: Row, name: string): Solid[] => {
  const at = ([x, o]: Vec2) => row.front.map([x, -o])
  return [
    ...railings(row).flatMap((line, i) => solidLine(`${name}-rail-${i}`, line.map(at), 0.06, railHigh, 2)),
    ...bayRings(row).map((ring, i) => solidQuad(`${name}-bay-${i}`, ring, 3.9)),
    ...flights(row).flatMap((flight, i) =>
      // A walker steps over the lowest treads.
      treads(row, flight)
        .filter(({ y, ground }) => y - ground > 0.3)
        .map(({ from, to, y, ground }, j) =>
          solidQuad(
            `${name}-step-${i}-${j}`,
            [at([flight.l, from]), at([flight.r, from]), at([flight.r, to]), at([flight.l, to])],
            y - ground
          )
        )
    ),
  ]
}
const bayRings = ({ bays, bay, front }: Row) =>
  bays.map(({ x }) => bayRing(x, bay).map(([s, o]) => front.map([s, o])) as [Vec2, Vec2, Vec2, Vec2])

// The synagogue of 1937 behind its front of the 1980s. A ramp between low brick walls leads
// to the glass porch. https://cambridge2000.com/cambridge2000/html/2024/P6078293o.html
export const synagogueId = 'w207703969'
const syn = site(synagogueId)?.points ?? []
export const synagogueFits = syn.length === 6
export const porch = { l: 3.1, r: 6 }
export const synagogueFront = synagogueFits ? axes(syn[4], syn[5]) : none
/** Low brick walls beside the way to the porch, as distances along the front and out from it. */
export const rampWalls: Vec2[][] = synagogueFits
  ? [
      [
        [2.75, 0.05],
        [2.75, 2.7],
      ],
      [
        [6.3, 0.05],
        [6.3, 2.7],
      ],
    ].map((line) => line.map(([s, o]) => synagogueFront.map([s, -o])))
  : []

// 5 Thompson's Lane: the ground floor of the west block stands back under a canopy.
export const fiveId = 'w296485517'
const five = site(fiveId)?.points ?? []
export const fiveFits = five.length === 8
export const fiveFront = fiveFits ? axes(five[6], five[7]) : none
export const recess = { deep: 0.55, from: 0.35 }

// Wyng Gardens. The map draws its west front 2 m too near to Thompson's Lane, along the low
// wall of the bed before it. The lidar surface of 2022 shows the wall itself. The round
// corner stands open to the pavement.
export const wyngId = 'w482007153'
const wyng = site(wyngId)?.points ?? []
export const wyngFits = wyng.length === 18
export const wyngFrame = wyngFits ? axes(wyng[15], wyng[16]) : none
export const wyngPlan = {
  /** North and south ends along the lane, west front and east wall in from the mapped front. */
  north: -13.88,
  south: 28.96,
  west: 2,
  east: 15.28,
  /** Radius of the round corner, and the south end of the bed. */
  r: 3.6,
  bed: 21.4,
}
/** Round corner from the west front to the south wall. T runs from 0 to 1. */
export const drum = (t: number, r = wyngPlan.r): Vec2 => {
  const a = (t * Math.PI) / 2,
    c = [wyngPlan.south - wyngPlan.r, wyngPlan.west + wyngPlan.r]
  return [c[0] + r * Math.sin(a), c[1] - r * Math.cos(a)]
}

/** Walls as people meet them, where they leave the outline. */
export const laneRings: [string, Vec2[]][] = []
if (wyngFits)
  laneRings.push([
    wyngId,
    [
      ...[
        [wyngPlan.bed, 0] as Vec2,
        [wyngPlan.bed, wyngPlan.west] as Vec2,
        ...Array.from({ length: 7 }, (_, i) => drum(i / 6)),
      ].map(wyngFrame.map),
      ...wyng.slice(3, 16),
    ],
  ])
if (fiveFits) {
  const { deep, from } = recess,
    at = fiveFront.map
  laneRings.push([
    fiveId,
    [
      five[0],
      ...five.slice(1, 7),
      at([8.79, 0]),
      at([8.79, from]),
      at([8.79 - deep, from]),
      at([8.79 - deep, 4.4]),
    ],
  ])
}

export const laneSolids: Solid[] = [
  ...(hotelFits
    ? [
        solidQuad('wilde-bed', bedRing() as [Vec2, Vec2, Vec2, Vec2], 1.4),
        solidQuad('wilde-bench', benchRing() as [Vec2, Vec2, Vec2, Vec2], 0.5),
        ...solidLine('wilde-hedge', hedge, 0.8, 1.5),
        ...tables.map((p, i) => solidPost('wilde-table-' + i, p, 0.8, 2.5)),
      ]
    : []),
  ...(oddFits ? rowSolids(oddRow, 'portugal-odd') : []),
  // The gable on New Park Street stands up to 0.5 m outside the mapped outline.
  ...(oddFits
    ? [
        solidQuad(
          'portugal-odd-gable',
          (
            [
              [39, 0.05],
              [oddRow.front.w + 0.03, 0.02],
              [oddRow.front.w + 0.03, 8.2],
              [39, 8.2],
            ] as Vec2[]
          ).map(oddRow.front.map) as [Vec2, Vec2, Vec2, Vec2],
          8
        ),
      ]
    : []),
  ...(evenFits ? rowSolids(evenRow, 'portugal-even') : []),
  ...rampWalls.flatMap((line, i) => solidLine('synagogue-ramp-' + i, line, 0.24, 0.9)),
]
