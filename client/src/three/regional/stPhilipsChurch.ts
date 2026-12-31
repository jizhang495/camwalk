import type { Vec2 } from '../../geo'
import { bistro, counter } from '../blocks/displayJoinery'
import { cornerRoom, pendant, settle } from '../blocks/petersfieldBars'
import { planter } from './millTenisonDisplays'
import { later, type Kit } from '../kit'
import { buttress as stoneButtress, gable as coping, strip } from './barnabasChurch'
import { coat, flat } from './homeFinish'
import {
  arch,
  block,
  course,
  crown,
  cut,
  doors,
  headLine,
  inFront,
  openings,
  panes,
  pave,
  quoin,
  ridge,
  ringOf,
  rooflight,
  saddle,
  sheet,
  slope,
  wall,
  type Gap,
} from './romseyLandmarkParts'
import { annexe, buttress, cafe, church, nave, porch, transepts } from './romseyLandmarksPlan'
import { gutter, lid, pipe, plate } from './romseyShopParts'

// St Philip's Church on the corner of Mill Road and Thoday Street. The nave, porch and transepts are
// of 1889 to 1891, the café and lobby before them and the rooms to the west of 2011 and 2012.
// Sources are in blocks/w133631854.ts, the frame in romseyLandmarksPlan.ts.
const buff = coat('gault:#bba680'),
  pale = coat('gault:#c9b58e'),
  red = coat('brick:#a4543f'),
  dark = coat('gault:#5b5149'),
  tiles = coat('plain:#5b463d'),
  slates = coat('slate:#74787c'),
  brown = '#5b534c',
  lead = '#6d7175',
  weathered = '#9d927d',
  shade = 'glass:#3a4147',
  paving = 'flags:#b09c8d'
const foot = -0.55,
  eaves = 5.02,
  crest = 9.45,
  mid = nave.w / 2,
  low = 3.42
/** Dark dots of the burnt bricks in the new work. */
function speckle(k: Kit, [l, r]: Vec2, [b, t]: Vec2, gaps: Gap[], seed = 3) {
  let n = seed
  const next = () => (n = (n * 16807) % 2147483647) / 2147483647
  for (let i = 0; i < (r - l) * (t - b) * 1.7; i++) {
    const x = l + 0.12 + next() * (r - l - 0.24),
      y = b + Math.floor((next() * (t - b)) / 0.075) * 0.075
    if (gaps.some((o) => Math.abs(x - o.x) < o.w / 2 + 0.14 && y > o.y - 0.1 && y < o.y + o.h + (o.rise ?? 0)))
      continue
    k.box(x, y + 0.036, 0.002, 0.2, 0.062, 0.006, 'gault:#6d655a')
  }
}
/** Pointed window with bands of dark and red brick round its head. */
const lancet = (x: number, y: number, w: number, h: number, rise: number, glass = shade): Gap => ({
  x,
  y,
  w,
  h,
  rise,
  form: 'point',
  deep: 0.14,
  lining: red,
  fit: (k, o) => {
    panes({ frame: '#5f6163', glass, wide: 0.03, bars: [0.33, 0.66], thin: 0.02 })(k, o)
    arch(k, o, 0, 0.12, dark)
    arch(k, o, 0.12, 0.34, red)
    for (const s of [-1, 1])
      for (let i = 0; i < Math.floor(h / 0.225); i++)
        sheet(
          k,
          s > 0 ? [o.x + w / 2, o.x + w / 2 + 0.2] : [o.x - w / 2 - 0.2, o.x - w / 2],
          [y + i * 0.225, y + (i + 1) * 0.225 - 0.002],
          0.006,
          i % 2 ? pale : red
        )
  },
})
/** Brown metal windows of the new rooms, with three heights of panes. */
const office = (x: number, y: number, w: number, h: number, cols = 2): Gap => ({
  x,
  y,
  w,
  h,
  deep: 0.12,
  sill: brown,
  fit: panes({ cols: -cols, rails: [0.34, 0.67], frame: brown, glass: 'glass:#4b5357', wide: 0.07 }),
})

/** The great arch of the south gable, with three lancets in a chequer of red and buff. */
const great: Gap = { x: mid, y: 3.75, w: 3.7, h: 1.65, rise: 2.25, form: 'point', deep: 0.24 }
const lights: Gap[] = [
  { x: mid, y: 3.92, w: 0.8, h: 2.55, rise: 0.78, form: 'point', deep: 0.12 },
  ...[-1, 1].map(
    (s): Gap => ({ x: mid + s * 1.16, y: 3.92, w: 0.66, h: 1.66, rise: 0.64, form: 'point', deep: 0.12 })
  ),
]
function southGable(k: Kit) {
  const gaps: Gap[] = [{ ...great, lining: red, fit: greatWindow }]
  wall(
    k,
    [0, 0],
    [nave.w, 0],
    {
      foot,
      top: (w) => [
        [w, eaves],
        [mid, crest],
        [0, eaves],
      ],
      coat: buff,
      gaps,
    },
    (w) => {
      arch(k, great, 0, 0.23, red, 0.03, 0.04)
      arch(k, great, 0.23, 0.35, dark, 0.02)
      arch(k, great, 0.35, 0.47, pale, 0.012)
      // Every second brick of the outer order is dark.
      const line = headLine(great, 0.41, 40)
      line.forEach(([x, y], i) => {
        if (i % 2 || i === line.length - 1) return
        const [u, v] = line[i + 1]
        k.box(
          x,
          y,
          0.016,
          Math.hypot(u - x, v - y),
          0.12,
          0.012,
          'gault:#5b5149',
          0,
          0,
          Math.atan2(v - y, u - x)
        )
      })
      for (const s of [-1, 1])
        k.box(mid + s * (great.w / 2 + 0.24), great.y + great.h - 0.07, 0.06, 0.62, 0.14, 0.14, 'stone:#6f675c')
      for (const y of [1.15, 1.95, 3.15, 5.28]) course(k, [0, w], y, 0.15, red, gaps)
      quoin(k, w, -1, [foot, eaves - 0.1], red)
      quoin(k, 0, 1, [foot, eaves - 0.1], red)
      // Diagonal courses of red brick at the top of the gable.
      const pitch = (crest - eaves) / mid
      for (let j = 0; j < 13; j++) {
        const y = 7.98 + j * 0.098,
          half = (crest - y) / pitch - 0.42
        for (let x = -half; x <= half; x += 0.112)
          if ((Math.round((x + half) / 0.112) + j) % 4 < 2)
            k.box(mid + x, y, 0.003, 0.1, 0.07, 0.008, 'brick:#c2533a')
      }
      coping(
        k,
        [
          [-0.16, eaves - 0.06],
          [mid, crest + 0.1],
          [w + 0.16, eaves - 0.06],
        ],
        { finish: weathered, depth: 0.52, thick: 0.17 }
      )
      const [a, b] = buttress.u
      for (const x of [(a + b) / 2, w - (a + b) / 2])
        stoneButtress(k, x, b - a, buttress.out, 2.6, 3.7, 'gault:#ffe7bb')
      // Boards of the church centre on iron brackets.
      for (const x of [0.32, 6.1]) {
        k.rod(x, 5.32, 0, x, 5.32, 0.92, 0.018, '#2b2d2f', 5)
        k.box(x, 4.62, 0.5, 0.035, 1.28, 0.62, '#eceae6')
        for (const s of [-1, 1])
          k.at(x + s * 0.0195, 4.62, 0.5, (s * Math.PI) / 2, () => {
            k.cyl(0, -0.02, 0.001, 0.17, 0.17, 0.004, '#d2432f', 20, Math.PI / 2)
            for (const [text, y, size] of [
              ['St Philip’s', 0.5, 0.13],
              ['Church Centre', 0.36, 0.1],
              ['Cornerstone', -0.35, 0.11],
              ['Café', -0.49, 0.11],
            ] as const)
              k.sign(0, y, 0.002, 0.56, size, text, '#eceae6', '#2c2e30', 0, {
                font: 'Rockwell,Roboto Slab,Georgia,serif',
                height: 0.78,
                border: false,
                pixelsPerMetre: 420,
              })
          })
      }
      // Notice board and stone beside the door.
      const board = 7.56
      k.box(board, 1.42, 0.04, 0.62, 0.98, 0.08, '#c3272c')
      k.box(board, 1.42, 0.083, 0.5, 0.84, 0.01, '#b98d5e')
      for (const [x, y, u, v, c] of [
        [-0.12, 0.18, 0.2, 0.28, '#eef0ea'],
        [0.13, 0.22, 0.17, 0.24, '#cfe08a'],
        [0, -0.18, 0.3, 0.2, '#e9e4d4'],
      ] as const)
        k.box(board + x, 1.42 + y, 0.09, u, v, 0.004, c)
      k.cyl(7.42, 2.32, 0.07, 0.14, 0.14, 0.1, '#d8d6cd', 14, Math.PI / 2)
      pipe(k, 7.2, foot, 2.5)
    }
  )
}
function greatWindow(k: Kit, o: Gap) {
  const z = -o.deep!
  cut(k, ringOf(o), lights.map(ringOf), red, z)
  k.at(0, 0, z, 0, () => {
    openings(
      k,
      lights.map((l) => ({
        ...l,
        fit: panes({
          frame: '#5c6266',
          glass: 'glass:#53606b',
          wide: 0.035,
          bars: [0.27, 0.54, 0.81],
          thin: 0.03,
        }),
      })),
      red
    )
    for (const l of lights) arch(k, l, 0, 0.13, coat('brick:#8c3a29'), 0.014, 0.012)
    // Pale headers make diagonals between the lancets, and blocks beside them.
    for (let j = 0; j < 38; j++) {
      const y = o.y + 0.24 + j * 0.0985
      for (let i = -15; i <= 15; i++) {
        const x = mid + i * 0.12
        if (y > crown(o, x) - 0.07 || Math.abs(x - mid) > o.w / 2 - 0.05) continue
        if (lights.some((l) => Math.abs(x - l.x) < l.w / 2 + 0.07 && y < crown(l, x) + 0.2)) continue
        const beside = lights.some((l) => Math.abs(x - l.x) < l.w / 2 + 0.22 && y < l.y + l.h)
        if (beside ? j % 4 < 2 : y > o.y + o.h - 0.25 && (i + j + 60) % 4 < 2)
          k.box(x, y, 0.004, 0.105, 0.075, 0.01, 'stone:#dccba4')
      }
    }
    k.box(mid, o.y + 0.08, 0.1, o.w, 0.16, 0.34, 'stone:#a89f8d')
  })
}

/** Tile-hung stage with louvres, open belfry and spire over the south end of the ridge. */
function spire(k: Kit) {
  const d = 1.45,
    half = 0.74
  k.at(mid, 0, -d, 0, () => {
    for (let i = 0; i < 4; i++)
      k.at(0, 0, 0, (i * Math.PI) / 2, () => {
        sheet(k, [-half, half], [7.9, 10.1], half, tiles)
        for (let j = 0; j < 7; j++) k.box(0, 9.2 + j * 0.115, half + 0.02, 0.96, 0.05, 0.1, '#e6e4dc', 0.6)
        k.box(0, 9.58, half + 0.004, 1, 0.86, 0.01, '#26282a')
        // Arched lights of the belfry between posts.
        const o: Gap = { x: 0, y: 10.3, w: 0.94, h: 0.3, rise: 0.44, form: 'point', deep: 0.1 }
        cut(
          k,
          [
            [-0.6, 10.16],
            [0.6, 10.16],
            [0.6, 11.12],
            [-0.6, 11.12],
          ],
          [ringOf(o)],
          flat('#e4e2da'),
          0.6
        )
        k.box(0, 10.7, 0.58, 0.06, 0.82, 0.05, '#e4e2da')
        k.box(0, 10.13, half, 2 * half + 0.1, 0.1, 0.14, '#e4e2da')
      })
    k.box(0, 10.65, 0, 0.16, 0.95, 0.16, '#3b3d40')
    k.cyl(0, 10.72, 0, 0.12, 0.22, 0.26, 'metal:#77694c', 10)
    // Square eaves run up into eight sides.
    const base = 0.86,
      ring = (r: number, y: number, square: number) =>
        Array.from({ length: 8 }, (_, i): [number, number, number] => {
          const a = (i * Math.PI) / 4,
            [c, s] = [Math.cos(a), Math.sin(a)],
            f = 1 / Math.max(Math.abs(c), Math.abs(s))
          return [r * c * (1 + square * (f - 1)), y, r * s * (1 + square * (f - 1))]
        })
    const rings = [ring(base, 11.1, 1), ring(0.6, 11.55, 0.5), ring(0.5, 12.2, 0.12), ring(0.025, 16.4, 0)]
    for (let j = 1; j < rings.length; j++)
      for (let i = 0; i < 8; i++) {
        const n = (i + 1) % 8,
          [a, b, c, e] = [rings[j - 1][i], rings[j - 1][n], rings[j][n], rings[j][i]],
          tint = i % 2 ? 'metal:#5f646b' : 'metal:#666b72'
        k.tri(a, c, b, tint)
        k.tri(a, e, c, tint)
      }
    k.box(0, 11.1, 0, 2 * base, 0.06, 2 * base, lead)
    // Rolls of the lead.
    for (let i = 0; i < 8; i++) {
      const p = rings[2][i],
        q = rings[3][i]
      k.rod(p[0], p[1], p[2], q[0], q[1], q[2], 0.022, '#585d63', 4)
    }
    k.rod(0, 16.3, 0, 0, 17.6, 0, 0.022, '#3a3d40', 5)
    k.box(0, 17.18, 0, 0.5, 0.04, 0.03, '#3a3d40')
    k.ball(0, 16.5, 0, 0.07, 0.07, 0.07, '#3a3d40')
  })
}

/** Gabled front on Thoday Street, or its twin to the west. */
function crossGable(
  k: Kit,
  [a, b]: [Vec2, Vec2],
  { side, top, gaps, plain = false }: { side: number; top: number; gaps: Gap[]; plain?: boolean }
) {
  wall(
    k,
    a,
    b,
    {
      foot,
      top: (w) => [
        [w, side],
        [w / 2, top],
        [0, side],
      ],
      coat: buff,
      gaps,
    },
    (w) => {
      for (const y of [0.95, 1.7]) course(k, [0, w], y, 0.15, red, gaps)
      course(k, [0, w], side - 0.18, 0.12, red, gaps)
      if (plain) return
      quoin(k, 0, 1, [foot, side - 0.2], red, [0.16, 0.27])
      quoin(k, w, -1, [foot, side - 0.2], red, [0.16, 0.27])
      const pitch = (top - side) / (w / 2)
      for (let j = 0; j < 8; j++) {
        const y = top - 1.12 + j * 0.0985,
          half = (top - y) / pitch - 0.24
        for (let x = -half; x <= half; x += 0.115)
          if ((Math.round((x + half) / 0.115) + j) % 3)
            k.box(w / 2 + x, y, 0.003, 0.105, 0.075, 0.008, 'brick:#c2533a')
      }
      coping(
        k,
        [
          [-0.1, side - 0.04],
          [w / 2, top + 0.09],
          [w + 0.1, side - 0.04],
        ],
        { finish: weathered, depth: 0.4, thick: 0.13 }
      )
    }
  )
}
/** Red ridge tiles with raised crests. */
function crested(k: Kit, a: [number, number, number], b: [number, number, number]) {
  const tint = '#9d4a36'
  ridge(k, a, b, tint, 0.085)
  const long = Math.hypot(b[0] - a[0], b[1] - a[1]),
    n = Math.round(long / 0.32)
  for (let i = 0; i < n; i++) {
    const t = (i + 0.5) / n,
      along = Math.abs(b[0] - a[0]) > Math.abs(b[1] - a[1])
    k.box(
      a[0] + (b[0] - a[0]) * t,
      a[2] + 0.12,
      -(a[1] + (b[1] - a[1]) * t),
      along ? 0.17 : 0.035,
      0.12,
      along ? 0.035 : 0.17,
      tint
    )
  }
}

function aisles(k: Kit) {
  const [from, to] = nave.aisle,
    e = nave.east,
    over = 0.3,
    pitch = (eaves - low) / (e - nave.w),
    [p, q] = porch.d,
    [t, , u] = transepts.d
  // South end of the east aisle: brick below, glass under the slope.
  const south: Gap[] = [office(1.72, 0.9, 1.7, 1.6)]
  wall(
    k,
    [nave.w, from],
    [e, from],
    {
      foot,
      top: (w) => [
        [w, 2.86],
        [0, 2.86],
      ],
      coat: pale,
      gaps: south,
    },
    (w) => {
      speckle(k, [0, w], [0, 2.8], south)
      for (const y of [0.62, 0.95]) course(k, [0, w], y, y < 0.9 ? 0.075 : 0.15, red, south)
      const line: Vec2[] = [
        [0.16, 2.92],
        [w - 0.32, 2.92],
        [w - 0.32, low + 0.32 * pitch - 0.2],
        [0.16, eaves - 0.16 * pitch - 0.2],
      ]
      cut(
        k,
        [
          [0, 2.86],
          [w, 2.86],
          [w, low],
          [0, eaves],
        ],
        [],
        flat(brown),
        -0.02
      )
      cut(k, line, [], flat('glass:#4b5357'), 0)
      strip(k, [...line, line[0]], 0.05, 0, 0.05, brown)
      for (const x of [1.25, 2.4])
        k.box(x, (2.92 + eaves - x * pitch - 0.2) / 2, 0.02, 0.07, eaves - x * pitch - 3.1, 0.06, brown)
      pipe(k, w - 0.14, foot, low - 0.15)
    }
  )
  const first: Gap[] = [office(p - from - 0.68, 0.95, 0.95, 1.5, 1)]
  wall(k, [e, from], [e, p], { foot, top: low, coat: pale, gaps: first }, (w) => {
    speckle(k, [0, w], [0, 3.3], first, 11)
    course(k, [0, w], 0.95, 0.15, red, first)
  })
  const long = t - q,
    pairs = [1.35, 1.95, 4.05, 4.65, 7.0, 7.6].map((x) => lancet(x, 1.35, 0.36, 0.85, 0.34))
  wall(k, [e, q], [e, t], { foot, top: low, coat: buff, gaps: pairs }, (w) => {
    course(k, [0, w], 1.12, 0.15, red, pairs)
    course(k, [0, w], low - 0.3, 0.15, red, pairs)
    for (const x of [3, 5.85]) {
      block(k, [x - 0.2, x + 0.2], [foot, 2.3], [0, 0.3], buff)
      k.box(x, 2.36, 0.15, 0.46, 0.14, 0.34, weathered)
    }
    pipe(k, long - 0.2, foot, low - 0.15)
    pipe(k, 0.2, foot, low - 0.15)
  })
  const north: Gap[] = [lancet(2.2, 1.35, 0.4, 0.85, 0.36), lancet(4.6, 1.35, 0.4, 0.85, 0.36)]
  wall(k, [e, u], [e, to], { foot, top: low, coat: buff, gaps: north }, (w) =>
    course(k, [0, w], 1.12, 0.15, red, north)
  )
  const end = (a: Vec2, b: Vec2, high: number, side: number) =>
    wall(k, a, b, {
      foot,
      top: (w) => [
        [w, side],
        [0, high],
      ],
      coat: buff,
    })
  end([e, to], [nave.w, to], low, eaves)
  // Slates from the nave down to the gutter.
  const edge = (x: number) => low - (x - e) * pitch
  slope(
    k,
    slates,
    [e + over, from - 0.2, edge(e + over)],
    [e + over, to + 0.1, edge(e + over)],
    [nave.w, to + 0.1, eaves],
    [nave.w, from - 0.2, eaves]
  )
  for (const [a, b] of [
    [from - 0.2, p],
    [q, t],
    [u, to + 0.1],
  ])
    gutter(k, [e + 0.17, a], [e + 0.17, b], edge(e + 0.3) + 0.06, '#2c2e30')

  // West aisle, north of the new rooms.
  const w = nave.west,
    [, back] = annexe.d,
    fall = 1.5 / -w
  wall(k, [w, t], [w, back], { foot, top: eaves - 1.5, coat: buff })
  wall(k, [w, to], [w, u], { foot, top: eaves - 1.5, coat: buff, gaps: [lancet(3, 1.35, 0.4, 0.85, 0.36)] })
  end([0, to], [w, to], eaves, eaves - 1.5)
  slope(
    k,
    slates,
    [w - over, to + 0.1, eaves - 1.5 - over * fall],
    [w - over, back, eaves - 1.5 - over * fall],
    [0, back, eaves],
    [0, to + 0.1, eaves]
  )
  // Porch with its arch filled in pale brick.
  const [near, out] = [porch.d, porch.out],
    centre = (near[0] + near[1]) / 2,
    half = (near[1] - near[0]) / 2
  const filled: Gap = {
    x: half,
    y: foot,
    w: 1.3,
    h: 1.95 - foot,
    rise: 1.08,
    form: 'point',
    deep: 0.1,
    lining: red,
    fit: (kit, o) => {
      cut(kit, ringOf(o), [], pale, -0.1)
      for (let i = 0; i < 9; i++)
        kit.box(o.x + ((i * 0.37) % 1) - 0.5, 0.3 + i * 0.27, -0.097, 0.2, 0.062, 0.006, 'gault:#7a7062')
      arch(kit, o, 0, 0.13, dark)
      arch(kit, o, 0.13, 0.36, red)
      arch(kit, o, 0.36, 0.44, dark)
      for (const s of [-1, 1]) {
        kit.box(o.x + s * (o.w / 2 + 0.18), 1.93, 0.05, 0.42, 0.13, 0.12, 'stone:#5c564d')
        quoin(kit, o.x + (s * o.w) / 2, s as 1 | -1, [foot, 1.85], red, [0.16, 0.26])
      }
    },
  }
  crossGable(
    k,
    [
      [out, near[0]],
      [out, near[1]],
    ],
    { side: 2.55, top: 4.12, gaps: [filled] }
  )
  for (const [a, b] of [
    [
      [e, near[0]],
      [out, near[0]],
    ],
    [
      [out, near[1]],
      [e, near[1]],
    ],
  ] as [Vec2, Vec2][])
    wall(k, a, b, { foot, top: 2.55, coat: buff }, (wide) => {
      course(k, [0, wide], 1.12, 0.15, red)
      course(k, [0, wide], 2.28, 0.15, red)
    })
  // It runs back over the aisle until the slates reach its height.
  const inner = nave.w + (eaves - 4.12) / pitch - 0.05
  saddle(k, tiles, [inner, centre], [out - 0.16, centre], {
    half,
    eaves: 2.55,
    top: 4.12,
    over: 0.14,
    ends: [0, 0],
  })
  crested(k, [inner, centre, 4.12], [out - 0.3, centre, 4.12])
  k.box(out + 0.02, 3.42, -centre, 0.12, 0.2, 0.16, '#e8e6de')

  // Twin transepts on both sides.
  for (let i = 0; i < 2; i++) {
    const [a, b] = [transepts.d[i], transepts.d[i + 1]],
      m = (a + b) / 2,
      reach = (b - a) / 2
    const pair = [lancet(reach - 0.42, 1.7, 0.46, 1.15, 0.42), lancet(reach + 0.42, 1.7, 0.46, 1.15, 0.42)]
    crossGable(
      k,
      [
        [transepts.out, a],
        [transepts.out, b],
      ],
      { side: 3.85, top: 5.85, gaps: pair }
    )
    crossGable(
      k,
      [
        [w - 0.02, b],
        [w - 0.02, a],
      ],
      { side: 3.85, top: 5.85, gaps: pair, plain: true }
    )
    const tip = mid + ((crest - 5.85) * mid) / (crest - eaves)
    saddle(k, tiles, [tip, m], [transepts.out - 0.16, m], {
      half: reach,
      eaves: 3.85,
      top: 5.85,
      over: 0,
      ends: [0, 0],
    })
    saddle(k, tiles, [w - 0.05, m], [nave.w - tip, m], {
      half: reach,
      eaves: 3.85,
      top: 5.85,
      over: 0,
      ends: [0, 0],
    })
    crested(k, [tip, m, 5.85], [transepts.out - 0.3, m, 5.85])
  }
  for (const [a, b] of [
    [
      [e, transepts.d[0]],
      [transepts.out, transepts.d[0]],
    ],
    [
      [transepts.out, transepts.d[2]],
      [e, transepts.d[2]],
    ],
  ] as [Vec2, Vec2][])
    wall(k, a, b, { foot, top: 3.85, coat: buff }, (wide) => course(k, [0, wide], 1.7, 0.15, red))
  // Triangles between the aisle slates and the sides of the transepts.
  for (const [d, s] of [
    [transepts.d[0], 1],
    [transepts.d[2], -1],
  ])
    for (const [a, b] of [
      [nave.w, e],
      [0, w],
    ]) {
      const run: [Vec2, Vec2] =
        s > 0 === b > a
          ? [
              [a, d],
              [b, d],
            ]
          : [
              [b, d],
              [a, d],
            ]
      wall(k, ...run, {
        foot: 3.2,
        top: (n) =>
          run[0][0] === a
            ? [
                [n, 3.85],
                [0, 5.02],
              ]
            : [
                [n, 5.02],
                [0, 3.85],
              ],
        coat: buff,
      })
    }
  lid(
    k,
    [
      [e, transepts.d[1] - 0.12],
      [transepts.out, transepts.d[1] - 0.12],
      [transepts.out, transepts.d[1] + 0.12],
      [e, transepts.d[1] + 0.12],
    ],
    3.93,
    lead
  )
}

function roofs(k: Kit) {
  saddle(k, tiles, [mid, 0.12], [mid, nave.long], { half: mid, eaves, top: crest, over: 0.12, ends: [0, -0.1] })
  crested(k, [mid, 2.3, crest], [mid, nave.long - 0.3, crest])
  // North gable and the sides of the chancel past the aisles.
  const [, to] = nave.aisle
  const end: Gap[] = [-0.95, 0, 0.95].map((x) => lancet(mid + x, 3.4, 0.55, x ? 1.6 : 2.2, 0.5))
  wall(
    k,
    [nave.w, nave.long],
    [0, nave.long],
    {
      foot,
      top: (w) => [
        [w, eaves],
        [w / 2, crest],
        [0, eaves],
      ],
      coat: buff,
      gaps: end,
    },
    (w) => {
      for (const y of [1.12, 3.1]) course(k, [0, w], y, 0.15, red, end)
      coping(
        k,
        [
          [-0.12, eaves - 0.05],
          [mid, crest + 0.1],
          [w + 0.12, eaves - 0.05],
        ],
        { finish: weathered, depth: 0.45, thick: 0.15 }
      )
    }
  )
  wall(k, [nave.w, to], [nave.w, nave.long], { foot, top: eaves, coat: buff })
  wall(k, [0, nave.long], [0, to], { foot, top: eaves, coat: buff })
  // The wall of the nave south of the aisles and over the café.
  wall(k, [nave.w, 0], [nave.w, nave.aisle[0]], { foot, top: eaves, coat: buff }, (w) => {
    for (const y of [1.15, 1.95, 3.15]) course(k, [0, w], y, 0.15, red)
    quoin(k, 0, 1, [foot, eaves - 0.1], red)
  })
  wall(k, [0, annexe.d[0]], [0, 0], { foot: 2.8, top: eaves, coat: buff })
  // Rooflights in pairs, solar panels and a small dormer.
  const pitch = Math.atan2(crest - eaves, mid),
    at = (u: number) => crest - ((u - mid) * (crest - eaves)) / mid
  for (const d of [6.35, 7.45, 10, 11.1, 13.4, 14.5])
    rooflight(k, [6.75, d, at(6.75)], [0.72, 1.25], pitch, Math.PI / 2)
  for (let i = 0; i < 5; i++)
    for (const u of [5.05, 6.35])
      rooflight(k, [u, 24.6 + i * 1.68, at(u)], [1.6, 1.7], pitch, Math.PI / 2, 'glass:#28344c', '#8c9194')
  const [u, d, y] = [5.35, 12.7, at(5.35)]
  k.at(u, y, -d, Math.PI / 2, () => {
    k.tri([-0.42, -0.12, 0.34], [0.42, -0.12, 0.34], [0, 0.56, 0.34], '#e9e7df')
    k.tri([-0.26, -0.02, 0.35], [0.26, -0.02, 0.35], [0, 0.4, 0.35], '#3b3f42')
  })
  slope(
    k,
    tiles,
    [u + 0.36, d - 0.46, y - 0.14],
    [u - 0.1, d - 0.46, y - 0.05],
    [u - 0.62, d, y + 0.6],
    [u + 0.36, d, y + 0.6]
  )
  slope(
    k,
    tiles,
    [u + 0.36, d + 0.46, y - 0.14],
    [u - 0.1, d + 0.46, y - 0.05],
    [u - 0.62, d, y + 0.6],
    [u + 0.36, d, y + 0.6]
  )
}

function centre(k: Kit) {
  const { west, glass, gable, lobby, door } = cafe,
    head = 2.5,
    deck = 2.95,
    [l, r] = gable.u,
    m = (l + r) / 2,
    front = -gable.front
  // Long window of the café on a brick base.
  const bays = 4
  wall(k, [west, -glass], [l, -glass], { foot, top: 0.68, coat: pale }, (w) => {
    speckle(k, [0, w], [0, 0.6], [], 23)
    course(k, [0, w], 0.6, 0.075, red)
    k.box(w / 2, 0.71, -0.02, w, 0.06, 0.2, brown)
    k.box(w / 2, (0.74 + head) / 2, -0.1, w, head - 0.74, 0.01, plate)
    for (let i = 0; i <= bays * 2; i++) {
      const x = Math.min(w - 0.04, Math.max(0.04, (i / (bays * 2)) * w)),
        wide = i % 2 ? 0.05 : 0.09
      k.box(x, (0.74 + head) / 2, -0.05, wide, head - 0.74, 0.1, brown)
    }
    k.box(w / 2, 1.92, -0.05, w, 0.05, 0.09, brown)
    k.box(w / 2, head + 0.02, -0.05, w, 0.07, 0.12, brown)
  })
  // Gable with a pointed window.
  const pointed: Gap = {
    x: m - l,
    y: 0.72,
    w: 1.02,
    h: 1.36,
    rise: 0.82,
    form: 'point',
    deep: 0.14,
    sill: brown,
    fit: panes({
      frame: '#4d4a47',
      glass: 'glass:#465056',
      rails: [0.52],
      bars: [0.98],
      wide: 0.045,
      thin: 0.05,
    }),
  }
  wall(
    k,
    [l, front],
    [r, front],
    {
      foot,
      top: (w) => [
        [w, 2.55],
        [w / 2, 3.86],
        [0, 2.55],
      ],
      coat: pale,
      gaps: [pointed],
    },
    (w) => {
      speckle(k, [0, w], [0, 2.5], [pointed], 7)
      course(k, [0, w], 0.6, 0.075, red, [pointed])
      course(k, [0, w], 1.92, 0.075, red, [pointed])
      coping(
        k,
        [
          [-0.06, 2.52],
          [w / 2, 3.94],
          [w + 0.06, 2.52],
        ],
        { finish: weathered, depth: 0.34, thick: 0.13, kneelers: false }
      )
      for (const s of [-1, 1])
        k.box(
          w / 2 + s * 0.98,
          3.1,
          0.004,
          1.95,
          0.075,
          0.01,
          'brick:#c2533a',
          0,
          0,
          -s * Math.atan2(1.31, 1.8)
        )
    }
  )
  wall(k, [l, -glass], [l, front], { foot, top: 2.95, coat: pale })
  wall(k, [r, front], [r, -lobby.front], { foot, top: 2.95, coat: pale }, (w) =>
    course(k, [0, w], 1.92, 0.075, red)
  )
  saddle(k, coat('slate:#55585b'), [m, front + 0.1], [m, 0.02], {
    half: (r - l) / 2,
    eaves: 2.58,
    top: 3.88,
    over: 0.12,
    ends: [0, 0],
  })
  // Lobby: a glazed corner, then the doors.
  const frame = (a: Vec2, b: Vec2, foot0: number, posts: number[], rails: number[]) =>
    wall(k, a, b, { foot, top: foot0, coat: pale }, (w) => {
      k.box(w / 2, (foot0 + head) / 2, -0.06, w, head - foot0, 0.01, plate)
      for (const x of posts)
        k.box(
          Math.min(w - 0.035, Math.max(0.035, x * w)),
          (foot0 + head) / 2,
          -0.03,
          0.07,
          head - foot0,
          0.09,
          brown
        )
      for (const y of rails) k.box(w / 2, y, -0.03, w, 0.06, 0.08, brown)
    })
  frame([r, -lobby.front], [lobby.to, -lobby.front], 0.7, [0, 1], [0.73, 1.35, 1.95, head - 0.03])
  frame([lobby.to, -lobby.front], [lobby.to, -door.front], 0.7, [0, 1], [0.73, 1.35, 1.95, head - 0.03])
  const level = k.scope === 'building' ? 0 : 0.14
  // The deep part of the lounge is west of the nave wall. The
  // stepped entrance and servery occupy the shallower strip in front.
  k.at(0, level, 0, 0, () => {
    const ceiling = head - level
    cornerRoom(
      k,
      [
        [west + 0.09, glass - 0.05],
        [l + 0.05, glass - 0.05],
        [l + 0.05, gable.front - 0.05],
        [r - 0.06, gable.front - 0.05],
        [r - 0.06, lobby.front - 0.03],
        [lobby.to - 0.03, lobby.front - 0.03],
        [lobby.to - 0.03, door.front - 0.03],
        [door.to - 0.04, door.front - 0.03],
        [door.to - 0.04, 0.09],
        [-0.08, 0.09],
        [-0.08, -3.84],
        [west + 0.09, -3.84],
      ],
      7,
      ceiling,
      '#e2d6b9',
      '#ac926b'
    )
    const oak = '#a7794e'
    k.at(-3.38, 0, -3.75, 0, () => settle(k, 3.63, '#556b76'))
    for (const x of [-4.61, -2.29, 0.05]) {
      k.at(x, 0, 1.17, -0.1, () => bistro(k, oak, x < -3 ? '#6a8090' : '#aa5843'))
      pendant(k, x, 1.17, ceiling, '#b29055')
      planter(k, x - 0.13, 0.75, 1.15, 0.064, 3)
    }
    k.at(-1.68, 0, -1.73, 0.24, () => bistro(k, oak, '#6a8090'))
    k.at(-4.02, 0, -1.78, 0, () => counter(k, 2.5, '#7c8674', oak))
    // Steel tea urn with black handles, spigot and a line of mugs.
    k.cyl(-4.83, 1.176, -1.76, 0.154, 0.156, 0.47, 'metal:#c2c2bc', 10)
    k.cyl(-4.83, 1.432, -1.76, 0.117, 0.163, 0.044, brown, 10)
    k.box(-4.83, 1.093, -1.58, 0.038, 0.063, 0.104, brown)
    for (const s of [-1, 1]) k.box(-4.83 + s * 0.17, 1.33, -1.76, 0.066, 0.06, 0.105, brown)
    for (let i = 0; i < 4; i++) {
      const x = -4.51 + i * 0.181
      k.cyl(x, 0.996, -1.64, 0.055, 0.047, 0.112, '#fbefe0', 8)
      k.box(x + 0.056, 1.001, -1.64, 0.032, 0.053, 0.017, '#fbefe0')
    }
    // Pinned notices on the lounge wall and beside the church entrance.
    for (const [x, z, w] of [
      [-3.11, -3.73, 2.21],
      [5.36, 0.17, 1.21],
    ]) {
      k.box(x, 1.53, z, w, 0.93, 0.054, brown)
      k.box(x, 1.53, z + 0.034, w - 0.068, 0.865, 0.024, '#b78e62')
      for (let i = 0; i < 4; i++) {
        const u = x + (i - 1.5) * w * 0.221
        k.box(
          u,
          1.55 + (i % 2 ? 0.11 : -0.14),
          z + 0.05,
          0.196 * w,
          0.44,
          0.008,
          ['#e9ba81', '#f7f4e7', '#9ec3c3', '#ebdfb4'][i],
          0,
          0,
          (i - 1) * 0.038
        )
      }
    }
  })
  const pair: Gap = {
    x: 0.72,
    y: level,
    w: 0.96,
    h: head - level,
    deep: 0.08,
    fit: doors({
      paint: brown,
      frame: brown,
      leaves: 1,
      high: 2.1,
      rows: [
        [0.04, 0.12],
        [0.16, 0.95],
      ],
      glazed: plate,
      light: plate,
    }),
  }
  wall(k, [lobby.to, -door.front], [door.to, -door.front], { foot, top: head, coat: flat(brown), gaps: [pair] })
  wall(k, [door.to, -door.front], [door.to, 0], { foot, top: head, coat: pale }, (w) =>
    course(k, [0, w], 1.95, 0.15, red)
  )
  // Roof deck behind a grey edge, with a strip of glass beside the gable.
  const out = 0.38
  lid(
    k,
    [
      [west, -glass - 0.12],
      [l, -glass - 0.12],
      [l, 0],
      [west, 0],
    ],
    deck,
    lead
  )
  lid(
    k,
    [
      [west, 0],
      [0, 0],
      [0, annexe.d[0]],
      [west, annexe.d[0]],
    ],
    deck,
    lead
  )
  lid(
    k,
    [
      [r, -lobby.front - out],
      [7.95, -lobby.front - out],
      [7.95, 0],
      [r, 0],
    ],
    deck,
    lead
  )
  lid(
    k,
    [
      [r, -lobby.front - out],
      [7.95, -lobby.front - out],
      [7.95, 0],
      [r, 0],
    ],
    head + 0.03,
    '#d6d4cc'
  )
  k.box((r + 7.95) / 2, (deck + head) / 2 + 0.02, lobby.front + out, 7.95 - r, deck - head, 0.05, '#7d8184')
  k.box(
    7.95,
    (deck + head) / 2 + 0.02,
    (lobby.front + out) / 2,
    0.05,
    deck - head,
    lobby.front + out,
    '#7d8184'
  )
  k.box((west + l) / 2, (deck + head) / 2 + 0.04, glass + 0.1, l - west, deck - head, 0.12, '#7d8184')
  for (let i = 0; i < 4; i++)
    k.at(r + 0.28 + i * 0.34, 3.12, (lobby.front + out) / 2, 0, () => {
      k.box(0, 0.12, 0, 0.3, 0.03, 2.2, 'glass:#8ea2a6', 0.28)
      k.box(0.17, 0.13, 0, 0.05, 0.06, 2.25, '#c4c8c8', 0.28)
    })
  k.sign(
    6.7,
    2.74,
    lobby.front + out + 0.04,
    1.62,
    0.36,
    'St Philip’s Church Centre',
    '#e9e8e4',
    '#2c2e30',
    0,
    {
      font: 'Rockwell,Roboto Slab,Georgia,serif',
      height: 0.34,
      border: false,
      pixelsPerMetre: 420,
    }
  )
  k.cyl(5.78, 2.74, lobby.front + out + 0.04, 0.11, 0.11, 0.012, '#d2432f', 18, Math.PI / 2)
  wall(k, [west, annexe.d[0]], [west, -glass], { foot, top: deck, coat: pale })

  // Rooms of two storeys, next to Unity Court.
  const [a, b] = annexe.d,
    high = 6.25
  const upper = [1.3, 3.1, 4.9].map((x) => office(x, 3.75, 1.2, 1.45))
  wall(k, [annexe.u, a], [0, a], { foot: 2.8, top: high, coat: pale, gaps: upper }, (w) => {
    course(k, [0, w], 3.5, 0.075, red, upper)
    k.box(w / 2, high + 0.05, -0.04, w + 0.1, 0.14, 0.3, lead)
  })
  wall(k, [annexe.u, a], [west, a], { foot, top: 2.8, coat: pale })
  wall(k, [annexe.u, b], [annexe.u, a], { foot, top: high, coat: pale })
  const rear = [1.4, 4.6].map((x) => office(x, 3.75, 1.2, 1.45))
  wall(k, [0, b], [annexe.u, b], { foot, top: high, coat: pale, gaps: rear })
  wall(k, [1.45, a], [1.45, b], { foot: 5.9, top: high, coat: pale })
  wall(k, [0, a], [1.45, a], { foot: 4.8, top: high, coat: pale })
  wall(k, [1.45, b], [0, b], { foot: 4.8, top: high, coat: pale })
  lid(
    k,
    [
      [annexe.u, a],
      [1.45, a],
      [1.45, b],
      [annexe.u, b],
    ],
    high,
    lead
  )
}

export function paintStPhilips(k: Kit) {
  inFront(k, church, () => {
    pave(k, [-6.4, 17], [-1.7, 4.6], paving)
    pave(k, [8, 17], [-15.4, -1.7], paving)
    for (const part of [southGable, aisles, roofs, centre, spire]) later(k, () => part(k))
  })
}
