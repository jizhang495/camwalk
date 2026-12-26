import type { Kit } from '../kit'
import {
  along,
  both,
  chimney,
  door,
  downpipe,
  flat,
  front,
  gutter,
  leanTo,
  paned,
  pitched,
  plain,
  rearRange,
  reveal,
  roofAt,
  type Front,
  type Hole,
  type P2,
  type Section,
} from '../regional/castleEndTimber'
import { iron, sash, stepped, type SashPlan } from '../regional/northamptonRange'
import { gauged, lead, segmentHead } from '../regional/storeyParts'
import type { BuildingDetail } from './types'

// 26 to 30 Northampton Street, gault brick under one tiled mansard. Number 26 at the
// lane is of about 1800, the four cottages beside it followed soon after.
// https://britishlistedbuildings.co.uk/101126113-26-30-northampton-street-cambridge-castle-ward
// https://www.geograph.org.uk/photo/5224692 (18 June 2016), the whole front from the lane
// https://www.geograph.org.uk/photo/5874210 (15 August 2018), from Castle End
// https://www.geograph.org.uk/photo/5711614 (19 March 2018), west gable and stacks
// https://www.geograph.org.uk/photo/6524169 (1 July 2020), window in the west gable
//
// Openings were read from the oblique view of 2016 to about 0.3 m, heights from the
// 1 m survey. The garden side was not photographed. Its walls and roofs follow
// the survey, its doors, windows and dormers are estimates. No house number can
// be read in the photographs, so the doors stay blank.
//
// The frame runs along the street from the lane beside number 25.
const end = 27.75,
  back = -6.12,
  eaves = 5.85
const stock = 'stock:#ddd5c0',
  sooty = 'stock:#c4bca9',
  arch = 'stock:#c9bd9f',
  tile = 'slate:#a69489',
  white = '#f1efe8'
const mansard: Section = [
  [0.15, 5.68],
  [-1.08, 8.6],
  [-3.05, 10.05],
  [-5.02, 8.6],
  [-6.27, 5.68],
]
const skew0 = 0.033,
  skew1 = -0.12

type Bay = { x: number; w: number; cottage?: true }
const bays: Bay[] = [
  { x: 3.0, w: 1.12 },
  { x: 6.45, w: 1.02 },
  { x: 9.8, w: 1.12 },
  { x: 13.8, w: 0.94, cottage: true },
  { x: 19, w: 0.94, cottage: true },
  { x: 21.5, w: 0.94, cottage: true },
  { x: 26.55, w: 0.94, cottage: true },
]
const cottageDoors = [15.35, 17.35, 22.95, 24.9]

const upper: SashPlan[] = bays.map(({ x, w, cottage }, i) => ({
  x,
  y: cottage ? 3.78 : 3.88,
  w,
  h: cottage ? 1.62 : 1.68,
  cols: 3,
  rows: 4,
  drape: i % 3 === 1 ? 'net' : 'sides',
}))
const lower: SashPlan[] = bays
  .filter((_, i) => i !== 1)
  .map(({ x, cottage }, i) => ({
    x: cottage ? x : x - (x < 5 ? 0.12 : 0.15),
    y: cottage ? 1.02 : 1.2,
    w: cottage ? 0.94 : 1.44,
    h: cottage ? 1.62 : 1.5,
    cols: cottage ? 3 : 4,
    rows: 4,
    drape: i % 2 ? 'net' : 'sides',
  }))

function street(k: Kit, f: Front) {
  const foot = f.base
  const doors = [
    { x: 6.4, w: 1.12, head: 2.72 },
    ...cottageDoors.map((x) => ({ x, w: 0.86, head: 2.3 })),
  ].map((d) => ({ ...d, y: f.grade(d.x) + 0.04 }))
  const cut = (s: SashPlan): Hole => ({ x: s.x, y: s.y, w: s.w, h: s.h })
  const holes = [...upper, ...lower].map(cut)
  const ways = doors.map((d): Hole => ({ x: d.x, y: d.y - 0.04, w: d.w, h: d.head - d.y + 0.04 }))
  plain(k, 0, end, foot, eaves, 0, stock, [...holes, ...ways])
  for (const h of [...holes, ...ways]) reveal(k, h, 0, 0.13, stock)
  for (const s of [...upper, ...lower]) {
    sash(k, s, -0.11, 0.075)
    const cottage = s.x > 12.3
    if (cottage) segmentHead(k, cut(s), 0.09, stock)
    gauged(k, s.x, s.y + s.h + 0.01, s.w, arch, 0.23, cottage ? 0.07 : 0)
    // Thin sill of dark stone at number 26, painted at the cottages
    k.box(s.x, s.y - 0.035, 0.03, s.w + 0.14, 0.07, 0.2, cottage ? '#d8d5cb' : 'stone:#857c6c')
  }
  doors.forEach((d, i) => {
    const h = ways[i],
      z = -0.12
    if (i) segmentHead(k, h, 0.09, stock)
    gauged(k, d.x, d.head + 0.01, d.w, arch, 0.23, i ? 0.07 : 0)
    const rim = i ? 0.05 : 0.1
    for (const s of both) k.box(d.x + s * (d.w / 2 - rim / 2), (d.y + d.head) / 2, z + 0.03, rim, d.head - d.y, 0.1, white)
    k.box(d.x, d.head - (i ? 0.1 : 0.06), z + 0.03, d.w - 2 * rim, i ? 0.2 : 0.12, 0.1, white)
    const w = d.w - 2 * rim,
      tall = d.head - (i ? 0.2 : 0.12) - d.y
    k.box(d.x, d.y + tall / 2, z, w, tall, 0.045, '#e6e4db')
    for (const [c, t] of i
      ? [
          [0.25, 0.36],
          [0.72, 0.42],
        ]
      : [
          [0.17, 0.2],
          [0.5, 0.3],
          [0.84, 0.18],
        ])
      for (const s of both) {
        k.box(d.x + s * w * 0.23, d.y + tall * c, z + 0.024, w * 0.34, tall * t, 0.008, '#b9b6ab')
        k.box(d.x + s * w * 0.23, d.y + tall * c, z + 0.028, w * 0.29, tall * t - 0.05, 0.01, '#e6e4db')
      }
    k.box(d.x, d.y + tall * 0.42, z + 0.028, 0.24, 0.05, 0.014, '#6d6a5e')
    k.ball(d.x + w * 0.4, d.y + 1, z + 0.05, 0.026, 0.026, 0.026, 'metal:#8d8268')
    k.box(d.x, d.y - 0.03, 0.02, d.w + 0.04, 0.08, 0.34, 'stone:#9d9585')
    // Boot scrapers of iron beside the cottage doors
    if (i) k.box(d.x + 0.62, d.y + 0.12, 0.05, 0.05, 0.24, 0.05, iron)
  })
  // Straight joint between number 26 and the cottages, and an iron tie at the lane
  k.box(12.25, (foot + eaves) / 2, 0.004, 0.014, eaves - foot, 0.016, 'stock:#8f8672')
  k.box(0.5, 3.36, 0.03, 0.9, 0.075, 0.05, iron)
  k.box(0.96, 3.34, 0.045, 0.07, 0.44, 0.05, iron)
  // Dentilled brick eaves under a black gutter
  k.box(end / 2, eaves - 0.09, 0.035, end, 0.075, 0.07, stock)
  k.box(end / 2, eaves - 0.17, 0.02, end, 0.075, 0.04, stock)
  gutter(k, -0.06, end + 0.04, eaves - 0.13, 0.2)
}

const dormer = (k: Kit, section: Section, x: number, blind?: number) =>
  flat(k, section, {
    x,
    w: 0.98,
    sill: eaves + 0.92,
    head: eaves + 2.3,
    cheek: lead,
    tint: tile,
    cover: 'metal:#c9cbc7',
    fall: 0.06,
    paint: (z) => {
      sash(k, { x, y: eaves + 0.93, w: 0.96, h: 1.34, cols: 3, rows: 4, drape: blind }, z + 0.09, 0.06)
      k.box(x, eaves + 2.31, z + 0.13, 1.12, 0.07, 0.1, white)
    },
  })

/** Garden side: lean-tos at the lane end and behind the cottages, and one deeper wing. */
function garden(k: Kit, foot: number) {
  const span = 28.68
  const mirror: Section = mansard.map(([z, y]): P2 => [back - z, y]).reverse()
  along(k, [end - skew1 * -back, back], [skew0 * back, back], (w) => {
    plain(k, 0, w, foot, eaves, 0, sooty)
    for (const x of [span - 1.2, span - 3.3]) {
      paned(k, x, 3.8, 0.95, 1.5, { cols: 3, rows: 4, sash: true, frame: white, bar: white })
      paned(k, x, 1.1, 1, 1.5, { cols: 3, rows: 4, sash: true, frame: white, bar: white })
    }
    gutter(k, 0, w, eaves - 0.13, 0.2)
    for (const x of [3.2, 8.1, 13.2, 19.4, 24.8]) dormer(k, mirror, x)
  })
  leanTo(k, [[4.62, back], [9, back], [8.8, -8.45], [4.67, -8.42]], 5.55, 3.7, foot, sooty, 'slate:#b3a698')
  leanTo(k, [[15.86, back], [28.1, back], [27.6, -8.18], [15.8, -9]], 5.6, 3.95, foot, sooty, 'slate:#b3a698')
  rearRange(k, {
    corners: [
      [8.95, back + 0.02],
      [15.87, back + 0.02],
      [15.96, -12.32],
      [9.08, -12.35],
    ],
    across: true,
    eave: 4.95,
    ridge: 6.2,
    foot,
    wall: sooty,
    tint: 'slate:#b3a698',
    skip: [0],
    face: (side, w) => {
      if (side === 0) return
      const at = side === 2 ? [1.7, 5.1] : [w * 0.35, w * 0.75]
      for (const x of at) {
        paned(k, x, 3.2, 0.9, 1.3, { cols: 3, rows: 4, sash: true, frame: white, bar: white })
        if (side === 2) paned(k, x, 0.95, 1.05, 1.4, { cols: 3, rows: 4, sash: true, frame: white, bar: white })
      }
      if (side !== 2) gutter(k, 0, w, 4.85, 0.2)
    },
  })
  // Doors and windows under the long lean-to, one pair for each cottage
  along(k, [27.6, -8.18], [15.8, -9], (w) => {
    for (let i = 0; i < 4; i++) {
      const c = (w * (i + 0.5)) / 4
      door(k, c + (i % 2 ? 0.75 : -0.75), 0, 0.8, 2, '#5b6660', { kind: 'half' })
      paned(k, c + (i % 2 ? -0.5 : 0.5), 1.05, 0.95, 1.15, { lights: 2, cols: 1, rows: 3 })
      paned(k, c, 2.75, 0.85, 0.85, { lights: 2, cols: 1, rows: 2 })
    }
    gutter(k, 0, w, 3.86, 0.2)
    for (const x of [0.4, w / 2, w - 0.3]) downpipe(k, x, 3.86, foot, 0.01, 0.2)
  })
  along(k, [8.8, -8.45], [4.67, -8.42], (w) => {
    paned(k, w / 2, 1.05, 1.2, 1.2, { lights: 2, cols: 1, rows: 3 })
    gutter(k, 0, w, 3.6, 0.2)
  })
}

const model: BuildingDetail = {
  id: 'w175103922',
  name: '26 to 30 Northampton Street',
  aliases: [
    '26 Northampton Street',
    '27 Northampton Street',
    '28 Northampton Street',
    '29 Northampton Street',
    '30 Northampton Street',
  ],
  view: [-299.5, -716.5, -302.5, -697.6, 4],
  mass(k, site) {
    front(k, site, 9, 0, (f) => {
      const foot = Math.min(f.base, -0.5)
      street(k, { ...f, base: foot })
      pitched(k, mansard, {
        x0: 0,
        x1: end,
        skew0,
        skew1,
        tint: tile,
        left: { tint: stock, base: foot },
        right: { tint: stock, base: foot },
        ridge: 'slate:#8f7e74',
      })
      for (const { x } of bays) dormer(k, mansard, x + 0.05, x > 18 && x < 20 ? 0.5 : undefined)
      // The lane gable has the other end of the iron tie. The west gable has one window.
      along(k, [skew0 * back, back], [0, 0], (w) => {
        k.box(w - 1.5, 3.36, 0.03, 2.9, 0.075, 0.05, iron)
        k.rod(0.7, eaves - 0.35, 0.09, w + 0.02, eaves - 0.08, 0.12, 0.045, iron, 7)
      })
      along(k, [end, 0], [end - skew1 * -back, back], () => {
        paned(k, 4.35, 3.85, 0.72, 1.35, { cols: 2, rows: 4, sash: true, frame: white, bar: white })
        gauged(k, 4.35, 5.22, 0.72, arch, 0.22)
      })
      // Four stacks across the ridge, the tallest on the west gable
      const z = -3.05
      for (const [x, top, w, d, pots] of [
        [4.75, 11.35, 0.8, 1.15, [1, 2]],
        [12.55, 11.7, 0.95, 1.5, [1, 4]],
        [20.25, 11.35, 0.85, 1.2, [1, 2]],
        [end - 0.1, 11.9, 0.72, 1.35, [1, 3]],
      ] as [number, number, number, number, P2][]) {
        chimney(k, { x, z, w, d, foot: 8.3, top, pots, tint: sooty, tall: 0.4, pot: '#a5604a' })
        if (x > end - 1) continue
        const face = z + d / 2
        k.box(x, roofAt(mansard, face) + 0.05, face + 0.02, w + 0.14, 0.16, 0.03, lead)
        for (const s of both)
          along(k, [x + s * (w / 2 + 0.008), s > 0 ? face : z], [x + s * (w / 2 + 0.008), s > 0 ? z : face], (v) =>
            stepped(
              k,
              s > 0 ? [0, roofAt(mansard, face)] : [0, roofAt(mansard, z)],
              s > 0 ? [v, roofAt(mansard, z)] : [v, roofAt(mansard, face)],
              0.006
            )
          )
      }
      garden(k, foot)
    })
    return true
  },
}

export default model
