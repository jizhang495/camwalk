import type { Vec2 } from '../../geo'
import { region } from '../../geo/region'
import { apart, meet, outOf, towards } from './matthewsCornerPlan'
import { solidQuad, type Solid } from './solidSpans'

// Outlines of the two-storey corner pairs of St Matthew's Gardens and of number 83. A
// plan point is x to the east and y to the north, so it lies at (x, -y) on the map. This
// file holds no drawing code, because the route planner loads it.
//
// A pair is a house and two flats under one roof. Seen from the street the house has a
// free hipped end, a canted bay and its door. The flats follow with a turret, their door
// and a bent end with a blank gable along a passage. The other pair of the corner is the
// mirror image.

type About = {
  house: string
  /** Edge of the house on the street. */
  front: number
  flats?: string
  /** Point of the flats where their front meets the house. */
  party?: number
  /** The house stands at the right end, seen from the street. */
  turned?: boolean
  /** Extra plain wall at the free end, before the bay. */
  extra?: number
}
const sites: About[] = [
  // Passage to the cycleway and Rope Walk: 157 to 161 and 163 to 167.
  { house: 'w884149426', front: 3, flats: 'w884149425', party: 4 },
  { house: 'w884149424', front: 2, flats: 'w884149423', party: 4, turned: true },
  // Passage to New Street: 29 to 33 and 35 to 39.
  { house: 'w884149430', front: 1, flats: 'w884149429', party: 1 },
  { house: 'w884149428', front: 0, flats: 'w884149427', party: 1, turned: true },
  // 83 is wider on the map, and its flats lie outside this group.
  { house: 'w884149411', front: 3, turned: true, extra: 0.8 },
]

export type Pair = {
  house: string
  flats?: string
  turned: boolean
  extra: number
  /** Front of the house from its free end to the party wall, and the same at the back. */
  free: Vec2
  party: Vec2
  back: Vec2
  rear: Vec2
  /** End of the flats: front corner, far end of the gable and the bend at the back. */
  end?: { corner: Vec2; far: Vec2; bend: Vec2; turret: Vec2[] }
  bay: Vec2[]
  /** Planting in front of the bay and of the turret. */
  beds: Vec2[][]
}

const plus = ([x, y]: Vec2, [u, v]: Vec2, by: number): Vec2 => [x + u * by, y + v * by]
export { apart, meet, outOf, plus, towards }

/** Middle of the bay and of the door of a house, from its free end. */
export const bayAt = 1.93,
  doorAt = 4.11
/** Half of the bay at the wall and at its front, and its depth. */
export const bayHalf = 1.3,
  bayFront = 0.66,
  bayOut = 0.65
/** Half the width of the turret, its square sides and its splays. */
export const half = 1.54,
  side = 0.45,
  splay = 0.92
/** Middle of the door of the flats, from the front corner. */
export const flatDoor = 0.6

function plan(
  { house, front, flats, party: first, turned = false, extra = 0 }: About,
  ring: Vec2[],
  other?: Vec2[]
): Pair {
  const pick = (points: Vec2[], from: number, step: number) => {
    const n = points.length
    const [x, z] = points[(((from + (turned ? -step : step)) % n) + n) % n]
    return [x, -z] as Vec2
  }
  const [free, party, back, rear] = [0, 1, 2, 3].map((i) => pick(ring, turned ? front + 1 : front, i))
  const along = towards(free, party),
    out = outOf(along, turned)
  const mark = (t: number, by: number) => plus(plus(free, along, t), out, by)
  const c = bayAt + extra
  const pair: Pair = {
    house,
    flats,
    turned,
    extra,
    free,
    party,
    back,
    rear,
    bay: [mark(c - bayHalf, 0), mark(c - bayFront, bayOut), mark(c + bayFront, bayOut), mark(c + bayHalf, 0)],
    beds: [[mark(extra + 0.1, 0), mark(extra + 0.1, 0.95), mark(c + 1.27, 1.55), mark(c + 1.27, 0)]],
  }
  if (!other) return pair
  const [corner, far, bend] = [1, 2, 3].map((i) => pick(other, first!, i))
  const on = towards(party, corner),
    away = outOf(on, turned)
  const at = (t: number, by: number) => plus(plus(party, on, 0.02 + half + t), away, by)
  pair.end = {
    corner,
    far,
    bend,
    turret: [
      at(-half, 0),
      at(-half, side),
      at(splay - half, side + splay),
      at(half - splay, side + splay),
      at(half, side),
      at(half, 0),
    ],
  }
  pair.beds.push([at(0.13 - half, 0), at(0.13 - half, 2.2), at(half - 0.1, 2.2), at(half - 0.1, 0)])
  return pair
}

let found: Map<string, Pair> | undefined
/** The plans by the ID of the house and of the flats, drawn up on the first use. */
export function pairs() {
  if (!found) {
    const ids = new Set(sites.flatMap(({ house, flats }) => (flats ? [house, flats] : [house])))
    const rings = new Map<string, Vec2[]>()
    for (const { id, points } of region.buildings) if (ids.has(id)) rings.set(id, points)
    found = new Map()
    for (const about of sites) {
      const pair = plan(about, rings.get(about.house)!, about.flats ? rings.get(about.flats) : undefined)
      found.set(about.house, pair)
      if (about.flats) found.set(about.flats, pair)
    }
  }
  return found
}

const map = ([x, y]: Vec2): Vec2 => [x, -y]
const quad = (id: string, [a, b, c, d]: Vec2[], height: number) =>
  solidQuad(id, [map(a), map(b), map(c), map(d)], height)
/** Bays, turrets and beds, which lie outside the outlines on the map. */
export const matthewsPairEdges: Solid[] = [...new Set(pairs().values())].flatMap(
  ({ house, bay, end, beds }) => [
    ...beds.map((bed, i) => quad(`${house}-bed-${i}`, bed, 0.8)),
    quad(`${house}-bay`, bay, 3),
    ...(end
      ? [
          quad(
            `${house}-turret`,
            [0, 2, 3, 5].map((i) => end.turret[i]),
            6
          ),
        ]
      : []),
  ]
)
