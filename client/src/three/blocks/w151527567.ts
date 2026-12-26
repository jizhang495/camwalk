import type { Vec2 } from '../../geo'
import { wallProfile, foundationLevel } from '../foundations'
import type { Kit } from '../kit'
import { downpipe, pitch, plate, rect, type Point } from '../regional/magdaleneRiver'
import { outline, pierced, type Hole } from '../regional/quaysideParts'
import {
  black,
  brickwork,
  buff,
  cedar,
  clear,
  frenchBay,
  garland,
  gault,
  graphite,
  helix,
  ironWindow,
  metalWindow,
  newer,
  planter,
  rail,
  steel,
  unionFlag,
  zinc,
  zincWall,
  type Pane,
} from '../regional/varsityParts'
import {
  front,
  north,
  pots,
  raised,
  rear,
  setBack,
  store,
  terrace,
  varsityId,
  varsityPlan,
  yard,
  type Varsity,
} from '../regional/varsityPlan'
import { along } from '../regional/wallFrame'
import type { BuildingDetail } from './types'

// The Varsity Hotel of 2008-10, the C19 warehouse beside it, once the Glassworks shop, and the
// low pavilion of its gym. The map draws them as one outline.
// https://cambridge2000.com/cambridge2000/html/2010/PA3046839e.html (30 October 2010)
// https://www.geograph.org.uk/photo/4620860 (19 August 2015, the Helix relief)
// https://www.geograph.org.uk/photo/4620785 (19 August 2015, from Richmond Terrace)
// https://www.geograph.org.uk/photo/6297012 (15 October 2019, the whole group)
// https://www.geograph.org.uk/photo/7507382 (8 June 2023, the alley of the River Bar)
// Levels follow the 2022 lidar surface. The front is scaled from the 2010 view, whose storeys and
// openings repeat. The yard side, the west end and most of the south front have not been
// photographed: their windows are estimates. Heights are above the foundation, and the lane lies
// 0.36 m over it.
const lane = 0.36,
  brick = 15.45,
  fifth = 18.35,
  sixth = 21.3,
  upper = 22.05
const floors = [0, 1, 2, 3].map((i) => lane + 3.5 + i * 2.92)
const tall = 2.27
// Warehouse: eaves of the long part and of the raised bay, and the rise of the slate.
const low = 9.5,
  high = 10.95,
  slope = 0.42
const slate = 'slate:#bcbfca',
  gutter = 'enamel:#232628'
const blooms = ['#c9415c', '#e3a0b4', '#e9d9c6', '#a63d7a', '#d8683f']

type Shape = Varsity & { foot: (a: Vec2, b: Vec2) => number }
const top = (k: Kit, ring: Vec2[], y: number, tint: string) =>
  pitch(
    k,
    ring.map(([x, z]): Point => [x, y, z]),
    tint
  )

/** The brick front to the lane: three wide bays through four floors over the doors. */
function lanefront(k: Kit, base: number) {
  const bays = [
    { x: 2.65, w: 3.6, from: 0, to: 0.64, lights: 2 },
    { x: 7.11, w: 3.5, from: 0.28, to: 0.61, lights: 1 },
    { x: 11.6, w: 3.4, from: 0, to: 0.5, lights: 2 },
  ]
  const deck = lane + 3.25
  const holes = floors.flatMap((sill) => bays.map((b) => ({ ...b, sill, h: tall })))
  brickwork(k, rect(0, deck, front, brick), holes, buff, 0.3)
  for (const o of holes) frenchBay(k, o, o.from, o.to, o.lights)
  k.box(front / 2, brick + 0.03, 0, front + 0.06, 0.08, 0.34, graphite)

  // Ground floor: the relief, the gates of the yard and the door of the hotel.
  const h = 2.88,
    sill = lane + 0.03,
    [slab, gate, door] = bays
  brickwork(k, rect(0, base, 4.9, deck), [{ x: slab.x, sill, w: slab.w, h }], buff, 0.12, 'enamel:#2c2d2e')
  helix(k, slab.x, sill + h / 2, slab.w - 0.06, h - 0.06)
  const deep = 0.55
  brickwork(
    k,
    rect(4.9, base, front, deck),
    [gate, door].map(({ x, w }) => ({ x, sill, w, h })),
    buff,
    deep
  )
  cedar(k, gate.x - gate.w / 2, gate.x + gate.w / 2, sill, sill + h, -deep + 0.03)
  // A wicket in its frame, and the runner of the gate.
  k.box(gate.x - 0.75, sill + 1.12, -deep + 0.05, 0.05, 2.2, 0.03, 'matte:#6f3a22')
  k.box(gate.x + 0.35, sill + 1.12, -deep + 0.05, 0.05, 2.2, 0.03, 'matte:#6f3a22')
  k.box(gate.x - 0.2, sill + 2.24, -deep + 0.05, 1.15, 0.05, 0.03, 'matte:#6f3a22')
  k.box(gate.x + gate.w / 2 - 0.07, sill + h / 2, -deep + 0.09, 0.05, h, 0.06, steel)
  const l = door.x - door.w / 2
  k.box(door.x, sill + h - 0.19, -0.3, door.w, 0.38, 0.12, 'matte:#54291d')
  k.box(door.x, sill + (h - 0.38) / 2, -deep, door.w, h - 0.38, 0.03, 'glass:#26333a')
  for (const x of [l + 0.04, l + 1.25, l + 2.28, l + door.w - 0.04])
    k.box(x, sill + (h - 0.38) / 2, -deep + 0.03, 0.06, h - 0.38, 0.08, graphite)
  k.box(door.x, sill + 0.05, -deep + 0.03, door.w, 0.1, 0.08, graphite)
  for (const x of [l + 2.13, l + 2.43])
    k.rod(x, sill + 0.35, -deep + 0.12, x, sill + 1.95, -deep + 0.12, 0.02, steel, 7)
  k.sign(l + 0.65, sill + 1.5, -deep + 0.03, 1.1, 0.2, 'The Varsity Hotel', 'transparent', '#e6ebe8', 0, {
    border: false,
    font: 'Georgia,serif',
    weight: 700,
    height: 0.62,
    pixelsPerMetre: 460,
  })
  for (const x of [0.42, 4.9, 9.38, front - 0.35]) {
    k.box(x, sill + h - 0.1, 0.09, 0.2, 0.2, 0.18, 'enamel:#7d858a')
    k.box(x, sill + h - 0.21, 0.09, 0.15, 0.02, 0.13, '#efe6cc')
  }
  garland(k, l - 0.22, l + door.w + 0.18, lane + 0.7, sill + h + 0.05, blooms)
  for (const [x, out] of pots.hotel) planter(k, x, out, lane)
  k.box(front - 0.28, lane + 1.45, 0.02, 0.1, 0.24, 0.04, graphite)
  unionFlag(k, 4.92, floors[0] + 1.55)
}

/** A brick wall of the hotel with its windows. */
function plain(k: Kit, a: Vec2, b: Vec2, foot: number, panes: (w: number) => Pane[]) {
  along(k, a, b, (w) => {
    const open = panes(w)
    brickwork(k, rect(0, foot, w, brick), open, buff, 0.14)
    for (const o of open) metalWindow(k, o, { lights: o.lights, panel: o.panel })
    k.box(w / 2, brick - 0.02, 0.01, w, 0.07, 0.06, graphite)
  })
}
const column = (x: number, w: number, from = 0, panel = 1.15, lights = 1): Pane[] =>
  floors.slice(from).map((sill) => ({ x, sill, w, h: tall, panel, lights }))

function tower(k: Kit, { p, at, foot }: Shape) {
  const south = p[3],
    corner = p[4],
    west = p[2],
    inner = p[1],
    back = at(north, rear)
  const A = at(front, 0),
    C = at(front, setBack),
    D = at(north, setBack)
  along(k, corner, A, () => lanefront(k, foot(corner, A)))
  // The return above the pavilion, the wall that stands back and the one over the warehouse.
  plain(k, A, C, 2, () => column(2.05, 1.15, 1))
  plain(k, C, D, 2, () => column(1.75, 2.35, 0, 1.15, 2))
  plain(k, D, back, 4, () => [])
  // Around the yard.
  plain(k, back, inner, foot(back, inner), (w) => [...column(3.4, 1.15), ...column(w - 3, 1.15)])
  plain(k, inner, west, foot(inner, west), () => [...column(4.45, 1.05), ...column(8.9, 1.05)])
  plain(k, west, south, foot(west, south), () => column(4.3, 1.5, 0, 0, 2))
  // Maltings Yard: tall windows in pairs of columns, read near the lane and repeated from there.
  along(k, south, corner, (w) => {
    const base = foot(south, corner)
    const xs = [2.4, 5.4, 9, 12, 15.6, 18.6, 22.6, 26.2].map((d) => w - d)
    const doors: Hole[] = [
      { x: w - 2.4, sill: 0.42, w: 1.1, h: 2.45 },
      { x: w - 9.4, sill: 0.3, w: 2.9, h: 2.5 },
      { x: w - 20.6, sill: 0.02, w: 1.1, h: 2.45 },
    ]
    const open = floors.flatMap((sill) => xs.map((x) => ({ x, sill, w: 1.05, h: tall })))
    brickwork(k, rect(0, base, w, brick), [...open, ...doors], buff, 0.14)
    for (const o of open) metalWindow(k, o, { transom: 0.36 })
    for (const o of doors) {
      k.box(o.x, o.sill + o.h / 2, -0.12, o.w, o.h, 0.04, black)
      const n = Math.round(o.w / 0.14)
      for (let i = 1; i < n; i++)
        k.box(o.x + (i / n - 0.5) * o.w, o.sill + o.h / 2, -0.09, 0.03, o.h - 0.1, 0.03, 'enamel:#3b3f42')
    }
    for (const d of [5.4, 13.6, 16.4]) {
      k.box(w - d, 1.7, 0.01, 1, 0.7, 0.04, graphite)
      for (let i = 0; i < 6; i++) k.box(w - d, 1.42 + i * 0.11, 0.035, 0.9, 0.03, 0.05, 'enamel:#4c5257', 0.6)
    }
    k.box(w / 2, brick - 0.02, 0.01, w, 0.07, 0.06, graphite)
    for (const x of [0.4, w - 7.2, w - 17.1]) downpipe(k, x, base, brick, graphite, 0.08)
  })

  // Two storeys of zinc, back from the lane behind a terrace and flush with the other walls.
  const step = 12.5,
    glazed = 3
  const box = (h: number) => (w: number) => rect(0, brick, w, h)
  zincWall(
    k,
    south,
    at(0, terrace),
    (w) => [
      [0, brick],
      [w, brick],
      [w, fifth],
      [w - 2.2, fifth],
      [w - 2.2, sixth],
      [0, sixth],
    ],
    (w) => [
      ...[3.4, 9.2, 15, 20.8].flatMap((d): Pane[] => [
        { x: w - d, sill: brick + 0.45, w: 2.5, h: 2, lights: 2 },
        { x: w - d, sill: fifth + 0.3, w: d < 4 ? 1.9 : 3.4, h: 2, lights: 2 },
      ]),
    ]
  )
  zincWall(k, west, south, box(sixth), (w) => [
    { x: w / 2, sill: brick + 0.45, w: 2.4, h: 2, lights: 2 },
    { x: w / 2, sill: fifth + 0.3, w: 4.4, h: 2.1, lights: 2 },
  ])
  // Seen from Richmond Terrace over the slates: a small window below a wide one.
  zincWall(k, inner, west, box(sixth), () => [
    { x: 4.45, sill: brick + 0.35, w: 1.05, h: 2.05, panel: 0.95 },
    { x: 5.3, sill: fifth + 0.35, w: 3, h: 2, lights: 2 },
  ])
  zincWall(
    k,
    back,
    inner,
    (w) => {
      const s = north - step
      return [
        [0, brick],
        [w, brick],
        [w, sixth],
        [s, sixth],
        [s, upper],
        [0, upper],
      ]
    },
    (w) => [{ x: w - 3, sill: brick + 0.45, w: 1.2, h: 2 }]
  )
  zincWall(k, D, back, box(upper), (w) => [
    { x: 3.12, sill: fifth - 0.05, w: 6.1, h: 2.15, lights: 2 },
    { x: 8, sill: fifth - 0.1, w: 1, h: 2.25 },
    { x: w - 1.32, sill: fifth - 0.05, w: 2.5, h: 2.1, lights: 2 },
  ])
  zincWall(
    k,
    at(step, setBack),
    D,
    (w) => {
      const s = front - step
      return [
        [s, brick],
        [w, brick],
        [w, upper],
        [0, upper],
        [0, sixth - 0.2],
        [s, sixth - 0.2],
      ]
    },
    (w) => [
      { x: front - step + 1.75, sill: brick + 0.1, w: 2.35, h: 2.35, lights: 2, panel: 1.05 },
      { x: w - 2.5, sill: fifth - 0.05, w: 4.9, h: 2.15, lights: 2 },
    ]
  )
  // Terrace floor, and the glazed rooms along it.
  top(k, [corner, A, at(front, terrace), at(0, terrace)], brick - 0.05, 'flags:#c9c1b2')
  const T = at(front, terrace)
  const glass = fifth + 2.35
  along(k, at(0, terrace), T, (w) => {
    const wide = 2.3
    const doors = [0, 1, 2, 3, 4].map(
      (i): Pane => ({
        x: 1.6 + i * ((w - 3.2) / 4),
        sill: brick + 0.05,
        w: wide,
        h: 2.4,
        lights: 2,
      })
    )
    pierced(k, rect(0, brick - 0.05, w, fifth), doors, zinc, 0.12)
    for (const o of doors) metalWindow(k, o, { lights: 2, z: -0.08 })
    // Winter garden above: glass between dark posts from sill to eaves.
    const run = w - glazed,
      n = 6
    k.box(glazed + run / 2, fifth + 0.09, 0.02, run, 0.2, 0.16, graphite)
    k.box(glazed + run / 2, (fifth + glass) / 2 + 0.05, -0.04, run - 0.04, glass - fifth - 0.2, 0.02, clear)
    k.box(glazed + run / 2, glass, 0.03, run + 0.1, 0.14, 0.2, graphite)
    k.box(glazed + run / 2, fifth + 1.15, 0, run, 0.05, 0.09, graphite)
    for (let i = 0; i <= n; i++)
      k.box(glazed + 0.05 + ((run - 0.1) * i) / n, (fifth + glass) / 2, 0, 0.09, glass - fifth, 0.12, graphite)
  })
  const G = at(glazed, terrace),
    lift = sixth - 0.15
  const roofed = (q: Vec2, y: number): Point => [q[0], y, q[1]]
  pitch(
    k,
    [
      roofed(G, glass + 0.06),
      roofed(T, glass + 0.06),
      roofed(at(front, setBack), lift),
      roofed(at(glazed, setBack), lift),
    ],
    'glass:#51636c'
  )
  // Its two ends, one over the zinc return towards Jesus Green.
  zincWall(
    k,
    T,
    C,
    (w) => rect(0, brick, w, fifth),
    () => []
  )
  for (const [a, b, up] of [
    [T, C, true],
    [at(glazed, setBack), G, false],
  ] as const)
    along(k, a, b, (w) => {
      const [l, r] = up ? [glass, lift] : [lift, glass]
      plate(
        k,
        [
          [0, fifth],
          [w, fifth],
          [w, r],
          [0, l],
        ],
        [],
        clear
      )
      for (const x of [0.05, w / 2, w - 0.05]) {
        const h = l + ((r - l) * x) / w - fifth
        k.box(x, fifth + h / 2, 0.02, 0.09, h, 0.08, graphite)
      }
      for (const y of [fifth + 0.05, fifth + 1.15]) k.box(w / 2, y, 0.02, w, 0.08, 0.075, graphite)
      k.box(w / 2, (l + r) / 2, 0.03, Math.hypot(w, r - l), 0.12, 0.1, graphite, 0, 0, Math.atan2(r - l, w))
    })
  // The corner of the sixth floor behind the open south end of the terrace.
  zincWall(
    k,
    at(0, setBack),
    at(glazed, setBack),
    () => rect(0, fifth, glazed, sixth),
    () => [{ x: 1.5, sill: fifth + 0.3, w: 2.2, h: 2.1, lights: 2 }]
  )
  top(k, [at(0, terrace), G, at(glazed, setBack), at(0, setBack)], fifth, 'flags:#b9b2a5')
  rail(k, [at(0.08, setBack), at(0.08, terrace + 0.08), at(glazed, terrace + 0.08)], fifth, 1.05)
  // Roofs, the second of them raised over the north end, with glass all round.
  const deck = 'matte:#8b8479'
  top(k, [at(0, setBack), at(step, setBack), at(step, rear), inner, west, south], sixth, deck)
  top(k, [at(step, setBack), D, back, at(step, rear)], upper, deck)
  along(k, at(step, rear), at(step, setBack), (w) => plate(k, rect(0, sixth, w, upper), [], zinc))
  const e = 0.1
  rail(k, [at(e, terrace - 0.1), at(e, e), at(front - e, e), at(front - e, terrace - 0.05)], brick, 1.06)
  const W = [at(7.7, 28.6), at(-0.35, 28.75)]
  rail(k, [at(7.65, 16.9), ...W, at(e, setBack + e), at(step, setBack + e)], sixth, 1)
  rail(
    k,
    [
      at(step + e, setBack + e),
      at(north - e, setBack + e),
      at(north - e, rear - e),
      at(step + e, rear - e),
      at(step + e, setBack + e),
    ],
    upper,
    1
  )
  // Clipped cones behind the terrace glass, and what shows over the edge of the roof.
  for (const s of [2.2, 5.6, 9.2, 12.4]) {
    const [x, z] = at(s, 0.55)
    k.cyl(x, brick + 0.2, z, 0.2, 0.15, 0.4, 'enamel:#54585a', 8)
    k.cyl(x, brick + 0.85, z, 0.03, 0.24, 0.95, 'foliage:#3c5530', 8)
  }
  along(k, at(14.2, 11), at(17.6, 11), (w) => {
    k.box(w / 2, upper + 1.05, 0, w, 2.1, 2.6, zinc)
    k.box(w / 2, upper + 2.13, 0, w + 0.2, 0.08, 2.8, graphite)
  })
}

/** Slate over the lower walls of a convex plan. Each eave is a line with everything behind it. */
function lean(k: Kit, plan: Vec2[], eaves: [Vec2, Vec2][], y: number, rise: number, tint: string) {
  const depth = ([x, z]: Vec2, [a, b]: [Vec2, Vec2]) => {
    const w = Math.hypot(b[0] - a[0], b[1] - a[1])
    return ((x - a[0]) * (b[1] - a[1]) - (z - a[1]) * (b[0] - a[0])) / w
  }
  eaves.forEach((mine, i) => {
    let ring = plan
    for (const other of eaves.filter((_, j) => j !== i)) {
      const side = (q: Vec2) => depth(q, other) - depth(q, mine)
      ring = ring.flatMap((q, j) => {
        const r = ring[(j + 1) % ring.length],
          [f, g] = [side(q), side(r)]
        const cut: Vec2[] =
          f * g < 0 ? [[q[0] + ((r[0] - q[0]) * f) / (f - g), q[1] + ((r[1] - q[1]) * f) / (f - g)]] : []
        return f >= 0 ? [q, ...cut] : cut
      })
    }
    pitch(
      k,
      ring.map((q): Point => [q[0], y + depth(q, mine) * rise, q[1]]),
      tint
    )
  })
}

function pavilion(k: Kit, { p, at, foot }: Shape) {
  const A = at(front, 0),
    corner = p[6],
    end = p[7]
  const eaves = lane + 2.8
  const pale = 'stock:#e2d8c2'
  along(k, A, corner, (w) => {
    const base = foot(A, corner)
    const open: Hole[] = [
      { x: 1.3, sill: lane + 1.3, w: 0.45, h: 1.15 },
      { x: 2.25, sill: lane + 1.3, w: 0.45, h: 1.15 },
      { x: 4.3, sill: lane + 1.3, w: 2.05, h: 1.15 },
    ]
    brickwork(k, rect(0, base, w, eaves), open, pale, 0.14)
    for (const o of open) {
      const n = o.w > 1 ? 4 : 1
      metalWindow(k, o, { lights: n, transom: 0.68 })
      k.box(o.x, o.sill - 0.05, 0.03, o.w + 0.16, 0.09, 0.14, 'stone:#bdb29c')
      k.box(o.x, o.sill + o.h + 0.12, 0.004, o.w + 0.3, 0.22, 0.02, 'stock:#c4a883')
    }
    k.box(4.1, lane + 0.42, 0.01, 0.95, 0.6, 0.04, black)
    for (let i = 0; i < 5; i++)
      k.box(4.1, lane + 0.2 + i * 0.11, 0.035, 0.85, 0.03, 0.04, 'enamel:#3c4043', 0.6)
    k.box(w - 0.32, (base + eaves) / 2, 0.012, 0.64, eaves - base, 0.03, 'stock:#9d9384')
  })
  // Glazed front of the gym.
  along(k, corner, end, (w) => {
    const base = foot(corner, end),
      [l, r] = [0.32, w - 0.5],
      sill = lane + 0.02,
      h = 2.62
    brickwork(k, rect(0, base, w, eaves), [{ x: (l + r) / 2, sill, w: r - l, h }], 'stock:#9d9384', 0.3)
    const z = -0.26,
      a = l + 1.75,
      b = r - 1.75,
      mid = (a + b) / 2,
      head = sill + 1.98
    k.box((l + r) / 2, sill + h / 2, z - 0.04, r - l, h, 0.02, 'glass:#2c393f')
    for (const x of [l + 0.04, a, a + 0.32, mid, b - 0.32, b, r - 0.04])
      k.box(x, sill + (x > a && x < b ? 0.99 : h / 2), z, 0.075, x > a && x < b ? 1.98 : h, 0.1, graphite)
    for (const y of [sill + 0.03, head, sill + h - 0.04]) k.box((l + r) / 2, y, z, r - l, 0.08, 0.1, graphite)
    for (const [u, v] of [
      [l, a],
      [b, r],
    ]) {
      k.box((u + v) / 2, sill + 0.2, z + 0.01, v - u - 0.06, 0.34, 0.06, 'enamel:#a7adae')
      k.box((u + v) / 2, sill + 1.1, z - 0.02, (v - u) * 0.62, 1.05, 0.012, u === l ? '#8fb2c4' : '#c8cdc9')
      k.box((u + v) / 2, sill + 0.86, z - 0.012, (v - u) * 0.62, 0.5, 0.012, u === l ? '#b9775a' : '#93a08f')
    }
    for (const x of [mid - 0.12, mid + 0.12])
      k.rod(x, sill + 0.5, z + 0.1, x, sill + 1.6, z + 0.1, 0.018, steel, 7)
    // Lettering of 2016 and 2019. The third pane named a changing tenant.
    const style = { border: false, font: 'Arial,sans-serif', pixelsPerMetre: 320 }
    k.sign(mid, sill + 2.4, z + 0.055, 2.3, 0.26, 'THE GLASSWORKS', 'transparent', '#e9ebe6', 0, {
      ...style,
      weight: 700,
      height: 0.72,
      tracking: 0.05,
    })
    k.sign(mid, sill + 2.15, z + 0.055, 1.9, 0.17, 'GYM · STUDIO · SPA', 'transparent', '#e9ebe6', 0, {
      ...style,
      weight: 600,
      height: 0.7,
      tracking: 0.08,
    })
    garland(k, l - 0.05, r + 0.05, lane + 1, sill + h + 0.02, ['#e8b93f', '#f0d9a0', '#d98a2f'])
    for (const [x, out] of pots.gym) planter(k, x, out, lane)
  })
  const over = 0.28,
    rise = 0.55
  const ring = [A, corner, end, at(north, setBack), at(front, setBack)]
  // Push both eaves out for the overhang, and keep the ends at the walls.
  const out = (a: Vec2, b: Vec2): Vec2 => {
    const w = Math.hypot(b[0] - a[0], b[1] - a[1])
    return [(-(b[1] - a[1]) / w) * over, ((b[0] - a[0]) / w) * over]
  }
  const n = out(A, corner),
    m = out(corner, end)
  const miter: Vec2 = (() => {
    const c = 1 + (n[0] * m[0] + n[1] * m[1]) / over ** 2
    return [(n[0] + m[0]) / c, (n[1] + m[1]) / c]
  })()
  const add = (q: Vec2, v: Vec2): Vec2 => [q[0] + v[0], q[1] + v[1]]
  const flank: [Vec2, Vec2] = [add(A, n), add(corner, miter)],
    face: [Vec2, Vec2] = [add(corner, miter), add(end, m)]
  const y = eaves - over * rise + 0.1
  lean(k, [flank[0], flank[1], face[1], ring[3], ring[4]], [flank, face], y, rise, slate)
  for (const [a, b] of [flank, face])
    along(k, a, b, (w) => {
      k.box(w / 2, y - 0.07, -0.01, w, 0.16, 0.06, black)
      k.box(w / 2, y + 0.01, 0.05, w + 0.06, 0.1, 0.12, gutter)
      // Boarded underside back to the wall.
      k.box(w / 2, y - 0.13, -over / 2, w, 0.03, over, black)
    })
  // Lead over the hip and along the walls above.
  const mark = (q: Vec2, d: number): Point => [q[0], y + d * rise + 0.03, q[1]]
  const deep = (q: Vec2, [a, b]: [Vec2, Vec2]) =>
    ((q[0] - a[0]) * (b[1] - a[1]) - (q[1] - a[1]) * (b[0] - a[0])) / Math.hypot(b[0] - a[0], b[1] - a[1])
  // Where the hip meets the warehouse.
  const [u, v] = [ring[3], face[1]]
  let t = 0.5
  for (let i = 0, a = 0, b = 1; i < 30; i++) {
    t = (a + b) / 2
    const q: Vec2 = [u[0] + (v[0] - u[0]) * t, u[1] + (v[1] - u[1]) * t]
    if (deep(q, flank) < deep(q, face)) a = t
    else b = t
  }
  const peak: Vec2 = [u[0] + (v[0] - u[0]) * t, u[1] + (v[1] - u[1]) * t]
  const lead = 'metal:#a3abb0'
  const line = (a: Point, b: Point, r = 0.07) => k.rod(...a, ...b, r, lead, 6)
  line(mark(flank[1], 0), mark(peak, deep(peak, flank)))
  line(mark(peak, deep(peak, face)), mark(face[1], 0))
  line(mark(peak, deep(peak, flank)), mark(ring[3], deep(ring[3], flank)))
  line(mark(ring[3], deep(ring[3], flank)), mark(ring[4], deep(ring[4], flank)))
  line(mark(ring[4], deep(ring[4], flank)), mark(flank[0], 0))
}

function warehouse(k: Kit, { p, at, by, foot }: Shape) {
  const [, , , , , , , east, bend, west, back] = p
  const small = (x: number, sill: number): Hole => ({ x, sill, w: 0.8, h: 0.95, arch: 0.1 })
  // Alley and lane side: rows of small windows, a hoist door, and two wide shop windows.
  along(k, east, bend, (w) => {
    const base = foot(east, bend),
      line = 8.9
    const first = [1.9, 4.9, 7.6].map((y) => small(2.35, y))
    pierced(k, rect(0, base, raised, line), first, gault, 0.16)
    plate(k, rect(0, line, raised, high), [], newer)
    const rows = [7.5, 11.5, 15.4].flatMap((x) => [2, 4.8, 7.9].map((y) => small(x, y)))
    const hoist: Hole = { x: 19.85, sill: 4.15, w: 1.15, h: 2.35, arch: 0.1 }
    const shops: Hole[] = [
      { x: 18.35, sill: 0.15, w: 2.3, h: 1.95 },
      { x: 21.55, sill: 0.15, w: 2.3, h: 1.95 },
    ]
    const open = [...rows, small(19.85, 7.9), small(23.7, 7.9), small(23.7, 4.8), hoist]
    pierced(k, rect(raised, base, w, low), [...open, ...shops], gault, 0.16)
    for (const o of [...first, ...open.slice(0, -1)]) ironWindow(k, o)
    plate(k, outline(hoist), [], 'matte:#23262a', -0.12)
    for (let i = 1; i < 6; i++)
      k.box(hoist.x + (i / 6 - 0.5) * hoist.w, hoist.sill + 1.15, -0.105, 0.02, 2.2, 0.02, '#15171a')
    k.box(hoist.x, hoist.sill - 0.07, 0.04, 1.4, 0.13, 0.16, 'stone:#a89f8e')
    // Newer brick over the shop windows, whose glass is pale blue-green.
    k.box(19.95, 3.05, 0.006, 6.9, 1.5, 0.03, newer)
    for (const { x, sill, w, h } of shops) {
      k.box(x, sill + h / 2, -0.12, w, h, 0.02, 'glass:#8fb6b8')
      for (const e of [-0.5, 0, 0.5])
        k.box(x + e * (w - 0.07), sill + h / 2, -0.08, 0.07, h, 0.09, 'enamel:#4e6a6c')
      for (const e of [0.035, h - 0.035]) k.box(x, sill + e, -0.081, w, 0.07, 0.088, 'enamel:#4e6a6c')
    }
    k.box(19.95, 0.02, 0.02, 6.9, 0.16, 0.08, black)
    for (const x of [raised + 0.2, 16.3, 23]) downpipe(k, x, base, x < 5 ? high : low, gutter)
    k.box((raised + w) / 2, low, 0.12, w - raised, 0.13, 0.16, gutter)
    k.box(raised / 2 + 0.05, high, 0.14, raised + 0.4, 0.13, 0.16, gutter)
    // Iron landing with its lamp, overhead.
    k.at(9.5, 5.6, 0, 0, () => {
      k.box(0, 0, 0.45, 1.7, 0.07, 0.9, black)
      for (const x of [-0.82, 0, 0.82]) k.rod(x, 0, 0.86, x, 1.05, 0.86, 0.018, black, 6)
      for (const y of [0.55, 1.05]) k.rod(-0.82, y, 0.86, 0.82, y, 0.86, 0.018, black, 6)
      for (const x of [-0.82, 0.82]) {
        k.rod(x, 1.05, 0.02, x, 1.05, 0.86, 0.018, black, 6)
        k.rod(x, -0.75, 0.02, x, -0.03, 0.8, 0.025, black, 6)
      }
      k.box(0, 0.98, 0.01, 0.95, 1.9, 0.05, '#2b2e31')
    })
    // At the mouth of the alley: a tall grey planter with a clipped bush, under chest height.
    k.at(pots.bar[0][0], -0.22, pots.bar[0][1], 0, () => {
      k.cyl(0, 0.38, 0, 0.29, 0.2, 0.76, 'metal:#8d9496', 4, 0, Math.PI / 4)
      k.ball(0, 0.92, 0, 0.23, 0.26, 0.23, 'foliage:#4b7a2f')
    })
  })
  // The River Bar: its door, black awnings and lantern in the alley.
  along(k, bend, west, (w) => {
    const base = foot(bend, west),
      floor = -0.52
    const door: Hole = { x: 3.4, sill: floor, w: 1.35, h: 2.35 }
    const open = [1.4, 5.6, 9.2].flatMap((x) => [small(x, 4.8), small(x, 7.9)])
    const wide: Hole = { x: 7.4, sill: floor + 0.95, w: 2.2, h: 1.35 }
    pierced(k, rect(0, base, w, low), [...open, door, wide], gault, 0.16)
    for (const o of open) ironWindow(k, o)
    metalWindow(k, wide, { lights: 3 })
    k.box(door.x, floor + 1.17, -0.12, 1.35, 2.35, 0.03, 'glass:#2a3338')
    for (const x of [-0.64, 0, 0.64]) k.box(door.x + x, floor + 1.17, -0.09, 0.08, 2.35, 0.06, black)
    for (const y of [0.1, 1, 2.3]) k.box(door.x, floor + y, -0.09, 1.3, 0.09, 0.055, black)
    for (const [x, y, wide] of [
      [1.4, 6, 1.5],
      [door.x, floor + 3.35, 1.9],
      [7.4, floor + 3.35, 2.5],
    ]) {
      // Sloping cloth with closed cheeks, over head height.
      const [l, r, out, drop] = [x - wide / 2, x + wide / 2, 0.72, 0.8]
      const cloth = 'matte:#1b1c1e'
      const q: Point[] = [
        [l, y - drop, out],
        [r, y - drop, out],
        [r, y, 0.03],
        [l, y, 0.03],
      ]
      k.tri(q[0], q[1], q[2], cloth)
      k.tri(q[0], q[2], q[3], cloth)
      k.box(x, y - drop - 0.08, out, wide, 0.18, 0.02, cloth)
      for (const s of [l, r]) k.tri([s, y - drop, 0.03], [s, y - drop, out], [s, y, 0.03], cloth)
      k.rod(l, y - drop, 0.02, l, y - drop, out, 0.015, black, 5)
      k.rod(r, y - drop, 0.02, r, y - drop, out, 0.015, black, 5)
    }
    garland(k, door.x - 0.85, door.x + 0.85, floor + 0.7, floor + 2.42, blooms, 0.05)
    k.rod(5, floor + 3.3, 0.02, 5, floor + 3.3, 0.5, 0.02, black, 6)
    k.box(5, floor + 2.95, 0.5, 0.2, 0.36, 0.2, '#dfe3de')
    for (const s of [-0.1, 0.1])
      for (const t of [-0.1, 0.1]) k.box(5 + s, floor + 2.95, 0.5 + t, 0.02, 0.38, 0.02, black)
    k.cyl(5, floor + 3.2, 0.5, 0.03, 0.17, 0.16, black, 8)
    k.box(w / 2, low, 0.12, w, 0.13, 0.16, gutter)
    downpipe(k, w - 0.3, base, low, gutter)
  })
  along(k, west, back, (w) => plate(k, rect(0, foot(west, back), w, low), [], gault))
  const S = by(raised, store)
  along(k, back, S, (w) => {
    const open = [3, 7, 11, 15].flatMap((x) => [small(x, 6.6)])
    pierced(k, rect(0, foot(back, S), w, low), open, gault, 0.16)
    for (const o of open) ironWindow(k, o)
    k.box(w / 2, low, 0.12, w, 0.13, 0.16, gutter)
  })
  // Blank gable over the pavilion: one small window, and a vent below it.
  const T = at(north, setBack)
  along(k, T, east, (w) => {
    const pane: Hole = { x: w * 0.44, sill: 7.75, w: 0.85, h: 1.02, arch: 0.12 }
    pierced(k, rect(0, 2, w, 8.95), [pane], gault, 0.16)
    plate(k, rect(0, 8.95, w, high), [], newer)
    ironWindow(k, pane, { cols: 3, rows: 3 })
    k.box(w * 0.37, 6.1, 0.01, 0.26, 0.26, 0.03, '#26282a')
    k.box(w / 2, high, 0.14, w + 0.2, 0.13, 0.16, gutter)
  })

  const lift = ([t, n]: Vec2, y: number): Point => {
    const [x, z] = by(t, n)
    return [x, y, z]
  }
  const o = 0.22,
    mid = store / 2,
    ridge = high + (mid + o) * slope
  // Raised bay, hipped to the pavilion and gabled over the long roof.
  const [ne, nw, sw, se] = [
    lift([-o, -o], high),
    lift([raised + 0.12, -o], high),
    lift([raised + 0.12, store + o], high),
    lift([0.9 - o, store + o], high),
  ]
  const [r0, r1] = [lift([mid * 0.86, mid], ridge), lift([raised + 0.12, mid], ridge)]
  pitch(k, [ne, nw, r1, r0], slate)
  pitch(k, [sw, se, r0, r1], slate)
  pitch(k, [se, ne, r0], slate)
  along(k, by(raised, 0), S, (w) =>
    plate(
      k,
      [
        [0, low - 0.4],
        [w, low - 0.4],
        [w, high],
        [w / 2, high + (w / 2) * slope],
        [0, high],
      ],
      [],
      newer
    )
  )
  const cap = 'matte:#8a8f97'
  k.rod(...r0, ...r1, 0.07, cap, 6)
  k.rod(...ne, ...r0, 0.06, cap, 6)
  k.rod(...se, ...r0, 0.06, cap, 6)
  // Long roof, which bends with the alley and ends in a hip.
  const push = (a: Vec2, b: Vec2, q: Vec2): Point => {
    const w = Math.hypot(b[0] - a[0], b[1] - a[1])
    return [q[0] - ((b[1] - a[1]) / w) * o, low, q[1] + ((b[0] - a[0]) / w) * o]
  }
  const long = low + (store / 2 + o) * slope,
    [c, d] = [24.64, 31.4]
  const [n0, n1, n2] = [push(east, bend, by(raised, 0)), push(east, bend, bend), push(bend, west, west)],
    [s0, s1] = [push(back, S, S), push(back, S, back)]
  const [t0, t1, t2] = [lift([raised, mid], long), lift([c, mid + 0.18], long), lift([d, mid + 0.42], long)]
  pitch(k, [n0, n1, t1, t0], slate)
  pitch(k, [n1, n2, t2, t1], slate)
  pitch(k, [n2, s1, t2], slate)
  pitch(k, [s1, s0, t0, t1, t2], slate)
  for (const [a, b] of [
    [t0, t1],
    [t1, t2],
    [n2, t2],
    [s1, t2],
  ])
    k.rod(...a, ...b, 0.065, cap, 6)
}

/** Flat-roofed range in the yard, shown by the height survey but not by the map. An estimate. */
function yardRange(k: Kit, { by, foot }: Shape) {
  const { from, to, near, far, high: h } = yard
  const [a, b, c, d] = [by(from, near), by(to, near), by(to, far), by(from, far)]
  along(k, c, d, (w) => {
    const open: Pane[] = [2.4, 6.4, 10.4, 14.4, 18.4].map((x) => ({ x, sill: 0.25, w: 2.4, h: 2.1, lights: 3 }))
    brickwork(k, rect(0, foot(c, d), w, h), open, buff, 0.14)
    for (const o of open) metalWindow(k, o, { lights: 3 })
    k.box(w / 2, h, 0, w + 0.1, 0.12, 0.2, graphite)
  })
  along(k, b, c, (w) => {
    plate(k, rect(0, foot(b, c), w, h), [], buff)
    k.box(w / 2, h, 0, w + 0.1, 0.12, 0.2, graphite)
  })
  top(k, [a, b, c, d], h - 0.03, 'flags:#a9a59c')
}

const model: BuildingDetail = {
  id: varsityId,
  name: 'The Varsity Hotel',
  aliases: ['The Glassworks', 'The River Bar'],
  view: [60.6, -709.6, 43.4, -702.4, 8],
  wall: buff,
  roof: 'matte:#8b8479',
  mass(k, site) {
    const plan = varsityPlan(site)
    if (!plan) return false
    const level = foundationLevel(site)
    const shape: Shape = {
      ...plan,
      foot: (a, b) => (k.scope === 'building' ? -0.12 : wallProfile(a, b, level, -0.12).base),
    }
    tower(k, shape)
    pavilion(k, shape)
    warehouse(k, shape)
    yardRange(k, shape)
    return true
  },
}
export default model
