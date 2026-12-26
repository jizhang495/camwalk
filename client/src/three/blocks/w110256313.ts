import type { Vec2 } from '../../geo'
import { terrain, type Kit } from '../kit'
import {
  coat,
  ground,
  on,
  pot,
  roof,
  slope,
  stack,
  wall,
  type Light,
  type Look,
  type Point,
} from '../regional/defrevilleParts'
import { downpipe, leaves } from '../regional/tenisonMasonry'
import {
  black,
  flashing,
  glazing,
  hangingBasket,
  lowRange,
  onFront,
  railings,
  scallops,
  threshold,
  uncial,
  uncialWidth,
  wallLantern,
  wallLight,
} from '../regional/trafalgarParts'
import { forecourt, pub } from '../regional/trafalgarPlan'
import type { BuildingDetail } from './types'

// The Old Spring, 1 Ferry Path. The front follows photographs of October 2026
// (https://www.geograph.org.uk/photo/8438867) and June 2014
// (https://www.geograph.org.uk/photo/4020879), the gable to the north one of
// June 2014 (https://www.geograph.org.uk/photo/4020875). Heights and the rear
// ranges follow the Environment Agency survey of 2022. No photograph shows the
// yard side, so its windows are an estimate.
const green = '#93a29e'
const look: Look = {
  brick: coat('painted:#e5d0a2'),
  red: coat('painted:#e5d0a2'),
  stone: black,
  frame: green,
}
const slate = coat('slate:#584d4a'),
  gault = coat('gault:#ab9c78'),
  clay = '#a4583f'
const name = 'the OLD SPRING'
/** The two-storey house, and the dining room in front of its north half. */
const { long, deep } = pub
const eaves = 4.95,
  ridge = 6.65
const room = { ...pub.room, eaves: 2.5, ridge: 3.9 }

const sash = (x: number, w: number, low: number, top: number): Light => ({
  x,
  w,
  low,
  top,
  panes: [3, 2],
  head: 'none',
  deep: 0.09,
})
/** Two plain panes side by side over two more, as in the side windows of the dining room. */
const narrow = (x: number, w = 0.62): Light => ({ ...sash(x, w, 0.92, 2.26), panes: [2, 1] })

function house(k: Kit) {
  wall(k, [0, 0], [long, 0], eaves, look, {
    lights: [
      sash(1.78, 0.85, 3.3, 4.72),
      sash(6.2, 0.85, 3.3, 4.72),
      sash(9.85, 0.8, 3.36, 4.72),
      sash(1.8, 0.95, 0.85, 2.24),
      sash(5.8, 0.86, 0.85, 2.24),
      { ...sash(6.95, 0.5, 0.85, 2.24), panes: [2, 2] },
      { x: 4.1, w: 0.96, low: 0.04, top: 2.06, panes: 'open', deep: 0.18 },
    ],
    more: () => {
      // The letters stand off the wall and cast a thin shadow.
      const size = 2.9 / uncialWidth(name)
      uncial(k, name, 4.0, 3.56, size, 0.07)
      uncial(k, name, 4.01, 3.55, size, 0.035, '#8a795a')
      k.box(3.98, 4.5, 0.2, 2.75, 0.08, 0.1, black)
      for (const x of [2.8, 5.1]) k.box(x, 4.5, 0.09, 0.03, 0.03, 0.2, black)
      downpipe(k, 9.1, eaves - 0.3, 2.5)
      downpipe(k, 0.12, eaves - 0.3, 0.05, black)
      // Oval plaque, menu case and lamps beside the windows.
      k.cyl(0.85, 1.72, 0.02, 0.2, 0.2, 0.03, '#c9c8b4', 14, Math.PI / 2)
      k.cyl(0.85, 1.72, 0.03, 0.16, 0.16, 0.03, '#7d8a64', 14, Math.PI / 2)
      k.box(2.62, 2.02, 0.05, 0.36, 0.48, 0.09, '#e3e0d2')
      k.box(2.62, 2.02, 0.09, 0.28, 0.38, 0.02, '#f4f2ea')
      for (const x of [0.35, 7.55]) wallLight(k, x, 1.95)
      for (const x of [2.62, 6.75]) hangingBasket(k, x, 2.98)
      k.box(7.5, 3.75, 0.05, 0.13, 0.2, 0.1, '#eeeae0')
    },
  })
  porch(k)
  // The gable to the yard and car park carries the name again.
  const middle = deep / 2
  wall(
    k,
    [long, 0],
    [long, deep],
    [
      [0, eaves],
      [middle, ridge],
      [deep, eaves],
    ],
    look,
    {
      base: 2.3,
      more: () => {
        uncial(k, name, middle, 5.2, 3 / uncialWidth(name), 0.06)
        for (const x of [middle - 1.1, middle + 1.1]) {
          k.box(x, 4.72, 0.04, 0.12, 0.12, 0.08, black)
          k.cyl(x, 4.72, 0.13, 0.12, 0.09, 0.14, black, 8, Math.PI / 2 - 0.5)
        }
      },
    }
  )
  wall(k, [long, deep], [0, deep], eaves, look, {
    base: 2.3,
    lights: [
      { ...sash(2.6, 0.85, 3.35, 4.65), panes: [2, 2] },
      { ...sash(6.6, 0.6, 3.55, 4.55), panes: [2, 1] },
      { ...sash(10.4, 0.85, 3.35, 4.65), panes: [2, 2] },
    ],
    more: () => downpipe(k, 8.3, eaves - 0.3, 2.7),
  })
  wall(
    k,
    [0, deep],
    [0, 0],
    [
      [0, eaves],
      [middle, ridge],
      [deep, eaves],
    ],
    look
  )
  roof(k, {
    u: [0, long],
    v: [0, deep],
    along: 'u',
    eaves,
    ridge,
    ends: ['plain', 'gable'],
    over: 0.26,
    verge: 0.1,
    cover: slate,
    board: black,
  })
  k.box(long / 2, ridge + 0.02, -middle, long + 0.2, 0.07, 0.24, '#5c5050')
  for (const u of [
    [-0.1, 0.72],
    [8.8, 9.75],
  ] as Vec2[]) {
    stack(k, { u, v: [2.45, 3.6], foot: 6, top: 8.02, brick: gault, pots: 0, flare: 0.07 })
    pot(k, u[0] + 0.55, 7.98, 2.8, 0.62, u[0] < 1 ? clay : '#bb8a68')
    k.cyl(u[0] + 0.35, 8.13, -3.25, 0.1, 0.13, 0.22, black, 8)
    k.ball(u[0] + 0.35, 8.27, -3.25, 0.13, 0.09, 0.13, black)
  }
}

/** Slated hood on two brick cheeks over the bar door. */
function porch(k: Kit) {
  const { l, r, out, cheek } = pub.porch
  const [low, high] = [2.1, 2.95]
  const middle = (l + r) / 2
  for (const [a, b] of [
    [l, l + cheek],
    [r - cheek, r],
  ]) {
    on(k, [a, -out], [b, -out], (w) => {
      k.box(w / 2, low / 2, -0.02, w, low, 0.04, look.brick.tint)
    })
    k.box((a + b) / 2, (low + 0.1) / 2, out / 2, cheek, low + 0.1, out - 0.02, look.brick.tint)
  }
  const roofs = {
    u: [l, r] as Vec2,
    v: [-out, 0] as Vec2,
    along: 'v' as const,
    eaves: low + 0.05,
    ridge: high,
    ends: ['gable', 'plain'] as ['gable', 'plain'],
    over: 0.2,
    verge: 0.16,
    cover: slate,
    board: black,
  }
  roof(k, roofs)
  k.at(0, 0, out + 0.19, 0, () => scallops(k, [l - 0.2, 1.93], [middle, high], [r + 0.2, 1.93], 0, black, 0.17))
  // Plastered gable over the opening.
  on(k, [l, -out], [r, -out], (w) => {
    k.tri([0, low, 0], [w, low, 0], [w / 2, high - 0.02, 0], look.brick.tint)
    k.box(w / 2, low - 0.03, 0, w - 2 * cheek, 0.12, 0.1, black)
  })
  flashing(k, [l - 0.18, 2.0], [middle, high + 0.05], 0.012, 8)
  flashing(k, [r + 0.18, 2.0], [middle, high + 0.05], 0.012, 8)
  k.at(4.1, 0, 0, 0, () => {
    k.box(0, 1.04, -0.12, 1, 2.08, 0.05, black)
    leaves(k, 0, 0.05, 0.84, 1.98, -0.07, 1, '#5b2320', [
      [0.16, 0.86, false],
      [1.0, 1.86, true],
    ])
    k.ball(0.34, 1, -0.02, 0.03, 0.03, 0.03, '#c2a35a')
  })
  k.at(0, 0, out + 0.02, 0, () => wallLantern(k, middle + 0.02, 2.5, 0))
}

function diningRoom(k: Kit) {
  const { from, gable, to, out, back } = room
  const middle = (from + gable) / 2,
    half = (gable - from) / 2
  const plinth = (w: number) => k.box(w / 2, 0.02, 0.01, w, 0.34, 0.05, black)
  wall(k, [from, 0], [from, out], room.eaves, look, {
    lights: [narrow(2.05, 1)],
    more: (w) => {
      plinth(w)
      for (const x of [0.55, 3.2]) wallLight(k, x, 1.95)
    },
  })
  wall(
    k,
    [from, out],
    [gable, out],
    [
      [0, room.eaves],
      [half, room.ridge],
      [2 * half, room.eaves],
    ],
    look,
    {
      lights: [{ x: 2.36, w: 2.5, low: 0.95, top: 2.45, panes: 'open', deep: 0.12 }],
      more: (w) => {
        plinth(w)
        // One wide sash between two narrow ones, with a bar near each edge.
        const [l, r] = [2.36 - 1.25, 2.36 + 1.25]
        glazing(k, l, r, 0.95, 2.45, -0.09, {
          posts: [l + 0.56, r - 0.56],
          frame: green,
          bar: 0.09,
        })
        k.box(2.36, 1.72, -0.03, 2.4, 0.06, 0.05, green)
        for (const x of [l + 0.86, r - 0.86, l + 0.3, r - 0.3]) k.box(x, 1.7, -0.05, 0.024, 1.4, 0.03, green)
        k.box(2.36, 0.86, 0.06, 2.8, 0.13, 0.26, black)
        for (const x of [0.5, 4.2]) hangingBasket(k, x, 2.36)
        k.cyl(0.42, 1.62, 0.04, 0.17, 0.17, 0.05, black, 12, Math.PI / 2)
        k.cyl(0.42, 1.62, 0.055, 0.1, 0.1, 0.05, '#cfc7aa', 12, Math.PI / 2)
        // The board hangs across the pavement from a bracket under the gable.
        k.box(2.3, 3.42, 0.03, 0.12, 0.34, 0.06, black)
        k.box(2.3, 3.4, 0.42, 0.05, 0.05, 0.84, black)
        k.rod(2.3, 3.1, 0.04, 2.3, 3.38, 0.5, 0.014, black, 4)
        k.box(2.3, 2.94, 0.45, 0.045, 0.78, 0.62, '#d9cfae')
        for (const s of [-1, 1]) {
          k.box(2.3 + s * 0.024, 2.94, 0.45, 0.008, 0.72, 0.56, '#efe9d3')
          k.at(2.3 + s * 0.03, 0, 0.45, (s * Math.PI) / 2, () => {
            uncial(k, 'the', 0, 3.1, 0.105, 0)
            uncial(k, 'OLD', 0, 2.93, 0.105, 0)
            uncial(k, 'SPRING', 0, 2.74, 0.105, 0)
          })
          k.box(2.3 + s * 0.3, 3.36, 0.24, 0.4, 0.025, 0.025, black)
          k.cyl(2.3 + s * 0.5, 3.3, 0.24, 0.05, 0.07, 0.16, black, 8, 0, 0, s * 0.8)
        }
      },
    }
  )
  wall(k, [gable, out], [to, out], room.eaves, look, {
    lights: [narrow(0.82), narrow(2.42)],
    more: (w) => {
      plinth(w)
      for (const x of [0.2, 1.62, 3.4]) wallLight(k, x, 1.95)
    },
  })
  wall(k, [to, out], [to, back], room.eaves, look, { lights: [narrow(2.1)], more: plinth })
  roof(k, {
    u: [from, gable],
    v: [out, 0],
    along: 'v',
    eaves: room.eaves,
    ridge: room.ridge,
    ends: ['gable', 'plain'],
    over: [0.24, 0],
    verge: 0.26,
    cover: slate,
    board: black,
  })
  const tip = room.eaves - (0.24 * (room.ridge - room.eaves)) / half
  k.at(0, 0, -out + 0.29, 0, () =>
    scallops(k, [from - 0.24, tip], [middle, room.ridge], [gable, room.eaves], 0, black, 0.24)
  )
  k.box(middle, room.ridge + 0.02, (0.26 - out) / 2, 0.2, 0.08, 0.26 - out, '#8d4b3c')
  // The lower roof beyond it, hipped at the far end.
  const high = 3.35,
    across = (out + back) / 2
  roof(k, {
    u: [gable, to],
    v: [out, back],
    along: 'u',
    eaves: room.eaves,
    ridge: high,
    ends: ['plain', 'hip'],
    over: 0.24,
    hip: 2,
    cover: slate,
    board: black,
  })
  const inner = gable - ((high - room.eaves) * half) / (room.ridge - room.eaves)
  const P = (u: number, v: number, y: number): Point => [u, y, -v]
  for (const v of [out, back])
    slope(k, [P(gable, v, room.eaves), P(gable, across, high), P(inner, across, high)], slate)
  k.box((inner + to - 2) / 2, high + 0.015, -across, to - 2 - inner, 0.07, 0.2, '#8d4b3c')
  for (const [v, y] of [
    [out - 0.24, room.eaves - 0.1],
    [back + 0.24, room.eaves - 0.1],
  ])
    k.rod(to + 0.24, y, -v, to - 2, high + 0.02, -across, 0.055, '#8d4b3c', 5)
}

/** Kitchens, cellar and stores behind, mostly under flat roofs. */
function rear(k: Kit) {
  const about = { brick: look.brick, base: -0.3 }
  const { kitchens, stores, range } = pub
  lowRange(
    k,
    [
      [kitchens.from, deep],
      [long, deep],
      [long, room.back],
      [room.to, room.back],
      [room.to, kitchens.to],
      [kitchens.from, kitchens.to],
    ],
    2.65,
    { ...about, walls: [3, 4, 5], from: 1 }
  )
  lowRange(
    k,
    [
      [kitchens.from, kitchens.to],
      [stores.side, kitchens.to],
      [stores.side, stores.far],
      [stores.from, stores.far],
    ],
    2.62,
    { ...about, walls: [1, 2, 3] }
  )
  // A range with a pitched roof stands in the middle of the yard.
  const [l, r, end] = [stores.side, range.side, range.far]
  const plain: Look = { ...look, stone: '#8d8a80', frame: '#e6e4da' }
  const yard: Light[] = [
    { x: 2.2, w: 0.9, low: 1, top: 2.1, panes: [2, 1], head: 'none' },
    { x: 4.6, w: 0.9, low: 0.04, top: 2.1, panes: 'open', deep: 0.1 },
  ]
  wall(k, [r, 10.55], [r, end], 2.7, plain, {
    lights: yard,
    more: () => leaves(k, 4.6, 0.04, 0.88, 2.04, -0.08, 1, '#3c4446', [[0.2, 1.9, false]]),
  })
  wall(
    k,
    [r, end],
    [l, end],
    [
      [0, 2.7],
      [(r - l) / 2, 3.65],
      [r - l, 2.7],
    ],
    plain
  )
  roof(k, {
    u: [l, r],
    v: [8.6, end],
    along: 'v',
    eaves: 2.7,
    ridge: 3.65,
    ends: ['gable', 'gable'],
    over: 0.14,
    verge: 0.08,
    cover: slate,
    board: black,
  })
  on(k, [l, 8.6], [r, 8.6], (w) => k.tri([0, 2.7, 0], [w, 2.7, 0], [w / 2, 3.63, 0], look.brick.tint))
  // Kitchen plant on the flat roof.
  k.box(2.2, 2.98, -8.4, 1.5, 0.7, 0.9, 'metal:#a5a9aa')
  k.cyl(11.4, 3.2, -8.2, 0.24, 0.24, 1.2, 'metal:#a5a9aa', 10)
  k.cyl(11.4, 3.86, -8.2, 0.1, 0.36, 0.14, 'metal:#a5a9aa', 10)
  k.box(14.2, 2.86, -4.6, 1.2, 0.42, 1.2, '#dcdcd6')
  k.box(14.2, 3.09, -4.6, 1.05, 0.06, 1.05, 'glass:#8297a1')
}

/** Walls, railings and seats round the forecourt, and the fence of the yard. */
function grounds(k: Kit) {
  if (k.scope === 'building') return
  const { line, wall: low, rails, lamp } = forecourt
  ground(
    k,
    [
      [0, 0],
      [room.from, 0],
      [room.from, line - 0.15],
      [0, line - 0.15],
    ],
    'flags:#c4bdb1'
  )
  // Tarmac from the railings and the dining room to the pavement of the map.
  const tarmac = 'asphalt:#a3a19d'
  ground(
    k,
    [
      [-0.4, line - 0.15],
      [room.from, line - 0.15],
      [room.from, -7.3],
      [-0.4, -7.2],
    ],
    tarmac
  )
  ground(
    k,
    [
      [room.from, room.out],
      [room.to + 0.6, room.out],
      [room.to + 0.6, -7.8],
      [room.from, -7.3],
    ],
    tarmac
  )
  terrain(k, () => {
    k.box((low[0] + low[1]) / 2, 0.42, -line, low[1] - low[0], 0.92, 0.22, gault.tint)
    k.cyl((low[0] + low[1]) / 2, 0.9, -line, 0.14, 0.14, low[1] - low[0], '#b9a783', 8, 0, 0, Math.PI / 2)
    for (const [a, b] of rails) railings(k, a, b, -line)
    railings(k, 0.03, low[0] - 0.02, -line, 0.95)
    const [u, v] = lamp
    k.cyl(u, 0.18, -v, 0.09, 0.12, 0.4, black, 8)
    k.cyl(u, 1.35, -v, 0.045, 0.06, 2.1, black, 8)
    k.box(u, 2.3, -v, 0.5, 0.03, 0.03, black)
    k.cyl(u, 2.62, -v, 0.15, 0.09, 0.36, '#e9e8e0', 6)
    k.cyl(u, 2.86, -v, 0.03, 0.19, 0.16, black, 6)
    // A table with four chairs, and two pots of bamboo beside the door.
    const { u: seat, out: reach, turn } = pub.table
    k.cyl(seat, 0.7, reach, 0.38, 0.38, 0.03, black, 12)
    k.cyl(seat, 0.35, reach, 0.03, 0.05, 0.7, black, 6)
    k.cyl(seat, 0.03, reach, 0.24, 0.26, 0.05, black, 10)
    for (let i = 0; i < 4; i++) {
      const t = i * (Math.PI / 2) + turn
      k.at(seat + 0.72 * Math.sin(t), 0, reach + 0.72 * Math.cos(t), t, () => {
        k.box(0, 0.44, 0, 0.4, 0.03, 0.4, black)
        k.box(0, 0.7, 0.19, 0.4, 0.42, 0.03, black)
        for (const x of [-0.17, 0.17]) for (const z of [-0.17, 0.17]) k.box(x, 0.22, z, 0.03, 0.44, 0.03, black)
      })
    }
    for (const x of pub.pots.at) {
      k.cyl(x, 0.2, pub.pots.out, 0.2, 0.15, 0.42, '#6e4a37', 8)
      k.ball(x, 0.75, pub.pots.out, 0.24, 0.42, 0.24, 'foliage:#6d8450')
    }
  })
  // Boarded fence round the open yard between the kitchens and the stores.
  terrain(k, () => {
    for (const [i, b] of pub.fence.slice(1).entries())
      on(k, pub.fence[i], b, (w) => {
        const n = Math.round(w / 0.15)
        for (let i = 0; i < n; i++)
          k.box(
            ((i + 0.5) * w) / n,
            0.98,
            i % 2 ? 0 : -0.012,
            w / n - 0.004,
            2,
            0.022,
            i % 3 ? '#6b5843' : '#61503d'
          )
        k.box(w / 2, 1.99, 0, w, 0.05, 0.08, '#5b4b3a')
      })
  })
  ground(
    k,
    [
      [9.1, 10.55],
      [17.1, 10.55],
      [16.1, 13],
      [9.1, 13],
    ],
    'asphalt:#a5a39c'
  )
}

const model: BuildingDetail = {
  id: 'w110256313',
  name: 'The Old Spring',
  view: [721, -1152.4, 711.2, -1156.4, 2.9],
  wall: look.brick.tint,
  roof: slate.tint,
  eaves,
  mass(k, site) {
    onFront(k, 'spring', () => {
      house(k)
      diningRoom(k)
      rear(k)
      grounds(k)
      const step = threshold(k, site, 'spring', 4.1, -1.3)
      k.box(4.1, step / 2 - 0.02, 0.5, 1.2, Math.max(0.06, Math.abs(step) + 0.05), 1.15, '#8d877c')
    })
    return true
  },
}
export default model
