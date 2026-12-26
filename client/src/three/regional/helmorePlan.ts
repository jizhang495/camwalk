import { terrainHeight } from '@camwalk/shared'
import type { Vec2 } from '../../geo'
import { region } from '../../geo/region'
import type { Floor } from './placeFloors'
import { axes } from './quaysidePlan'
import { solidLine, solidQuad, type Solid } from './solidSpans'

// Plan of the two northern parts of the Helmore Building at the corner of East
// Road and Broad Street, with the terrace before them. The upper walls of the
// corner part stand 2.2 m behind the mapped line on East Road, over a low
// front wall. Depths are from the Environment Agency survey of 2019.
// Nothing in this file draws anything, so that navigation can read it.
export const cornerId = 'w135077623',
  linkId = 'w135077621'
const find = (id: string, n: number) => {
  const p = region.buildings.find((b) => b.id === id)?.points ?? []
  return p.length === n ? p : undefined
}
const c = find(cornerId, 4) ?? [
    [1102.9, -1.6],
    [1110.4, -14.2],
    [1083.6, -31.4],
    [1076.1, -18.9],
  ],
  l = find(linkId, 4) ?? [
    [1079, 4.3],
    [1089.3, -10.5],
    [1076.1, -18.9],
    [1066.1, -3.9],
  ]
export const [cornerRing0, linkRing] = [c, l] as [Vec2[], Vec2[]]
/** S along East Road from the Broad Street corner, D into the building. */
export const road = axes(cornerRing0[2], cornerRing0[3])
/** S along Broad Street from its far end to the corner, D into the building. */
export const broad = axes(cornerRing0[1], cornerRing0[2])
export const setBack = 2.2
/** Corner of the upper walls, where the buttress stands. */
export const angle = broad.map([broad.w - setBack, 0])
/** Upper walls of the corner part, from its south corner. */
export const upperRing: Vec2[] = [cornerRing0[0], cornerRing0[1], angle, road.map([road.w, setBack])]

/** Low brick block beside the corner and the pale wall beyond it, on East Road. */
export const plinth = { from: 0.3, to: 2.7, out: 0.95, side: 1.45, sideOut: 0.9 }
export const pale = { out: setBack, thick: 0.24 }
/** What stops a walker: the upper walls, the low block and the pale wall. */
export const cornerRing: Vec2[] = [
  cornerRing0[0],
  cornerRing0[1],
  angle,
  road.map([0, setBack - plinth.out]),
  road.map([plinth.to, setBack - plinth.out]),
  road.map([plinth.to, 0]),
  cornerRing0[3],
]
/** Metres to the right and out along the line that halves the corner. */
const [ux, uz] = [road.map([0, -1])[0] - road.map([0, 0])[0], road.map([0, -1])[1] - road.map([0, 0])[1]],
  [vx, vz] = [broad.map([0, -1])[0] - broad.map([0, 0])[0], broad.map([0, -1])[1] - broad.map([0, 0])[1]],
  n = Math.hypot(ux + vx, uz + vz)
export const away: Vec2 = [(ux + vx) / n, (uz + vz) / n]
export const spot = (across: number, out: number): Vec2 => [
  angle[0] + away[0] * out + away[1] * across,
  angle[1] + away[1] * out - away[0] * across,
]
export const buttress = { half: 0.72, foot: 2.35 }

/** Paved terrace: metres along East Road, and out from the mapped front. */
export const terrace = { from: 1, to: 25, near: -1.25, far: 7.2, high: 8.2, tread: 0.38, risers: 3 }
const ground = (s: number, out: number) => terrainHeight(...road.map([s, -out]))
/** Level of the terrace. It runs down to the pavement before the south part. */
export function terraceY(s: number, out: number) {
  const { from, to, near, far, high } = terrace,
    t = (s - from) / (to - from),
    u = (out - near) / (far - near)
  const end = 0.03 + (1 - u) * ground(to, 0.2) + u * ground(to, far)
  return high + (end - high) * t
}
const corner = (s: number, out: number, y: number): [number, number, number] => {
  const [x, z] = road.map([s, -out])
  return [x, y, z]
}
const { from, to, near, far, high, tread, risers } = terrace
/** Foot of the flight at the Broad Street end. */
export const flightFoot = from - tread * (risers - 1) - 0.25
const pieces = 4
export const helmoreFloors: Floor[] = [
  ...Array.from({ length: pieces }, (_, i): Floor => {
    const [a, b] = [from + ((to - from) * i) / pieces, from + ((to - from) * (i + 1)) / pieces]
    return {
      way: 'helmore-terrace-' + i,
      corners: [
        corner(a, near, terraceY(a, near)),
        corner(a, far, terraceY(a, far)),
        corner(b, far, terraceY(b, far)),
        corner(b, near, terraceY(b, near)),
      ],
      rails: 0,
    }
  }),
  {
    way: 'helmore-steps',
    corners: [
      corner(flightFoot, near, high - 0.36),
      corner(flightFoot, far, high - 0.36),
      corner(from, far, high),
      corner(from, near, high),
    ],
    rails: 0,
  },
]

/** Row of cycle hoops along the pale wall: first and last, and their middle line. */
export const hoops = { from: 4.6, to: 19.6, step: 1, out: 1.25 }
/** Sign of the university on the terrace. */
export const totem = { s: 4.4, out: 6.1, w: 1.05, d: 0.24, h: 2.75 }
/** Planted bed and steel rail before the lower windows on Broad Street. */
export const bed = { from: 3, to: 19.5, near: 1.9, far: 3.3, high: 0.42 }
export const rail: Vec2[] = [
  [20.3, 0.15],
  [20.3, 2.3],
  [27.6, 2.3],
].map(([s, out]) => broad.map([s, -out]))

const onRoad = (a: number, b: number, inner: number, outer: number): [Vec2, Vec2, Vec2, Vec2] => [
  road.map([a, -inner]),
  road.map([b, -inner]),
  road.map([b, -outer]),
  road.map([a, -outer]),
]
const onBroad = (a: number, b: number, inner: number, outer: number): [Vec2, Vec2, Vec2, Vec2] => [
  broad.map([a, -inner]),
  broad.map([b, -inner]),
  broad.map([b, -outer]),
  broad.map([a, -outer]),
]
const full = broad.w - setBack
export const helmoreSolids: Solid[] = [
  solidQuad(
    'helmore-buttress',
    [
      spot(-buttress.half, -0.3),
      spot(-buttress.half, buttress.foot),
      spot(buttress.half, buttress.foot),
      spot(buttress.half, -0.3),
    ],
    3
  ),
  solidQuad('helmore-plinth', onBroad(full - plinth.side - 0.2, full - 0.2, -0.05, plinth.sideOut), 3.2),
  solidQuad('helmore-bed', onBroad(bed.from, bed.to, bed.near, bed.far), bed.high),
  solidQuad(
    'helmore-totem',
    onRoad(totem.s - totem.d / 2, totem.s + totem.d / 2, totem.out - totem.w / 2, totem.out + totem.w / 2),
    totem.h
  ),
  ...solidLine(
    'helmore-hoops',
    [road.map([hoops.from - 0.3, -hoops.out]), road.map([hoops.to + 0.3, -hoops.out])],
    1.5,
    1
  ),
  ...solidLine('helmore-rail', rail, 0.08, 1.05),
]
