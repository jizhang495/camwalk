import { terrainHeight } from '@camwalk/shared'
import type { Vec2 } from '../../geo'
import { frameAt, solidQuad, type Solid } from './solidSpans'

// Timber Works: the flats along the railway and the Mulberry Tree Building, built
// from 2020 to 2022 to designs of Pollard Thomas Edwards. U runs north along the
// railway from the south-west corner of the chain, V from the railway to the park.
// The map gives the outer corners. The steps in the fronts, the joints and the
// recesses follow the site plan in the brochure of April 2021, checked against
// photographs from the air which came with offers of flats in 2024 and 2025:
// https://www.hill.co.uk/sites/default/files/2021-05/Timber-Works-The-Mulberry-Tree-Building-brochure-1.pdf
// https://www.rightmove.co.uk/properties/160092956 (listed 1 April 2025)
// https://www.rightmove.co.uk/properties/152079857 (listed 5 September 2024)
// https://www.rightmove.co.uk/properties/147389684 (listed 29 April 2024)
// https://www.rightmove.co.uk/properties/142735865 (listed 14 October 2024)
// The height survey of 2019 shows a building site here, so every height is an
// estimate of 3 m to a storey. This file holds no drawing code, because the
// route planner loads it first.
export const chainId = 'w1005422102',
  mulberryId = 'w1005422103'
export const origin: Vec2 = [1835.6, 202.6],
  yaw = 1.15788
/** Map position of a point of the plan. */
export const at = frameAt(origin, yaw)
/** Metres from floor to floor, and from the ground to the first floor. */
export const storey = 3,
  first = 3.15
/** Top of the parapet over so many storeys. */
export const topOf = (floors: number) => first + (floors - 1) * storey + 1.15

export type Rect = [u0: number, u1: number, v0: number, v1: number]
export type Tower = {
  name: string
  floors: number
  /** South and north ends, the park front of the south half and of the north half. */
  u: Vec2
  front: Vec2
  /** Where the dark brick gives way to the pale one, on the park and on the railway. */
  split: number
  back: number
  /** Railway front of the pale south part. The dark part stands 1.2 m behind it. */
  rail: number
  /** Ground floor in metres over the Cam at zero, as in terrainHeight. */
  level: number
}
export const step = 1.2,
  /** The railway wing ends here, and the park wing begins there. */
  wing = 14.2,
  neck = { south: 20.6, north: 18.4, deep: 1.7, joint: 1.4 }
export const south: Tower = { name: 'south', floors: 5, u: [0, 22.5], front: [32.78, 30.9], split: 12.2, back: 8.9, rail: 0, level: 7.35 },
  cherry: Tower = { name: 'cherry', floors: 7, u: [38.53, 63.5], front: [32.42, 30.6], split: 52, back: 48.4, rail: 2.24, level: 7.02 },
  walnut: Tower = { name: 'walnut', floors: 7, u: [74.72, 97.36], front: [30.42, 28.6], split: 88.6, back: 83.8, rail: 2.96, level: 6.72 }
/** Three low links and two long blocks without a wing to the park. */
export type Link = { name: string; floors: number; u: Vec2; v: Vec2; level: number; passage?: Vec2 }
export const links: Link[] = [
  { name: 'link-1', floors: 3, u: [22.5, 38.53], v: [5.42, 14.2], level: 7.17, passage: [25.8, 30.9] },
  { name: 'link-2', floors: 4, u: [63.5, 74.72], v: [5.37, 14.1], level: 6.87, passage: [66.4, 70.2] },
  { name: 'link-3', floors: 2, u: [97.36, 108.55], v: [5.3, 14.1], level: 6.58 },
  { name: 'link-4', floors: 2, u: [138.57, 149.92], v: [5.28, 14], level: 6.43 },
]
export type Slab = Tower & { v: Vec2; notch: Vec2; slot: Vec2 }
const slab = (name: string, floors: number, u0: number, v: Vec2, wide: number, level: number): Slab => ({
  name,
  floors,
  u: [u0, u0 + wide],
  v,
  front: [v[1], v[1]],
  rail: v[0],
  // The recess with the door on the park side, and the narrower one on the railway.
  notch: [u0 + wide * 0.626, u0 + wide * 0.773],
  slot: [u0 + wide * 0.626, u0 + wide * 0.724],
  split: u0 + wide * 0.626,
  back: u0 + wide * 0.626,
  level,
})
export const slabs: Slab[] = [slab('fourth', 6, 108.55, [3.31, 16.29], 30.02, 6.45), slab('fifth', 5, 149.92, [2.97, 18.8], 31.48, 6.33)]
export const slotDeep = 1,
  notchDeep = 1.7
export const passageHigh = 2.75

/** Outline of a tower from its south-east corner, with the outdoors on the right. */
export function towerRing({ u: [a, b], front: [p, q], split, back, rail }: Tower): Vec2[] {
  return [
    [a, p],
    [split, p],
    [split, q],
    [b, q],
    [b, neck.north],
    [b - neck.joint, neck.north],
    [b - neck.joint, wing],
    [b, wing],
    [b, rail + step],
    [back, rail + step],
    [back, rail],
    [a, rail],
    [a, wing],
    [a + neck.deep, wing],
    [a + neck.deep, neck.south],
    [a, neck.south],
  ]
}
export function towerRects({ u: [a, b], front: [p, q], split, back, rail }: Tower): Rect[] {
  return [
    [a, back, rail, wing],
    [back, b, rail + step, wing],
    [a + neck.deep, b - neck.joint, wing, neck.north],
    [a + neck.deep, b, neck.north, neck.south],
    [a, b, neck.south, q],
    [a, split, q, p],
  ]
}
export function slabRing({ u: [a, b], v: [r, f], notch, slot }: Slab): Vec2[] {
  return [
    [a, f],
    [notch[0], f],
    [notch[0], f - notchDeep],
    [notch[1], f - notchDeep],
    [notch[1], f],
    [b, f],
    [b, r],
    [slot[1], r],
    [slot[1], r + slotDeep],
    [slot[0], r + slotDeep],
    [slot[0], r],
    [a, r],
  ]
}
export function slabRects({ u: [a, b], v: [r, f], notch, slot }: Slab): Rect[] {
  return [
    [a, b, r + slotDeep, f - notchDeep],
    [a, notch[0], f - notchDeep, f],
    [notch[1], b, f - notchDeep, f],
    [a, slot[0], r, r + slotDeep],
    [slot[1], b, r, r + slotDeep],
  ]
}

/** The Mulberry Tree Building: a pale wing along the railway and a red one, turned by 4.5 degrees. */
export const mulberry = {
  floors: 4,
  level: 5.86,
  /** On the plan of the chain. */
  west: [192.85, 224.67, 3.55, 17.6] as Rect,
  /** The red wing on a plan of its own, X along its south front to the park and Y north. */
  east: { corner: [202.45, 20.42] as Vec2, turn: 0.079, deep: 14.45, long: 19.5 },
  /** Set-back door of the nursery in the park front. */
  porch: { y: [3.7, 7.3] as Vec2, back: 1.35, splay: 1.2 },
  joint: 1,
}
/** A point of the red wing on the plan of the chain. */
export const onEast = (x: number, y: number): Vec2 => {
  const { corner, turn } = mulberry.east
  const [c, s] = [Math.cos(turn), Math.sin(turn)]
  return [corner[0] + x * s + y * c, corner[1] + x * c - y * s]
}
/** The red wing from its corner at the joint, with the outdoors on the right. */
export const eastRing: Vec2[] = (() => {
  const { deep, long } = mulberry.east,
    { y, back, splay } = mulberry.porch
  return [
    [-2.6, mulberry.joint],
    [0, mulberry.joint],
    [0, 0],
    [deep, 0],
    [deep, y[0]],
    [deep - back, y[0] + splay],
    [deep - back, y[1]],
    [deep, y[1]],
    [deep, long],
    [-1.3, long],
  ].map(([a, b]) => onEast(a, b))
})()
const [w0, w1, r0, r1] = mulberry.west
export const westRing: Vec2[] = [
  [w0, r1],
  [w1, r1],
  [w1, r0],
  [w0, r0],
]

type Quad = [Vec2, Vec2, Vec2, Vec2]
const quad = ([a, b, c, d]: Rect): Quad => [at(a, c), at(b, c), at(b, d), at(a, d)]
const [one, two, three, four] = links
/** Walls on the ground from the second passage to the north end. The parts to the south are solids. */
export const timberRings: [string, Vec2[]][] = [
  [
    chainId,
    (() => {
      const w = towerRing(walnut),
        [f, g] = slabs.map(slabRing)
      // Along the park to the north, and back along the railway.
      return [
        [two.passage![1], two.v[1]] as Vec2,
        [walnut.u[0], two.v[1]] as Vec2,
        ...[13, 14, 15].map((i) => w[i]),
        ...w.slice(0, 8),
        [walnut.u[1], three.v[1]] as Vec2,
        [f[0][0], three.v[1]] as Vec2,
        ...f.slice(0, 6),
        [f[5][0], four.v[1]] as Vec2,
        [g[0][0], four.v[1]] as Vec2,
        ...g,
        [g[0][0], four.v[0]] as Vec2,
        [f[5][0], four.v[0]] as Vec2,
        ...f.slice(6),
        [f[0][0], three.v[0]] as Vec2,
        [walnut.u[1], three.v[0]] as Vec2,
        ...w.slice(8, 12),
        [walnut.u[0], two.v[0]] as Vec2,
        [two.passage![1], two.v[0]] as Vec2,
      ].map(([u, v]) => at(u, v))
    })(),
  ],
  [
    mulberryId,
    [
      westRing[0],
      [eastRing[0][0], westRing[0][1]] as Vec2,
      ...eastRing,
      [eastRing[9][0], westRing[1][1]] as Vec2,
      ...westRing.slice(1),
    ].map(([u, v]) => at(u, v)),
  ],
]
const between = (link: Link, u0: number, u1: number): Rect => [u0, u1, ...link.v]
export const timberSolids: Solid[] = [
  ...[south, cherry].flatMap((t) => towerRects(t).map((r, i) => solidQuad('timber-' + t.name + i, quad(r), 9))),
  solidQuad('timber-link-1-south', quad(between(one, one.u[0], one.passage![0])), 7),
  solidQuad('timber-link-1-north', quad(between(one, one.passage![1], one.u[1])), 7),
  solidQuad('timber-link-2-south', quad(between(two, two.u[0], two.passage![0])), 7),
]
/** Rooms over the two ways through, as ceilings for the camera. */
export const timberCeilings = [one, two].map((link) => {
  const roof: Vec2[] = quad(between(link, ...link.passage!))
  return { roof, low: link.level + passageHigh, high: link.level + topOf(link.floors) }
})
/** Height of the ground under a point of the plan. */
export const groundAt = (u: number, v: number) => terrainHeight(...at(u, v))
