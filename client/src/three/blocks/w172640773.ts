import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { leafyShrub } from '../plants'
import { broadTree } from '../regional/castleEndTrees'
import { leaves } from '../regional/stMartinParts'
import { eavesBoard, meet, onFront, ridge, slope, type Site } from '../regional/gwydirParts'
import type { Point } from '../regional/homeFinish'
import {
  boards,
  casement,
  drop,
  entrance,
  flushDoor,
  frenchDoors,
  gutter,
  hood,
  paveMap,
  side,
  tiles,
  tileTint,
  trim,
  wallLamp,
} from '../regional/suezHomes'
import { homesTree } from '../regional/suezHomesPlan'
import type { Item } from '../regional/sturtonYardParts'
import type { BuildingDetail } from './types'

// 130 Suez Road, eight flats with support round a garden which opens to the
// south, reached past no. 128. The Care Quality Commission lists eight
// self-contained flats at this address. One storey under a broad tiled roof with
// a gable at the end of each arm. The survey of 11 December 2019 gives a level
// ridge at 5.4 m over the floor and eaves at 2.5 m, and no stacks. No photograph
// was found: see suezHomes.ts for the estimates. The rooms repeat in mirrored
// pairs, two flats on each side of an arm.
const eaves = 2.48,
  rise = 2.94,
  out = 0.38,
  over = 0.14
const door = '#6b3f36'
const window = (from: number, to: number, obscure = false) => casement(from, to, 0.98, 2.08, obscure)

/** Windows of two mirrored flats on a wall of this length. */
const pair = (from: number, garden: boolean): Item[] => {
  const one: [number, number, 'wide' | 'bath' | 'doors'][] = [
    [0.95, 2.45, 'wide'],
    [3.35, 4.95, garden ? 'doors' : 'wide'],
    [6.2, 6.8, 'bath'],
  ]
  return [1, -1].flatMap((t) =>
    one.map(([a, b, kind]) => {
      const [p, q] = t > 0 ? [from + a, from + b] : [from + 15.3 - b, from + 15.3 - a]
      return kind === 'doors' ? frenchDoors(p, q, 2.08) : window(p, q, kind === 'bath')
    })
  )
}

function walls(k: Kit, s: Site) {
  const p = s.ring,
    edge = (i: number): [Vec2, Vec2] => [p[i], p[(i + 1) % 8]]
  const wide = (i: number) => {
    const [a, b] = edge(i)
    return Math.hypot(b[0] - a[0], b[1] - a[1])
  }
  const gable = (i: number): Vec2[] => [
    [0, eaves],
    [wide(i) / 2, eaves + rise],
    [wide(i), eaves],
  ]
  const spouts = (at: number[]) => () => at.forEach((x) => drop(k, x, -0.4, eaves - 0.42))
  // Garden sides.
  side(k, s, ...edge(0), { tops: eaves, items: pair(0, true) }, spouts([0.3, 7.65]))
  side(k, s, ...edge(1), { tops: eaves, phase: 5 })
  side(k, s, ...edge(2), { tops: eaves, phase: 1, items: pair(0.2, true) }, spouts([7.85, 15.3]))
  // Gable nearest the road, with the common door.
  const c = wide(3) / 2
  side(
    k,
    s,
    ...edge(3),
    {
      tops: gable(3),
      phase: 2,
      items: [window(2.6, 4.2), entrance(c - 0.85, c + 0.85, 1.98, door, 0.6), window(11.4, 13)],
    },
    () => {
      hood(k, c - 1.2, c + 1.2, 2.4, 1.1)
      wallLamp(k, c + 1.5, 1.95)
      vent(k, c, 3.9)
    }
  )
  // Outer sides and the common rooms at the bend.
  side(
    k,
    s,
    ...edge(4),
    { tops: eaves, phase: 3, items: [...pair(0.2, false), window(16.9, 18.3), window(19.3, 19.9, true)] },
    spouts([7.85, 15.9])
  )
  side(
    k,
    s,
    ...edge(5),
    {
      tops: eaves,
      phase: 4,
      items: [
        window(1.2, 3),
        frenchDoors(4.3, 6, 2.08),
        window(7.2, 9),
        flushDoor(10.6, 11.6, 2.08, door),
        window(12.3, 12.9, true),
      ],
    },
    () => wallLamp(k, 10.1, 1.95)
  )
  side(
    k,
    s,
    ...edge(6),
    { tops: eaves, phase: 6, items: [window(1.2, 1.8, true), window(2.8, 4.2), ...pair(5.5, false)] },
    spouts([5.2, 13.2])
  )
  side(k, s, ...edge(7), { tops: gable(7), phase: 7, items: [window(3, 4.6), window(10.4, 12)] }, () =>
    vent(k, wide(7) / 2, 3.9)
  )
}
function vent(k: Kit, x: number, y: number) {
  k.box(x, y, 0.02, 0.5, 0.5, 0.05, '#7b5f45')
  for (let i = 0; i < 4; i++) k.box(x, y - 0.16 + i * 0.11, 0.05, 0.44, 0.05, 0.03, '#8d7154', 0.5)
}

function roof(k: Kit, s: Site) {
  const p = s.ring,
    fall = (2 * rise) / 15.3,
    lip = eaves - fall * out
  // Outline of the roof: every wall moved out by its overhang.
  const line = (i: number): [Vec2, Vec2] => {
    const [a, b] = [p[i], p[(i + 1) % 8]],
      d = Math.hypot(b[0] - a[0], b[1] - a[1]),
      by = i % 4 === 3 ? over : out,
      [x, z] = [(-(b[1] - a[1]) * by) / d, ((b[0] - a[0]) * by) / d]
    return [
      [a[0] + x, a[1] + z],
      [b[0] + x, b[1] + z],
    ]
  }
  const low = (i: number): Point => {
    const [x, z] = meet(...line((i + 7) % 8), ...line(i))
    return [x, lip, z]
  }
  const between = (i: number, j: number): Vec2 => [(p[i][0] + p[j][0]) / 2, (p[i][1] + p[j][1]) / 2]
  const raise = ([x, z]: Vec2): Point => [x, eaves + rise, z]
  // Ends and bends of the ridge.
  const [west, east] = [between(1, 6), between(2, 5)],
    left = meet(between(0, 7), west, ...line(7)),
    right = meet(between(3, 4), east, ...line(3)),
    [L, W, E, R] = [left, west, east, right].map(raise)
  const faces: Point[][] = [
    [low(0), low(1), W, L],
    [low(1), low(2), E, W],
    [low(2), low(3), R, E],
    [low(4), low(5), E, R],
    [low(5), low(6), W, E],
    [low(6), low(7), L, W],
  ]
  for (const f of faces) slope(k, s, f, tiles, eaves)
  ridge(k, L, W, tileTint, 0.11)
  ridge(k, W, E, tileTint, 0.11)
  ridge(k, E, R, tileTint, 0.11)
  for (const [a, b] of [
    [low(5), E],
    [low(6), W],
  ])
    ridge(k, a, b, tileTint, 0.1)
  for (const [a, b] of [
    [low(1), W],
    [low(2), E],
  ])
    k.rod(a[0], a[1] + 0.02, a[2], b[0], b[1] - 0.02, b[2], 0.05, '#77797a', 4)

  // Boards and gutters run into each other at the bends.
  for (const i of [0, 1, 2, 4, 5, 6]) {
    const [a, b] = [p[i], p[(i + 1) % 8]],
      d = Math.hypot(b[0] - a[0], b[1] - a[1]),
      [q, r] = [low(i), low((i + 1) % 8)],
      along = (c: Point) => ((c[0] - a[0]) * (b[0] - a[0]) + (c[2] - a[1]) * (b[1] - a[1])) / d
    eavesBoard(k, a, b, eaves, { trim, gutter, out, drop: fall * out, ends: [-along(q), along(r) - d] })
  }
  for (const i of [3, 7])
    boards(
      k,
      p[i],
      p[(i + 1) % 8],
      (w) => [
        [-out, lip + 0.02],
        [w / 2, eaves + rise + 0.02],
        [w + out, lip + 0.02],
      ],
      over - 0.03
    )
}

/** Way in from the car park of no. 128, slabs along the garden side and planting. */
function garden(k: Kit, s: Site) {
  paveMap(
    k,
    s,
    [
      [2173.4, 1212.2],
      [2173.4, 1213.9],
      [2160.6, 1212.6],
      [2159.9, 1211.2],
    ],
    'asphalt:#8f8c86'
  )
  broadTree(k, {
    at: s.local(homesTree),
    h: 7.6,
    r: 2.9,
    clear: 1.7,
    girth: 0.15,
    tints: ['#8ea560', '#7b9355', '#9ab06b', '#849d5b'],
    bark: '#7b7264',
    stems: 2,
    limbs: 15,
    sprays: 74,
    size: 0.45,
  })
  const beds: [number, number, number, number, string][] = [
    [2143.2, 1203.6, 1.5, 0.9, '#6f8050'],
    [2145.1, 1204.2, 1.3, 0.8, '#8a8f5c'],
    [2157, 1213.6, 1.3, 0.8, '#66784a'],
    [2163.2, 1209.4, 1.2, 0.8, '#7d8a55'],
    [2134.4, 1208.7, 1.1, 0.7, '#7f8a57'],
    [2149.3, 1211.3, 1.1, 0.7, '#6a7a4c'],
  ]
  beds.forEach(([x, z, w, h, tint], i) => {
    const [u, v] = s.local([x, z])
    leafyShrub(k, [u, s.grade(u, v) - 0.03, v], w, h, leaves(tint), { seed: i * 1.9 })
  })
}

export default {
  id: 'w172640773',
  name: '130 Suez Road',
  view: [2150, 1217, 2149.6, 1209.3, 2],
  mass: (k, site) => {
    onFront(k, site, 0, (s) => {
      walls(k, s)
      roof(k, s)
      if (k.scope === 'district') garden(k, s)
    })
    return true
  },
} satisfies BuildingDetail
