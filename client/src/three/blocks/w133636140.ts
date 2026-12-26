import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { downpipe, oldDoor, oldSash, plane, side, wideSash } from '../regional/catharineParts'
import { former120 as plan } from '../regional/catharinePlan'
import { eavesBoard, onFront, ridge as crest, stack, type Bands, type Site } from '../regional/gwydirParts'
import { coat, flat } from '../regional/homeFinish'
import { flatRoof } from '../regional/stMartinParts'
import type { BuildingDetail } from './types'

// 120 Catharine Street, a house with a long two-storey range behind it. The
// page of Capturing Cambridge says that the carpenter John H. Cooke built it in
// 1913, that it later held a launderette and then flats:
// https://capturingcambridge.org/romsey/catharine-street/120-catharine-street/
// The heights, the stack and the flat roof at the back follow the 2019 survey.
// No photograph was found, so the front, the brick and the colours are estimates
// and it has no sign.
const { left, right, deep, range } = plan
const brick = coat('gault:#a08f6c'),
  flank = coat('gault:#978763'),
  slates = coat('slate:#585b61'),
  felt = flat('#6f7173')
const trim = '#e9e6dc',
  gutter = '#26282a'
const eaves = 5.3,
  ridge = 7.8,
  mid = deep / 2,
  rise = (ridge - eaves) / mid,
  top = 5.4
const bands: Bands = [[99, brick]],
  rear: Bands = [[99, flank]]

function house(k: Kit, s: Site) {
  const w = right - left
  side(
    k,
    s,
    [left, 0],
    [right, 0],
    {
      tops: eaves,
      bands,
      items: [
        oldDoor(0.85, 0.92, 2.42, '#44564f'),
        wideSash(3.3, 2.05, 0.78, 2.42),
        oldSash(1.25, 0.92, 3.38, 4.85),
        oldSash(3.85, 0.92, 3.38, 4.85),
      ],
    },
    () => {
      downpipe(k, w - 0.18, s.grade(right - 0.1, 0.1), eaves - 0.1, 0.07, gutter, 0.034)
      eavesBoard(k, [0, 0], [w, 0], eaves, { trim, gutter, out: 0.16, drop: 0.16 * rise })
    }
  )
  const gable: Vec2[] = [
    [0, eaves],
    [mid, ridge],
    [deep, eaves],
  ]
  const verges = () => {
    for (const [a, b] of [
      [gable[0], gable[1]],
      [gable[1], gable[2]],
    ])
      k.box(
        (a[0] + b[0]) / 2,
        (a[1] + b[1]) / 2 + 0.01,
        0.05,
        Math.hypot(b[0] - a[0], b[1] - a[1]),
        0.13,
        0.07,
        trim,
        0,
        0,
        Math.atan2(b[1] - a[1], b[0] - a[0])
      )
  }
  side(
    k,
    s,
    [right, 0],
    [right, -deep],
    { tops: gable, bands: rear, items: [oldSash(5.9, 0.7, 3.5, 4.6, { plain: true })] },
    verges
  )
  side(k, s, [left, -deep], [left, 0], { tops: gable, bands: rear }, verges)
  side(
    k,
    s,
    [right, -deep],
    [range.right, -deep],
    {
      tops: eaves,
      bands: rear,
      items: [oldDoor(0.95, 0.85, 2.3, '#59605c'), oldSash(0.95, 0.8, 3.5, 4.7, { plain: true })],
    },
    (w) => eavesBoard(k, [0, 0], [w, 0], eaves, { trim, gutter, out: 0.16, drop: 0.16 * rise })
  )
  const [o, y, t] = [0.16, eaves - 0.16 * rise, 0.07]
  plane(
    k,
    s,
    slates,
    eaves,
    [left - t, y, o],
    [right + t, y, o],
    [right + t, ridge, -mid],
    [left - t, ridge, -mid]
  )
  plane(
    k,
    s,
    slates,
    eaves,
    [right + t, y, -deep - o],
    [left - t, y, -deep - o],
    [left - t, ridge, -mid],
    [right + t, ridge, -mid]
  )
  crest(k, [left - t, ridge, -mid], [right + t, ridge, -mid], '#5e5f62')
  // Stack at the north end, a little in front of the ridge.
  stack(k, {
    x: left + 0.36,
    z: -3.3,
    wide: 0.66,
    long: 1.3,
    low: 6.6,
    top: 8.65,
    pots: 4,
    brick: coat('gault:#7d7058'),
  })
}

/** Long range at the back, under a flat roof. */
function wing(k: Kit, s: Site) {
  const edge = (w: number) => {
    k.box(w / 2, top + 0.01, 0.035, w + 0.1, 0.17, 0.13, trim)
    k.box(w / 2, top + 0.09, 0.03, w + 0.12, 0.03, 0.15, '#7f8386')
  }
  const { right: r, end } = range
  side(
    k,
    s,
    [r, -deep],
    [r, -end],
    {
      tops: top,
      bands: rear,
      items: [
        oldSash(1.5, 0.85, 1, 2.3, { plain: true }),
        oldDoor(3.2, 0.85, 2.3, '#59605c'),
        oldSash(5.2, 0.85, 1, 2.3, { plain: true }),
        oldSash(7.6, 0.85, 1, 2.3, { plain: true }),
        ...[1.5, 4.2, 7.3].map((x) => oldSash(x, 0.85, 3.45, 4.7, { plain: true })),
      ],
    },
    (w) => {
      edge(w)
      downpipe(k, 6.4, s.grade(r + 0.1, -deep - 6.4), top - 0.1, 0.07, gutter, 0.034)
    }
  )
  side(
    k,
    s,
    [r, -end],
    [0, -end],
    { tops: top, bands: rear, items: [oldSash(1.7, 0.85, 3.45, 4.7, { plain: true })] },
    edge
  )
  side(k, s, [0, -end], [0, -deep], { tops: top, bands: rear }, edge)
  flatRoof(k, s, [0, r], [-end, -deep], top + 0.03, felt)
}

export default {
  id: 'w133636140',
  name: '120 Catharine Street',
  view: [2003.8, 410.4, 2009.2, 411, 3],
  mass: (k, b) => {
    onFront(k, b, plan.edge, (s) => {
      house(k, s)
      wing(k, s)
    })
    return true
  },
} satisfies BuildingDetail
