import type { Feature, Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { ground, onLine, plane, side, type Item } from '../regional/catharineParts'
import { door, lights, sill, verge, type Site } from '../regional/gwydirParts'
import { coat, shaded, type Point } from '../regional/homeFinish'
import { shrub } from '../regional/placeParts'
import { surgery, surgeryPosts, surgeryShrubs } from '../regional/yorkMarksPlan'
import type { BuildingDetail } from './types'

// York Street Medical Practice, 146 to 148 York Street: one storey under a broad brown tiled
// roof, with a verandah on yellow posts towards the street.
//
// Seen: the west side from York Street on 6 March 2016, behind parked cars,
// https://www.geograph.org.uk/photo/4868858 (Hugh Venables): brown tiles, yellow posts, eaves
// boards and rafter ends, a brown brick wall with a row of high windows behind the posts, a low
// lean-to at the south end, and golden shrubs. The Care Quality Commission calls the practice
// purpose built. Its name and use are from the map.
// Measured: both ridges, all eaves, the lean-to and the lantern, from the survey of 11
// December 2019. The two doors stand where the mapped paths meet the wall.
// Estimated: the doors themselves, every wall but the west one, and the inside of the lantern.
const brick = coat('brick:#8e6d58'),
  tile = coat('plain:#563b2f'),
  yellow = '#c9a634',
  glass = 'glass:#4a5558',
  lining = coat('render:#7b6a52'),
  bands: [number, ReturnType<typeof coat>][] = [[99, brick]]
const { step, long, deep, eave, posts, wall, store, doors } = surgery
const ridgeN = { d: 11.3, y: 7.95 },
  fall = 0.455,
  ridgeS = { d: 15.3, y: 7.95 - 4 * 0.455 },
  slopeS = 0.46
/** Height of each slope at a depth behind the west side. */
const west = (d: number) => ridgeN.y - (ridgeN.d - d) * fall,
  east = (d: number) => ridgeN.y - (d - ridgeN.d) * fall,
  low = (d: number) => ridgeS.y - (ridgeS.d - d) * slopeS
const over = 0.4

const strip = (l: number, r: number, y: number, top: number): Item => ({
  from: l,
  to: r,
  low: y,
  top,
  deep: 0.09,
  paint: (k, o) => {
    lights(k, o, { frame: yellow, parts: Math.max(1, Math.round((r - l) / 0.95)) })
    sill(k, o, '#8d7a66', 0.04, 0.07, 0.04)
  },
})
const entrance = (x: number): Item => ({
  from: x - 0.95,
  to: x + 0.95,
  top: 2.3,
  deep: 0.1,
  paint: (k, o) => {
    door(k, { ...o, x: o.x - 0.42, w: 1.06 }, { paint: yellow, frame: yellow, kind: 'glazed', step: false })
    lights(k, { ...o, x: o.x + 0.53, w: 0.84 }, { frame: yellow, parts: 1, transom: o.low + 1, glass })
  },
})

/** Yellow board under the tiles with the ends of the rafters below it. */
function eaves(k: Kit, l: number, r: number, y: number, z: number, s: 1 | -1) {
  k.box((l + r) / 2, y - 0.09, z, r - l, 0.17, 0.04, yellow)
  k.box((l + r) / 2, y - 0.02, z + s * 0.06, r - l, 0.09, 0.1, '#5b4a35')
  const n = Math.round((r - l) / 0.5)
  for (let i = 0; i < n; i++)
    k.box(l + ((i + 0.5) * (r - l)) / n, y - 0.13, z - s * 0.2, 0.07, 0.13, 0.36, yellow)
}
/** Boards along both slopes of a gable, with the underside of the tiles. */
function barge(k: Kit, x: number, turn: 1 | -1, line: Vec2[]) {
  k.at(x, 0, 0, (turn * Math.PI) / 2, () => {
    const at = line.map(([d, y]): Vec2 => [turn * d, y])
    verge(k, turn > 0 ? at : at.slice().reverse(), over - 0.03, yellow, 0.22, 0.05)
    at.slice(1).forEach(([u, v], i) => {
      const [a, b] = at[i]
      k.tri([a, b - 0.06, 0], [u, v - 0.06, 0], [u, v - 0.06, over], '#a98d3c')
      k.tri([a, b - 0.06, 0], [u, v - 0.06, over], [a, b - 0.06, over], '#a98d3c')
    })
  })
}

function paint(k: Kit, s: Site) {
  const high = (l: number, r: number) => strip(l, r, 1.35, 2.3)
  // North part: west and north sides, and the gable over the lower roof
  side(k, s, [0, 0], [step, 0], {
    tops: west(0),
    bands,
    items: [high(1.2, 4.2), high(5.6, 8.6), high(10.2, 13.2), high(14.8, 17.8)],
  })
  side(k, s, [0, -deep], [0, 0], {
    tops: [
      [0, east(deep)],
      [deep - ridgeN.d, ridgeN.y],
      [deep, west(0)],
    ],
    bands,
    items: [high(2, 4), high(5.5, 7.5), high(12.5, 14.5), high(17, 19)],
  })
  side(k, s, [step, 0], [step, -wall], {
    tops: [
      [0, west(0)],
      [wall, west(wall)],
    ],
    bands,
    items: [high(2.4, 5.4)],
  })
  side(k, s, [step, -wall], [step, -ridgeS.d], {
    tops: [
      [0, west(wall)],
      [ridgeN.d - wall, ridgeN.y],
      [ridgeS.d - wall, ridgeS.y],
    ],
    bands,
    base: 2.6,
  })
  // South part: the wall behind the verandah, the lean-to and the gable
  const l = step
  side(k, s, [l, -wall], [store.from, -wall], {
    tops: low(wall),
    bands,
    items: [
      { ...entrance(doors[0] - l) },
      { ...entrance(doors[1] - l) },
      strip(0.7, 3.5, 1.2, 2.75),
      strip(6.5, 10.1, 1.2, 2.75),
      strip(10.9, 14.5, 1.2, 2.75),
      strip(15.3, 18.5, 1.2, 2.75),
      strip(21.3, 23.5, 1.2, 2.75),
    ],
  })
  side(k, s, [store.from, -wall], [store.from, -store.wall], {
    tops: [
      [0, low(wall)],
      [wall - store.wall, low(store.wall)],
    ],
    bands,
  })
  side(k, s, [store.from, -store.wall], [long, -store.wall], {
    tops: low(store.wall),
    bands,
    items: [
      {
        from: 0.85,
        to: 1.8,
        top: 2,
        deep: 0.08,
        paint: (k, o) => door(k, o, { paint: '#8a7430', frame: yellow, kind: 'boards', step: false }),
      },
    ],
  })
  side(k, s, [long, -store.wall], [long, -deep], {
    tops: [
      [0, low(store.wall)],
      [ridgeS.d - store.wall, ridgeS.y],
      [deep - store.wall, east(deep)],
    ],
    bands,
    items: [high(4, 6), high(8, 10.4), high(11.8, 13.8)],
  })
  side(k, s, [long, -deep], [0, -deep], {
    tops: east(deep),
    bands,
    items: Array.from({ length: 11 }, (_, i) => strip(1.6 + i * 4.1, 3.6 + i * 4.1, 1.1, 2.45)),
  })

  // Roofs. The long slope to the east is one plane.
  const [a, b] = [-over, long + over],
    m = step + over
  plane(
    k,
    s,
    tile,
    west(0),
    [a, west(-0.5), 0.5],
    [m, west(-0.5), 0.5],
    [m, ridgeN.y, -ridgeN.d],
    [a, ridgeN.y, -ridgeN.d]
  )
  plane(
    k,
    s,
    tile,
    east(deep),
    [m, east(deep + 0.45), -deep - 0.45],
    [a, east(deep + 0.45), -deep - 0.45],
    [a, ridgeN.y, -ridgeN.d],
    [m, ridgeN.y, -ridgeN.d]
  )
  plane(
    k,
    s,
    tile,
    east(deep),
    [b, east(deep + 0.45), -deep - 0.45],
    [m, east(deep + 0.45), -deep - 0.45],
    [m, ridgeS.y, -ridgeS.d],
    [b, ridgeS.y, -ridgeS.d]
  )
  const cut = store.from - 0.3
  plane(
    k,
    s,
    tile,
    low(eave),
    [step, low(eave), -eave],
    [cut, low(eave), -eave],
    [cut, ridgeS.y, -ridgeS.d],
    [step, ridgeS.y, -ridgeS.d]
  )
  plane(
    k,
    s,
    tile,
    low(eave),
    [cut, low(store.eave), -store.eave],
    [b, low(store.eave), -store.eave],
    [b, ridgeS.y, -ridgeS.d],
    [cut, ridgeS.y, -ridgeS.d]
  )
  for (const [x, X, d, y] of [
    [a, m, ridgeN.d, ridgeN.y],
    [step, b, ridgeS.d, ridgeS.y],
  ])
    k.rod(x, y + 0.03, -d, X, y + 0.03, -d, 0.1, '#4c342a', 6)
  eaves(k, a, m, west(-0.5), 0.5, 1)
  eaves(k, step, cut, low(eave), -eave, 1)
  eaves(k, cut, b, low(store.eave), -store.eave, 1)
  eaves(k, a, b, east(deep + 0.45), -deep - 0.45, -1)
  barge(k, 0, -1, [
    [-0.5, west(-0.5)],
    [ridgeN.d, ridgeN.y],
    [deep + 0.45, east(deep + 0.45)],
  ])
  barge(k, step, 1, [
    [-0.5, west(-0.5)],
    [ridgeN.d, ridgeN.y],
    [ridgeS.d, ridgeS.y],
  ])
  barge(k, long, 1, [
    [store.eave, low(store.eave)],
    [ridgeS.d, ridgeS.y],
    [deep + 0.45, east(deep + 0.45)],
  ])
  k.at(store.from, 0, 0, -Math.PI / 2, () =>
    verge(
      k,
      [
        [-wall, low(wall) - 0.05],
        [-store.eave, low(store.eave)],
      ],
      0.32,
      yellow,
      0.22,
      0.05
    )
  )

  // Verandah: boarding under the tiles, a beam and its posts
  const under = (d: number) => low(d) - 0.07
  const board: Point[] = [
    [step, under(eave), -eave],
    [store.from, under(eave), -eave],
    [store.from, under(wall), -wall],
    [step, under(wall), -wall],
  ]
  for (const [p, q, r] of [
    [0, 1, 2],
    [0, 2, 3],
  ])
    k.tri(board[p], board[q], board[r], shaded(lining, 0.9).tint)
  k.box((step + store.from) / 2, low(posts) - 0.2, -posts, store.from - step, 0.2, 0.1, yellow)
  for (const x of surgeryPosts) {
    const foot = s.grade(x, -posts)
    k.box(x, (low(posts) - 0.12 + foot) / 2, -posts, 0.13, low(posts) - 0.12 - foot, 0.13, yellow)
    k.box(x, foot + 0.06, -posts, 0.19, 0.16, 0.19, '#8c8478')
  }

  // Square lantern on the ridge
  const [u, d, r, foot, top] = [8.8, 12.1, 1.2, 7.1, 8.45]
  k.at(u, 0, -d, 0, () => {
    k.box(0, (foot + top) / 2, 0, 2 * r, top - foot, 2 * r, brick.tint)
    for (let i = 0; i < 4; i++)
      k.at(0, 0, 0, (i * Math.PI) / 2, () => {
        k.box(0, 8.12, r + 0.01, 2 * r - 0.3, 0.52, 0.03, glass)
        for (let j = 0; j < 4; j++)
          k.box((j / 3 - 0.5) * (2 * r - 0.3), 8.12, r + 0.03, 0.06, 0.58, 0.05, yellow)
        for (const y of [7.83, 8.41]) k.box(0, y, r + 0.03, 2 * r - 0.24, 0.06, 0.05, yellow)
        k.tri([-r - 0.25, top - 0.02, r + 0.25], [r + 0.25, top - 0.02, r + 0.25], [0, 9.35, 0], tile.tint, [
          [0, 0],
          [2.9, 0],
          [1.45, 1.7],
        ])
        k.box(0, top - 0.06, r + 0.22, 2 * r + 0.5, 0.12, 0.05, yellow)
      })
    k.box(0, top - 0.03, 0, 2 * r + 0.4, 0.03, 2 * r + 0.4, '#a98d3c')
  })

  // Flags under the verandah and from the two paths to the doors
  ground(
    k,
    0.022,
    'flags:#c6bcab',
    [step + 0.02, -eave],
    [store.from, -eave],
    [store.from, -wall + 0.02],
    [step + 0.02, -wall + 0.02]
  )
}

const row: BuildingDetail = {
  id: 'w48204295',
  name: 'York Street Medical Practice',
  aliases: ['York Street Surgery'],
  view: [1575.4, -314.2, 1585.8, -328.2, 2.8],
  wall: 'brick:#8e6d58',
  roof: 'slate:#563b2f',
  mass(k: Kit, b: Feature) {
    const [, , , , , a] = b.points
    onLine(k, b, a, b.points[0], (s) => paint(k, s))
    if (k.scope === 'district')
      for (const [u, d, size, tint] of surgeryShrubs) shrub(k, ...surgery.at(u, d), size, tint)
    return true
  },
}
export default row
