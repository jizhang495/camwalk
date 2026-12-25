import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { leafyShrub } from '../plants'
import { edging, flatRoof, leaves } from '../regional/stMartinParts'
import { eavesBoard, onEdge, onFront, ridge, slope, type Site } from '../regional/gwydirParts'
import { coat, dim, type Point } from '../regional/homeFinish'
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
import { garage } from '../regional/suezHomesPlan'
import type { BuildingDetail } from './types'

// 128 Suez Road, opposite St Martin's, which opened it as a care home for people
// with learning disabilities about 1986. Two storeys, 13 m wide, with a gable at
// each end and a lower wing behind its north end. The survey of 11 December 2019
// gives the eaves at 5.1 m, the ridges at 8.1 m and 6.7 m and a flat garage that
// the map leaves out. No photograph was found: see suezHomes.ts for the estimates.
const wide = 12.95,
  deep = 8.5,
  /** The wing behind: its south side and its end. */
  wing = 8.3,
  end = 12.9,
  eaves = 5.15,
  fall = 0.7,
  out = 0.35,
  over = 0.12,
  top = eaves + (fall * deep) / 2,
  half = (wide - wing) / 2,
  wingTop = eaves + fall * half
const door = '#3f5a6b'

const low = (from: number, to: number, obscure = false) => casement(from, to, 0.95, 2.05, obscure),
  high = (from: number, to: number, obscure = false) => casement(from, to, 3.55, 4.6, obscure)

function walls(k: Kit, s: Site) {
  // Street front.
  side(
    k,
    s,
    [0, 0],
    [wide, 0],
    {
      tops: eaves,
      items: [
        low(1.15, 2.95),
        low(4.2, 5.45),
        entrance(6.45, 7.95, 2.0, door),
        low(8.75, 9.35, true),
        low(10.3, 12.1),
        high(1.15, 2.95),
        high(4.2, 5.45),
        high(6.75, 7.65),
        high(8.75, 9.35, true),
        high(10.3, 12.1),
      ],
    },
    (w) => {
      hood(k, 6.2, 8.2, 2.42)
      wallLamp(k, 8.45, 1.95)
      drop(k, w - 0.25, -0.35, eaves - 0.42)
      // Meter cupboard beside the drive end.
      k.box(0.55, 0.95, 0.03, 0.42, 0.6, 0.06, '#dcdad0')
      k.box(0.55, 0.95, 0.062, 0.36, 0.54, 0.008, '#e8e6de')
    }
  )
  const gable: Vec2[] = [
    [0, eaves],
    [deep / 2, top],
    [deep, eaves],
  ]
  // South gable towards the car park.
  side(
    k,
    s,
    [0, -deep],
    [0, 0],
    { tops: gable, phase: 3, items: [low(1.4, 2.6), high(1.4, 2.6), high(5.6, 6.2, true)] },
    () => {
      k.box(deep / 2, 6.6, 0.02, 0.45, 0.45, 0.05, '#7b5f45')
      for (let i = 0; i < 4; i++) k.box(deep / 2, 6.45 + i * 0.1, 0.05, 0.4, 0.05, 0.03, '#8d7154', 0.5)
      wallLamp(k, 7.4, 2.5)
    }
  )
  // North wall, which runs on into the wing.
  side(
    k,
    s,
    [wide, 0],
    [wide, -end],
    {
      tops: [...gable, [end, eaves]],
      phase: 1,
      items: [low(5.4, 6, true), casement(5.2, 6.2, 2.75, 3.95), low(9.8, 11), high(9.8, 11)],
    },
    () => drop(k, deep + 0.2, 0.05, eaves - 0.42)
  )
  // Back of the main part, the inner side and the end of the wing.
  side(
    k,
    s,
    [wing, -deep],
    [0, -deep],
    {
      tops: eaves,
      items: [
        frenchDoors(0.7, 2.3, 2.1),
        low(3.5, 5.3),
        low(6.3, 7.5),
        high(0.8, 2.3),
        high(3.7, 4.3, true),
        high(5.9, 7.5),
      ],
    },
    (w) => drop(k, w - 0.3, 0.1, eaves - 0.42)
  )
  side(k, s, [wing, -end], [wing, -deep], {
    tops: eaves,
    phase: 2,
    items: [flushDoor(1, 1.95, 2.12, door), low(2.5, 3.7), high(1.3, 2.9)],
  })
  side(k, s, [wide, -end], [wing, -end], {
    tops: [
      [0, eaves],
      [half, wingTop],
      [2 * half, eaves],
    ],
    phase: 4,
    items: [high(1.55, 3.1)],
  })
}

function roof(k: Kit, s: Site) {
  // Point of the main roof: along the front and back from one of its walls.
  const front = (x: number, d: number): Point => [x, eaves + fall * d, -d],
    back = (x: number, d: number): Point => [x, eaves + fall * d, d - deep]
  const m = deep / 2,
    mid = wing + half
  slope(
    k,
    s,
    [front(-over, -out), front(wide + over, -out), front(wide + over, m), front(-over, m)],
    tiles,
    eaves
  )
  slope(
    k,
    s,
    [back(-over, -out), back(wing - out, -out), back(mid, half), back(mid, m), back(-over, m)],
    tiles,
    eaves
  )
  slope(
    k,
    s,
    [back(mid, half), back(wide, 0), back(wide + over, 0), back(wide + over, m), back(mid, m)],
    tiles,
    eaves
  )
  // The wing meets the back of it in two valleys.
  const west = (z: number, d: number): Point => [wing + d, eaves + fall * d, z],
    east = (z: number, d: number): Point => [wide - d, eaves + fall * d, z],
    tail = -end - over
  slope(
    k,
    s,
    [west(tail, -out), west(-deep - out, -out), west(half - deep, half), west(tail, half)],
    tiles,
    eaves
  )
  slope(k, s, [east(tail, 0), east(-deep, 0), east(half - deep, half), east(tail, half)], tiles, eaves)
  slope(k, s, [east(tail, -out), east(-deep, -out), east(-deep, 0), east(tail, 0)], tiles, eaves)
  ridge(k, [-over, top, -m], [wide + over, top, -m], tileTint, 0.11)
  ridge(k, [mid, wingTop, tail], [mid, wingTop, half - deep], tileTint, 0.11)
  for (const x of [wing - out, wide])
    k.rod(
      x,
      eaves - (x < mid ? fall * out : 0) + 0.02,
      -deep - (x < mid ? out : 0),
      mid,
      wingTop + 0.02,
      half - deep,
      0.05,
      '#77797a',
      4
    )

  const edge = { trim, gutter, out, drop: fall * out }
  eavesBoard(k, [0, 0], [wide, 0], eaves, { ...edge, ends: [over, over] })
  eavesBoard(k, [wing, -deep], [0, -deep], eaves, { ...edge, ends: [-out, over] })
  eavesBoard(k, [wing, -end], [wing, -deep], eaves, { ...edge, ends: [over, -out] })
  eavesBoard(k, [wide, -deep], [wide, -end], eaves, { ...edge, ends: [0, over] })
  const line = (w: number, peak: number): Vec2[] => [
    [-out, eaves - fall * out + 0.02],
    [w / 2, peak + 0.02],
    [w + out, eaves - fall * out + 0.02],
  ]
  boards(k, [0, -deep], [0, 0], (w) => line(w, top))
  boards(k, [wide, 0], [wide, -deep], (w) => [...line(w, top).slice(0, 2), [w, eaves + 0.02]])
  boards(k, [wide, -end], [wing, -end], (w) => line(w, wingTop))
}

/** Flat garage behind the wing. Only its size and height are known. */
function shed(k: Kit, s: Site) {
  const { x, z } = garage,
    h = garage.top,
    brick = coat('gault:#a98b66')
  const p: Vec2[] = [
    [x[0], z[1]],
    [x[1], z[1]],
    [x[1], z[0]],
    [x[0], z[0]],
  ]
  const doors = [0.5, 3.35].map((from) => flushDoor(from, from + 2.4, 2.35, '#d4d3cb'))
  p.forEach((a, i) => {
    const b = p[(i + 1) % 4]
    side(k, s, a, b, { tops: h - 0.05, paint: brick, phase: i * 2, items: i === 3 ? doors : [] })
    edging(k, a, b, h, { high: 0.18, tint: '#e0ded6', metal: '#6d7070' })
  })
  onEdge(k, p[3], p[0], () => {
    for (const from of [0.5, 3.35])
      for (let i = 1; i < 6; i++) k.box(from + 1.2, 0.35 + i * 0.32, -0.027, 2.2, 0.02, 0.012, '#b9b8b0')
  })
  flatRoof(k, s, x, z, h, coat('felt:#6a6b68'))
}

/** Tarmac, the path to the door and a few shrubs. The survey shows where shrubs stand. */
function garden(k: Kit, s: Site) {
  paveMap(
    k,
    s,
    [
      [2192.1, 1211.2],
      [2191, 1216.6],
      [2174, 1216.6],
      [2173.2, 1211.2],
    ],
    'asphalt:#8f8c86'
  )
  const at = (x: number, z: number) => s.map(x, z)
  paveMap(k, s, [at(6.6, 0.1), at(7.8, 0.1), at(7.8, 11.4), at(6.6, 11.4)], 'flags:#c3bdb0')
  const shrubs: [number, number, number, number, string][] = [
    [2190.4, 1199.4, 1.9, 1.5, '#66774a'],
    [2190.2, 1201, 1.4, 1, '#7f8a52'],
    [2192, 1206.6, 1.5, 1.2, '#5b6c44'],
    [2191.4, 1208.4, 1.4, 1.05, '#6f7f4b'],
    [2188.4, 1209.3, 2.2, 1.6, '#5a6a41'],
    [2186.4, 1208.4, 1.7, 1.4, '#7d8455'],
    [2184, 1209.9, 1.1, 0.8, '#8b8a5a'],
    [2190.9, 1194.1, 1.7, 1.2, '#64744a'],
    [2189.3, 1192.9, 1.4, 0.9, '#76804f'],
  ]
  shrubs.forEach(([x, z, w, h, tint], i) => {
    const [u, v] = s.local([x, z])
    leafyShrub(k, [u, s.grade(u, v) - 0.03, v], w, h, leaves(dim(tint, 1.05)), { seed: i * 1.7 })
  })
}

export default {
  id: 'w172640758',
  name: '128 Suez Road',
  view: [2193.2, 1203.2, 2183.1, 1202.6, 3],
  mass: (k, site) => {
    onFront(k, site, 2, (s) => {
      walls(k, s)
      roof(k, s)
      shed(k, s)
      if (k.scope === 'district') garden(k, s)
    })
    return true
  },
} satisfies BuildingDetail
