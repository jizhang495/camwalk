import type { Feature } from '../../geo'
import type { Kit } from '../kit'
import { course, downpipe, side, type Item } from '../regional/catharineParts'
import { redTile, ridged } from '../regional/clareCourtParts'
import { cased, crowned, plinthGrey, white, whiteStack } from '../regional/clareWhiteHouses'
import { door } from '../regional/clareDoor'
import { lights, onFront, type Bands, type Site } from '../regional/gwydirParts'
import type { BuildingDetail } from './types'

// Braeside, 7 Chesterton Lane, a neo-Georgian house of 1928 on the green of Castle Court.
// Seen: the garden front in summer 2025 in the college magazine,
// https://stories.clare.cam.ac.uk/ClareNews2025-hidden-gem-clare/ , after the refurbishment of
// 2023: white render over a grey plinth, dark casings, a lead dormer and rooflights. Before
// it, on 22 April 2005, http://www.cambridge2000.com/cambridge2000/html/2005/P42217330.html ,
// the brick was painted white and the roof had no dormer.
// Measured: roofs in the Environment Agency 1 m survey of 11 December 2019.
// Estimates: the sides and the back, which no photograph shows.
const casing = '#2b3338',
  gutter = '#2a2d2f'

function paint(k: Kit, s: Site) {
  const { ring: p, width: w } = s
  const y = s.grade(7.1, 1.2) + 0.14,
    bands: Bands = [
      [y + 0.5, plinthGrey],
      [99, white],
    ]
  const lead = 'metal:#7d8388',
    trim = '#33383b'
  const tall = (at: number, wide = 0.96) =>
    cased(at, wide, y + 0.68, y + 2.52, { panes: wide > 0.8 ? 3 : 2, casing })
  const high = (at: number, wide = 0.96) => cased(at, wide, y + 3.68, y + 4.86, { casement: wide > 0.8 ? 3 : 2, rows: 3, casing }) // prettier-ignore
  const front: Item[] = [
    ...[1.5, 3.36, 10.86, 12.68].flatMap((x) => [tall(x), high(x)]),
    ...[5.46, 8.78].flatMap((x) => [tall(x, 0.68), high(x, 0.66)]),
    high(7.12, 0.94),
    {
      from: 6.63,
      to: 7.61,
      low: y,
      top: y + 2.5,
      deep: 0.16,
      paint: (kit, o) => door(kit, o, { paint: '#2f373c', frame: '#eceae4', over: 0.4, step: '#b9b2a3' }),
    },
  ]
  side(k, s, p[2], p[3], { tops: y + 6.25, bands, items: front }, () => {
    course(k, 0, w, y + 5.08, y + 5.2, white, 0.05)
    k.box(w / 2, y + 6.27, -0.05, w + 0.1, 0.09, 0.42, '#dcdad3')
    // Door case with a flat hood on two brackets.
    for (const t of [-1, 1]) {
      k.box(7.12 + t * 0.6, y + 1.32, 0.05, 0.2, 2.64, 0.12, '#f1f0ec')
      k.box(7.12 + t * 0.62, y + 2.72, 0.16, 0.12, 0.26, 0.3, '#f1f0ec')
      k.box(7.12 + t * 1.02, y + 1.82, 0.05, 0.26, 0.1, 0.1, '#e4e3dd')
    }
    k.box(7.12, y + 2.62, 0.05, 1.4, 0.2, 0.12, '#f1f0ec')
    k.box(7.12, y + 2.92, 0.26, 1.9, 0.09, 0.56, '#eceae4')
    k.box(7.12, y + 2.98, 0.26, 1.96, 0.04, 0.6, lead)
    k.box(7.12, y - 0.06, 0.4, 1.7, 0.13, 0.7, '#b9b2a3')
    k.box(9.7, y + 2.35, 0.01, 0.26, 0.2, 0.03, '#d6d5cf')
  })
  // Back of the parapet over the roof.
  k.box(w / 2, y + 6.0, -0.16, w, 0.5, 0.2, '#dcdad3')
  for (const x of [-0.12, w + 0.12]) downpipe(k, x, s.grade(x, 0.3), y + 5.1, -0.62, gutter)
  // Lower wings on both sides.
  const eaves = y + 5.15,
    crest = y + 7.7
  const wing = (at: number) => [
    cased(at, 0.95, y + 0.75, y + 2.5, { casing }),
    cased(at, 0.88, y + 3.95, y + 4.85, { casement: 2, rows: 3, casing }),
  ]
  const band = (n: number) => course(k, 0, n, y + 3.36, y + 3.46, white, 0.03)
  side(k, s, p[0], p[1], { tops: eaves, bands, items: wing(2.55) }, band)
  side(k, s, p[4], p[5], { tops: eaves, bands, items: wing(2.45) }, band)
  side(k, s, p[1], p[2], { tops: y + 6.25, bands })
  side(k, s, p[3], p[4], { tops: y + 6.25, bands })
  side(k, s, p[11], p[0], { tops: eaves, bands, items: wing(3.1) }, band)
  side(k, s, p[5], p[6], { tops: eaves, bands, items: wing(3.1) }, band)
  side(k, s, p[6], p[7], { tops: eaves, bands, items: wing(2.2) }, band)
  side(k, s, p[10], p[11], { tops: eaves, bands, items: wing(2.5) }, band)
  // The flanks of the main house, above the wings and behind them.
  const rear = y + 5.4
  for (const [a, b] of [
    [p[7], p[8]],
    [p[9], p[10]],
  ])
    side(k, s, a, b, { tops: rear, bands, items: [cased(2, 0.95, y + 0.75, y + 2.5, { casing })] }, band)
  for (const [x, from, to] of [
    [0, p[10][1], -0.02],
    [w, -0.02, p[7][1]],
  ])
    side(k, s, [x, from], [x, to], { tops: x ? [[0, y + 6.25], [Math.abs(to - from), rear]] : [[0, rear], [Math.abs(to - from), y + 6.25]], bands, base: y + 5 }) // prettier-ignore
  const long = p[8][0] - p[9][0]
  side(k, s, p[8], p[9], {
    tops: rear,
    bands,
    items: [
      ...[1.6, 4.2, 10.9, 13.5].flatMap((x) => [tall(x), high(x)]),
      high(7.6, 0.96),
      {
        from: 7.05,
        to: 8.05,
        top: y + 2.4,
        deep: 0.12,
        paint: (kit, o) => door(kit, o, { paint: '#2f373c', frame: '#eceae4', kind: 'glazed' }),
      },
    ],
  }) // prettier-ignore

  // Roofs: a cut-off hip over the house, hips over the wings.
  crowned(k, s, {
    base: { l: -0.25, r: w + 0.25, near: -0.24, far: p[9][1] - 0.3 },
    eaves: [y + 5.98, rear - 0.2],
    crown: { l: 3.45, r: w - 3.45, near: -3.5, far: -6.5 },
    top: y + 9.2,
    paint: redTile,
  })
  for (const x of [-0.27, w + 0.27]) {
    const z = [x < 0 ? p[10][1] : p[7][1], p[9][1] - 0.3]
    k.box(x, rear - 0.16, (z[0] + z[1]) / 2, 0.12, 0.1, z[0] - z[1], gutter)
    k.box(x * 1 + (x < 0 ? 0.14 : -0.14), rear - 0.24, (z[0] + z[1]) / 2, 0.28, 0.1, z[0] - z[1], trim)
  }
  k.box(w / 2, rear - 0.16, p[9][1] - 0.34, long + 0.7, 0.1, 0.12, gutter)
  k.box(w / 2, rear - 0.24, p[9][1] - 0.15, long + 0.5, 0.1, 0.3, trim)
  const hip = { eaves, ridge: crest, paint: redTile, trim, gutter, cap: '#6d3f36' }
  ridged(k, s, { ...hip, from: p[0][0], to: 1.2, near: -0.86, far: -7.05, hips: [3.1, 0], over: [0.28, 0], out: 0.28 }) // prettier-ignore
  ridged(k, s, { ...hip, from: w - 1.2, to: p[5][0], near: -0.62, far: -6.85, hips: [0, 3.1], over: [0, 0.28], out: 0.28 }) // prettier-ignore
  for (const x of [0.75, w - 0.75]) whiteStack(k, x, -4.0, y + 6.4, y + 10.4, { w: 0.92, d: 0.7, pots: 2 })

  // Lead dormer over the door, with rooflights beside it.
  k.at(7.12, y + 6.32, -1.0, 0, () => {
    const o = { x: 0, w: 2.0, low: 0.12, top: 1.0, deep: 0 }
    k.box(0, 0.56, -1.0, 2.55, 1.16, 1.9, lead)
    k.at(0, 0, 0.02, 0, () => lights(k, o, { frame: '#f1f0ec', parts: 3, bars: 2 }))
    k.box(0, 1.2, -0.85, 2.85, 0.12, 2.3, lead)
    for (const t of [-1, 1]) k.box(t * 1.2, 0.56, 0.0, 0.3, 1.14, 0.1, lead)
  })
  const lean = Math.atan2(9.2 - 5.98, 3.26)
  for (const x of [3.7, w - 3.7])
    k.at(x, y + 7.0, -1.26, 0, () => {
      k.box(0, 0.05, 0, 0.8, 0.1, 0.95, '#3b4145', lean)
      k.box(0, 0.1, 0.03, 0.64, 0.05, 0.78, 'glass:#5a6f80', lean)
    })
  for (const x of [-0.45, 0.45]) k.box(9.7 + x * 0, y + 0.25, 0.02, 0.3, 0.2, 0.03, '#2a2d2f')
}

export default {
  id: 'w137995642',
  name: 'Braeside',
  partOf: 'w137995633',
  view: [-127, -883.5, -146.4, -901.9, 4],
  wall: white.tint,
  roof: redTile.tint,
  mass: (k: Kit, b: Feature) => {
    if (b.points.length !== 12) return false
    onFront(k, b, 2, (s) => paint(k, s))
    return true
  },
} satisfies BuildingDetail
