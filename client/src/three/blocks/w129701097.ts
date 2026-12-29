import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { archBricks, downpipe, side, type Item } from '../regional/catharineParts'
import { door, onFront, passage, type Site } from '../regional/gwydirParts'
import { flat, shaded, type Point } from '../regional/homeFinish'
import { at, dormer, P, saddle, slates, stack, vergeLine } from '../regional/rossParts'
import { crestTiles, black } from '../regional/schoolCourtParts'
import {
  arches,
  blueSlate,
  buffBrick,
  courtPaving,
  doorBlue,
  doorOf,
  fitting,
  rafterFeet,
  redLights,
  sashBay,
  sashOf,
} from '../regional/thodayCourtsParts'
import { briggsWest as plan } from '../regional/thodayCourtsPlan'
import type { BuildingDetail } from './types'

// 1 to 4 Bill Briggs Court: a low range with its upper floor in the roof, two canted bays under
// slate hoods, an arched passage to the gardens, four lead dormers and red ridge tiles.
// The front follows John Sutton's picture of 5 January 2018,
// https://www.geograph.org.uk/photo/5643827, measured to about 0.3 m. The door and the sash at
// the north end stand behind No. 5 there. They, the low entrance beside No. 5 apart from its
// roof, and the whole west side are estimates. The ridge follows the height survey of 2019.
const { wide, deep, link } = plan
const eaves = 3.4,
  ridge = 7.2,
  mid = deep / 2,
  rise = (ridge - eaves) / mid
const bands: [number, typeof buffBrick][] = [[99, buffBrick]]
const [l, r] = [plan.passage.at - plan.passage.wide / 2, plan.passage.at + plan.passage.wide / 2]

// The navy door beside the garden passage has tall paired lights and
// a small square flap in the lower right panel.
const gardenDoor: Item = {
  ...doorOf(6.72),
  paint(k, o) {
    const z = -o.deep
    door(k, { ...o, low: o.low + 0.01 }, { paint: doorBlue, kind: 'glazed' })
    archBricks(k, o, 0.08, arches)
    k.box(o.x, o.low + 0.94, z + 0.058, 0.28, 0.055, 0.018, '#b4afa3')
    k.box(o.x + 0.2, o.low + 0.34, z + 0.056, 0.205, 0.215, 0.025, '#d0d0c5')
    k.box(o.x + 0.2, o.low + 0.34, z + 0.071, 0.153, 0.165, 0.009, '#262728')
  },
}

function walls(k: Kit, s: Site) {
  const low = s.grade(plan.passage.at, 0.3) - 0.02
  const way = (from: number, to: number): Item => ({
    from,
    to,
    low,
    top: 2.32,
    deep: 0.02,
    arch: 0.49,
    paint: (k, o) => archBricks(k, o, 0.49, arches, 0.22),
  })
  side(
    k,
    s,
    P([0, 0]),
    P([wide, 0]),
    {
      tops: eaves,
      bands,
      items: [
        doorOf(4.12, 2.14, '#e4e6e6'),
        way(l, r),
        gardenDoor,
        ...[8.3, 9.45].map((x) => sashOf(x, 0.76, 0.71, 2.16, 0.06, 'glass:#bdb6a3')),
        ...[16.2, 17.6].map((x) => sashOf(x, 0.76, 0.8, 2.34, 0.06)),
        doorOf(14.95),
      ],
    },
    (w) => {
      for (const x of [3.4, 10.6, 14.2, w - 0.15]) downpipe(k, x, s.grade(x, 0.15), eaves - 0.25, 0.07, black)
      redLights(k, 4.12, -0.066)
      rafterFeet(k, 0.1, w - 0.1, eaves - 0.24 * rise - 0.15, 0.18)
      fitting(k, 3.17, 1.92, 0.13, 0.26, '#e9e9e4')
      fitting(k, 7.55, 1.88, 0.13, 0.24, '#b5a273')
    }
  )
  // Across the court the sightline meets the right reveal, about 2 m
  // inside the passage. Shade the existing returns and keep both ends open.
  passage(
    k,
    s,
    { x: plan.passage.at, w: plan.passage.wide, low: low + 0.02, top: 2.34, deep },
    shaded(buffBrick, 0.36),
    flat(courtPaving, 0.5)
  )
  const gable = (p: Vec2, q: Vec2, items: Item[] = []) =>
    side(
      k,
      s,
      P(p),
      P(q),
      {
        tops: [
          [0, eaves],
          [mid, ridge],
          [deep, eaves],
        ],
        bands,
        items,
      },
      (w) =>
        vergeLine(k, [
          [-0.24, eaves - 0.24 * rise + 0.04],
          [w / 2, ridge + 0.04],
          [w + 0.24, eaves - 0.24 * rise + 0.04],
        ])
    )
  gable([0, deep], [0, 0], [sashOf(mid, 0.76, 4, 5.3, 0.06)])
  gable([wide, 0], [wide, deep], [sashOf(mid, 0.76, 4, 5.3, 0.06)])
  const x = (u: number) => wide - u
  side(k, s, P([wide, deep]), P([0, deep]), {
    tops: eaves,
    bands,
    items: [
      way(x(r), x(l)),
      ...[1.3, 3.6, 8.1, 9.6, 12, 14.4, 17.9, 19.4].map((u) => sashOf(x(u), 0.9, 0.95, 2.3, 0.06)),
      ...[7, 13.2, 16.6, 2.45].map((u) => doorOf(x(u), 2.1, '#dfe2e2')),
    ],
  })
  for (const u of plan.bays) sashBay(k, s, u, plan.bay)
}

/** Low entrance in the gap beside No. 5, whose roof runs up on to the slates of this range. */
function lobby(k: Kit, s: Site) {
  const { from, to, out } = link,
    low = 2.4,
    top = 4.1,
    half = (to - from) / 2 + 0.15,
    m = (from + to) / 2
  side(k, s, P([from, 0]), P([from, -out]), { tops: low, bands, items: [doorOf(0.74, 2.08)] })
  side(k, s, P([to, -out]), P([to, 0]), { tops: low, bands, items: [doorOf(0.66, 2.08)] })
  const v = (y: number) => (y - eaves) / rise,
    step = (half * (eaves - low)) / (top - low)
  for (const t of [-1, 1]) {
    const foot = m + t * half
    slates(k, s, blueSlate, low, at([foot, -out], low), at([foot, 0], low), at([m, 0], top), at([m, -out], top))
    // The upper corner lies on the slope of the range.
    const ring: Point[] = [at([foot - t * step, 0.005], eaves), at([m, v(top)], top), at([m, 0.005], top)]
    slates(k, s, blueSlate, low, ring[0], ring[1], ring[2], ring[2])
    k.rod(...at([foot - t * step, 0], eaves), ...at([m, v(top)], top), 0.05, '#9aa1a7', 6)
    side(k, s, P(t < 0 ? [foot, 0] : [foot, -out]), P(t < 0 ? [foot, -out] : [foot, 0]), {
      tops: low + 0.02,
      base: low - 0.12,
      bands: [[99, flat('#2b2a2a')]],
    })
  }
  crestTiles(k, at([m, -out], top), at([m, v(top)], top))
}

export default {
  id: 'w129701097',
  name: '1 to 4 Bill Briggs Court',
  partOf: 'w129701099',
  view: [2099.3, 496.0, 2088.3, 488.3, 2.6],
  mass: (k, b) => {
    onFront(k, b, plan.edge, (s) => {
      walls(k, s)
      lobby(k, s)
      saddle(k, s, { u: [0, wide], v: [0, deep], eaves, ridge, out: 0.24, paint: blueSlate, crest: true })
      // A narrow strip of slate below each dormer, just clear of the gutter.
      for (const u of [1.95, 8.75, 12.6, 14.95])
        dormer(k, u, {
          front: 0.08,
          low: 3.54,
          top: 4.64,
          run: (4.74 - eaves) / rise,
          w: 0.92,
          lead: '#747d84',
        })
      stack(k, {
        x: 10.3,
        z: -mid,
        wide: 0.62,
        long: 1.15,
        low: 6.4,
        top: 8.2,
        pots: 2,
        brick: buffBrick,
        clay: '#c0ab85',
        across: true,
        tall: 0.3,
      })
    })
    return true
  },
} satisfies BuildingDetail
