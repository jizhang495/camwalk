import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { grounds, onPlot, streetName } from '../regional/defrevilleGrounds'
import { georgesBay, georgesLowBay, georgesPorch, georgesStacks } from '../regional/defrevillePlan'
import {
  block,
  brickHead,
  coat,
  flat,
  ground,
  lid,
  mullioned,
  on,
  panel,
  pot,
  roof,
  sides,
  skirt,
  slope,
  splay,
  spread,
  stoneLights,
  valley,
  wall,
  white,
  type Coat,
  type Light,
  type Look,
  type Point,
} from '../regional/defrevilleParts'
import { downpipe } from '../regional/tenisonMasonry'
import type { BuildingDetail } from './types'

// 56 De Freville Avenue, St George’s House, on the north corner of Aylestone
// Road, and a Building of Local Interest. The photograph on page 34 of the De
// Freville Conservation Area Appraisal, May 2020, shows it from the south-west:
// white painted brick with red window heads, brown tiles, a splayed bay of two
// storeys, a dark timber porch in the angle, a round window in the south gable
// and two tall stacks with ribbed white shafts and red heads.
// https://www.greatercambridgeplanning.org/media/etxlayzq/de-freville-2020.pdf
// Roof lines follow the Environment Agency survey, which also shows the lower
// wing on the east side. The map lacks that wing. Estimates: everything on the
// north and east sides and the wall behind the large shrub. The appraisal
// counts bays on three sides. The third stands on the east gable as a guess.
const painted: Coat = { tint: 'paintedStock:#f1f0eb', gain: 1, scale: 1 }
const look: Look = { brick: painted, red: coat('brick:#9a634b'), stone: '#d6d3c6' }
const tiles = coat('concrete:#67504a'),
  board = '#4b352e'
const face = 0.5,
  eaves = 6,
  ridge = 8.98
const wing = 4.83,
  south = 10.95,
  near = 2.4,
  far = 8.52
const middle = (near + far) / 2
/** Lower range on the east side, with a shallow roof on its north part. */
const east = { from: 3.2, to: 9.7, at: 6.45, end: 13, eaves: 5.7, ridge: 8.9, aisle: 1.4 }

const sash = (x: number, low: number, top: number, w = 0.86): Light => ({
  x,
  w,
  low,
  top,
  panes: [2, 2],
  head: 'brick',
})

/** Splayed bay of painted brick with a red head over each sash. */
function bay(k: Kit, x: number) {
  const line = splay(x, ...georgesBay)
  const storeys: Vec2[] = [
    [1.3, 3],
    [4.25, 5.72],
  ]
  sides(k, line, (l, i) => {
    let y = -0.16
    const pier = i === 1 ? 0.36 : 0.26
    for (const [low, top] of storeys) {
      panel(k, 0, l, y, low, 0, painted, i * 1.7)
      stoneLights(k, l, low, top, 1, { stone: 'paintedStock:#f1f0eb', pier, panes: [2, 2], deep: 0.09 })
      k.box(l / 2, low - 0.05, 0.03, l - 2 * pier + 0.26, 0.1, 0.17, look.stone)
      y = top
    }
    panel(k, 0, l, 5.72, 6.12, 0, painted, i * 1.7)
    panel(k, 0, l, 3, 3.3, 0.001, painted, i * 1.7)
    for (const [, top] of storeys) brickHead(k, l / 2, top, l - 2 * pier, look.red, 0.014)
  })
  // Pale lead over the bay, drawn up to a point on the wall.
  const edge = spread(line, 0.13)
  sides(k, edge, (l) => k.box(l / 2, 6.14, -0.03, l + 0.04, 0.08, 0.1, '#3c3a37'))
  lid(k, edge, 6.1, '#b9b7ae', true)
  skirt(
    k,
    edge,
    6.17,
    [
      [x - 0.35, 0],
      [x - 0.3, 0.05],
      [x + 0.3, 0.05],
      [x + 0.35, 0],
    ],
    7.05,
    flat('#d3d2c8')
  )
}

/** Round window in a ring of red brick. */
function roundel(k: Kit, x: number, y: number, r: number) {
  const n = 20
  const at = (i: number, d: number, z: number): Point => {
    const t = (i / n) * 2 * Math.PI
    return [x + d * Math.cos(t), y + d * Math.sin(t), z]
  }
  for (let i = 0; i < n; i++) {
    const run = (i * 2 * Math.PI * r) / n,
      next = run + (2 * Math.PI * r) / n
    k.tri(at(i, r, 0.02), at(i, r + 0.15, 0.02), at(i + 1, r + 0.15, 0.02), look.red.tint, [
      [0, run],
      [0.15, run],
      [0.15, next],
    ])
    k.tri(at(i, r, 0.02), at(i + 1, r + 0.15, 0.02), at(i + 1, r, 0.02), look.red.tint, [
      [0, run],
      [0.15, next],
      [0, next],
    ])
    k.tri([x, y, 0.006], at(i, r, 0.006), at(i + 1, r, 0.006), white)
    k.tri([x, y, 0.012], at(i, r - 0.06, 0.012), at(i + 1, r - 0.06, 0.012), 'glass:#3b4650')
    // Rim of the ring over the paint.
    k.tri(at(i, r + 0.15, 0), at(i + 1, r + 0.15, 0), at(i + 1, r + 0.15, 0.02), look.red.tint)
    k.tri(at(i, r + 0.15, 0), at(i + 1, r + 0.15, 0.02), at(i, r + 0.15, 0.02), look.red.tint)
  }
  k.box(x, y, 0.02, 2 * r - 0.1, 0.035, 0.03, white)
}

/** White shaft with ribs, a splayed foot, a brown neck and a red head. */
function stack(k: Kit, u: Vec2, v: Vec2, foot: number, neck: number, base = foot) {
  const [wide, deep] = [u[1] - u[0], v[1] - v[0]]
  const mid: Vec2 = [(u[0] + u[1]) / 2, (v[0] + v[1]) / 2]
  const grown = (by: number): [Vec2, Vec2] => [
    [u[0] - by, u[1] + by],
    [v[0] - by, v[1] + by],
  ]
  if (base < foot) {
    block(k, ...grown(0.18), [base, foot - 0.35], painted)
    const at = (by: number, y: number): Point[] => {
      const [a, b] = grown(by)
      return [
        [a[0], y, -b[0]],
        [a[1], y, -b[0]],
        [a[1], y, -b[1]],
        [a[0], y, -b[1]],
      ]
    }
    const [p, q] = [at(0.18, foot - 0.35), at(0, foot)]
    for (let i = 0; i < 4; i++) slope(k, [p[i], p[(i + 1) % 4], q[(i + 1) % 4], q[i]], painted)
  }
  block(k, u, v, [foot, neck], painted)
  // Ribs down both broad faces and the narrow ones.
  for (const [a, b, l] of [
    [[u[0], v[0]], [u[1], v[0]], wide],
    [[u[1], v[0]], [u[1], v[1]], deep],
    [[u[1], v[1]], [u[0], v[1]], wide],
    [[u[0], v[1]], [u[0], v[0]], deep],
  ] as [Vec2, Vec2, number][])
    on(k, a, b, () => {
      const n = l > 0.9 ? 3 : 2
      for (let i = 0; i < n; i++)
        k.box(
          ((i + 0.5) / n) * l,
          (foot + neck) / 2 + 0.1,
          0.02,
          (l / n) * 0.56,
          neck - foot - 0.5,
          0.06,
          painted.tint
        )
    })
  const brown = coat('brick:#5d4032')
  block(k, ...grown(0.05), [neck - 0.12, neck], painted)
  block(k, ...grown(0.09), [neck, neck + 0.1], brown)
  block(k, ...grown(0.16), [neck + 0.1, neck + 0.24], brown)
  block(k, ...grown(0.1), [neck + 0.24, neck + 0.34], brown)
  const top = neck + 0.95
  const [a, b]: [Vec2, Vec2] = [
    [u[0] + 0.12, u[1] - 0.12],
    [v[0] + 0.08, v[1] - 0.08],
  ]
  block(k, a, b, [neck + 0.34, top], look.red)
  block(k, [a[0] - 0.05, a[1] + 0.05], [b[0] - 0.05, b[1] + 0.05], [top - 0.16, top - 0.04], look.red)
  const along = wide >= deep
  for (const s of [-1, 1])
    pot(k, mid[0] + (along ? s * 0.24 : 0), top - 0.02, mid[1] + (along ? 0 : s * 0.24), 0.5, '#a5512f')
}

function walls(k: Kit) {
  const { red } = look
  wall(
    k,
    [0, face],
    [wing, face],
    [
      [0, eaves],
      [wing / 2, ridge],
      [wing, eaves],
    ],
    look,
    {
      more: (w) => {
        bay(k, w / 2)
        // Narrow slit under the point of the gable.
        k.box(w / 2, 7.55, 0.004, 0.3, 0.62, 0.03, red.tint)
        k.box(w / 2, 7.55, 0.016, 0.15, 0.48, 0.02, '#2a2523')
      },
    }
  )
  wall(k, [wing, face], [wing, near], eaves, look, { more: () => downpipe(k, 0.32, 5.75, 0.05) })
  wall(k, [wing, near], [south, near], eaves, look, {
    lights: [sash(0.9, 4.3, 5.7, 0.7), sash(5.25, 4.3, 5.7, 0.8)],
  })
  // Gable to Aylestone Road.
  const w = far - near
  wall(
    k,
    [south, near],
    [south, far],
    [
      [0, eaves],
      [w / 2, ridge],
      [w, eaves],
    ],
    look,
    {
      lights: [sash(1.6, 4.32, 5.78), sash(4.55, 4.32, 5.78)],
      more: () => {
        roundel(k, w / 2, 7.2, 0.4)
        // Red kneelers under the feet of the gable.
        for (const [x, s] of [
          [0, 1],
          [w, -1],
        ])
          for (let i = 0; i < 4; i++)
            k.box(
              x + s * (0.15 - i * 0.025),
              eaves - 0.28 + i * 0.09,
              0.03 + i * 0.03,
              0.3 - i * 0.05,
              0.085,
              0.08 + i * 0.06,
              red.tint
            )
        lowBay(k, 3.75)
        downpipe(k, w - 0.2, 5.7, 0.05)
      },
    }
  )
  wall(
    k,
    [0, far],
    [0, face],
    [
      [0, 5.2],
      [far - middle, ridge],
      [far - near, eaves],
      [far - face, eaves],
    ],
    look,
    { lights: [sash(2.6, 4.3, 5.7), sash(5.7, 4.3, 5.7), sash(5.7, 1, 2.7)] }
  )
  wall(k, [south, far], [0, far], eaves, look)
  // The lower range behind.
  const { from, to, at, end, aisle } = east
  wall(k, [to, far], [to, end], east.eaves, look, { lights: [sash(3.55, 3.9, 5.25), sash(3.55, 0.95, 2.6)] })
  wall(
    k,
    [to, end],
    [aisle, end],
    [
      [0, east.eaves],
      [to - at, east.ridge],
      [to - from, east.eaves],
      [to - aisle, 5.1],
    ],
    look,
    {
      lights: [sash(1.7, 3.95, 5.35), sash(4.8, 3.95, 5.35), sash(6.3, 1, 2.7)],
      more: () => lowBay(k, 3.25),
    }
  )
  wall(k, [aisle, end], [aisle, far], 5.1, look, {
    lights: [sash(1.4, 3.6, 4.8), sash(3.2, 3.6, 4.8), sash(2.3, 1, 2.6)],
  })
}

/** Low bay with a tiled roof. */
function lowBay(k: Kit, x: number) {
  const line = splay(x, ...georgesLowBay)
  const edge = spread(line, 0.2)
  sides(k, line, (l, i) => {
    panel(k, 0, l, -0.16, 1, 0, painted)
    k.box(l / 2, 0.98, 0.03, l + 0.05, 0.08, 0.15, look.stone)
    mullioned(k, l, 1.02, 3.22, i === 1 ? 3 : 1, { transom: 0.66 })
    panel(k, 0, l, 3.22, 3.4, 0, flat(white))
  })
  lid(k, edge, 3.38, '#6b5a50', true)
  sides(k, edge, (l) => k.box(l / 2, 3.41, -0.03, l + 0.04, 0.08, 0.1, board))
  skirt(
    k,
    edge,
    3.44,
    [
      [x - 0.75, 0],
      [x - 0.72, 0.04],
      [x + 0.72, 0.04],
      [x + 0.75, 0],
    ],
    4.18,
    tiles
  )
}

/** Dark timber porch in the angle, open in front and glazed behind. */
function porch(k: Kit) {
  const timber = '#2b2523',
    from = wing,
    { to, open, shut, back } = georgesPorch
  const low = 2.75,
    top = 4.3
  roof(k, {
    u: [from + 0.18, to - 0.05],
    v: [open, back],
    along: 'v',
    eaves: low,
    ridge: top,
    ends: ['gable', 'plain'],
    cover: tiles,
    board: timber,
    gutter: timber,
    over: 0.2,
    verge: 0.12,
  })
  ground(
    k,
    [
      [from, open - 0.3],
      [to, open - 0.3],
      [to, back],
      [from, back],
    ],
    'herringbone:#9c6b55',
    0.02
  )
  // Posts, plate and curved braces of the open bay.
  for (const u of [from + 0.12, to - 0.12]) {
    k.box(u, low / 2, -open - 0.08, 0.15, low, 0.15, timber)
    k.box(u, low - 0.04, -(open + back) / 2, 0.14, 0.18, back - open, timber)
  }
  k.box((from + to) / 2, low - 0.04, -open - 0.08, to - from, 0.18, 0.14, timber)
  for (const s of [0, 1]) {
    const u = s ? to - 0.2 : from + 0.2,
      d = s ? -1 : 1
    k.rod(u, low - 0.75, -open - 0.08, u + d * 0.22, low - 0.32, -open - 0.08, 0.05, timber, 5)
    k.rod(u + d * 0.22, low - 0.32, -open - 0.08, u + d * 0.62, low - 0.1, -open - 0.08, 0.05, timber, 5)
  }
  // Boarded door in a dark wall.
  on(k, [from, shut], [to, shut], (w) => {
    panel(k, 0, w, 0, low + 0.05, 0, flat('#3a312d'))
    k.tri([0.1, low, 0], [w - 0.1, low, 0], [w / 2, top - 0.1, 0], '#332b28')
    k.box(w / 2, 1.08, 0.03, 0.98, 2.12, 0.05, '#241f1e')
    for (let i = -2; i <= 2; i++) k.box(w / 2 + i * 0.19, 1.08, 0.058, 0.17, 2.04, 0.02, '#302825')
    for (const y of [0.5, 1.72]) k.box(w / 2 - 0.12, y, 0.075, 0.6, 0.05, 0.015, '#151414')
    k.ball(w / 2 + 0.36, 1.06, 0.09, 0.035, 0.035, 0.035, 'metal:#7c7365')
  })
  // Lobby with leaded lights over roughcast panels.
  on(k, [to, shut], [to, back], (w) => {
    panel(k, 0, w, -0.16, 1.12, 0, coat('dash:#b3a184'))
    mullioned(k, w, 1.18, low - 0.12, 3, { transom: 0, frame: timber, glass: 'glass:#4c555a' })
    for (let i = 0; i < 12; i++) k.box((i + 0.5) * (w / 12), 1.9, -0.05, 0.012, 1.3, 0.012, '#3a3f42')
    for (let i = 0; i < 6; i++) k.box(w / 2, 1.35 + i * 0.2, -0.05, w, 0.012, 0.012, '#3a3f42')
    k.box(w / 2, 1.15, 0.02, w, 0.12, 0.12, timber)
    k.box(w / 2, 0.02, 0.02, w, 0.14, 0.1, timber)
    for (const x of [0.06, w / 3, (2 * w) / 3, w - 0.06]) k.box(x, 0.56, 0.015, 0.11, 1.1, 0.08, timber)
  })
}

function roofs(k: Kit) {
  const finish = { cover: tiles, board, gutter: '#2c2726' }
  roof(k, { ...finish, u: [0, wing], v: [face, near], along: 'v', eaves, ridge, ends: ['gable', 'plain'] })
  roof(k, {
    ...finish,
    u: [0, wing],
    v: [near, middle],
    along: 'v',
    eaves,
    ridge,
    ends: ['plain', 'plain'],
    over: [-0.03, 0.24],
  })
  roof(k, {
    ...finish,
    u: [0, south],
    v: [near, far],
    along: 'u',
    eaves,
    ridge: ridge + 0.02,
    ends: ['gable', 'gable'],
  })
  const { from, to, at, end, aisle } = east
  roof(k, {
    ...finish,
    u: [from, to],
    v: [middle, end],
    along: 'v',
    at,
    eaves: east.eaves,
    ridge: east.ridge,
    ends: ['plain', 'gable'],
    over: [0, 0.24],
  })
  // The aisle on the north side carries on at a lower pitch.
  slope(
    k,
    [
      [aisle - 0.22, 5.02, -far],
      [aisle - 0.22, 5.02, -end - 0.24],
      [from + 0.02, east.eaves + 0.02, -end - 0.24],
      [from + 0.02, east.eaves + 0.02, -far],
    ],
    tiles
  )
  k.box(aisle - 0.26, 5, -(far + end) / 2, 0.11, 0.1, end - far + 0.4, '#2c2726')
  // Half-round ridge tiles.
  const clay = '#5d3e35'
  for (const [a, b] of [
    [
      [wing / 2, ridge, -face + 0.24],
      [wing / 2, ridge, -middle],
    ],
    [
      [-0.24, ridge + 0.02, -middle],
      [south + 0.24, ridge + 0.02, -middle],
    ],
    [
      [at, east.ridge, -middle],
      [at, east.ridge, -end - 0.24],
    ],
  ] as [Point, Point][])
    k.rod(...a, ...b, 0.09, clay, 8)
  const p = (ridge - eaves) / (wing / 2),
    q = (ridge - eaves) / (middle - near)
  const meet = (y: number): Point => [wing - (y - eaves) / p, y, -(near + (y - eaves) / q)]
  valley(k, meet(5.75), meet(ridge), [0, -1], [1, 0], 0.11)
}

const model: BuildingDetail = {
  id: 'w161576969',
  name: 'St George’s House, 56 De Freville Avenue',
  aliases: ['56 De Freville Avenue', 'St George’s House'],
  view: [952.6, -963.4, 971.3, -976.8, 4],
  wall: 'paintedStock:#f1f0eb',
  roof: 'slate:#a08a80',
  eaves,
  mass(k) {
    onPlot(k, 'georges', () => {
      walls(k)
      porch(k)
      roofs(k)
      georgesStacks.forEach(([l, r, f, b], i) => stack(k, [l, r], [f, b], i ? 5.9 : 6.15, i ? 8.6 : 8.3, -0.16))
      if (k.scope === 'building') return
      ground(
        k,
        [
          [0.4, -5.1],
          [2, -5.1],
          [5.2, -1.2],
          [6.9, -0.4],
          [6.9, 0.3],
          [4.9, 0.3],
          [4.2, -0.6],
        ],
        'flags:#c2b7a2'
      )
      streetName(k, 13.95, -2.4, Math.PI / 2, 'AYLESTONE ROAD', 1.3)
    })
    grounds(k, 'georges', {
      board: '#6d4532',
      shrubs: [
        { at: [9, 0.2], wide: 3.2, high: 3.7, tint: '#5b7440' },
        { at: [11.9, 7], wide: 1.5, high: 2.5, tint: '#73803c' },
        { at: [12, 10.2], wide: 1.8, high: 3, tint: '#5e7a44' },
        { at: [0.6, -1.4], wide: 0.9, high: 0.7 },
      ],
    })
    return true
  },
}
export default model
