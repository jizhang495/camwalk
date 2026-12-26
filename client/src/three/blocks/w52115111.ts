import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { lights, onFront, opening, pipe, wall, type Bands, type Opening } from '../regional/gwydirParts'
import { coat } from '../regional/homeFinish'
import { lid } from '../regional/sturtonParts'
import { door, sill } from '../regional/stMatthewsBlocks'
import type { BuildingDetail } from './types'

// Cherry Trees Day Centre at the corner of St Matthew's Street and Vicarage Terrace. Its
// plan is mapped and the heights are from the 2019 survey: level roofs at 3 and 3.4 m and a
// hall at 4.15 m over the west half of the long wing. No photograph was found, so the pale
// brick, the white boards, every window and the entrance are estimates.
const brick: Bands = [
    [0.22, coat('gault:#8f7f66')],
    [99, coat('gault:#c0a67c')],
  ],
  white = '#eceae3',
  board = '#e6e3da'

function paint(k: Kit, b: Parameters<NonNullable<BuildingDetail['mass']>>[1]) {
  onFront(k, b, 5, (s) => {
    // X runs south along St Matthew's Street from the corner of Vicarage Terrace.
    const [nw, sw, se, inner, east, ne] = [5, 0, 1, 2, 3, 4].map((i) => s.ring[i])
    const [wing, long, hall] = [3.05, 3.4, 4.15]
    const deep = inner[0]
    const windows = (ops: Opening[], parts: number) => {
      for (const o of ops) {
        lights(k, o, { frame: white, parts: o.w > 1.3 ? parts : 1, transom: o.top - 0.42 })
        sill(k, o, '#9c9280', 0.05, 0.07)
      }
    }
    const fascia = (x: number, w: number, y: number, z = 0) => {
      k.box(x, y - 0.12, z + 0.09, w + 0.16, 0.3, 0.2, board)
      k.box(x, y + 0.045, z + 0.09, w + 0.2, 0.05, 0.24, '#77787a')
    }
    // Street front: the entrance stands beside the hall, then a row of windows.
    const way = s.grade(7.2, 0.6) + 0.03
    const front = [
      ...[2.1, 4.6].map((x) => opening(x, 1.7, 1.05, 2.3)),
      opening(7.2, 1.9, way, 2.25, 0.35),
      ...[10.4, 13.6, 16.8, 20, 23.2, 26.4].map((x) => opening(x, 2, 1.05, 2.3)),
    ]
    wall(
      k,
      s,
      nw,
      sw,
      {
        tops: [
          [0, long],
          [deep, long],
          [deep + 0.01, wing],
          [s.width, wing],
        ],
        bands: brick,
        ops: front,
      },
      (w) => {
        windows(
          front.filter((_, i) => i !== 2),
          3
        )
        const o = front[2]
        door(
          k,
          { ...o, x: o.x - 0.42, w: 1.05 },
          { paint: '#3d5f63', frame: white, kind: 'glazed', step: false }
        )
        lights(k, { ...o, x: o.x + 0.53, w: 0.84 }, { frame: white, parts: 1, transom: 1.1 })
        k.box(o.x, 2.52, 0.62, 3.1, 0.18, 1.24, board)
        k.box(o.x, 2.63, 0.62, 3.2, 0.05, 1.3, '#77787a')
        for (const x of [-1.4, 1.4]) k.box(o.x + x, (way + 2.45) / 2, 1.14, 0.09, 2.45 - way, 0.09, white)
        fascia(deep / 2, deep, long)
        fascia((deep + w) / 2, w - deep, wing)
        for (const x of [0.2, deep + 0.3, w - 0.2]) pipe(k, x, 0.05, wing - 0.3, 0.07, '#d8d6cf')
      }
    )
    const end = [opening(2.1, 1.7, 1.05, 2.3)]
    wall(k, s, sw, se, { tops: wing, bands: brick, ops: end }, (w) => {
      windows(end, 3)
      fascia(w / 2, w, wing)
    })
    // Garden side of the wing on the street.
    const yard = [2.4, 6, 9.6, 13.2].map((x) => opening(x, 2.2, 0.85, 2.3))
    wall(k, s, se, inner, { tops: wing, bands: brick, ops: yard }, (w) => {
      windows(yard, 3)
      fascia(w / 2, w, wing)
    })
    const w2 = Math.hypot(east[0] - inner[0], east[1] - inner[1])
    const out = s.grade(inner[0] + 0.6, inner[1] - w2 / 3) + 0.05
    const garden = [
      ...[2, 5.4].map((x) => opening(x, 2.6, 0.7, 2.35)),
      opening(9.3, 2, out, 2.3, 0.14),
      ...[13, 16.4, 20, 23.6, 27.4].map((x) => opening(x, 2.4, 0.85, 2.3)),
    ]
    wall(k, s, inner, east, { tops: long, bands: brick, ops: garden }, (w) => {
      windows(
        garden.filter((_, i) => i !== 2),
        4
      )
      lights(k, garden[2], { frame: white, parts: 2, transom: 0.95 })
      fascia(w / 2, w, long)
      for (const x of [0.3, w / 2, w - 0.2]) pipe(k, x, 0.05, long - 0.3, 0.07, '#d8d6cf')
    })
    const side = [opening(3, 1.2, 1.1, 2.3), opening(8, 1.2, 1.1, 2.3)]
    wall(k, s, east, ne, { tops: long, bands: brick, ops: side }, (w) => {
      windows(side, 2)
      fascia(w / 2, w, long)
    })
    const road = [2.4, 6, 9.6, 13.2, 17.6, 21.4, 25.2, 29, 32.6].map((x) => opening(x, 1.8, 1.35, 2.35))
    wall(k, s, ne, nw, { tops: long, bands: brick, ops: road }, (w) => {
      windows(road, 3)
      fascia(w / 2, w, long)
      for (const x of [0.2, 11.4, 19.6, w - 0.2]) pipe(k, x, 0.05, long - 0.3, 0.07, '#d8d6cf')
    })
    const flatRoof = coat('felt:#817f78')
    lid(k, [nw, [deep, 0], inner, east, ne], long + 0.03, flatRoof)
    lid(k, [[deep, 0], sw, se, inner], wing + 0.03, flatRoof)
    wall(k, s, inner, [deep, 0], { base: wing - 0.1, tops: long - 0.05, bands: brick })
    // The hall rises above the roof with a strip of high windows on both long sides.
    const [l, r, near, far] = [0.8, 8.8, -3.6, -21.8]
    const box: Vec2[] = [
      [l, near],
      [r, near],
      [r, far],
      [l, far],
    ]
    box.forEach((p, i) => {
      const q = box[(i + 1) % 4]
      const n = i % 2 ? 6 : 0,
        w = Math.hypot(q[0] - p[0], q[1] - p[1])
      const ops = Array.from({ length: n }, (_, j) =>
        opening((w * (j + 0.5)) / n, w / n - 0.5, long + 0.16, hall - 0.18, 0.07)
      )
      wall(k, s, p, q, { base: long - 0.1, tops: hall, bands: [[99, coat('board:#d9d5c9')]], ops }, () => {
        for (const o of ops) lights(k, o, { frame: white, parts: 2 })
        k.box(w / 2, hall + 0.02, 0.05, w + 0.2, 0.14, 0.14, '#6d6e70')
      })
    })
    lid(k, box, hall + 0.05, flatRoof)
    for (const [x, z] of [
      [3, -26],
      [6.4, -26],
      [3, -31],
      [15, -2.1],
      [22, -2.1],
    ])
      k.box(x, (x > deep ? wing : long) + 0.16, z, 1.1, 0.28, 1.1, 'glass:#a9b6b8')
  })
}

export default {
  id: 'w52115111',
  name: 'Cherry Trees Day Centre',
  aliases: ['Cherry Trees'],
  view: [1388.6, -127.6, 1398.2, -132.5, 1.9],
  wall: 'stock:#c0a67c',
  roofRise: 0,
  mass(k, b) {
    paint(k, b)
    return true
  },
} satisfies BuildingDetail
