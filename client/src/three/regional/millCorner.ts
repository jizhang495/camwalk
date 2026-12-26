import * as T from 'three'
import type { Feature, Vec2 } from '../../geo'
import { elevation, masonry, opening } from '../blocks/botolphMasonry'
import { foundationLevel } from '../foundations'
import { terrain, type Kit } from '../kit'
import { yawOf } from '../streetPlan'
import { walkHeight } from '../walkHeight'
import { bend, flatsRing, forecourt, grey, lobby, red, tables } from './millCornerPlan'
import {
  boxWindow,
  cornerWindow,
  dark,
  eavesWindow,
  low,
  metal,
  pale,
  pane,
  row,
  tiled,
  type Hole,
} from './millCornerParts'
import type { Frame } from './solidSpans'

// 31 Newnham Road, seven flats over a cafe by MCW Architects, on the site of India House.
// Three tile-hung houses with sharp gables stand on one glazed ground floor. Views used:
// https://cambridge2000.com/cambridge2000/html/2023/P5263196o.html (26 May 2023), and on
// Geograph 7418712 (27 February 2023), 7357623 (7 December 2022), 7272814 (4 September
// 2022), 7097621 (16 February 2022) and 7042391 (13 December 2021), all by John Sutton.
// The house is fitted to the mapped outline of its predecessor, so the rear is shorter than
// it was built. The windows to the yard and at the south end are estimates.
const rust = ['matte:#b0866b', 'matte:#9b735a', 'matte:#bd9377', 'matte:#a67b63', 'matte:#b18a73'],
  silver = ['matte:#9f978e', 'matte:#8e877f', 'matte:#a7a098', 'matte:#969089'],
  umber = ['matte:#95897a', 'matte:#82786b', 'matte:#9f9484', 'matte:#8a8072'],
  brick = 'stock:#8f8a88',
  clear = 'plateGlass:#a1b7be',
  frosted = 'glass:#93a3a4'

type House = {
  at: Frame
  u: Vec2
  v: Vec2
  /** Course of the eaves, and height of the ridge. */
  eave: number
  ridge: number
  tints: string[]
  seed: number
  /** Openings by wall, as metres from the middle and courses. */
  front?: Hole[]
  west?: Hole[]
  east?: Hole[]
  back?: Hole[]
  /** Openings in both slopes. */
  westRoof?: Hole[]
  eastRoof?: Hole[]
  /** Heights where a window takes the corner, for the metal edges. */
  breaks?: Record<string, Vec2>
  rear?: boolean
}
type Side = 'front' | 'west' | 'east' | 'back'
const width = (h: House) => h.u[1] - h.u[0],
  depth = (h: House) => h.v[1] - h.v[0],
  pitchOf = (h: House) => Math.atan2(h.ridge - row(h.eave), width(h) / 2)
/** Draw in the frame of one wall. x runs from left to right as seen from outside. */
function on(k: Kit, { at, u, v }: House, side: Side, paint: () => void) {
  const [a, b] = {
    front: [at(u[1], v[0]), at(u[0], v[0])],
    west: [at(u[0], v[0]), at(u[0], v[1])],
    east: [at(u[1], v[1]), at(u[1], v[0])],
    back: [at(u[0], v[1]), at(u[1], v[1])],
  }[side]
  k.at((a[0] + b[0]) / 2, 0, (a[1] + b[1]) / 2, yawOf(a, b), paint)
}
/** A box in the plan of one house. */
function block(k: Kit, at: Frame, [u0, u1]: Vec2, [v0, v1]: Vec2, [y0, y1]: Vec2, tint: string) {
  const c = at((u0 + u1) / 2, (v0 + v1) / 2)
  k.at(c[0], 0, c[1], yawOf(at(u1, v0), at(u0, v0)), () =>
    k.box(0, (y0 + y1) / 2, 0, u1 - u0, y1 - y0, v1 - v0, tint)
  )
}

function shell(k: Kit, h: House) {
  const w = width(h),
    d = depth(h),
    eave = row(h.eave),
    pitch = pitchOf(h),
    rise = h.ridge - low,
    slope = w / 2 / Math.cos(pitch)
  const gable: Vec2[] = [
    [-w / 2, 0],
    [w / 2, 0],
    [w / 2, eave - low],
    [0, rise],
    [-w / 2, eave - low],
  ]
  const wall: Vec2[] = [
    [-d / 2, 0],
    [d / 2, 0],
    [d / 2, eave - low],
    [-d / 2, eave - low],
  ]
  const roof: Vec2[] = [
    [-d / 2, 0],
    [d / 2, 0],
    [d / 2, slope],
    [-d / 2, slope],
  ]
  const sides: Side[] = ['front', 'west', 'east', ...(h.rear === false ? [] : (['back'] as const))]
  sides.forEach((side, i) =>
    on(k, h, side, () => {
      const end = side === 'front' || side === 'back',
        l = end ? w : d
      tiled(k, {}, end ? gable : wall, h.tints, h.seed + i, h[side])
      // A metal drip under the lowest course, and metal edges at the corners.
      k.box(0, low - 0.035, 0.015, l + 0.17, 0.11, 0.14, pale)
      if (end) {
        for (const s of [-1, 1]) {
          const gap = h.breaks?.[side + (s < 0 ? 'Left' : 'Right')]
          for (const [a, b] of gap ? [[low, row(gap[0])], [row(gap[1]), eave]] : [[low, eave]]) // prettier-ignore
            if (b > a + 0.02) k.box((s * w) / 2, (a + b) / 2, 0.005, 0.075, b - a, 0.075, metal)
          k.box(
            (s * w) / 4,
            (eave + h.ridge) / 2 + 0.005,
            -0.03,
            slope + 0.05,
            0.1,
            0.17,
            metal,
            0,
            0,
            -s * pitch
          )
        }
        return
      }
      tiled(k, { y: eave, pitch }, roof, h.tints, h.seed + i + 5, side === 'west' ? h.westRoof : h.eastRoof)
    })
  )
  const [a, b] = [h.at((h.u[0] + h.u[1]) / 2, h.v[0]), h.at((h.u[0] + h.u[1]) / 2, h.v[1])]
  k.rod(a[0], h.ridge + 0.03, a[1], b[0], h.ridge + 0.03, b[1], 0.055, metal, 6)
  // Soffit over the glazed ground floor.
  const [p, q, r, s] = [
    [h.u[0], h.v[0]],
    [h.u[1], h.v[0]],
    [h.u[1], h.v[1]],
    [h.u[0], h.v[1]],
  ].map(([u, v]): [number, number, number] => {
    const [x, z] = h.at(u, v)
    return [x, low - 0.02, z]
  })
  k.tri(p, q, r, '#b9b4ae')
  k.tri(p, r, s, '#b9b4ae')
}

const redHouse: House = {
  at: red,
  u: [-0.25, 6.35],
  v: [-0.35, 9.2],
  eave: 19,
  ridge: 10.6,
  tints: rust,
  seed: 1,
  breaks: { frontLeft: [11, 17], frontRight: [4, 11] },
}
const northHouse: House = {
  at: grey,
  u: [-6.35, 0.25],
  v: [-0.45, 6.4],
  eave: 10,
  ridge: 8,
  tints: silver,
  seed: 21,
  breaks: { frontLeft: [1, 9] },
  rear: false,
}
const eastHouse: House = {
  at: grey,
  u: [-5.75, 0.25],
  v: [6.4, 18.47],
  eave: 17,
  ridge: 10.1,
  tints: umber,
  seed: 41,
  breaks: { frontLeft: [11, 16] },
}

function theRedHouse(k: Kit) {
  const h = redHouse,
    [w, d] = [width(h), depth(h)],
    pitch = pitchOf(h),
    eave = row(h.eave),
    // The windows in the eaves take six courses of the slope.
    head = eave + 6 * 0.265 * Math.sin(pitch)
  const high: Hole = [0.09, 1.51, 16, 21],
    slim: Hole = [-2.05, -1.33, 4, 11],
    small: Hole = [-d / 2 + 3.35, -d / 2 + 3.95, 7, 9],
    tall: Hole = [d / 2 - 2.3, d / 2 - 0.65, 1, 10]
  const westEaves: Vec2 = [-d / 2 + 1.75, -d / 2 + 3],
    eastEaves: Vec2 = [d / 2 - 4.7, d / 2 - 3.5]
  shell(k, {
    ...h,
    front: [high, slim, [-w / 2, -w / 2 + 1.25, 11, 17], [w / 2 - 1.72, w / 2, 4, 11]],
    west: [[-d / 2, -d / 2 + 1.25, 4, 11], [...westEaves, 16, 19], small],
    east: [[d / 2 - 1.3, d / 2, 11, 17], tall, [...eastEaves, 16, 19]],
    westRoof: [[...westEaves, 0, 6]],
    eastRoof: [[...eastEaves, 0, 6]],
  })
  on(k, h, 'front', () => {
    boxWindow(k, high, { blinds: true })
    boxWindow(k, slim, { blinds: true })
    cornerWindow(k, w, -1, [11, 17], 1.25, 1.3, { blinds: true })
    cornerWindow(k, w, 1, [4, 11], 1.72, 1.25, { blinds: true })
  })
  on(k, h, 'west', () => {
    boxWindow(k, small)
    eavesWindow(k, [...westEaves, 16], eave, head, pitch)
  })
  on(k, h, 'east', () => {
    boxWindow(k, tall, { split: true })
    eavesWindow(k, [...eastEaves, 16], eave, head, pitch)
  })
  // Brick stair tower at the rear of the road side, with a metal chimney.
  block(k, red, [-0.45, 2.15], [6.3, 9.3], [2.9, 9.75], brick)
  block(k, red, [-0.5, 2.2], [6.25, 9.35], [9.75, 9.84], metal)
  chimney(k, red(0.75, 8.1), yawOf(red(1, 0), red(0, 0)), 9.8, 11.95)
}
function chimney(k: Kit, [x, z]: Vec2, yaw: number, from: number, to: number) {
  k.at(x, 0, z, yaw, () => {
    k.box(0, (from + to) / 2, 0, 0.78, to - from, 0.78, pale)
    k.box(0, to + 0.03, 0, 0.7, 0.08, 0.7, dark)
    k.box(0, to + 0.09, 0, 0.84, 0.05, 0.84, metal)
    // Folded seams of the cladding.
    for (const s of [-1, 1]) {
      k.box(s * 0.13, (from + to) / 2, 0, 0.02, to - from - 0.02, 0.81, metal)
      k.box(0, (from + to) / 2, s * 0.13, 0.81, to - from - 0.02, 0.02, metal)
    }
  })
}

function theNorthHouse(k: Kit) {
  const h = northHouse,
    [w, d] = [width(h), depth(h)]
  const window: Hole = [0.4, 1.75, 4, 10],
    small: Hole = [d / 2 - 4.7, d / 2 - 3.8, 3, 7]
  shell(k, {
    ...h,
    front: [window, [-w / 2, -w / 2 + 0.95, 1, 9]],
    east: [[d / 2 - 1.5, d / 2, 1, 9], small],
  })
  on(k, h, 'front', () => {
    boxWindow(k, window, { deep: 0.26 })
    cornerWindow(k, w, -1, [1, 9], 0.95, 1.5)
  })
  on(k, h, 'east', () => boxWindow(k, small))
}

function theEastHouse(k: Kit) {
  const h = eastHouse,
    [w, d] = [width(h), depth(h)],
    e = d / 2
  const lane: Hole[] = [
    [e - 2.65, e - 0.75, 1, 8],
    [e - 4.55, e - 3.95, 9, 15],
    [e - 6.7, e - 6.15, 10, 15],
    [e - 6.5, e - 5.8, 3, 6],
    [e - 9.8, e - 8.2, 1, 8],
    [e - 9.4, e - 8.3, 10, 15],
  ]
  const yard: Hole[] = [
      [0.4, 1.6, 9, 15],
      [2.6, 3.8, 3, 9],
    ],
    south: Hole[] = [
      [-1.7, -0.5, 10, 15],
      [0.6, 1.9, 2, 8],
    ]
  shell(k, {
    ...h,
    front: [[-w / 2, -w / 2 + 1.2, 11, 16]],
    east: [[e - 1.5, e, 11, 16], ...lane],
    west: yard,
    back: south,
  })
  on(k, h, 'front', () => cornerWindow(k, w, -1, [11, 16], 1.2, 1.5))
  on(k, h, 'east', () => lane.forEach((hole, i) => boxWindow(k, hole, { split: i === 0 || i === 4 })))
  on(k, h, 'west', () => yard.forEach((hole) => boxWindow(k, hole)))
  on(k, h, 'back', () => south.forEach((hole) => boxWindow(k, hole)))
  chimney(k, grey(-2.75, 14.2), yawOf(grey(1, 0), grey(0, 0)), 9.4, 11.5)
}

/** Metal-clad links between the houses, on the first and second floors. */
function links(k: Kit) {
  const [a, b, back] = [grey(-6.35, 1), red(6.35, 1.7), red(6.35, 3.95)],
    top = row(9.6)
  k.at((a[0] + b[0]) / 2, 0, (a[1] + b[1]) / 2, yawOf(a, b), () => {
    const w = Math.hypot(b[0] - a[0], b[1] - a[1])
    k.box(0, (low + top) / 2, -0.05, w + 0.1, top - low, 0.1, pale)
    for (let i = 1; i < 5; i++) k.box((i / 5 - 0.5) * w, (low + top) / 2, 0.01, 0.025, top - low, 0.05, metal)
    k.box(0, top + 0.02, -0.02, w + 0.1, 0.09, 0.2, metal)
  })
  const up = ([x, z]: Vec2): [number, number, number] => [x, top, z]
  k.tri(up(a), up(b), up(back), 'matte:#75787b')
  // The second-floor box stands on the roof of the north house and lights the landing.
  block(k, grey, [-4.7, -1.9], [4.7, 6.5], [5.2, 8.85], metal)
  block(k, grey, [-4.8, -1.8], [4.6, 6.5], [8.85, 8.95], pale)
  const h: House = { ...northHouse, u: [-4.7, -1.9], v: [4.7, 6.5] }
  on(k, h, 'front', () => {
    k.box(-0.2, 7.85, 0.012, 2.1, 1.6, 0.03, dark)
    k.box(-0.2, 7.85, 0.02, 1.96, 1.46, 0.03, pane)
  })
}

type Part = ['post' | 'slim' | 'glass' | 'bar' | 'door' | 'frost' | 'brick', number]
const floor = 0.12,
  headroom = 2.86
/** Shop glazing between slim posts. Widths are scaled to fill the wall. */
function glazing(k: Kit, site: Feature, a: Vec2, b: Vec2, parts: Part[]) {
  elevation(k, site, a, b, (w, base, grade) => {
    const scale = w / parts.reduce((s, p) => s + p[1], 0),
      mid = (floor + headroom) / 2,
      high = headroom - floor
    let x = -w / 2
    parts.forEach(([kind, share], i) => {
      const l = share * scale,
        c = x + l / 2
      x += l
      if (kind === 'post' || kind === 'slim') {
        k.box(c, mid, -0.06, l, high, 0.16, pale)
        if (kind === 'slim') return
        k.box(c, 1.95, 0.065, 0.09, 0.17, 0.09, dark)
        // A folded seam down the panel.
        k.box(c + l * 0.32, mid, 0.022, 0.012, high - 0.02, 0.012, metal)
      } else if (kind === 'bar') k.box(c, mid, -0.05, l, high, 0.1, metal)
      else if (kind === 'brick') masonryPart(k, c, l, base)
      else if (kind === 'door') {
        const foot = grade(c) + 0.03,
          tall = 2.35
        k.box(c, (foot + tall) / 2, -0.06, l - 0.12, tall - foot, 0.012, clear)
        k.box(c, (tall + headroom) / 2 + 0.03, -0.06, l - 0.08, headroom - tall - 0.06, 0.012, clear)
        for (const s of [-1, 1]) {
          k.box(c + s * (l / 2 - 0.05), (foot + headroom) / 2, -0.06, 0.1, headroom - foot, 0.13, dark)
          k.rod(
            c - l / 2 + 0.2,
            1.2 + s * 0.42,
            -0.03,
            c - l / 2 + 0.2,
            1.2 + s * 0.42,
            0.06,
            0.013,
            'metal:#d2d4d5',
            6
          )
        }
        for (const y of [foot + 0.05, tall]) k.box(c, y, -0.06, l - 0.2, 0.09, 0.1, dark)
        k.rod(c - l / 2 + 0.2, 0.76, 0.06, c - l / 2 + 0.2, 1.64, 0.06, 0.018, 'metal:#d2d4d5', 8)
        k.box(c, foot - 0.045, -0.02, l, 0.09, 0.24, 'stone:#9b958d')
      } else {
        const frost = kind === 'frost'
        k.box(c, mid, -0.07, l, high, 0.012, frost ? frosted : clear)
        for (const y of [floor + 0.03, headroom - 0.04]) k.box(c, y, -0.06, l, 0.07, 0.09, metal)
        if (frost && i % 4 === 1) k.box(c + l * 0.3, 1.15, -0.05, 0.03, 0.4, 0.05, 'metal:#d2d4d5')
      }
      if (kind !== 'door' && kind !== 'brick')
        k.box(c, (floor + base) / 2, -0.05, l + 0.004, floor - base, 0.15, brick)
    })
    k.box(0, (headroom + low) / 2, -0.07, w, low - headroom, 0.13, dark)
  })
}
/** The dark brick rear of the ground floor towards the mill, with one window and two doors. */
function masonryPart(k: Kit, c: number, l: number, base: number) {
  const window = opening(l / 2 - 1.7, 1.25, 0.85, 2.2, 0.14),
    doors = [-l / 2 + 1.6, -0.4].map((x) => opening(x, 1.05, base, 2.2, 0.12))
  k.at(c, 0, 0, 0, () => {
    masonry(k, l, base, low, brick, [window, ...doors], '#5c534e')
    k.box(window.x, 1.525, -0.13, 1.25, 1.35, 0.012, pane)
    for (const s of [-1, 1]) {
      k.box(window.x + s * 0.6, 1.525, -0.1, 0.05, 1.35, 0.07, pale)
      k.box(window.x, 1.525 + s * 0.65, -0.1, 1.15, 0.05, 0.07, pale)
    }
    for (const o of doors) {
      k.box(o.x, (o.head + base) / 2, -0.1, o.w, o.head - base, 0.04, pale)
      k.box(o.x - 0.38, 1.05, -0.06, 0.03, 0.22, 0.05, dark)
    }
  })
}

function groundFloor(k: Kit, site: Feature) {
  const [corner, , inner, north, rear, yard, notch, party, end, joint, wing] = flatsRing
  glazing(k, site, bend, corner, [
    ['slim', 0.14],
    ['glass', 0.93],
    ['bar', 0.06],
    ['glass', 0.93],
    ['post', 0.42],
    ['glass', 0.2],
    ['slim', 0.2],
    ['glass', 0.2],
    ['post', 0.34],
    ['door', 1.02],
    ['post', 0.36],
  ])
  glazing(k, site, inner, bend, [
    ['slim', 0.12],
    ['glass', 0.85],
    ['bar', 0.06],
    ['glass', 0.85],
    ['post', 0.3],
    ['glass', 0.78],
    ['slim', 0.08],
  ])
  glazing(k, site, north, inner, [
    ['post', 0.32],
    ['glass', 1.05],
    ['post', 0.32],
    ['glass', 0.9],
    ['bar', 0.06],
    ['glass', 0.9],
    ['post', 0.3],
    ['glass', 0.95],
    ['slim', 0.1],
  ])
  glazing(k, site, rear, north, [
    ['brick', 12.1],
    ['slim', 0.12],
    ['frost', 1],
    ['bar', 0.05],
    ['frost', 1],
    ['post', 0.3],
    ['frost', 1],
    ['bar', 0.05],
    ['frost', 1],
    ['post', 0.3],
    ['frost', 1.25],
    ['slim', 0.32],
  ])
  for (const [a, b] of [
    [yard, rear],
    [notch, yard],
    [party, notch],
    [end, party],
    [joint, end],
  ])
    elevation(k, site, a, b, (w, base) => masonry(k, w, base, low, brick))
  // Pavement corner beside the lobby, and the lobby itself.
  const door = red(lobby.left, lobby.front),
    jamb = red(lobby.right, lobby.front)
  glazing(k, site, corner, door, [
    ['slim', 0.5],
    ['post', 1.3],
    ['slim', 0.7],
  ])
  glazing(k, site, door, jamb, [
    ['door', 1.02],
    ['bar', 0.07],
    ['glass', 1.62],
    ['slim', 0.5],
  ])
  glazing(k, site, jamb, wing, [['slim', 1]])
  block(
    k,
    red,
    [lobby.right - 0.08, -0.27],
    [lobby.front - 0.12, lobby.back + 0.05],
    [low - 0.04, low + 0.16],
    pale
  )

  // Floor and flat roof over the whole plan. Most of it lies under the houses.
  const contour = flatsRing.map(([x, z]) => new T.Vector2(x, z))
  for (const tri of T.ShapeUtils.triangulateShape(contour, []))
    for (const [y, tint] of [
      [0.1, 'flags:#8f897f'],
      [low + 0.005, 'matte:#75787b'],
    ] as const) {
      const [a, b, c] = tri.map((i): [number, number, number] => [flatsRing[i][0], y, flatsRing[i][1]])
      k.tri(a, c, b, tint)
    }
}

/** What shows behind the clear glass: a plain cafe without a name, and the stair to the flats. */
function rooms(k: Kit) {
  const wall = (a: Vec2, b: Vec2, tint: string) =>
    k.at((a[0] + b[0]) / 2, 0, (a[1] + b[1]) / 2, yawOf(a, b), () =>
      k.box(0, 1.48, -0.05, Math.hypot(b[0] - a[0], b[1] - a[1]) + 0.06, 2.9, 0.08, tint)
    )
  const back: Vec2[] = [red(1.45, 2.55), red(1.45, 5), grey(-3.2, 5.9), grey(-0.2, 5.9)]
  wall(back[1], back[0], '#8d857a')
  wall(back[2], back[1], '#6f675d')
  wall(back[3], back[2], '#8d857a')
  // Counter with a dark top, shelves behind it and three lamps over it.
  block(k, red, [3.2, 5.6], [3.6, 4.2], [0.03, 1.02], 'matte:#8d6f52')
  block(k, red, [3.12, 5.68], [3.54, 4.26], [1.02, 1.07], '#38352f')
  for (const y of [1.5, 1.9, 2.3]) block(k, red, [2.4, 4.4], [4.95, 5.2], [y, y + 0.04], 'matte:#8d6f52')
  for (const u of [3.5, 4.4, 5.3]) {
    const [x, z] = red(u, 3.9)
    k.rod(x, 2.9, z, x, 2.15, z, 0.01, dark, 5)
    k.cyl(x, 2.07, z, 0.05, 0.15, 0.17, dark, 10)
    k.cyl(x, 1.98, z, 0.1, 0.1, 0.02, '!#ffe2b0', 10)
  }
  for (const [x, z] of [
    red(2.3, 1.5),
    red(4.9, 1.5),
    grey(-5, 2),
    grey(-3.2, 1.6),
    grey(-1.4, 2.2),
    grey(-2.6, 4),
  ]) {
    k.box(x, 0.74, z, 0.62, 0.04, 0.62, 'matte:#a5855f')
    k.cyl(x, 0.38, z, 0.03, 0.03, 0.7, dark, 6)
    for (const s of [-1, 1]) {
      k.box(x + s * 0.55, 0.45, z, 0.36, 0.04, 0.36, 'matte:#8d6f52')
      k.box(x + s * 0.72, 0.66, z, 0.03, 0.4, 0.34, 'matte:#8d6f52')
      k.cyl(x + s * 0.55, 0.23, z, 0.03, 0.14, 0.42, dark, 6)
    }
  }
  // Stair hall: white walls, dark treads and a round mirror.
  const hall = '#b5b0a7'
  wall(red(1.3, 2.5), red(1.3, 6.4), hall)
  wall(red(1.3, 6.4), red(-0.2, 6.4), hall)
  wall(red(-0.2, 6.4), red(-0.2, lobby.back), hall)
  wall(red(-0.2, lobby.back - 0.08), red(lobby.right, lobby.back - 0.08), hall)
  for (let i = 0; i < 10; i++) {
    const v = 3.7 + i * 0.26
    block(k, red, [0.05, 1.2], [v, v + 0.29], [0.03, 0.2 + i * 0.18], '#4d4a48')
    block(k, red, [0.05, 1.2], [v - 0.02, v + 0.27], [0.2 + i * 0.18, 0.225 + i * 0.18], '#6c6864')
  }
  const [mx, mz] = red(-1, lobby.back - 0.2)
  k.at(mx, 1.6, mz, yawOf(red(1, 0), red(0, 0)), () => {
    k.cyl(0, 0, 0, 0.44, 0.44, 0.03, dark, 24, Math.PI / 2)
    k.cyl(0, 0, 0.015, 0.39, 0.39, 0.03, 'glass:#7d8c91', 24, Math.PI / 2)
  })
}

/** Folding tables and white metal chairs on the pavement, May 2023. */
function pavement(k: Kit, site: Feature) {
  if (k.scope === 'building') return
  // Block paving between the walls, the pavement and the lane to the mill. It runs on under the floor.
  terrain(k, () => k.convexGround(forecourt, 0.005, 'setts:#c2b8aa'))
  const level = foundationLevel(site)
  for (const { at, yaw } of tables)
    k.at(at[0], walkHeight(...at) - level, at[1], yaw, () => {
      k.cyl(0, 0.72, 0, 0.29, 0.29, 0.03, 'metal:#c3c6c7', 16)
      k.cyl(0, 0.37, 0, 0.025, 0.025, 0.7, dark, 6)
      k.cyl(0, 0.02, 0, 0.05, 0.2, 0.035, dark, 10)
      for (const s of [-1, 1]) {
        const x = s * 0.53
        k.box(x, 0.45, 0, 0.35, 0.03, 0.35, '#e8e8e4')
        for (const u of [-1, 1])
          for (const v of [-1, 1])
            k.rod(x + u * 0.14, 0.44, v * 0.14, x + u * 0.19, 0, v * 0.19, 0.014, '#dcdcd8', 5)
        for (const v of [-0.15, 0, 0.15])
          k.box(x + s * 0.19, 0.65, v, 0.02, 0.4, v ? 0.03 : 0.09, '#e8e8e4', 0, 0, -s * 0.12)
        k.box(x + s * 0.212, 0.85, 0, 0.03, 0.05, 0.36, '#e8e8e4', 0, 0, -s * 0.12)
      }
    })
}

export function millCornerFlats(k: Kit, site: Feature) {
  groundFloor(k, site)
  rooms(k)
  theRedHouse(k)
  theNorthHouse(k)
  theEastHouse(k)
  links(k)
  pavement(k, site)
}
