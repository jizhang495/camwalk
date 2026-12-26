import type { Feature, Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { downpipe, plane, side, type Item } from './catharineParts'
import { gutter, lid, pane, roofs, shell, type Body } from './coleridgeVillasParts'
import {
  door,
  lights,
  onEdge,
  onFront,
  opening,
  ridge,
  room,
  stack,
  type Bands,
  type Site,
} from './gwydirParts'
import { coat, dim, panel, sheet } from './homeFinish'
import { east, west } from './millPairsPlan'
import { apron } from './romseyShopParts'
import { at, P } from './rossParts'

// Two pairs of houses on Mill Road with low rooms built out to the pavement.
//   https://capturingcambridge.org/mill-road-area/mill-road/278-mill-road/ (picture of 30 August 2021)
//   https://capturingcambridge.org/mill-road-area/mill-road/286-mill-road/ (picture of 30 August 2021)
// The two pictures show both fronts and the west gables. Heights come from the Environment Agency
// survey of 11 December 2019. The backs are estimates.
const stock = coat('gault:#94855f'),
  gable = coat('gault:#7d7255'),
  cleaned = coat('gault:#c5a883'),
  tiles = coat('plain:#54423a'),
  orange = coat('plain:#94563f'),
  render = coat('render:#b7ac98'),
  cream = coat('render:#c9ba9b'),
  grey = coat('render:#a8a297')
const white = '#ecedea',
  black = '#2b2c2d',
  tarmac = 'asphalt:#a29c95'

type House = { wide: number; deep: number; back: { u: Vec2; to: number } }
const pitchOf = ({ deep }: House, eaves: number, top: number) => (top - eaves) / (deep / 2)
const outline = ({ deep }: House, eaves: number, top: number): Vec2[] => [
  [0, eaves],
  [deep / 2, top],
  [deep, eaves],
]
/** Main range along the road and the wing behind it. */
function covers(
  k: Kit,
  s: Site,
  house: House,
  eaves: number,
  top: number,
  wing: { eaves: number; top: number }
) {
  const { wide, deep, back } = house,
    pitch = pitchOf(house, eaves, top),
    [l, r] = back.u,
    mid = (l + r) / 2,
    fall = (wing.top - wing.eaves) / (mid - l),
    o = 0.24
  const bodies: Body[] = [
    {
      u: [-0.04, wide + 0.04],
      v: [-o, deep + o],
      slopes: [
        [0, pitch, eaves],
        [0, -pitch, eaves + pitch * deep],
      ],
      paint: tiles,
      eaves,
    },
    {
      u: [l - o, r + o],
      v: [deep / 2, back.to + o],
      slopes: [
        [fall, 0, wing.eaves - fall * l],
        [-fall, 0, wing.eaves + fall * r],
        [0, -fall, wing.eaves + fall * back.to],
      ],
      paint: tiles,
      eaves: wing.eaves,
    },
  ]
  roofs(k, s, bodies)
  ridge(k, at([-0.02, deep / 2], top), at([wide + 0.02, deep / 2], top), '#4a3a32')
  const meet = deep - (wing.top - eaves) / pitch,
    end = back.to - (mid - l)
  ridge(k, at([mid, meet], wing.top), at([mid, end], wing.top), '#4a3a32')
  for (const u of [l - o, r + o])
    ridge(k, at([mid, end], wing.top), at([u, back.to + o], wing.eaves - fall * o), '#4a3a32', 0.075)
  const trim = { trim: '#d9d7cf', tint: black, out: o }
  gutter(k, [l, back.to], [l, deep + 0.3], wing.eaves, fall, trim)
  gutter(k, [r, deep + 0.3], [r, back.to], wing.eaves, fall, trim)
  gutter(k, [r, back.to], [l, back.to], wing.eaves, fall, { ...trim, ends: [o, o] })
  for (const [p, q] of [
    [wide, r + 0.2],
    [l - 0.2, 0],
  ])
    gutter(k, [p, deep], [q, deep], eaves, pitch, trim)
}
/** Walls of the wing, with plain openings that no picture shows. */
function rear(k: Kit, s: Site, house: House, eaves: number, high: number, coats: [Bands, Bands], low?: Item[]) {
  const { wide, deep, back } = house,
    [l, r] = back.u,
    long = back.to - deep,
    half = (r - l) / 2,
    look = { frame: white, sill: '#b9b2a2' }
  // Left and right are the two houses, so the coat changes at the party wall.
  side(k, s, P([wide, deep]), P([r, deep]), { tops: eaves, bands: coats[1] })
  side(k, s, P([l, deep]), P([0, deep]), { tops: eaves, bands: coats[0] })
  side(k, s, P([r, deep]), P([r, back.to]), {
    tops: high,
    bands: coats[1],
    items: [pane(long * 0.55, 1.1, 3.6, 4.8, look), pane(long * 0.55, 1.2, 0.95, 2.1, look)],
  })
  side(k, s, P([l, back.to]), P([l, deep]), {
    tops: high,
    bands: coats[0],
    items: [pane(long * 0.45, 1.1, 3.6, 4.8, look), pane(long * 0.45, 1.2, 0.95, 2.1, look)],
  })
  const plain = (mid: number): Item[] => [
    pane(mid, 1.2, 3.5, 4.8, look),
    pane(mid - 0.75, 1.1, 0.95, 2.1, look),
    {
      from: mid + 0.35,
      to: mid + 1.2,
      top: 2.1,
      deep: 0.12,
      paint: (kit, o) => door(kit, o, { paint: '#e4e4df', frame: white, kind: 'glazed' }),
    },
  ]
  side(k, s, P([r, back.to]), P([r - half, back.to]), {
    tops: high,
    bands: coats[1],
    items: low ?? plain(half / 2),
  })
  side(k, s, P([l + half, back.to]), P([l, back.to]), {
    tops: high,
    bands: coats[0],
    items: low ?? plain(half / 2),
  })
}
/** Net curtain in folds behind the panes. */
function net(k: Kit, l: number, r: number, low: number, top: number, z: number) {
  const n = Math.round((r - l) / 0.055)
  for (let i = 0; i < n; i++)
    sheet(
      k,
      l + ((r - l) * i) / n,
      l + ((r - l) * (i + 1)) / n,
      low,
      top,
      z,
      ['#a7aaa5', '#8f938f', '#b2b4af', '#999d99', '#858985'][(i * 7 + ((i * i) % 5)) % 5]
    )
}
/** White window with small lights over larger ones. */
const casement = (from: number, to: number, low: number, top: number, parts: number, share = 0.7): Item => ({
  from,
  to,
  low,
  top,
  deep: 0.06,
  paint: (k, o) => {
    lights(k, o, { frame: white, parts, transom: low + (top - low) * share })
    k.box(o.x, low - 0.025, 0, to - from + 0.08, 0.05, 0.16, white)
    net(k, from + 0.08, to - 0.08, low + 0.07, low + (top - low) * share - 0.03, -0.049)
  },
})
/** Row of three narrow panes in a white frame. */
const triple = (from: number, to: number, low: number, top: number, bar = false): Item => ({
  from,
  to,
  low,
  top,
  deep: 0.07,
  paint: (k, o) => {
    lights(k, o, { frame: white, parts: 3, transom: bar ? (low + top) / 2 : undefined })
    k.box(o.x, low - 0.03, 0.01, to - from + 0.1, 0.06, 0.2, white)
    if (!bar) return
    // Slats of the blind.
    for (let y = low + 0.1; y < top - 0.08; y += 0.06)
      sheet(k, from + 0.07, to - 0.07, y, y + 0.035, -0.058, '#9a9da0')
  },
})
const stone = (k: Kit, l: number, r: number, y: number) =>
  k.box((l + r) / 2, y + 0.13, 0.004, r - l, 0.26, 0.03, '#8f7d66')

function forecourt(k: Kit, l: number, r: number, reach: number) {
  apron(k, [l, r], reach, tarmac)
}

export function westPair(k: Kit, site: Feature) {
  if (site.points.length !== 8) return false
  onFront(k, site, west.edge, (s) => {
    const { wide, deep, shop, bay, wall, stub } = west,
      [eaves, top] = [5.72, 8.02],
      line = outline(west, eaves, top),
      walls: Bands = [[99, stock]],
      ends: Bands = [[99, gable]]
    const items: Item[] = [
      casement(1.94, 3.74, 4, 5.52, 3),
      casement(7.15, 9.05, 3.92, 5.52, 2),
      {
        from: 4.53,
        to: 5.49,
        top: 2.87,
        deep: 0.1,
        paint: (kit, o) => door(kit, o, { paint: '#33405f', frame: white, over: 0.62, kind: 'panels' }),
      },
      {
        from: 5.86,
        to: 6.76,
        top: 2.82,
        deep: 0.05,
        paint: (kit, o) => {
          const z = -o.deep
          sheet(kit, o.x - 0.43, o.x + 0.43, o.low, o.top, z + 0.01, room(2))
          for (const t of [-1, 1])
            kit.box(o.x + t * 0.405, (o.low + o.top) / 2, z + 0.045, 0.09, o.top - o.low, 0.08, white)
          for (const [y, h] of [
            [o.top - 0.04, 0.08],
            [2.2, 0.16],
            [o.low + 0.14, 0.28],
          ])
            kit.box(o.x, y, z + 0.043, 0.73, h, 0.076, white)
          kit.box(o.x, o.low + 0.33, z + 0.09, 0.26, 0.09, 0.02, '#d9dad8')
          kit.box(o.x + 0.36, o.low + 1.05, z + 0.1, 0.03, 0.2, 0.05, '#c7c9c8')
          kit.box(o.x, o.low - 0.07, 0.02, 1, 0.14, 0.3, '#a9a397')
        },
      },
    ]
    shell(k, s, [0, wide], [0, deep], walls, {
      front: {
        tops: eaves,
        items,
        paint: () => {
          stone(k, 4.42, 5.62, 2.9)
          stone(k, 5.76, 6.86, 2.85)
          // Overflow of the bay runs across to the pipe at the corner.
          downpipe(k, wide - 0.13, -0.1, eaves - 0.12, 0.07, white)
          k.rod(bay.x + bay.half, 2.98, 0.4, wide - 0.13, 2.72, 0.08, 0.036, white, 7)
          downpipe(k, 0.3, shop.high, eaves - 0.12, 0.07, black)
        },
      },
      right: { tops: line, bands: ends },
      left: { tops: line, bands: ends },
    })
    covers(k, s, west, eaves, top, { eaves: 5.75, top: 7.55 })
    rear(k, s, west, eaves, 5.75, [walls, walls])
    // White gutter over the west house, dark over the other.
    const pitch = pitchOf(west, eaves, top)
    gutter(k, [0, 0], [5.6, 0], eaves, pitch, { trim: '#4a4744', tint: black, out: 0.24 })
    gutter(k, [5.6, 0], [wide, 0], eaves, pitch, { trim: white, tint: '#e3e4e1', out: 0.24 })
    const z = -deep / 2
    stack(k, { x: wide - 0.36, z, wide: 0.66, long: 1.25, low: top - 0.75, top: 9.35, pots: 1, brick: gable })
    stack(k, {
      x: 0.36,
      z,
      wide: 0.6,
      long: 1.2,
      low: top - 0.7,
      top: 9.1,
      pots: 4,
      brick: gable,
      clay: '#8d4434',
    })
    bayWindow(k, s)
    // Low room before the east house, faced with cleaned brick between rendered strips.
    const { u, out, high } = shop,
      w = u[1] - u[0],
      face: Bands = [
        [high - 0.44, cleaned],
        [99, grey],
      ]
    shell(k, s, u, [-out, 0], walls, {
      front: {
        tops: high,
        bands: face,
        items: [triple(2.55, 3.95, 0.98, 2.32, true)],
        paint: () => {
          for (const [l, r] of [
            [0, 0.17],
            [w - 0.2, w],
          ])
            panel(k, l, r, s.foot(P([u[0], -out]), P([u[1], -out])), high - 0.44, 0.012, grey)
          k.box(w / 2, high - 0.44, 0.012, w, 0.05, 0.05, '#aeb0ad')
          k.box(w - 0.32, 2.55, 0.03, 0.1, 0.16, 0.06, '#d9d6cd')
        },
      },
      right: { tops: high },
      left: { tops: high, bands: [[99, gable]] },
    })
    lid(k, u, [-out, 0], high + 0.01, '#6c6e6e', '#b9bcba')
    // Lead lantern on its roof.
    const [a, b, c, d] = [
        at([1.05, -0.98], high + 0.02),
        at([3, -0.98], high + 0.02),
        at([3, -0.05], high + 0.02),
        at([1.05, -0.05], high + 0.02),
      ],
      [p, q] = [at([1.65, -0.42], high + 0.62), at([2.5, -0.42], high + 0.62)]
    k.tri(a, b, q, '#aab0b3')
    k.tri(a, q, p, '#aab0b3')
    k.tri(b, c, q, '#8f969a')
    k.tri(c, d, p, '#9da4a7')
    k.tri(c, p, q, '#9da4a7')
    k.tri(d, a, p, '#8f969a')
    k.rod(...p, ...q, 0.05, '#4d5257', 6)
    for (const [m, n] of [
      [a, p],
      [d, p],
      [b, q],
      [c, q],
    ])
      k.rod(...m, ...n, 0.03, '#6c7276', 5)
    if (k.scope === 'building') return
    forecourt(k, 0, wide, 5.3)
    // Rendered walls round the forecourt.
    const run = (from: Vec2, to: Vec2, h: number, thick: number) =>
      onEdge(k, P(from), P(to), (long) => {
        const foot = s.foot(P(from), P(to)) - 0.05
        panel(k, 0, long, foot, h, thick / 2, cream)
        k.at(0, 0, 0, Math.PI, () => panel(k, -long, 0, foot, h, thick / 2, cream))
        for (const [x, yaw] of [
          [0, -Math.PI / 2],
          [long, Math.PI / 2],
        ])
          k.at(x, 0, 0, yaw, () => panel(k, -thick / 2, thick / 2, foot, h, 0, cream))
        k.box(long / 2, h + 0.02, 0, long + 0.03, 0.05, thick + 0.04, '#c4b79b')
      })
    run([wall.u[0], wall.v], [wall.u[1], wall.v], wall.high, 0.18)
    run([stub, wall.v], [stub, -0.02], 1.2, 0.15)
    onEdge(k, P([wall.u[1], wall.v + 0.12]), P([wall.u[1], -0.05]), (long) => {
      for (const y of [0.12, 0.85]) k.box(long / 2, y, 0, long, 0.03, 0.025, black)
      for (let x = 0.04; x < long; x += 0.115)
        k.box(x, 0.52, 0, 0.014, 0.92 + (x % 0.23 > 0.115 ? 0.12 : 0), 0.014, black)
      k.box(0.02, 0.55, 0, 0.04, 1.2, 0.04, black)
    })
  })
  return true
}
/** Square window under a tiled hood. */
function bayWindow(k: Kit, s: Site) {
  const { x, half, out } = west.bay,
    [low, head] = [0.72, 2.82]
  const ring: Vec2[] = [
    [x - half, 0],
    [x - half, -out],
    [x + half, -out],
    [x + half, 0],
  ]
  for (let i = 1; i < 4; i++) {
    const [p, q] = [P(ring[i - 1]), P(ring[i])]
    onEdge(k, p, q, (w) => {
      panel(k, 0, w, s.foot(p, q), low, 0, stock)
      const o = opening(w / 2, w - 0.02, low, head, 0.05)
      lights(k, o, { frame: white, parts: i === 2 ? 2 : 1, transom: 2.18 })
      net(k, 0.07, w - 0.07, low + 0.07, 2.15, -0.038)
      k.box(w / 2, low - 0.02, 0.02, w + 0.06, 0.06, 0.1, white)
      k.box(w / 2, head + 0.13, 0.03, w + 0.06, 0.27, 0.07, white)
      k.box(w / 2, head + 0.27, 0.08, w + 0.18, 0.08, 0.2, white)
    })
  }
  const y = head + 0.32,
    up = y + 0.68,
    o = 0.14,
    [l, r, L, R] = [x - half - o, x + half + o, x - half + 0.38, x + half - 0.38]
  plane(k, s, orange, y, at([l, -out - o], y), at([r, -out - o], y), at([R, 0], up), at([L, 0], up))
  plane(k, s, orange, y, at([l, 0], y), at([l, -out - o], y), at([L, 0], up))
  plane(k, s, orange, y, at([r, -out - o], y), at([r, 0], y), at([R, 0], up))
  for (const [a, b] of [
    [l, L],
    [r, R],
  ])
    k.rod(...at([a, -out - o], y), ...at([b, 0], up), 0.04, '#7a4a39', 6)
  k.rod(...at([L, -0.02], up), ...at([R, -0.02], up), 0.05, '#6d5f52', 6)
}

export function eastPair(k: Kit, site: Feature) {
  if (site.points.length !== 8) return false
  onFront(k, site, east.edge, (s) => {
    const { wide, deep, brick, render: low, rail, passage } = east,
      [eaves, top] = [5.65, 7.82],
      line = outline(east, eaves, top),
      party = 5.8,
      walls: Bands = [[99, stock]],
      grey: Bands = [[99, render]]
    side(
      k,
      s,
      P([0, 0]),
      P([party, 0]),
      {
        tops: eaves,
        bands: walls,
        items: [
          casement(2.02, 3.81, 4.0, 5.45, 3),
          {
            from: 4.5,
            to: 5.4,
            top: 2.75,
            deep: 0.12,
            paint: (kit, o) => door(kit, o, { paint: '#5d2a26', frame: '#5a2b27', over: 0.55, kind: 'glazed' }),
          },
        ],
      },
      () => {
        stone(k, 4.4, 5.5, 2.78)
        downpipe(k, 0.12, -0.1, eaves - 0.12, 0.07, black)
        k.box(party - 0.24, 4.95, 0.1, 0.3, 0.38, 0.18, '#1f5a74')
      }
    )
    side(k, s, P([party, 0]), P([wide, 0]), {
      tops: eaves,
      bands: grey,
      items: [
        casement(7.14 - party, 7.97 - party, 3.9, 5.42, 2, 0.68),
        casement(8.53 - party, 9.45 - party, 3.9, 5.42, 2, 0.68),
      ],
    })
    shell(k, s, [0, wide], [0, deep], walls, {
      right: { tops: line, bands: grey, paint: () => downpipe(k, 0.12, 0, eaves - 0.3, 0.07, black) },
      left: { tops: line, bands: [[99, gable]] },
    })
    covers(k, s, east, eaves, top, { eaves: 5.3, top: 7.25 })
    rear(k, s, east, eaves, 5.3, [walls, grey])
    gutter(k, [0, 0], [wide, 0], eaves, pitchOf(east, eaves, top), { trim: '#3d3b39', tint: black, out: 0.24 })
    const z = -deep / 2
    // The west stack is cut down and rendered. The other keeps its pots, one of them tall.
    stack(k, { x: wide - 0.38, z, wide: 0.7, long: 1.35, low: top - 0.8, top: 8.55, pots: 0, brick: render })
    stack(k, {
      x: 0.36,
      z,
      wide: 0.62,
      long: 1.25,
      low: top - 0.8,
      top: 9.25,
      pots: 3,
      brick: gable,
      clay: '#8d4434',
    })
    k.cyl(0.36, 9.95, z + 0.36, 0.12, 0.15, 1.4, '#8f4031', 12)
    k.cyl(0.36, 10.66, z + 0.36, 0.15, 0.15, 0.06, '#8f4031', 12)

    // Brick room with an old shop fascia between two consoles.
    {
      const { u, out, high } = brick,
        w = u[1] - u[0]
      shell(k, s, u, [-out, 0], walls, {
        front: {
          tops: high,
          bands: [[99, cleaned]],
          items: [triple(1.35, 2.85, 1.2, 2.35)],
          paint: () => {
            k.box(w / 2, high - 0.31, 0.05, w - 0.36, 0.5, 0.1, '#dfe0dc')
            for (const y of [high - 0.42, high - 0.3]) sheet(k, 0.2, w - 0.2, y, y + 0.012, 0.102, '#b9bbb7')
            for (const x of [0.1, w - 0.1]) {
              k.box(x, high - 0.28, 0.08, 0.17, 0.6, 0.16, white)
              k.box(x, high - 0.12, 0.2, 0.15, 0.16, 0.12, white)
              k.box(x, high - 0.5, 0.17, 0.11, 0.12, 0.05, '#cfd0cb')
              k.box(x, high + 0.07, 0.12, 0.22, 0.12, 0.26, '#6a6257')
            }
            k.box(w / 2, high + 0.01, 0.08, w - 0.4, 0.08, 0.24, '#5f574e')
            panel(k, 0, w, s.foot(P([u[0], -out]), P([u[1], -out])), 0.12, 0.008, coat('brick:#8a5140'))
          },
        },
        right: { tops: high, bands: [[99, coat('painted:#c9bb9d')]] },
        left: { tops: high, bands: [[99, gable]] },
      })
      lid(k, u, [-out, 0], high, '#5f6162', '#4f4a44')
    }
    // Rendered room under a black board that carries no name.
    {
      const { u, out, high } = low,
        w = u[1] - u[0]
      shell(k, s, u, [-out, 0], grey, {
        front: {
          tops: high,
          items: [
            {
              from: 0.72,
              to: 1.5,
              top: 2.14,
              deep: 0.1,
              paint: (kit, o) => door(kit, o, { paint: '#1c1e20', frame: white, kind: 'panels' }),
            },
            triple(2.6, 4.05, 1.0, 2.3),
          ],
          paint: () => {
            k.box(w / 2, high - 0.24, 0.05, w + 0.02, 0.6, 0.09, '#1f1e20')
            for (const y of [high - 0.55, high + 0.07]) k.box(w / 2, y, 0.06, w + 0.05, 0.035, 0.12, '#151516')
            k.box(0.14, 2.45, 0.08, 0.1, 0.12, 0.16, '#6a6c6c')
          },
        },
        right: { tops: high },
        left: { tops: high },
      })
      lid(k, u, [-out, 0], high + 0.005, '#5f6162', '#8f887b')
    }
    if (k.scope === 'building') return
    forecourt(k, 0, wide + 2.05, 5.3)
    onEdge(k, P([rail.u[0], rail.v]), P([rail.u[1] - 0.02, rail.v]), (w) => {
      for (const y of [0.1, 0.8]) k.box(w / 2, y, 0, w, 0.03, 0.03, black)
      for (let i = 0; i <= 6; i++)
        k.box(0.02 + (i * (w - 0.04)) / 6, 0.46, 0, 0.022, i ? 0.96 : 1.05, 0.022, black)
    })
    onEdge(k, P([passage.u[0], passage.v]), P([passage.u[2], passage.v]), (w) => {
      const m = passage.u[1] - passage.u[0]
      // Barred metal gate beside a boarded one.
      for (const x of [0.03, m - 0.03]) k.box(x, 0.9, 0, 0.055, 1.9, 0.055, x > 0.1 ? '#a7abac' : black)
      for (const y of [0.15, 0.95, 1.7]) k.box(m / 2, y, 0, m, 0.035, 0.03, black)
      for (let i = 1; i < 8; i++) k.box((i * m) / 8, 0.92, 0, 0.018, 1.56, 0.018, black)
      const n = 7,
        step = (w - m) / n
      for (let i = 0; i < n; i++)
        k.box(
          m + (i + 0.5) * step,
          0.92,
          0.01 * (i % 2),
          step + 0.012,
          1.84,
          0.025,
          dim('#8d5f42', 0.94 + ((i * 3) % 4) * 0.04)
        )
      for (const y of [0.3, 1.5]) k.box((m + w) / 2, y, -0.035, w - m, 0.09, 0.04, '#74492f')
    })
  })
  return true
}
