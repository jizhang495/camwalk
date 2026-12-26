import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import {
  dim,
  flat,
  ground,
  on,
  panel,
  roof,
  slope,
  wall,
  type Light,
  type Point,
} from '../regional/defrevilleParts'
import { downpipe } from '../regional/tenisonMasonry'
import {
  coping,
  grey,
  hung,
  metalWindow,
  mixed,
  newSlate,
  opening,
  reveal,
  speckle,
} from '../regional/trafalgarCorner'
import { dormer, glazing, onFront, showroom } from '../regional/trafalgarParts'
import type { BuildingDetail } from './types'

// 56 to 58 Chesterton Road, the front of the block which replaced a bank. A
// photograph of 13 July 2020 (https://www.geograph.org.uk/photo/6535251) shows
// it nearly complete above the hoarding: the round corner of the parapet, the
// terrace behind it, the gable with its tall window and three dormers. The
// officers' report of 4 July 2018 on 17/2157/FUL describes two commercial
// units on the ground floor and flats above
// (https://democracy.cambridge.gov.uk/ieListDocuments.aspx?MId=3436). The
// ground floor was hidden in 2020, so its shopfronts are an estimate and the
// boards over them stay blank.
const wide = 11.93
const parapet = 3.95,
  deck = 3.2
/** The flats stand back from the parapet. */
const face = 1.4,
  back = 6.45,
  side = 0.45
const eaves = 5.6,
  ridge = 8.1,
  crown = face + 3.15,
  rear = 6.6
const pitch = (ridge - eaves) / (crown - face)

/** Line of the ground floor from Trafalgar Road round to Chesterton Road. */
const bend: [Vec2, Vec2, Vec2] = [
  [-0.93, 3.15],
  [-1.92, 0],
  [1, 0],
]
const steps = 10
const curve = Array.from({ length: steps + 1 }, (_, i): Vec2 => {
  const t = i / steps
  const mix = (n: 0 | 1) => (1 - t) ** 2 * bend[0][n] + 2 * t * (1 - t) * bend[1][n] + t * t * bend[2][n]
  return [mix(0), mix(1)]
})
/** Shop window: dark frame, transom and a board for the name of a tenant. */
function shopfront(k: Kit, l: number, r: number, posts: number[], low = 0.42) {
  const top = 2.62
  showroom(k, l, r, low, 3.1, 1.5, '#6b6c6a', reveal)
  glazing(k, l, r, low, top, -0.1, {
    posts,
    rails: [2.12],
    frame: grey,
    bar: 0.06,
    glass: 'plateGlass:#a1b7be',
  })
  k.box((l + r) / 2, 2.86, -0.05, r - l, 0.48, 0.06, grey)
  k.box((l + r) / 2, 2.86, -0.015, r - l - 0.1, 0.38, 0.012, dim(grey, 1.35))
}
function doorway(k: Kit, l: number, r: number) {
  showroom(k, l, r, 0.03, 3.1, 1.5, '#6b6c6a', reveal)
  glazing(k, l, r, 0.03, 2.62, -0.12, { rails: [2.12], frame: grey, bar: 0.085, glass: 'plateGlass:#a1b7be' })
  k.box((l + r) / 2, 2.86, -0.05, r - l, 0.48, 0.06, grey)
  k.box(r - 0.17, 1.1, -0.03, 0.03, 0.5, 0.04, 'metal:#b9bcbc')
}
const gap = (l: number, r: number, low: number): Light => opening((l + r) / 2, r - l, low, 3.1)

function groundFloor(k: Kit) {
  const cap = (w: number) => k.box(w / 2, parapet + 0.02, -0.09, w + 0.06, 0.07, 0.3, coping)
  const front: Light[] = [
    gap(1.25, 4.35, 0.42),
    gap(4.35, 5.4, 0.03),
    gap(6.05, 7.1, 0.03),
    gap(7.1, 10.5, 0.42),
  ]
  const at = curve[steps][0]
  wall(k, curve[steps], [wide, 0], parapet, mixed, {
    base: -0.3,
    lights: front.map((h) => ({ ...h, x: h.x - at })),
    more: (w) => {
      k.at(-at, 0, 0, 0, () => {
        shopfront(k, 1.25, 4.35, [2.3, 3.35])
        doorway(k, 4.35, 5.4)
        doorway(k, 6.05, 7.1)
        shopfront(k, 7.1, 10.5, [8.23, 9.37])
      })
      speckle(k, w, 3.15, parapet)
      cap(w)
      // Outlets for the rain on the terrace, seen in 2020.
      for (const x of [3.6 - at, 9.9 - at]) k.box(x, 3.3, 0.06, 0.24, 0.2, 0.12, '#2a2c2e')
    },
  })
  for (let i = 1; i <= steps; i++)
    on(k, curve[i - 1], curve[i], (w) => {
      const run = i * 0.37
      panel(k, 0, w, -0.3, parapet, 0, mixed.brick, run)
      cap(w)
      speckle(k, w, 0, parapet)
    })
  // One more window looks along Trafalgar Road.
  const end = curve[0]
  wall(k, [0.12, back], end, parapet, mixed, {
    base: -0.3,
    lights: [gap(0.75, 2.75, 0.42)],
    more: (w) => {
      shopfront(k, 0.75, 2.75, [1.75])
      speckle(k, w, 3.15, parapet)
      cap(w)
    },
  })
  // The short return to the south, where the block next door steps back.
  wall(k, [2.69, back], [0.12, back], parapet, mixed, {
    base: -0.3,
    more: (w) => {
      speckle(k, w, 0, parapet)
      cap(w)
    },
  })
  // The terrace behind the parapet, and the inside of the parapet.
  const line: Vec2[] = [[0.12, back], ...curve, [wide, 0]]
  const P = (u: number, v: number): Point => [u, deck, -v]
  for (let i = 1; i < line.length; i++) {
    slope(k, [P(wide, back), P(...line[i - 1]), P(...line[i])], flat('#9b978e'))
    on(k, line[i], line[i - 1], (w) => panel(k, 0, w, deck - 0.05, parapet, 0.2, mixed.brick, i))
  }
}

const arches = [0.149, 0.392, 0.631, 0.869]
function flats(k: Kit) {
  const w = wide - side
  const lights = arches.map((t): Light => ({ ...opening(w * t, 0.95, 3.35, 4.95), rise: 0.3, panes: 'open' }))
  wall(k, [side, face], [wide, face], eaves, mixed, {
    base: deck - 0.1,
    lights,
    more: () => {
      for (const { x } of lights) {
        glazing(k, x - 0.475, x + 0.475, 3.35, 4.95, -0.125, { rails: [4.32], frame: grey, bar: 0.05 })
        arched(k, x, 0.475, 4.65, 4.95)
      }
      speckle(k, w, deck, eaves - 0.1, lights)
      // White boards under a dark gutter.
      k.box(w / 2, eaves - 0.1, 0.1, w + 0.1, 0.17, 0.2, '#eeece4')
      downpipe(k, 7.7, eaves - 0.15, deck, grey)
    },
  })
  const run = crown - face,
    fall = back - crown
  wall(
    k,
    [side, back],
    [side, face],
    [
      [0, rear],
      [fall, ridge],
      [fall + run, eaves],
    ],
    mixed,
    {
      base: deck - 0.1,
      lights: [opening(fall + 0.25, 0.95, 5.55, 7.45), opening(fall + 0.8, 2.3, 3.35, 4.6)],
      more: (w) => {
        const tall = opening(fall + 0.25, 0.95, 5.55, 7.45)
        metalWindow(k, tall)
        metalWindow(k, opening(fall + 0.8, 2.3, 3.35, 4.6), 2)
        // Glass guard in front of the tall window.
        k.box(tall.x, 6.12, 0.05, 1.02, 1.05, 0.02, 'plateGlass:#a1b7be')
        k.box(tall.x, 6.66, 0.05, 1.06, 0.035, 0.05, 'metal:#a3a6a7')
        speckle(k, w, deck, 6.4, [tall, opening(fall + 0.8, 2.3, 3.35, 4.6)])
        k.at(fall - 0.9, 0, 0, 0, () => speckle(k, 2.2, 6.4, 7.5, [opening(1.15, 0.95, 5.55, 7.45)]))
      },
    }
  )
  // The gable against 52 Chesterton Road, and the wall over the flats behind.
  on(k, [wide, face], [wide, back], () => {
    k.tri([0, eaves, 0], [back - face, rear, 0], [run, ridge, 0], mixed.brick.tint)
    panel(k, 0, back - face, deck, eaves, 0, mixed.brick)
    k.tri([0, eaves, 0], [back - face, eaves, 0], [back - face, rear, 0], mixed.brick.tint)
  })
  wall(k, [wide, back], [side, back], rear, mixed, { base: deck - 0.1 })
  roof(k, {
    u: [side, wide],
    v: [face, back],
    along: 'u',
    at: crown,
    eaves: [eaves, rear],
    ridge,
    ends: ['plain', 'plain'],
    over: [0.2, 0.15],
    cover: newSlate,
    board: '#eeece4',
  })
  k.box((side + wide) / 2, ridge + 0.015, -crown, w + 0.06, 0.06, 0.2, '#5d6165')
  // Dark verge on the gable.
  for (const [v, y] of [
    [face - 0.2, eaves - 0.2 * pitch],
    [back + 0.15, rear - 0.12],
  ])
    k.rod(side - 0.02, y, -v, side - 0.02, ridge - 0.01, -crown, 0.045, '#3f4245', 4)
  k.at(side, 0, -face, 0, () => {
    for (const t of [0.165, 0.38, 0.86]) {
      const x = w * t
      dormer(
        k,
        {
          x,
          half: 0.72,
          back: 0.4,
          eaves,
          pitch,
          top: 7.0,
          apex: 7.62,
          cover: newSlate,
          cheek: hung,
          over: 0.2,
          verge: 0.3,
        },
        () => {
          const about = opening(x, 1.04, 6.05, 7.02)
          k.box(x, 6.53, 0, 1.14, 1.08, 0.04, grey)
          glazing(k, x - 0.5, x + 0.5, about.low, about.top, 0.05, { rails: [6.42], frame: grey, bar: 0.06 })
        }
      )
    }
  })
  // Rooflights over the stairs, on the slope away from the street.
  const down = Math.atan((ridge - rear) / fall)
  for (const u of [4.2, 8.6])
    k.at(u, (ridge + rear) / 2, -(crown + back) / 2, 0, () => {
      k.box(0, 0.05, 0, 0.8, 0.07, 1.1, '#3b3d40', -down)
      k.box(0, 0.075, 0, 0.66, 0.05, 0.96, 'glass:#8297a1', -down)
    })
}
/** Brick arch with the corners of the opening filled behind it. */
function arched(k: Kit, x: number, half: number, spring: number, top: number) {
  const n = 8,
    rise = top - spring,
    r = (half * half + rise * rise) / (2 * rise)
  const y = (u: number) => top - r + Math.sqrt(Math.max(0, r * r - u * u))
  for (let i = 0; i < n; i++) {
    const [a, b] = [(i / n) * 2 - 1, ((i + 1) / n) * 2 - 1].map((t) => t * half)
    const [p, q] = [y(a), y(b)]
    // Bricks on end above the curve.
    k.box(
      x + (a + b) / 2,
      (p + q) / 2 + 0.11,
      0.012,
      Math.hypot(b - a, q - p) * 0.94,
      0.21,
      0.03,
      i % 3 ? '#c9b48c' : '#b59c74',
      0,
      0,
      Math.atan2(q - p, b - a)
    )
  }
}

const model: BuildingDetail = {
  id: 'w879332859',
  name: '56–58 Chesterton Road',
  tenantUnverified: true,
  view: [652.5, -1179.5, 641, -1166.8, 4.2],
  wall: mixed.brick.tint,
  roof: newSlate.tint,
  eaves,
  mass(k) {
    onFront(k, 'corner', () => {
      groundFloor(k)
      flats(k)
      if (k.scope === 'building') return
      // Paving between the shops and the kerb.
      ground(
        k,
        [
          [-1.4, 1.6],
          [1, 0.02],
          [1, -3.2],
          [-2.6, -2],
        ],
        'flags:#cfc9bd'
      )
      ground(
        k,
        [
          [1, 0.02],
          [wide, 0.02],
          [wide, -3.6],
          [1, -3.2],
        ],
        'flags:#cfc9bd'
      )
    })
    return true
  },
}
export default model
