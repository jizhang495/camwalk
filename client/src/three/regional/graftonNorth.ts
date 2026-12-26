import type { Vec2 } from '../../geo'
import { along as at, bridge, flats, flatsLong, hood, north, point, storeRing } from './graftonPlan'
import {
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
  maroon,
  paving,
  rail,
  red,
  section,
  sloped,
  tiles,
  timber,
  type Cut,
  type Pane,
  type Site,
} from './graftonParts'
import { flat } from './homeFinish'
import { along } from './wallFrame'

// The north side of the Grafton Centre: three storeys of flats reached from
// open decks, with slate over the shop doors, and the plain brown ranges in
// front of the car park. No front photograph shows the whole length, so the
// number of bays and the places of the doors are estimates.
const guard = '#4b3b34'

function deckFlats(s: Site) {
  const { k } = s
  const { from, to, bays, hoods, reach } = flats
  const inset = 1.6
  const bay = flatsLong / bays
  const ground = paving(s, from, to, flatsLong / 2)
  front(s, from, to, { brick: brown, top: 3.15 }, () => {
    for (let i = 0; i < bays; i++) {
      const x = i * bay
      const g = paving(s, from, to, x + 2)
      door(k, x + 1.5, i % 3 === 1 ? 1.8 : 0.95, g, 2.1)
      if (i % 2) louvre(k, x + 3.7, 1, g + 0.6, 1.3, '#4c3a33')
      else
        glazing(k, {
          x: x + 3.2,
          w: 1,
          low: g + 1.1,
          top: g + 2.2,
          cols: 1,
          rows: 1,
          frame: '#54443a',
          deep: -0.03,
        })
    }
  })
  // The back wall of both decks.
  const [p, q] = [from, to].map((v): Vec2 => {
    const [dx, dz] = [(to[0] - from[0]) / flatsLong, (to[1] - from[1]) / flatsLong]
    return [v[0] + dz * inset, v[1] - dx * inset]
  })
  front(s, p, q, { brick: brown, base: 3, top: 9.9 }, () => {
    for (let i = 0; i < bays; i++)
      for (const y of [3.36, 6.56]) {
        const x = i * bay
        k.box(x + 1.2, y + 1.04, 0.02, 0.95, 2.08, 0.07, i % 2 ? maroon : '#3b4650')
        glazing(k, {
          x: x + 2.1,
          w: 1.5,
          low: y + 1,
          top: y + 2.1,
          cols: 2,
          rows: 1,
          frame: '#dfddd6',
          deep: -0.03,
        })
        k.box(x + 4.5, y + 1.9, 0.02, 0.6, 0.5, 0.06, '#3b4147')
      }
  })
  along(k, from, to, (w) => {
    for (const y of [3.2, 6.4]) {
      k.box(w / 2, y, -inset / 2, w + 0.1, 0.3, inset + 0.1, '#b9ad96')
      k.box(w / 2, y + 0.66, -0.02, w, 0.92, 0.07, guard)
      k.box(w / 2, y + 1.16, 0, w + 0.06, 0.07, 0.13, '#2f2724')
      for (let i = 0; i <= bays * 2; i++)
        k.box(Math.min(w - 0.03, Math.max(0.03, (i * bay) / 2)), y + 0.66, 0.04, 0.06, 1, 0.06, '#2f2724')
    }
    for (let i = 0; i <= bays; i++)
      k.cyl(Math.min(w - 0.2, Math.max(0.2, i * bay)), 6.55, -0.28, 0.17, 0.17, 6.7, '#c9bda5', 10)
    // Slate roofs over the doors, with pale cheeks, on black posts.
    for (const x of hoods) {
      const [l, r] = [x, x + flats.hood]
      const [low, high] = [2.5, 4.55]
      sloped(
        k,
        [
          [l - 0.1, low, reach + 0.25],
          [r + 0.1, low, reach + 0.25],
          [r + 0.1, high, 0.05],
          [l - 0.1, high, 0.05],
        ],
        tiles
      )
      for (const [e, o] of [
        [l, -1],
        [r, 1],
      ]) {
        const [a, b, c] = [
          [e, low - 0.05, reach],
          [e, low - 0.05, 0],
          [e, high - 0.15, 0],
        ] as [number, number, number][]
        if (o < 0) k.tri(b, a, c, '#d3bf9e')
        else k.tri(a, b, c, '#d3bf9e')
        // Inside of the cheek, a board's width behind its face
        const [p, q, r] = [a, b, c].map(([x, y, z]): typeof a => [x - o * 0.03, y, z])
        if (o < 0) k.tri(p, q, r, '#8b7d68')
        else k.tri(q, p, r, '#8b7d68')
      }
      k.box((l + r) / 2, low - 0.03, reach + 0.14, r - l + 0.2, 0.14, 0.1, dark)
      for (const e of [l + 0.12, r - 0.12])
        k.box(e, (low + ground - 0.2) / 2, reach - 0.12, 0.13, low - ground + 0.2, 0.13, '#1d1e1f')
    }
  })
  // Hipped roof over the whole range.
  const wide = 12.3
  const deepen = (v: Vec2): Vec2 => {
    const [dx, dz] = [(to[0] - from[0]) / flatsLong, (to[1] - from[1]) / flatsLong]
    return [v[0] + dz * wide, v[1] - dx * wide]
  }
  const ring = [from, to, deepen(to), deepen(from)]
  section(
    k,
    ring,
    [
      [-0.9, 9.95],
      [1.05, 9.62, flat(timber)],
      [1.05, 9.88, flat(dark)],
      [-6.14, 13.1, tiles],
    ],
    true
  )
  fill(k, ring, 9.9, flat(timber), true)
  // Ends and back.
  front(s, ring[1], ring[2], { brick: brown, top: 9.9 }, (w) => {
    // Stair in a frame of red metal at the corner.
    glazing(
      k,
      { x: 0.15, w: 3, low: 3, top: 9.6, cols: 2, rows: 6, frame: red, glass: 'glass:#8ea0a4', deep: -0.12 },
      0.11
    )
    k.box(1.65, 1.5, 0.12, 0.16, 3, 0.16, '#c9bda5')
    for (let i = 0; i < 7; i++) k.box(2.9 - i * 0.36, ground + 0.25 + i * 0.36, 0.3, 0.38, 0.08, 0.5, '#6a4038')
    door(k, 5.6, 1, paving(s, ring[1], ring[2], 5.6))
    for (const y of [4.6, 7.6]) glazing(k, { x: 5.2, w: 0.9, low: y, top: y + 1, deep: -0.03 })
    void w
  })
  front(s, ring[2], ring[3], { brick: brown, base: 7, top: 9.9 }, () => {
    for (let i = 0; i < 12; i++)
      glazing(k, { x: 2.5 + i * 5.3, w: 1.6, low: 8, top: 9.2, cols: 2, deep: -0.03 })
  })
  front(s, ring[3], ring[0], { brick: brown, top: 9.9 })

  // The middle stair stands forward of the decks.
  const stair: Vec2[] = [point(78), point(79), point(80), [1086.95, -344.05]]
  front(s, stair[0], stair[1], { brick: brown, top: 9.9 })
  front(s, stair[1], stair[2], { brick: brown, top: 9.9 }, (w) => {
    glazing(
      k,
      {
        x: 0.5,
        w: w - 1,
        low: 2.9,
        top: 9.5,
        cols: 3,
        rows: 6,
        frame: red,
        glass: 'glass:#8ea0a4',
        deep: -0.12,
      },
      0.11
    )
    door(k, w / 2, 1.8, paving(s, stair[1], stair[2], w / 2))
  })
  front(s, stair[2], stair[3], { brick: brown, top: 9.9 })
  const eaves = 9.88
  const [x0, x1] = [stair[2][0] - 0.8, stair[0][0] + 0.8]
  const mid = (x0 + x1) / 2
  const [z0, z1] = [-348.6, -340]
  k.box(mid, 9.75, -346.1, x1 - x0, 0.24, 5, timber)
  sloped(
    k,
    [
      [x1, eaves, z1],
      [x1, eaves, z0],
      [mid, 11.6, z0 + 2.4],
      [mid, 11.6, z1],
    ],
    tiles
  )
  sloped(
    k,
    [
      [x0, eaves, z0],
      [x0, eaves, z1],
      [mid, 11.6, z1],
      [mid, 11.6, z0 + 2.4],
    ],
    tiles
  )
  sloped(
    k,
    [
      [x1, eaves, z0],
      [x0, eaves, z0],
      [mid, 11.6, z0 + 2.4],
    ],
    tiles
  )
}

/** Low brick store for bins and cycles beside the lane, under slates that fall both ways. */
function enclosure(s: Site) {
  const { k } = s
  const n = storeRing.length
  storeRing.forEach((a, i) =>
    front(s, a, storeRing[(i + 1) % n], { brick: brown, top: 2.15 }, (w) => {
      if (i === 3) door(k, w / 2, 1.8, paving(s, a, storeRing[i + 1], w / 2), 1.95, '#4d3a33')
    })
  )
  const profile: Cut[] = [
    [0, 2.15],
    [0.3, 2.08, flat(timber)],
    [0.3, 2.22, flat(dark)],
    [-1.3, 3.15, tiles],
    [-1.35, 3.1, tiles],
    [-1.35, 0, brown],
  ]
  section(k, storeRing, profile, true)
  fill(k, storeRing, 0.12, flat('#77736b'))
}

/** Footbridge from the first floor of the flats over the lane, under glass in a red frame, and its stair. */
function footbridge(s: Site) {
  const { k } = s
  const { west, east, front: from, back, deck, foot, stair } = bridge
  const [mid, wide, z, long] = [(west + east) / 2, east - west, (from + back) / 2, from - back]
  k.box(mid, deck - 0.15, z, wide, 0.3, long, '#b9ad96')
  // Parapets. The west side is open at the stair.
  const side = (x: number, a: number, b: number) => {
    k.box(x, deck + 0.51, (a + b) / 2, 0.07, 0.92, Math.abs(a - b), guard)
    k.box(x, deck + 1.01, (a + b) / 2, 0.13, 0.07, Math.abs(a - b), '#2f2724')
  }
  side(east, from, back)
  side(west, from, stair[0])
  k.box(mid, deck + 0.51, back, wide, 0.92, 0.07, guard)
  k.box(mid, deck + 1.01, back, wide, 0.07, 0.13, '#2f2724')
  for (const x of [west + 0.06, east - 0.06]) {
    for (let i = 0; i <= 3; i++) k.box(x, deck + 1.2, from - 0.3 - (i * (long - 0.4)) / 3, 0.1, 2.4, 0.1, red)
    k.box(x, deck / 2 - 0.2, back + 0.1, 0.2, deck + 0.2, 0.2, red)
    k.box(x, deck + 2.4, z, 0.1, 0.1, long, red)
  }
  // Pitched roof of glass
  const rise = 0.7,
    pitch = Math.atan2(rise, wide / 2),
    run = Math.hypot(rise, wide / 2)
  for (const o of [-1, 1]) {
    k.box(mid + (o * wide) / 4, deck + 2.44 + rise / 2, z, run, 0.03, long, 'glass:#a4b8bd', 0, 0, -o * pitch)
    for (let i = 0; i <= 5; i++)
      k.box(
        mid + (o * wide) / 4,
        deck + 2.47 + rise / 2,
        from - (i * long) / 5,
        run,
        0.06,
        0.06,
        red,
        0,
        0,
        -o * pitch
      )
  }
  k.box(mid, deck + 2.5 + rise, z, 0.1, 0.08, long, red)
  // Warning of the headroom on both faces
  for (const [x, o] of [
    [west, -1],
    [east, 1],
  ]) {
    // prettier-ignore
    k.box(x + o * 0.03, deck - 0.2, -347, 0.05, 0.44, 3, '#dfb02d')
    for (const e of [-1.38, -1.1, 1.1, 1.38])
      k.box(x + o * 0.058, deck - 0.2, -347 + e, 0.012, 0.44, 0.14, '#1d1d1c', 0.5)
  }
  // Stair along the wall of the store, with red rails and a sloping roof of glass
  const steps = 19,
    going = (west - foot) / steps,
    slant = Math.atan2(deck, west - foot),
    slope = Math.hypot(deck, west - foot),
    [near, far] = stair,
    [x, deep] = [(west + foot) / 2, near - far]
  for (let i = 0; i < steps; i++)
    k.box(
      foot + (i + 0.5) * going,
      ((i + 0.6) * deck) / steps,
      (near + far) / 2,
      going + 0.03,
      0.07,
      deep,
      '#a49d90'
    )
  for (const side of [near - 0.03, far + 0.03]) {
    k.box(x, deck / 2 - 0.08, side, slope, 0.28, 0.06, red, 0, 0, slant)
    for (const up of [0.55, 1.05]) k.box(x, deck / 2 + up, side, slope, 0.05, 0.05, red, 0, 0, slant)
    for (let i = 0; i <= 5; i++) {
      const t = 0.02 + (i / 5) * 0.94
      const tall = i % 5 ? 1.05 : 2.3
      k.box(foot + t * (west - foot), t * deck + tall / 2, side, 0.06, tall, 0.06, red)
    }
  }
  k.box(x, deck / 2 + 2.35, (near + far) / 2, slope, 0.03, deep + 0.2, 'glass:#a4b8bd', 0, 0, slant)
  for (const side of [near, far]) k.box(x, deck / 2 + 2.38, side, slope, 0.07, 0.07, red, 0, 0, slant)
}

/** Side entrance under a steep slate roof with skylights. */
function sideDoor(s: Site) {
  const { k } = s
  const [a, m, b] = [point(96), at(96, 6.6), point(97)]
  const low: Cut[] = [
    [0, 2.75],
    [0.45, 2.75, flat(timber)],
    [0.45, 2.92, flat(dark)],
    [-2.5, 7.55, tiles],
    [-2.9, 7.6, felt],
  ]
  const high: Cut[] = [
    [0, 4.7],
    [0.12, 4.7, flat(dark)],
    [0.12, 4.85, flat(dark)],
    [-2.5, 7.55, tiles],
    [-2.9, 7.6, felt],
  ]
  front(s, a, m, { brick: brown, top: 2.9 }, (w) => {
    k.box(w / 2, 1.3, 0.05, w - 1.2, 2.1, 0.08, '#2f2a27')
    for (const x of [0.2, w - 0.2]) k.box(x, 1.3, 0.3, 0.16, 2.9, 0.16, '#1d1e1f')
  })
  section(k, [a, m], low)
  gable(
    k,
    [a, m],
    [
      [0, 2],
      [0.4, 2.8],
      [-2.5, 7.45],
    ],
    'last',
    concrete,
    2.6
  )
  gable(
    k,
    [a, m],
    [
      [0, 2],
      [0.4, 2.8],
      [-2.5, 7.45],
    ],
    'first',
    brown,
    2.6
  )
  front(s, m, b, { brick: brown, top: 4.75 }, () => {
    const g = paving(s, m, b, 3)
    glazing(k, {
      x: 1,
      w: 4.6,
      low: g,
      top: 2.7,
      cols: 5,
      rows: 2,
      frame: '#51606a',
      glass: 'glass:#5e6f78',
      deep: -0.05,
    })
    // Blank board over the side entrance.
    k.box(3.3, 3.35, 0.08, 3.4, 0.95, 0.14, '#33434e')
    door(k, 7.6, 1.6, g, 2.3)
    door(k, 10.4, 1.1, g, 2.2, '#dcdcd6')
    k.box(9, 3.2, 0.03, 0.4, 0.4, 0.05, red)
  })
  section(k, [m, b], high)
  along(k, a, b, (w) => {
    for (let i = 0; i < 5; i++) {
      const x = 1.9 + i * 3.6
      k.at(x, 6.25, i < 2 ? -1.56 : -1.35, 0, () => {
        const tilt = i < 2 ? -0.567 : -0.774
        k.box(0, 0, 0.05, 0.95, 1.15, 0.08, '#4b5054', tilt)
        k.box(0, 0.02, 0.1, 0.78, 0.96, 0.02, 'glass:#a5b6bf', tilt)
      })
    }
    k.at(0, 0, -2.75, 0, () => rail(k, w, 7.6, 0, 0.95, '#6f7679', 2.4))
  })
}

/** Lower shops towards Napier Street, and the brown service ranges beside the Tea House. */
function ranges(s: Site) {
  const { k } = s
  // Shops with a covered way.
  const lower: Cut[] = [
    [0, 3.05],
    [0.4, 3.05, flat(timber)],
    [0.4, 3.22, flat(dark)],
    [-3.2, 5.85, tiles],
    [-3.6, 5.9, felt],
  ]
  const [a, m, b] = [point(75), at(75, 10.2), point(76)]
  front(s, a, m, { brick: brown, top: 3.2 }, (w) => {
    const g = paving(s, a, m, 5)
    for (const x of [1.6, 5, 8.4]) {
      door(k, x, 1.8, g, 2.2)
      k.box(x + 1.5, 1.5, 0.32, 0.15, 3.2, 0.15, '#1d1e1f')
    }
    void w
  })
  section(k, [a, m], lower)
  front(s, m, b, { brick: brown, top: 6.9, panes: [{ x: 2, w: 1, low: 4.6, top: 5.8 }] }, () => {
    door(k, 2.2, 1.9, paving(s, m, b, 2.2))
    louvre(k, 4.6, 1.3, paving(s, m, b, 4.6) + 0.4, 1.8, '#4c3a33')
  })
  const upper: Cut[] = [
    [0, 6.85],
    [0.12, 6.85, flat(dark)],
    [0.12, 7.05, flat(dark)],
    [-2.6, 8.75, tiles],
    [-3, 8.75, felt],
  ]
  section(k, [m, b], upper)
  front(s, at(75, 10.2, -7), m, { brick: brown, base: 3, top: 6.9 })
  gable(
    k,
    [m, b],
    [
      [0, 6],
      [0, 7.1],
      [-2.6, 8.73],
      [-6, 8.73],
    ],
    'first',
    brown,
    5
  )
  gable(
    k,
    [m, b],
    [
      [0, 6],
      [0, 7.1],
      [-2.6, 8.73],
      [-6, 8.73],
    ],
    'last',
    brown,
    5
  )
  front(s, point(76), point(77), { brick: brown, top: 6.9 }, () =>
    door(k, 3.4, 1, paving(s, point(76), point(77), 3.4))
  )

  // Tall brick end with one corner cut to the slope of its roof.
  const w74 = Math.hypot(point(75)[0] - point(74)[0], point(75)[1] - point(74)[1])
  front(
    s,
    point(74),
    point(75),
    {
      brick: brown,
      top: [
        [0, 6.7],
        [3.9, 10.45],
        [w74, 10.45],
      ],
      panes: [{ x: 5.4, w: 1, low: 6.3, top: 7.3, cols: 1, rows: 1 }],
      coping: '#8b7763',
    },
    () => {
      const g = paving(s, point(74), point(75), 11)
      door(k, 11.6, 1.8, g, 2.3)
      door(k, 5, 1, g, 2.2)
    }
  )
  front(s, point(73), point(74), { brick: brown, top: 6.7 }, () => {
    const g = paving(s, point(73), point(74), 4)
    door(k, 3, 2.4, g, 2.5)
    door(k, 7.2, 1, g)
  })
  section(
    k,
    [point(73), point(74)],
    [
      [0, 6.62],
      [0.2, 6.62, flat(timber)],
      [0.2, 6.8, flat(dark)],
      [-3.9, 10.45, tiles],
    ]
  )
  front(s, point(72), point(73), { brick: brown, top: 10.4 })

  // Lift tower, and a slated porch at its foot.
  const tower: Vec2[] = [[1146.1, -370.9], point(72), [1134.75, -365.6], [1146.4, -366.4]]
  tower.forEach((p, i) =>
    front(
      s,
      p,
      tower[(i + 1) % 4],
      { brick: brown, top: 15.3, base: i ? 6 : undefined, coping: '#4a4643' },
      () => {
        if (i) return
        k.box(3, 13.9, 0.03, 2.4, 1.2, 0.06, '#3a3230')
      }
    )
  )
  fill(k, tower, 15.25, felt)
  front(s, hood[0], hood[1], { brick: brown, top: 3.1 }, () => {
    const g = paving(s, hood[0], hood[1], 2.4)
    glazing(k, { x: 1.2, w: 2.4, low: g, top: 2.6, cols: 2, rows: 2, frame: '#e2e2dd', deep: -0.03 })
  })
  front(s, hood[1], hood[2], {
    brick: brown,
    top: [
      [0, 3.1],
      [3.3, 5.3],
    ],
  })
  sloped(
    k,
    [
      [hood[0][0], 3, hood[0][1] - 0.35],
      [hood[1][0] - 0.2, 3, hood[1][1] - 0.35],
      [hood[2][0] - 0.2, 5.45, hood[2][1]],
      [hood[0][0], 5.45, -370.85],
    ],
    tiles
  )

  // Brown range beside the Tea House, with a rail on its roof.
  const window = (x: number): Pane => ({ x, w: 0.8, low: 6.05, top: 7.05, cols: 1, rows: 2 })
  const pair = (x: number, g: number) => {
    door(k, x, 1.9, g, 2.35)
    k.box(x, g + 2.65, 0.05, 2.2, 0.1, 0.1, '#6f5a48')
  }
  front(
    s,
    point(69),
    point(70),
    { brick: brown, top: 8.3, panes: [3, 6].map(window), coping: '#8b7763' },
    (w) => {
      const g = paving(s, point(69), point(70), 8)
      pair(3.4, g)
      pair(7, g)
      door(k, 13, 2.6, g, 2.6, '#5d5b58')
      k.at(0, 0, -0.35, 0, () => rail(k, w, 8.35, 0, 0.9))
    }
  )
  front(s, point(70), [1146.1, -370.9], { brick: brown, top: 8.3, coping: '#8b7763' })
  const { east, west } = north
  const long = Math.hypot(west[0] - east[0], west[1] - east[1])
  const on = (x: number, inward = 0): Vec2 => {
    const [dx, dz] = [(west[0] - east[0]) / long, (west[1] - east[1]) / long]
    return [east[0] + dx * x + dz * inward, east[1] + dz * x - dx * inward]
  }
  const porch: Cut[] = [
    [0, 3.3],
    [0.3, 3.3, flat(timber)],
    [0.3, 3.46, flat(dark)],
    [-3.4, 6.1, tiles],
  ]
  front(s, on(0), on(3.6), { brick: brown, top: 3.4 }, () => k.box(1.8, 1.4, 0.03, 2.8, 2.3, 0.06, '#5d302b'))
  section(k, [on(0), on(3.6)], porch)
  front(
    s,
    on(3.6),
    on(21.6),
    { brick: brown, top: 8.3, panes: [1, 3.9, 6.8, 9.7, 12.6, 15.5].map(window), coping: '#8b7763' },
    (w) => {
      const g = paving(s, on(3.6), on(21.6), 9)
      pair(3.6, g)
      door(k, 9, 1, g)
      door(k, 14.6, 3, g, 2.7)
      k.box(w / 2, 3.45, 0.02, w, 0.1, 0.05, '#7f634a')
      k.at(0, 0, -0.35, 0, () => rail(k, w, 8.35, 0, 0.9))
      for (const x of [2.4, 12]) k.box(x, 4.2, 0.12, 0.3, 0.45, 0.24, '#3c3f41')
    }
  )
  front(s, on(3.6, 3.4), on(3.6), { brick: brown, base: 3, top: 8.3 })
  front(s, on(21.6), on(21.6, 3.4), { brick: brown, base: 3, top: 8.3 })
  const lean: Cut[] = [
    [0, 3.95],
    [0.4, 3.95, flat(timber)],
    [0.4, 4.12, flat(dark)],
    [-3.5, 8.2, tiles],
  ]
  front(s, on(21.6), west, { brick: brown, top: 4.1 }, () => {
    const g = paving(s, on(21.6), west, 10)
    door(k, 3, 2.6, g, 2.6)
    glazing(k, {
      x: 9,
      w: 3.4,
      low: g,
      top: 2.75,
      cols: 4,
      rows: 2,
      frame: '#51606a',
      glass: 'glass:#5e6f78',
      deep: -0.05,
    })
    k.box(10.7, 3.35, 0.12, 3.6, 1, 0.16, '#33434e')
    door(k, 16, 1.9, g, 2.3)
  })
  section(k, [on(21.6), west], lean)
  front(s, on(41.3, 3.6), west, { brick: brown, base: 3, top: 8.3 })
  fill(
    k,
    [
      ...[on(3.6, 0.2), on(21.6, 0.2), on(21.6, 3.3)],
      on(41.2, 3.4),
      point(69),
      point(70),
      [1146.1, -370.9],
      [1146.3, -366.6],
      on(3.6, 3.4),
    ],
    8.22,
    felt
  )
  block(k, 1178.5, -371.6, 3.2, 2.2, 8.2, 9.4, brown.tint)
}

export function graftonNorth(s: Site) {
  deckFlats(s)
  enclosure(s)
  footbridge(s)
  sideDoor(s)
  ranges(s)
}
