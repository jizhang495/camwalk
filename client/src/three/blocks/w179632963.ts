import type { Vec2 } from '../../geo'
import { terrain, type Kit } from '../kit'
import {
  archedSash,
  coat,
  dim,
  ground,
  lid,
  on,
  panel,
  rim,
  roof,
  sides,
  slope,
  splay,
  spread,
  stoneLights,
  turret,
  wall,
  white,
  type Light,
  type Look,
} from '../regional/defrevilleParts'
import { arch, downpipe } from '../regional/tenisonMasonry'
import { dormer, flecks, onFront } from '../regional/trafalgarParts'
import { springfieldBays, springfieldPlan as plan, springfieldWall, springfieldYard } from '../regional/trafalgarPlan'
import type { BuildingDetail } from './types'

// Springfield Court, flats of about 1985 at the corner of Springfield Road.
// The front, the west side, the parking under the flats and the bin store
// follow pictures of a letting agent, which carry no date
// (https://street.co.uk/platform/properties/69acc500-f89a-466a-959f-1a83b218f002).
// Heights come from the Environment Agency survey of 2022. The north half of
// the west side repeats what the pictures show, and the walls to the yard are
// an estimate.
const look: Look = { brick: coat('gault:#c8b088'), red: coat('gault:#ab9a78'), stone: '#8f7a5b', frame: white }
const stone = '#c5b391'
const slate = coat('slate:#63676c')
/** The house on the street, the link and the flats over the parking. */
const { wide, deep } = plan
const eaves = 5.9,
  ridge = 7.65
const flats = { ...plan, eaves: 7.3, ridge: 9.15 }

const mottle = (k: Kit, w: number, low: number, high: number, holes: Light[] = [], each = 2.4) => {
  const n = Math.round(w * (high - low) * each)
  flecks(k, w, low, high, n, '#a8705a', holes)
  k.at(0.06, 0, 0, 0, () => flecks(k, w - 0.12, low + 0.02, high, Math.round(n * 0.45), '#574a41', holes))
}
const sash = (x: number, w: number, low: number, top: number): Light => ({
  x,
  w,
  low,
  top,
  panes: [1, 1],
  head: 'brick',
})
const pipe = (k: Kit, x: number, top: number, low = 0.05) => downpipe(k, x, top, low, '#e9e7df')

/** Two stone storeys under a stepped parapet. */
function bay(k: Kit, x: number) {
  const line = splay(x, springfieldBays.half, springfieldBays.front, springfieldBays.out)
  sides(k, line, (l, i) => {
    const lights = { stone, pier: i === 1 ? 0.2 : 0.15, middle: 0.12, frame: white }
    panel(k, 0, l, -0.3, 0.92, 0, coat('render:' + stone))
    rim(k, l, 0.86, 0.98, 0.07, stone)
    stoneLights(k, l, 0.98, 2.72, 1, lights)
    panel(k, 0, l, 2.72, 3.6, 0, coat('render:' + stone))
    rim(k, l, 2.78, 2.92, 0.09, stone)
    rim(k, l, 3.5, 3.62, 0.08, stone)
    stoneLights(k, l, 3.62, 5.28, 1, lights)
    panel(k, 0, l, 5.28, 5.8, 0, coat('render:' + stone))
    for (const [a, b, z] of [
      [5.42, 5.56, 0.1],
      [5.72, 5.95, 0.04],
    ])
      rim(k, l, a, b, z, stone)
    // Two steps back at the top of the parapet.
    for (const [a, b, z] of [
      [5.95, 6.2, 0.05],
      [6.2, 6.42, 0.14],
    ])
      k.box(l / 2, (a + b) / 2, -z - 0.09, l - z * 0.9, b - a, 0.18, dim(stone, 0.94))
  })
  lid(k, spread(line, -0.12), 6.41, '#8f8878')
  // The parapet returns over the roof behind the wall.
  for (const s of [-1, 1]) k.box(x + s * 1.12, 6.05, -0.35, 0.22, 0.72, 0.8, stone)
  k.box(x, 6.05, -0.72, 2.3, 0.7, 0.12, dim(stone, 0.9))
}
/** Door in dark red wood under a round head. */
function archedDoor(k: Kit, x: number, w = 1.0, top = 2.75) {
  const red = '#5f2a25'
  const rise = w / 2
  archedSash(k, { x, w, sill: 0.04, head: top, rise }, -0.12, red, 1, false)
  for (const y of [0.12, 1.2, top - rise]) k.box(x, y, -0.07, w - 0.06, y < 1 ? 0.16 : 0.1, 0.06, red)
  for (const s of [-1, 1]) k.box(x + s * (w / 2 - 0.05), (top - rise) / 2, -0.07, 0.1, top - rise, 0.06, red)
  for (const y of [0.68, 1.75]) k.box(x, y, -0.09, w - 0.2, y < 1 ? 0.9 : 0.86, 0.02, '#8b8f86')
  k.box(x + 0.36, 1.2, -0.02, 0.05, 0.14, 0.06, '#c9b27a')
}

function house(k: Kit) {
  const doors = [0.85, 9.15]
  const lights: Light[] = [
    ...doors.map((x): Light => ({ x, w: 1.0, low: 0.04, top: 2.75, rise: 0.5, panes: 'open', deep: 0.12 })),
    sash(0.85, 1.05, 3.65, 5.25),
    sash(9.15, 0.95, 3.65, 5.25),
  ]
  wall(k, [0, 0], [wide, 0], eaves, look, {
    base: -0.3,
    lights,
    more: (w) => {
      mottle(k, w, 0, eaves - 0.1, [
        ...lights,
        ...springfieldBays.at.map((x): Light => ({ x, w: 2.7, low: -1, top: 7 })),
      ])
      for (const x of doors) {
        archedDoor(k, x)
        arch(k, { x, w: 1.0, sill: 0.04, head: 2.75, rise: 0.5 }, 0.23, look.red.tint)
        k.box(x, 2.86, 0.03, 0.14, 0.26, 0.05, '#ded7c4')
      }
      for (const x of springfieldBays.at) bay(k, x)
      for (const x of [1.45, 4.75, 8.05]) pipe(k, x, eaves - 0.15)
      k.box(w / 2, eaves - 0.03, 0.12, w, 0.12, 0.13, '#e9e7df')
    },
  })
  const gable = (a: Vec2, b: Vec2, about: Light[]) => {
    const x = (v: number) => Math.abs(v - a[1])
    const line: Vec2[] = [
      [0, eaves],
      [x(deep / 2), ridge],
      [deep, eaves],
    ]
    wall(k, a, b, line, look, {
      base: -0.3,
      lights: about,
      more: (w) => {
        mottle(k, w, 0, eaves, about)
        for (const h of about.filter((l) => l.rise))
          arch(k, { x: h.x, w: h.w, sill: h.low, head: h.top, rise: h.rise! }, 0.12, look.red.tint)
      },
    })
  }
  // West end: x runs from the back of the house to the street.
  gable(
    [0, deep],
    [0, 0],
    [
      sash(deep - 7.4, 0.85, 3.75, 5.1),
      sash(deep - 3, 0.85, 3.75, 5.1),
      { x: deep - 2.8, w: 0.95, low: 1.0, top: 2.65, rise: 0.47, panes: [1, 1], head: 'none' },
    ]
  )
  gable([wide, 0], [wide, deep], [sash(2.6, 0.85, 3.75, 5.1)])
  wall(k, [wide, deep], [0, deep], eaves, look, {
    base: -0.3,
    lights: [sash(1.4, 1.1, 3.75, 5.0), { ...sash(1.4, 1.5, 1.1, 2.2), panes: [2, 1] }],
  })
  roof(k, {
    u: [0, wide],
    v: [0, deep],
    along: 'u',
    eaves,
    ridge,
    ends: ['gable', 'gable'],
    over: 0.16,
    verge: 0.05,
    cover: slate,
    board: '#9b8258',
    gutter: '#e9e7df',
  })
  k.box(wide / 2, ridge + 0.02, -deep / 2, wide, 0.08, 0.22, '#5c5e61')
  // Lower link to the flats.
  wall(k, [0, flats.from], [0, deep], 5.6, look, { base: -0.3, more: (w) => pipe(k, w - 0.1, 5.5) })
  wall(k, [plan.link, deep], [plan.link, flats.from], 5.6, look, { base: -0.3 })
  slope(
    k,
    [
      [-0.12, 5.6, -deep + 0.6],
      [5.5, 5.6, -deep + 0.6],
      [5.5, 6.6, -flats.from],
      [-0.12, 6.6, -flats.from],
    ],
    slate
  )
  k.tri([-0.01, 5.6, -deep], [-0.01, 6.55, -flats.from], [-0.01, 5.6, -flats.from], look.brick.tint)
  k.tri([-0.01, 5.6, -deep], [-0.01, 5.6, -flats.from], [-0.01, 6.55, -flats.from], look.brick.tint)
}

/** Three-sided stone bay on the west side, from the ground to its own slate roof. */
function tower(k: Kit, x: number) {
  const { half, front, out } = plan.towers
  const line = splay(x, half, front, out)
  sides(k, line, (l, i) => {
    const lights = { stone, pier: i === 1 ? 0.18 : 0.13, middle: 0.1, frame: white }
    panel(k, 0, l, -0.3, 3.62, 0, coat('render:' + stone))
    rim(k, l, 3.55, 3.68, 0.08, stone)
    stoneLights(k, l, 3.68, 5.3, 1, lights)
    panel(k, 0, l, 5.3, 6.5, 0, coat('render:' + stone))
    rim(k, l, 5.34, 5.48, 0.08, stone)
    rim(k, l, 6.42, 6.55, 0.08, stone)
    stoneLights(k, l, 6.55, 8.0, 1, lights)
    panel(k, 0, l, 8.0, 8.3, 0, coat('render:' + stone))
    rim(k, l, 8.12, 8.24, 0.07, stone)
  })
  turret(k, spread(line, 0.12), 8.3, [x, 9.02, -0.15], 1.5, slate, { gutter: '#e9e7df' })
  // Its sides above the eaves of the flats.
  for (const s of [-1, 1])
    k.at(x + s * half, 0, 0, (s * Math.PI) / 2, () =>
      panel(k, s > 0 ? 0 : -1.4, s > 0 ? 1.4 : 0, 7.1, 8.3, 0, coat('render:' + stone))
    )
}

function block(k: Kit) {
  const { east, from, to, eaves: high, ridge: top, floor } = flats
  const long = to - from
  const x = (v: number) => to - v
  const towers = plan.towers.at,
    between = [11.7, 16.25, 20.35]
  const lights = between.map((v) => sash(x(v), 0.92, 3.75, 5.25))
  wall(k, [0, to], [0, from], high, look, {
    base: -0.3,
    lights,
    more: (w) => {
      mottle(k, w, 0, high, [
        ...lights,
        ...between.map((v) => sash(x(v), 0.95, 6.4, 8)),
        ...towers.map((v): Light => ({ x: x(v), w: 2.3, low: -1, top: 9 })),
      ])
      for (const v of towers) tower(k, x(v))
      for (const v of [12.75, 15.6, 19.7]) pipe(k, x(v), high - 0.1)
      pipe(k, w - 0.12, high - 0.1, 5.8)
      const pitch = (top - high) / (east / 2)
      for (const v of between)
        dormer(
          k,
          {
            x: x(v),
            half: 0.62,
            back: 0.02,
            eaves: high - 0.35,
            pitch,
            top: 8.1,
            apex: 8.72,
            cover: slate,
            cheek: slate,
            front: look.brick,
            board: white,
            over: 0.16,
            verge: 0.2,
          },
          () => {
            k.box(x(v), 7.3, 0.03, 0.92, 1.5, 0.05, white)
            for (const y of [6.96, 7.66]) k.box(x(v), y, 0.05, 0.78, 0.6, 0.03, 'glass:#354153')
            k.box(x(v), 6.5, 0.06, 1.05, 0.08, 0.14, look.stone)
          }
        )
    },
  })
  // Brick ends, and flats on the yard side over the open parking.
  const ends = (a: Vec2, b: Vec2, base: number) =>
    wall(
      k,
      a,
      b,
      [
        [0, high],
        [east / 2, top],
        [east, high],
      ],
      look,
      { base, more: (w) => mottle(k, w, 0, high, [], 1.6) }
    )
  ends([east, to], [0, to], -0.3)
  ends([0, from], [east, from], 5.4)
  wall(k, [0, from], [east, from], 5.45, look, { base: -0.3 })
  const rows = [2.2, 5.6, 9.2, 12.6].flatMap((s): Light[] => [
    { ...sash(s, 1.3, 3.7, 4.95), panes: [2, 1] },
    { ...sash(s, 1.1, 5.95, 7.0), panes: [2, 1] },
  ])
  wall(k, [east, from], [east, to], high, look, {
    base: floor,
    lights: rows,
    more: (w) => {
      mottle(k, w, floor, high, rows, 1.6)
      k.box(w / 2, floor + 0.02, 0.01, w, 0.2, 0.06, '#d9d4c6')
      for (const s of [0.2, w - 0.2]) pipe(k, s, high - 0.1)
    },
  })
  roof(k, {
    u: [0, east],
    v: [from, to],
    along: 'v',
    eaves: high,
    ridge: top,
    ends: ['gable', 'gable'],
    over: [0, 0.18],
    verge: 0.05,
    cover: slate,
    board: '#9b8258',
    gutter: false,
  })
  k.box(east / 2, top + 0.02, -(from + to) / 2, 0.22, 0.08, long, '#5c5e61')
  k.box(east + 0.2, high - 0.08, -(from + to) / 2, 0.12, 0.12, long, '#e9e7df')
  // On the street side the gutter runs only between the bays and the dormers.
  const stops = [
    from,
    ...[...towers.map((v) => [v, 1.32]), ...between.map((v) => [v, 0.78])]
      .sort((a, b) => a[0] - b[0])
      .flatMap(([v, half]) => [v - half, v + half]),
    to,
  ]
  for (let i = 0; i < stops.length; i += 2) {
    const [a, b] = [stops[i], stops[i + 1]]
    if (b - a > 0.05) k.box(-0.09, high - 0.02, -(a + b) / 2, 0.16, 0.12, b - a, '#e9e7df')
  }
  // Parking: white ceiling, back wall with bicycles in front of it, and brick piers.
  k.tri([0, floor, -from], [0, floor, -to], [east, floor, -to], '#c9c7bf')
  k.tri([0, floor, -from], [east, floor, -to], [east, floor, -from], '#c9c7bf')
  on(k, [0.02, from], [0.02, to], (w) => panel(k, 0, w, -0.3, floor, 0, look.brick))
  on(k, [east, to - plan.end], [0, to - plan.end], () => panel(k, 0, east, -0.3, floor, 0.02, look.brick))
  on(k, [east, from + 0.03], [0, from + 0.03], () => panel(k, 0, east, -0.3, floor, 0, look.brick))
  for (const v of plan.piers)
    k.box(east - 0.3, floor / 2 - 0.1, -v, 0.6, floor + 0.2, 0.5, look.brick.tint)
}

/** Yard with its bin store, walls and block paving. */
function yard(k: Kit) {
  if (k.scope === 'building') return
  const brick = '#b59a86'
  ground(
    k,
    [
      [0, flats.from],
      [wide + 0.5, flats.from],
      [wide + 0.5, 25],
      [0, 25],
    ],
    'pavers:' + brick
  )
  ground(
    k,
    [
      [5.4, deep],
      [wide, deep],
      [wide, flats.from],
      [5.4, flats.from],
    ],
    'pavers:' + brick
  )
  ground(
    k,
    [
      [0, 0],
      [wide, 0],
      [wide, springfieldYard - 0.1],
      [0, springfieldYard - 0.1],
    ],
    'flags:#b7a497'
  )
  ground(
    k,
    [
      [0, springfieldYard],
      [wide + 0.4, springfieldYard],
      [wide + 0.4, -8.6],
      [4, -6.8],
      [0.2, -3.2],
    ],
    'asphalt:#a3a19d'
  )
  // Seven boarded doors under a lean-to roof.
  const [l, r] = plan.store.u,
    [from, to] = plan.store.v
  const n = 7,
    each = (to - from) / n
  on(k, [l, to], [l, from], (w) => {
    for (let i = 0; i < n; i++) {
      const x = (i + 0.5) * each
      k.box(x, 0.98, 0, each - 0.13, 1.84, 0.05, i % 2 ? '#b8652f' : '#c06d35')
      for (let j = 1; j < 5; j++)
        k.box(x + (j / 5 - 0.5) * (each - 0.13), 0.98, 0.028, 0.012, 1.8, 0.004, '#8b4a22')
      for (const y of [0.4, 1.6]) k.box(x - 0.08, y, 0.035, 0.42, 0.045, 0.012, '#c3c5c4')
      k.box(x, 2.02, -0.05, each - 0.13, 0.2, 0.02, '#2b2927')
    }
    for (let i = 0; i <= n; i++) k.box(i * each, 1.05, -0.04, 0.14, 2.2, 0.18, look.brick.tint)
    k.box(w / 2, 2.17, 0.03, w + 0.1, 0.12, 0.2, '#e3d9c2')
  })
  on(k, [r, from], [r, to], (w) => panel(k, 0, w, -0.3, 2.75, 0, look.brick))
  for (const [a, b] of [
    [
      [l, from],
      [r, from],
    ],
    [
      [r, to],
      [l, to],
    ],
  ] as [Vec2, Vec2][])
    on(k, a, b, (w) => {
      panel(k, 0, w, -0.3, 2.2, 0, look.brick)
      const up = a[0] < b[0]
      k.tri([0, 2.2, 0], [w, 2.2, 0], [up ? w : 0, 2.75, 0], look.brick.tint)
    })
  slope(
    k,
    [
      [l - 0.15, 2.16, -from + 0.08],
      [l - 0.15, 2.16, -to - 0.08],
      [r + 0.05, 2.78, -to - 0.08],
      [r + 0.05, 2.78, -from + 0.08],
    ],
    slate
  )
  terrain(k, () => {
    const paint = (line: Vec2[], high: number, tint: string, cap: string, thick: number) => {
      for (let i = 1; i < line.length; i++)
        on(k, line[i - 1], line[i], (w) => {
          const n = Math.max(1, Math.round(w / 3))
          for (let j = 0; j < n; j++) {
            k.box(((j + 0.5) * w) / n, high / 2 - 0.1, 0, w / n + 0.01, high + 0.2, thick, tint)
            k.box(((j + 0.5) * w) / n, high + 0.03, 0, w / n + 0.01, 0.09, thick + 0.05, cap)
          }
        })
    }
    const { side, front, pier } = springfieldWall
    paint(side, 2.05, coat('gault:#a1906c').tint, '#8a7a5e', 0.24)
    paint(front, 0.72, coat('gault:#a1906c').tint, '#8a7a5e', 0.26)
    k.box(pier[0], 0.6, -pier[1], 0.5, 1.3, 0.5, coat('gault:#8f8063').tint)
    k.box(pier[0], 1.28, -pier[1], 0.58, 0.1, 0.58, '#7e7058')
  })
}

const model: BuildingDetail = {
  id: 'w179632963',
  name: 'Springfield Court',
  view: [618.6, -1184.6, 625.4, -1193.7, 3.6],
  wall: look.brick.tint,
  roof: slate.tint,
  eaves,
  mass(k) {
    onFront(k, 'springfield', () => {
      house(k)
      block(k)
      yard(k)
    })
    return true
  },
}
export default model
