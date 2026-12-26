import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import {
  black,
  coat,
  flat,
  on,
  roof,
  rooflight,
  splay,
  stack,
  wall,
  white,
  type Light,
  type Look,
  type Point,
} from './defrevilleParts'
import {
  battlements,
  doorway,
  dormer,
  facedBay,
  fallingWall,
  hood,
  ridgeCrest,
  solar,
  steps,
} from './hamiltonParts'
import { garden, stoneBay, terraceBacks, whiteBays } from './hamiltonPlan'
import { downpipe } from './tenisonMasonry'

// Nos. 78 to 84 Chesterton Road, four tall houses of soot-stained gault brick
// from the 1870s. Doors lie in pairs, 78 beside 80 and 82 beside 84, with round
// painted hoods, a canted bay with battlements and two sashes over it. Read from
// the agents' photographs of 78 (January 2022) and 82 (2021):
// https://www.rightmove.co.uk/properties/110437595
// https://www.rightmove.co.uk/properties/97893932
// The back follows the height survey of 2022 and a guest's picture of the hotel
// garden, which shows 78 and part of 80.
export const floor = 0.95
const eaves = 8.45,
  ridge = 12.5,
  middle = 5.2,
  { rear, wings } = terraceBacks
const pitch = (ridge - eaves) / middle
const buff = '#cdb98f'
const brick = coat('gault:#b9ac8b'),
  slate = coat('slate:#5d5956')
export const party = { left: 16.2, stone: 23.7, plum: 31, blue: 38.2, right: 45.4 }

type House = {
  from: number
  to: number
  /** The door stands at the left (1) or right (-1) end. */
  side: 1 | -1
  trim: string
  door: string
  number?: string
  /** The stone bay of 84 rises through both floors. */
  tall?: boolean
}
const houses: House[] = [
  { from: party.left, to: party.stone, side: -1, trim: buff, door: '#1f3f93', tall: true },
  { from: party.stone, to: party.plum, side: 1, trim: white, door: '#3b2230' },
  { from: party.plum, to: party.blue, side: -1, trim: white, door: '#2b5f9b', number: '80' },
  { from: party.blue, to: party.right, side: 1, trim: white, door: '#1c5b3a', number: '78' },
]

function front(k: Kit, h: House) {
  const w = h.to - h.from
  const at = (l: number) => (h.side > 0 ? l : w - l)
  const look: Look = { brick, red: flat(h.trim), stone: h.trim }
  const sash = (l: number, wide: number, low: number, top: number, rise = 0.13): Light => ({
    x: at(l),
    w: wide,
    low,
    top,
    rise,
    head: 'none',
    deep: 0.12,
  })
  const door: Light = { ...sash(0.92, 0.98, floor, 3.7, 0.49), panes: 'open', deep: 0.2 }
  const { half, front: face, out, at: bays } = h.tall ? stoneBay : whiteBays
  const bay = bays.find((u) => u > h.from && u < h.to)! - h.from
  const lights: Light[] = [door, sash(0.95, 1.07, 5.25, 7.25)]
  if (!h.tall) {
    lights.push({ ...sash(2.56, 0.46, 5.6, 6.7), head: 'none', rise: 0 })
    for (const s of [-1, 1]) lights.push(sash(4.55 + s * 0.6, 0.98, 5.25, 7.35, 0.15))
  }
  wall(k, [h.from, 0], [h.to, 0], eaves, look, {
    lights,
    more: () => {
      doorway(
        k,
        { x: door.x, w: door.w, sill: floor, head: door.top },
        { hood: h.trim, door: h.door, number: h.number, trim: h.tall ? '#e6e2d6' : white }
      )
      hood(k, { x: at(0.95), w: 1.07, head: 7.25 }, h.trim)
      if (h.tall) {
        // Two storeys of smooth stone, then a gabled dormer which stands on the wall.
        const line = splay(bay, half, face, out)
        facedBay(k, {
          line,
          tint: buff,
          foot: brick,
          from: 1.45,
          top: 7.55,
          cellar: [0.02, 0.72],
          pair: true,
          floors: [
            { low: 1.74, top: 3.72, rise: 0.2 },
            { low: 4.95, top: 6.95, rise: 0.2 },
          ],
        })
        battlements(k, line, 7.55, 0.3, buff)
      } else {
        // The red head and sill of the small window over the hall.
        k.box(at(2.56), 6.78, 0.012, 0.66, 0.14, 0.05, '#8d5a45')
        const line = splay(bay, half, face, out)
        facedBay(k, {
          line,
          tint: white,
          foot: h.number === '78' ? flat('#e4e0d5') : brick,
          from: 1.45,
          top: 4.1,
          cellar: [0.02, 0.76],
          floors: [{ low: 1.74, top: 3.72, rise: 0.16 }],
        })
        battlements(k, line, 4.1, 0.38, white)
        for (const s of [-1, 1])
          hood(k, { x: at(4.55 + s * 0.6), w: 0.98, head: 7.35, rise: 0.15 }, white, [
            s * h.side < 0 ? 1 : 0,
            s * h.side > 0 ? 1 : 0,
          ])
        k.box(at(4.55), 6.3, 0.02, 0.22, 2.1, 0.08, white)
        k.box(at(4.55), 5.2, 0.03, 2.42, 0.1, 0.18, white)
      }
      // Two brick courses under the gutter.
      k.box(w / 2, eaves - 0.36, 0.025, w, 0.08, 0.08, brick.tint)
      k.box(w / 2, eaves - 0.16, 0.05, w, 0.16, 0.13, brick.tint)
      // Steps with an iron rail on the open side.
      const x = at(0.92)
      steps(k, x, 1.46, floor, 0.42, 5, h.side > 0 ? '#c0b69e' : '#8d8577')
      const run: Vec2[] = [
        [at(1.62), 0.1],
        [at(1.62), 0.42],
      ]
      for (const [p, q] of run) k.box(p, floor + 0.42, q, 0.035, 0.86, 0.035, black)
      k.rod(at(1.62), floor + 0.84, 0.08, at(1.62), floor + 0.84, 0.44, 0.022, black, 6)
      k.rod(at(1.62), floor + 0.84, 0.42, at(1.62), 0.86, 1.6, 0.022, black, 6)
      for (let i = 0; i < 5; i++) {
        const t = i / 4
        k.box(at(1.62), 0.44 + (1 - t) * (floor - 0.02), 0.52 + t * 1.08, 0.022, 0.84, 0.022, black)
      }
    },
  })
}

/** Yards and rear wings: brick walls with plain sashes, then a slated roof. */
export function wing(
  k: Kit,
  about: {
    u: Vec2
    v: Vec2
    eaves: number | Vec2
    ridge: number
    brick: ReturnType<typeof coat>
    cover: ReturnType<typeof coat>
    /** Windows in the end wall and along both sides: distance, width, sill and head. */
    end?: [number, number, number, number][]
    left?: [number, number, number, number][]
    right?: [number, number, number, number][]
    board?: string
  }
) {
  const { u, v, eaves: e, ridge: top, end = [], left = [], right = [] } = about
  const [a, b] = Array.isArray(e) ? e : [e, e]
  const look: Look = { brick: about.brick, red: about.brick, stone: '#c9bda2' }
  const lights = (list: [number, number, number, number][]) =>
    list.map(([x, w, low, high]): Light => ({ x, w, low, top: high, head: 'brick' }))
  wall(k, [u[1], v[0]], [u[1], v[1]], b, look, { lights: lights(right) })
  const w = u[1] - u[0]
  wall(
    k,
    [u[1], v[1]],
    [u[0], v[1]],
    [
      [0, b],
      [w / 2, top],
      [w, a],
    ],
    look,
    { lights: lights(end) }
  )
  wall(k, [u[0], v[1]], [u[0], v[0]], a, look, { lights: lights(left) })
  roof(k, {
    u,
    v,
    along: 'v',
    eaves: [a, b],
    ridge: top,
    ends: ['plain', 'gable'],
    verge: 0.1,
    over: 0.18,
    cover: about.cover,
    board: about.board ?? '#5a5751',
  })
}

function backs(k: Kit) {
  const look: Look = { brick, red: brick, stone: '#c9bda2' }
  const { left, right } = party
  const total = right - left
  const x = (u: number) => right - u
  const window = (u: number, w: number, low: number, top: number): Light => ({
    x: x(u),
    w,
    low,
    top,
    head: 'brick',
    panes: [1, 1],
  })
  wall(k, [right, rear], [left, rear], eaves, look, {
    lights: [
      window(44.1, 1.1, 4.9, 6.9),
      { ...window(44.2, 1.15, 1.8, 3.35), rise: 0.1 },
      window(33.2, 1, 4.9, 6.8),
      window(32.6, 1.3, 1.5, 3.3),
      window(28.9, 1.05, 4.9, 6.8),
      window(29.4, 1.3, 1.5, 3.3),
      window(18.3, 1.05, 4.9, 6.8),
      window(18.5, 1.3, 1.5, 3.3),
    ],
    more: () => {
      k.box(total / 2, eaves - 0.16, 0.05, total, 0.16, 0.13, brick.tint)
      downpipe(k, 2.75, eaves - 0.1, 0)
      downpipe(k, 14.2, eaves - 0.1, 0)
    },
  })
  const about = { brick: coat('gault:#a8987a'), cover: slate }
  // The wing which 78 and 80 share, and its lower end.
  wing(k, {
    ...about,
    ...wings.shared,
    eaves: 5.9,
    ridge: 8,
    end: [[2.2, 0.95, 4, 5.6]],
    right: [
      [1.6, 0.8, 4.2, 5.4],
      [2.2, 0.95, 1.2, 2.7],
      [4.6, 0.8, 4.2, 5.4],
    ],
    left: [[3, 0.95, 4, 5.4]],
  })
  wing(k, {
    ...about,
    ...wings.sharedEnd,
    eaves: 4.9,
    ridge: 6.3,
    end: [[1.9, 0.95, 3.2, 4.6]],
    right: [[1.6, 0.95, 1, 2.4]],
  })
  // 82 and 84.
  wing(k, {
    ...about,
    ...wings[82],
    eaves: 5.9,
    ridge: 7.3,
    end: [[2.1, 1, 3.8, 5.4]],
    right: [
      [2.2, 0.85, 4.1, 5.4],
      [6.2, 0.85, 4.1, 5.4],
      [3.4, 1.1, 1, 2.6],
    ],
  })
  wing(k, {
    ...about,
    ...wings[84],
    eaves: 5.7,
    ridge: 6.5,
    end: [[1.4, 0.9, 3.9, 5.3]],
  })
  wing(k, {
    ...about,
    ...wings['84End'],
    eaves: 2.4,
    ridge: 3.1,
    end: [[1.4, 0.8, 0.9, 2]],
    left: [[3.2, 1.1, 0.9, 2]],
  })
}

function roofs(k: Kit) {
  const { left, right } = party
  roof(k, {
    u: [left, right],
    v: [0, rear],
    along: 'u',
    at: middle,
    eaves: [eaves, ridge - pitch * (rear - middle)],
    ridge,
    ends: ['plain', 'plain'],
    over: 0.2,
    cover: slate,
    board: '#6b675f',
  })
  ridgeCrest(k, [left, ridge + 0.03, -middle], [right, ridge + 0.03, -middle], '#4d4a47')
  // Party gables, seen over the lower roof of the hotel and beside No. 86.
  const gable: Vec2[] = [
    [0, eaves],
    [middle, ridge],
    [rear, eaves],
  ]
  const look: Look = { brick, red: brick, stone: '#c9bda2' }
  wall(k, [right, 0], [right, rear], gable, look, { base: 0 })
  wall(k, [left, rear], [left, 0], gable.map(([x, y]): Vec2 => [rear - x, y]).reverse(), look, { base: 0 })
  const y = (v: number) => eaves + pitch * v
  const back = (h: number) => (h - eaves) / pitch
  for (const h of houses) {
    const at = (l: number) => h.from + (h.side > 0 ? l : h.to - h.from - l)
    const about = { cover: slate, cheek: coat('slate:#6a6765'), fancy: true, foot: 9.2 }
    if (h.tall)
      dormer(k, {
        ...about,
        foot: 8.3,
        u: at(4.95),
        v: 0.05,
        w: 2.1,
        eaves: 9.9,
        apex: 11.4,
        back: back(11.4) + 0.05,
        low: 8.55,
        top: 9.75,
      })
    else
      dormer(k, {
        ...about,
        u: at(4.2),
        v: 1.25,
        w: 1.42,
        eaves: 10.72,
        apex: 11.52,
        back: back(11.52) + 0.05,
        low: 9.62,
        top: 10.6,
      })
    rooflight(k, at(1.6), y(3.1) + 0.04, 3.1, 0, Math.atan(pitch), 0.5, 0.7)
    // White soil pipe through the slates.
    k.cyl(at(2.4), y(1.6) + 0.4, -1.6, 0.05, 0.06, 0.85, '#dad8d1', 6)
    downpipe2(k, h.side > 0 ? h.from + 1.72 : h.to - 1.72)
  }
  // The garden side has panels and a dormer on 78 and 80.
  const slopeAt =
    (u0: number, u1: number, v0: number, v1: number) =>
    (s: number, t: number): Point => {
      const v = v0 + (v1 - v0) * t
      return [u1 + (u0 - u1) * s, ridge - pitch * (v - middle) + 0.07, -v]
    }
  dormer(k, {
    turn: 2,
    u: 42.5,
    v: rear - 1.5,
    w: 1.4,
    foot: 9.2,
    eaves: 10.7,
    apex: 11.5,
    back: rear - 1.5 + (rear - 1.5 - middle) - (ridge - 11.5) / pitch + 0.02,
    low: 9.55,
    top: 10.55,
    cover: slate,
    cheek: coat('slate:#6a6765'),
  })
  solar(k, slopeAt(43.3, 45, rear - 1.2, middle + 1.2), 2, 3)
  solar(k, slopeAt(38.6, 41.6, rear - 1.2, middle + 0.9), 3, 3)
  for (const u of [37.2, 36.1])
    rooflight(k, u, ridge - pitch * 2.4 + 0.04, middle + 2.4, Math.PI, Math.atan(pitch), 0.75, 1.1)
  // Stacks on the party walls carry two rows of buff pots.
  const about = {
    brick: coat('gault:#a59676'),
    tint: '#cbb189',
    rows: 2,
    high: 0.72,
    flare: 0.2,
    bands: [13],
  }
  stack(k, { ...about, u: [right - 0.4, right + 0.35], v: [4.4, 6], foot: 11.2, top: 14, pots: 6 })
  stack(k, { ...about, u: [party.plum - 0.6, party.plum + 0.6], v: [4.6, 6.4], foot: 11.2, top: 14.1, pots: 6 })
  stack(k, { ...about, u: [left - 0.5, left + 0.35], v: [4, 6.6], foot: 11.2, top: 14.1, pots: 6 })
}
/** Black rainwater pipe down the front, between a door and its bay. */
function downpipe2(k: Kit, u: number) {
  on(k, [u, 0], [u + 1, 0], () => downpipe(k, 0, eaves - 0.12, 0, black, 0.08))
}

/** Falling walls between the two paths of each pair, and the pier at the street. */
function paths(k: Kit) {
  const stone = '#b9ac90'
  for (const u of [23.7, 38.2]) {
    fallingWall(k, u, [-0.02, -2.4], [1.75, 1.25], brick, stone)
    fallingWall(k, u, [-2.4, garden + 0.2], [1.25, 1.05], brick, stone)
    k.box(u, 0.58, -garden - 0.05, 0.4, 1.5, 0.44, brick.tint)
    k.box(u, 1.36, -garden - 0.05, 0.5, 0.12, 0.54, stone)
  }
}

export function terraceHouses(k: Kit) {
  for (const h of houses) front(k, h)
  roofs(k)
  backs(k)
  paths(k)
}
