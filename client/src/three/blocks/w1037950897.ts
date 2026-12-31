import type { Vec2 } from '../../geo'
import { pipe, plot } from '../regional/fitzroyParts'
import { cover, light, Roof, wall } from '../regional/fitzroySouthParts'
import {
  framed,
  fronts,
  iron,
  letters,
  opening,
  pane,
  range,
  sash,
  slates,
  solid,
  sooty,
  white,
} from '../regional/burleighParts'
import { arthurRank, barham, cambridgeNails } from './burleighWestDisplays'
import type { BuildingDetail } from './types'

// 54 to 56 Burleigh Street: old two-storey houses with a row of later shops built
// out in front of them. No. 56, beside Gibson House, shows sooty brick over its
// board. The other two are painted white.
// https://www.geograph.org.uk/photo/7036333 (29 October 2021, no. 56)
// https://www.geograph.org.uk/photo/7928875 (21 August 2024, all three boards)
// https://www.geograph.org.uk/photo/4312679 (30 October 2014, from the south)
// The survey of 2019 gives the shops 3.5 m, no. 54 a ridge at 6.4 m and the
// others one at 7.3 m. The windows of 54 and 55 and the rear are estimates.
const whites = 'paintedStock:#e9e9e6',
  back = 2.3,
  split = 5.3,
  head = 2.85

const model: BuildingDetail = {
  id: 'w1037950897',
  name: '54–56 Burleigh Street',
  view: [1056.4, -217.6, 1050.8, -211.6, 3.4],
  wall: whites,
  eaves: 5.5,
  roofRise: 1.8,
  mass(k, site) {
    if (site.points.length !== 7) return false
    plot(k, site, 4, (p) => {
      const { w, ring: r, base } = p
      const [a, b, c]: Vec2[] = [
          [0.25, back],
          [split, back],
          [w - 0.07, back],
        ],
        s: Vec2 = [split, 9.6]
      const low = new Roof(
          [
            { a, b, h: 4.9, slope: 0.48, out: 0.14 },
            { a: b, b: s, out: 0 },
            { a: [split, 9.6], b: [0.5, 9.6], h: 4.55, slope: 0.46, out: 0.05 },
            { a: r[6], b: a, out: 0.02 },
          ],
          slates
        ),
        high = new Roof(
          [
            { a: b, b: c, h: 5.5, slope: 0.5, out: 0.14 },
            { a: c, b: r[2], out: 0 },
            { a: r[2], b: s, h: 5.6, slope: 0.48, out: 0.12 },
            { a: s, b, out: 0.1 },
          ],
          slates
        )
      low.paint(k, iron, iron)
      high.paint(k, iron, iron)
      const top = cover([low, high]),
        lowTop = cover([low])
      // Upper fronts, a good two metres behind the shops.
      const uprights = sash(white, '')
      wall(k, a, b, 3.2, lowTop, whites, [
        opening(1.4, 1, 3.75, 4.75, light({ cols: 2, paint: white, jamb: whites, glass: pane })),
        opening(3.7, 1, 3.75, 4.75, light({ cols: 2, paint: white, jamb: whites, glass: pane })),
      ])
      wall(k, b, [11.1, back], 3.2, top, whites, [
        opening(1.6, 1, 3.85, 5.2, uprights),
        opening(4.2, 1, 3.85, 5.2, uprights),
      ])
      wall(k, [11.1, back], c, 3.2, top, sooty, [
        opening(3.45, 0.85, 3.9, 5.05, framed({ paint: white, edge: 'matte:#6c6253', rim: 0.03 })),
      ])
      k.box(12.6, 4.5, -back + 0.004, 0.95, 1.2, 0.02, solid('gault:#a3895f'))
      k.box(15.6, 4.7, -back + 0.06, 0.2, 0.28, 0.1, 'enamel:#d9772c')
      for (const x of [11.1, w - 0.3]) pipe(k, x, 3.4, 5.4, -back + 0.1, iron)
      // The higher house shows its end over the lower one.
      wall(k, s, b, 4.4, top, whites)
      // A little inside the line that the map shares with Gibson House.
      wall(k, [c[0] - 0.04, c[1]], [r[2][0] - 0.04, r[2][1]], base, top, sooty)
      r.slice(2, 6).forEach((q, i) =>
        wall(
          k,
          q,
          r[i + 3],
          base,
          cover([low, high]),
          sooty,
          i === 0
            ? [
                opening(1.4, 1.1, 1.6, 2.7, light({ cols: 2, jamb: sooty })),
                opening(3.2, 0.9, 3.9, 5, light({ jamb: sooty })),
              ]
            : []
        )
      )
      wall(k, r[6], a, base, lowTop, sooty)
      // Flat roof of the shops.
      range(k, { ring: [r[0], r[1], c, a], low: base, top: 3.62, tint: whites, skip: [0, 2], drop: 0.15 })
      const grey = 'enamel:#57565a'
      fronts(
        k,
        p,
        [
          {
            l: 0.3,
            r: 5.15,
            goods: 'clear',
            trim: 'enamel:#d9d9d4',
            clearDoor: true,
            door: [2.7, 1.1],
            board: {
              low: 2.62,
              high: 3.5,
              tint: '#1f2123',
              text: 'CAMBRIDGE NAILS & SPA',
              ink: '#f2ebe7',
              at: [2.73, 3.06, 4.15, 0.42],
            },
          },
          {
            l: 5.45,
            r: 10.8,
            goods: 'clear',
            trim: 'enamel:#cfd3cb',
            clearDoor: true,
            door: [9.8, 1.2],
            board: {
              low: 2.62,
              high: 3.5,
              tint: '#3d6b50',
              text: 'Arthur Rank Hospice Charity',
              ink: '#f8f7e8',
              at: [8.12, 3.06, 4.68, 0.43],
            },
          },
          {
            l: 11.25,
            r: 16.15,
            goods: 'clear',
            trim: grey,
            clearDoor: true,
            door: [14.45, 1.15],
            board: {
              low: 2.55,
              high: 3.72,
              tint: '#303e55',
              text: 'BARHAM & SONS',
              ink: '#eef0f2',
              at: [13.37, 3.231, 2.603, 0.366],
              font: 'Georgia,serif',
            },
            over: [11.05, 16.35],
          },
        ],
        head,
        grey
      )
      // The left party wall tapers in behind No. 54. Line the return
      // beside the frame, keeping the rear of the room within it.
      k.box(0.382, 1.3, -0.412, 0.164, 2.7, 0.12, '#efece6')
      k.at(2.81, p.grade(2.7) + 0.044, -0.36, 0, () => cambridgeNails(k))
      k.at(8.12, p.grade(9.8) + 0.057, -0.36, 0, () => arthurRank(k))
      k.at(13.7, p.grade(14.45) + 0.049, -0.36, 0, () => barham(k))
      // The 2021 leaf motif and four flooring swatches flank the name.
      letters(
        k,
        13.19,
        2.913,
        0.128,
        3.46,
        0.178,
        'Flooring & Doors Inspired By Nature Made In Suffolk',
        '#edca9a',
        'Georgia,serif'
      )
      letters(k, 12.326, 2.738, 0.128, 1.732, 0.138, 'www.barhamandsons.com', '#eef0f2', 'Georgia,serif')
      for (const s of [-1, 1]) {
        const x = 11.625 + s * 0.12
        k.box(x, 3.354, 0.127, 0.063, 0.536, 0.01, '#75a36e', 0, 0, -s * 0.531)
        for (const j of [-1, 0, 1])
          k.box(x + j * s * 0.067, 3.362 + j * 0.114, 0.136, 0.225, 0.088, 0.01, '#75a36e', 0, 0, s * 0.181)
      }
      for (const x of [15.487, 15.967])
        for (const y of [2.902, 3.351]) {
          k.box(x, y, 0.126, 0.416, 0.406, 0.012, 'enamel:#e6e8ea')
          for (const s of [-1, 1])
            k.box(x + s * 0.072, y, 0.136, 0.012, 0.391, 0.007, '#6e7073', 0, 0, x > 15.7 ? 0.65 : 0)
        }
      // Stacks of the old houses.
      for (const [x, h] of [
        [split, 7.6],
        [11.1, 8.3],
      ]) {
        k.box(x, h - 0.6, -5.9, 0.8, 1.5, 0.55, solid(sooty))
        for (const u of [-0.2, 0.2]) k.cyl(x + u, h + 0.3, -5.9, 0.1, 0.13, 0.36, 'matte:#b5623f', 8)
      }
    })
    return true
  },
}
export default model
