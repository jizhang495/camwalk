import type { Feature, Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { tower, towerFront } from '../regional/castlebraePlan'
import { onLine, side, soldiers, downpipe, type Item } from '../regional/catharineParts'
import {
  archedWall,
  ashlar,
  blue,
  blueBand,
  cornerStones,
  redBrick,
  redTile,
  ridged,
  rosettes,
  shapedGable,
  tudor,
} from '../regional/clareCourtParts'
import { door } from '../regional/clareDoor'
import { lights, onFront, sash, sill, stack, wall, type Bands, type Site } from '../regional/gwydirParts'
import type { BuildingDetail } from './types'

// Castlebrae, Castle Court of Clare College, built in 1889 for Agnes Lewis and Margaret
// Gibson. Grade II, Historic England 1126234.
// Seen: the front on 31 March 2000, http://www.cambridge2000.com/cambridge2000/html/0003/P3310388.html ,
// and in May and June 2025 the garden side and the front in the college magazine,
// https://stories.clare.cam.ac.uk/ClareNews2025-hidden-gem-clare/ . The former Porters' Lodge
// door is a window with a glazed door there, and that later state is drawn.
// Measured: ranges, ridges and the roof of the tower in the Environment Agency 1 m survey of
// 11 December 2019. Heights of windows and bands are read from the front views.
// Estimates: the west wing, which no photograph shows. It repeats the middle gable. The
// windows at the back, and the chimneys behind the ridge.
const wine = '#5b2329',
  board = '#5a3a32',
  bands: Bands = [[99, redBrick]]
const eaves = 6.6,
  crest = 10.4

/** Blue band between the floors, dark courses near the ground and a chamfered plinth. */
function trims(k: Kit, w: number, y: number, from = 0.45, to = w - 0.45) {
  if (to - from > 0.3) blueBand(k, from, to, y + 3.86)
  // The ground falls along the front, so the plinth reaches well below the floor.
  k.box(w / 2, y - 0.34, 0.02, w, 1.52, 0.07, redBrick.tint)
  k.box(w / 2, y + 0.45, 0.02, w, 0.07, 0.08, ashlar)
  if (to - from > 0.3) blueBand(k, from, to, y + 0.18, 0.62)
}

function main(k: Kit, s: Site, y: number) {
  const { ring } = s
  const [, , , p3, , , p6, p7, p8, p9, p10, p11, p12, p13, p14] = ring
  const top = y + eaves
  // Between the tower and the middle gable.
  side(k, s, p6, p7, {
    tops: top,
    bands,
    items: [
      tudor(1.95, 2.0, y + 0.75, y + 2.85, 3, { transom: y + 2.05 }),
      tudor(1.95, 1.6, y + 4.55, y + 6.1, 3, { blind: 0.5 }),
    ],
  }, (w) => trims(k, w, y)) // prettier-ignore
  // The door of the house stands inside the tower.
  side(k, s, p3, p6, {
    tops: top,
    bands,
    items: [
      {
        from: 2.0,
        to: 3.15,
        top: y + 2.6,
        deep: 0.3,
        lining: ashlar,
        paint: (kit, o) => {
          door(kit, o, { paint: '#4a3024', frame: '#3b2a22', kind: 'boards', step: '#b3a88f' })
          kit.box(o.x, o.top + 0.12, 0.01, o.w + 0.5, 0.24, 0.06, ashlar)
          for (const t of [-1, 1]) kit.box(o.x + t * (o.w / 2 + 0.12), (o.low + o.top) / 2, 0.01, 0.24, o.top - o.low, 0.06, ashlar) // prettier-ignore
        },
      },
      tudor(0.95, 0.75, y + 0.9, y + 2.4, 1),
      tudor(4.05, 0.75, y + 0.9, y + 2.4, 1),
    ],
  }) // prettier-ignore
  // Middle gable. Returns first.
  const shoulder = y + 7.65
  side(k, s, p7, p8, { tops: shoulder, bands })
  side(k, s, p9, p10, { tops: shoulder, bands })
  side(k, s, p8, p9, {
    tops: y + 6.8,
    bands,
    items: [
      {
        from: 1.97,
        to: 4.47,
        low: y + 0.12,
        top: y + 2.95,
        deep: 0.18,
        lining: ashlar,
        paint: (kit, o) => lodgeWindow(kit, o.x, y),
      },
      tudor(3.22, 2.45, y + 4.65, y + 6.6, 4, { transom: y + 5.9, blind: 0.35 }),
    ],
  }, (w) => {
    trims(k, w, y)
    rosettes(k, w, y + 6.8, shoulder, 7)
  }) // prettier-ignore
  wall(k, s, p8, p9, { tops: shoulder, bands, base: y + 6.79 })
  shapedGable(k, s, p8, p9, {
    low: shoulder,
    step: [y + 8.75, y + 9.25],
    apex: y + 11,
    kink: 1.4,
    items: [tudor(3.22, 0.95, y + 8.05, y + 9.15, 2)],
  })
  k.at(3.22, y + 9.75, 0.01, 0, () => {
    k.box(0, 0, 0, 0.12, 0.5, 0.03, blue)
    k.box(0, 0, 0.001, 0.3, 0.26, 0.03, blue)
  })
  cornerStones(k, 0, 0, 1, -1, y, y + 6.8)
  cornerStones(k, p9[0], 0, -1, -1, y, y + 6.8)
  // East of the gable.
  side(k, s, p10, p11, {
    tops: top,
    bands,
    items: [
      tudor(2.05, 2.35, y + 0.75, y + 2.85, 3, { transom: y + 2.05, blind: 0.4 }),
      tudor(2.05, 1.75, y + 4.55, y + 6.1, 3),
    ],
  }, (w) => trims(k, w, y)) // prettier-ignore
  downpipe(k, p10[0] + 0.25, s.grade(p10[0], 0.4), top - 0.3, p10[1] + 0.09, wine, 0.055)
  downpipe(k, p7[0] - 0.2, s.grade(p7[0], 0.4), top - 0.3, p7[1] + 0.09, wine, 0.055)
  // Garden side: a wide gable, a chimney and the lower kitchen wing.
  const len = Math.hypot(p12[0] - p11[0], p12[1] - p11[1]),
    on = (d: number): Vec2 => [p11[0] + ((p12[0] - p11[0]) * d) / len, p11[1] + ((p12[1] - p11[1]) * d) / len]
  const wide = 7.95
  side(k, s, p11, on(wide), {
    tops: y + 6.8,
    bands,
    items: [
      tudor(6.35, 1.15, y + 0.55, y + 2.55, 2),
      tudor(6.35, 1.2, y + 4.6, y + 6.2, 2),
    ],
  }, (w) => {
    trims(k, w, y)
    rosettes(k, w, y + 6.8, shoulder, 10)
  }) // prettier-ignore
  wall(k, s, p11, on(wide), { tops: shoulder, bands, base: y + 6.79 })
  shapedGable(k, s, p11, on(wide), {
    low: shoulder,
    step: [y + 9.1, y + 9.55],
    apex: y + 11,
    kink: 2.3,
    items: [tudor(3.97, 1.35, y + 7.95, y + 9.2, 3)],
  })
  cornerStones(k, p11[0], p11[1], -1, -1, y, y + 6.8)
  cornerStones(k, on(wide)[0], on(wide)[1], -1, 1, y, y + 6.8)
  const low = y + 6.9
  side(k, s, on(wide), p12, {
    tops: [
      [0, low + 0.1],
      [2.7, y + 8.8],
      [len - wide, low],
    ],
    bands,
    items: [
      {
        from: 1.6,
        to: 2.7,
        low: y + 4.1,
        top: y + 5.6,
        paint: (kit, o) => {
          sash(kit, o, { frame: '#e8e4d9', lights: 3, rows: 2 })
          sill(kit, o, '#5a4438')
        },
      },
      {
        from: 2.6,
        to: 4.5,
        low: y + 0.95,
        top: y + 2.75,
        arch: 0.22,
        paint: (kit, o) => {
          lights(kit, o, { frame: wine, parts: 4, bars: 5 })
          sill(kit, o, '#5a4438')
          soldiers(kit, o.x - o.w / 2 - 0.12, o.x + o.w / 2 + 0.12, o.top, redBrick)
        },
      },
    ],
  }) // prettier-ignore
  k.at(on(wide)[0], 0, on(wide)[1], Math.PI / 2, () => {
    for (const x of [-0.12, 1.15]) downpipe(k, x, s.grade(p11[0] + 0.4, -9), y + 6.4, 0.09, wine, 0.055)
    k.box(1.15, y + 6.45, 0.14, 0.34, 0.3, 0.24, wine)
  })
  // Back.
  const plain = (at: number, bottom: number, high: number, w = 1.05): Item => ({
    from: at - w / 2,
    to: at + w / 2,
    low: bottom,
    top: high,
    deep: 0.1,
    paint: (kit, o) => {
      lights(kit, o, { frame: wine, parts: 2, bars: 2 })
      soldiers(kit, o.x - o.w / 2 - 0.1, o.x + o.w / 2 + 0.1, o.top, redBrick)
      sill(kit, o, '#5a4438')
    },
  })
  const span = Math.hypot(p13[0] - p12[0], p13[1] - p12[1])
  const ends = [span - 8.1, span - 1.6]
  side(k, s, p12, p13, {
    tops: y + 6.2,
    bands,
    items: [1.3, 3.4, 6.2, 9.6, 12.2, 14.6].flatMap((x) => [plain(x, y + 0.9, y + 2.6), plain(x, y + 4.1, y + 5.6)]),
  }) // prettier-ignore
  const back = (u: number): Vec2 => [
    p12[0] + ((p13[0] - p12[0]) * u) / span,
    p12[1] + ((p13[1] - p12[1]) * u) / span,
  ]
  // Upper part of the back, below the higher eaves and the gable of the middle range.
  side(k, s, back(4.23), back(4.23 + 6.44), {
    tops: [
      [0, y + 7.1],
      [3.22, y + crest],
      [6.44, y + 7.1],
    ],
    bands,
    base: y + 6.19,
    items: [plain(3.22, y + 7.2, y + 8.5, 1.1)],
  })
  wall(k, s, p13, p14, { tops: y + 6.6, bands })
  wall(k, s, p14, [p14[0], -7.5], { tops: y + 6.6, bands })
  wall(k, s, back(ends[1] - 3.8), p13, { tops: y + 6.6, bands, base: y + 6.19 })

  const roof = { paint: redTile, trim: board, gutter: wine }
  // Ends of the roofs that stand clear of the lower ones beside them.
  side(k, s, [-7.9, -8.6], [-7.9, -0.75], { tops: [[0, top], [3.925, y + crest], [7.85, top]], bands, base: top - 0.6 }) // prettier-ignore
  wall(k, s, [6.36, -8.4], [6.36, -14.4], { tops: y + 7.1, bands, base: y + 5.9 })
  wall(k, s, [0.08, -14.4], [0.08, -8.4], { tops: y + 7.1, bands, base: y + 5.9 })
  ridged(k, s, { ...roof, from: -8, to: 10.35, near: -0.75, far: -8.6, eaves: top, ridge: y + crest, boards: 'near', over: [0, -0.2] }) // prettier-ignore
  ridged(k, s, { ...roof, turn: true, from: -14.45, to: -0.3, near: 6.4, far: 0.04, eaves: y + 7.1, ridge: y + crest, out: 0.12, over: [0.12, 0], trim: undefined }) // prettier-ignore
  ridged(k, s, { ...roof, from: p13[0], to: 3.2, near: -5.9, far: -14.75, eaves: y + 6.6, ridge: y + crest - 0.1, hips: [3.3, 0], boards: 'far' }) // prettier-ignore
  ridged(k, s, { ...roof, from: 4, to: 10.5, near: -8.5, far: -14.2, eaves: [y + 6.9, y + 6.2], ridge: y + 8.7, boards: 'far', over: [0, 0.02] }) // prettier-ignore
  for (const [x, z, tall] of [
    [-3.2, -4.7, 13],
    [5.95, -4.7, 13],
    [-0.4, -11, 12.2],
  ])
    stack(k, { x, z, wide: 0.72, long: 1.05, low: y + 8.6, top: y + tall, pots: 0, brick: redBrick })
  stack(k, { x: 10.14, z: on(wide)[1] - 0.55, wide: 0.86, long: 0.95, low: y + 5.5, top: y + 12.6, pots: 0, brick: redBrick }) // prettier-ignore
  for (const [x, z] of [
    [-3.2, -4.7],
    [5.95, -4.7],
  ])
    k.box(x, y + crest + 0.75, z, 0.8, 0.1, 1.13, ashlar)
}

/** Three lights over a transom with a glazed door in the middle. */
function lodgeWindow(k: Kit, x: number, y: number) {
  const o = { x, w: 2.5, low: y + 0.12, top: y + 2.95, deep: 0.18 },
    z = -o.deep
  const sheets: [number, number, number, number][] = []
  for (const [l, r, a] of [
    [-1.25, -0.5, y + 0.65],
    [-0.42, 0.42, y + 0.18],
    [0.5, 1.25, y + 0.65],
  ]) {
    sheets.push([l, r, a, y + 2.05], [l, r, y + 2.15, y + 2.95])
    if (l !== -0.42) k.box(x + (l + r) / 2, y + 0.38, z / 2, r - l, 0.55, o.deep, redBrick.tint)
  }
  for (const [l, r, a, b] of sheets) {
    const pale = l === -0.42 && a < y + 1,
      tint = pale ? '#e6e4dc' : '#33272a',
      f = pale ? 0.09 : 0.05
    k.box(x + (l + r) / 2, (a + b) / 2, z + 0.01, r - l - 0.04, b - a - 0.04, 0.02, 'glass:#354153')
    for (const t of [-1, 1]) {
      k.box(x + (l + r) / 2 + t * ((r - l) / 2 - f / 2), (a + b) / 2, z + 0.04, f, b - a, 0.06, tint)
      k.box(x + (l + r) / 2, (a + b) / 2 + t * ((b - a) / 2 - f / 2), z + 0.04, r - l - 2 * f, f, 0.06, tint)
    }
  }
  for (const u of [-0.46, 0.46]) k.box(x + u, y + 1.55, z / 2 + 0.01, 0.1, 2.8, 0.16, ashlar)
  k.box(x, y + 2.1, z / 2 + 0.006, 2.5, 0.1, 0.168, ashlar)
  k.box(x, y + 3.04, 0, 2.8, 0.18, 0.04, ashlar)
  k.box(x, y + 0.06, 0.02, 1.3, 0.12, 0.44, '#b3a88f')
  for (let i = 0; i < 8; i++)
    for (const t of [-1, 1]) k.box(x + t * (1.25 + (i % 2 ? 0.06 : 0.12)), y + 0.7 + i * 0.3, 0, i % 2 ? 0.12 : 0.24, 0.3, 0.036, ashlar) // prettier-ignore
}

/** Three storeys on open arches, with a stepped parapet. */
function gateTower(k: Kit, s: Site, y: number) {
  const { w, deep, wall: thick, front, side: pier } = tower
  const roof = y + 9.5,
    string = y + 3.95
  const ground = (x: number, z: number) => Math.min(s.grade(x, z), y)
  const arch = { spring: y + 2.15, crown: y + 3.55, deep: thick, tops: roof, bands, ring: ashlar }
  const front0 = { ...arch, from: front, to: w - front, low: ground(w / 2, 0.4) },
    flank = { ...arch, from: pier, to: deep - pier, low: ground(w, -1.5) }
  const face = (width: number) => {
    k.box(width / 2, string, 0.05, width + 0.1, 0.12, 0.14, ashlar)
    blueBand(k, 0.4, width - 0.4, y + 4.28)
    k.box(width / 2, roof, 0.05, width + 0.12, 0.16, 0.16, ashlar)
  }
  archedWall(k, s, [0, 0], [w, 0], front0, [
    tudor(0.95, 0.5, y + 4.8, y + 6.35, 1),
    tudor(2.4, 1.15, y + 4.8, y + 6.35, 2),
    tudor(3.85, 0.5, y + 4.8, y + 6.35, 1),
    tudor(1.15, 1.1, y + 7.6, y + 8.95, 2),
    tudor(3.65, 1.1, y + 7.6, y + 8.95, 2),
  ])
  face(w)
  // Terracotta roundel in a blue ring.
  k.cyl(w / 2, y + 7.3, 0.03, 0.46, 0.46, 0.05, blue, 16, Math.PI / 2)
  k.cyl(w / 2, y + 7.3, 0.045, 0.33, 0.33, 0.06, '#c08a64', 16, Math.PI / 2)
  k.ball(w / 2, y + 7.32, 0.07, 0.13, 0.17, 0.05, '#b07a56')
  const flanks: [Vec2, Vec2][] = [
    [[w, 0], [w, -deep - 0.4]],
    [[0, -deep - 0.4], [0, 0]],
  ] // prettier-ignore
  for (const [i, [p, q]] of flanks.entries()) {
    const at = i ? (d: number) => deep + 0.4 - d : (d: number) => d
    const [a, b] = [at(flank.from), at(flank.to)].sort((m, n) => m - n)
    archedWall(k, s, p, q, { ...flank, from: a, to: b }, [
      tudor(at(1.55), 0.55, y + 4.7, y + 6.3, 1),
      tudor(at(1.95), 0.55, y + 7.2, y + 8.8, 1),
    ])
    k.at(p[0], 0, p[1], i ? -Math.PI / 2 : Math.PI / 2, () => face(deep + 0.4))
  }
  // Inner faces of the piers, seen under the vault.
  const inner = { ...arch, deep: 0.02, tops: y + 3.7, ring: undefined }
  archedWall(k, s, [w - thick, -thick], [thick, -thick], { ...inner, from: front - thick, to: w - front - thick, low: front0.low }) // prettier-ignore
  archedWall(k, s, [w - thick, -deep], [w - thick, -thick], { ...inner, from: 0.02 + pier - 0.02, to: deep - pier - thick, low: flank.low }) // prettier-ignore
  archedWall(k, s, [thick, -thick], [thick, -deep], { ...inner, from: pier - thick, to: deep - pier - thick, low: flank.low }) // prettier-ignore
  k.box(w / 2, y + 3.76, -deep / 2 - 0.1, w - 0.3, 0.1, deep, '#d9cfb9')
  for (const x of [1.35, w / 2, w - 1.35])
    k.box(x, y + 3.66, -deep / 2 - 0.1, 0.16, 0.14, deep - 0.7, '#5a4030')
  // Back of the tower above the roofs.
  wall(k, s, [w, -deep - 0.4], [0, -deep - 0.4], { tops: roof + 0.8, bands, base: y + 6.4 })
  for (const [x, sx] of [
    [0, 1],
    [w, -1],
  ])
    cornerStones(k, x, 0, sx, -1, Math.min(y, ground(x, 0.3)) - 0.1, y + 11.3)
  k.box(w / 2, roof + 0.02, -deep / 2 - 0.2, w - 0.2, 0.08, deep + 0.2, 'metal:#8d949a')
  // Parapet: a stepped peak in the middle of each side between tall corners.
  const merlon = (x: number, wide: number, top: number, z = -0.16) => {
    k.box(x, (roof + top) / 2, z, wide, top - roof, 0.32, redBrick.tint)
    k.box(x, top + 0.05, z, wide + 0.08, 0.11, 0.42, ashlar)
  }
  const parapet = (width: number) => {
    const c = width / 2,
      n = width / 4.8
    for (const t of [-1, 1]) {
      merlon(c + t * (c - 0.26), 0.52, y + 11.4)
      merlon(c + t * 1.72 * n, 0.44 * n + 0.02, y + 10.3)
      merlon(c + t * 1.25 * n, 0.52 * n, y + 10.72)
      merlon(c + t * 0.74 * n, 0.52 * n, y + 11.12)
    }
    merlon(c, 0.98 * n, y + 11.55)
    // Diaper of blue headers under the steps.
    for (let r = 0; r < 7; r++)
      for (let i = -5; i <= 5; i++) {
        const half = 1.5 - 0.17 * r,
          x = i * 0.3 + (r % 2 ? 0.15 : 0)
        if (Math.abs(x) < half * n) k.box(c + x, roof + 0.24 + r * 0.24, 0.004, 0.2, 0.1, 0.024, blue)
      }
  }
  parapet(w)
  k.at(w, 0, 0, Math.PI / 2, () => parapet(deep + 0.4))
  k.at(0, 0, -deep - 0.4, -Math.PI / 2, () => parapet(deep + 0.4))
  k.at(w, 0, -deep - 0.4, Math.PI, () => parapet(w))
}

/** West wing behind the tower, with a gable to the drive like the one in the middle. */
function westWing(k: Kit, s: Site, y: number) {
  const { ring } = s,
    [p0, p1] = ring,
    end = -8.9,
    left = -0.95,
    top = y + eaves,
    shoulder = y + 7.65
  side(k, s, [0, 0], [6.9, 0], {
    tops: y + 6.8,
    bands,
    items: [
      tudor(3.45, 2.45, y + 0.8, y + 2.9, 4, { transom: y + 2.1, blind: 0.4 }),
      tudor(3.45, 2.45, y + 4.65, y + 6.6, 4, { transom: y + 5.9, blind: 0.3 }),
    ],
  }, (w) => {
    trims(k, w, y)
    rosettes(k, w, y + 6.8, shoulder, 7)
  }) // prettier-ignore
  wall(k, s, [0, 0], [6.9, 0], { tops: shoulder, bands, base: y + 6.79 })
  shapedGable(k, s, [0, 0], [6.9, 0], {
    low: shoulder,
    step: [y + 8.75, y + 9.25],
    apex: y + 11,
    kink: 1.55,
    items: [tudor(3.45, 0.95, y + 8.05, y + 9.15, 2)],
  })
  cornerStones(k, 0, 0, 1, -1, y, y + 6.8)
  side(k, s, [6.9, 0], [s.width, 0], {
    tops: top,
    bands,
    items: [tudor(1.35, 1.3, y + 0.8, y + 2.85, 2, { transom: y + 2.05 }), tudor(1.35, 1.1, y + 4.55, y + 6.1, 2)],
  }, (w) => trims(k, w, y, 0.1, w)) // prettier-ignore
  side(k, s, p1, [0, 0], { tops: y + 7.05, bands })
  side(k, s, p0, p1, { tops: y + 6.3, bands })
  side(k, s, [left - 0.05, end], p0, {
    tops: y + 6.3,
    bands,
    items: [
      tudor(1.4, 1.2, y + 0.9, y + 2.7, 2),
      tudor(4.9, 1.2, y + 0.9, y + 2.7, 2),
      tudor(1.4, 1.2, y + 4.3, y + 5.8, 2),
      tudor(4.9, 1.2, y + 4.3, y + 5.8, 2),
    ],
  }, (w) => trims(k, w, y)) // prettier-ignore
  // Back, above and beside a low lean-to.
  const right = 10.4
  side(k, s, [right, end], [left, end], {
    tops: top,
    bands,
    items: [2.2, 5.6, 8.6].map((x) => tudor(x, 1.1, y + 4.3, y + 5.8, 2)),
  })
  wall(k, s, [7.0, end], [left, end], {
    tops: [
      [0, y + 7.1],
      [3.7, y + 10.5],
      [7.95, y + 6.31],
    ],
    bands,
    base: y + 6.29,
  })
  const low = ring[15],
    far = ring[14]
  wall(k, s, far, low, { tops: y + 2.4, bands })
  wall(k, s, low, [left - 0.05, end], { tops: [[0, y + 2.4], [Math.hypot(low[0] - left + 0.05, low[1] - end), y + 3.2]], bands }) // prettier-ignore
  wall(k, s, [far[0], end], far, { tops: [[0, y + 3.2], [end - far[1], y + 2.4]], bands }) // prettier-ignore
  ridged(k, s, { from: low[0], to: far[0], near: end, far: low[1], at: end, eaves: [y + 3.2, y + 2.4], ridge: y + 3.2, paint: redTile, out: 0.06 }) // prettier-ignore

  const roof = { paint: redTile, trim: board, gutter: wine, ridge: y + 10.5 }
  ridged(k, s, { ...roof, turn: true, from: end, to: -1.95, near: 6.9, far: left, at: 3.3, eaves: [y + 7.05, y + 6.31], boards: 'far', over: [0.12, 0] }) // prettier-ignore
  ridged(k, s, { ...roof, turn: true, from: -1.95, to: -0.3, near: 6.9, far: 0, at: 3.3, eaves: [y + 7.05, y + 7.25], trim: undefined, out: 0.12, over: [0, 0] }) // prettier-ignore
  // The wider roof behind the coped gable ends in a small wall.
  side(k, s, [left, -1.96], [0.02, -1.96], { tops: [[0, y + 6.31], [0.02 - left, y + 6.31 + ((0.02 - left) * 4.19) / (3.3 - left)]], bands, base: y + 6.1 }) // prettier-ignore
  ridged(k, s, { ...roof, from: 5, to: 13, near: 0, far: end, eaves: top, over: [0, 0] })
  stack(k, { x: 7.9, z: -4.45, wide: 0.72, long: 1.05, low: y + 8.6, top: y + 13, pots: 0, brick: redBrick })
}

export default {
  id: 'w137995633',
  name: 'Castlebrae',
  aliases: ['Castle Court', 'Clare College Castle Court', 'The Colony'],
  view: [-127.5, -859.5, -142.8, -874.3, 5],
  wall: redBrick.tint,
  roof: redTile.tint,
  mass: (k: Kit, b: Feature) => {
    if (b.points.length !== 16) return false
    let y = 0
    onFront(k, b, 8, (s) => main(k, s, (y = s.grade(3.2, 0.7) - 0.02)))
    onLine(k, b, b.points[2], b.points[3], (s) => westWing(k, s, y))
    onLine(k, b, ...towerFront, (s) => gateTower(k, s, y))
    return true
  },
} satisfies BuildingDetail
