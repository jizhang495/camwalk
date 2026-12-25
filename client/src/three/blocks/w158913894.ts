import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { foliage } from '../plants'
import { arcade, frontispiece, screenArch } from '../regional/johnsThirdFront'
import { cobbles, flagstones } from '../regional/johnsThirdGround'
import {
  arcadeFloors,
  arcadeHead,
  courtLevel,
  galleryHalf,
  lineOf,
  middle,
  on,
  terrace,
  terraceHeight,
  throughWest,
  walkDeep,
  westBays,
  westEnd,
  westFront,
  westRiver,
  type Line,
} from '../regional/johnsThirdPlan'
import {
  architrave,
  cornerStones,
  crest,
  face,
  gable,
  honey,
  ketton,
  leadPipe,
  onCourt,
  pale,
  parapet,
  pierced,
  plum,
  river,
  riverFoot,
  rosy,
  roundMerlons,
  sashWall,
  shapedGable,
  slate,
  slope,
  squareDormer,
  stack,
  stained,
  strings,
  storeys,
  tallLight as first,
  topLight as second,
  type Sash,
  upperString,
} from '../regional/johnsThirdWork'
import {
  block,
  headAt,
  hole as holeOf,
  lead,
  sheet,
  stoneLight,
  up,
  weathered,
  type Hole,
  type Light,
  type Point,
} from '../regional/magdaleneCourt'
import { flowering } from '../regional/newCourtBorder'
import type { BuildingDetail } from './types'

// West range of Third Court, St John's College, 1669–73. An open arcade of six
// bays stands on each side of the frontispiece. The seventh bay to the north is
// a screen with a tall arch that lets light into the Old Library. The river
// front has four chimney-breasts, and the Bridge of Sighs of 1831 leaves from
// its middle bay. The spacing follows the map, the 2022 survey and photographs.
// https://www.british-history.ac.uk/rchme/cambs/pp187-202
// https://historicengland.org.uk/listing/the-list/list-entry/1332216
// Court front, 16 February 2011, 29 December 2018:
// https://commons.wikimedia.org/wiki/File:St_John%27s_College,_Cambridge_third_court_01.JPG
// https://www.geograph.org.uk/photo/6010739
// River front, 16 February 2011, 23 May 2026:
// https://commons.wikimedia.org/wiki/File:Bridge_of_Sighs_(Cambridge),_view_from_04.JPG
// https://commons.wikimedia.org/wiki/File:1326664_I_ST_JOHN_S_COLLEGE_NEW_BRIDGE_Cambridge_20260523_0002.jpg
const both = [-1, 1]
const grey = 'stock:#8f8478',
  soot = 'stock:#7d746b',
  damp = 'portland:#9c917d'
const { string, embrasure, gutter } = storeys
const ridge = 13.25

function courtFront(k: Kit, w: number, base: number) {
  const upper = westBays.slice(0, 12)
  const [left, right] = [middle.x - middle.half, middle.x + middle.half]
  arcade(k, base)
  // The end bay by the south range is brick with a window.
  const plain = westBays[0]
  k.at(0, 0, 0, 0, () =>
    sashWall(
      k,
      plain.w,
      base,
      [
        [0, 3.16],
        [plain.w, 3.16],
      ],
      plum,
      [{ x: plain.x, sill: 1.1, h: 1.62, transom: 1.05, w: 1.1 }]
    )
  )
  for (const [from, to, bays] of [
    [0, left, upper.slice(0, 7)],
    [right, westEnd, upper.slice(7)],
  ] as const) {
    const set = bays.flatMap(({ x }) => [first(x - from), second(x - from)])
    k.at(from, 0, 0, 0, () => {
      sashWall(
        k,
        to - from,
        3.98,
        [
          [0, embrasure - 0.55],
          [to - from, embrasure - 0.55],
        ],
        plum,
        set
      )
      // Brick aprons link the windows of each bay.
      for (const { x } of bays)
        for (const [low, high] of [
          [4.0, 5.18],
          [7.56, 8.31],
        ])
          k.box(x - from, (low + high) / 2, 0.0, 1.62, high - low, 0.07, plum)
    })
    strings(k, from, to === westEnd ? w : to, upperString, [
      ...bays.map(({ x }): [number, number] => [x, 1.5]),
      ...(to === westEnd ? [[(westEnd + w) / 2, 0.5] as [number, number]] : []),
    ])
  }
  screenArch(k, westEnd, w)
  // A lead flat covers the walk where the storeys stop short of the library.
  const rear = -walkDeep - 0.3
  sheet(k, [westEnd, 3.98, -0.4], [w, 3.98, -0.4], [w, 3.98, rear], [westEnd, 3.98, rear], lead)
  k.at(0, 0, rear, Math.PI, () => pierced(k, -w, -westEnd, base, 3.98, 0, plum, []))
  k.box((westEnd + w) / 2, 4.02, rear + 0.1, w - westEnd, 0.12, 0.34, stained)
  cornerStones(k, westEnd - 0.02, -1, 4.02, 9.7, honey)
  frontispiece(k, base)
  // Round-headed merlons stand over the piers, with the dormers between.
  const south = westBays.slice(1, 8).map((b) => b.x - b.w / 2)
  south[6] = left
  const north = westBays.slice(7).map((b) => b.x - b.w / 2)
  parapet(k, roundMerlons(0, left + 0.1, embrasure, south), string, rosy)
  parapet(k, roundMerlons(right - 0.1, w, embrasure, [...north, w]), string, rosy)
  for (const { x } of upper) squareDormer(k, x, embrasure - 0.1, -0.78, { w: 1.4, h: 1.2, deep: 1.2 })
  // Vents at the foot of the first floor.
  for (const x of [westBays[1].x, westBays[8].x + 0.5, westBays[10].x - 0.4]) {
    k.box(x, 4.13, 0.06, 0.5, 0.2, 0.1, 'enamel:#2b2826')
  }
}

const stacks = [5, 12.5, 21.5, 29]
/** The river front, from the north corner by the library to the south range. */
function riverFront(k: Kit, w: number, base: number) {
  const place = (s: number) => w + 0.5 - s
  const breasts = stacks.map(place)
  // Pairs of lights and single lights, from the south.
  const pairs = [2.05, 9.2, 15.5, 24.9, 32.3].map(place),
    singles = [3.45, 6.55, 10.95, 14, 23.1, 27.45, 30.55].map(place)
  const door: Hole = { x: (14.43 + 16.37) / 2, w: 2 * galleryHalf, low: 1.5, high: 5.6 }
  const gothic: Light = {
    x: place(17.35),
    sill: 1.75,
    w: 0.72,
    h: 1.55,
    lights: 1,
    arch: { rise: 0.5, crown: 0.2 },
    hood: 'arch',
    jamb: 0.16,
    tone: 'portland:#ddd2bd',
  }
  const set: Sash[] = []
  for (const [x, wide] of [...pairs.map((x) => [x, 1.12]), ...singles.map((x) => [x, 0.56])]) {
    const part = { x, w: wide, lights: wide > 1 ? 2 : 1, tone: pale }
    set.push({ ...part, sill: 1.6, h: 1.75, transom: 1.18, flat: true })
    if (Math.abs(x - door.x) > 1.7) set.push({ ...part, sill: 4.95, h: 1.7, transom: 1.14, flat: true })
    set.push({ ...part, sill: 8.2, h: 1.42 })
  }
  set.push({ x: door.x, w: 1.12, sill: 8.2, h: 1.42, tone: pale })
  sashWall(
    k,
    w,
    base,
    [
      [0, string],
      [w, string],
    ],
    river,
    set,
    [door, holeOf(gothic)]
  )
  stoneLight(k, gothic, river)
  riverFoot(k, 0, w, base, 0, 0.17, 'portland:#c4b79f')
  // Brick bands between the storeys, stepped around the breasts.
  const bands: [number, number, number, string][] = [
    [4.12, 0.16, 0.05, 'stock:#b58f84'],
    [4.28, 0.05, 0.07, 'stock:#9c8678'],
    [7.32, 0.16, 0.05, 'stock:#b58f84'],
    [7.48, 0.05, 0.07, 'stock:#9c8678'],
  ]
  for (const [y, h, out, tint] of bands) {
    // The gallery passes through the lower band.
    const runs =
      y < 6
        ? [
            [0, door.x - 1.2],
            [door.x + 1.2, w],
          ]
        : [[0, w]]
    for (const [a, b] of runs) k.box((a + b) / 2, y + h / 2, out / 2 - 0.05, b - a, h, out + 0.1, tint)
  }
  const cap: [number, number, number, string][] = [
    [string - 0.18, 0.08, 0.05, ketton],
    [string - 0.1, 0.1, 0.12, stained],
    [string, 0.04, 0.15, weathered],
  ]
  strings(k, 0, w, cap)
  for (const x of breasts) {
    block(k, x - 0.95, x + 0.95, -0.4, 0.32, base, 10.5, river)
    riverFoot(k, x - 0.98, x + 0.98, base, 0.02, 0.47, 'portland:#c4b79f')
    for (const [y, h, out, tint] of [...bands, ...cap])
      k.box(x, y + h / 2, 0.14, 1.9 + 2 * out, h, 0.38 + 2 * out, tint)
    block(k, x - 0.95, x + 0.95, -0.95, 0.32, 10.4, 11.4, river)
    k.box(x, 11.42, -0.32, 1.98, 0.09, 1.34, stained)
    stack(k, x, -0.33, { w: 1.62, d: 1.24, base: 11.4, top: 16.1, tint: 'stock:#cf9a8c' })
  }
  // Merlons between the breasts, over the brick between the windows.
  const spans = [
    0,
    ...breasts
      .slice()
      .reverse()
      .flatMap((x) => [x - 0.94, x + 0.94]),
    w,
  ]
  for (let i = 1; i < spans.length; i += 2) {
    const [a, b] = [spans[i - 1], spans[i]]
    const n = Math.max(1, Math.round((b - a) / 2.45))
    parapet(
      k,
      roundMerlons(
        a,
        b,
        embrasure,
        Array.from({ length: n }, (_, j) => a + ((b - a) * (j + 0.5)) / n)
      ),
      string,
      river
    )
  }
  for (const s of [1.05, 7.55, 13.1, 26.1, 31.45]) leadPipe(k, place(s), -0.1, 10.3)
  cornerStones(k, w, -1, 0.1, 10.2)
  cornerStones(k, 0, 1, 0.1, 10.2)
}

/** End walls: bands from the river front and a shaped gable with a round window. */
function endWall(
  k: Kit,
  w: number,
  base: number,
  windows: number | undefined,
  brick: string,
  open: Hole[] = []
) {
  const set: Sash[] = windows
    ? [
        { x: windows, sill: 1.6, h: 1.75, transom: 1.18, tone: pale, flat: true },
        { x: windows, sill: 4.95, h: 1.7, transom: 1.14, tone: pale, flat: true },
        { x: windows, sill: 8.2, h: 1.42, tone: pale },
      ]
    : []
  sashWall(
    k,
    w,
    base,
    [
      [0, string],
      [w, string],
    ],
    brick,
    set,
    open
  )
  gable(
    k,
    shapedGable(0, w, { low: string, foot: 11.2, shoulder: 13.45, head: 1.12, apex: 14.7 }),
    string,
    brick,
    {
      eye: [w / 2, 12.12],
      r: 0.7,
    }
  )
  strings(k, 0, w, [
    [4.12, 0.21, 0.06, 'stock:#a98a80'],
    [7.32, 0.21, 0.06, 'stock:#a98a80'],
    [string - 0.16, 0.16, 0.06, 'stock:#a98a80'],
    [string, 0.05, 0.1, stained],
  ])
}

/**
 * Skewed stone plinth in the corner by the south range, with broad weathered
 * courses and white flowers in the open joints, as in May 2026.
 * https://commons.wikimedia.org/wiki/File:1332216_(I)_ST_JOHN%27S_COLLEGE,_THE_BUILDINGS_SURROUNDING_THE_THIRD_COURT,_Cambridge_20260523_0003.jpg
 */
function tabling(k: Kit, w: number, base: number) {
  const n = 6,
    from = 0.7,
    step = 2.4 / n,
    joint = 'stone:#4a4538'
  const tints = ['#a29a88', '#8d8570', '#aaa394', '#938b76', '#b1aa9b', '#a39b88']
  for (let i = 0; i < n; i++) {
    // Each course is shorter and further back than the one below.
    const y = -1.25 + i * step,
      high = y + step,
      l = from + ((w - from) * i) / (n + 0.4),
      out = 1.5 * (1 - i / n) + 0.1,
      inner = out - 0.25
    const tint = 'stone:' + tints[i]
    sheet(k, [l, i ? y - 0.1 : base, out], [w, i ? y - 0.1 : base, out], [w, y, out], [l, y, out], damp)
    sheet(k, [l, y, out], [w, y, out], [w, high, inner], [l + 0.55, high, inner], tint)
    k.tri([l, y, out], [l + 0.55, high, inner], [l + 0.3, y, -0.05], tint)
    if (!i) sheet(k, [l, base, 0], [l, base, out], [l, y, out], [l, y, 0], damp)
    /** An open joint on the sloping face, between two heights given as parts of the course. */
    const mark = (u: number, U: number, t: number, T: number) => {
      const at = (x: number, part: number): Point => [x, y + part * step + 0.006, out - part * 0.25 + 0.006]
      sheet(k, at(u, t), at(U, t), at(U, T), at(u, T), joint)
    }
    if (i) mark(l + 0.03, w, 0, 0.05)
    // Upright joints break over one another.
    for (let u = l + 0.75 + 0.42 * (i % 2); u < w - 0.2; u += 0.94 + 0.13 * ((i * 5) % 3))
      mark(u, u + 0.018, 0.04, 1)
  }
  for (const [u, y, across, tall, heads] of [
    [3.25, -0.3, 0.75, 0.5, 11],
    [3.85, 0.1, 0.7, 0.5, 10],
    [4.55, 0.15, 1, 0.72, 16],
    [3, -0.95, 0.7, 0.36, 6],
    [4.6, -0.75, 0.8, 0.55, 10],
  ])
    flowering(k, u, y, 1.6 - ((y + 1.25) / step) * 0.25, across, tall, valerian, blossom, heads, u * 7)
}
const valerian = foliage('#63814a'),
  blossom = foliage('#eceade')

/** A raking buttress of brick with stone up its edge, built in the eighteenth century. */
function raking(k: Kit, p: Vec2, yaw: number, base: number) {
  const half = 0.5
  // Distance out from the corner and height, from the foot to the head.
  const line: Vec2[] = [
    [2.7, base],
    [2.7, 1.2],
    [2.25, 1.75],
    [2.05, 5.1],
    [1.55, 5.75],
    [1.45, 7.3],
    [0.85, 8.2],
    [0.75, 9.1],
    [0, 9.95],
  ]
  k.at(p[0], 0, p[1], yaw, () => {
    for (let i = 1; i < line.length; i++) {
      const [z, y] = line[i - 1],
        [v, h] = line[i]
      const steep = Math.abs(v - z) < 0.25
      sheet(k, [-half, y, z], [half, y, z], [half, h, v], [-half, h, v], steep ? 'stock:#dba188' : stained)
      for (const s of both)
        k.at(s * half, 0, 0, (s * Math.PI) / 2, () => {
          // Outwards is to the left on the right-hand face.
          const p0: Point = [-s * z, y, 0],
            p1: Point = [-s * v, h, 0],
            q0: Point = [s * 0.4, y, 0],
            q1: Point = [s * 0.4, h, 0]
          if (s > 0) sheet(k, p0, q0, q1, p1, 'stock:#e2a78c')
          else sheet(k, q0, p0, p1, q1, 'stock:#e2a78c')
        })
      if (!steep) {
        const run = Math.hypot(v - z, h - y)
        k.box(
          0,
          (y + h) / 2 + 0.03,
          (z + v) / 2,
          2 * half + 0.1,
          0.1,
          run + 0.1,
          'portland:#c9bda5',
          Math.atan2(h - y, z - v)
        )
        continue
      }
      const n = Math.max(1, Math.round((h - y) / 0.44))
      for (let j = 0; j < n; j++) {
        const t = (j + 0.5) / n
        const deep = j % 2 ? 0.34 : 0.54
        k.box(
          0,
          y + (h - y) * t,
          z + (v - z) * t - deep / 2 + 0.015,
          2 * half + 0.03,
          (h - y) / n - 0.02,
          deep,
          j % 3 ? pale : 'portland:#cbbda4'
        )
      }
    }
  })
}

/** The low grey range on the old foot-wharf, from the library to the bridge. */
function annexe(k: Kit, base: number) {
  const from = -3.7,
    to = 14.05,
    out = 2.25,
    high = 2.0
  const w = to - from
  const lights = [1.2, 3.5, 6.4, 9.0, 11.7, 15.4]
  // The wharf goes on below the bridge as a low stone ledge.
  block(k, to - 0.02, 18.05, -0.1, out + 0.08, base, -0.42, damp)
  k.at(from, 0, out, 0, () => {
    const holes = lights.map((x, i): Hole => ({ x, w: i % 3 ? 1.3 : 0.62, low: 0.68, high: 1.42 }))
    const door: Hole = { x: 2.35, w: 0.74, low: -1.35, high: 0.62 }
    pierced(k, 0, w, -0.55, high, 0, grey, [...holes, door])
    pierced(k, 0, w, base, -0.55, 0, damp, [door])
    riverFoot(k, 0, w, base, -1.1, 0.14, damp)
    for (const h of holes) {
      const { x, low, high } = h
      k.box(x, (low + high) / 2, -0.16, h.w, high - low, 0.03, 'glass:#1f2733')
      const lights = h.w > 1 ? 2 : 1
      for (const s of both)
        k.box(x + s * (h.w / 2 - 0.04), (low + high) / 2, -0.05, 0.1, high - low, 0.14, damp)
      if (lights > 1) k.box(x, (low + high) / 2, -0.06, 0.09, high - low, 0.12, damp)
      k.box(x, high + 0.02, 0.0, h.w + 0.16, 0.1, 0.16, damp)
      k.box(x, low - 0.05, 0.02, h.w + 0.2, 0.09, 0.2, damp)
      // Pierced stone quatrefoils fill the lights.
      for (let i = 0; i < lights; i++) {
        const u = x + (lights > 1 ? (i - 0.5) * h.w * 0.46 : 0)
        for (const a of both)
          for (const b of both)
            k.rod(u, (low + high) / 2, -0.12, u + a * 0.2, (low + high) / 2 + b * 0.24, -0.12, 0.022, damp, 5)
        for (const [a, b] of [
          [0, 0.2],
          [0, -0.2],
          [0.16, 0],
          [-0.16, 0],
        ])
          k.box(u + a, (low + high) / 2 + b, -0.12, 0.055, 0.055, 0.05, damp, 0, 0, Math.PI / 4)
      }
    }
    k.box(door.x, -0.4, -0.3, 0.74, 2.1, 0.05, '#17181a')
    for (const s of both) k.box(door.x + s * 0.4, -0.4, -0.1, 0.08, 2.05, 0.24, damp)
    k.box(door.x, 0.63, -0.1, 0.9, 0.1, 0.26, damp)
    k.box(door.x, -1.4, 0.1, 1.0, 0.16, 0.5, damp)
    k.box(w / 2, high + 0.03, 0.02, w + 0.06, 0.12, 0.2, stained)
    k.box(w / 2, high + 0.28, -0.14, w, 0.42, 0.3, soot)
    const n = Math.round(w / 1.02)
    for (let i = 0; i < n; i++) {
      const x = (w * (i + 0.5)) / n
      k.box(x, high + 0.68, -0.14, 0.56, 0.42, 0.3, soot)
      k.box(x, high + 0.92, -0.14, 0.66, 0.09, 0.42, stained)
      k.box(x + w / n / 2, high + 0.51, -0.14, w / n - 0.54, 0.07, 0.4, stained)
    }
    // The ends, and a lead flat behind the battlements.
    k.at(0, 0, -out - 1.2, -Math.PI / 2, () => pierced(k, 0, out + 1.2, base, high + 0.45, 0, grey, []))
    sheet(
      k,
      [0, high + 0.12, 0],
      [w, high + 0.12, 0],
      [w, high + 0.12, -out - 0.1],
      [0, high + 0.12, -out - 0.1],
      lead
    )
  })
}

function roofs(k: Kit) {
  // Both slopes start in lead gutters behind the parapets.
  const front = (x: number, back: number, y: number) => up(on(westFront, x, -back), y)
  const depth = 6.3,
    mid = depth / 2
  const [s, n] = [0.35, westEnd - 0.35]
  slope(k, front(s, 0.62, gutter), front(n, 0.62, gutter), front(n, mid, ridge), front(s, mid, ridge), slate)
  slope(
    k,
    front(n, depth - 0.6, gutter),
    front(s, depth - 0.6, gutter),
    front(s, mid, ridge),
    front(n, mid, ridge),
    slate
  )
  crest(k, front(s, mid, ridge), front(n, mid, ridge))
  sheet(
    k,
    front(0, 0.2, gutter),
    front(westEnd, 0.2, gutter),
    front(westEnd, 0.75, gutter),
    front(0, 0.75, gutter),
    lead
  )
  sheet(
    k,
    front(0, depth - 0.8, gutter),
    front(westEnd, depth - 0.8, gutter),
    front(westEnd, depth - 0.1, gutter),
    front(0, depth - 0.1, gutter),
    lead
  )
  // Square dormers on the river side, one in each bay.
  const turn = lineOf(westRiver.a, westRiver.b)
  const yaw = Math.atan2(turn.n[0], turn.n[1])
  for (const s of [1.95, 8.75, 16.6, 25.2, 32]) {
    const p = on(westRiver, westRiver.w + 0.5 - s, -0.85)
    k.at(p[0], 0, p[1], yaw, () => squareDormer(k, 0, embrasure - 0.1, 0, { w: 1.4, h: 1.2, deep: 1.2 }))
  }
}

/** The way through to the Bridge of Sighs, from the arcade to the river wall. */
function approach(k: Kit, base: number) {
  const [as, an, bn, bs] = throughWest
  const stone = 'portland:#cbbda3',
    high = 5.6
  const wallOf = (a: Vec2, b: Vec2) => {
    const l = lineOf(a, b)
    k.at(a[0], 0, a[1], Math.atan2(l.n[0], l.n[1]), () => {
      pierced(k, 0, l.w, base, high, 0, stone, [])
      for (const x of [0.12, l.w * 0.5, l.w - 0.12]) k.box(x, 2.6, 0.04, 0.16, 5.4, 0.12, ketton)
      k.box(l.w / 2, 4.25, 0.04, l.w, 0.12, 0.14, ketton)
    })
  }
  wallOf(bs, as)
  wallOf(an, bn)
  sheet(k, up(as, high), up(an, high), up(bn, high), up(bs, high), '#aaa08b')
  // Four-centred arch between the walk and the vaulted way.
  const line = lineOf(on(westFront, 0, -walkDeep), on(westFront, 1, -walkDeep))
  const at = (p: Vec2) => (p[0] - line.a[0]) * line.u[0] + (p[1] - line.a[1]) * line.u[1]
  k.at(line.a[0], 0, line.a[1], Math.atan2(line.n[0], line.n[1]), () => {
    const [l, r] = [at(as), at(an)],
      half = (r - l) / 2,
      x = (l + r) / 2
    for (let i = 0; i < 12; i++) {
      const p = -1 + i / 6,
        q = p + 1 / 6
      const y = (u: number) => 2.75 + 0.78 * headAt(Math.min(1, Math.abs(u)), 0.2)
      sheet(
        k,
        [x + p * half, y(p), 0.02],
        [x + q * half, y(q), 0.02],
        [x + q * half, 3.7, 0.02],
        [x + p * half, 3.7, 0.02],
        ketton
      )
      k.rod(x + p * half, y(p), 0.04, x + q * half, y(q), 0.04, 0.05, honey, 6)
    }
  })
}

function floors(k: Kit) {
  // Flags lie in the walk and as a margin in front of it, then cobbles.
  for (const { corners } of arcadeFloors) {
    const [a, b, c, d] = corners.map(([x, y, z]): Point => [x, y - courtLevel, z])
    sheet(k, a, b, c, d, corners[0][1] === corners[1][1] ? flagstones : cobbles)
  }
  const wide = (x: number, out: number, y: number): Point => up(on(westFront, x, out), y - courtLevel)
  // Large flags carry the way across the court on into the middle arch.
  const [l, r] = [middle.x - 1.05, middle.x + 1.4]
  sheet(
    k,
    wide(l, -walkDeep, 1.71),
    wide(l, 0.9, 1.71),
    wide(r, 0.9, 1.71),
    wide(r, -walkDeep, 1.71),
    flagstones
  )
  const at = (x: number, out: number) => wide(x, out, terraceHeight(x, out) + 0.008)
  const [a, b] = [middle.x - 0.92, middle.x + 0.92]
  for (const [near, far] of [
    [0.88, terrace.flat],
    [terrace.flat + 0.001, terrace.foot],
  ])
    sheet(k, at(a, near), at(a, far), at(b, far), at(b, near), flagstones)
  // Low stone walls stand on both sides of the ramp up to the bridge.
  const side = (s: number) => {
    const p = on(westFront, middle.x + s * 0.99, -0.42),
      q = throughWest[s < 0 ? 0 : 1]
    const l = lineOf(p, q)
    const rise = (t: number) => 0.32 + t * 0.86
    k.at(p[0], 0, p[1], Math.atan2(l.n[0], l.n[1]), () => {
      const y = [rise(0) + 0.78, rise(1) + 0.78]
      for (const z of both) {
        const v = z * 0.07
        if (z > 0) sheet(k, [0, -0.7, v], [l.w, -0.7, v], [l.w, y[1], v], [0, y[0], v], ketton)
        else sheet(k, [l.w, -0.7, v], [0, -0.7, v], [0, y[0], v], [l.w, y[1], v], ketton)
      }
      k.box(
        l.w / 2,
        (y[0] + y[1]) / 2 + 0.04,
        0,
        Math.hypot(l.w, y[1] - y[0]),
        0.1,
        0.24,
        honey,
        0,
        0,
        Math.atan2(y[1] - y[0], l.w)
      )
    })
  }
  both.forEach((s) => side(s))
}

const model: BuildingDetail = {
  id: 'w158913894',
  name: 'Third Court west range, St John’s College',
  partOf: 'w158913891',
  view: [-87.6, -477.8, -103.3, -485, 5],
  wall: plum,
  roof: slate,
  roofRise: ridge - gutter,
  eaves: string,
  mass(k, site) {
    onCourt(k, site, () => {
      face(k, site, westFront, (w, base) => courtFront(k, w, Math.min(base, -1.2)))
      face(k, site, westRiver, (w) => {
        const base = -1.95
        riverFront(k, w, base)
        annexe(k, base)
      })
      const south: Line = lineOf(westRiver.b, westFront.a),
        north: Line = lineOf(on(westFront, westEnd), westRiver.a)
      face(k, site, south, (w) => {
        endWall(k, w, -1.95, 2.95, river)
        riverFoot(k, 0, 4.7, -1.95, 0, 0.17, 'portland:#c4b79f')
        tabling(k, 4.92, -1.95)
        cornerStones(k, 0, 1, 0.1, 10.2)
      })
      face(k, site, north, (w, base) => {
        // The arcade runs on below this wall to the bay by the library.
        endWall(k, w, base, undefined, plum, [
          { x: walkDeep / 2, w: walkDeep + 0.06, low: base, high: arcadeHead },
        ])
        cornerStones(k, w, -1, 0.1, 10.2)
      })
      const [n, r] = [north.n, westRiver.n]
      raking(k, westRiver.a, Math.atan2(n[0] + r[0], n[1] + r[1]), -1.9)
      roofs(k)
      approach(k, -0.9)
      floors(k)
    })
    return true
  },
}
export default model
