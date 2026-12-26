import type { Vec2 } from '../../geo'
import { terrain } from '../kit'
import { along as at, chapel, lane, laneShop, point, shifted, square, squareShop } from './graftonPlan'
import {
  arched,
  block,
  brown,
  concrete,
  dark,
  door,
  felt,
  fill,
  front,
  gable,
  glazing,
  louvre,
  metalRoof,
  paving,
  pink,
  red,
  section,
  sloped,
  stone,
  tiles,
  timber,
  white,
  yellow,
  type Cut,
  type Pane,
  type Site,
} from './graftonParts'
import { flat, sheet } from './homeFinish'
import { along, strip } from './wallFrame'

// The west end of the Grafton Centre on Fitzroy Street and Burleigh Street:
// the brick block with its oversailing first floor, the glass entrance of 2017,
// the café front like a chapel and the range along Burleigh Street.
const out = 0.45
const corbel = { ...pink, turn: Math.PI / 2 }

function block1983(s: Site) {
  const { k } = s
  // The first floor turns the corner of the square in a curved window.
  const bow: Vec2[] = []
  const [a, c, b] = [at(102, 29.6), point(0), at(0, 4.5)]
  for (let i = 0; i <= 6; i++) {
    const t = i / 6
    bow.push([
      (1 - t) ** 2 * a[0] + 2 * t * (1 - t) * c[0] + t * t * b[0],
      (1 - t) ** 2 * a[1] + 2 * t * (1 - t) * c[1] + t * t * b[1],
    ])
  }
  const path = [point(97), point(98), point(99), point(100), point(101), point(102), ...bow, point(1)]
  const splay: Cut[] = [
    [0, 3.55],
    [0, 3.62, pink],
    [out, 4.5, corbel],
  ]
  section(k, path, splay)
  const upper = shifted(path, out)
  const wall = (i: number, panes: Pane[] = [], more?: (w: number) => void) =>
    front(s, upper[i], upper[i + 1], { brick: pink, base: 4.5, top: 8.2, panes }, more)
  // White panels in red frames, between piers of brick.
  const panels = (n: number) => (w: number) => {
    const bay = w / n
    for (let i = 0; i < n; i++) {
      const [x0, x1] = [i * bay + 0.42, (i + 1) * bay - 0.42]
      const [low, top] = [5.05, 7.8]
      sheet(k, x0, x1, low, top, 0.02, '#eee8dc')
      for (let j = 0; j <= 3; j++) {
        k.box(x0 + ((x1 - x0) * j) / 3, (low + top) / 2, 0.05, 0.1, top - low, 0.09, red)
        k.box((x0 + x1) / 2, low + ((top - low) * j) / 3, 0.045, x1 - x0, 0.1, 0.08, red)
      }
      k.box(i * bay, 6.35, 0.06, 0.62, 3.6, 0.14, pink.tint)
    }
    k.box(w, 6.35, 0.06, 0.4, 3.6, 0.14, pink.tint)
  }
  const lights = (w: number, cols: number): Pane[] => [
    {
      x: 0.35,
      w: w - 0.7,
      low: 4.95,
      top: 7.9,
      cols,
      rows: 3,
      frame: red,
      glass: 'glass:#5b6f7c',
      sill: false,
    },
  ]
  const wide = (i: number) => Math.hypot(upper[i + 1][0] - upper[i][0], upper[i + 1][1] - upper[i][1])
  wall(0, [], panels(3))
  wall(1, [], panels(2))
  wall(2, [], panels(8))
  wall(3, lights(wide(3), 3))
  wall(4, lights(wide(4), 2))
  wall(5, [], (w) => {
    k.at(0, 0, 0, 0, () => panels(2)(w * 0.42))
    // Blank banner of the last shop.
    k.box(w - 1.3, 6.4, 0.5, 0.1, 2.6, 0.9, '#33383c')
  })
  for (let i = 6; i < 12; i++) {
    const w = wide(i)
    front(s, upper[i], upper[i + 1], { brick: pink, base: 4.5, top: 8.2 }, () => {
      sheet(k, 0, w, 5, 7.9, 0.012, 'glass:#7f97a3')
      for (const y of [5, 6.5, 7.9]) k.box(w / 2, y, 0.03, w + 0.03, 0.09, 0.09, white)
      k.box(0.02, 6.45, 0.03, 0.08, 2.9, 0.08, white)
    })
  }
  wall(12, [], (w) => k.box(2.4, 6.4, 0.5, 0.1, 2.6, 0.9, '#33383c'))

  // Shop windows behind round columns below the two corners.
  const shop = (ring: Vec2[], corner: Vec2, columns: Vec2[]) => {
    fill(k, [...ring, corner], 3.62, concrete, true)
    // Paving runs in below the first floor, over the lawn that the map leaves there.
    terrain(k, () => {
      const [a, , c, , e] = ring
      const apron = shifted([a, corner, e], 2.2)
      for (const strip of [
        [apron[0], apron[1], c, ring[1]],
        [apron[1], apron[2], ring[3], c],
      ])
        k.convexGround(strip, -0.014, 'flags:#cfc8bd')
    })
    for (let i = 0; i < ring.length - 1; i++) {
      const [p, q] = [ring[i], ring[i + 1]]
      const g = paving(s, p, q, 0.5)
      if (i === 0 || i === ring.length - 2) {
        front(s, p, q, { brick: pink, top: 3.62 })
        continue
      }
      front(s, p, q, { brick: brown, top: 3.62, panes: [] }, (w) => {
        const n = Math.max(1, Math.round(w / 1.9))
        k.box(w / 2, g + 0.12, 0.02, w, 0.36, 0.1, '#54504b')
        glazing(k, {
          x: 0.05,
          w: w - 0.1,
          low: g + 0.3,
          top: 2.9,
          cols: n,
          frame: dark,
          glass: 'glass:#53626a',
          deep: -0.03,
        })
        k.box(w / 2, 3.26, 0.06, w, 0.7, 0.12, '#3a3e41')
      })
    }
    for (const [x, z] of columns) {
      k.cyl(x, 1.55, z, 0.31, 0.31, 4.3, 'portland:#e0d0b0', 14)
      k.cyl(x, 3.68, z, 0.52, 0.31, 0.42, 'portland:#e0d0b0', 14)
    }
  }
  shop(squareShop, point(0), square.columns)
  shop(laneShop, point(101), lane.columns)

  const ground = (a: Vec2, b: Vec2, more?: (w: number, g: (x: number) => number) => void) =>
    front(s, a, b, { brick: pink, top: 3.62 }, (w) => more?.(w, (x) => paving(s, a, b, x)))
  ground(point(97), point(98), (_, g) => {
    door(k, 8, 1.8, g(8))
    louvre(k, 14, 2.6, g(14) + 0.1, 2.4)
  })
  ground(point(98), point(99), (_, g) => door(k, 5.8, 1.9, g(5.8)))
  ground(point(99), point(100), (_, g) => {
    for (const [x, w] of [
      [6, 3.2],
      [16, 3.2],
      [25, 1.3],
    ])
      door(k, x, w, g(x), 2.6)
    for (const [x, w] of [
      [38.4, 1.3],
      [41, 1.3],
      [44.2, 2.4],
    ])
      louvre(k, x, w, g(x) + 0.05, 2.5)
    // Painted rail in front of the first loading doors.
    for (const x of [28, 30, 32, 34]) k.box(x, g(x) + 0.5, 0.1, 0.06, 1, 0.06, '#b4452f')
    for (const y of [0.55, 1]) k.box(31, g(31) + y, 0.1, 6, 0.06, 0.06, '#b4452f')
  })
  ground(point(100), at(100, lane.from))
  ground(at(101, lane.to), point(102))
  ground(point(102), at(102, square.from), (_, g) => door(k, 7, 1.9, g(7)))
  ground(at(0, square.to), point(1), (w, g) => {
    glazing(k, { x: 0.3, w: w - 0.9, low: g(2) + 0.3, top: 3, cols: 2, frame: dark, deep: -0.03 })
  })

  // The end over the low range behind the flats, below the same eaves.
  front(s, [1025.7, -314.1], point(97), { brick: pink, base: 4, top: 8.2 })

  // Slate on all four sides, with a flat roof for the plant inside.
  const ring: Vec2[] = [
    point(97),
    point(98),
    point(99),
    point(100),
    point(101),
    point(102),
    point(0),
    [1025.7, -314.1],
  ]
  section(
    k,
    ring,
    [
      [out - 0.04, 8.2],
      [1.25, 8.02, flat(timber)],
      [1.25, 8.3, flat(dark)],
      [-7.6, 12.72, tiles],
      [-7.9, 12.72, flat('#6b665f')],
      [-7.9, 9.2, brown],
    ],
    true
  )
  fill(k, shifted(ring, -7.85, true), 9.22, felt)
  fill(k, [...bow, point(0)], 8.12, flat(timber), true)
  for (const [x, z, w, d, h] of [
    [970, -334, 2.4, 11, 1.6],
    [978, -333, 1.6, 9, 0.8],
    [998, -341, 4, 3, 1.1],
  ])
    block(k, x, z, w, d, 9.2, 9.2 + h, '#a7a9a7', '#b5b7b5')
}

/** Glass entrance of 2017, rising to the south, and the glazed roof of the arcade behind it. */
function arcade(s: Site) {
  const { k } = s
  const [low, high] = [9.75, 11.55]
  const bars = '#b9c3c6'
  along(k, point(1), point(2), (w) => {
    const g = paving(s, point(1), point(2), w / 2)
    const roof = (x: number) => low + ((high - low) * x) / w
    for (let i = 0; i < 4; i++) {
      const [x0, x1] = [(w * i) / 4, (w * (i + 1)) / 4]
      const tint = ['glass:#8fb4bf', 'glass:#9cc0ca', 'glass:#a6c9d2', 'glass:#94bac5'][i]
      k.tri([x0, 3.3, 0], [x1, 3.3, 0], [x1, roof(x1), 0], tint)
      k.tri([x0, 3.3, 0], [x1, roof(x1), 0], [x0, roof(x0), 0], tint)
    }
    for (let i = 0; i <= 4; i++) {
      const x = Math.min(w - 0.04, Math.max(0.04, (w * i) / 4))
      k.box(x, (3.3 + roof(x)) / 2, 0.02, 0.07, roof(x) - 3.3, 0.09, bars)
    }
    for (const y of [5.2, 7.1, 9]) k.box(w / 2, y, 0.02, w, 0.05, 0.06, bars)
    k.box(
      w / 2,
      (low + high) / 2,
      0.02,
      Math.hypot(w, high - low),
      0.14,
      0.16,
      '#6f787b',
      0,
      0,
      Math.atan2(high - low, w)
    )
    // Dark canopy on brackets over the sliding doors.
    k.box(w / 2, 3.2, 0.4, w, 0.26, 0.95, '#50585c')
    for (const x of [w * 0.25, w * 0.5, w * 0.75]) k.box(x, 3.62, 0.36, 0.07, 0.1, 0.95, '#3f4649', 0.6)
    sheet(k, 0, w, g - 0.3, 3.1, 0, 'glass:#45525a')
    k.box(w / 2, 2.55, 0.02, w, 0.12, 0.1, '#50585c')
    k.box(w / 2, g + 0.06, 0.02, w, 0.16, 0.1, '#50585c')
    for (const x of [0.06, 1.35, 2.65, 3.55, 4.45, 5.35, 6.25, 7.5, w - 0.06])
      k.box(x, (g + 2.6) / 2, 0.03, 0.09, 2.6 - g, 0.1, '#50585c')
    for (const x of [3.4, 5.2]) k.box(x, g + 1.15, 0.1, 0.03, 0.5, 0.05, '#cfd3d3')
    // Lettering of the centre itself, photographed in July 2023.
    k.sign(4.3, 6.9, 0.14, 6, 2.4, 'grafton', 'transparent', '#2fd3c4', 0, {
      font: 'Trebuchet MS,Verdana,sans-serif',
      weight: 800,
      border: false,
      height: 0.72,
    })
    k.sign(2.15, 8.45, 0.14, 1.5, 0.95, 'the', 'transparent', '#2fd3c4', 0, {
      font: 'Trebuchet MS,Verdana,sans-serif',
      weight: 800,
      border: false,
      height: 0.8,
    })
  })
  const side = chapel[0]
  // The glass runs on to the café, which stands 1.5 m behind the outline.
  along(k, point(2), side, (w) => {
    sheet(k, 0, w, -0.3, high, 0, 'glass:#8db1bb')
    for (const y of [3.3, 5.2, 7.1, 9, high - 0.05]) k.box(w / 2, y, 0.02, w, 0.06, 0.06, bars)
    for (const x of [0.05, w / 2, w - 0.05]) k.box(x, high / 2, 0.02, 0.07, high, 0.08, bars)
  })
  // The glazed roof falls to the north, where the slates of the brick block rise over it.
  const [n0, n1, s0, s1]: Vec2[] = [point(1), [1023.4, -315.2], point(2), [1023.7, -305.4]]
  sloped(
    k,
    [
      [n0[0], low, n0[1]],
      [n1[0], low, n1[1]],
      [s1[0], high, s1[1]],
      [s0[0], high, s0[1]],
    ],
    flat('#93a5aa')
  )
  for (let i = 0; i <= 16; i++) {
    const t = i / 16
    k.rod(
      n0[0] + (n1[0] - n0[0]) * t,
      low + 0.04,
      n0[1] + (n1[1] - n0[1]) * t,
      s0[0] + (s1[0] - s0[0]) * t,
      high + 0.04,
      s0[1] + (s1[1] - s0[1]) * t,
      0.05,
      '#d3d8d8',
      4
    )
  }
  front(s, [side[0], -304], [1023.7, -305.4], { brick: metalRoof, base: 7, top: high })
  front(s, s1, n1, {
    brick: metalRoof,
    base: 5,
    top: [
      [0, high],
      [9.8, low],
    ],
  })
}

/** Café with a gable of yellow brick, round arches and three lancets. */
function cafe(s: Site) {
  const { k } = s
  const g = paving(s, chapel[1], chapel[2], 3.5)
  const flank = (a: Vec2, b: Vec2) => {
    const w = Math.hypot(b[0] - a[0], b[1] - a[1])
    arched(
      s,
      a,
      b,
      yellow,
      [
        [0, 7.1],
        [w, 7.1],
      ],
      [
        { x: w / 2, w: 1.15, sill: g + 0.55, head: g + 2.75 },
        { x: w / 2, w: 0.72, sill: g + 4, head: g + 6.1, band: 0.18 },
      ],
      {},
      (l) => {
        k.box(l / 2, g + 0.2, 0.03, l, 0.5, 0.12, stone)
        k.box(l / 2, g + 0.5, 0.05, l, 0.1, 0.14, stone)
        k.box(l / 2, 7.16, -0.05, l + 0.1, 0.2, 0.42, stone)
        k.box(l / 2, 6.92, 0.03, l, 0.12, 0.12, stone)
      }
    )
  }
  flank(chapel[0], chapel[1])
  flank(chapel[2], chapel[3])
  const w = 7.1,
    m = w / 2
  arched(
    s,
    chapel[1],
    chapel[2],
    yellow,
    [
      [0, 7.1],
      [w, 7.1],
    ],
    [
      { x: m - 0.86, w: 1.42, sill: g, head: g + 4, band: 0.2 },
      { x: m + 0.86, w: 1.42, sill: g, head: g + 4, band: 0.2 },
    ],
    {},
    () => {
      // Three rings of the big arch over both doors.
      const spring = g + 3.15
      for (const [r, z, thick] of [
        [2.62, 0.1, 0.24],
        [2.3, 0.05, 0.16],
        [2.05, 0.03, 0.14],
      ])
        for (let i = 0; i < 18; i++) {
          const t = (Math.PI * (i + 0.5)) / 18
          k.box(
            m + r * Math.cos(t),
            spring + r * Math.sin(t),
            z,
            (r * Math.PI) / 18 + 0.03,
            thick,
            0.16,
            stone,
            0,
            0,
            t + Math.PI / 2
          )
        }
      for (const e of [-1, 1]) {
        k.box(m + e * 2.3, (g + spring) / 2, 0.03, 0.5, spring - g, 0.12, stone)
        k.box(m + e * 2.3, spring - 0.08, 0.08, 0.72, 0.18, 0.2, stone)
      }
      k.cyl(m, (g + spring) / 2, -0.06, 0.13, 0.13, spring - g, stone, 10)
      k.box(m, spring - 0.05, -0.05, 0.36, 0.2, 0.3, stone)
      for (const x of [m - 0.86, m + 0.86]) {
        k.box(x, g + 0.5, -0.17, 1.42, 1, 0.05, '#4c4138')
        k.box(x, g + 2.3, -0.16, 1.42, 0.1, 0.07, dark)
      }
      for (const [x0, x1] of [
        [0, m - 2.55],
        [m + 2.55, w],
      ]) {
        k.box((x0 + x1) / 2, g + 0.2, 0.03, x1 - x0, 0.5, 0.12, stone)
        k.box((x0 + x1) / 2, g + 0.5, 0.05, x1 - x0, 0.1, 0.14, stone)
      }
      k.box(m, 7.16, -0.05, w + 0.1, 0.2, 0.42, stone)
      k.box(m, 6.92, 0.03, w, 0.12, 0.12, stone)
    }
  )
  fill(k, chapel, 7.15, felt)
  // The gable stands behind the canted front.
  const [a, b] = [chapel[0], chapel[3]]
  const long = Math.hypot(b[0] - a[0], b[1] - a[1]),
    mid = long / 2
  const line: Vec2[] = [
    [0, 9.3],
    [1.3, 9.3],
    [mid, 13.55],
    [long - 1.3, 9.3],
    [long, 9.3],
  ]
  arched(
    s,
    a,
    b,
    yellow,
    line,
    [
      { x: mid - 1.02, w: 0.62, sill: 7.85, head: 10.05, band: 0.13 },
      { x: mid, w: 0.62, sill: 7.85, head: 10.55, band: 0.13 },
      { x: mid + 1.02, w: 0.62, sill: 7.85, head: 10.05, band: 0.13 },
    ],
    { base: 7 },
    () => {
      for (let i = 0; i < 16; i++) {
        const t = (Math.PI * (i + 0.5)) / 16
        k.box(
          mid + 1.72 * Math.cos(t),
          9.45 + 1.72 * Math.sin(t),
          0.04,
          (1.72 * Math.PI) / 16 + 0.03,
          0.2,
          0.14,
          stone,
          0,
          0,
          t + Math.PI / 2
        )
      }
      for (const e of [-1, 1]) k.box(mid + e * 1.72, 8.65, 0.03, 0.2, 1.6, 0.12, stone)
      k.box(mid, 7.78, 0.05, 3.7, 0.16, 0.2, stone)
      k.box(mid, 12.2, 0.01, 0.16, 0.85, 0.06, dark)
      for (let i = 1; i < line.length; i++)
        strip(
          k,
          [line[i - 1][0], line[i - 1][1] + 0.05, -0.12],
          [line[i][0], line[i][1] + 0.05, -0.12],
          0.14,
          0.48,
          stone
        )
    }
  )
  // Back of the gable and the roof behind it.
  const back: Vec2[] = [
    [0, 9.3],
    [1.3, 9.3],
    [mid, 13.55],
    [long - 1.3, 9.3],
    [long, 9.3],
  ]
  front(s, [b[0] + 0.32, b[1]], [a[0] + 0.32, a[1]], { brick: yellow, base: 7, top: back })
  const [r0, r1] = [
    [a[0] + 0.3, 12.9, (a[1] + b[1]) / 2],
    [1003.4, 12.9, -299.2],
  ] as [number, number, number][]
  sloped(k, [[b[0] + 0.3, 9.2, b[1]], [1003.8, 9.2, -292.6], r1, r0], tiles)
  sloped(k, [[1003, 9.2, -305.4], [a[0] + 0.3, 9.2, a[1]], r0, r1], tiles)
  front(s, [1003.8, -292.6], [1003, -305.4], {
    brick: pink,
    base: 4,
    top: [
      [0, 9.2],
      [6.4, 12.9],
      [12.8, 9.2],
    ],
  })
  front(s, b, [1003.8, -292.6], { brick: pink, base: 4, top: 9.2 })
}

/** Two storeys along Burleigh Street with arched shop windows. */
function burleigh(s: Site) {
  const { k } = s
  const path: Vec2[] = [chapel[3], point(6), point(7), [1021.25, -276.1], point(10)]
  const window = (x: number): Pane => ({ x: x - 0.55, w: 1.1, low: 5.55, top: 6.75, cols: 2, rows: 1 })
  const range = (a: Vec2, b: Vec2, doors: number[], lights: number[]) => {
    const w = Math.hypot(b[0] - a[0], b[1] - a[1])
    const g = paving(s, a, b, w / 2)
    arched(
      s,
      a,
      b,
      pink,
      [
        [0, 7.45],
        [w, 7.45],
      ],
      doors.map((x) => ({ x, w: 2.2, sill: g + 0.35, head: g + 3.45, band: 0.3 })),
      { panes: lights.map(window) },
      () => {
        const edges = [0, ...doors.flatMap((x) => [x - 1.4, x + 1.4]), w]
        for (let i = 0; i < edges.length; i += 2)
          k.box((edges[i] + edges[i + 1]) / 2, g + 2.32, 0.015, edges[i + 1] - edges[i], 0.16, 0.06, stone)
        k.box(w / 2, g + 0.12, 0.02, w, 0.4, 0.08, brown.tint)
        for (const x of doors) k.box(x, g + 0.3, 0.03, 2.5, 0.14, 0.2, stone)
      }
    )
  }
  range(path[0], path[1], [], [2.1])
  range(path[1], path[2], [2.6, 6.7, 10.8, 14.9, 19], [2.6, 6.7, 10.8, 14.9, 19])
  range(path[2], point(8), [3.4, 8.4, 13.4], [3.4, 8.4, 13.4, 18])
  front(s, point(8), point(9), { brick: pink, top: 7.45 })
  front(
    s,
    point(9),
    point(10),
    {
      brick: pink,
      top: 7.45,
      panes: [3, 7, 11].map((x) => ({ x, w: 1.1, low: 5.4, top: 6.6, cols: 2 })),
    },
    () => {
      door(k, 4.5, 1.9, paving(s, point(9), point(10), 4.5))
      door(k, 11, 2.6, paving(s, point(9), point(10), 11), 2.5)
    }
  )
  const roof: Cut[] = [
    [0, 7.45],
    [0.95, 7.28, flat(timber)],
    [0.95, 7.52, flat(dark)],
    [-3.95, 11.45, tiles],
    [-9.1, 6.7, tiles],
    [-9.1, 4.2, pink],
  ]
  section(k, path, roof)
  gable(k, path, [[0, 4], ...roof.slice(1, 5).map(([o, y]): Cut => [Math.min(o, 0), y])], 'last', pink, 4)
  gable(k, path, [[0, 4], ...roof.slice(1, 5).map(([o, y]): Cut => [Math.min(o, 0), y])], 'first', pink, 4)
  // The eaves run straight on over the cut corner.
  k.tri([1021.3, 7.45, -278.1], [1021.25, 7.45, -276.1], [1019.9, 7.45, -276.2], timber)
  k.tri([1021.25, 7.45, -276.1], [998.7, 7.45, -275], [1019.9, 7.45, -276.2], timber)
  k.box(1021.4, 7.4, -276, 0.7, 0.2, 0.7, timber)
}

/** Low links and yards behind Burleigh Street. */
function links(s: Site) {
  const { k } = s
  const wall = (i: number, top: number, doors: [number, number][] = []) =>
    front(s, point(i), point(i + 1), { brick: brown, top, coping: '#6f6a62' }, () => {
      for (const [x, w] of doors) door(k, x, w, paving(s, point(i), point(i + 1), x), 2.3)
    })
  wall(10, 7.3, [[4.2, 2.2]])
  wall(11, 7.3)
  wall(12, 7.3, [[4, 1.8]])
  wall(13, 7.3, [[3.4, 1]])
  wall(14, 7.3)
  wall(15, 7.3, [
    [3.2, 2.6],
    [8.4, 1.9],
  ])
}

export function graftonWest(s: Site) {
  block1983(s)
  arcade(s)
  cafe(s)
  burleigh(s)
  links(s)
}
