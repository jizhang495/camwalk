import type { Feature, Vec2 } from '../../geo'
import { region } from '../../geo/region'
import { axes } from './quaysidePlan'
import { bayRing, frameOf, solidBox, solidLine, solidPost, solidQuad, solidShrub, type Solid } from './solidSpans'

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
/** Open floor behind the front to Jordan's Yard, in metres S and D. The court begins at `deep`. */
export const undercroft = {
  from: 1.25,
  to: 10.7,
  walk: 3,
  first: [1.25, 4.6] as Vec2,
  second: [7.6, 10.7] as Vec2,
  deep: 11.86,
  clear: 3,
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
    { from, to, walk, first, second, deep } = undercroft
  laneOpen.set(hotel, {
    solid: [
      [p[0], p[1], at(from, 0), at(from, deep), G, A, B, p[9], ...northBow, p[11], p[12], p[13], p[14]],
      [p[2], p[3], p[4], p[5], p[6], ...southBow, p[8], C, D, E, F, at(to, deep), at(to, 0)],
      [at(first[1], walk), at(second[0], walk), at(second[0], deep), at(first[1], deep)],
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
      [at(first[0], walk), at(first[1], walk), at(first[1], deep), at(first[0], deep)],
      [at(second[0], walk), at(second[1], walk), at(second[1], deep), at(second[0], deep)],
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

// 1 to 11 Portugal Street stand behind railed basement areas with stone steps to their
// doors, and so do 4 to 10 opposite. Bays and doors are read from photographs of 2012 to
// 2024: https://www.geograph.org.uk/photo/6586631 https://www.geograph.org.uk/photo/3928365
export const oddId = 'w165739069',
  evenId = 'w165739070'
export type House = {
  /** Party walls in metres along the front. */
  l: number
  r: number
  /** Middle of its bay and of its door, and whether the bay has an upper storey. */
  bay: number
  door: number
  tall?: boolean
}
/** Half width of a bay at the wall and in front, and its depth. */
export const bay = { half: 1.5, front: 0.92, out: 0.85 }
const oddFront = site(oddId)?.points ?? []
export const oddFits = oddFront.length === 23
// The mapped front bends by 2 degrees at its north end. The houses stand in one line.
export const odd = oddFits ? axes(oddFront[0], oddFront[2]) : axes([0, 0], [1, 0])
export const oddHouses: House[] = Array.from({ length: 6 }, (_, i) => {
  const each = odd.w / 6,
    l = i * each,
    // Doors stand in pairs. The house by New Park Street has its door towards the garden end.
    right = i % 2 === 0
  return {
    l,
    r: l + each,
    bay: l + (right ? 2.05 : each - 2.05),
    door: l + (right ? each - 1.05 : 1.05),
    tall: i === 1 || i === 3,
  }
})
/** Depth of the paved areas before both fronts, from the wall. */
export const areas = { odd: 1.55, even: 0.72 }
/** Clear width of the steps at each door. */
export const stairs = { half: 0.62, out: 1.5, rise: 0.75 }
const evenRing = site(evenId)?.points ?? []
export const evenFits = evenRing.length === 24
/** The main wall of 4 to 10, behind the bays that the map draws. */
export const even = evenFits ? axes(evenRing[14], evenRing[22]) : axes([0, 0], [1, 0])

export const railHigh = 1.05
/** Railings of both rows, as lines on the map. They stand open at each flight of steps. */
export const oddRails: Vec2[][] = oddFits
  ? oddHouses.flatMap(({ l, r, door }) => {
      const o = areas.odd,
        s = stairs.half
      const left = door - s,
        right = door + s
      const line = (...q: Vec2[]) => q.map(([x, z]) => odd.map([x, -z]))
      return [
        ...(left - l > 0.7 ? [line([l + 0.06, o], [left, o], [left, 0.1])] : [line([left, o], [left, 0.1])]),
        ...(r - right > 0.7 ? [line([right, 0.1], [right, o], [r - 0.06, o])] : [line([right, o], [right, 0.1])]),
      ]
    })
  : []

// The synagogue of 1937 behind its front of the 1980s. A ramp between low brick walls leads
// to the glass porch. https://cambridge2000.com/cambridge2000/html/2024/P6078293o.html
export const synagogueId = 'w207703969'
const syn = site(synagogueId)?.points ?? []
export const synagogueFits = syn.length === 6
export const porch = { l: 3.35, r: 5.95 }
const synFront = synagogueFits ? axes(syn[4], syn[5]) : axes([0, 0], [1, 0])
export const rampWalls: Vec2[][] = synagogueFits
  ? [
      [
        [2.9, 0.1],
        [2.9, 2.6],
      ],
      [
        [6.5, 0.1],
        [6.5, 2.6],
      ],
    ].map((line) => line.map(([s, o]) => synFront.map([s, -o])))
  : []

// 5 Thompson's Lane: the ground floor under the west block stands back under a canopy.
export const fiveId = 'w296485517'

// Wyng Gardens has a planted bed behind a low brick wall along Thompson's Lane.
export const wyngId = 'w482007153'
const wyng = site(wyngId)?.points ?? []
export const wyngFits = wyng.length === 18
export const wyngFront = wyngFits ? axes(wyng[15], wyng[16]) : axes([0, 0], [1, 0])
export const wyngBed = { l: 0.4, r: 21.2, out: 0.95, high: 0.55 }

export const laneSolids: Solid[] = [
  ...(hotelFits
    ? [
        solidQuad('wilde-bed', bedRing() as [Vec2, Vec2, Vec2, Vec2], 1.4),
        ...solidLine('wilde-hedge', hedge, 0.8, 1.5),
        ...tables.map((p, i) => solidPost('wilde-table-' + i, p, 0.8, 2.5)),
      ]
    : []),
  ...oddRails.flatMap((line, i) => solidLine('portugal-street-rail-' + i, line, 0.06, railHigh, 2)),
  ...(oddFits
    ? oddHouses.flatMap(({ bay: x }, i) => {
        const [a, b, c, d] = bayRing(x, bay).map(([s, o]) => odd.map([s, o])) as [Vec2, Vec2, Vec2, Vec2]
        return [solidQuad('portugal-street-bay-' + i, [a, b, c, d], 3.9)]
      })
    : []),
  ...rampWalls.flatMap((line, i) => solidLine('synagogue-ramp-' + i, line, 0.24, 0.9)),
]
void frameOf
void solidBox
void solidShrub
