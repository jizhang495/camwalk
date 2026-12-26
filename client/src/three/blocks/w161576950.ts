import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { grounds, onPlot, streetName } from '../regional/defrevilleGrounds'
import { cornerFront, cornerStacks, cornerVeranda } from '../regional/defrevillePlan'
import {
  block,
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
  slope,
  sheet,
  sides,
  skirt,
  splay,
  spread,
  stack,
  valley,
  wall,
  white,
  type Light,
  type Look,
} from '../regional/defrevilleParts'
import { black, downpipe, leaves } from '../regional/tenisonMasonry'
import type { BuildingDetail } from './types'

// 38 to 44 De Freville Avenue, four houses in one block at the corner of
// Humberstone Road. John Sutton's view of 2 September 2025 shows the north side
// and the front as far as No. 44: steep gables with black boards and timbers,
// white timber bays under slate skirts, balconies between the gables and the big
// stack which rises from the ground.
// https://www.geograph.org.uk/photo/8139863
// Roof lines, stacks and the low wings behind follow the Environment Agency
// survey, read together with the photograph. Estimates: the entrances below the
// balconies, the back, the south side and the numbers inside the block, taken
// from south of the corner. No. 44 repeats No. 38 without its veranda.
const look: Look = { brick: coat('gault:#b5aa86'), red: coat('brick:#7a4032'), stone: '#e4e0d4' }
const slate = coat('slate:#6b6660'),
  clay = '#a35a45',
  boards = '#2b2a2a',
  deck = '#77736c'

/** Front of the gables, whose bays stand out to the outline, and the wall behind the balconies. */
const { face, inner } = cornerFront,
  { back } = cornerVeranda,
  apex = 9.9,
  eaves = 6.75
const gables: { from: number; to: number; ridge: number }[] = [
  { from: 0, to: 4.5, ridge: apex },
  { from: 6.85, to: 10.95, ridge: 9.6 },
  { from: 10.95, to: 15.05, ridge: 9.6 },
  { from: 17.4, to: 21.88, ridge: apex },
]

/** Black timbers in the head of a gable, over a pale panel. X is measured from its middle. */
function headTimbers(k: Kit, x: number, ridge: number, pitch: number) {
  const z = 0.2
  const collar = ridge - 1.32
  const half = (y: number) => (ridge - y) / pitch
  // Plaster behind the open timbers.
  k.tri([x - half(collar), collar, 0.03], [x + half(collar), collar, 0.03], [x, ridge - 0.1, 0.03], '#a59b83')
  const wide = 2 * half(collar) - 0.1
  k.box(x, collar, z, wide, 0.17, 0.13, boards)
  k.box(x, collar - 0.13, z - 0.02, wide * 0.92, 0.07, 0.08, boards)
  k.box(x, collar + 0.55, z, 0.12, 1.05, 0.1, boards)
  // Curved struts from the post out to the boards.
  for (const s of [-1, 1]) {
    k.rod(x + s * 0.06, collar + 0.1, z, x + s * 0.27, collar + 0.42, z, 0.045, boards, 5)
    k.rod(x + s * 0.27, collar + 0.42, z, x + s * 0.4, collar + 0.8, z, 0.045, boards, 5)
    k.box(x + s * (wide / 2 - 0.1), collar - 0.2, z - 0.05, 0.13, 0.26, 0.2, boards)
  }
}

/** Two-storey window in white timber. The lower half can be left out. */
function bay(k: Kit, x: number, { lower = true, rail = true, half = cornerFront.bay.half } = {}) {
  const line = splay(x, half, half - 0.56, cornerFront.bay.out)
  const wide = spread(line, 0.22)
  if (lower) {
    sides(k, line, (l) => panel(k, 0, l, -0.16, 0.8, 0, look.brick))
    sides(k, line, (l, i) => {
      rim(k, l, 0.76, 0.86, 0.07, white)
      mullioned(k, l, 0.86, 3.12, i === 1 ? 3 : 1, { transom: 0.7 })
      panel(k, 0, l, 3.12, 3.36, 0, flat(white))
    })
    sides(k, wide, (l) => k.box(l / 2, 3.38, -0.06, l + 0.03, 0.14, 0.12, boards))
    lid(k, wide, 3.32, dim(white, 0.6), true)
    skirt(k, wide, 3.45, line, 3.84, slate)
  }
  sides(k, line, (l, i) => {
    rim(k, l, 3.82, 3.93, 0.06, white)
    mullioned(k, l, 3.93, 5.84, i === 1 ? 3 : 1, { transom: 0.7 })
    panel(k, 0, l, 5.84, 5.95, 0, flat(white))
  })
  sides(k, wide, (l) => k.box(l / 2, 6, -0.06, l + 0.03, 0.15, 0.12, boards))
  lid(k, wide, 5.93, dim(white, 0.6), true)
  skirt(
    k,
    wide,
    6.07,
    line.map(([u, out]): Vec2 => [x + (u - x) * 0.86, Math.max(0, out - 0.5)]),
    6.42,
    slate
  )
  lid(
    k,
    line.map(([u, out]): Vec2 => [x + (u - x) * 0.86, Math.max(0, out - 0.5)]),
    6.42,
    deck
  )
  if (!rail) return
  // Iron flower rail in front of the attic sash.
  const iron = '#232426',
    z = 0.42
  for (const y of [6.52, 6.78]) k.box(x, y, z, 1.5, 0.025, 0.025, iron)
  for (let i = 0; i <= 10; i++) {
    const u = x + (i / 10 - 0.5) * 1.5
    k.box(u, i % 5 ? 6.63 : 6.68, z, 0.02, i % 5 ? 0.27 : 0.42, 0.02, iron)
  }
  for (const s of [-1, 1])
    for (const y of [6.52, 6.78]) k.box(x + s * 0.75, y, z / 2 + 0.05, 0.025, 0.025, z - 0.1, iron)
}

/** Attic sash with small panes in the upper half only. */
function atticSash(k: Kit, x: number) {
  for (const s of [-0.17, 0.17]) k.box(x + s, 7.5, -0.055, 0.02, 0.52, 0.02, white)
  k.box(x, 7.52, -0.055, 0.62, 0.02, 0.02, white)
}
const attic = (x: number): Light => ({ x, w: 0.74, low: 6.72, top: 7.84, head: 'none' })

/** One gable of the front, with its bay and timbers. */
function front(k: Kit, { from, to, ridge }: (typeof gables)[number]) {
  const w = to - from,
    x = w / 2,
    pitch = (ridge - eaves) / x
  wall(
    k,
    [from, face],
    [to, face],
    [
      [0, eaves],
      [x, ridge],
      [w, eaves],
    ],
    look,
    {
      lights: [attic(x)],
      more: () => {
        atticSash(k, x)
        course(k, w, 5.2, 0.17, look.red, [[x - 1.7, x + 1.7]])
        bay(k, x)
        headTimbers(k, x, ridge, pitch)
      },
    }
  )
}

/** Arched head between two posts of a balcony or porch, cut from white boards. */
function archedHead(k: Kit, a: number, b: number, y: number, rise: number, z: number) {
  const n = 8,
    mid = (a + b) / 2,
    half = (b - a) / 2
  const at = (i: number): Vec2 => {
    const t = Math.PI * (1 - i / n)
    return [mid + half * Math.cos(t), y - rise + rise * Math.sin(t) * 0.86]
  }
  for (let i = 1; i <= n; i++) {
    const [p, q] = [at(i - 1), at(i)]
    k.tri([p[0], p[1], z], [q[0], q[1], z], [q[0], y, z], white)
    k.tri([p[0], p[1], z], [q[0], y, z], [p[0], y, z], white)
    k.tri([q[0], q[1], z - 0.05], [p[0], p[1], z - 0.05], [p[0], y, z - 0.05], dim(white, 0.8))
    k.tri([q[0], q[1], z - 0.05], [p[0], y, z - 0.05], [q[0], y, z - 0.05], dim(white, 0.8))
    k.tri([p[0], p[1], z - 0.05], [q[0], q[1], z - 0.05], [q[0], q[1], z], dim(white, 0.7))
    k.tri([p[0], p[1], z - 0.05], [q[0], q[1], z], [p[0], p[1], z], dim(white, 0.7))
  }
}
/** Turned post between two levels. */
function post(k: Kit, x: number, z: number, low: number, top: number, size = 0.11) {
  const [a, b] = [low + (top - low) * 0.34, top - 0.5]
  k.box(x, (low + a) / 2, z, size, a - low, size, white)
  k.cyl(x, (a + b) / 2, z, size * 0.34, size * 0.46, b - a, white, 9)
  for (const y of [a + 0.05, b - 0.05]) k.cyl(x, y, z, size * 0.6, size * 0.6, 0.06, white, 9)
  k.box(x, (b + top) / 2, z, size, top - b, size, white)
}

/** The recess between two gables: doors below, a balcony above and a slated roof over it. */
function recess(k: Kit, from: number, to: number, open: boolean) {
  const w = to - from
  // Sides of the gables which close it.
  for (const [a, b] of [
    [from, face],
    [to, inner],
  ].map(([u, v]): [Vec2, Vec2] => [
    [u, v],
    [u, v === face ? inner : face],
  ]))
    wall(k, a, b, eaves, look)
  const door = { w: 0.92, low: 0.02, top: 2.55, panes: 'open' as const, head: 'none' as const, deep: 0.12 }
  const doors = open ? [w * 0.27, w * 0.73] : [w * 0.7]
  wall(k, [from, inner], [to, inner], 7.25, look, {
    lights: [
      ...doors.map((x) => ({ ...door, x })),
      { x: w / 2, w: 1.25, low: 3.5, top: 5.3, panes: 'open', head: 'none' },
      { x: w / 2, w: 0.9, low: 6.38, top: 6.98, head: 'none' },
    ],
    more: () => {
      for (const [i, x] of doors.entries()) {
        sheet(k, x - 0.46, x + 0.46, 0.02, 2.55, -0.12, '#e6e2d6')
        leaves(k, x, 0.06, 0.84, 2.02, -0.07, 1, ['#2f4238', '#5b2a26'][open ? i : 0], [
          [0.14, 0.8, false],
          [1, 1.86, true],
        ])
        k.box(x, 2.31, -0.09, 0.78, 0.36, 0.02, 'glass:#354153')
        k.box(x, 2.11, -0.08, 0.92, 0.06, 0.08, white)
      }
      // Glazed doors to the balcony.
      sheet(k, w / 2 - 0.62, w / 2 + 0.62, 3.5, 5.3, -0.1, white)
      for (const s of [-1, 1])
        sheet(k, w / 2 + s * 0.3 - 0.24, w / 2 + s * 0.3 + 0.24, 4.1, 5.22, -0.088, 'glass:#354153')
    },
  })
  on(k, [from, face + 0.07], [to, face + 0.07], (l) => {
    const depth = inner - face
    // Floor of the porch, floor of the balcony, and the slates over both.
    k.box(l / 2, 0.02, -depth / 2, l, 0.1, depth, '#7a4a3c')
    k.box(l / 2, 3.37, -depth / 2, l, 0.16, depth, white)
    k.box(l / 2, 3.46, -depth / 2, l, 0.03, depth, deck)
    k.box(l / 2, 3.37, 0.04, l, 0.2, 0.06, white)
    k.box(l / 2, 5.42, 0.02, l, 0.16, 0.1, white)
    k.box(l / 2, 5.53, 0.12, l, 0.11, 0.1, black)
    skirt(
      k,
      [
        [0, 0.2],
        [l, 0.2],
      ],
      5.52,
      [
        [0, -depth],
        [l, -depth],
      ],
      6.34,
      slate
    )
    const post2 = l / 2
    for (const x of [0.07, post2 - 0.07, post2 + 0.07, l - 0.07]) post(k, x, -0.02, 3.45, 5.38)
    for (const [a, b] of [
      [0.12, post2 - 0.12],
      [post2 + 0.12, l - 0.12],
    ]) {
      archedHead(k, a, b, 5.38, 0.5, 0.01)
      // Low balustrade, two crossed panels in each half.
      for (const y of [3.56, 4.02]) k.box((a + b) / 2, y, -0.02, b - a, 0.055, 0.06, white)
      for (let i = 0; i < 2; i++) {
        const c = a + ((i + 0.5) * (b - a)) / 2,
          span = (b - a) / 2
        const turn = Math.atan2(0.4, span - 0.04)
        for (const s of [-1, 1])
          k.box(c, 3.79, -0.02 + s * 0.008, Math.hypot(0.4, span - 0.04), 0.045, 0.03, white, 0, 0, s * turn)
        if (i) k.box(c - span / 2, 3.79, -0.02, 0.05, 0.46, 0.05, white)
      }
    }
    if (open) {
      // Posts and fretwork of the shared porch.
      for (const x of [0.07, l / 2, l - 0.07]) post(k, x, -0.02, 0.05, 3.27)
      for (const [a, b] of [
        [0.12, l / 2 - 0.05],
        [l / 2 + 0.05, l - 0.12],
      ])
        archedHead(k, a, b, 3.28, 0.62, 0.01)
    } else {
      // A brick wall closes the left half of this porch.
      const half = l * cornerFront.shut
      panel(k, 0, half, -0.16, 3.28, 0, look.brick)
      on(k, [half, 0], [half, depth], (d) => panel(k, 0, d, 0, 3.28, 0, look.brick))
      k.box(half / 2, 1.9, 0.01, 0.42, 0.86, 0.05, white)
      k.box(half / 2, 1.9, 0.03, 0.32, 0.76, 0.03, 'glass:#354153')
      for (const x of [half + 0.06, l - 0.07]) post(k, x, -0.02, 0.05, 3.27)
      archedHead(k, half + 0.11, l - 0.12, 3.28, 0.5, 0.01)
    }
  })
}

const sideSash = (x: number, low: number, top: number, w = 0.92): Light => ({ x, w, low, top, head: 'brick' })

/** The side to Humberstone Road. X runs from the back of the house to the corner. */
function north(k: Kit) {
  const w = back - face,
    top = 9.75,
    mid = 1.95,
    foot = 6.82
  wall(
    k,
    [0, back],
    [0, face],
    [
      [0, foot],
      [mid, top],
      [2 * mid, foot],
      [2 * mid + 0.02, eaves],
      [w, eaves],
    ],
    look,
    {
      lights: [attic(mid)],
      more: () => {
        atticSash(k, mid)
        for (const [a, b] of [
          [3.72, 6.72],
          [8.4, w],
        ])
          k.at(a, 0, 0, 0, () => course(k, b - a, 5.2, 0.17, look.red))
        bay(k, mid, { lower: false, rail: false, half: 1.55 })
        headTimbers(k, mid, top, (top - foot) / mid)
        for (const x of [3.98, 9.5]) downpipe(k, x, x < 5 ? 6.6 : 6.3, x < 5 ? 3.9 : 0.05, black)
        veranda(k)
      },
    }
  )
}
/** Glazed garden room below the north bay and the open porch between it and the stack. */
function veranda(k: Kit) {
  const { out, right, posts, line } = cornerVeranda,
    [r0, r1, r2] = cornerVeranda.room
  const room: Vec2[] = [
    [r0, 0],
    [r1, out],
    [r2, out],
    [r2, 0],
  ]
  sides(k, room, (l, i) => {
    panel(k, 0, l, -0.16, 0.42, 0, look.brick)
    rim(k, l, 0.4, 0.5, 0.05, white)
    mullioned(k, l, 0.5, 3.08, [1, 4, 2][i], { transom: 0.68 })
    panel(k, 0, l, 3.08, 3.36, 0, flat(white))
  })
  k.box((3.9 + right) / 2, 0.04, out / 2, right - 3.9, 0.16, out, '#7c4c3e')
  // Beam and arches on turned posts.
  k.box((3.9 + right) / 2, 3.22, out - 0.06, right - 3.9, 0.28, 0.12, white)
  k.at(right - 0.06, 0, out / 2, Math.PI / 2, () => k.box(0, 3.22, 0, out, 0.28, 0.12, white))
  for (const x of posts) post(k, x, line, 0.1, 3.1, 0.14)
  for (const [a, b] of [
    [3.95, 5.2],
    [5.36, right - 0.15],
  ])
    archedHead(k, a, b, 3.1, 0.55, out - 0.045)
  // The front door of No. 38 stands back in the porch.
  const x = 4.75
  k.box(x, 1.4, 0.02, 1.36, 2.62, 0.08, white)
  leaves(k, x, 0.12, 0.88, 2.05, 0.09, 1, '#dcd8cc', [
    [0.14, 0.84, false],
    [1.02, 1.9, true],
  ])
  for (const s of [-1, 1]) k.box(x + s * 0.56, 1.5, 0.07, 0.14, 1.3, 0.02, 'glass:#354153')
  k.box(x, 2.42, 0.07, 1.14, 0.3, 0.02, 'glass:#354153')
  // Slates from a lead flat down to the gutter, hipped at the back.
  const edge: Vec2[] = [
    [-0.2, 0],
    [0.36, out + 0.24],
    [right + 0.16, out + 0.24],
    [right + 0.16, 0],
  ]
  const flatTop: Vec2[] = [
    [0.55, 0],
    [0.95, 0.62],
    [right - 0.35, 0.62],
    [right - 0.35, 0],
  ]
  sides(k, edge, (l) => k.box(l / 2, 3.38, -0.05, l + 0.04, 0.13, 0.12, black))
  lid(k, edge, 3.34, dim(white, 0.62), true)
  skirt(k, edge, 3.44, flatTop, 3.84, slate)
  lid(k, flatTop, 3.84, deck)
  sides(k, flatTop, (l) => k.box(l / 2, 3.85, 0, l, 0.06, 0.09, '#85898c'))
}

/** Backs of the four houses, with the small gable which the survey shows over No. 40. */
function rear(k: Kit) {
  const x = (u: number) => 21.88 - u
  const gable = { mid: 8.3, half: 1.4, ridge: 8.7, low: 6.1 }
  wall(
    k,
    [21.88, back],
    [0, back],
    [
      [0, eaves],
      [x(19.64), apex],
      [x(17.4), eaves],
      [x(17.38), 6.1],
      [x(gable.mid + gable.half), 6.1],
      [x(gable.mid), gable.ridge],
      [x(gable.mid - gable.half), 6.1],
      [x(4.52), 6.1],
      [x(4.5), eaves],
      [x(2.25), apex],
      [21.88, eaves],
    ],
    look,
    {
      lights: [
        ...[1.6, 3.5, 6.2, 8.3, 11.4, 13.7, 15.9, 18.7, 20.6].map((u) => sideSash(x(u), 3.95, 5.55)),
        ...[2.25, 19.64].map((u) => ({ ...attic(x(u)), head: 'brick' as const })),
        ...[7, 9.6, 11.9].map((u) => sideSash(x(u), 0.9, 2.65, 1.1)),
      ],
      more: () => {
        for (const u of [5.3, 10.9, 16.6]) downpipe(k, x(u), 5.9, 0, black)
      },
    }
  )
  // Side walls of the outer gables above the lower roof between them.
  for (const [a, b] of [
    [[4.5, 8.2] as Vec2, [4.5, back] as Vec2],
    [[17.4, back] as Vec2, [17.4, 8.2] as Vec2],
  ])
    wall(k, a, b, eaves, look, { base: 5.6 })
}

function roofs(k: Kit) {
  const finish = { cover: slate, crest: clay, board: boards, gutter: black }
  // No. 38 in two lengths, because its north eave stops at the gable to the side street.
  const north = 6.42
  roof(k, {
    ...finish,
    u: [0, 4.5],
    v: [face, north],
    along: 'v',
    eaves,
    ridge: apex,
    ends: ['gable', 'plain'],
    verge: 0.34,
  })
  roof(k, {
    ...finish,
    u: [0, 4.5],
    v: [north, back],
    along: 'v',
    eaves,
    ridge: apex,
    ends: ['plain', 'gable'],
    over: [-0.03, 0.24],
  })
  roof(k, {
    ...finish,
    u: [0, 2.2],
    v: [north - 0.02, back],
    along: 'u',
    eaves: 6.82,
    ridge: 9.75,
    ends: ['gable', 'plain'],
    verge: 0.34,
  })
  roof(k, {
    ...finish,
    u: [17.4, 21.88],
    v: [face, back],
    along: 'v',
    eaves,
    ridge: apex,
    ends: ['gable', 'gable'],
    verge: 0.34,
  })
  for (const { from, to, ridge } of gables.slice(1, 3))
    roof(k, {
      ...finish,
      u: [from, to],
      v: [face, 4.05],
      along: 'v',
      eaves,
      ridge,
      ends: ['gable', 'plain'],
      verge: 0.34,
    })
  roof(k, {
    ...finish,
    u: [2.25, 19.64],
    v: [inner, back],
    along: 'u',
    at: 4.1,
    eaves: [7.25, 6.1],
    ridge: 9.72,
    ends: ['plain', 'plain'],
  })
  roof(k, {
    ...finish,
    u: [6.9, 9.7],
    v: [6, back],
    along: 'v',
    eaves: 6.1,
    ridge: 8.7,
    ends: ['plain', 'gable'],
    crest: clay,
  })
  // Lead in the valleys beside the balconies.
  const rise = (9.72 - 7.25) / 2.2
  for (const [u, side, ridge, half] of [
    [4.5, -1, apex, 2.25],
    [6.85, 1, 9.6, 2.05],
    [15.05, -1, 9.6, 2.05],
    [17.4, 1, apex, 2.25],
  ]) {
    const pitch = (ridge - eaves) / half
    const v0 = inner - 0.2
    const at = (v: number): [number, number, number] => {
      const y = 7.25 + (v - inner) * rise
      return [u + (side * (y - eaves)) / pitch, y, -v]
    }
    valley(k, at(v0), at(4), [side, 0], [-side, 0], 0.17)
  }
  const mid = 8.3
  for (const s of [-1, 1]) {
    // The side gable meets the long slope of No. 38.
    const pitch = (9.75 - 6.82) / 1.94,
      main = (apex - eaves) / 2.25
    const at = (u: number): [number, number, number] => {
      const y = eaves + u * main
      return [u, y, -(mid + 0.06 + s * ((9.75 - y) / pitch))]
    }
    valley(k, at(0), at(2.05), [0, s], [0, -s], 0.15)
  }
  rooflight(k, 1.2, eaves + 1.2 * ((apex - eaves) / 2.25), 5.35, -Math.PI / 2, 0.95, 0.62, 0.95)
  rooflight(k, 13.4, 6.1 + 2.6 * 0.58, 7.7, Math.PI, 0.53)
}

function stacks(k: Kit) {
  const about = { brick: look.brick, red: coat('gault:#8d7a55'), tint: '#a8553d', high: 0.72 }
  stack(k, {
    ...about,
    u: [-0.36, 0.62],
    v: [2.2, 3.35],
    foot: -0.16,
    top: 10.75,
    bands: [],
    pots: 6,
    rows: 2,
    flare: 0.24,
  })
  // The breast is wider up to the eaves, where its shoulders lean back.
  const [low, high] = [6.75, 7.5]
  const [w0, w1, v0, v1] = cornerStacks.north
  block(k, [w0, w1], [v0, v1], [-0.16, low], look.brick)
  for (const [v, w] of [
    [2.02, 2.2],
    [3.53, 3.35],
  ]) {
    slope(
      k,
      [
        [-0.42, low, -v],
        [0.55, low, -v],
        [0.55, high, -w],
        [-0.36, high, -w],
      ],
      { ...look.brick, gain: look.brick.gain * 0.85 }
    )
    const flank: Vec2[] = [
      [-v, low],
      [-w, low],
      [-w, high],
    ]
    const [a, b, c] = v < w ? flank : [flank[0], flank[2], flank[1]]
    k.tri([-0.4, a[1], a[0]], [-0.4, b[1], b[0]], [-0.4, c[1], c[0]], look.brick.tint, [a, b, c])
  }
  stack(k, { ...about, u: [1.5, 3], v: [9.35, 10.1], foot: 8.2, top: 10.75, pots: 6, rows: 2, flare: 0.2 })
  stack(k, { ...about, u: [10.5, 11.4], v: [3.8, 6], foot: 7.4, top: 10.8, pots: 8, rows: 2, flare: 0.22 })
  stack(k, {
    ...about,
    u: [cornerStacks.south[0], cornerStacks.south[1]],
    v: [cornerStacks.south[2], cornerStacks.south[3]],
    foot: -0.16,
    top: 10.75,
    pots: 6,
    rows: 2,
    flare: 0.24,
  })
}

/** Single-storey wings in the yard. */
function wings(k: Kit) {
  const plain = { cover: slate, board: white, gutter: black } as const
  const sash = (x: number): Light => ({ x, w: 0.9, low: 1.15, top: 2.3, head: 'brick' })
  wall(k, [0, 23.7], [0, back], 2.75, look, { lights: [2.2, 5, 9.6].map((x) => ({ ...sash(x), low: 1.5 })) })
  wall(
    k,
    [5.55, 23.7],
    [0, 23.7],
    [
      [0, 3.7],
      [1.15, 4.3],
      [5.55, 2.75],
    ],
    look,
    { lights: [sash(3.2)] }
  )
  wall(k, [5.55, back], [5.55, 23.7], 3.7, look, { lights: [sash(3), sash(6.4), sash(10.5)] })
  roof(k, {
    ...plain,
    u: [0, 5.55],
    v: [back, 23.7],
    along: 'v',
    at: 4.4,
    eaves: [2.75, 3.7],
    ridge: 4.3,
    ends: ['plain', 'gable'],
  })
  wall(k, [12.93, 18.33], [12.93, back], 2.9, look, { lights: [sash(2.4), sash(5.6)] })
  wall(
    k,
    [21.86, 18.33],
    [12.93, 18.33],
    [
      [0, 2.6],
      [5.66, 4.4],
      [8.93, 2.9],
    ],
    look,
    { lights: [sash(3), { ...sash(5.8), w: 1.5 }] }
  )
  wall(k, [21.86, back], [21.86, 18.33], 2.6, look, { lights: [sash(4)] })
  roof(k, {
    ...plain,
    u: [12.93, 21.86],
    v: [back, 18.33],
    along: 'v',
    at: 16.2,
    eaves: [2.9, 2.6],
    ridge: 4.4,
    ends: ['plain', 'gable'],
  })
}

const model: BuildingDetail = {
  id: 'w161576950',
  name: '38–44 De Freville Avenue',
  aliases: ['38 De Freville Avenue', '40 De Freville Avenue', '42 De Freville Avenue', '44 De Freville Avenue'],
  view: [963.6, -1067, 977, -1058.8, 5],
  wall: 'stock:#cbc1ab',
  roof: 'slate:#a09798',
  eaves: 7.2,
  mass(k) {
    onPlot(k, 'corner', () => {
      for (const gable of gables) front(k, gable)
      cornerFront.porches.forEach(([from, to], i) => recess(k, from, to, i > 0))
      north(k)
      wall(k, [21.88, face], [21.88, back], eaves, look, {
        lights: [sideSash(5.2, 3.95, 5.5), sideSash(7.6, 3.95, 5.5), sideSash(5.2, 0.9, 2.7)],
      })
      rear(k)
      roofs(k)
      stacks(k)
      wings(k)
      if (k.scope === 'building') return
      const tiles = 'flags:#b99b85'
      ground(
        k,
        [
          [5.5, -4.6],
          [6.7, -4.6],
          [6.6, face],
          [5.6, face],
        ],
        tiles
      )
      ground(
        k,
        [
          [15.3, -4.6],
          [17.2, -4.6],
          [17.2, face],
          [15.3, face],
        ],
        tiles
      )
      ground(
        k,
        [
          [-3.6, 4.3],
          [-1.3, 4.9],
          [-1.3, 6.2],
          [-3.6, 5.4],
        ],
        tiles
      )
      streetName(k, -4.3, -2.6, -Math.PI / 2, 'HUMBERSTONE ROAD', 1.3)
    })
    grounds(k, 'corner', {
      board: '#6f6558',
      shrubs: [
        { at: [-2.3, 7], wide: 1.6, high: 1.7, tint: '#5f6f3c' },
        { at: [-2.4, 9.2], wide: 1.9, high: 2, tint: '#6d7a45' },
        { at: [-1.9, 10.9], wide: 1.4, high: 1.4 },
        { at: [-2.1, 1.5], wide: 1.2, high: 1.5, tint: '#7c8f4c' },
      ],
    })
    return true
  },
}
export default model
