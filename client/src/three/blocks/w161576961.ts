import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { grounds, onPlot, streetName } from '../regional/defrevilleGrounds'
import { allendalePorch } from '../regional/defrevillePlan'
import {
  coat,
  course,
  climber,
  dentilCourse,
  dim,
  flat,
  ground,
  lid,
  on,
  panel,
  rim,
  roof,
  rooflight,
  sides,
  skirt,
  splay,
  spread,
  stack,
  stoneLights,
  valley,
  wall,
  white,
  type Light,
  type Look,
} from '../regional/defrevilleParts'
import { arch, downpipe } from '../regional/tenisonMasonry'
import { archedDoor } from '../regional/tenisonTerraces'
import type { BuildingDetail } from './types'

// 36 De Freville Avenue, called Allendale in old directories, on the north
// corner of Humberstone Road. The photograph on page 13 of the De Freville
// Conservation Area Appraisal, May 2020, shows it from the junction: an L of pale
// gault with red courses, a white stone bay below the west gable, the porch in
// the angle with a round-headed door, the tall stack beside it and a pointed
// arch in red brick on the gable to Humberstone Road.
// https://www.greatercambridgeplanning.org/media/etxlayzq/de-freville-2020.pdf
// Ridges and the lower wing behind follow the Environment Agency survey. The
// map lacks that wing. Estimates: the ground floor behind the shrubs, the north
// and east sides, the wing and the place of its stack.
const look: Look = { brick: coat('gault:#c3b48b'), red: coat('brick:#99705a'), stone: '#ece8dd' }
const slate = coat('slate:#6c6f74'),
  clay = '#b5684f'
const face = 0.55,
  eaves = 6.35,
  west = 9.62,
  main = 9.75
/** Width of the west wing, and the walls of the main range. */
const wing = 4.64,
  south = 10.14,
  near = 2.7,
  far = 9.35
const across = (near + far) / 2

/** Two-storey bay of white stone with sashes between its piers. */
function bay(k: Kit, x: number) {
  const line = splay(x, 1.62, 0.98, 0.68)
  const { brick, red, stone } = look
  sides(k, line, (l, i) => {
    const lights = i === 1 ? 2 : 1,
      about = { stone, pier: 0.19, middle: 0.2 }
    panel(k, 0, l, -0.16, 0.86, 0, brick)
    rim(k, l, 0.86, 1, 0.08, stone)
    stoneLights(k, l, 1, 2.98, lights, about)
    panel(k, 0, l, 2.98, 3.2, 0, flat(stone))
    rim(k, l, 3.2, 3.3, 0.06, stone)
    rim(k, l, 3.3, 3.4, 0.13, stone)
    // Brickwork between the storeys with a red course on the cornice.
    panel(k, 0, l, 3.4, 4.28, 0, brick)
    course(k, l, 3.42, 0.16, red)
    rim(k, l, 4.28, 4.42, 0.09, stone)
    stoneLights(k, l, 4.42, 5.95, lights, about)
    panel(k, 0, l, 5.95, 6.2, 0, flat(stone))
    rim(k, l, 6.2, 6.3, 0.07, stone)
    rim(k, l, 6.3, 6.42, 0.15, stone)
  })
  const edge = spread(line, 0.18)
  sides(k, edge, (l) => k.box(l / 2, 6.45, -0.02, l + 0.05, 0.09, 0.1, '#2a2c2e'))
  lid(k, edge, 6.41, dim(white, 0.7), true)
  const top: Vec2[] = [
    [x - 0.5, 0],
    [x - 0.5, 0.01],
    [x + 0.5, 0.01],
    [x + 0.5, 0],
  ]
  skirt(k, edge, 6.48, top, 7.55, slate)
}

/** Red brick arch drawn on the south gable. The bricks point to its two centres. */
function pointedArch(k: Kit, x: number, spring: number, half: number, high: number, deep: number) {
  const { red } = look
  const r = (half * half + high * high) / (2 * half),
    n = 14
  const reach = Math.acos((r - half) / r)
  for (const s of [-1, 1]) {
    const at = (i: number, out: number): [number, number, number] => {
      const t = (i / n) * reach,
        d = r + out
      // The band closes on the middle line at the point.
      const u = s * ((r + out) * Math.cos(t) - (r - half))
      return [x + (s > 0 ? Math.max(0, u) : Math.min(0, u)), spring + d * Math.sin(t), 0.014]
    }
    const step = (r * reach) / n
    for (let i = 0; i < n; i++) {
      const [a, b, c, d] = [at(i, 0), at(i, deep), at(i + 1, deep), at(i + 1, 0)]
      const uv: Vec2[] = [
        [0, i * step],
        [deep, i * step],
        [deep, (i + 1) * step],
        [0, (i + 1) * step],
      ]
      const [p, q, v, w] = s > 0 ? [0, 1, 2, 3] : [1, 0, 3, 2]
      const points = [a, b, c, d]
      k.tri(points[p], points[q], points[v], red.tint, [uv[p], uv[q], uv[v]])
      k.tri(points[p], points[v], points[w], red.tint, [uv[p], uv[v], uv[w]])
    }
  }
}

const sash = (x: number, low: number, top: number, w = 0.85): Light => ({ x, w, low, top })
function walls(k: Kit) {
  const { red } = look
  // West gable.
  wall(
    k,
    [0, face],
    [wing, face],
    [
      [0, eaves],
      [wing / 2, west],
      [wing, eaves],
    ],
    look,
    {
      more: (w) => {
        const gap: Vec2[] = [[w / 2 - 1.62, w / 2 + 1.62]]
        course(k, w, 3.42, 0.16, red, gap)
        dentilCourse(k, w, 5.86, red, gap)
        const half = (y: number) => ((west - y) / (west - eaves)) * (w / 2)
        for (const y of [7.6, 7.78]) {
          const h = half(y + 0.09) - 0.02
          k.at(w / 2 - h, 0, 0, 0, () => course(k, 2 * h, y, 0.08, red))
        }
        bay(k, w / 2)
        // White boards leave a small dark shadow at the point.
        k.box(w / 2, west - 0.55, 0.03, 0.1, 0.16, 0.05, '#4d4a42')
      },
    }
  )
  // The wing beside the porch, then the long wall behind it.
  wall(k, [wing, face], [wing, near], eaves, look, { more: (w) => dentilCourse(k, w, 5.86, red) })
  wall(k, [wing, near], [south, near], eaves, look, {
    lights: [{ ...sash(0.62, 4.5, 5.72, 0.46), head: 'none' }],
    more: (w) => {
      dentilCourse(k, w, 5.86, red)
      k.at(1.86, 0, 0, 0, () => course(k, w - 1.86, 3.42, 0.16, red))
      // Breast below the stack.
      const [a, b] = [7.3 - wing, 8.85 - wing]
      panel(k, a, b, -0.16, 5.86, 0.09, look.brick)
      for (const [x, y] of [
        [a, 0],
        [b, 0.09],
      ])
        k.at(x, 0, y ? 0.09 : 0, y ? Math.PI / 2 : -Math.PI / 2, () =>
          panel(k, 0, 0.09, -0.16, 5.86, 0, look.brick)
        )
      k.at(a, 0, 0, 0, () => course(k, b - a, 3.42, 0.16, red, [], 0.1))
      climber(
        k,
        [
          [2.15, 3.7],
          [2.3, 5.6],
        ],
        0.6,
        70,
        ['#d8c65a', '#c4a84a', '#b9b552'],
        0.32
      )
      downpipe(k, w - 0.35, 6, 0.05)
    },
  })
  // Gable to Humberstone Road.
  const window = 2.98
  const pair = (low: number, top: number): Light[] =>
    [-0.46, 0.46].map((d) => ({ ...sash(window + d, low, top, 0.76), head: 'none' }))
  wall(
    k,
    [south, near],
    [south, far],
    [
      [0, eaves],
      [across - near, main],
      [far - near, eaves],
    ],
    look,
    {
      lights: [...pair(4.42, 6.05), ...pair(0.95, 2.85)],
      more: (w) => {
        for (const [low, top] of [
          [4.42, 6.05],
          [0.95, 2.85],
        ]) {
          k.box(window, (low + top) / 2, 0.01, 0.17, top - low, 0.08, look.stone)
          for (const d of [-0.46, 0.46])
            arch(k, { x: window + d, w: 0.8, sill: low, head: top + 0.02, rise: 0.08 }, 0.2, red.tint)
        }
        dentilCourse(k, w, 5.86, red, [[window - 1.42, window + 1.42]])
        // The two courses turn up into the arch.
        for (const s of [-1, 1])
          for (const y of [5.86, 5.96, 6.06])
            k.box(window + s * 1.15, y + 0.04, 0.004, 0.5, 0.06, 0.02, red.tint)
        pointedArch(k, window, 5.9, 1.22, 1.95, 0.25)
        course(k, w, 3.42, 0.16, red)
      },
    }
  )
  // North side, close to No. 34.
  wall(
    k,
    [0, far],
    [0, face],
    [
      [0, eaves],
      [far - across, main],
      [far - near, eaves],
      [far - face, eaves],
    ],
    look,
    {
      lights: [sash(1.5, 4.4, 5.9), sash(5.6, 4.4, 5.9), sash(1.5, 1, 2.7)],
      more: (w) => course(k, w, 5.95, 0.16, red),
    }
  )
  // Back of the main range and the lower wing.
  const [a, b, end] = [3.9, 8.7, 14.2]
  wall(k, [south, far], [0, far], eaves, look, {
    lights: [sash(8.2, 4.4, 5.8), sash(8.2, 0.95, 2.7)],
    more: () => downpipe(k, 9.7, 6.1, 0.05),
  })
  wall(k, [b, far], [b, end], 5.6, look, {
    lights: [sash(1.5, 3.65, 5), sash(3.5, 3.65, 5), sash(1.4, 0.95, 2.45), sash(3.4, 0.95, 2.45)],
    more: (w) => course(k, w, 3.1, 0.16, red),
  })
  wall(
    k,
    [b, end],
    [a, end],
    [
      [0, 5.6],
      [(b - a) / 2, 8.2],
      [b - a, 5.6],
    ],
    look,
    { lights: [sash(1.3, 3.65, 5), sash(3.5, 3.65, 5), { ...sash(2.4, 0.95, 2.45), w: 1.4 }] }
  )
  wall(k, [a, end], [a, far], 5.6, look, { lights: [sash(2.4, 3.65, 5)] })
}

/** Flat-roofed porch in the angle. The front door faces the avenue. */
function porch(k: Kit) {
  const { stone, brick, red } = look
  const { end, front } = allendalePorch,
    high = 3.46
  const floor = 0.14,
    x = 0.78
  wall(k, [wing, front], [end, front], high, look, {
    lights: [{ x, w: 0.98, low: floor - 0.1, top: 2.62, rise: 0.49, panes: 'open', deep: 0.002 }],
    more: (w) => {
      archedDoor(k, x, floor, brick.tint, stone, '#3f4a58')
      k.at(1.56, 0, 0, 0, () => course(k, w - 1.56, 3.16, 0.16, red))
      // Number plate on the right.
      k.box(1.6, 1.62, 0.012, 0.16, 0.13, 0.02, '#2b3f73')
      k.sign(1.6, 1.62, 0.024, 0.15, 0.12, '36', '#2b3f73', '#f2f1ea', 0, {
        border: false,
        height: 0.7,
        pixelsPerMetre: 700,
      })
      k.box(x, 0.02, 0.32, 1.3, 0.12, 0.42, 'stone:#a9a294')
    },
  })
  wall(k, [end, front], [end, near], high, look, {
    lights: [sash(1.55, 0.86, 2.08, 0.42)],
    more: (w) => {
      course(k, w, 3.16, 0.16, red)
      climber(
        k,
        [
          [0.35, 1.2],
          [0.5, 2.4],
          [0.9, 3.1],
        ],
        0.75,
        90,
        ['#e07a2c', '#d9902f', '#5f7a3c', '#e5682a'],
        0.3
      )
    },
  })
  const cap: Vec2[] = [
    [wing, front - 0.12],
    [end + 0.12, front - 0.12],
    [end + 0.12, near],
  ]
  for (const [i, h, out] of [
    [0, 0.1, 0.04],
    [1, 0.14, 0.12],
  ])
    for (const [a, b] of [
      [cap[0], cap[1]],
      [cap[1], cap[2]],
    ])
      on(k, a, b, (l) => k.box(l / 2, high + 0.05 + i * 0.12, -0.12 - 0.12 + out, l, h, 0.24, stone))
  on(k, [wing, front], [end, front], (l) =>
    k.box(l / 2, high + 0.18, -(near - front) / 2, l + 0.1, 0.05, near - front, '#80868a')
  )
  // Creeper from the bay over the door.
  on(k, [wing, front], [end, front], (l) =>
    climber(
      k,
      [
        [-0.2, 3.2],
        [0.8, 3.38],
        [l, 3.35],
      ],
      0.5,
      90,
      ['#5d8a3c', '#4c7a34', '#6f9a48'],
      0.32,
      0.12
    )
  )
  on(k, [wing - 0.7, face], [wing, face], () =>
    climber(
      k,
      [
        [0.42, 0.3],
        [0.35, 2],
        [0.4, 3.6],
      ],
      0.42,
      80,
      ['#5d8a3c', '#4c7a34', '#6f9a48'],
      0.32,
      0.06
    )
  )
}

function roofs(k: Kit) {
  const finish = { cover: slate, crest: clay, gutter: '#26282a' }
  // The north eave of the wing stops at the gable behind it.
  roof(k, {
    ...finish,
    u: [0, wing],
    v: [face, near],
    along: 'v',
    eaves,
    ridge: west,
    ends: ['gable', 'plain'],
    verge: 0.3,
  })
  roof(k, {
    ...finish,
    u: [0, wing],
    v: [near, across],
    along: 'v',
    eaves,
    ridge: west,
    ends: ['plain', 'plain'],
    over: [-0.03, 0.24],
  })
  roof(k, {
    ...finish,
    u: [0, south],
    v: [near, far],
    along: 'u',
    eaves,
    ridge: main,
    ends: ['gable', 'gable'],
    verge: 0.3,
  })
  roof(k, {
    ...finish,
    u: [3.9, 8.7],
    v: [across, 14.2],
    along: 'v',
    eaves: 5.6,
    ridge: 8.2,
    ends: ['plain', 'gable'],
  })
  // The two slopes in the angle meet in a lead valley.
  const p = (west - eaves) / (wing / 2),
    q = (main - eaves) / (across - near)
  const at = (y: number): [number, number, number] => [wing - (y - eaves) / p, y, -(near + (y - eaves) / q)]
  valley(k, at(6.05), at(west), [0, -1], [1, 0], 0.12)
  rooflight(k, wing - 1.15, eaves + 1.15 * p, 1.75, Math.PI / 2, 0.95, 0.7, 0.85)
}
function stacks(k: Kit) {
  const about = { brick: coat('gault:#b0a076'), red: look.red, flare: 0, tint: '#b06049' }
  stack(k, {
    ...about,
    u: [7.3, 8.85],
    v: [2.74, 3.5],
    foot: 6,
    top: 9.95,
    bands: [7.45, 9.5],
    pots: 3,
    high: 0.68,
    ribbed: true,
  })
  stack(k, {
    ...about,
    u: [0.02, 0.72],
    v: [4.95, 6.95],
    foot: 7.5,
    top: 10.45,
    bands: [10],
    pots: 5,
    high: 0.5,
  })
  stack(k, {
    ...about,
    u: [5.6, 6.9],
    v: [10.6, 11.3],
    foot: 7,
    top: 8.95,
    bands: [8.6],
    pots: 4,
    high: 0.45,
    flare: 0.1,
  })
}

const model: BuildingDetail = {
  id: 'w161576961',
  name: '36 De Freville Avenue',
  aliases: ['Allendale'],
  view: [966, -1071.5, 982.6, -1083.2, 4.2],
  wall: 'stock:#cbc1ab',
  roof: 'slate:#a09798',
  eaves,
  mass(k) {
    onPlot(k, 'allendale', () => {
      walls(k)
      porch(k)
      roofs(k)
      stacks(k)
      if (k.scope === 'building') return
      ground(
        k,
        [
          [-0.9, -4.1],
          [0.3, -4.1],
          [4.2, -1.1],
          [6.1, -0.9],
          [6.1, 0.7],
          [4.7, 0.7],
          [3.9, -0.3],
          [-0.9, -2.9],
        ],
        'aggregate:#cbb99a'
      )
      streetName(k, 13.4, -1.6, Math.PI / 2, 'HUMBERSTONE ROAD', 1.3)
      // Green street cabinet at the end of the wall.
      k.box(13.25, 0.62, -4.9, 0.42, 1.24, 0.78, '#2f5a4c')
      k.box(13.25, 1.26, -4.9, 0.48, 0.06, 0.84, '#28493f')
      for (let i = 0; i < 7; i++) k.box(13.465, 0.2 + i * 0.15, -4.9, 0.012, 0.05, 0.66, '#23443a')
    })
    grounds(k, 'allendale', {
      coping: 'stock:#cfc3a4',
      shrubs: [
        { at: [1, -1.1], wide: 1.3, high: 0.95, tint: '#56713a' },
        { at: [2.6, -1.3], wide: 1.4, high: 1 },
        { at: [6.9, -0.4], wide: 1.5, high: 1.35, tint: '#4b6a35' },
        { at: [7.6, 1.6], wide: 1.6, high: 2.4, tint: '#5f7a42' },
        { at: [9.4, 1.4], wide: 1.7, high: 2.2, tint: '#7c8440' },
        { at: [11.4, 4.2], wide: 2.2, high: 3.1, tint: '#6b7c3f' },
        { at: [11.5, 7.6], wide: 1.6, high: 2.2, tint: '#64793d' },
      ],
    })
    return true
  },
}
export default model
