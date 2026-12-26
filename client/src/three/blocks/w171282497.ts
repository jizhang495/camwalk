import type { Feature, Vec2 } from '../../geo'
import type { Kit } from '../kit'
import {
  buffPot,
  door,
  eavesGutter,
  house,
  leaded,
  pierced,
  plate,
  redPot,
  sash,
  scanOf,
  stack,
  tar,
  wallOn,
  type Opening,
  type Wall,
} from '../regional/johnStreetParts'
import { lintel, splay } from '../regional/johnStreetPlan'
import { axes, type Axes } from '../regional/quaysidePlan'
import { downpipe } from '../regional/quaysideParts'
import { box, sides, slate } from '../regional/tramYardParts'
import { wallIvy } from '../regional/wallIvy'
import type { BuildingDetail } from './types'

// 13 to 15 John Street. 13 and 14 are a pair of brick cottages with two white arches side
// by side. 15 was a public house: white painted brick, leaded casements below, small-paned
// sashes above, and double doors across the corner under a flat hood.
// https://www.geograph.org.uk/photo/7783953 (28 May 2024, corner, gable and chimney)
// https://www.geograph.org.uk/photo/3165637 (6 October 2012, whole front of 15 with its climber)
// https://www.geograph.org.uk/photo/6455910 (27 April 2020, 13 and 14)
// https://www.geograph.org.uk/photo/1119492 (August 1972, three widths of casement, garage bay)
// The draft Kite Conservation Area Appraisal of 26 November 2013 names 15 as the former public house.
// The rear is an estimate. The height survey of 2019 has the eaves, the ridge and the rear wings.
const eaves = 5.7,
  ridge = 7.45,
  yellow = 'gault:#bcb286',
  brown = 'gault:#a3957a',
  paint = 'paintedStock:#f3f0e7',
  cream = '#d0ccbe',
  deep = 8.3
/** Party lines along the front: 13, 14, then the white house. */
const second = 6.55,
  third = 13.1

/** Sashes of the white house: small panes, a stone sill and an iron guard with plants. */
const upper = (x: number, w = 0.95): Opening =>
  sash(x, 3.68, w, 1.68, { cols: 3, rows: 4, paint: '#dcd8cb', reveal: '#eae7dd', ledge: cream, deep: 0.16 })
const cottage = (x: number, w = 1): Opening[] => [
  sash(x, 0.78, w, 1.78, { stone: 0.36 }),
  sash(x, 3.42, w, 1.66, { stone: 0.34 }),
]
const arched = (x: number, foot: number, tint: string): Opening =>
  door(x, foot, 0.86, 2.4, tint, { arch: 0.42, deep: 0.3 })

function front(k: Kit, { w, base, ground }: Wall) {
  const brick = (l: number, r: number): Vec2[] => [
    [l, base],
    [r, base],
    [r, eaves],
    [l, eaves],
  ]
  const foot = (x: number) => ground(x) + 0.09
  // 13 and 14
  const arches = [arched(second - 0.56, foot(second - 0.56), '#d9d6ca'), arched(second + 0.56, foot(second + 0.56), '#c9c8bd')]
  pierced(k, brick(0, second), yellow, [...cottage(2.95, 0.95), arches[0]])
  pierced(k, brick(second, third), brown, [...cottage(10.3, 1.08), arches[1]])
  for (const o of arches) archRing(k, o)
  // 15
  const s = (e: number) => w - e
  const way: Opening = door(s(7), foot(s(7)), 0.92, 2.5, '#d4cfc0', { arch: 0.44, deep: 0.42, reveal: '#eae7dd' })
  pierced(
    k,
    [
      [third, base],
      [w - splay, base],
      [w - splay, lintel],
      [w, lintel],
      [w, eaves],
      [third, eaves],
    ],
    paint,
    [
      ...[0.76, 2.55, 5.3, 7, 9.35, 11.4].map((e) => upper(s(e), e === 7 ? 0.8 : 0.95)),
      leaded(s(2.45), 0.98, 1.2, 1.42, 2),
      leaded(s(5.05), 0.95, 1.95, 1.45, 4),
      way,
      leaded(s(9.45), 0.98, 1.45, 1.42, 3),
    ]
  )
  // Rail of the arch at its springing, seen in 1972 and 2012.
  for (const t of sides) k.box(way.x + t * 0.53, way.sill + 2.08, 0.02, 0.16, 0.07, 0.05, cream)
  // Tarred foot of the wall, open at the doors.
  for (const [l, r] of [
    [third, way.x - 0.46],
    [way.x + 0.46, w - splay],
  ])
    k.box((l + r) / 2, base / 2 + ground((l + r) / 2) / 2 + 0.16, 0.012, r - l, ground((l + r) / 2) - base + 0.32, 0.024, tar)
  // Iron guards with green plants under four of the sashes.
  for (const e of [0.76, 2.55, 5.3, 7, 9.35]) {
    const x = s(e)
    k.box(x, 3.76, 0.13, 0.9, 0.018, 0.018, 'metal:#2c2d2c')
    for (const t of [-0.45, 0, 0.45]) k.box(x + t, 3.7, 0.13, 0.018, 0.13, 0.018, 'metal:#2c2d2c')
    k.box(x, 3.7, 0.07, 0.8, 0.1, 0.1, '#8b877b')
    for (let i = 0; i < 6; i++)
      k.ball(x + (i - 2.5) * 0.135, 3.8 + (i % 2) * 0.03, 0.08 + (i % 3) * 0.02, 0.08, 0.07, 0.08, 'foliage:#557a45')
  }
  downpipe(k, s(8.62), ground(s(8.62)), eaves - 0.25, cream, 0.08)
  k.box(s(8.62), eaves - 0.24, 0.12, 0.22, 0.2, 0.18, cream)
  downpipe(k, third - 0.12, ground(third), eaves - 0.15, 'metal:#242424', 0.08)
  // The climber before the old garage bay.
  wallIvy(
    k,
    1513,
    [
      [third + 0.1, ground(third) + 0.02],
      [s(10.35), ground(s(10.5)) + 0.02],
      [s(10.3), 2.5],
      [s(10.15), 3.1],
      [s(10.7), 3.42],
      [third + 0.6, 3.36],
      [third - 0.75, 3.15],
      [third - 0.7, 2.5],
      [third + 0.05, 2],
    ],
    '#54743c',
    { size: 0.36, each: 4 }
  )
  eavesGutter(k, [-0.02, w + 0.04], eaves, 0.2)
  // Hood over the corner door. Its underside is the ceiling of the doorway.
  const mid = w - 0.52,
    wide = 1.52
  k.box(mid, lintel + 0.03, -0.52, wide - 0.1, 0.07, wide - 0.1, cream)
  k.box(mid, lintel + 0.1, -0.52, wide, 0.08, wide, cream)
  k.box(mid, lintel + 0.17, -0.52, wide + 0.12, 0.06, wide + 0.12, cream)
  k.box(mid, lintel + 0.215, -0.52, wide + 0.06, 0.03, wide + 0.06, 'metal:#8b9195')
}
/** White arch of plaster round a door, with a block at each springing. */
function archRing(k: Kit, { x, sill, w, h, arch = 0 }: Opening) {
  const y = sill + h - arch,
    n = 14
  for (let i = 0; i < n; i++) {
    const a = (Math.PI * (i + 0.5)) / n,
      r = w / 2 + 0.09
    k.box(x + r * Math.cos(a), y + r * Math.sin(a), 0.018, 0.19, (Math.PI * (r + 0.1)) / n + 0.006, 0.036, '#eeebe2', 0, 0, a)
  }
  for (const s of sides) k.box(x + s * (w / 2 + 0.085), y - 0.04, 0.03, 0.2, 0.09, 0.06, '#eeebe2')
}

function gable(k: Kit, { w, base, ground, ring }: Wall) {
  const wallRing: Vec2[] = [[splay, base], ...ring.slice(1), [0, lintel], [splay, lintel]]
  pierced(k, wallRing, paint, [
    leaded(2.72, 0.98, 1.26, 1.4, 2),
    leaded(6.85, 0.98, 0.5, 1.4, 1),
  ])
  k.box((w + splay) / 2, (base + ground(4)) / 2 + 0.16, 0.012, w - splay, ground(4) - base + 0.32, 0.024, tar)
}

/** Two leaves of three panels each, with a letter plate and a knob. */
function pair(k: Kit, { x, sill: foot, w, h, deep = 0.08 }: Opening) {
  const each = (w - 0.02) / 2,
    z = -deep
  plate(k, box(x - w / 2, foot, x + w / 2, foot + h), [], '#8e8b80', z - 0.02)
  for (const s of sides) {
    const c = x + (s * each) / 2
    k.box(c, foot + h / 2, z, each - 0.012, h - 0.02, 0.04, cream)
    for (const [low, high] of [
      [0.22, 1.2],
      [1.3, 1.68],
      [1.76, h - 0.12],
    ]) {
      k.box(c, foot + (low + high) / 2, z + 0.021, each - 0.2, high - low, 0.006, '#a9a698')
      k.box(c, foot + (low + high) / 2, z + 0.026, each - 0.28, high - low - 0.08, 0.008, cream)
    }
  }
  k.box(x - each / 2, foot + 0.85, z + 0.03, 0.28, 0.07, 0.014, 'metal:#a58b55')
  k.box(x + 0.07, foot + 1.02, z + 0.05, 0.05, 0.05, 0.06, 'metal:#7d6a42')
}

/** Double doors across the corner, between plain posts. */
function cornerDoor(k: Kit, site: Feature, f: Axes) {
  wallOn(k, site, f, [f.w - splay, 0], [f.w, splay], ({ w, base, ground }) => {
    const foot = ground(w / 2, 0.2) + 0.05
    const way: Opening = { x: w / 2, sill: foot, w: w - 0.42, h: 2.36 - foot, deep: 0.08 }
    pierced(
      k,
      [
        [0, base],
        [w, base],
        [w, lintel + 0.04],
        [0, lintel + 0.04],
      ],
      cream,
      [{ ...way, fill: pair }]
    )
    for (const s of sides) k.box(w / 2 + s * (w / 2 - 0.1), 1.3, 0.02, 0.18, 2.75, 0.06, cream)
    k.box(w / 2, 2.44, 0.025, w - 0.1, 0.1, 0.08, cream)
    k.box(w / 2, 2.62, 0.14, 0.26, 0.1, 0.2, '#d8d6cc')
    k.box(w / 2, foot - 0.06, 0.02, w - 0.1, 0.13, 0.3, '#a39c90')
  })
}

const model: BuildingDetail = {
  id: 'w171282497',
  name: '13 to 15 John Street',
  view: [1026, -64.6, 1020.2, -78.6, 3],
  wall: paint,
  roof: scanOf(slate),
  eaves,
  mass(k, site) {
    const p = site.points
    if (p.length !== 10) return false
    const f = axes(p[9], p[0])
    house(k, site, f, [0, 0, f.w, deep], { eaves, ridge, ends: 0.04 }, (side, wall) => {
      if (side === 'front') front(k, wall)
      else if (side === 'right') gable(k, wall)
      else if (side === 'rear') {
        const back = (x: number, lower = true) => [
          sash(x, 3.5, 0.9, 1.5, { reveal: undefined }),
          ...(lower ? [sash(x, 0.9, 0.95, 1.5, { reveal: undefined })] : []),
        ]
        pierced(k, wall.ring, brown, [...back(2.2), ...back(6), ...back(9.8), ...back(14.2), ...back(19.7, false), ...back(25.3)])
        eavesGutter(k, [0, wall.w], eaves)
      } else pierced(k, wall.ring, yellow, [])
    })
    cornerDoor(k, site, f)
    // Rear wings: the longer one two storeys high, a low room beside it.
    const g = axes(f.map([5.56, deep]), f.map([5.56, 15.2]))
    house(k, site, g, [-0.05, 0, g.w, 3.5], { eaves: 4.3, ridge: 5.35, ends: 0.03, over: 0.12 }, (side, wall) => {
      if (side !== 'left') pierced(k, wall.ring, brown, side === 'right' ? [sash(1.75, 2.6, 0.8, 1.2, { reveal: undefined })] : [])
    })
    const low = axes(f.map([8.27, deep]), f.map([8.27, 11.8]))
    house(k, site, low, [-0.05, 0, low.w, 2.72], { eaves: 2.4, ridge: 3.3, rear: 3.35, at: 2.7, ends: 0.03, over: 0.1 }, (side, wall) => {
      if (side !== 'left') pierced(k, wall.ring, brown, side === 'front' ? [door(1.7, 0.1, 0.85, 2.05, '#5d6d66', { light: 0 })] : [])
    })
    stack(k, f, [f.w - 5.6, deep / 2], [6.6, 8.95], [1.5, 0.85], 'gault:#998b70', [redPot, buffPot, redPot, buffPot, redPot, buffPot, redPot], 2)
    stack(k, f, [0.5, deep / 2 - 0.1], [6.6, 8.75], [0.72, 0.85], 'gault:#a3957a', [buffPot, redPot], 1)
    return true
  },
}
export default model
