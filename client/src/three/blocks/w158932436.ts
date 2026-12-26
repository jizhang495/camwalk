import type { Feature, Vec2 } from '../../geo'
import { foundationLevel } from '../foundations'
import type { Kit } from '../kit'
import { yawOf } from '../streetPlan'
import { terrainHeight } from '@camwalk/shared'
import { flat, on, roof, sheet, slope, wall, type Light, type Look } from '../regional/defrevilleParts'
import { dim, face, panel, type Point } from '../regional/homeFinish'
import {
  arched,
  boards,
  doorGreen,
  fan,
  flatArch,
  flight,
  gault,
  hallWindow,
  iron,
  oldGault,
  pipe,
  sashes,
  shaft,
  shutters,
  sill,
  slates,
  voussoirs,
  white,
  type Sash,
} from '../regional/mertonParts'
import { flights, floor, link, onHouse, reach, type Flight } from '../regional/mertonPlan'
import { paintGardenWall, paintYardWall } from '../regional/mertonWall'
import type { BuildingDetail } from './types'

// Merton House, built for Professor William Farish early in the 19th century: gault
// brick and slate, two storeys over a basement, attics in the gables. College rooms.
//
// The front to Queen's Road follows Smb1001's view from the lawn of 16 October 2021:
// round heads in the middle, louvred shutters on both sides, two pipes, nine risers
// with iron rails and the white porch beside the west corner. A view over the garden
// wall (2026) adds the gable with its attic sashes, the tall flush stack and the ridge
// stack. The heights of walls, roof and lean-to come from the Environment Agency
// survey of 2022. The Royal Commission (1959) calls both long sides symmetrical and
// describes a timber cornice and shuttered windows on the garden side.
// https://commons.wikimedia.org/wiki/File:Merton_House,_Queen's_Road,_Cambridge.jpg
// https://capturingcambridge.org/newnham/queens-road/merton-house/
// https://www.british-history.ac.uk/rchme/cambs/pp358-391 (monument 293)
// https://britishlistedbuildings.co.uk/101331886-merton-house-cambridge-castle-ward
//
// No photograph of the garden side, of the gable to the outbuildings or of the sides of
// the porch and the low wing was found. Their openings are estimates, and so are the
// door inside the porch, the second gable stack below its top and all colours.
const look: Look = { brick: gault, red: arched, stone: white }
/** Length of the front, the depth, the low wing beside the south-west gable. */
const [wide, deep, out] = [14.26, 9.77, 16.52]
const [eaves, ridge] = [8.8, 12.9]
const middle = deep / 2
const roofAt = (v: number) => eaves + ((ridge - eaves) * Math.min(v, deep - v)) / middle
const raised = 0.26
const base = -0.5

const open = (x: number, w: number, low: number, top: number, more: Partial<Light> = {}): Light => ({
  x,
  w,
  low,
  top,
  panes: 'open',
  deep: 0.1,
  ...more,
})
const opening = ({ x, w, low, top }: Sash) => open(x, w, low, top)

/** A sash with its flat arch, its sill and shutters if it has them. */
function light(k: Kit, s: Sash, leaf = 0) {
  sashes(k, s)
  flatArch(k, s.x, s.top, s.w, arched)
  sill(k, s.x, s.w, s.low)
  if (leaf) shutters(k, s.x, s.w, s.low - 0.02, s.top + 0.04, leaf)
}
const parlour = (x: number, inside?: Sash['inside']): Sash => ({
  x,
  w: 1.2,
  low: 2.38,
  top: 5.08,
  cols: 3,
  rows: [2, 3],
  inside,
})
const chamber = (x: number): Sash => ({ x, w: 1.05, low: 6.12, top: 7.8, cols: 3, rows: [2, 2] })
const cellar = (x: number, w = 1.2): Sash => ({
  x,
  w,
  low: 0.3,
  top: 1.42,
  cols: 3,
  rows: [2, 2],
  inside: 'curtains',
})
const small = (x: number, w: number, low: number, top: number): Sash => ({
  x,
  w,
  low,
  top,
  cols: 1,
  rows: [1, 1],
})

function roadFront(k: Kit) {
  const door = { x: flights.front.u, w: 1.2, spring: 4.27 },
    top = door.spring + door.w / 2
  const hall = { x: door.x, w: 1.19, low: 5.28, top: 7.7 }
  const big = [parlour(2.7, 'film'), parlour(12)],
    upper = [chamber(2.7), chamber(12)],
    low = [cellar(2.7), cellar(9.05, 1.16)],
    slim = [small(5, 0.44, 6.42, 7.42), small(5.9, 0.56, 0.66, 1.42)]
  const pair = { x: 12, w: 1.12, low: 0.3, top: 1.42 }
  wall(k, [0, 0], [wide, 0], eaves, look, {
    base,
    lights: [
      ...[...big, ...upper, ...low, ...slim, { ...cellar(12), ...pair }].map(opening),
      open(hall.x, hall.w, hall.low, hall.top, { rise: hall.w / 2, deep: 0.09 }),
      open(door.x, door.w, floor, top, { rise: door.w / 2, deep: 0.16 }),
    ],
    more: (w) => {
      for (const s of big) light(k, s, 0.52)
      for (const s of upper) light(k, s, 0.5)
      for (const s of [...low, ...slim]) light(k, s)
      // Two narrow sashes with a broad post. The right one stood half open.
      const half = (pair.w - 0.17) / 2
      for (const s of [-1, 1])
        sashes(k, {
          ...cellar(pair.x + (s * (half + 0.17)) / 2, half),
          cols: 2,
          inside: s < 0 ? 'curtains' : undefined,
        })
      k.box(pair.x, (pair.low + pair.top) / 2, -0.06, 0.17, pair.top - pair.low, 0.1, white)
      flatArch(k, pair.x, pair.top, pair.w, arched)
      sill(k, pair.x, pair.w, pair.low)

      const heads = [
        { x: hall.x, w: hall.w, sill: hall.low, head: hall.top, rise: hall.w / 2 },
        { x: door.x, w: door.w, sill: floor, head: top, rise: door.w / 2 },
      ]
      for (const h of heads) voussoirs(k, h, 0.225, arched)
      hallWindow(k, hall)
      sill(k, hall.x, hall.w, hall.low, 0.16)

      // Plat band, with a cable clipped below it.
      for (const [a, b] of [
        [0, hall.x - 0.62],
        [hall.x + 0.62, w],
      ]) {
        k.box((a + b) / 2, 5.43, 0.008, b - a, 0.075, 0.028, 'stock:#c5b99d')
        panel(k, a, b, 5.392, 5.467, 0.023, gault)
        k.box((a + b) / 2, 5.38, 0.014, b - a, 0.018, 0.016, '#4a463f')
      }
      k.box(8.45, 5.32, 0.012, 1.7, 0.016, 0.016, '#3b3833', 0, 0, -0.02)

      frontDoor(k, door.x, door.w, door.spring)
      pipe(k, 5.36, 8.6, 0.08, 0.09, 0.055)
      pipe(k, 5.55, 8.35, 0.08, 0.075, 0.046)
      k.rod(5.55, 8.35, 0.075, 5.72, 8.6, 0.16, 0.046, iron, 8)
      k.box(5.62, 2.12, 0.05, 0.6, 0.035, 0.05, iron)
      // Air bricks and a small cover plate, as in the picture.
      for (const [x, y] of [
        [10.1, 4.9],
        [4.72, 2.35],
        [9.15, 2.4],
      ])
        k.box(x, y, 0.008, 0.19, 0.13, 0.022, '#a89d86')
    },
  })
}

/** Green door under a fanlight, with a bell, a lamp and the number beside it. */
function frontDoor(k: Kit, x: number, w: number, spring: number) {
  const z = -0.15,
    leaf = w - 0.14,
    low = floor + 0.05,
    top = spring - 0.11
  fan(k, x, spring, w / 2, z + 0.02)
  k.box(x, spring - 0.045, z + 0.05, w, 0.1, 0.12, white)
  for (const s of [-1, 1])
    k.box(x + s * (w / 2 - 0.035), (floor + top) / 2 + 0.03, z + 0.05, 0.07, top - floor + 0.06, 0.11, white)
  k.box(x, (low + top) / 2, z, leaf, top - low, 0.06, doorGreen)
  const h = top - low
  // The panels are flush, so only their joints and beads show.
  const line = (a: number, b: number, y: number, v: number) =>
    k.box(
      x + (a + b) / 2,
      low + (y + v) / 2,
      z + 0.031,
      Math.max(0.012, b - a),
      Math.max(0.012, v - y),
      0.006,
      'matte:#060d0b'
    )
  const [e, lock, foot] = [leaf / 2 - 0.09, h * 0.37, h * 0.27]
  for (const [a, b] of [
    [lock, h - 0.07],
    [0.13, foot],
  ]) {
    for (const u of [-e, 0, e]) line(u, u, a, b)
    for (const y of [a, b]) line(-e, e, y, y)
  }
  const brass = 'metal:#9c8455'
  k.box(x - 0.01, low + h * 0.32, z + 0.036, 0.26, 0.08, 0.014, 'metal:#5b5a52')
  k.box(x - 0.01, low + h * 0.32, z + 0.045, 0.2, 0.036, 0.008, '#17221f')
  k.ball(x + leaf / 2 - 0.12, low + h * 0.325, z + 0.075, 0.035, 0.035, 0.035, brass)
  k.box(x + leaf / 2 - 0.05, low + h * 0.43, z + 0.036, 0.045, 0.045, 0.012, 'metal:#c9c6ba')
  k.box(x, floor + 0.02, z + 0.1, w, 0.055, 0.24, 'portland:#aaa18f')
  // Bell panel, lamp and number plate.
  k.box(x - w / 2 - 0.17, 3.42, 0.025, 0.15, 0.27, 0.05, '#c3c8c9')
  k.box(x - w / 2 - 0.17, 3.45, 0.052, 0.09, 0.13, 0.006, '#8d979b')
  k.box(x + w / 2 + 0.27, 4.4, 0.05, 0.13, 0.25, 0.1, '#d9cfa9')
  k.box(x + w / 2 + 0.27, 4.54, 0.055, 0.14, 0.05, 0.12, '#4b4a45')
  // Box in a pot on the landing.
  k.cyl(x + w / 2 + 0.08, floor + 0.09, 0.2, 0.11, 0.085, 0.18, '#5b564e', 10)
  k.ball(x + w / 2 + 0.08, floor + 0.29, 0.2, 0.17, 0.15, 0.17, 'foliage:#4f6440')
  k.sign(x + w / 2 + 0.16, 3.44, 0.014, 0.13, 0.145, '3', '#10231e', '#eeeee8', 0, {
    font: 'Arial, sans-serif',
    weight: 700,
    height: 0.78,
    border: false,
    pixelsPerMetre: 900,
  })
}

/** Garden side: three even bays, shutters and a white cornice after the Royal Commission. */
function gardenFront(k: Kit) {
  const bays = [2.4, wide / 2, wide - 2.4]
  wall(k, [wide, deep], [0, deep], eaves, look, {
    base,
    lights: bays.flatMap((x) => [parlour(x), chamber(x), { ...cellar(x), inside: undefined }].map(opening)),
    more: (w) => {
      for (const x of bays) {
        light(k, parlour(x), 0.52)
        light(k, chamber(x), 0.5)
        light(k, { ...cellar(x), inside: undefined })
      }
      k.box(w / 2, 8.6, 0.1, w, 0.18, 0.2, white)
      k.box(w / 2, 8.72, 0.13, w, 0.08, 0.28, white)
      k.box(w / 2, 8.48, 0.03, w, 0.08, 0.08, white)
      for (const x of [0.35, w - 0.35]) pipe(k, x, 8.45, 0, 0.09)
    },
  })
}

/** A gable with a low parapet and coping. `x` runs along it from the left. */
function gable(k: Kit, a: Vec2, b: Vec2, stackAt: Vec2) {
  const line = (y: number): Vec2[] => [
    [0, eaves + y],
    [middle, ridge + y],
    [deep, eaves + y],
  ]
  // The same distance from the ridge on both gables. The first is the sash nearer to the road.
  const attics = [4, 6.2].map(
    (v): Sash => ({
      x: a[1] < b[1] ? v : deep - v,
      w: 0.86,
      low: 9.36,
      top: 11.1,
      cols: 3,
      rows: [2, 2],
    })
  )
  wall(k, a, b, line(raised), look, {
    base,
    lights: attics.map(opening),
    more: () => {
      for (const s of attics) light(k, s)
      const thick = 0.32
      // Inside of the parapet above the slates.
      const [low, high] = [line(-0.06), line(raised)]
      for (const i of [0, 1]) {
        const ring = [low[i + 1], low[i], high[i], high[i + 1]]
        face(
          k,
          ring.map(([x, y]): Point => [x, y, -thick]),
          gault,
          ring.map(([x, y]) => [-x, y])
        )
      }
      // The flush stack takes the place of the coping where it rises through the wall.
      const cut: Vec2 = a[1] < b[1] ? stackAt : [deep - stackAt[1], deep - stackAt[0]]
      const slopes: Vec2[] = [
        [-0.06, middle],
        [middle, deep + 0.06],
      ]
      const pieces = slopes.flatMap(([p, q]): Vec2[] =>
        cut[0] > p && cut[1] < q
          ? [
              [p, cut[0]],
              [cut[1], q],
            ]
          : [[p, q]]
      )
      const at = (x: number) => ridge + raised - ((ridge - eaves) * Math.abs(x - middle)) / middle
      for (const [p, q] of pieces) {
        const [u, v] = [at(p), at(q)]
        k.box(
          (p + q) / 2,
          (u + v) / 2 + 0.02,
          -thick / 2,
          Math.hypot(q - p, v - u) + 0.02,
          0.07,
          thick + 0.1,
          'portland:#8f897b',
          0,
          0,
          Math.atan2(v - u, q - p)
        )
      }
      k.box(middle, ridge + raised + 0.02, -thick / 2, 0.46, 0.13, thick + 0.1, 'portland:#8f897b')
      // Feet of the parapet, which close the ends of the gutters.
      for (const x of [0.06, deep - 0.06]) {
        k.box(x, eaves + 0.02, -thick / 2, 0.42, 0.44, thick - 0.01, 'stock:#c5b99d')
        panel(k, x - 0.21, x + 0.21, eaves - 0.2, eaves + 0.24, 0.004, gault)
      }
    },
  })
}

function mainRoof(k: Kit) {
  roof(k, {
    u: [0.3, wide - 0.3],
    v: [0, deep],
    along: 'u',
    eaves,
    ridge,
    ends: ['plain', 'plain'],
    over: 0.2,
    cover: slates,
    board: '#4a4946',
    gutter: iron,
  })
  const n = 28
  for (let i = 0; i < n; i++) {
    const [a, b] = [i, i + 1].map((j) => 0.3 + ((wide - 0.6) * j) / n)
    k.rod(
      a,
      ridge + 0.02,
      -middle,
      b - 0.02,
      ridge + 0.02,
      -middle,
      0.085,
      i % 3 ? 'slate:#a19ca3' : 'slate:#938f96',
      6
    )
  }
  const stacks: Vec2 = [2.15, 3.5],
    row = (u: number) => [0, 1, 2, 3].map((i): Vec2 => [u, stacks[0] + 0.17 + i * 0.337])
  shaft(k, [wide - 0.74, wide + 0.012], stacks, 9.6, 14.5, row(wide - 0.37))
  shaft(k, [-0.012, 0.74], stacks, 9.6, 14.5, row(0.37))
  // The stack on the ridge has its pots in two rows, seen from both sides in 2021 and 2026.
  const [u, v]: Vec2[] = [
    [10, 11.2],
    [middle - 0.42, middle + 0.42],
  ]
  shaft(
    k,
    u,
    v,
    12.2,
    13.9,
    [0, 1, 2, 3].flatMap((i): Vec2[] => [-0.21, 0.21].map((d) => [u[0] + 0.16 + i * 0.293, middle + d]))
  )
  const lead = '#a3a7ab'
  const up = Math.atan2(ridge - eaves, middle)
  for (const s of [-1, 1])
    k.box((u[0] + u[1]) / 2, roofAt(v[0]) - 0.02, -(middle + s * 0.52), 1.42, 0.03, 0.3, lead, -s * up)
  // Small vent in the front slope.
  const vent = 2.5
  k.box(10.3, roofAt(vent) + 0.03, -vent, 0.46, 0.03, 0.42, lead, up)
  k.cyl(10.3, roofAt(vent) + 0.17, -vent, 0.06, 0.06, 0.3, '#2f3133', 8)
  k.cyl(10.3, roofAt(vent) + 0.34, -vent, 0.095, 0.075, 0.08, '#2f3133', 8)
}

/** Low wing against the south-west gable, and the white porch in front of it. */
function wing(k: Kit, foot: (u: number, v: number) => number) {
  const [l, near, front] = [wide, 2.95, 1.93]
  const [top, low] = [6.3, 4.8]
  const side: Sash[] = [2.2, 5.1].map((x) => ({ x, w: 1, low: 2.75, top: 4.4, cols: 3, rows: [2, 2] }))
  const under = { ...cellar(2.2, 1), inside: undefined }
  wall(
    k,
    [l, near],
    [out, near],
    [
      [0, top],
      [out - l, low],
    ],
    look,
    { base: 4 }
  )
  wall(k, [out, near], [out, deep], low, look, {
    base,
    lights: [...side, under].map(opening),
    more: () => {
      for (const s of [...side, under]) light(k, s)
    },
  })
  const rear: Sash = { x: 1.1, w: 0.9, low: 2.75, top: 4.3, cols: 3, rows: [2, 2] }
  wall(
    k,
    [out, deep],
    [l, deep],
    [
      [0, low],
      [out - l, top],
    ],
    look,
    { base, lights: [opening(rear)], more: () => light(k, rear) }
  )
  const fall = (top - low) / (out - l),
    lip = 0.18,
    [n, f] = [near - 0.06, deep + 0.06]
  slope(
    k,
    [
      [l, top + 0.05, -n],
      [out + lip, low + 0.05 - lip * fall, -n],
      [out + lip, low + 0.05 - lip * fall, -f],
      [l, top + 0.05, -f],
    ],
    slates
  )
  k.box(out + lip + 0.03, low - lip * fall, -(n + f) / 2, 0.11, 0.1, f - n, iron)
  k.box(out + lip / 2, low - lip * fall - 0.03, -(n + f) / 2, lip, 0.03, f - n, '#4a4946')
  k.box(l + 0.02, top + 0.13, -(n + f) / 2, 0.03, 0.2, f - n, '#9da1a5')

  // The porch: boarded below, a panel and glass above, a door to the basement on the right.
  const roofline = 4.28,
    w = out - l
  const glazed = (lights: Vec2[], z = 0) => {
    const [a, b] = [2.98, 4.06]
    for (const [p, q] of lights) {
      k.box((p + q) / 2, (a + b) / 2, z - 0.005, q - p, b - a, 0.02, 'glass:#4a565c')
      for (const x of [p, q]) k.box(x, (a + b) / 2, z + 0.02, 0.075, b - a, 0.06, white)
    }
    const [p, q] = [lights[0][0], lights.at(-1)![1]]
    k.box((p + q) / 2, b + 0.03, z + 0.02, q - p + 0.08, 0.08, 0.07, white)
    k.box((p + q) / 2, a - 0.03, z + 0.03, q - p + 0.08, 0.06, 0.1, white)
  }
  on(k, [l, front], [out, front], () => {
    const ground = foot(out, front - 0.4)
    sheet(k, 0, w, base, floor + 0.98, 0, white)
    sheet(k, 0, w, 4.1, roofline, 0, white)
    glazed([
      [0.05, 1.12],
      [1.12, w - 0.05],
    ])
    k.box(w / 2, floor - 0.03, 0.02, w, 0.07, 0.07, '#8f8a80')
    // Half-glazed door at the head of the steps.
    const [x, y] = [0.62, floor + 0.51]
    for (const [a, b] of [
      [0.1, 1.08],
      [1.2, w - 0.09],
    ]) {
      const c = (a + b) / 2
      k.box(c, y, 0.012, b - a - 0.1, 0.78, 0.012, dim(white, 0.72))
      k.box(c, y, 0.02, b - a - 0.14, 0.74, 0.014, white)
    }
    k.ball(x + 0.42, floor + 1.02, 0.06, 0.03, 0.03, 0.03, 'metal:#a9a18c')
    const [a, b] = [1.42, 2.18]
    k.box((a + b) / 2, (ground + 1.9) / 2, 0.02, b - a, 1.9 - ground, 0.04, '#dfddd6')
    for (const u of [a, b]) k.box(u, (ground + 1.93) / 2, 0.03, 0.07, 1.93 - ground, 0.07, white)
    k.box((a + b) / 2, 1.93, 0.03, b - a + 0.07, 0.07, 0.07, white)
    for (const [u, v] of [
      [a + 0.17, 1.66],
      [b - 0.17, ground + 0.36],
    ])
      k.box(u, v, 0.043, 0.18, 0.15, 0.008, '#b9b7af')
    k.ball(b - 0.09, 1.0, 0.07, 0.028, 0.028, 0.028, 'metal:#8d8a80')
    pipe(k, w - 0.02, 4.2, ground, 0.09, 0.04)
  })
  on(k, [out, front], [out, near], (d) => {
    sheet(k, 0, d, base, floor + 0.98, 0, white)
    sheet(k, 0, d, 4.1, roofline, 0, white)
    glazed([[0.05, d - 0.05]])
  })
  slope(
    k,
    [
      [l, roofline + 0.1, -(front - 0.12)],
      [out + 0.12, roofline + 0.03, -(front - 0.12)],
      [out + 0.12, roofline + 0.03, -near],
      [l, roofline + 0.1, -near],
    ],
    flat('metal:#7d8386')
  )
  k.box((l + out) / 2 + 0.05, roofline, -(front - 0.1), w + 0.14, 0.13, 0.05, white)
  k.box(out + 0.1, roofline - 0.01, -(front + near) / 2, 0.05, 0.12, near - front + 0.1, white)
  sheetUnder(k, [l, out + 0.12], [front - 0.12, near], roofline - 0.06)
}
/** Underside of a small overhang. */
function sheetUnder(k: Kit, [l, r]: Vec2, [n, f]: Vec2, y: number) {
  k.tri([l, y, -n], [r, y, -f], [r, y, -n], dim(white, 0.7))
  k.tri([l, y, -n], [l, y, -f], [r, y, -f], dim(white, 0.7))
}

/** Slated lean-to between the house and the coach house, against an old brick wall. */
function leanTo(k: Kit) {
  const [[l, r], [near, far]] = [link.u, link.v]
  const old: Look = { ...look, brick: oldGault }
  wall(k, [l, near], [r, near], link.low, old, {
    base,
    lights: [open(1.6, 1.7, 0, 1.9, { deep: 0.12 })],
    more: () => boards(k, 0.75, 2.45, 0, 1.9, -0.1, '#3a4641'),
  })
  wall(k, [r, far], [l, far], link.high + 0.26, old, {
    base,
    more: (w) => k.box(w / 2, link.high + 0.28, -0.11, w, 0.07, 0.27, 'stock:#a89c86'),
  })
  on(k, [l, far - 0.22], [r, far - 0.22], (w) => {
    for (const [a, b] of [[link.high - 0.1, link.high + 0.26]]) sheet(k, 0, w, a, b, 0, '#857b69')
  })
  const fall = (link.high - link.low) / (far - near),
    lip = 0.16
  slope(
    k,
    [
      [l, link.low - lip * fall, -(near - lip)],
      [r, link.low - lip * fall, -(near - lip)],
      [r, link.high, -far],
      [l, link.high, -far],
    ],
    slates
  )
  k.box((l + r) / 2, link.low - lip * fall - 0.05, -(near - lip - 0.04), r - l, 0.1, 0.1, iron)
}

function steps(k: Kit, f: Flight, foot: (u: number, v: number) => number) {
  k.at(f.u, 0, -f.v, 0, () => flight(k, f, floor, foot(f.u, f.v - reach(f))))
}

function house(k: Kit, site: Feature) {
  const level = foundationLevel(site)
  const foot = (u: number, v: number) => (k.scope === 'district' ? terrainHeight(...onHouse(u, v)) - level : 0)
  const [a, b] = [site.points[2], site.points[3]]
  k.at(a[0], 0, a[1], yawOf(a, b), () => {
    roadFront(k)
    gardenFront(k)
    const flush: Vec2 = [2.15, 3.5]
    gable(k, [wide, 0], [wide, deep], flush)
    gable(k, [0, deep], [0, 0], flush)
    mainRoof(k)
    wing(k, foot)
    leanTo(k)
    steps(k, flights.front, foot)
    steps(k, flights.porch, foot)
  })
}

const model: BuildingDetail = {
  id: 'w158932436',
  name: 'Merton House',
  view: [-407.6, -645.9, -384, -631.9, 5.2],
  wall: gault.tint,
  roof: slates.tint,
  eaves,
  roofRise: ridge - eaves,
  mass(k, site) {
    house(k, site)
    paintGardenWall(k)
    paintYardWall(k)
    return true
  },
}
export default model
