import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { ground, plane, side, soldiers, type Item } from '../regional/catharineParts'
import { door, onEdge, onFront, type Bands, type Site } from '../regional/gwydirParts'
import { coat, sheet } from '../regional/homeFinish'
import { workshop as plan } from '../regional/leahPlan'
import { boardFence } from '../regional/placeParts'
import { glazing } from '../regional/stMartinParts'
import type { BuildingDetail } from './types'

// 1A Wetenhall Road, a former outbuilding of the dairy yard on the corner, now a small
// house, with the garage of no. 3 on its right.
// Seen in three pictures of no. 3 of June 2025, two of them from the air: the front wall
// that rises with the roof to the right, its one window, the slates in three planes round
// a flat of lead, the wall which stands above them, and the rendered garage with its black
// doors. https://www.rightmove.co.uk/properties/161345507
// Measured in the 2019 survey: ridge 3.5 m, the flat at 2.4 m and the garage at 2.3 to
// 2.6 m. The survey puts the building about 2 m nearer to the road than its outline.
// Estimates: the west and the north side with their door and windows, and the back slope.
const stock = coat('gault:#c9ae7c'),
  render = coat('render:#e6e1d4'),
  slates = coat('slate:#6b6f75'),
  sheets = coat('concrete:#8d847b')
const white = '#efede6',
  lead = '#8b9094',
  black = '#222426'
const bands: Bands = [[99, stock]],
  pale: Bands = [[99, render]]

/** Eaves on the left of the front, the flat, the crest of all slopes, and the wall above them. */
const [low, flat, crest, high] = [2.4, 2.45, 3.5, 3.64]
const { wide, left, end, step, deep, apron } = plan
/** Depth of both ridges, ends of the flat, and where the rake of the front begins. */
const [near, far] = [1.95, 8.9],
  [front, back] = [4, 6.4],
  gutter = 3.6,
  rake = 3.35

const pane = (at: number, w: number, sill: number, top: number, parts = 2): Item => ({
  from: at - w / 2,
  to: at + w / 2,
  low: sill,
  top,
  deep: 0.08,
  paint: (k, o) => {
    glazing(
      k,
      o,
      Array.from({ length: parts }, () => ({ wide: 1, bars: parts > 1 ? [] : [0.5], glass: 'glass:#8b989b' })),
      { frame: white }
    )
    k.box(o.x, o.low - 0.035, 0.02, o.w + 0.1, 0.07, 0.2, '#b9ae98')
    soldiers(k, o.x - o.w / 2 - 0.08, o.x + o.w / 2 + 0.08, o.top, stock)
  },
})

function house(k: Kit, s: Site) {
  const wall = (p: Vec2, q: Vec2, tops: number | Vec2[], items: Item[] = []) =>
    side(k, s, p, q, { tops, bands, items, phase: p[0] - p[1] })
  // The front wall rises from the foot of the lead valley to the wall on the right.
  wall(
    [0, 0],
    [wide, 0],
    [
      [0, low],
      [rake, low],
      [wide, crest - 0.08],
    ],
    [pane(5.3, 1, 1, 2.16, 1)]
  )
  // Right wall above the garage, with its lead edge.
  wall([wide, 0], [wide, -deep], high)
  k.box(wide - 0.11, high + 0.02, -deep / 2, 0.28, 0.05, deep + 0.06, lead)
  const thick = wide - 0.22,
    head = { tops: high, bands }
  side(k, s, [thick, -deep], [thick, 0], { ...head, base: crest - 0.6 })
  side(k, s, [thick, 0], [wide, 0], { ...head, base: crest - 0.085 })
  side(k, s, [wide, -deep], [thick, -deep], { ...head, base: 2.945 })
  // Back, the side of the yard with the door, and the end of the street range.
  wall([wide, -deep], [left, -deep], 2.95, [pane(1.5, 1, 1.2, 2.2), pane(3.6, 0.7, 1.2, 2.2, 1)])
  wall(
    [left, -deep],
    [left, -step],
    [
      [0, 2.95],
      [deep - far, crest],
      [deep - back, flat],
      [deep - step, flat],
    ],
    [
      pane(1.7, 0.9, 1.1, 2.15),
      {
        from: 3.75,
        to: 4.65,
        top: 2.1,
        deep: 0.09,
        paint: (k, o) => {
          door(k, o, { paint: '#5c6f78', frame: white, kind: 'glazed' })
          soldiers(k, o.x - o.w / 2 - 0.08, o.x + o.w / 2 + 0.08, o.top, stock)
        },
      },
    ]
  )
  wall([left, -step], [0, -step], flat)
  wall(
    [0, -step],
    [0, 0],
    [
      [0, flat],
      [step - front, flat],
      [step - near, crest],
      [step, low],
    ]
  )

  // Slopes to the road and away from it, with those of the right-hand range between them.
  const inner = wide - 0.2
  type P = [number, number, number]
  const roof = (eaves: number, ...ring: P[]) => plane(k, s, slates, eaves, ...ring)
  const [a, z] = [-0.06, 0.08]
  const valley = [inner, crest, -near] as P
  roof(low, [a, low - 0.03, z], [rake, low - 0.03, z], valley, [a, crest, -near])
  roof(low, [rake, low - 0.03, z], [inner, crest - 0.06, z], valley)
  roof(flat, [a, crest, -near], valley, [gutter, flat, -front], [a, flat, -front])
  roof(flat, valley, [inner, crest, -far], [gutter, flat, -back], [gutter, flat, -front])
  roof(
    flat,
    [gutter, flat, -back],
    [inner, crest, -far],
    [left - 0.06, crest, -far],
    [left - 0.06, flat, -back]
  )
  roof(
    2.95,
    [left - 0.06, crest, -far],
    [inner, crest, -far],
    [inner, 2.9, -deep - 0.1],
    [left - 0.06, 2.9, -deep - 0.1]
  )
  // The flat, in two pieces round the corner of the yard, and its domed light.
  k.box((gutter + a) / 2, flat - 0.02, -(front + step) / 2, gutter - a, 0.05, step - front + 0.04, lead)
  k.box(
    (gutter + left) / 2,
    flat - 0.021,
    -(step + back) / 2,
    gutter - left + 0.06,
    0.05,
    back - step + 0.04,
    lead
  )
  k.box(2.75, flat + 0.1, -5.3, 0.98, 0.18, 0.98, white)
  k.box(2.75, flat + 0.21, -5.3, 0.82, 0.07, 0.82, 'glass:#c3ccd0')
  // Lead in the valleys and along the ridges.
  for (const [p, q] of [
    [[rake, low - 0.02, 0.06], valley],
    [[gutter, flat + 0.01, -front], valley],
    [
      [gutter, flat + 0.01, -back],
      [inner, crest, -far],
    ],
  ] as [P, P][])
    k.rod(...p, ...q, 0.055, lead, 6)
  k.rod(a, crest + 0.02, -near, inner, crest + 0.02, -near, 0.07, '#77716a', 6)
  k.rod(left - 0.06, crest + 0.02, -far, inner, crest + 0.02, -far, 0.07, '#77716a', 6)
  // Two roof lights towards the yard.
  const pitch = Math.atan((crest - flat) / (inner - gutter)),
    x = gutter + (inner - gutter) * 0.52,
    y = flat + (crest - flat) * 0.52
  for (const v of [4.4, 6.5]) {
    k.box(x, y + 0.03, -v, 1.02, 0.07, 0.6, '#5b6063', 0, 0, pitch)
    k.box(x - 0.01, y + 0.065, -v, 0.82, 0.03, 0.42, 'glass:#8fa3ae', 0, 0, pitch)
  }
  k.cyl(5.9, crest - 0.12, -1.1, 0.09, 0.11, 0.16, lead, 8)
  // Gutter along the level part of the front.
  k.box((rake + a) / 2, low - 0.06, 0.12, rake - a, 0.08, 0.1, black)
  k.cyl(0.12, (low + s.grade(0.12, 0.1)) / 2, 0.08, 0.035, 0.035, low - 0.1 - s.grade(0.12, 0.1), black, 6)
}

/** Garage of no. 3: a rendered front with a raised edge before a shallow roof of ribbed sheets. */
function garage(k: Kit, s: Site) {
  const top = 2.62,
    [fore, aft] = [2.45, 2.2]
  side(
    k,
    s,
    [wide, -apron],
    [end, -apron],
    {
      tops: top,
      bands: pale,
      items: [
        {
          from: 0.17,
          to: 2.23,
          top: 2.12,
          deep: 0.12,
          paint: (k, o) => {
            const h = o.top - o.low,
              zz = -o.deep + 0.03
            k.box(o.x, o.low + h / 2, zz, o.w - 0.02, h - 0.02, 0.05, black)
            for (let i = 1; i < 14; i++)
              k.box(
                o.x - o.w / 2 + (i * o.w) / 14,
                o.low + h / 2,
                zz + 0.027,
                i === 7 ? 0.018 : 0.008,
                h - 0.08,
                0.005,
                '#0f1011'
              )
            k.box(o.x + 0.12, o.low + 1.02, zz + 0.05, 0.12, 0.03, 0.05, '#b8babb')
          },
        },
      ],
    },
    (w) => k.box(w / 2, top + 0.03, -0.08, w + 0.04, 0.07, 0.26, '#d8d3c6')
  )
  side(k, s, [end, -apron], [end, -deep], {
    tops: [
      [0, fore],
      [deep - apron, aft],
    ],
    bands: pale,
  })
  side(k, s, [end, -deep], [wide, -deep], { tops: aft, bands: pale })
  plane(
    k,
    s,
    sheets,
    aft,
    [wide, aft, -deep - 0.12],
    [end + 0.06, aft, -deep - 0.12],
    [end + 0.06, fore, -apron - 0.12],
    [wide, fore, -apron - 0.12]
  )
  // Rolls of the sheets, and the back of the raised front.
  const n = 15,
    slope = Math.atan((fore - aft) / (deep - apron))
  for (let i = 0; i < n; i++)
    k.box(
      wide + 0.1 + (i * (end - wide - 0.12)) / (n - 1),
      (fore + aft) / 2 + 0.012,
      -(deep + apron) / 2 - 0.12,
      0.05,
      0.035,
      deep - apron,
      '#7d756d',
      -slope
    )
  onEdge(k, [end, -apron - 0.2], [wide, -apron - 0.2], (w) => sheet(k, 0, w, fore - 0.1, top, 0, '#cfc9bb'))
  ground(k, 0.02, 'setts:#b3a79a', [wide, -apron], [end, -apron], [end, 0.02], [wide, 0.02])
  // Tarmac from the wall to the mapped pavement.
  const tarmac = 'asphalt:#a8a49d'
  ground(k, 0.05, tarmac, [-0.2, 0], [end, 0], [end, 1.3], [-0.2, 1.3])
  ground(k, 0.05, tarmac, [end, -1.45], [end + 0.95, -1.45], [end + 0.95, 1.3], [end, 1.3])
}

export default {
  id: 'w133497714',
  name: '1A Wetenhall Road',
  view: [1855, 410.6, 1853.6, 402.7, 1.9],
  mass: (k, b) => {
    onFront(k, b, plan.edge, (s) => {
      house(k, s)
      garage(k, s)
      if (k.scope !== 'building')
        boardFence(
          k,
          plan.gate.map(([u, v]): Vec2 => [u, -v]),
          1.8,
          '#2a2b2c'
        )
    })
    return true
  },
} satisfies BuildingDetail
