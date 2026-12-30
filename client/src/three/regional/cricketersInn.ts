import type { Feature, Vec2 } from '../../geo'
import { opening, panel, type Point } from '../blocks/botolphMasonry'
import type { Kit } from '../kit'
import { chimney, ridgeTiles } from './earlStreetParts'
import { both, brick, downpipe, gable, onFront, wall } from './parkerParts'
import { glazedLeaf, kiteGlass } from './kiteJoinery'
import { cricketBar } from './kiteTaprooms'
import {
  black,
  buff,
  chalk,
  coping,
  dim,
  face,
  iron,
  lamp,
  lead,
  lid,
  neck,
  pale,
  plinth,
  red,
  slates,
  tiles,
  type Light,
} from './prospectParts'
import { cricket, cricketSign, cricketTubs } from './prospectPlan'
import { slope } from './wesleyCourt'

// The Cricketers, 18 Melbourne Place, at the corner of Prospect Row.
// https://www.geograph.org.uk/photo/4913250 (31 October 2015), the bar and the gable behind it
// https://www.geograph.org.uk/photo/7651122 (3 March 2023), the bar, the door and the sign
// https://www.geograph.org.uk/photo/7527429 (28 June 2023), from Eden Street
// https://www.geograph.org.uk/photo/7874248 (28 July 2023), the long side towards the college
// The rooms and walls of the yard behind follow the 2022 height survey. Their openings are
// estimates, and so are the exact places of the lower windows in Melbourne Place.
const coat = 'render:#f2f1ed',
  green = '#1c3a30',
  sans = '"Gill Sans","Trebuchet MS",Arial,sans-serif',
  dark = '#26292a'
/** The side towards Melbourne Place leans in a little over its length. */
const side = (v: number): Vec2 => [6.35 - 0.0187 * v, -v]

/** Sash under a low segmental arch, on a black sill. */
const low = (x: number, y: number, w = 0.92, glass = kiteGlass): Light => ({
  glass,
  x,
  w,
  sill: y + 0.98,
  head: y + 2.34,
  cols: 1,
  rows: 1,
  rise: 0.11,
  ledge: dark,
})

export function cricketers(k: Kit, site: Feature) {
  onFront(k, site, cricket.edge, (_, base, grade) => {
    const y = grade(3, 0.3),
      { bar, house, splay } = cricket,
      high = y + cricket.high,
      a: Vec2 = [6.35 - splay, 0],
      b: Vec2 = [6.33, -splay]

    // The bar towards Prospect Row, with its door across the corner.
    const front: [Vec2, Vec2] = [[0, 0], a]
    face(k, ...front, base, high, coat, [low(2.25, y), low(3.85, y)])
    plinth(k, ...front, base, y + 0.42, dark)
    wall(k, ...front, (w) => {
      const x = 3.05 - w / 2
      k.box(x, y + 3.14, 0.05, 3.3, 0.5, 0.08, green)
      k.sign(x, y + 3.14, 0.093, 3.2, 0.44, 'THE CRICKETERS', green, '#e8e5da', 0, {
        font: sans,
        height: 0.6,
        weight: 700,
        border: true,
        pixelsPerMetre: 320,
      })
      for (const u of [-1.2, 0.2, 1.4]) neck(k, x + u, y + 3.38, iron, 0.4)
      // Glazed case for the menu, and a small plate below it.
      k.box(w / 2 - 0.42, y + 1.72, 0.05, 0.48, 0.74, 0.08, '#d9d8d2')
      panel(k, w / 2 - 0.42, y + 1.72, 0.093, 0.4, 0.64, '#8f9490')
      k.box(w / 2 - 0.42, y + 1.06, 0.02, 0.36, 0.2, 0.02, green)
      k.box(-w / 2 + 0.28, y + 1.7, 0.05, 0.06, 3.3, 0.06, '#d8d6cf')
    })
    const door = grade(6.3, 0.5) + 0.13
    brick(
      k,
      a,
      b,
      base,
      high,
      coat,
      [opening(0.84, 0.98, door, y + 2.62, 0.2)],
      (o) => {
        panel(k, o.x, y + 2.35, -0.14, 0.86, 0.42, 'light:#fed496', 0.95, 0.8)
        for (const s of both)
          k.box(o.x + s * 0.46, (door + y + 2.62) / 2, -0.12, 0.08, y + 2.62 - door, 0.1, '#28342e')
        for (const v of [y + 2.1, y + 2.58]) k.box(o.x, v, -0.12, 0.9, 0.08, 0.1, '#28342e')
        const tint = 'enamel:#24332c'
        glazedLeaf(k, o.x, door + 0.01, -0.15, 0.84, y + 2.06 - door, tint, 0.6, 0.85, 1)
        k.box(o.x, door + 1.36, -0.104, 0.03, 1.0, 0.012, '#24332c')
        panel(k, o.x + 0.14, door + 1.466, -0.155, 0.188, 0.265, '#e8e4d6')
        for (let j = 0; j < 4; j++)
          panel(
            k,
            o.x + 0.14,
            door + 1.553 - j * 0.049,
            -0.151,
            j === 3 ? 0.086 : 0.141,
            j ? 0.011 : 0.028,
            '#675551'
          )
        k.box(o.x, door - 0.05, 0.06, 1.2, 0.14, 0.36, 'stone:#a8a092')
      },
      coat
    )
    wall(k, a, b, (w) => {
      for (const s of both) k.box(s * (w / 2 - 0.14), y + 1.35, 0.03, 0.2, 2.7, 0.08, coat)
      k.box(0, y + 2.76, 0.06, w + 0.1, 0.12, 0.16, coat)
      k.box(0, y + 2.87, 0.11, w + 0.2, 0.1, 0.27, coat)
      lamp(k, 0.1, y + 3.12, 0.4)
      k.ball(0, y + 2.66, 0.05, 0.08, 0.08, 0.03, '#7c5a3a')
    })
    const west: [Vec2, Vec2] = [b, side(bar)]
    face(k, ...west, base, high, coat, [low(1.35, y)])
    plinth(k, ...west, base, y + 0.42, dark)
    wall(k, ...west, (w) => {
      k.box(-w / 2 + 0.42, y + 1.66, 0.04, 0.42, 1, 0.06, dark)
      panel(k, -w / 2 + 0.42, y + 1.66, 0.073, 0.32, 0.88, '#6f8d92')
    })
    face(k, [0, -bar], [0, 0], base, high, coat)
    const room: Vec2[] = [[0, 0], a, b, side(house), [0, -house]]
    lid(k, room, y + 0.105, '#a47e5d')
    lid(k, room, y + 2.805, '#e4d2af')
    k.at(0, y + 0.105, 0, 0, () => cricketBar(k))
    const deck: Vec2[] = [[0, 0], a, b, side(bar), [0, -bar]]
    lid(k, deck, high - 0.24, lead)
    for (const [p, q] of [
      front,
      [a, b],
      west,
      [
        [0, -bar],
        [0, 0],
      ],
    ] as [Vec2, Vec2][])
      coping(k, p, q, high - 0.01, coat, 0.24, 0.07)

    // The house: a gable over the bar, sashes on black sills along Melbourne Place.
    const [w0, w1] = [side(bar), side(house)],
      crown = 3.1,
      peak = y + 6.85,
      eave = { e: y + 4.95, w: y + 5.3 }
    const outlineOf = (w: number): [number, number][] => [
      [0, eave.e],
      [crown, peak],
      [w, eave.w],
    ]
    gable(k, [0, -bar], w0, high - 0.4, outlineOf(w0[0]), coat)
    k.at(0, 0, 0.012 - bar, 0, () => {
      for (const u of [2.4, 5.1]) {
        k.box(u, y + 4.02, 0, 0.84, 0.68, 0.03, chalk)
        for (const s of both) panel(k, u + s * 0.19, y + 4.02, 0.018, 0.32, 0.54, dim, 1, 0.85)
        for (const s of both) panel(k, u + s * 0.19, y + 4.02, 0.022, 0.32, 0.024, chalk)
        k.box(u, y + 3.66, 0.03, 0.94, 0.07, 0.1, chalk)
      }
    })
    const upper = [1.6, 4, 6.5, 8.9].map(
      (x): Light => ({ x, w: 0.86, sill: y + 3.55, head: y + 4.95, cols: 1, rows: 1, ledge: dark })
    )
    const sideDoor = grade(6.5, -10.2) + 0.12
    face(
      k,
      w0,
      w1,
      base,
      eave.w,
      coat,
      [...upper, low(1.7, y), low(4.1, y), low(8.8, y)],
      [{ x: 6.5, w: 0.92, floor: sideDoor, head: sideDoor + 2.32, tint: 'enamel:#22372f', light: 0.3 }]
    )
    plinth(k, w0, [side(9.45)[0], -9.45], base, y + 0.42, dark)
    plinth(k, [side(10.55)[0], -10.55], w1, base, y + 0.42, dark)
    wall(k, w0, w1, (w) => {
      // Three black awnings rolled up in their cases, lamps under the eaves and a board.
      for (const x of [1.7, 4.1, 8.8]) {
        k.box(x - w / 2, y + 2.86, 0.09, 1.7, 0.16, 0.16, dark)
        for (const s of both) k.box(x - w / 2 + s * 0.78, y + 2.75, 0.05, 0.05, 0.18, 0.08, dark)
      }
      for (const x of [0.6, 2.8, 5.3, 7.7]) neck(k, x - w / 2, y + 4.72, iron, 0.5)
      k.box(5.45 - w / 2, y + 1.7, 0.03, 0.5, 0.82, 0.04, green)
      panel(k, 5.45 - w / 2, y + 1.7, 0.053, 0.4, 0.7, '#cfcbb8')
      k.box(0, eave.w - 0.06, 0.08, w + 0.1, 0.12, 0.14, black)
    })
    face(k, [0, -house], [0, -bar], base, eave.e, coat, [
      { x: 2.4, w: 0.9, sill: y + 3.6, head: y + 4.7, cols: 2, rows: 1 },
      { x: 7.6, w: 0.9, sill: y + 3.6, head: y + 4.7, cols: 2, rows: 1 },
    ])
    // Its bare brick end shows over the low wing.
    const rear: [Vec2, Vec2] = [w1, [0, -house]]
    face(k, ...rear, base, y + 4.9, pale, [
      { x: 1.35, w: 0.95, sill: y + 3.35, head: y + 4.75, cols: 1, rows: 1, cap: pale },
    ])
    gable(
      k,
      ...rear,
      y + 4.9,
      outlineOf(w1[0])
        .map(([u, v]): [number, number] => [w1[0] - u, v])
        .reverse(),
      pale
    )
    const [n, s] = [0.14 - bar, -house - 0.14]
    const fallE = (peak - eave.e) / crown,
      fallW = (peak - eave.w) / (w0[0] - crown)
    slope(
      k,
      slates,
      [-0.16, eave.e - 0.16 * fallE + 0.03, n],
      [-0.16, eave.e - 0.16 * fallE + 0.03, s],
      [crown, peak + 0.03, s],
      [crown, peak + 0.03, n]
    )
    slope(
      k,
      slates,
      [w0[0] + 0.16, eave.w - 0.16 * fallW + 0.03, n],
      [w1[0] + 0.16, eave.w - 0.16 * fallW + 0.03, s],
      [crown, peak + 0.03, s],
      [crown, peak + 0.03, n]
    )
    k.box(crown, peak + 0.05, (n + s) / 2, 0.2, 0.09, n - s, tiles)
    chimney(k, 1.75, bar + 0.95, [0.72, 1.05], y + 5.6, y + 7.75, [red, red, buff], 'stock:#9a9c98', 0.75)
    chimney(k, 1.9, house - 0.6, [1.1, 0.6], y + 5.7, y + 7.55, [buff, red], 'stock:#9a9c98')

    // Low rooms behind, white towards Melbourne Place and brick towards the yard.
    const flat = y + 2.95,
      last: Vec2 = [5.93, -22.4]
    face(k, w1, last, base, flat, coat, [
      low(1.35, y, 0.92, dim),
      low(3.2, y, 0.92, dim),
      low(5.5, y, 0.8, dim),
      low(7.3, y, 0.8, dim),
    ])
    plinth(k, w1, last, base, y + 0.36, dark)
    wall(k, w1, last, (w) => {
      k.box(-w / 2 + 0.1, y + 1.5, 0.07, 0.09, 2.9, 0.09, '#dedcd4')
    })
    coping(k, w1, last, flat - 0.01, coat, 0.26, 0.07)
    brick(k, [0.38, -22.36], [0, -house], base, flat, pale)
    lid(k, [w1, last, [0.38, -22.36], [0, -house]], flat - 0.2, lead)
    const [l, r, near, far] = [-7.1, 0.03, -9.95, -15.72],
      step = y + 3.2,
      top = y + 4.05,
      mid = (near + far) / 2
    face(k, [0.34, far], [l, far], base, step, pale, [
      { x: 2.1, w: 0.9, sill: y + 1.1, head: y + 2.2, cols: 2, rows: 1 },
      { x: 5.5, w: 0.9, sill: y + 1.1, head: y + 2.2, cols: 2, rows: 1 },
    ])
    face(
      k,
      [l, near],
      [r, near],
      base,
      step,
      pale,
      [{ x: 2.2, w: 1.1, sill: y + 1.1, head: y + 2.2, cols: 2, rows: 1 }],
      [
        {
          x: 5,
          w: 0.92,
          floor: grade(-2.1, near + 0.3) + 0.05,
          head: y + 2.12,
          tint: 'enamel:#33463c',
          light: 0.02,
        },
      ]
    )
    gable(
      k,
      [l, far],
      [l, near],
      base,
      [
        [0, step],
        [(near - far) / 2, top],
        [near - far, step],
      ],
      pale
    )
    for (const d of both) {
      const z = d > 0 ? near + 0.12 : far - 0.12,
        drop = (top - step) * (0.12 / (near - mid))
      slope(
        k,
        slates,
        [l - 0.1, step - drop + 0.03, z],
        [r - 0.02, step - drop + 0.03, z],
        [r - 0.02, top + 0.03, mid],
        [l - 0.1, top + 0.03, mid]
      )
    }
    k.box((l + r) / 2, top + 0.05, mid, r - l, 0.09, 0.2, tiles)
    downpipe(k, 0.25, 0.02, y + 0.1, high - 0.3, '#d8d6cf')

    // The sign on its black post, then half barrels with plants along the wall.
    post(k, ...cricketSign, grade(...cricketSign))
    for (const [u, v] of cricketTubs) {
      const g = grade(u, v)
      k.cyl(u, g + 0.2, v, 0.31, 0.27, 0.42, 'matte:#7b634b', 12)
      for (const d of [0.06, 0.34]) k.cyl(u, g + d, v, 0.312, 0.302, 0.035, '#3a3532', 12)
      k.cyl(u, g + 0.4, v, 0.28, 0.28, 0.03, '#3f3226', 12)
      for (let i = 0; i < 7; i++) {
        const t = i * 2.4
        k.ball(
          u + 0.17 * Math.cos(t),
          g + 0.52 + 0.06 * (i % 3),
          v + 0.17 * Math.sin(t),
          0.14,
          0.16,
          0.14,
          ['foliage:#5e7340', 'foliage:#72854c'][i % 2]
        )
      }
    }
  })
  return true
}

function post(k: Kit, x: number, z: number, y: number) {
  k.box(x, y + 1.42, z, 0.2, 3.1, 0.2, '#1d1f20')
  k.box(x, y + 0.25, z, 0.28, 0.6, 0.28, '#1d1f20')
  const mid = y + 3.62
  // It is read from Eden Street and from Prospect Row alike.
  k.at(x, 0, z, 0.35, () => {
    k.box(0, mid, 0, 1.06, 1.34, 0.12, '#1d1f20')
    k.box(0, mid + 0.9, 0, 0.94, 0.26, 0.09, green)
    k.box(0, mid + 0.72, 0, 0.08, 0.16, 0.06, '#1d1f20')
    for (const [u, v] of [
      [-0.05, 0],
      [0.05, 0.03],
    ])
      k.ball(u, mid + 1.12 + v, 0, 0.1, 0.08, 0.06, '#a2542f')
    for (const s of both)
      k.at(0, 0, s * 0.062, s > 0 ? 0 : Math.PI, () => {
        k.sign(0, mid + 0.9, -0.014, 0.9, 0.2, 'GREENE KING', green, '#e6e0cc', 0, {
          font: sans,
          border: false,
          height: 0.55,
          pixelsPerMetre: 300,
        })
        panel(k, 0, mid, 0.002, 0.94, 1.22, green)
        panel(k, 0, mid + 0.12, 0.004, 0.74, 0.86, '#5e4a2c')
        panel(k, 0, mid - 0.2, 0.006, 0.74, 0.22, '#7c7a3d')
        k.sign(0, mid - 0.47, 0.004, 0.86, 0.17, 'THE CRICKETERS', green, '#dcc27c', 0, {
          font: 'Georgia,serif',
          border: false,
          height: 0.62,
          pixelsPerMetre: 340,
        })
        // A batsman stooping at the wicket and a second player behind him, both in white.
        const shape = (line: Vec2[], tint: string, d: number) => {
          for (let i = 2; i < line.length; i++)
            k.tri([...line[0], d] as Point, [...line[i - 1], d] as Point, [...line[i], d] as Point, tint)
        }
        const at = (u: number, v: number): Vec2 => [u, mid + v]
        shape(
          [at(0.04, -0.2), at(0.2, -0.2), at(0.21, 0.16), at(0.17, 0.3), at(0.07, 0.3), at(0.03, 0.14)],
          '#e2dccb',
          0.008
        )
        k.ball(0.12, mid + 0.36, 0.006, 0.05, 0.06, 0.006, '#b58563')
        shape(
          [
            at(-0.26, -0.24),
            at(-0.06, -0.24),
            at(-0.06, 0),
            at(-0.12, 0.14),
            at(-0.24, 0.08),
            at(-0.29, -0.08),
          ],
          '#efe9d8',
          0.01
        )
        k.ball(-0.12, mid + 0.18, 0.008, 0.05, 0.06, 0.006, '#b58563')
        shape([at(-0.02, -0.24), at(0.02, -0.24), at(-0.06, 0.02), at(-0.09, 0)], '#c9a368', 0.012)
      })
  })
}

// 17 Melbourne Place, seen from the north at the edge of the photographs of 31 October 2015 and
// 28 June 2023 above: yellow brick, a plain gable and slim windows under the eaves. The door and
// the lower windows are estimates. The survey shows a low end room in the last two metres.
export function seventeen(k: Kit, site: Feature) {
  onFront(k, site, 2, (w, base, grade) => {
    const y = grade(5, 0.3),
      long = 9.9,
      deep = 5.4,
      top = y + 5.65,
      peak = y + 6.95,
      floor = grade(1.6, 0.3) + 0.14,
      brown = 'stock:#dccda6'
    const small = (x: number, w0 = 0.62): Light => ({
      x,
      w: w0,
      sill: y + 3.75,
      head: y + 4.95,
      cols: 1,
      rows: 1,
    })
    face(
      k,
      [0, 0],
      [long, 0],
      base,
      top,
      brown,
      [
        small(4.3),
        small(6.1),
        small(7.9),
        { x: 4.3, w: 1.1, sill: y + 1, head: y + 2.25, cols: 2, rows: 1 },
        { x: 7.4, w: 1.1, sill: y + 1, head: y + 2.25, cols: 2, rows: 1 },
      ],
      [{ x: 1.6, w: 0.95, floor, head: floor + 2.1, tint: 'enamel:#3c4a45', light: 0.02 }]
    )
    face(k, [long, -deep], [0, -deep], base, top, brown, [
      { x: 2.4, w: 1, sill: y + 3.7, head: y + 4.9, cols: 2, rows: 1 },
      { x: 6.8, w: 1, sill: y + 3.7, head: y + 4.9, cols: 2, rows: 1 },
      { x: 2.4, w: 1, sill: y + 1, head: y + 2.2, cols: 2, rows: 1 },
      { x: 6.8, w: 1, sill: y + 1, head: y + 2.2, cols: 2, rows: 1 },
    ])
    const line: [number, number][] = [
      [0, top],
      [deep / 2, peak],
      [deep, top],
    ]
    gable(k, [long, 0], [long, -deep], base, line, brown)
    gable(k, [0, -deep], [0, 0], base, line, brown)
    const fall = (peak - top) / (deep / 2)
    for (const s of both) {
      const z = s > 0 ? 0.16 : -deep - 0.16
      slope(
        k,
        slates,
        [-0.1, top - fall * 0.16 + 0.03, z],
        [long + 0.1, top - fall * 0.16 + 0.03, z],
        [long + 0.1, peak + 0.03, -deep / 2],
        [-0.1, peak + 0.03, -deep / 2]
      )
    }
    ridgeTiles(k, -0.1, long + 0.1, deep / 2, peak + 0.03)
    k.box(long / 2, top - 0.05, 0.12, long, 0.11, 0.12, black)
    chimney(k, long - 0.5, deep / 2, [0.6, 0.85], y + 6.4, y + 7.7, [buff, red], brown)
    // The low room at the end.
    const e = y + 2.3
    face(k, [long, 0], [w, 0], base, e, brown)
    face(k, [w, 0], [w, -5.32], base, e, brown, [
      { x: 2.6, w: 1.1, sill: y + 1, head: y + 2, cols: 2, rows: 1 },
    ])
    face(k, [w, -5.32], [long, -5.32], base, e, brown)
    lid(
      k,
      [
        [long, 0],
        [w, 0],
        [w, -5.32],
        [long, -5.32],
      ],
      e - 0.02,
      lead
    )
    for (const [p, q] of [
      [
        [long, 0],
        [w, 0],
      ],
      [
        [w, 0],
        [w, -5.32],
      ],
      [
        [w, -5.32],
        [long, -5.32],
      ],
    ] as [Vec2, Vec2][])
      coping(k, p, q, e - 0.02, 'stone:#a69e8c', 0.26, 0.07)
  })
  return true
}
