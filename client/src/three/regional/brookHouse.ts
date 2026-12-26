import type { Feature, Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { coat, type Coat } from './homeFinish'
import type { P3 } from './placeParts'
import { chimney, cut, inFront, quad, ridge, sheet, type Gap } from './romseyLandmarkParts'
import { lid, run } from './romseyShopParts'
import {
  blind,
  curtain,
  dark,
  door,
  downpipe,
  eaves,
  groundAt,
  lights,
  roofs,
  sidesOf,
  verge,
  white,
  type Body,
  type Opening,
  type Side,
} from './seymourParts'
import { bay, brook, low, wings } from './seymourPlan'

// Brook House: three wings of two storeys under pantiles, with flat day rooms before the south
// gable and a glazed veranda beside it. Sources and estimates are in blocks/w133619933.ts.
const brick = coat('gault:#a17c59'),
  tiles: Coat = { tint: 'pantile:#7e837e', gain: 1, scale: 1 },
  ridgeTile = '#6a655c',
  felt = '#77777a',
  board = '#44464a',
  grey = '#c9cbc9',
  foot = -0.7
const eave = 5.55,
  top = 8.95
const { south, east, north } = wings
const mid = {
  south: (south.u[0] + south.u[1]) / 2,
  east: (east.d[0] + east.d[1]) / 2,
  north: (north.u[0] + north.u[1]) / 2,
}
const over = 0.32
const slope = (half: number) => (top - eave) / half
const pitch = {
  south: slope((south.u[1] - south.u[0]) / 2),
  east: slope((east.d[1] - east.d[0]) / 2),
  north: slope((north.u[1] - north.u[0]) / 2),
}
const edge = (p: number) => eave - over * p

// Windows of 1.1 m with a rail at half height. Some have their curtains drawn.
const glass = [dark, dark, curtain, dark, blind, dark, dark]
const pane = (i: number, w: number, tall: boolean) =>
  w > 1.4 ? lights(w > 2 ? 3 : 2, 0.7, glass[i % 7]) : lights(1, tall ? 0.6 : 0.5, glass[i % 7])
const upper = (at: number, i = 0, w = 1.12): Opening => ({
  at,
  y: 3.86,
  w,
  h: 1.34,
  deep: 0.08,
  sill: grey,
  fit: pane(i, w, false),
})
const lower = (at: number, i = 0, w = 1.12): Opening => ({
  at,
  y: 0.82,
  w,
  h: 1.72,
  deep: 0.08,
  sill: grey,
  fit: pane(i, w, true),
})
const pairs = (at: number[], shift = 0) => at.flatMap((x, i) => [upper(x, i + shift), lower(x, i + shift + 3)])

/** White board and dark edge round a flat roof. */
const rim = (k: Kit, face: Side, at: number, span: Vec2, y: number) =>
  eaves(k, face, at, span, y, { board: white, gutter: '', soffit: '#d5d4cc', over: 0.34, high: 0.26 })

function canted(k: Kit) {
  // Two storeys of glass with a brick apron between them, under a flat lead roof.
  k.at(bay.u, 0, -wings.east.d[0], 0, () => {
    const ring: Vec2[] = [
      [-bay.half, 0],
      [-bay.front, bay.out],
      [bay.front, bay.out],
      [bay.half, 0],
    ]
    for (let i = 0; i < 3; i++) {
      const [a, b] = [ring[i], ring[i + 1]],
        w = Math.hypot(b[0] - a[0], b[1] - a[1])
      k.at(a[0], 0, a[1], Math.atan2(a[1] - b[1], b[0] - a[0]), () => {
        const n = i === 1 ? 3 : 1
        const gaps: Gap[] = [
          {
            x: w / 2,
            y: 0.75,
            w: w - 0.1,
            h: 1.75,
            deep: 0.05,
            fit: lights(n, 0.72, i === 1 ? dark : curtain),
          },
          {
            x: w / 2,
            y: 3.75,
            w: w - 0.1,
            h: 1.55,
            deep: 0.05,
            fit: lights(n, undefined, i === 1 ? dark : blind),
          },
        ]
        cut(
          k,
          [
            [0, foot],
            [w, foot],
            [w, 5.4],
            [0, 5.4],
          ],
          gaps.map(({ x, y, w: s, h }) => [
            [x - s / 2, y],
            [x + s / 2, y],
            [x + s / 2, y + h],
            [x - s / 2, y + h],
          ]),
          brick
        )
        for (const o of gaps) {
          o.fit?.(k, o)
          k.box(o.x, o.y - 0.035, 0.03, w + 0.04, 0.07, 0.16, grey)
        }
      })
    }
    const lead: P3[] = [
      [-bay.half - 0.16, 5.62, 0.02],
      [-bay.front - 0.14, 5.52, bay.out + 0.2],
      [bay.front + 0.14, 5.52, bay.out + 0.2],
      [bay.half + 0.16, 5.62, 0.02],
    ]
    quad(k, lead[0], lead[1], lead[2], lead[3], coat('zinc:#8f9ba6'))
    for (let i = 0; i < 3; i++) {
      const [p, q] = [lead[i], lead[i + 1]]
      quad(k, [p[0], 5.38, p[2]], [q[0], 5.38, q[2]], q, p, coat('board:#dfe1df'))
    }
    quad(
      k,
      [-bay.front - 0.14, 5.39, bay.out + 0.2],
      [-bay.half - 0.16, 5.39, 0.02],
      [bay.half + 0.16, 5.39, 0.02],
      [bay.front + 0.14, 5.39, bay.out + 0.2],
      coat('board:#c9cbc9')
    )
  })
}

export function paintBrookHouse(k: Kit, site: Feature) {
  const side = sidesOf(site)
  inFront(k, brook, () => {
    // South wing. Its gable has three windows and stands behind the flat day rooms.
    const [w0, w1] = south.u,
      [d0, d1] = south.d
    const gable = (lo: number, hi: number): Vec2[] => [
      [lo, eave],
      [(lo + hi) / 2, top],
      [hi, eave],
    ]
    side(k, 's', d0, south.u, {
      foot: 2.5,
      top: gable(w0, w1),
      coat: brick,
      gaps: [17, 19.2, 21.4].map((x, i) => upper(x, i ? 4 : 0)),
    })
    verge(
      k,
      's',
      d0 - 0.1,
      [
        [w0 - over, edge(pitch.south) + 0.03],
        [mid.south, top + 0.03],
        [w1 + over, edge(pitch.south) + 0.03],
      ],
      white
    )
    side(
      k,
      'e',
      w1,
      south.d,
      {
        foot,
        top: eave,
        coat: brick,
        gaps: [
          { ...upper(10.1, 0, 2.2), y: 3.8 },
          { ...upper(14, 1, 2.2), y: 3.8 },
          upper(17.3, 2, 1.1),
          { ...lower(8, 3, 1.6), y: 0.4, h: 2.1 },
          { ...lower(11, 5, 1.6), y: 0.4, h: 2.1 },
          { at: 14.6, y: 0, w: 1, h: 2.3, deep: 0.1, fit: door({ leaves: 1 }) },
          lower(17.2, 4, 1.5),
        ],
      },
      (x) => downpipe(k, x(d0 + 0.18), 3.1, eave, '#dcdcd6', over)
    )
    side(k, 'w', w0, south.d, {
      foot: 2.4,
      top: eave,
      coat: brick,
      gaps: [8.2, 11.4, 14.6, 17.6].map((x, i) => upper(x, i)),
    })

    // East wing, to the garden and to the rear.
    const [e0, e1] = east.u,
      [f, b] = east.d
    const bays = [28.4, 31.65, 34.95, 38.2, 41.5, 46.3]
    side(
      k,
      's',
      f,
      [w1, e1],
      {
        foot,
        top: [
          [w1, eave],
          [bay.u - 2.34, eave],
          [bay.u - 2.34, 5.72],
          [bay.u, 7.55],
          [bay.u + 2.34, 5.72],
          [bay.u + 2.34, eave],
          [e1, eave],
        ],
        coat: brick,
        gaps: [
          ...pairs(bays),
          upper(25.35, 0, 1.7),
          { at: 24.9, y: 0, w: 1.9, h: 2.35, deep: 0.1, fit: door({ leaves: 2 }) },
          { ...upper(48.2, 4, 0.52), y: 4.28, h: 0.92 },
          { ...upper(54.1, 1, 0.9) },
          { ...lower(54.1, 4, 0.9) },
        ],
      },
      (x) => {
        downpipe(k, x(43.95), foot, eave, '#dcdcd6', over)
        // A few courses stand out at the top of the small gable.
        k.box(x(bay.u), 7.1, 0.02, 0.85, 0.06, 0.05, brick.tint)
      }
    )
    canted(k)
    verge(
      k,
      's',
      f - 0.08,
      [
        [bay.u - 2.35, 5.76],
        [bay.u, 7.62],
        [bay.u + 2.35, 5.76],
      ],
      '#cfccc2',
      0.09
    )
    const end = gable(f, b)
    const endWindows = [mid.east - 0.2].flatMap((x) => [
      upper(x, 1),
      { at: x, y: 0, w: 1, h: 2.25, deep: 0.1, fit: door() },
    ])
    side(k, 'e', e1, east.d, { foot, top: end, coat: brick, gaps: endWindows })
    side(k, 'w', e0, east.d, {
      foot,
      top: end,
      coat: brick,
      gaps: [upper(mid.east - 1.2, 0), upper(mid.east + 1.4, 3)],
    })
    for (const [face, at] of [
      ['e', e1 + 0.1],
      ['w', e0 - 0.1],
    ] as const)
      verge(
        k,
        face,
        at,
        [
          [f - over, edge(pitch.east) + 0.03],
          [mid.east, top + 0.03],
          [b + over, edge(pitch.east) + 0.03],
        ],
        white
      )
    side(k, 'n', b, [north.u[1], e1], {
      foot,
      top: eave,
      coat: brick,
      gaps: pairs([28.8, 32.1, 35.4, 38.7, 42, 45.3, 48.6, 51.9], 2),
    })
    side(k, 'n', b, [e0, north.u[0]], { foot, top: eave, coat: brick, gaps: [upper(15.6, 1)] })
    side(k, 's', f, [e0, w0], { foot: 2.4, top: eave, coat: brick })

    // North wing with the lower room at its end.
    const [n0, n1] = north.u,
      [g, h] = north.d
    const rear = [31, 34.3, 37.6, 40.9, 44.2]
    side(k, 'e', n1, [g, h], { foot, top: eave, coat: brick, gaps: pairs(rear, 1) })
    side(k, 'w', n0, [g, h], { foot, top: eave, coat: brick, gaps: pairs(rear, 4) })
    side(k, 'n', h, north.u, {
      foot: 3,
      top: gable(n0, n1),
      coat: brick,
      gaps: [{ ...upper(mid.north, 2), y: 5, h: 1.1 }],
    })
    verge(
      k,
      'n',
      h + 0.1,
      [
        [n0 - over, edge(pitch.north) + 0.03],
        [mid.north, top + 0.03],
        [n1 + over, edge(pitch.north) + 0.03],
      ],
      white
    )
    const back = low.rear,
      fall = 3.3,
      high = 4.45
    const flank: Vec2[] = [
      [h, high],
      [back, fall],
    ]
    side(k, 'e', n1, [h, back], {
      foot,
      top: [
        [h, high],
        [back, fall],
      ],
      coat: brick,
      gaps: [lower(48.8, 2, 0.9)],
    })
    side(k, 'w', n0, [h, back], { foot, top: flank, coat: brick })
    side(k, 'n', back, north.u, {
      foot,
      top: fall,
      coat: brick,
      gaps: [lower(20, 1), lower(24.9, 3), { at: 22.4, y: 0, w: 1.05, h: 2.3, deep: 0.1, fit: door() }],
    })

    // Roofs, cut where they meet.
    const hang = 0.12
    const bodies: Body[] = [
      {
        u: [south.u[0] - over, south.u[1] + over],
        d: [d0 - hang, mid.east],
        slopes: { w: [edge(pitch.south), pitch.south], e: [edge(pitch.south), pitch.south] },
      },
      {
        u: [e0 - hang, e1 + hang],
        d: [f - over, b + over],
        slopes: { s: [edge(pitch.east), pitch.east], n: [edge(pitch.east), pitch.east] },
      },
      {
        u: [n0 - over, n1 + over],
        d: [mid.east, h + hang],
        slopes: { w: [edge(pitch.north), pitch.north], e: [edge(pitch.north), pitch.north] },
      },
      {
        u: [bay.u - 2.35, bay.u + 2.35],
        d: [f - 0.1, mid.east],
        slopes: { w: [5.75, 0.79], e: [5.75, 0.79] },
      },
      {
        u: [n0 - 0.15, n1 + 0.15],
        d: [h, back + over],
        slopes: { n: [fall - over * 0.36, 0.36] },
      },
    ]
    roofs(k, bodies, tiles)
    ridge(k, [mid.south, d0 - hang, top], [mid.south, mid.east, top], ridgeTile)
    ridge(k, [e0 - hang, mid.east, top], [e1 + hang, mid.east, top], ridgeTile)
    ridge(k, [mid.north, mid.east, top], [mid.north, h + hang, top], ridgeTile)
    ridge(k, [bay.u, f - 0.1, 7.61], [bay.u, f + 2.4, 7.61], ridgeTile)
    const line = { board, gutter: '#53565a', soffit: '#d9d8d0', over }
    eaves(k, 'e', w1 + over, [d0 - hang, f - over], edge(pitch.south), line)
    eaves(k, 'w', w0 - over, [d0 - hang, f - over], edge(pitch.south), line)
    eaves(k, 's', f - over, [w1 + over, bay.u - 2.35], edge(pitch.east), line)
    eaves(k, 's', f - over, [bay.u + 2.35, e1 + hang], edge(pitch.east), line)
    eaves(k, 's', f - over, [e0 - hang, w0 - over], edge(pitch.east), line)
    eaves(k, 'n', b + over, [n1 + over, e1 + hang], edge(pitch.east), line)
    eaves(k, 'n', b + over, [e0 - hang, n0 - over], edge(pitch.east), line)
    eaves(k, 'e', n1 + over, [b + over, h + hang], edge(pitch.north), line)
    eaves(k, 'w', n0 - over, [b + over, h + hang], edge(pitch.north), line)
    eaves(k, 'n', back + over, [n0 - 0.15, n1 + 0.15], fall - over * 0.36, line)
    // Broad stack on the east slope of the south wing, and small vents.
    chimney(k, [21.6, 12.2], [6.2, 9.7], [0.95, 1.5], { shaft: brick, pots: 0, head: 0.3 })
    for (const [u, d, y] of [
      [33.5, 22.3, 7.95],
      [46.6, 22.1, 7.75],
      [22, 15.8, 6.95],
    ])
      k.cyl(u, y, -d, 0.07, 0.07, 0.5, '#cfd0cc', 6)

    // Day rooms: a flat roof with a deep white edge runs before the gable and turns the corner.
    const day = 3.1,
      room = 2.75
    side(
      k,
      's',
      0.3,
      [0.3, low.veranda - 0.1],
      {
        foot,
        top: day,
        coat: brick,
        gaps: [
          ...[2.6, 5.6, 8.6, 15.6, 18.5, 21.4].map(
            (x, i): Opening => ({ ...lower(x, i + 1, 2.3), y: 0.7, h: 2.05 })
          ),
          { at: 12.1, y: 0, w: 2.2, h: 2.75, deep: 0.12, fit: door({ leaves: 2, high: 2.1 }) },
        ],
      },
      (x) => downpipe(k, x(22.85), foot, day, '#3b3d40', 0.2)
    )
    side(k, 'e', low.veranda - 0.1, [0.3, 6.2], {
      foot,
      top: day,
      coat: brick,
      gaps: [{ ...lower(3.6, 5, 2.1), y: 0.45, h: 2.3 }],
    })
    side(k, 'w', 0.3, [0.3, 5.9], { foot, top: day, coat: brick, gaps: [lower(3.1, 2, 1.8)] })
    side(k, 'n', 5.9, [0.3, 4.35], { foot, top: day, coat: brick })
    // Veranda: white posts with tall panes, then an open part before the inner door.
    side(k, 'n', low.glass, [w1, low.veranda], {
      foot,
      top: day - 0.2,
      coat: coat('board:' + white),
      gaps: [{ at: (w1 + low.veranda) / 2, y: 0, w: 1.1, h: 2.4, deep: 0.05, fit: door() }],
    })
    run(k, [low.veranda, 6.2], [low.veranda, low.glass], (w) => {
      const n = 6
      sheet(k, [0, w], [foot, 0.34], 0, coat('board:#d9d8d0'))
      sheet(k, [0, w], [0.34, day - 0.2], -0.05, coat('board:#3d474e'))
      for (let i = 0; i < n; i++)
        k.box(((i + 0.5) * w) / n, 1.62, -0.035, w / n - 0.06, 2.5, 0.012, i % 3 === 1 ? curtain : dark)
      for (let i = 0; i <= n; i++)
        k.box(Math.min(w - 0.05, Math.max(0.05, (i * w) / n)), 1.6, 0, 0.1, 2.62, 0.12, white)
      for (const y of [0.36, 2.2]) k.box(w / 2, y, 0.002, w, 0.09, 0.1, white)
    })
    for (const d of [15.6, 18.1]) {
      const y = groundAt(k, site, [low.veranda, d])
      k.box(low.veranda, (y + day - 0.1) / 2, -d, 0.12, day - 0.1 - y, 0.12, white)
    }
    lid(
      k,
      [
        [0, 0],
        [low.veranda + 0.2, 0],
        [low.veranda + 0.2, 6.2],
        [0, 6.2],
      ],
      day + 0.02,
      felt
    )
    lid(
      k,
      [
        [w1, 6.2],
        [low.veranda + 0.2, 6.2],
        [low.veranda + 0.2, f],
        [w1, f],
      ],
      day + 0.02,
      felt
    )
    lid(
      k,
      [
        [low.veranda + 0.2, f - 1.65],
        [26.6, f - 1.65],
        [26.6, f],
        [low.veranda + 0.2, f],
      ],
      day + 0.02,
      felt
    )
    quad(
      k,
      [26.6, day - 0.2, -(f - 1.65)],
      [w1, day - 0.2, -(f - 1.65)],
      [w1, day - 0.2, -f],
      [26.6, day - 0.2, -f],
      coat('board:#d5d4cc')
    )
    quad(
      k,
      [low.veranda + 0.2, day - 0.21, -low.glass],
      [w1, day - 0.21, -low.glass],
      [w1, day - 0.21, -f],
      [low.veranda + 0.2, day - 0.21, -f],
      coat('board:#d5d4cc')
    )
    rim(k, 's', 0, [0, low.veranda + 0.2], day + 0.03)
    rim(k, 'e', low.veranda + 0.2, [0, f - 1.65], day + 0.03)
    rim(k, 's', f - 1.65, [low.veranda + 0.2, 26.6], day + 0.03)
    rim(k, 'e', 26.6, [f - 1.65, f], day + 0.03)
    rim(k, 'w', 0, [0, 6.2], day + 0.03)
    rim(k, 'n', 6.2, [0, 4.1], day + 0.03)
    // Lower rooms on the west side.
    const flatRoom = (u: Vec2, d: Vec2, y: number) =>
      lid(
        k,
        [
          [u[0], d[0]],
          [u[1], d[0]],
          [u[1], d[1]],
          [u[0], d[1]],
        ],
        y + 0.02,
        felt
      )
    flatRoom([4.1, w0], [6.2, 14], room)
    flatRoom([9.7, w0], [14, 21.1], room)
    flatRoom([6.15, e0], [21.1, 28.95], day)
    flatRoom([e0 - 0.25, n0], [b, 32.65], room)
    side(k, 'w', 4.35, [5.9, 13.75], {
      foot,
      top: room,
      coat: brick,
      gaps: [7.8, 11.6].map((x, i) => ({ ...lower(x, i, 1.6), h: 1.5 })),
    })
    side(k, 'n', 13.75, [4.35, 9.95], { foot, top: room, coat: brick, gaps: [{ ...lower(7.2, 2), h: 1.5 }] })
    side(k, 'w', 9.95, [13.75, 21.4], {
      foot,
      top: room,
      coat: brick,
      gaps: [
        { at: 17.5, y: 0, w: 1.8, h: 2.3, deep: 0.12, fit: door({ leaves: 2 }) },
        { ...lower(15.2, 3), h: 1.5 },
        { ...lower(19.8, 5), h: 1.5 },
      ],
    })
    side(k, 's', 21.4, [6.45, 9.95], { foot, top: day, coat: brick, gaps: [{ ...lower(8.2, 1), h: 1.5 }] })
    side(k, 's', 21.1, [9.7, e0], { foot: 2.6, top: day, coat: brick })
    side(k, 'w', 6.45, [21.4, 28.7], {
      foot,
      top: day,
      coat: brick,
      gaps: [23.3, 26.5].map((x, i) => lower(x, i + 2, 1.6)),
    })
    side(k, 'n', 28.7, [6.45, 13.4], { foot, top: day, coat: brick, gaps: [lower(9.8, 4, 1.6)] })
    side(k, 'w', 13.4, [28.7, 32.4], { foot, top: room, coat: brick })
    side(k, 'n', 32.4, [13.4, n0], {
      foot,
      top: room,
      coat: brick,
      gaps: [{ at: 15.8, y: 0, w: 1.05, h: 2.2, deep: 0.1, fit: door({ solid: true, paint: '#5a6a72' }) }],
    })
    rim(k, 'w', 4.1, [6.2, 14], room + 0.03)
    rim(k, 'n', 14, [4.1, 9.7], room + 0.03)
    rim(k, 'w', 9.7, [14, 21.1], room + 0.03)
    rim(k, 's', 21.1, [6.15, 9.7], day + 0.03)
    rim(k, 'w', 6.15, [21.1, 28.95], day + 0.03)
    rim(k, 'n', 28.95, [6.15, e0], day + 0.03)
    rim(k, 'w', e0 - 0.25, [28.95, 32.65], room + 0.03)
    rim(k, 'n', 32.65, [e0 - 0.25, n0], room + 0.03)
  })
  return true
}
