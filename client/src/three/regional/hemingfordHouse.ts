import type { Feature, Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { foliage } from '../plants'
import { downpipe, ground, plane, side, type Item } from './catharineParts'
import { climber, creeper } from './defrevilleParts'
import { eavesBoard, lights, onEdge, onFront, ridge, sash, sill, stack, verge, type Site } from './gwydirParts'
import { house } from './hemingfordPlan'
import { coat, dim, face, flat, panel, shaded, sheet, type Coat, type Point } from './homeFinish'
import { at, P } from './rossParts'

// 119 Hemingford Road: a detached house of yellow brick under brown tiles, with an oriel over a bay
// and a slate hood between them. The sources are in blocks/w134025094.ts.

const brick = coat('gault:#ae9d72'),
  flank = coat('gault:#8b7c5c'),
  tiles = coat('tile:#5b4a3f'),
  slate = coat('slate:#62666c'),
  red = coat('brick:#80574a')
const cream = '#ebdfc3',
  green = '#4f7466',
  stone = '#e6e2d6'
const W = 4.81,
  deep = 8.1,
  far = 12.4,
  wing = 1.35,
  eaves = 6.1,
  top = 8,
  mid = deep / 2,
  rise = (top - eaves) / mid
const front: [number, Coat][] = [[99, brick]],
  sides: [number, Coat][] = [[99, flank]]

export function paintHouse119(k: Kit, site: Feature) {
  onFront(k, site, 2, (s) => {
    walls(k, s)
    roofs(k, s)
    oriel(k)
    hood(k)
    bay(k, s)
    climbers(k, s)
    frontGarden(k, s)
  })
}

/** White casement of the back rooms. */
const casement = (x: number, w: number, low: number, head: number, parts = 2): Item => ({
  from: x - w / 2,
  to: x + w / 2,
  low,
  top: head,
  paint: (k, o) => {
    lights(k, o, { frame: '#eceae3', parts })
    sill(k, o, stone)
  },
})

function walls(k: Kit, s: Site) {
  side(k, s, [0, 0], [W, 0], { tops: eaves, bands: front, items: [frontDoor] }, () => {
    // Painted slab over the door, wider than it.
    k.box(4.3, 3.06, 0.012, 0.92, 0.36, 0.07, '#efece4')
    k.box(4.3, 3.26, 0.03, 0.98, 0.05, 0.1, '#dcd8cd')
    k.box(4.42, 5.72, 0.07, 0.26, 0.26, 0.12, '#e7c53d', 0, 0, Math.PI / 4)
    sheet(k, 4.34, 4.5, 5.66, 5.78, 0.135, '#2f4f8f')
    k.box(3.42, 0.86, 0.1, 0.42, 0.56, 0.2, '#e9e7e0')
    downpipe(k, 0.12, 0.02, eaves - 0.35, 0.09, green, 0.045)
    k.rod(0.12, eaves - 0.36, 0.09, 0.12, eaves - 0.2, 0.2, 0.045, green, 7)
    // Outlet from the gutter of the hood.
    k.rod(0.14, 2.35, 0.1, 0.36, 2.55, 0.3, 0.035, dim(green, 0.8), 6)
  })
  // North side along the drive of No. 121.
  side(
    k,
    s,
    [W, 0],
    [W, -far],
    {
      tops: [
        [0, eaves],
        [mid, top],
        [mid + (top - 6.4) / rise, 6.4],
        [far, 6.4],
      ],
      bands: sides,
      items: [casement(9.6, 0.8, 1.3, 2.35), casement(10.8, 0.62, 4.2, 5.3, 1)],
    },
    () => {
      verge(
        k,
        [
          [-0.16, eaves - 0.16 * rise + 0.03],
          [mid, top + 0.03],
          [mid + (top - 6.4) / rise, 6.43],
        ],
        0.06,
        '#4c4038',
        0.09,
        0.1
      )
      k.box(2.6, 4.5, 0.08, 0.1, 0.12, 0.16, '#d8d9d6')
      downpipe(k, 8.25, 0.05, 6.1, 0.07, '#3b3d3c')
    }
  )
  // Back of the wing, its long side to the south, and the back and the south gable of the house.
  side(
    k,
    s,
    [W, -far],
    [wing, -far],
    {
      tops: [
        [0, 6.4],
        [W - wing, 5],
      ],
      bands: sides,
      items: [casement(1.6, 1.3, 3.5, 4.6)],
    },
    (w) => {
      verge(
        k,
        [
          [0, 6.44],
          [w, 5.04],
        ],
        0.06,
        '#4c4038',
        0.12,
        0.1
      )
    }
  )
  side(k, s, [wing, -far], [wing, -deep], {
    tops: 5,
    bands: sides,
    items: [casement(1.1, 1.1, 0.95, 2.2), casement(3.2, 1, 3.4, 4.5)],
  })
  // Above the slope of the wing.
  side(k, s, [W, -deep], [wing, -deep], { tops: eaves, bands: sides, base: 4.9 })
  side(k, s, [wing, -deep], [0, -deep], {
    tops: eaves,
    bands: sides,
    items: [
      {
        from: 0.25,
        to: 1.1,
        low: 1,
        top: 2.4,
        paint: (g, o) => {
          sash(g, o)
          sill(g, o, stone)
        },
      },
    ],
  })
  side(
    k,
    s,
    [0, -deep],
    [0, 0],
    {
      tops: [
        [0, eaves],
        [mid, top],
        [deep, eaves],
      ],
      bands: sides,
    },
    () =>
      verge(
        k,
        [
          [0, eaves + 0.03],
          [mid, top + 0.03],
          [deep + 0.16, eaves - 0.16 * rise + 0.03],
        ],
        0.06,
        '#4c4038',
        0.09,
        0.1
      )
  )
}

/** Cream door: a half-round fan over nine small panes, two panels below them and dark glass above. */
const frontDoor: Item = {
  from: 3.86,
  to: 4.7,
  low: 0.14,
  top: 2.87,
  deep: 0.12,
  lining: '#cdbf9c',
  paint: (k, { x, w, low, top: head, deep: d }) => {
    const z = -d,
      dark = '#262b30',
      leaf = 2.5,
      lit = '#f4ead2'
    sheet(k, x - w / 2, x + w / 2, leaf, head, z + 0.012, 'glass:#232a31')
    for (const t of [-1, 1])
      k.box(x + t * (w / 2 - 0.03), (low + head) / 2, z + 0.05, 0.06, head - low, 0.1, cream)
    k.box(x, leaf + 0.03, z + 0.05, w - 0.12, 0.07, 0.1, cream)
    k.box(x, head - 0.02, z + 0.05, w - 0.12, 0.04, 0.1, cream)
    const half = w / 2 - 0.07
    k.box(x, (low + leaf) / 2, z + 0.02, 2 * half, leaf - low, 0.045, cream)
    // Panes: three columns of three with a fan above.
    const [l, r, foot, spring] = [x - half + 0.09, x + half - 0.09, 1.2, 1.98],
      Z = z + 0.046,
      R = (r - l) / 2
    sheet(k, l, r, foot, spring, Z, 'glass:' + dark)
    const n = 10
    for (let i = 0; i < n; i++) {
      const [a, b] = [(Math.PI * i) / n, (Math.PI * (i + 1)) / n]
      k.tri(
        [x, spring + 0.03, Z],
        [x + R * Math.cos(a), spring + 0.03 + R * Math.sin(a), Z],
        [x + R * Math.cos(b), spring + 0.03 + R * Math.sin(b), Z],
        'glass:' + dark
      )
    }
    for (let i = 1; i < 3; i++) {
      k.box(l + ((r - l) * i) / 3, (foot + spring) / 2, Z + 0.008, 0.026, spring - foot, 0.016, lit)
      k.box(x, foot + ((spring - foot) * i) / 3, Z + 0.008, r - l, 0.026, 0.016, lit)
    }
    k.box(x, spring + 0.015, Z + 0.008, r - l, 0.04, 0.018, lit)
    for (const a of [0.25, 0.5, 0.75]) {
      const [c, q] = [Math.cos(Math.PI * a), Math.sin(Math.PI * a)]
      k.rod(
        x + 0.09 * c,
        spring + 0.03 + 0.09 * q,
        Z + 0.008,
        x + R * c,
        spring + 0.03 + R * q,
        Z + 0.008,
        0.012,
        lit,
        4
      )
    }
    // Hub of the fan with the number.
    k.cyl(x, spring + 0.05, Z + 0.012, 0.1, 0.1, 0.02, lit, 14, Math.PI / 2)
    k.sign(x, spring + 0.05, Z + 0.028, 0.13, 0.075, '119', lit, '#3a3a38')
    for (const t of [-1, 1]) {
      const c = x + (t * half) / 2
      sheet(k, c - half / 2 + 0.05, c + half / 2 - 0.05, low + 0.16, foot - 0.14, Z, dim(cream, 0.72))
      sheet(k, c - half / 2 + 0.065, c + half / 2 - 0.06, low + 0.17, foot - 0.16, Z + 0.004, cream)
    }
    k.box(x - half + 0.06, 1.1, z + 0.07, 0.04, 0.12, 0.05, '#b89b58')
    k.box(x, low - 0.09, 0.04, w + 0.14, 0.18, 0.34, '#8d5a46')
  },
}

function roofs(k: Kit, s: Site) {
  const r = (n: number) => eaves + rise * n,
    lap = 0.1
  // The front slope runs on over the oriel.
  const out = 0.16,
    [l, q] = [oriel1.l - 0.1, oriel1.r + 0.1],
    f = -(oriel1.out + 0.14)
  plane(
    k,
    s,
    tiles,
    eaves,
    at([-lap, -out], r(-out)),
    at([W + lap, -out], r(-out)),
    at([W + lap, mid], top),
    at([-lap, mid], top)
  )
  plane(
    k,
    s,
    tiles,
    eaves,
    at([l, f], r(f)),
    at([q, f], r(f)),
    at([q, -out + 0.02], r(-out) + 0.012),
    at([l, -out + 0.02], r(-out) + 0.012)
  )
  for (const x of [l, q]) {
    k.tri([x, r(f) - 0.02, -f], [x, r(-out), out], [x, r(f) - 0.02, out], dim(cream, 0.8))
    k.tri([x, r(f) - 0.02, -f], [x, r(f) - 0.02, out], [x, r(-out), out], dim(cream, 0.8))
  }
  const gut = { trim: cream, gutter: green, out: 0.16, drop: out * rise }
  eavesBoard(k, [-lap, 0], [l, 0], eaves, gut)
  eavesBoard(k, [q, 0], [W + lap, 0], eaves, gut)
  eavesBoard(k, [l, -f - 0.1], [q, -f - 0.1], r(f) + 0.02, { trim: cream, gutter: green, out: 0.1, drop: 0 })
  plane(
    k,
    s,
    tiles,
    eaves,
    at([W + lap, deep + 0.15], r(-0.15)),
    at([-lap, deep + 0.15], r(-0.15)),
    at([-lap, mid], top),
    at([W + lap, mid], top)
  )
  eavesBoard(k, [wing, -deep], [0, -deep], eaves, {
    trim: '#3b3d3c',
    out: 0.15,
    drop: 0.15 * rise,
    ends: [0, lap],
  })
  ridge(k, at([-lap, mid], top), at([W + lap, mid], top), '#8d8b84', 0.1)
  // Rooflight on the right of the front slope.
  const lean = Math.atan(rise),
    n = 2.75
  k.at(3.72, r(n), -n, 0, () => {
    k.box(0, 0.03, 0, 0.98, 0.13, 0.8, '#3c4044', lean)
    k.box(0, 0.085, 0, 0.84, 0.05, 0.66, 'glass:#5f6f80', lean)
  })
  // Box dormer across the back slope, measured in the survey.
  const [a, b, y, back] = [0.45, W - 0.45, 7.86, deep - 0.5]
  plane(
    k,
    s,
    flat('#6c6f72'),
    y,
    at([a - 0.1, mid + 0.25], y + 0.02),
    at([b + 0.1, mid + 0.25], y + 0.02),
    at([b + 0.1, back + 0.12], y - 0.03),
    at([a - 0.1, back + 0.12], y - 0.03)
  )
  const sill2 = eaves + rise * (deep - back),
    hung = coat('tile:#5f4a40')
  side(k, s, [b, -back], [a, -back], {
    tops: y - 0.03,
    bands: [[99, hung]],
    base: sill2 - 0.05,
    items: [casement((b - a) / 2, 2.1, sill2 + 0.35, y - 0.22, 3)],
  })
  for (const [x, t] of [
    [a, -1],
    [b, 1],
  ]) {
    const inner = mid + (top - y) / rise
    const ring: Point[] = [at([x, back], sill2 - 0.05), at([x, back], y - 0.03), at([x, inner], y)]
    face(
      k,
      t > 0 ? ring : ring.slice().reverse(),
      hung,
      (t > 0 ? ring : ring.slice().reverse()).map(([, v, z]): Vec2 => [z, v])
    )
  }
  onEdge(k, [b + 0.1, -back - 0.12], [a - 0.1, -back - 0.12], (w) =>
    k.box(w / 2, y - 0.09, 0, w, 0.16, 0.03, '#e8e6df')
  )
  // Wing: one slope down to the south.
  const e = 0.14,
    fall = (6.4 - 5) / (W - wing)
  plane(
    k,
    s,
    slate,
    5,
    at([wing - e, far + 0.12], 5 - fall * e),
    at([wing - e, deep], 5 - fall * e),
    at([wing + (W - wing) * 0.79, deep], 5 + 1.4 * 0.79),
    at([W + 0.05, deep - 0.66], 6.4),
    at([W + 0.05, far + 0.12], 6.4)
  )
  eavesBoard(k, [wing, -far], [wing, -deep], 5, { trim: '#3b3d3c', out: e, drop: fall * e })
  stack(k, {
    x: 0.36,
    z: -mid,
    wide: 0.6,
    long: 0.98,
    low: eaves + 0.9,
    top: 9.2,
    pots: 2,
    brick: shaded(brick, 0.85),
    tall: 0.3,
  })
  // Aerial beside the stack.
  k.rod(0.75, 8.2, -mid + 0.1, 0.78, 10, -mid + 0.1, 0.018, '#c9ccce', 5)
  k.box(0.78, 9.95, -mid + 0.1, 0.05, 0.05, 0.7, '#c9ccce')
  for (let i = 0; i < 6; i++) k.box(0.78, 9.95, -mid - 0.2 + i * 0.12, 0.3, 0.015, 0.015, '#c9ccce')
}

const oriel1 = { l: 0.66, r: 2.64, out: 0.46, low: 3.86, high: 5.84, rail: 4.98 }
/** Oriel with four lights and small panes over the transom. */
function oriel(k: Kit) {
  const { l, r, out, low, high, rail } = oriel1
  const run = (w: number, parts: number, seed: number) => {
    const post = 0.07,
      each = w / parts
    k.box(w / 2, low + 0.05, -0.03, w, 0.1, 0.1, cream)
    k.box(w / 2, high - 0.07, -0.03, w, 0.14, 0.08, cream)
    k.box(w / 2, rail, -0.03, w, 0.1, 0.1, cream)
    for (let i = 0; i <= parts; i++)
      k.box(
        Math.min(w - post / 2, Math.max(post / 2, i * each)),
        (low + high) / 2,
        -0.03,
        post,
        high - low,
        0.084,
        cream
      )
    sheet(k, 0.02, w - 0.02, low + 0.08, high - 0.1, -0.075, 'glass:#323b45')
    for (let i = 0; i < parts; i++) {
      const [a, b] = [i * each + 0.06, (i + 1) * each - 0.06]
      // Casement frames inside the posts.
      for (const [y0, y1] of [
        [low + 0.1, rail - 0.05],
        [rail + 0.05, high - 0.14],
      ]) {
        for (const x of [a + 0.015, b - 0.015]) k.box(x, (y0 + y1) / 2, -0.045, 0.04, y1 - y0, 0.05, '#e3d6b8')
        for (const y of [y0 + 0.018, y1 - 0.018]) k.box((a + b) / 2, y, -0.045, b - a, 0.04, 0.05, '#e3d6b8')
      }
      const [y0, y1] = [rail + 0.05, high - 0.14]
      for (let j = 1; j < 3; j++)
        k.box(a + ((b - a) * j) / 3, (y0 + y1) / 2, -0.06, 0.018, y1 - y0, 0.02, cream)
      k.box((a + b) / 2, (y0 + y1) / 2, -0.06, b - a, 0.018, 0.02, cream)
      // Pale curtains drawn to the sides.
      if ((i + seed) % 3 !== 2)
        sheet(
          k,
          i === parts - 1 ? b - 0.26 : a + 0.03,
          i === parts - 1 ? b - 0.03 : a + 0.27,
          low + 0.1,
          rail - 0.05,
          -0.07,
          '#d9d8d2'
        )
    }
  }
  onEdge(k, [l, out], [r, out], (w) => run(w, 4, 0))
  onEdge(k, [r, out], [r, 0], (w) => run(w, 1, 1))
  onEdge(k, [l, 0], [l, out], (w) => run(w, 1, 1))
  // Floor of the oriel, seen from below beside the hood.
  k.box((l + r) / 2, low - 0.04, out / 2, r - l + 0.06, 0.08, out + 0.06, cream)
}

/** Slate hood between the oriel and the bay, with three rows of pointed slates across it. */
function hood(k: Kit) {
  const [l, r, L, R] = [0.62, 2.7, 0.2, 3.02],
    [y, Y] = [3.82, 2.84],
    [z, Z] = [0.44, 0.92]
  const p = (x: number, t: number): Point => [x, y + (Y - y) * t, z + (Z - z) * t]
  const ring: Point[] = [p(L, 1), p(R, 1), p(r, 0), p(l, 0)]
  face(k, ring, slate, [
    [L, 0],
    [R, 0],
    [r, 1.09],
    [l, 1.09],
  ])
  // Cheeks back to the wall.
  for (const [x, X, t] of [
    [l, L, -1],
    [r, R, 1],
  ]) {
    const cheek: Point[] = [
      [X, Y, Z],
      [X + t * 0.02, Y, 0],
      [x, y, 0],
      [x, y, z],
    ]
    const uv: Vec2[] = [
      [0, 0],
      [Z, 0],
      [Z, 1.05],
      [Z - z, 1.05],
    ]
    face(k, t > 0 ? cheek : cheek.slice().reverse(), shaded(slate, 0.85), t > 0 ? uv : uv.slice().reverse())
  }
  const n = 15
  for (let row = 0; row < 3; row++)
    for (let i = 0; i < n; i++) {
      const t0 = 0.36 + row * 0.13,
        edge = (t: number, u: number) => l + (L - l) * t + u * (r - l + (R - r + l - L) * t),
        u0 = (i + (row % 2) * 0.5) / n
      if (u0 + 1 / n > 1.001) continue
      const pt = (u: number, t: number, lift: number): Point => {
        const [x, v, w] = p(edge(t, u), t)
        return [x, v + lift * 0.43, w + lift * 0.9]
      }
      const [a, b, c, d, e] = [
        pt(u0 + 0.004, t0, 0.012),
        pt(u0 + 1 / n - 0.004, t0, 0.012),
        pt(u0 + 1 / n - 0.004, t0 + 0.09, 0.016),
        pt(u0 + 0.5 / n, t0 + 0.155, 0.018),
        pt(u0 + 0.004, t0 + 0.09, 0.016),
      ]
      const tint = ['#777c82', '#84888d', '#6d7177'][(i * 2 + row) % 3]
      k.tri(e, d, c, tint)
      k.tri(e, c, b, tint)
      k.tri(e, b, a, tint)
    }
  k.box((L + R) / 2, Y - 0.05, Z - 0.02, R - L, 0.1, 0.07, '#3d4644')
  k.box((L + R) / 2, Y - 0.06, Z / 2, R - L - 0.04, 0.04, Z - 0.06, dim(cream, 0.75))
}

/** Bay with cream frames on a low brick wall. */
function bay(k: Kit, s: Site) {
  const { x, half, front: f, out } = house.bay,
    sillAt = 0.76,
    head = 2.74
  const ring: Vec2[] = [
    [x - half, 0],
    [x - f, out],
    [x + f, out],
    [x + half, 0],
  ]
  for (let i = 1; i < ring.length; i++)
    side(k, s, ring[i - 1], ring[i], { tops: sillAt, bands: front }, (w) => {
      const parts = i === 2 ? 3 : 1
      lights(
        k,
        { x: w / 2, w, low: sillAt, top: head, deep: 0.05 },
        { frame: cream, parts, transom: 2.12, glass: 'glass:#2c343d' }
      )
      k.box(w / 2, sillAt - 0.03, 0.05, w + 0.1, 0.1, 0.16, cream)
    })
}

/** Creeper between the bay and the door, and the clematis over it with some of its flowers. */
function climbers(k: Kit, s: Site) {
  const deepGreen = foliage('#4c6133'),
    pale = foliage('#6b7746')
  const g = s.grade(1, 0.8)
  creeper(
    k,
    [
      [0.55, g + 0.15],
      [0.85, 1.5],
      [1.2, 2.25],
    ],
    0.9,
    120,
    deepGreen.tints,
    0.42,
    0.62
  )
  creeper(
    k,
    [
      [1.0, g + 0.3],
      [1.5, 2.1],
    ],
    0.8,
    70,
    deepGreen.tints,
    0.4,
    0.68
  )
  climber(
    k,
    [
      [2.72, g + 0.1],
      [2.65, 1.2],
      [2.5, 2.3],
      [2.6, 3.2],
      [3.1, 2.9],
      [3.25, 2],
    ],
    0.95,
    230,
    pale.tints,
    0.36,
    0.74
  )
  climber(
    k,
    [
      [2.0, 3.45],
      [2.7, 3.7],
      [3.3, 3.2],
      [3.55, 2.5],
    ],
    0.5,
    80,
    pale.tints,
    0.3,
    0.66
  )
  creeper(
    k,
    [
      [3.1, g + 0.4],
      [3.3, 1.8],
      [3.35, 3.2],
    ],
    0.6,
    90,
    pale.tints,
    0.34,
    0.3
  )
  // Uneven steps, so that the flowers lie in drifts.
  const pinks = ['#d9a9c0', '#e3bccf', '#cf97b3', '#ecd3de'],
    chance = (i: number, step: number) => (Math.sin(i * step) * 43758.5) % 1
  for (let i = 0; i < 330; i++) {
    const a = Math.PI * chance(i + 1, 12.9898),
      r = Math.sqrt(Math.abs(chance(i + 1, 78.233))),
      x = 2.74 + 0.82 * r * Math.cos(a),
      y = 2.7 + 1.18 * r * Math.sin(a),
      z = 0.82 + 0.14 * Math.sqrt(1 - r * r) + 0.07 * Math.abs(chance(i + 1, 37.719))
    // Four narrow petals round the middle.
    const size = 0.034 + 0.016 * Math.abs(chance(i + 1, 4.898))
    for (let j = 0; j < 4; j++) {
      const t = i * 1.1 + (j * Math.PI) / 2,
        [c, q] = [Math.cos(t), Math.sin(t)],
        half = size * 0.42
      k.tri(
        [x, y, z],
        [x + size * c + half * q, y + size * q - half * c, z + 0.014],
        [x + size * c - half * q, y + size * q + half * c, z + 0.014],
        pinks[(i + (j >> 1)) % 4]
      )
    }
  }
}

function frontGarden(k: Kit, s: Site) {
  const { wall, pier, side: low } = house,
    z = wall.out
  const g = (x: number, d: number) => s.grade(x, d)
  // Red tiles from the gate to the door, and shingle beside them.
  ground(k, 0.02, 'pavement:#a0563f', [2.95 + 0.42, 0.02], [4.6, 0.02], [4.6, z + 0.1], [3.05, z + 0.1])
  ground(
    k,
    0.012,
    'pavement:#a79d8b',
    [wall.from + 0.1, 0.02],
    [3.37, 0.02],
    [3.05, z - 0.1],
    [wall.from + 0.1, z - 0.1]
  )
  // The top of the wall falls and rises twice between its ends.
  const long = wall.to - wall.from,
    N = 34,
    wave = (t: number) => {
      const turn = Math.abs(((t * 2 + 0.05) % 1) - 0.5) * 2
      return wall.low + (wall.high - wall.low) * (0.5 - 0.5 * Math.cos(Math.PI * turn))
    }
  const base = Math.min(g(wall.from, z), g(wall.to, z)) - 0.15,
    y = g((wall.from + wall.to) / 2, z)
  for (let i = 0; i < N; i++) {
    const [a, b] = [i / N, (i + 1) / N],
      [x0, x1, h0, h1] = [wall.from + long * a, wall.from + long * b, y + wave(a), y + wave(b)]
    for (const t of [1, -1]) {
      const Z = z + (t * wall.deep) / 2
      const ring: Point[] =
        t > 0
          ? [
              [x0, base, Z],
              [x1, base, Z],
              [x1, h1, Z],
              [x0, h0, Z],
            ]
          : [
              [x1, base, Z],
              [x0, base, Z],
              [x0, h0, Z],
              [x1, h1, Z],
            ]
      face(
        k,
        ring,
        red,
        ring.map(([x, v]): Vec2 => [t * x, v])
      )
    }
    k.box(
      (x0 + x1) / 2,
      (h0 + h1) / 2 + 0.035,
      z,
      (x1 - x0) * 1.02 - 0.012,
      0.1,
      wall.deep + 0.03,
      ['#8a6152', '#7b5143', '#946b5b'][i % 3],
      0,
      0,
      Math.atan2(h1 - h0, x1 - x0)
    )
  }
  const post = (x: number, size: number, high: number) => {
    const foot = g(x, z)
    for (let i = 0; i < 4; i++)
      k.at(x, 0, z, (i * Math.PI) / 2, () =>
        panel(k, -size / 2, size / 2, foot - 0.15, foot + high, size / 2, i % 2 ? shaded(red, 0.9) : red)
      )
    k.box(x, foot + high + 0.03, z, size + 0.05, 0.07, size + 0.05, '#7b5143')
  }
  post(wall.to - 0.1, 0.32, 1.04)
  post(pier.x, pier.size, pier.high)
  // Rendered wall beside the drive. It drops in a curve from the house.
  const M = 9,
    grey = coat('gault:#8a7d63')
  for (let i = 0; i < M; i++) {
    const h = (t: number) => 0.5 + 0.62 * Math.max(0, 1 - t * 2.2) ** 2,
      [a, b] = [i / M, (i + 1) / M],
      [z0, z1] = [a * (z - 0.1), b * (z - 0.1)],
      [y0, y1] = [g(low.x, z0) + h(a), g(low.x, z1) + h(b)],
      foot = g(low.x, (z0 + z1) / 2) - 0.12
    for (const t of [1, -1]) {
      const X = low.x + (t * low.deep) / 2
      const ring: Point[] =
        t > 0
          ? [
              [X, foot, z1],
              [X, foot, z0],
              [X, y0, z0],
              [X, y1, z1],
            ]
          : [
              [X, foot, z0],
              [X, foot, z1],
              [X, y1, z1],
              [X, y0, z0],
            ]
      face(
        k,
        ring,
        grey,
        ring.map(([, v, q]): Vec2 => [-t * q, v])
      )
    }
    k.box(
      low.x,
      (y0 + y1) / 2 + 0.02,
      (z0 + z1) / 2,
      low.deep + 0.04,
      0.05,
      Math.hypot(z1 - z0, y1 - y0) + 0.01,
      '#a39a86',
      Math.atan2(y0 - y1, z1 - z0)
    )
  }
}
