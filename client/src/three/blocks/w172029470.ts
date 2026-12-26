import type { Kit } from '../kit'
import {
  buffPot,
  eavesGutter,
  house,
  iron,
  pierced,
  redPot,
  sash,
  scanOf,
  stack,
  tar,
  wallOn,
  type Opening,
} from '../regional/johnStreetParts'
import { leanTo, plainLook, rearSash, row, tarred, wing, type Home, type Look } from '../regional/johnStreetRow'
import { axes } from '../regional/quaysidePlan'
import { downpipe } from '../regional/quaysideParts'
import { box, slate } from '../regional/tramYardParts'
import { wallIvy } from '../regional/wallIvy'
import type { BuildingDetail } from './types'

// 3 to 11 John Street, from left to right: a gate, a small white house, a tall narrow brick
// one with windows on three levels, a garden behind a low wall, and a terrace of seven.
// Sooty gault, white wedges and reveals, tarred feet, black gutters, tall stacks.
// https://www.geograph.org.uk/photo/6455910 (27 April 2020, terrace from its east end)
// https://www.geograph.org.uk/photo/7251767 (10 August 2022, 10 and 11)
// https://www.geograph.org.uk/photo/3165633 (6 October 2012, 3, 4 and the garden)
// https://www.geograph.org.uk/photo/710688 (22 February 2008, gable by the garden, terrace)
// https://www.geograph.org.uk/photo/1119492 (August 1972, the whole terrace)
// Paint of single doors and the backs are estimates. The height survey has the wings.
const brick = 'gault:#a2967a',
  dark = 'gault:#94886e',
  light = 'gault:#aea182',
  white = 'paintedStock:#f1efe8',
  eaves = 5.6,
  ridge = 7.7
/** Party lines of the terrace of seven. */
const start = 11,
  end = 52.46,
  each = (end - start) / 7
const look: Look = {
  ...plainLook,
  low: [0.82, 0.96, 1.68],
  high: [3.42, 0.94, 1.6],
  way: [0.86, 2.62, 0.4],
}
/** Window on the left and door on the right, or the other way round. */
const right = (door: string): Pick<Home, 'door' | 'lower' | 'upper'> => ({ door: [4.75, door], lower: [1.75], upper: [1.75, 4.6] })
const left = (door: string): Pick<Home, 'door' | 'lower' | 'upper'> => ({ door: [1.2, door], lower: [4.1], upper: [1.35, 4.1] })
const homes: Home[] = (
  [
    [brick, right('#3c4a40')],
    [dark, right('#7a2f2e')],
    [brick, right('#d8d5ca')],
    [light, left('#36485c')],
    [white, left('#2c3c5a')],
    [brick, left('#4a5e52')],
    [dark, right('#20262c')],
  ] as const
).map(([paint, plan], i) => ({ to: start + each * (i + 1), brick: paint, ...plan }))
// The white house of the terrace has a navy door under a round head.
homes[4].look = { frame: { arch: 0.4, stone: 0 } }

const model: BuildingDetail = {
  id: 'w172029470',
  name: '3 to 11 John Street',
  view: [974, -92.6, 979.6, -95.8, 3.2],
  wall: scanOf(brick),
  roof: scanOf(slate),
  eaves,
  mass(k, site) {
    const p = site.points
    if (p.length !== 28) return false
    const f = axes(p[27], p[0])
    small(k, site, f)
    // The first of the seven is deeper than the others, and its ridge a little higher.
    const gable = 'render:#b8a493'
    row(k, site, f, start, [0, 9.74], { eaves, ridge: 7.95, at: 4.6, ends: 0.04 }, homes.slice(0, 1), {
      look,
      gables: [gable, dark],
      rear: [14],
    })
    row(k, site, f, homes[0].to, [0, 7.5], { eaves, ridge, rear: 5.4, at: 4.1, ends: 0 }, homes.slice(1, 6), {
      look,
      gables: [false, dark],
      back: dark,
      rear: [21, 24, 27.2, 33.4, 36, 44],
    })
    // The last house is half a metre shallower.
    row(k, site, f, homes[5].to, [0, 6.95], { eaves, ridge, rear: 5.6, at: 4.1, ends: 0 }, homes.slice(6), {
      look,
      gables: [false, dark],
      back: dark,
      rear: [51.75],
    })
    // Wings behind, from the height survey.
    wing(k, site, f, [16.9, 18.95], [7.5, 12.65], [5, 6], dark, { right: [rearSash(2.6, 3.3, 0.7)], end: [] })
    wing(k, site, f, [23.04, 28.2], [7.5, 12.08], [4.5, 6], dark, { end: [rearSash(1.4, 3), rearSash(3.8, 3), rearSash(2.6, 0.9, 1.4)] })
    leanTo(k, site, f, [28.2, 29.28], [7.5, 15.28], [3.1, 2.1], dark)
    leanTo(k, site, f, [29.28, 37], [7.5, 9.85], [3.4, 2.4], dark, [rearSash(1.7, 0.9, 1.1, 1.2), rearSash(5.6, 0.9, 1.1, 1.2)])
    wing(k, site, f, [37, 38.75], [7.5, 15.76], [4.8, 5.6], dark, { left: [rearSash(4, 3.1, 0.8, 1.2)] })
    wing(k, site, f, [38.75, 44.95], [7.5, 12.88], [2.7, 4.6], dark, { end: [rearSash(3.6, 0.9, 1.7, 1.3)] })
    leanTo(k, site, f, [44.95, 46.9], [7.5, 9.47], [3.2, 2.4], dark)
    wing(k, site, f, [46.9, 51.18], [6.95, 16.2], [4.7, 6.1], dark, {
      right: [rearSash(3, 3.1), rearSash(6.4, 3.1), rearSash(3, 0.9, 1.2)],
      end: [rearSash(2.1, 3), rearSash(2.1, 0.9, 1.3)],
    })
    const tall: [number, number, number][] = [
      [homes[0].to, 9.7, 6],
      [homes[1].to, 9.35, 4],
      [homes[3].to, 9.5, 6],
      [homes[4].to, 9.4, 6],
      [end - 0.42, 9.3, 3],
    ]
    for (const [s, top, pots] of tall)
      stack(
        k,
        f,
        [s, 4.1],
        [6.5, top],
        [pots > 3 ? 0.95 : 0.7, 1.25],
        'gault:#8b8068',
        Array.from({ length: pots }, (_, i) => (i % 3 === 1 ? buffPot : redPot)),
        3
      )
    return true
  },
}

/** The gate, the white house, the tall house beside it and the set-back part behind the garden. */
function small(k: Kit, site: Parameters<NonNullable<BuildingDetail['mass']>>[1], f: ReturnType<typeof axes>) {
  const guard: Partial<Opening> = { reveal: '#e9e6dc' }
  // Boarded gate between a pier and the white house.
  wallOn(k, site, f, [0, 0], [1.5, 0], ({ w, base, ground }) => {
    const y = ground(0.7)
    k.box(0.95, y + 1.02, -0.05, 0.95, 1.95, 0.06, '#3a2f2a')
    for (let i = 0; i < 7; i++) k.box(0.52 + i * 0.143, y + 1.02, -0.017, 0.012, 1.9, 0.006, '#251e1b')
    k.box(0.24, (base + y + 2) / 2, -0.12, 0.44, y + 2 - base, 0.26, scanOf(brick))
    k.box(0.24, y + 2.03, -0.12, 0.5, 0.07, 0.32, 'stone:#b0a899')
    k.box(w - 0.04, y + 1, -0.05, 0.08, 2, 0.1, '#251e1b')
  })
  // The side of its yard.
  wallOn(k, site, f, [0, 9.38], [0, 0], ({ w, base }) => {
    pierced(k, box(0, base, w, 1.9), brick, [])
    k.box(w / 2, 1.93, -0.1, w, 0.07, 0.26, 'stone:#b0a899')
  })
  wallOn(k, site, f, [0.22, 0], [0.22, 9.38], ({ w, base }) => pierced(k, box(0, base, w, 1.9), brick, []))
  wallOn(k, site, f, [1.72, 9.41], [-0.22, 9.38], ({ w, base }) => {
    pierced(k, box(0, base, w, 1.9), brick, [])
    k.box(w / 2, 1.93, -0.1, w, 0.07, 0.26, 'stone:#b0a899')
  })
  // 3: white, with one window over another and a narrow door at the right.
  house(k, site, f, [1.5, 0, 5, 7.5], { eaves: 5.15, ridge: 7.15, at: 3.8, cover: 'slates:#4c4e53', ends: 0.06 }, (side, wall) => {
    if (side === 'right') return
    if (side !== 'front') {
      pierced(k, wall.ring, white, side === 'rear' ? [rearSash(1.7, 3.1)] : [])
      return
    }
    const foot = wall.ground(2.75) + 0.1,
      way: Opening = {
        x: 2.75,
        sill: foot,
        w: 0.8,
        h: 2.42 - foot,
        ...guard,
        deep: 0.2,
        fill: (kit, o) => {
          kit.box(o.x, o.sill + o.h / 2, -0.2, o.w, o.h, 0.05, '#e4e1d7')
          for (const y of [0.55, 1.5]) kit.box(o.x, o.sill + y, -0.17, o.w - 0.3, 0.7, 0.02, '#cfccc1')
          kit.box(o.x - 0.28, o.sill + 1.05, -0.15, 0.05, 0.05, 0.05, 'metal:#9c8a5a')
        },
      }
    pierced(k, wall.ring, white, [
      sash(1.4, 0.95, 0.88, 1.6, guard),
      sash(1.5, 3.1, 0.82, 1.5, guard),
      way,
    ])
    tarred(k, wall, [0, wall.w], [way], tar, 0.24)
    downpipe(k, 0.16, wall.ground(0.2), 5.02, iron, 0.08)
    eavesGutter(k, [0, wall.w], 5.15)
  })
  // The tall house: its gable stands clear above the white one.
  house(k, site, f, [5, 0, 7.5, 7.5], { eaves: 6.05, ridge: 8.05, at: 3.8, cover: 'slates:#4c4e53', ends: 0.06 }, (side, { ring, w, ground }) => {
    if (side !== 'front') {
      pierced(k, ring, brick, side === 'rear' ? [rearSash(1.2, 3.4)] : side === 'right' ? [rearSash(1.9, 3.5, 0.8)] : [])
      return
    }
    const low = ground(1.55) + 0.12
    pierced(k, ring, brick, [
      sash(1.55, 4.12, 0.78, 1.5, { stone: 0 }),
      sash(1.55, 1.72, 0.78, 1.62, { stone: 0 }),
      { ...sash(1.55, low, 0.78, 1.12 - low), rails: [], cols: 1, glass: '#d9d6cb' },
    ])
    downpipe(k, 0.1, ground(0.1), 5.9, iron, 0.08)
    eavesGutter(k, [0, w], 6.05)
  })
  // Garden wall with a gate, and the part of the house that stands back behind it.
  wallOn(k, site, f, [7.5, 0], [11, 0], ({ w, base, ground }) => {
    const y = ground(1)
    pierced(k, box(0, base, 2.35, y + 1.5), dark, [])
    k.box(1.18, y + 1.54, -0.1, 2.4, 0.09, 0.28, 'stone:#a9a192')
    k.box(2.85, y + 0.85, -0.06, 0.94, 1.6, 0.05, '#4a4338')
    for (let i = 1; i < 7; i++) k.box(2.38 + i * 0.134, y + 0.85, -0.03, 0.014, 1.55, 0.008, '#2f2b24')
    k.box(w - 0.08, y + 0.8, -0.1, 0.16, 1.7, 0.22, scanOf(dark))
  })
  wallOn(k, site, f, [9.85, 0.22], [7.5, 0.22], ({ w, base, ground }) => pierced(k, box(0, base, w, ground(1) + 1.5), dark, []))
  house(k, site, f, [7.5, 3.6, 11, 7.5], { eaves: 5.3, ridge: 7.2, rear: 6.2, at: 6.4, ends: 0 }, (side, { ring, w, ground }) => {
    if (side !== 'front') return
    pierced(k, ring, brick, [
      { ...sash(1, 0.9, 1, 1.5, { stone: 0.3 }) },
      sash(1.75, 3.2, 1, 1.5, { stone: 0.3 }),
      { x: 2.7, sill: ground(2.7) + 0.08, w: 0.86, h: 2.2, deep: 0.16, fill: (kit, o) => kit.box(o.x, o.sill + o.h / 2, -0.15, o.w, o.h, 0.05, '#5b4a3d') },
    ])
    eavesGutter(k, [0, w], 5.3)
  })
  // The creeper on the gable of the terrace, over the garden.
  wallOn(k, site, f, [11, 3.6], [11, 0], () =>
    wallIvy(
      k,
      411,
      [
        [0, 0],
        [3.45, 0],
        [3.5, 3.2],
        [3.2, 5.2],
        [1.9, 6],
        [0, 5.8],
      ],
      '#4f7436',
      { size: 0.42 }
    )
  )
  // One roof over the backs of all three.
  house(k, site, f, [1.66, 7.5, 12.03, 12.7], { eaves: 6, ridge: 7, rear: 5.2, at: 8.9, ends: 0.04, over: 0.12 }, (side, { ring, w }) => {
    if (side === 'front') return
    pierced(k, ring, dark, side === 'rear' ? [rearSash(2.2, 3.2), rearSash(5.4, 3.2), rearSash(8.6, 3.2), rearSash(3, 0.9, 1.6)] : [])
    if (side === 'rear') eavesGutter(k, [0, w], 5.2, 0.12)
  })
  stack(k, f, [5, 3.8], [6.4, 8.9], [0.7, 1], 'gault:#8b8068', [redPot, redPot], 2)
}
export default model
