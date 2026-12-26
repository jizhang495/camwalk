import type { Vec2 } from '../../geo'
import { terrain, type Kit } from '../kit'
import { broadTree } from '../regional/castleEndTrees'
import { grounds, onPlot } from '../regional/defrevilleGrounds'
import {
  briarcroftFront,
  briarcroftLeaf,
  briarcroftRoom,
  briarcroftStack,
  gardenTrees,
  motorHouse as motorPlan,
  onMap,
} from '../regional/defrevillePlan'
import {
  coat,
  course,
  dim,
  flat,
  ground,
  lid,
  mullioned,
  on,
  panel,
  rim,
  roof,
  rooflight,
  sides,
  skirt,
  stack,
  stoneLights,
  valley,
  wall,
  white,
  archedSash,
  type Light,
  type Look,
  type Point,
} from '../regional/defrevilleParts'
import { downpipe, leaves, rake } from '../regional/tenisonMasonry'
import type { BuildingDetail } from './types'

// 89 De Freville Avenue, Briarcroft, mapped as No. 91. The selling agent's
// photographs of July 2025 show the front from the road and the back from the
// garden: orange-red brick with stone bands, a square stone bay of two storeys
// below a gable with a half-round attic light, round-headed windows to its
// right, two stacks, small sashes over a flat-roofed garden room and a glazed
// room at the south corner.
// https://www.rightmove.co.uk/properties/164982050
// The same photographs show the real No. 91 south of the drive, a former motor
// house with white boards on its gable. The map lacks it, so it is drawn here.
// Heights follow the Environment Agency survey and are raised by 0.3 m to fit
// the photographs. Estimates: the front door on the north side, the windows of
// both side walls and the depth of the rooms at the back.
const look: Look = { brick: coat('brick:#b0855f'), red: coat('brick:#925c43'), stone: '#cab391' }
const pale: Look = { ...look, stone: '#dfd6c0' }
const slate = coat('slate:#6d7278'),
  clay = '#a5654b'
const eaves = 6.6,
  ridge = 9.6,
  apex = 9.85
/** Front of the gabled part and of the wall to its right. */
const { face, set, rear, gable } = briarcroftFront,
  end = 12.4
const north = 9.84,
  wing = 3.2
const middle = (set + rear) / 2

/** Stone string courses at the sills of both floors. */
function strings(k: Kit, w: number, gaps: Vec2[] = []) {
  for (const [y, h] of [
    [0.42, 0.1],
    [3.98, 0.12],
  ]) {
    let from = 0
    for (const [a, b] of [...gaps, [w, w]]) {
      if (a - from > 0.05) k.box((from + a) / 2, y, 0.015, a - from, h, 0.07, pale.stone)
      from = b
    }
  }
}

/** Square bay in buff stone: three sashes in front, one at each side. */
function bay(k: Kit, x: number) {
  const { half, out } = briarcroftFront.bay
  const line: Vec2[] = [
    [x - half, 0],
    [x - half, out],
    [x + half, out],
    [x + half, 0],
  ]
  const { stone, brick } = look
  const shade = dim(stone, 0.86)
  sides(k, line, (l, i) => {
    const lights = i === 1 ? 3 : 1,
      pier = i === 1 ? 0.42 : 0.16
    panel(k, 0, l, -0.16, 0.44, 0, brick)
    rim(k, l, 0.4, 0.56, 0.08, stone)
    for (const [low, top] of [
      [0.56, 2.5],
      [4.14, 5.84],
    ]) {
      stoneLights(k, l, low, top, lights, { stone, pier, middle: 0.27, deep: 0.16 })
      // Slim shafts with a cap and a foot stand in front of the piers.
      const each = (l - 2 * pier - (lights - 1) * 0.27) / lights
      for (let j = 0; j <= lights; j++) {
        const u = j === 0 ? pier / 2 : j === lights ? l - pier / 2 : pier + j * each + (j - 0.5) * 0.27
        const w = j === 0 || j === lights ? Math.min(0.26, pier) : 0.19
        k.box(u, (low + top) / 2, 0.035, w * 0.72, top - low - 0.2, 0.08, shade)
        k.box(u, top - 0.24, 0.045, w + 0.02, 0.1, 0.12, stone)
        k.box(u, top - 0.08, 0.05, w + 0.08, 0.16, 0.13, stone)
        k.box(u, low + 0.07, 0.045, w + 0.04, 0.14, 0.12, stone)
      }
    }
    panel(k, 0, l, 2.5, 2.86, 0, flat(stone))
    rim(k, l, 2.84, 2.95, 0.1, stone)
    // Sunk panels between the floors.
    panel(k, 0, l, 2.95, 4, 0, flat(stone))
    for (let j = 0; j < lights; j++) {
      const w = l / lights
      k.box((j + 0.5) * w, 3.42, 0.004, w - 0.34, 0.72, 0.02, dim(stone, 0.7))
      k.box((j + 0.5) * w, 3.41, 0.01, w - 0.4, 0.66, 0.02, shade)
    }
    rim(k, l, 4, 4.14, 0.1, stone)
    panel(k, 0, l, 5.84, 6.12, 0, flat(stone))
    rim(k, l, 6.1, 6.18, 0.06, stone)
    panel(k, 0, l, 6.18, 6.62, 0, look.red)
    k.box(l / 2, 6.5, 0.03, l + 0.04, 0.09, 0.08, look.red.tint)
  })
  const edge: Vec2[] = line.map(([u, z], i) => [u + (u < x ? -0.2 : 0.2), i === 1 || i === 2 ? z + 0.22 : 0])
  lid(k, edge, 6.6, '#5b4d44', true)
  sides(k, edge, (l) => k.box(l / 2, 6.65, -0.03, l + 0.04, 0.1, 0.1, '#35383b'))
  skirt(
    k,
    edge,
    6.69,
    [
      [x - 1, 0],
      [x - 1, 0.03],
      [x + 1, 0.03],
      [x + 1, 0],
    ],
    7.14,
    coat('slate:#7f858b')
  )
}

const sash = (x: number, low: number, top: number, w = 0.85): Light => ({
  x,
  w,
  low,
  top,
  head: 'brick',
  rise: 0.09,
})
const round = (x: number, low: number, top: number, w = 0.86): Light => ({
  ...sash(x, low, top, w),
  rise: w / 2,
})

function walls(k: Kit) {
  const { red } = look
  const half = gable / 2,
    pitch = (apex - eaves) / half
  wall(
    k,
    [0, face],
    [gable, face],
    [
      [0, eaves],
      [half, apex],
      [gable, eaves],
    ],
    pale,
    {
      lights: [{ x: half, w: 1.72, low: 7.3, top: 8.42, rise: 0.54, panes: 'open', head: 'brick', deep: 0.12 }],
      more: (w) => {
        const hole = { x: half, w: 1.72, sill: 7.3, head: 8.42, rise: 0.54 }
        archedSash(k, hole, -0.12, white, 3, false)
        k.box(half, 7.94, -0.1, 1.6, 0.05, 0.05, white)
        for (let i = 0; i < 6; i++)
          if (i % 2 === 0 || i === 5) k.box(half - 0.72 + i * 0.288, 8.1, -0.1, 0.022, 0.3, 0.03, white)
        k.box(half, 7.27, 0.03, 1.95, 0.08, 0.16, pale.stone)
        // Moulded hood over the attic light, and brick mouldings beside the boards.
        const n = 12
        for (let i = 0; i < n; i++) {
          const at = (j: number): Vec2 => {
            const t = Math.PI * (0.16 + (0.68 * j) / n)
            return [half - 1.18 * Math.cos(t), 7.72 + 1.02 * Math.sin(t)]
          }
          rake(k, at(i), at(i + 1), 0.05, 0.075, 0.13, dim('#c08a5f', 1), 0, 0.02)
        }
        const foot = apex - pitch * (half - 0.1)
        for (const [lift, h, d] of [
          [-0.42, 0.1, 0.1],
          [-0.56, 0.06, 0.05],
        ]) {
          rake(k, [0.1, foot], [half, apex], 0.02, h, d, red.tint, lift)
          rake(k, [half, apex], [w - 0.1, foot], 0.02, h, d, red.tint, lift)
        }
        strings(k, w, [[1.25, 4.85]])
        course(k, w, 6.05, 0.16, red, [[1.25, 4.85]])
        bay(k, briarcroftFront.bay.u)
        downpipe(k, 0.16, 6.3, 0.05)
      },
    }
  )
  wall(k, [gable, face], [gable, set], eaves, pale)
  wall(k, [gable, set], [north, set], eaves, pale, {
    lights: [round(1.95, 0.52, 2.62), round(1.95, 4.14, 5.9)],
    more: (w) => {
      strings(k, w)
      course(k, w, 6.05, 0.16, red)
      downpipe(k, 0.14, 6.3, 0.05)
    },
  })
  // North side with the front door.
  const door = 2.3
  wall(
    k,
    [north, set],
    [north, end],
    [
      [0, eaves],
      [middle - set, ridge],
      [rear - set, eaves],
      [end - set, 6.4],
    ],
    pale,
    {
      lights: [
        { x: door, w: 1.1, low: 0.02, top: 2.75, rise: 0.3, panes: 'open', deep: 0.18 },
        sash(door, 4.14, 5.8),
        sash(5.4, 4.14, 5.8),
        sash(5.4, 0.7, 2.5),
        sash(8.6, 4.4, 5.6, 0.7),
      ],
      more: (w) => {
        strings(k, w, [[door - 0.6, door + 0.6]])
        panel(k, door - 0.55, door + 0.55, 0.02, 2.75, -0.18, flat('#d9d2c0'))
        leaves(k, door, 0.12, 0.92, 2.04, -0.12, 1, '#3a4a42', [
          [0.16, 0.82, false],
          [1, 1.88, true],
        ])
        k.box(door, 2.4, -0.14, 0.92, 0.34, 0.03, 'glass:#354153')
        // Small stone porch hood on brackets.
        k.box(door, 3, 0.34, 1.9, 0.16, 0.7, pale.stone)
        k.box(door, 3.11, 0.34, 1.98, 0.06, 0.78, pale.stone)
        for (const s of [-1, 1]) k.box(door + s * 0.78, 2.76, 0.17, 0.14, 0.34, 0.34, pale.stone)
        k.box(door, 0.03, 0.4, 1.5, 0.14, 0.8, pale.stone)
      },
    }
  )
  // Back walls and the south side below its broad gable.
  wall(k, [north, end], [wing, end], 6.4, pale, {
    lights: [1.95, 4.1].map((x) => ({ ...sash(x, 4.7, 5.86), panes: [2, 1] as [number, number] })),
  })
  wall(k, [wing, end], [wing, rear], 6.4, pale)
  wall(k, [wing, rear], [0, rear], eaves, pale, {
    lights: [sash(1.7, 4.1, 5.75, 0.95)],
    more: () => downpipe(k, 0.14, 6.3, 3.6),
  })
  wall(
    k,
    [0, rear],
    [0, face],
    [
      [0, eaves],
      [rear - middle, ridge],
      [rear - set, eaves],
      [rear - face, eaves],
    ],
    pale,
    {
      lights: [
        sash(1.4, 4.14, 5.7, 0.6),
        sash(7.4, 4.14, 5.8, 0.7),
        sash(6.2, 7, 7.9, 0.5),
        { ...sash(7.2, 0.8, 2.6, 0.6), panes: 'blank' },
      ],
      more: (w) => {
        strings(k, w, [[3.6, 5.3]])
        course(k, w, 2.95, 0.12, coat('brick:#c08f66'), [[3.6, 5.3]])
      },
    }
  )
}

/** Flat-roofed garden room across the back, and the glazed room at the south corner. */
function rooms(k: Kit) {
  const [a, b, out] = [2.75, north, 14.05]
  const high = 3
  const room: Look = { ...look, stone: white }
  const light = (x: number, w: number): Light => ({ x, w, low: 0.95, top: 2.85, panes: 'open', head: 'none' })
  wall(k, [b, end], [b, out], high, room)
  wall(k, [b, out], [a, out], high, room, {
    lights: [light(1.2, 1.15), { x: 3.95, w: 3.3, low: 0.08, top: 2.92, panes: 'open', head: 'none' }],
    more: () => {
      k.at(1.2 - 0.575, 0, -0.03, 0, () => mullioned(k, 1.15, 0.95, 2.85, 2, { transom: 0.78 }))
      k.at(3.95 - 1.65, 0, -0.03, 0, () => mullioned(k, 3.3, 0.08, 2.92, 4, { transom: 0.82 }))
    },
  })
  wall(k, [a, out], [a, end], high, room, {
    lights: [light(0.85, 1.2)],
    more: () => k.at(0.25, 0, -0.03, 0, () => mullioned(k, 1.2, 0.95, 2.85, 3, { transom: 0.78 })),
  })
  // Deep white fascia, lead and a glazed lantern.
  for (const [p, q] of [
    [
      [b, end],
      [b, out],
    ],
    [
      [b, out],
      [a, out],
    ],
    [
      [a, out],
      [a, end],
    ],
  ] as [Vec2, Vec2][])
    on(k, p, q, (l) => {
      k.box(l / 2, 3.27, -0.1, l + 0.12, 0.56, 0.32, white)
      k.box(l / 2, 3.57, -0.08, l + 0.24, 0.07, 0.42, '#d8d6cd')
    })
  k.box((a + b) / 2, 3.48, -(end + out) / 2, b - a, 0.06, out - end, '#74797c')
  const [c, d, e, f] = [4.6, 8.2, end + 0.35, out - 0.35]
  const cover = flat('glass:#6e7f88')
  roof(k, {
    u: [c, d],
    v: [e, f],
    along: 'u',
    eaves: 3.62,
    ridge: 4.05,
    ends: ['hip', 'hip'],
    hip: 0.5,
    over: 0.05,
    cover,
    board: '#44484a',
    gutter: '#3c4042',
  })
  // Glazed room with a brick foot and a slated roof.
  const line = briarcroftRoom
  const corner: Vec2[] = [line[3], line[2], line[1], line[0], [0, rear - 0.6]]
  for (let i = 1; i < corner.length; i++)
    on(k, corner[i - 1], corner[i], (l) => {
      panel(k, 0, l, -0.45, 0.8, 0, look.brick)
      const n = Math.max(1, Math.round(l / 0.62))
      k.box(l / 2, 0.82, 0.02, l + 0.03, 0.09, 0.14, white)
      mullioned(k, l, 0.86, 2.95, n, { transom: 0.76, small: 2 })
      panel(k, 0, l, 2.95, 3.15, 0, flat(white))
      k.box(l / 2, 3.2, 0.04, l + 0.16, 0.12, 0.2, '#3f4346')
    })
  const top: Point[] = [
    [0.02, 3.95, -(rear + 0.02)],
    [a - 0.4, 3.95, -(rear + 0.02)],
  ]
  const edge = line.map(([u, v], i): Point => [u + (i < 2 ? -0.12 : 0), 3.24, -v - (i > 1 ? 0.12 : 0)])
  const slates = coat('slate:#7b8085')
  for (const ring of [
    [edge[3], edge[2], top[0], top[1]],
    [edge[2], edge[1], top[0]],
    [edge[1], edge[0], [0.02, 3.95, -(rear - 0.55)] as Point, top[0]],
  ])
    slopeUp(k, ring, slates)
}
const slopeUp = (k: Kit, ring: Point[], paint: ReturnType<typeof coat>) => {
  // The room leans on two walls, so its roof has no regular plan.
  for (let i = 2; i < ring.length; i++) {
    const [a, b, c] = [ring[0], ring[i - 1], ring[i]]
    const up = (b[2] - a[2]) * (c[0] - a[0]) - (b[0] - a[0]) * (c[2] - a[2]) > 0
    const order = up ? [a, b, c] : [a, c, b]
    k.tri(
      order[0],
      order[1],
      order[2],
      paint.tint,
      order.map((p): Vec2 => [p[0] * 1.8, p[2] * 1.8]) as [Vec2, Vec2, Vec2]
    )
  }
}

function roofs(k: Kit) {
  const finish = { cover: slate, crest: clay, gutter: '#2d3032', board: '#7b4a34' }
  roof(k, {
    ...finish,
    u: [0, gable],
    v: [face, set],
    along: 'v',
    eaves,
    ridge: apex,
    ends: ['gable', 'plain'],
    verge: 0.2,
  })
  roof(k, {
    ...finish,
    u: [0, gable],
    v: [set, middle],
    along: 'v',
    eaves,
    ridge: apex,
    ends: ['plain', 'plain'],
    over: [-0.03, 0.2],
  })
  roof(k, {
    ...finish,
    u: [0, north],
    v: [set, rear],
    along: 'u',
    eaves,
    ridge,
    ends: ['gable', 'gable'],
    verge: 0.1,
  })
  roof(k, {
    ...finish,
    u: [wing, north],
    v: [middle, end],
    along: 'v',
    eaves: 6.4,
    ridge: 8.62,
    ends: ['plain', 'hip'],
    hip: 3.2,
  })
  const p = (apex - eaves) / (gable / 2),
    q = (ridge - eaves) / (middle - set)
  for (const s of [-1, 1]) {
    const at = (y: number): Point => [
      gable / 2 + s * (gable / 2 - (y - eaves) / p),
      y,
      -(set + (y - eaves) / q),
    ]
    valley(k, at(eaves), at(ridge - 0.05), [-s, 0], [0, -1], 0.13)
  }
  rooflight(k, 2.2, eaves + 2.6 * q, rear - 2.6, Math.PI, Math.atan(q), 0.6, 0.85)
}
function stacks(k: Kit) {
  const about = {
    brick: coat('brick:#a97d5b'),
    red: look.red,
    tint: '#b5694c',
    rows: 1,
    high: 0.6,
    flare: 0.17,
  }
  stack(k, { ...about, ...briarcroftStack, foot: -0.16, top: 11.2, bands: [9.9], pots: 3 })
  stack(k, { ...about, u: [4.55, 5.7], v: [3.75, 4.6], foot: 7.2, top: 10.9, bands: [9.4], pots: 3 })
}

/** The former motor house south of the drive. */
function motorHouse(k: Kit) {
  const { a, b, near, far } = motorPlan
  // The ground falls away behind it.
  const base = -0.45
  const low = 2.7,
    top = 5.9,
    mid = (b - a) / 2
  const home: Look = { ...look, stone: white }
  // Coarser than the kit's pebbledash, whose repeats show at this distance.
  const dash = { ...coat('dash:#ab967d'), scale: 6 }
  wall(k, [a, near], [b, near], low, home, {
    base,
    lights: [1.95, 4.45].map((x) => ({
      x,
      w: 2.1,
      low: 1.36,
      top: 2.24,
      panes: 'open' as const,
      head: 'none' as const,
    })),
    more: (w) => {
      for (const x of [1.95, 4.45]) {
        k.at(x - 1.05, 0, -0.03, 0, () => mullioned(k, 2.1, 1.36, 2.24, 3, { transom: 0.5, small: 2 }))
        k.box(x, 1.32, 0.03, 2.24, 0.07, 0.15, white)
        panel(k, x - 1.05, x + 1.05, 0.34, 1.26, 0.012, dash)
        k.box(x, 2.32, 0.02, 2.24, 0.14, 0.07, white)
      }
      k.box(w / 2, low - 0.06, 0.05, w + 0.1, 0.24, 0.12, white)
      gableBoards(k, w, low, top, dash)
    },
  })
  const plain = (x: number, w = 1.1): Light => ({ x, w, low: 1.1, top: 2.25, panes: [2, 2], head: 'none' })
  wall(k, [b, near], [b, far], low, home, {
    base,
    lights: [{ x: 1.5, w: 0.95, low: 0.02, top: 2.15, panes: 'open', head: 'none' }, plain(4.4)],
    more: () => {
      panel(k, 1.03, 1.97, 0.02, 2.15, -0.1, flat(white))
      leaves(k, 1.5, 0.06, 0.84, 2, -0.06, 1, '#7f918b', [
        [0.2, 0.9, false],
        [1.05, 1.86, true],
      ])
    },
  })
  wall(
    k,
    [b, far],
    [a, far],
    [
      [0, low],
      [mid, top],
      [b - a, low],
    ],
    home,
    { base, lights: [plain(2, 1.2), plain(4.4, 1.2)] }
  )
  wall(k, [a, far], [a, near], low, home, { base })
  roof(k, {
    u: [a, b],
    v: [near, far],
    along: 'v',
    eaves: low,
    ridge: top,
    ends: ['gable', 'gable'],
    cover: coat('plain:#6b4a38'),
    board: '#2a2a2b',
    gutter: '#2a2a2b',
    over: 0.3,
    verge: 0.3,
  })
  k.rod(-14, top + 0.02, -near + 0.3, -14, top + 0.02, -far - 0.3, 0.08, '#7a4a38', 6)
  rooflight(k, b - 1.2, low + 1.2, 6.2, Math.PI / 2, 0.78, 0.7, 0.9)
}
/** White boards between the roughcast panels of a gable. */
function gableBoards(k: Kit, w: number, low: number, top: number, dash: ReturnType<typeof coat>) {
  const mid = w / 2,
    pitch = (top - low) / mid
  const ring: Vec2[] = [
    [0, low],
    [w, low],
    [mid, top],
  ]
  k.tri(
    [0, low, 0],
    [w, low, 0],
    [mid, top, 0],
    dash.tint,
    ring.map(([x, y]): Vec2 => [x * dash.scale, y * dash.scale]) as [Vec2, Vec2, Vec2]
  )
  const z = 0.03
  const across = (y: number) => 2 * (mid - (y - low) / pitch)
  for (const y of [3.46, 4.42]) k.box(mid, y, z, across(y) - 0.1, 0.15, 0.05, white)
  for (const x of [0.95, 1.6, 2.28, 2.62, 3.78, 4.12, 4.8, 5.45]) {
    const high = Math.min(x, w - x) * pitch + low - 0.12
    const base = 2.8
    k.box(x, (base + high) / 2, z, 0.13, high - base, 0.05, white)
  }
  k.box(mid, 3.95, -0.01, 1.05, 0.86, 0.06, white)
  k.at(mid - 0.48, 0, 0.1, 0, () => mullioned(k, 0.96, 3.56, 4.34, 2, { transom: 0.5, small: 2 }))
}

/** Grey-green posts and one open leaf of the gate to the drive. */
function gate(k: Kit) {
  terrain(k, () => {
    const paint = '#8fa39c'
    for (const u of [-11.4, -6.95]) {
      k.box(u, 0.72, 4.1, 0.24, 1.5, 0.24, paint)
      k.box(u, 1.5, 4.1, 0.3, 0.07, 0.3, dim(paint, 0.85))
    }
    const { hinge, turn } = briarcroftLeaf
    k.at(hinge[0], 0, -hinge[1], turn, () => {
      k.box(1.05, 0.72, 0, 2.05, 1.1, 0.045, paint)
      for (let i = 0; i < 14; i++) k.box(0.1 + i * 0.146, 0.72, 0.027, 0.02, 1.06, 0.012, dim(paint, 0.78))
      for (const y of [0.22, 1.24]) k.box(1.05, y, 0, 2.08, 0.09, 0.07, dim(paint, 0.94))
    })
  })
}

const model: BuildingDetail = {
  id: 'w161580450',
  name: '89 De Freville Avenue',
  aliases: ['Briarcroft'],
  view: [945.6, -857.6, 929.4, -861.6, 4.6],
  wall: look.brick.tint,
  roof: 'slate:#a09798',
  eaves,
  mass(k) {
    onPlot(k, 'briarcroft', () => {
      walls(k)
      rooms(k)
      roofs(k)
      stacks(k)
      // Its floor lies a step below that of the house, like the drive.
      k.at(0, -0.2, 0, 0, () => motorHouse(k))
      if (k.scope === 'building') return
      const gravel = 'aggregate:#c9ad86'
      ground(
        k,
        [
          [-11.3, -4.4],
          [-7.1, -4.4],
          [-1.6, -0.6],
          [-1.6, 8.6],
          [-10.7, 8.6],
          [-10.7, 2.8],
          [-14, 2.8],
          [-14, -1],
        ],
        gravel
      )
      ground(
        k,
        [
          [-1.6, -3.4],
          [north + 1.4, -3.4],
          [north + 1.4, 0.4],
          [-1.6, 0.4],
        ],
        gravel
      )
      gate(k)
    })
    grounds(k, 'briarcroft', {
      // The beech is brown in the photographs of early spring. The walk shows summer.
      leaves: ['#a3b85c', '#8fa54e', '#b3c26a', '#b9a860'],
      core: ['#6f8440', '#64793a', '#7a8f48'],
      shrubs: [
        { at: [-8.6, 9.6], wide: 2, high: 1.9, tint: '#4c6637' },
        { at: [-10, 10.8], wide: 2.4, high: 2.3, tint: '#5b7040' },
      ],
    })
    if (k.scope === 'district') {
      const at = onMap('briarcroft')
      for (const tree of gardenTrees.briarcroft) broadTree(k, { ...tree, at: at(...tree.at) })
    }
    return true
  },
}
export default model
