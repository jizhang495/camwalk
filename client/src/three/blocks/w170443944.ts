import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { downpipe, plane, side, type Item } from '../regional/catharineParts'
import {
  flatHood,
  gutter,
  leaf,
  lid,
  pane,
  patch,
  shell,
  skin,
  soffit,
  strip,
  verge,
} from '../regional/coleridgeVillasParts'
import { frameOf, terrace as plan } from '../regional/coleridgeVillasPlan'
import { lights, onFront, opening, stack, type Bands, type Site } from '../regional/gwydirParts'
import { coat, dim, panel, shaded } from '../regional/homeFinish'
import { gardenWall, hedge } from '../regional/placeParts'
import { at, P } from '../regional/rossParts'
import type { BuildingDetail } from './types'

// Terrace on Coleridge Road opposite the end of Lichfield Road, by its look of about 1950. Cream
// render under brown tiles, with a gambrel gable at each end that sweeps down to the doors.
//   https://www.geograph.org.uk/photo/1581993 (15 November 2009, the front from Lichfield Road)
//   https://www.geograph.org.uk/photo/7813582 (5 July 2024, the north gable and its low store)
//   https://www.geograph.org.uk/photo/6239787 (17 August 2019, the south gable from the south-east)
//   https://www.geograph.org.uk/photo/7570302 (18 August 2023, both gables from the north)
// all by John Sutton, CC BY-SA 2.0. Ridge and depth come from the height survey of 2019. The
// pictures show three stacks and a front mirrored about the middle one, so there are two wide
// homes between the two gabled ones. The back and the south end are estimates.
const cream = coat('render:#e6dcb9'),
  tiles = coat('plain:#5c5247'),
  stackBrick = coat('gault:#93835f'),
  white = '#eceae0',
  dark = '#37342f'
const bands: Bands = [[99, cream]]
const { wide, deep, half, forward } = plan
const eaves = 5.2,
  ridge = 7.6,
  middle = deep / 2,
  slope = (ridge - eaves) / middle,
  mid = wide / 2
/** Side of a gable from the bend of its roof down to the foot, as distances from its middle. */
const bend = 2.95,
  outer: Vec2[] = [
    [bend, eaves],
    [3.2, 3.9],
    [3.42, 3],
    [3.66, 2.5],
  ],
  inner: Vec2[] = [
    [bend, eaves],
    [3.2, 4.1],
    [3.5, 3.05],
    [3.95, 2.15],
  ],
  /** Height of both sides above the walls of the gable. */
  outerWall = 3.49,
  innerWall = 3.75

/** Window that stands out from the wall over a rendered apron, up to the eaves or a flat hood. */
function box(k: Kit, x: number, w: number, low: number, sill: number, top: number, out: number, parts: number) {
  const [l, r] = [x - w / 2, x + w / 2]
  panel(k, l, r, low, sill, out, cream)
  for (const [u, t] of [
    [l, -1],
    [r, 1],
  ] as const)
    k.at(u, 0, t < 0 ? 0 : out, (t * Math.PI) / 2, () => {
      panel(k, 0, out, low, sill, 0, shaded(cream, 0.9))
      panel(k, 0, out, sill, top, 0, { tint: white, gain: 0.92, scale: 1 })
    })
  soffit(k, dim('#e6dcb9', 0.62), [l, low, 0], [r, low, 0], [r, low, out], [l, low, out])
  k.box(x, low + 0.02, out + 0.006, w + 0.02, 0.05, 0.03, white)
  lights(k, { ...opening(x, w, sill + 0.03, top, 0.03 - out) }, { frame: white, parts, transom: top - 0.32 })
  k.box(x, sill, out / 2 + 0.03, w + 0.12, 0.055, out + 0.08, dark)
}

function gable(k: Kit, s: Site, c: number, t: 1 | -1) {
  // T is 1 where the free side of the house lies to the right.
  const l = c - half,
    v = -forward,
    X = (u: number) => half + t * u
  const left = t > 0 ? innerWall : outerWall,
    right = t > 0 ? outerWall : innerWall
  const items: Item[] = [
    leaf(X(1.72), 0.92, 2.12, '#e9eaea'),
    pane(X(-1.85), 1.5, 0.95, 2.28, { parts: 2, transom: 0.74, sill: white }),
    pane(X(-0.93), 0.42, 3.86, 4.82, { parts: 1, sill: false }),
    pane(X(0.93), 0.42, 3.86, 4.82, { parts: 1, sill: false }),
  ]
  side(
    k,
    s,
    P([l, v]),
    P([l + 2 * half, v]),
    {
      tops: [
        [0, left],
        [half - bend, eaves],
        [half, ridge],
        [half + bend, eaves],
        [2 * half, right],
      ],
      bands,
      items,
    },
    () => {
      box(k, half, 1.38, 2.28, 3.84, 4.82, 0.36, 2)
      k.box(half, 3.83, 0.03, 2.42, 0.05, 0.12, dark)
      k.box(half, 4.9, 0.24, 1.62, 0.07, 0.56, '#8d8f88')
      flatHood(k, X(t > 0 ? 1.02 : 2.66), X(t > 0 ? 2.66 : 1.02), 2.24, 0.5, white)
      k.box(half, 6.1, 0.006, 0.14, 0.56, 0.02, '#3f4245')
      for (const [line, low, t2] of [
        [inner, 2.12, -t],
        [outer, 2.48, t],
      ] as const) {
        const wall = line === inner ? innerWall : outerWall
        patch(
          k,
          [
            [half, low] as Vec2,
            [line[3][0], line[3][1]] as Vec2,
            [line[2][0], line[2][1]] as Vec2,
            [half, wall] as Vec2,
          ].map(([x, y]): Vec2 => [half + t2 * x, y]),
          cream
        )
        verge(
          k,
          line.map(([x, y]): Vec2 => [half + t2 * x, y]).sort((a, b) => a[0] - b[0]),
          '#4c443b'
        )
      }
      verge(
        k,
        [
          [half - bend, eaves],
          [half, ridge],
          [half + bend, eaves],
        ],
        '#4c443b'
      )
    }
  )
  // Free side under the long slope, and the short return beside the middle homes.
  const free = c + t * half,
    join = c - t * half
  if (t > 0) side(k, s, P([free, v]), P([free, deep]), { tops: 2.52, bands })
  else side(k, s, P([free, deep]), P([free, v]), { tops: 2.52, bands, items: [pane(3.2, 0.9, 1.15, 2.1)] })
  if (t > 0) side(k, s, P([join, 0]), P([join, v]), { tops: 2.2, bands })
  else side(k, s, P([join, v]), P([join, 0]), { tops: 2.2, bands })
  const front = v - 0.12,
    under = dim('#e6dcb9', 0.55)
  soffit(
    k,
    under,
    at([join, front], 2.15),
    at([c - t * 3.95, front], 2.15),
    at([c - t * 3.95, 0], 2.15),
    at([join, 0], 2.15)
  )
  soffit(
    k,
    under,
    at([free, front], 2.5),
    at([c + t * 3.66, front], 2.5),
    at([c + t * 3.66, deep], 2.5),
    at([free, deep], 2.5)
  )
  const place = (line: Vec2[], w: number) => line.map(([x, y]): Vec2 => [c + w * x, y])
  skin(k, s, tiles, eaves, place(outer, t), front, deep + 0.06)
  skin(k, s, tiles, eaves, place(inner, -t), front, 0.02)
  plane(
    k,
    s,
    tiles,
    eaves,
    at([c + t * bend, front], eaves),
    at([c + t * bend, deep], eaves),
    at([c, middle], ridge),
    at([c, front], ridge)
  )
  plane(
    k,
    s,
    tiles,
    eaves,
    at([c - t * bend, front], eaves),
    at([c - t * bend, 0], eaves),
    at([c, middle], ridge),
    at([c, front], ridge)
  )
  k.rod(c, ridge + 0.02, -front, c, ridge + 0.02, -middle, 0.09, '#5b5046', 6)
  k.rod(c, ridge + 0.02, -middle, c + t * bend, eaves + 0.02, -deep, 0.08, '#5b5046', 6)
  k.box(c + t * 3.7, 2.47, -(front + deep) / 2, 0.1, 0.09, deep - front, dark)
}

function middleHomes(k: Kit, s: Site) {
  const items: Item[] = [-1, 1].flatMap((t): Item[] => [
    leaf(mid + t * 4.9, 0.92, 2.12, '#e4e6e2', { lights: 1, light: 0.52 }),
    pane(mid + t * 7, 0.95, 1.02, 2.12, { parts: 1, transom: 0.7, sill: white }),
  ])
  side(k, s, P([0, 0]), P([wide, 0]), { tops: eaves, bands, items }, () => {
    for (const t of [-1, 1]) {
      for (const x of [1.28, 4.9]) box(k, mid + t * x, 1.3, 2.44, 4.06, 5.02, 0.32, 1)
      downpipe(k, mid + t * 8.1, s.grade(mid + t * 8.1, 0.2), eaves - 0.15, 0.09)
      const [a, b] = [mid + t * 1.8, mid + t * 5.6]
      flatHood(k, Math.min(a, b), Math.max(a, b), 2.32, 0.72, white)
      k.box(mid + t * 6.35, 4.75, 0.02, 0.22, 0.26, 0.05, '#d9cfae')
    }
  })
  // Living-room windows: a rendered box with four lights under the hood.
  for (const x of plan.bays) {
    const { half: h, out } = plan.bay,
      c = mid + x
    shell(k, s, [c - h, c + h], [-out, 0], bands, {
      front: {
        tops: 2.32,
        items: [pane(h, 2 * h - 0.1, 0.8, 2.26, { parts: 4, transom: 0.72, sill: white, deep: 0.05 })],
      },
      left: { tops: 2.32 },
      right: { tops: 2.32 },
    })
  }
}

function rear(k: Kit, s: Site) {
  const [l, r] = [plan.gables[0] - half, plan.gables[1] + half],
    w = r - l
  const X = (u: number) => r - u
  const items = [
    ...[-4.6, -1.8, 1.6, 4.4, 7, 10.2, 12.8, 15.6, 19, 21.8].map((u, i) =>
      pane(X(u), i % 3 === 1 ? 0.7 : 1.3, 3.95, 5, { parts: i % 3 === 1 ? 1 : 2, sill: white })
    ),
    ...[-4.4, 1.2, 15.4, 21.6].map((u) => pane(X(u), 1.7, 0.95, 2.2, { parts: 3, sill: white })),
    ...[-1.6, 4, 13, 18.8].map((u) => leaf(X(u), 0.9, 2.08, '#dcdfdc', { lights: 1 })),
  ]
  side(
    k,
    s,
    P([r, deep]),
    P([l, deep]),
    {
      tops: [
        [0, outerWall],
        [half - bend, eaves],
        [w - half + bend, eaves],
        [w, outerWall],
      ],
      bands,
      items,
    },
    () => {
      for (const t of [-1, 1]) {
        const c = t < 0 ? half : w - half
        patch(
          k,
          [
            [half, 2.48],
            [3.66, 2.5],
            [3.42, 3],
            [half, outerWall],
          ].map(([x, y]): Vec2 => [c + t * x, y]),
          cream
        )
      }
    }
  )
  shell(k, s, plan.back.u, [deep, plan.back.to], bands, {
    right: { tops: plan.back.high, items: [leaf(2.6, 0.85, 2, '#8b9a92', { lights: 0 })] },
    back: { tops: plan.back.high },
    left: { tops: plan.back.high, items: [leaf(1.9, 0.85, 2, '#8b9a92', { lights: 0 })] },
  })
  lid(k, plan.back.u, [deep, plan.back.to], plan.back.high + 0.04, '#77766f', white)
  shell(k, s, [r, plan.store.to], plan.store.v, bands, {
    front: {
      tops: plan.store.high,
      items: [pane(0.62, 0.75, 1.1, 1.75, { parts: 1, transom: 0.5, sill: white })],
    },
    right: { tops: plan.store.high },
    back: { tops: plan.store.high, items: [leaf(0.8, 0.85, 2, '#8b9a92', { lights: 0 })] },
  })
  lid(k, [r, plan.store.to], plan.store.v, plan.store.high + 0.04, '#77766f', '#cfc7ab')
}

export default {
  id: plan.id,
  name: 'Terrace with gambrel gables, Coleridge Road',
  view: [1921, 1614.6, 1896.8, 1612.4, 3.4],
  mass: (k, b) => {
    onFront(k, b, plan.edge, (s) => {
      const [south, north] = plan.gables
      middleHomes(k, s)
      gable(k, s, south, -1)
      gable(k, s, north, 1)
      rear(k, s)
      const low = eaves - 0.22 * slope
      plane(
        k,
        s,
        tiles,
        eaves,
        at([south + bend + 0.18, -0.22], low),
        at([north - bend - 0.18, -0.22], low),
        at([north, middle], ridge),
        at([south, middle], ridge)
      )
      plane(
        k,
        s,
        tiles,
        eaves,
        at([north + bend, deep + 0.22], low),
        at([south - bend, deep + 0.22], low),
        at([south, middle], ridge),
        at([north, middle], ridge)
      )
      k.rod(south, ridge + 0.02, -middle, north, ridge + 0.02, -middle, 0.09, '#5b5046', 6)
      gutter(k, [0, 0], [wide, 0], eaves, slope, { trim: dark, tint: dark, out: 0.22 })
      gutter(k, [north + bend, deep + 0.012], [south - bend, deep + 0.012], eaves, slope, {
        trim: dark,
        tint: dark,
        out: 0.22,
      })
      for (const [x, long] of [
        [0.1, 1.05],
        [mid, 1.15],
        [16.72, 0.5],
        [17.34, 0.5],
      ])
        stack(k, {
          x,
          z: -middle,
          long,
          wide: 0.6,
          low: 7,
          top: 8.55,
          pots: long > 1 ? 2 : 1,
          brick: stackBrick,
          clay: '#a08765',
          across: true,
          tall: 0.26,
        })
      if (k.scope === 'building') return
      const flags = 'flags:#b7b2a6'
      strip(k, [mid + 4.9, 0.25], [13.87, 14.4], 0.95, flags)
      strip(k, [mid - 4.9, 0.25], [3.68, 14.4], 0.95, flags)
      strip(k, [north + 1.72, forward + 0.25], [24.9, 14.4], 0.95, flags)
      strip(k, [south - 1.72, forward + 0.25], [-6.95, 14.4], 0.95, flags)
    })
    const map = frameOf(plan)
    if (k.scope !== 'building' && map) {
      for (const [a, z] of plan.walls)
        gardenWall(
          k,
          [map(a, plan.line), map(z, plan.line)],
          plan.wallHigh,
          coat('brick:#8d6b50').tint,
          coat('brick:#7b5a44').tint
        )
      for (const [a, z] of plan.hedges)
        hedge(k, [map(a, plan.line + 0.5), map(z, plan.line + 0.5)], plan.hedgeHigh, 0.75, '#4f7236')
    }
    return true
  },
} satisfies BuildingDetail
