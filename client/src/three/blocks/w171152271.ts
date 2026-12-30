import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import {
  awning,
  blade,
  board,
  chimney,
  fascia,
  flat,
  paintedBrick,
  pipe,
  sash,
  shopHole,
  wallOn,
} from '../regional/eastRoadParts'
import type { Point } from '../regional/magdaleneRiver'
import { axes } from '../regional/quaysidePlan'
import { box, crest, doors, eachWall, gutter, iron, slopes, walling } from '../regional/tramYardParts'
import { gustoCafe } from './eastRoadMarket'
import type { BuildingDetail } from './types'

// 172 East Road at the corner of Burleigh Street. White painted brick with tall
// black sashes under a low hipped roof, the board of the snooker club high on the
// corner, a dark green café front round it and a violet music shop beside it.
// The Burleigh Street front is scaled from a view of 2026. It also shows the
// first metres of the East Road front:
// https://capturingcambridge.org/the-kite/east-road/171-174-east-road/
// The board was there in 2017 as well, in N Chadwick’s view:
// https://www.geograph.org.uk/photo/5708923
// The rest of the East Road front, the back and the level roofs are estimates.
// Heights follow the Environment Agency survey of 2019.
const green = 'enamel:#143c32',
  cloth = 'matte:#1d5b4c',
  frame = '#e9e9e6',
  violet = 'enamel:#4b46a0',
  grey = 'matte:#b4b6b9',
  plinth = 'matte:#3a3c3d',
  tiles = 'tiles:#6f6355',
  gold = '#d3ab62',
  back = 'gault:#c3b494',
  eaves = 6.15,
  ridge = 8,
  level = 5.95

const gusto = {
  border: false,
  font: '"Bodoni 72","Bodoni MT",Didot,Georgia,serif',
  weight: 700,
  pixelsPerMetre: 420,
}
const plain = { border: false, font: 'Arial,sans-serif', height: 0.86, pixelsPerMetre: 420 }

/** Pilasters between the openings of the café, over a black plinth. */
function pier(k: Kit, l: number, r: number, g: number, tint: string, high = 2.5) {
  board(k, l, r, g + 0.28, g + high, 0.07, tint)
  board(k, l, r, g - 0.12, g + 0.28, 0.05, plinth)
}

function burleigh(k: Kit, w: number, base: number, ground: (x: number) => number) {
  const g = ground(4),
    foot = (x: number) => ground(x) + 0.03,
    head = g + 2.5
  const pane = (x: number, width: number) => sash(x, g + 4, width, 1.86, { paint: '#d9d9d5', deep: 0.13 })
  walling(k, box(0, base, w, eaves), paintedBrick, [
    pane(3.8, 1.2),
    pane(8.2, 1.18),
    pane(12.75, 1.16),
    shopHole({
      glass: 'plateGlass:#b6cccb',
      l: 0.12,
      foot: foot(0.5),
      top: head,
      paint: frame,
      bays: [{ w: 0.86, kind: 'door' }],
    }),
    shopHole({
      glass: 'plateGlass:#b6cccb',
      l: 2.1,
      foot: foot(3.8),
      top: head,
      paint: frame,
      bays: [{ w: 3.35, stall: 0.22, frost: 0.95 }],
    }),
    shopHole({
      glass: 'plateGlass:#b6cccb',
      l: 6.65,
      foot: foot(8),
      top: head,
      paint: frame,
      bays: [
        { w: 2.2, stall: 0.22, frost: 0.95 },
        { w: 1.15, kind: 'door' },
      ],
    }),
    shopHole({
      l: 10.95,
      foot: foot(12.5) + 0.38,
      top: head,
      paint: 'metal:#7f82a8',
      bays: [{ w: 3.3, stall: 0.04, transom: 1.62 }],
    }),
  ])
  k.at(0, foot(0.5) + 0.045, 0, 0, () => gustoCafe(k))
  k.box(5.065, head + 0.345, -0.093, 10.12, 0.69, 0.146, '#dcc89a')
  // Shutter behind the glass of the music shop.
  for (let j = 0; j < 9; j++) k.box(12.6, foot(12.5) + 1.0 + j * 0.13, -0.152, 3.1, 0.035, 0.012, '#6d6f74')
  pier(k, 0.98, 2.1, g, green)
  pier(k, 5.45, 6.65, g, green)
  pier(k, 10.02, 10.95, ground(10.5), grey)
  pier(k, 14.25, w, ground(15), grey)
  board(k, 10.95, 14.25, ground(12.5) - 0.12, foot(12.5) + 0.38, 0.05, plinth)
  // Fascias under a strip of weathered lead.
  fascia(k, [-0.19, 9.02], [g + 2.5, g + 3.48], green, { out: 0.19 })
  fascia(k, [9.04, w], [g + 2.5, g + 3.42], violet, { out: 0.16 })
  k.sign(3.05, g + 3.0, 0.2, 1.75, 0.74, 'gusto', 'transparent', gold, 0, {
    ...gusto,
    height: 0.8,
    raised: true,
  })
  board(k, 4.2, 8, g + 2.72, g + 3.2, 0.2, 'enamel:#1f5145')
  k.sign(4.85, g + 2.97, 0.206, 0.95, 0.34, 'café', 'transparent', '#dfe6df', 0, plain)
  k.sign(6.7, g + 2.97, 0.206, 2.1, 0.34, 'patisserie', 'transparent', '#dfe6df', 0, plain)
  k.sign(13.5, g + 2.97, 0.17, 1.35, 0.56, 'PMT', 'transparent', '#efeef4', 0, {
    ...plain,
    font: '"Trebuchet MS",Arial,sans-serif',
  })
  awning(k, [2.05, 8.95], g + 2.52, 0.85, 0.2, cloth, 0.16)
  k.box(12.4, g + 3.55, 0.14, 5.9, 0.07, 0.16, iron)
  // Board of the snooker club with its lamps, and the street plate.
  board(k, 0.55, 2.72, g + 4.03, g + 6.02 - 0.02, 0.05, '#e6e8ea')
  for (const [text, y, h, x] of [
    ["WT'S", 5.52, 0.62, 1.5],
    ['SNOOKER &', 5.03, 0.27, 1.75],
    ['SPORTING', 4.68, 0.27, 1.6],
    ['CLUB', 4.33, 0.27, 0.85],
  ] as const)
    k.sign(1.635, g + y, 0.056, x, h, text, 'transparent', '#17181a', 0, {
      ...plain,
      font: '"Arial Black",Arial,sans-serif',
      weight: 900,
      height: 0.9,
    })
  k.box(1.7, g + 5.99, 0.22, 2.35, 0.09, 0.14, 'enamel:#1d1f20')
  k.box(1.24, g + 3.79, 0.02, 1.5, 0.2, 0.03, '#2b2c2c')
  k.sign(1.24, g + 3.79, 0.037, 1.46, 0.165, 'BURLEIGH STREET', '#e8e5dc', '#1e1f20', 0, {
    border: false,
    weight: 700,
    height: 0.74,
    pixelsPerMetre: 480,
  })
}

function eastRoad(k: Kit, w: number, base: number, ground: (x: number) => number) {
  const g = ground(7),
    foot = (x: number) => ground(x) + 0.03,
    head = g + 2.5
  const pane = (x: number) => sash(x, g + 4, 0.98, 1.86, { paint: '#d9d9d5', deep: 0.13 })
  walling(k, box(0, base, w, eaves), paintedBrick, [
    pane(1.9),
    pane(5.6),
    pane(9.7),
    shopHole({
      glass: 'plateGlass:#b6cccb',
      l: 0.5,
      foot: foot(2.4),
      top: head,
      paint: '#d3d5d4',
      bays: [
        { w: 2.45, stall: 0.45, lights: 2 },
        { w: 1.05, kind: 'door', transom: 2.12 },
      ],
    }),
    shopHole({
      glass: 'plateGlass:#b6cccb',
      l: 5.3,
      foot: foot(6.4),
      top: head,
      paint: frame,
      bays: [{ w: 2.3, stall: 0.32, frost: 0.98, lights: 2 }],
    }),
    shopHole({
      glass: 'plateGlass:#b6cccb',
      l: 8.55,
      foot: foot(9.6),
      top: head,
      paint: frame,
      bays: [{ w: 2.15, stall: 0.32, frost: 0.98, lights: 2 }],
    }),
  ])
  k.box(w / 2, head + 0.345, -0.093, w, 0.69, 0.146, '#dcc89a')
  pier(k, 4.45, 5.3, g, green)
  pier(k, 7.6, 8.55, g, green)
  pier(k, 10.7, w + 0.06, ground(11.2), green)
  pier(k, 4, 4.45, g, 'matte:#8b8f91')
  pier(k, 0.02, 0.5, ground(0.3), 'matte:#8b8f91')
  fascia(k, [0.05, 4.38], [g + 2.5, g + 3.4], 'matte:#5d6265')
  fascia(k, [4.4, w + 0.19], [g + 2.5, g + 3.48], green, { out: 0.19 })
  k.sign(6.3, g + 2.97, 0.2, 1.75, 0.74, 'gusto', 'transparent', gold, 0, {
    ...gusto,
    height: 0.8,
    raised: true,
  })
  awning(k, [4.5, 10.65], g + 2.52, 0.85, 0.2, cloth, 0.16)
  blade(
    k,
    w - 0.85,
    g + 4.72,
    [0.86, 1.32],
    0.2,
    green,
    [
      { text: 'gusto', y: 0.26, h: 0.4, ink: gold, w: 0.72, font: gusto.font },
      { text: 'café', y: -0.2, h: 0.18, ink: gold, w: 0.32 },
      { text: 'patisserie', y: -0.42, h: 0.18, ink: gold, w: 0.6 },
    ],
    { back: '#15201c' }
  )
  for (const s of [-1, 1]) k.box(w - 0.85 + s * 0.058, g + 4.76, 0.63, 0.01, 0.012, 0.44, gold)
  pipe(k, 0.25, ground(0.3), eaves - 0.1)
}

const model: BuildingDetail = {
  id: 'w171152271',
  name: '172 East Road',
  view: [1134.2, -148.2, 1124.6, -141.6, 3.9],
  wall: paintedBrick,
  roof: 'slate:#8a8078',
  eaves,
  mass(k, site) {
    const p = site.points
    if (p.length !== 10) return false
    const f = axes(p[3], p[4]),
      q = p.map(f.local),
      end = f.w
    eachWall(k, site, p, (w, i, base, ground) => {
      const g = ground(w / 2)
      if (i === 3) burleigh(k, w, base, ground)
      else if (i === 2) eastRoad(k, w, base, ground)
      else if (i === 1)
        // Above the shop next door. The street is on the right.
        walling(
          k,
          [
            [0, base],
            [w, base],
            [w, eaves],
            [w - 4.75, ridge - 0.03],
            [w - 9.45, level],
            [0, level],
          ],
          back
        )
      else {
        const door = (x: number) => ({
          x,
          sill: g + 0.04,
          w: 1,
          h: 2.1,
          fill: (kit: Kit, o: { x: number; sill: number; w: number; h: number }) =>
            doors(kit, o, { paint: 'matte:#43484a', glass: 0.85 }),
        })
        walling(
          k,
          box(0, base, w, level),
          back,
          i === 8
            ? [
                ...[2.4, 6, 9.6, 13.2].map((x) => sash(x, g + 3.7, 1.1, 1.35)),
                door(4.2),
                sash(9.6, g + 1, 1.4, 1.3),
                door(13),
              ]
            : i === 9
              ? [sash(2.8, g + 3.7, 1.1, 1.35), sash(7.4, g + 3.7, 1.1, 1.35), door(7.4)]
              : []
        )
        k.box(w / 2, level + 0.04, -0.08, w + 0.04, 0.1, 0.24, 'metal:#8d9499')
      }
      if (i === 2 || i === 3) gutter(k, w, eaves - 0.03, 0.26, iron, i === 3 ? 0.24 : 0)
    })
    // Two wings with a hip over the corner and a valley behind it.
    const e1 = (s: number) => q[2][1] + ((s - q[2][0]) * (q[1][1] - q[2][1])) / (q[1][0] - q[2][0])
    const low = eaves - 0.12,
      corner: Point = [-0.26, -0.26, low],
      hub: Point = [4, 4.1, ridge],
      right: Point = [end, 4.1, ridge],
      left: Point = [3.55, e1(3.55), ridge],
      valley: Point = [8.1, 8.1, level]
    slopes(
      k,
      f,
      [
        [corner, [end, -0.26, low], right, hub],
        [[q[2][0] - 0.24, q[2][1] - 0.06, low], corner, hub, left],
        [hub, left, [8.1, e1(8.1), level], valley],
        [right, [end, 8.1, level], valley, hub],
      ],
      tiles
    )
    for (const [a, b] of [
      [hub, right],
      [hub, left],
      [corner, hub],
    ])
      crest(k, f, a, b, 'matte:#6a5d4f', 0.1)
    // Gable over the lower houses of Burleigh Street.
    wallOn(k, f, [end, 0], [end, 8.1], () => {
      const line: Vec2[] = [
        [0, 5],
        [8.1, 5],
        [8.1, level],
        [4.1, ridge - 0.03],
        [0, eaves],
      ]
      walling(k, line, paintedBrick)
    })
    chimney(k, f, [end - 3.4, 4.5], [ridge - 0.4, ridge + 1.15], [0.95, 0.6], 'gault:#9b8b6b', 0)
    const [cx, cz] = f.map([end - 3.4, 4.5])
    for (const t of [-0.22, 0.22]) {
      const [dx, dz] = f.map([t, 0])
      k.cyl(cx + dx - p[3][0], ridge + 1.38, cz + dz - p[3][1], 0.1, 0.125, 0.45, '#b98f5e', 8)
    }
    flat(k, f, [[8.1, 8.1], [end, 8.1], q[5], q[6], q[7], q[8], q[9], q[0], q[1], [8.1, e1(8.1)]], level - 0.02)
    return true
  },
}
export default model
