import type { Feature, Vec2 } from '../../geo'
import { at, elevation, masonry, mix, opening, panel, type Opening, type Point } from '../blocks/botolphMasonry'
import type { Kit } from '../kit'
import { yawOf } from '../streetPlan'
import { dressings, flat, joinery } from './maltingHouse'
import { arched, eaves, iron, lead, outwards, painted, pipe, sillOf, stack, white } from './maltingLaneParts'

// Nos. 26, 28 and the corner of 35 Newnham Road. Views on Geograph: 5296559 (28 February
// 2017), 6771861 (7 March 2021), 6740730 (28 January 2021), 6524198 (1 July 2020), 7272814
// (4 September 2022) and 2972578 (27 May 2012). Roof levels follow the 1 m laser survey.
const gault = 'stock:#b9c0c2',
  tiles = 'slate:#b3a690',
  up: Point = [0, 1, 0],
  slab = '#6e6a66'

const length = (a: Vec2, b: Vec2) => Math.hypot(b[0] - a[0], b[1] - a[1])
/** Upright wall in the plan with its corners from outside, anticlockwise. */
function upright(k: Kit, a: Vec2, b: Vec2, paint: (w: number) => void) {
  k.at((a[0] + b[0]) / 2, 0, (a[1] + b[1]) / 2, yawOf(a, b), () => paint(length(a, b)))
}
/** Convex face in the plane of a wall. Its bricks keep the courses of the masonry around it. */
function face(k: Kit, ring: Vec2[], tint: string, z = 0) {
  for (let i = 2; i < ring.length; i++) k.tri([...ring[0], z], [...ring[i - 1], z], [...ring[i], z], tint)
}

type Dormer = {
  x: number
  w: number
  /** Metres behind the front wall, foot and top of the window. */
  d: number
  foot: number
  top: number
  /** Height of the roof behind the front, by metres from the wall. */
  roof: (d: number) => number
  cheeks: string
  /** Rise of a segmental top, or a flat lead top. */
  rise?: number
  lights: Parameters<typeof joinery>[2]
}
function dormer(k: Kit, { x, w, d, foot, top, roof, cheeks, rise = 0, lights }: Dormer) {
  // Where the top meets the roof.
  let back = d
  while (back < d + 5 && roof(back) < top) back += 0.02
  k.at(x, 0, 0, 0, () => {
    for (const s of [-1, 1]) {
      const u = (s * w) / 2,
        ring: Point[] = [
          [u, roof(d) - 0.1, -d],
          [u, top - 0.1, -back],
          [u, top, -back],
          [u, top, -d],
        ]
      flat(k, ring, cheeks, [s, 0, 0])
    }
    const n = rise ? 6 : 1
    const line = Array.from({ length: n + 1 }, (_, i): Vec2 => {
      const t = i / n - 0.5
      return [t * (w + 0.12), top + 0.03 + rise * (1 - 4 * t * t)]
    })
    for (let i = 0; i < n; i++) {
      const [a, b] = [line[i], line[i + 1]]
      flat(k, [[...a, 0.07 - d], [...b, 0.07 - d], [...b, -back - 0.25], [...a, -back - 0.25]], rise ? '#e4e2d9' : lead, up) // prettier-ignore
      // The white board under the curved top.
      flat(k, [[a[0], top - 0.02, 0.05 - d], [b[0], top - 0.02, 0.05 - d], [...b, 0.05 - d], [...a, 0.05 - d]], white, [0, 0, 1]) // prettier-ignore
      flat(k, [[a[0], a[1] - 0.05, 0.07 - d], [b[0], b[1] - 0.05, 0.07 - d], [...b, 0.07 - d], [...a, 0.07 - d]], '#dddbd2', [0, 0, 1]) // prettier-ignore
    }
    k.at(0, 0, -d - 0.02, 0, () => {
      const o = opening(0, w, foot, top, 0)
      joinery(k, o, lights)
      k.box(0, foot - 0.04, 0.07, w + 0.1, 0.07, 0.16, white)
      k.box(0, (foot + roof(d)) / 2 - 0.08, 0.02, w, Math.max(0.05, foot - roof(d) + 0.1), 0.05, cheeks)
    })
  })
}

const twoOverTwo = { cols: 2, rows: 2, sash: true }
/** Gauged bricks of a low arch over an opening. */
export function voussoirs(k: Kit, o: Opening, rise: number, tint: string) {
  const n = 9
  for (let i = 0; i < n; i++) {
    const t = (i + 0.5) / n - 0.5,
      x = o.x + t * (o.w + 0.16),
      y = o.head - rise * 4 * t * t + 0.12
    k.box(x, y, -0.018, (o.w + 0.16) / n - 0.008, 0.235, 0.05, tint, 0, 0, -8 * t * rise * 0.45)
  }
}

/** Two storeys of dark gault under a steep tile roof, with two white dormers. */
export function number26(k: Kit, site: Feature) {
  const [south, turn, north, rear, inner] = site.points as Vec2[],
    eave = 5.4,
    ridge = 8.5,
    low = 4.5
  // The front bends a little, so the south part carries the windows and the north part the door.
  elevation(k, site, south, turn, (w, base) => {
    const ground = opening(w / 2 - 0.98, 1.36, 0.72, 2.34, 0.15),
      above = opening(w / 2 - 0.98, 0.98, 3.34, 4.98, 0.12)
    masonry(k, w, base, eave, gault, [ground, above], '#a49f95')
    arched(k, ground, 0.13, gault, false, '#a49f95')
    voussoirs(k, ground, 0.13, 'stone:#c9c1ae')
    // Three sashes side by side, the outer two narrow.
    const side = 0.27,
      middle = ground.w - 2 * side
    for (const s of [-1, 1])
      joinery(
        k,
        { ...ground, x: ground.x + s * (middle + side) * 0.5, w: side },
        { cols: 1, rows: 2, sash: true, frame: 0.05 }
      )
    joinery(k, { ...ground, w: middle }, { ...twoOverTwo, frame: 0.06 })
    joinery(k, above, twoOverTwo)
    for (const o of [ground, above]) k.box(o.x, o.sill - 0.045, 0.0, o.w + 0.2, 0.09, 0.26, slab)
    k.box(above.x, above.head + 0.1, 0.004, above.w + 0.18, 0.2, 0.012, 'stock:#c5bfb0')
    pipe(k, 0.1 - w / 2, base, eave - 0.1)
    k.box(ground.x - 1.2, 0.3, 0.01, 0.24, 0.16, 0.03, iron)
  })
  elevation(k, site, turn, north, (w, base, grade) => {
    const step = grade(w / 2 - 0.78) + 0.1,
      door = opening(w / 2 - 0.78, 0.96, base, step + 2.38, 0.3)
    masonry(k, w, base, eave, gault, [door], '#8b7f8c')
    arched(k, door, 0.1, gault, false, '#8b7f8c')
    voussoirs(k, door, 0.1, 'stock:#a8a294')
    const z = -door.depth,
      red = 'enamel:#a72833',
      leaf = 0.8,
      top = step + 1.98
    k.box(door.x, (base + step) / 2, -0.12, door.w, step - base, 0.36, 'stone:#a39c8e')
    k.box(door.x, (step + top) / 2, z + 0.03, leaf, top - step, 0.05, red)
    // Four panels with a raised edge each.
    for (const [y, h] of [
      [step + 0.5, 0.6],
      [step + 1.42, 0.86],
    ])
      for (const s of [-1, 1]) {
        k.box(door.x + s * 0.18, y, z + 0.058, 0.25, h, 0.012, 'enamel:#8f1822')
        k.box(door.x + s * 0.18, y, z + 0.064, 0.18, h - 0.08, 0.02, red)
      }
    for (const s of [-1, 1])
      k.box(door.x + s * 0.44, (step + door.head) / 2, z + 0.05, 0.08, door.head - step, 0.1, white)
    k.box(door.x, top + 0.035, z + 0.06, 0.8, 0.07, 0.12, white)
    k.box(door.x, (top + door.head) / 2 + 0.03, z + 0.02, 0.8, door.head - top - 0.06, 0.02, 'glass:#6b7a83')
    k.box(door.x, step + 0.98, z + 0.065, 0.2, 0.05, 0.02, '#c9b98a')
    k.ball(door.x - 0.3, step + 0.95, z + 0.09, 0.03, 0.03, 0.03, '#d3c08a')
    // Vent, meter flap and the twin pipes at the corner.
    k.box(w / 2 - 1.05, 4.72, 0.015, 0.3, 0.42, 0.04, white)
    for (let i = 0; i < 5; i++) k.box(w / 2 - 1.05, 4.58 + i * 0.07, 0.04, 0.24, 0.02, 0.02, '#c9c7be')
    k.box(w / 2 - 1.62, 0.32, 0.012, 0.2, 0.3, 0.03, '#2c2a28')
    pipe(k, w / 2 - 0.09, base, eave - 0.1)
    pipe(k, w / 2 - 0.22, base, eave - 0.35)
  })
  // Blank north gable over the garden wall, with patches of old whitewash.
  const across = length(north, rear),
    peak = 0.51
  elevation(k, site, north, rear, (w, base) => {
    const top = ridge + 0.02
    face(
      k,
      [
        [-w / 2, base],
        [w / 2, base],
        [w / 2, low],
        [(peak - 0.5) * w, top],
        [-w / 2, eave],
      ],
      gault
    )
    for (const [x, y, l, h, tint] of [
      [-1.6, 4.1, 1.7, 0.9, 'stock:#c6cbcb'],
      [0.4, 5.2, 2.1, 1.1, 'stock:#c2c8c9'],
      [0.1, 3.3, 1.5, 0.55, 'stock:#cacfcf'],
      [-0.4, 6.7, 1.1, 0.5, 'stock:#c0c6c7'],
    ] as const)
      face(
        k,
        [
          [x - l * 0.15, y - h / 2],
          [x + l * 0.3, y - h * 0.45],
          [x + l / 2, y - h * 0.1],
          [x + l * 0.36, y + h * 0.38],
          [x - l * 0.05, y + h / 2],
          [x - l * 0.45, y + h * 0.15],
        ].map(([u, v]): Vec2 => [u, v]),
        tint,
        0.012
      )
  })
  elevation(k, site, rear, inner, (w, base) => {
    const upper = [-1.6, 1.5].map((x) => opening(x, 0.9, 2.9, 4.1, 0.1)),
      lower = opening(1.4, 1.1, 0.9, 2.1, 0.1),
      door = opening(-1.5, 0.9, base, 2.1, 0.12)
    masonry(k, w, base, low, gault, [...upper, lower, door], '#a49f95')
    for (const o of [...upper, lower]) {
      joinery(k, o, twoOverTwo)
      sillOf(k, o)
    }
    k.box(door.x, (door.head + base) / 2, -0.1, 0.9, door.head - base, 0.05, '#59645c')
  })
  // Party wall, exposed where no. 28 is lower.
  upright(k, inner, south, (w) =>
    face(
      k,
      [
        [-w / 2, 0],
        [w / 2, 0],
        [w / 2, eave],
        [(0.5 - 0.49) * w, ridge],
        [-w / 2, low],
      ],
      gault
    )
  )
  const top = [mix(south, inner, 0.49), mix(north, rear, peak)] as const,
    middle = mix(top[0], top[1], length(south, turn) / (length(south, turn) + length(turn, north)))
  // The roof passes the gable by a hand and the wall by the width of the gutter.
  const past = 0.14,
    run = length(...top),
    end = mix(top[0], top[1], 1 + past / run)
  const foot = (p: Vec2, q: Vec2, y: number, slope: number): Point => {
    const l = length(p, q)
    return at(mix(q, p, 1 + 0.16 / l), y - 0.16 * slope)
  }
  const pitch = (ridge - eave) / (peak * across),
    fall = (ridge - low) / ((1 - peak) * across)
  const shift = (p: Vec2): Vec2 => [p[0] + end[0] - top[1][0], p[1] + end[1] - top[1][1]]
  const y = ridge + 0.05
  flat(k, [foot(south, top[0], eave + 0.05, pitch), foot(turn, middle, eave + 0.05, pitch), at(middle, y), at(top[0], y)], tiles, up) // prettier-ignore
  flat(k, [foot(turn, middle, eave + 0.05, pitch), foot(shift(north), end, eave + 0.05, pitch), at(end, y), at(middle, y)], tiles, up) // prettier-ignore
  flat(k, [foot(shift(rear), end, low + 0.05, fall), foot(inner, top[0], low + 0.05, fall), at(top[0], y), at(end, y)], tiles, up) // prettier-ignore
  k.rod(...at(top[0], y), ...at(middle, y), 0.085, 'slate:#a08f7e', 7)
  k.rod(...at(middle, y), ...at(end, y), 0.085, 'slate:#a08f7e', 7)
  // Mortar edge of the tiles over the gable.
  for (const [p, h, q] of [
    [north, eave, end],
    [rear, low, end],
  ] as const) {
    const a = shift(p)
    flat(
      k,
      [at(p, h - 0.02), at(a, h - 0.02), at(q, ridge - 0.02), at(top[1], ridge - 0.02)],
      '#b5ada0',
      [0, -1, 0]
    )
    k.rod(...at(a, h + 0.02), ...at(q, ridge + 0.02), 0.05, '#aba294', 5)
  }
  eaves(k, [south, turn], eave - 0.08, 0.16)
  eaves(k, [turn, shift(north)], eave - 0.08, 0.16)
  eaves(k, [rear, inner], low - 0.08, 0.16)
  const rise = (d: number) => eave + 0.05 + d * pitch
  upright(
    k,
    turn,
    north,
    (w) =>
    dormer(k, { x: w / 2 - 2, w: 1.12, d: 0.85, foot: 6.45, top: 7.6, roof: rise, cheeks: '#dedcd4', rise: 0.16, lights: { cols: 2, rows: 1, posts: 1, frame: 0.09 } }) // prettier-ignore
  )
  upright(
    k,
    south,
    turn,
    (w) =>
    dormer(k, { x: w / 2 - 0.75, w: 1.12, d: 0.85, foot: 6.45, top: 7.6, roof: rise, cheeks: '#dedcd4', rise: 0.16, lights: { cols: 2, rows: 1, posts: 1, frame: 0.09 } }) // prettier-ignore
  )
  // Two tall stacks on the party wall, one on each side of the ridge.
  const wall = yawOf(inner, south)
  for (const [t, w, d, from, high, pots] of [
    [
      0.27,
      1.25,
      0.82,
      6,
      11.1,
      [
        [0.42, '#c9ab86'],
        [0.4, '#bf9f7c'],
      ],
    ],
    [
      0.74,
      1.05,
      0.72,
      5.4,
      11.3,
      [
        [0.62, '#b5643f'],
        [0.78, '#a4583a'],
      ],
    ],
  ] as [number, number, number, number, number, [number, string][]][]) {
    const c = mix(south, inner, t),
      n = outwards([inner, south], -0.36)[1]
    k.at(c[0] + n[0] - south[0], 0, c[1] + n[1] - south[1], wall, () =>
      stack(k, [0, 0], [w, d], [from, high], gault, pots)
    )
  }
  // Television aerial at the rear stack.
  const mast = mix(south, inner, 0.6)
  k.rod(...at(mast, 8.3), ...at(mast, 12.4), 0.018, 'metal:#8d9497', 5)
  k.rod(mast[0] - 0.45, 12.2, mast[1] - 0.2, mast[0] + 0.45, 12.2, mast[1] + 0.2, 0.012, 'metal:#8d9497', 5)
}

// Both halves of the same mansard. The gault coping is only raised at
// the two outer ends. The roof runs uninterrupted across the party wall.
const slates = 'slate:#a3a29e'
export function maltingMansard(k: Kit, south: Vec2, north: Vec2, corner: Vec2, back: Vec2, no30: boolean) {
  const eave = 5.55,
    deep = no30 ? length(south, back) : length(north, corner)
  // Metres behind the front, and height.
  const profile: Vec2[] = [
    [0, eave],
    [0.95, 7.7],
    [3.35, 8.85],
    [5.75, 7.6],
    [deep, 5.2],
  ]
  // Brick flank above No.26 and white cheek beside the former shop.
  const ends = (w: number, turned: boolean): Vec2[] => {
    const line = profile.map(([d, y]): Vec2 => [(d / deep - 0.5) * w * (turned ? -1 : 1), y + 0.12])
    return turned ? [[-w / 2, 0], [w / 2, 0], ...line] : [[-w / 2, 0], [w / 2, 0], ...line.reverse()] // prettier-ignore
  }
  if (no30) upright(k, back, south, (w) => face(k, ends(w, true), painted))
  else upright(k, north, corner, (w) => face(k, ends(w, false), gault))
  // Inner face and coping of the raised end.
  const [a, b, s]: [Vec2, Vec2, number] = no30 ? [south, back, -1] : [north, corner, 1]
  {
    const inside = outwards([a, b], -0.22 * s)
    profile.slice(1).forEach(([d, y], i) => {
      const [e, h] = profile[i]
      const [p, q] = [mix(a, b, e / deep), mix(a, b, d / deep)],
        [u, v] = [mix(...inside, e / deep), mix(...inside, d / deep)]
      flat(k, [at(p, h + 0.12), at(q, y + 0.12), at(v, y + 0.12), at(u, h + 0.12)], 'stone:#a39c8c', up)
      const out: Point = [inside[0][0] - a[0], 0, inside[0][1] - a[1]]
      flat(k, [at(u, h - 0.05), at(v, y - 0.05), at(v, y + 0.12), at(u, h + 0.12)], gault, out)
    })
  }
  profile.slice(1).forEach(([d, y], i) => {
    const [e, h] = profile[i]
    const over = i ? 0 : 0.14
    const foot = [mix(south, back, (e - over) / deep), mix(north, corner, (e - over) / deep)],
      head = [mix(south, back, d / deep), mix(north, corner, d / deep)]
    const drop = over * ((profile[1][1] - eave) / profile[1][0])
    flat(k, [at(foot[0], h - drop), at(foot[1], h - drop), at(head[1], y), at(head[0], y)], slates, up)
    if (no30 && !i) {
      // Paler replacement slates are clustered around this dormer.
      const patch = (u: number, v: number): Point =>
        at(mix(mix(foot[0], head[0], v), mix(foot[1], head[1], v), u), h - drop + (y - h + drop) * v + 0.024)
      for (const [col, row] of [
        [1, 6],
        [1, 8],
        [5, 3],
        [5, 4],
        [6, 5],
        [5, 6],
        [5, 9],
        [4, 3],
        [3, 3],
        [3, 2],
      ]) {
        const u = (col + (row % 2) * 0.5) / 12,
          v = row / 11
        flat(
          k,
          [patch(u, v), patch(u + 0.079, v), patch(u + 0.079, v + 0.086), patch(u, v + 0.086)],
          'slate:#d4d4d2',
          up
        )
      }
    }
    if (i < 3)
      k.rod(
        ...at(head[0], y + 0.01),
        ...at(head[1], y + 0.01),
        i === 1 ? 0.08 : 0.045,
        i === 1 ? slates : lead,
        6
      )
  })
  eaves(k, [south, north], eave - 0.3, 0.16)
  upright(k, south, north, (w) => {
    k.box(0, eave - 0.14, -0.02, w, 0.32, 0.1, '#dfdcd2')
    const roof = (d: number) => (d < 0.95 ? eave + (d * 2.15) / 0.95 : 7.7 + ((d - 0.95) * 1.15) / 2.4)
    dormer(k, {
      x: no30 ? -0.553 : -0.634,
      w: no30 ? 1.055 : 0.98,
      d: 0.28,
      foot: 6.35,
      top: 7.95,
      roof,
      cheeks: 'matte:#5f656a',
      lights: no30 ? { cols: 4, rows: 4, sash: true, frame: 0.078 } : { cols: 1, rows: 1, frame: 0.081 },
    })
  })
}

// Thin, evenly spaced slats behind the meeting rail. The tilt of
// the blind is visible in the two front views of 28–32 Newnham Road.
export function venetian(k: Kit, o: Opening, colour: string) {
  const height = o.head - o.sill - 0.138,
    w = o.w - 0.138,
    z = 0.027 - o.depth
  panel(k, o.x, (o.sill + o.head) / 2, z, w, height, colour)
  const n = Math.ceil(height / 0.059)
  for (let i = 1; i < n; i++) panel(k, o.x, o.sill + 0.069 + (height * i) / n, z + 0.006, w, 0.015, '#bac1be')
}

/** White painted front, one window wide, under a slate mansard that runs on over no. 30. */
export function number28(k: Kit, site: Feature) {
  const [south, north, corner, side, far, end] = site.points as Vec2[],
    eave = 5.55
  const deep = length(north, corner),
    back = mix(south, end, deep / length(south, end))
  elevation(k, site, south, north, (w, base, grade) => {
    const ground = opening(-0.696, 1.213, 0.745, 2.482, 0.149),
      above = opening(-0.696, 0.971, 3.387, 4.875, 0.141),
      step = grade(1.1) + 0.071,
      door = opening(1.1, 0.912, base, step + 2.283, 0.87)
    masonry(k, w, base, eave, 'paintedStock:#eee3cf', [ground, above, door], '#e4e1d7')
    for (const o of [ground, above]) {
      arched(k, o, 0.12, painted, false, '#e4e1d7')
      joinery(k, o, { cols: 1, rows: 1, frame: 0.071 })
      k.box(o.x, o.sill - 0.045, 0.0, o.w + 0.2, 0.09, 0.26, slab)
    }
    arched(k, door, 0.12, painted, false, '#e4e1d7')
    // The Redmayne Arnold & Harris frontals of No.30 show the deep
    // white opening and a darker glazed leaf at the back of the recess.
    const z = -door.depth
    k.box(door.x, (base + step) / 2, z / 2, door.w, step - base, -z, 'matte:#ab7954')
    k.box(door.x, (step + door.head) / 2, z + 0.019, 0.91, door.head - step, 0.04, white)
    for (const [height, size] of [
      [0.439, 0.696],
      [1.534, 1.177],
    ]) {
      panel(k, door.x, step + height, z + 0.051, 0.721, size, 'glass:#333333')
    }
    k.box(door.x + 0.34, step + 0.899, z + 0.081, 0.041, 0.157, 0.049, iron)
    k.box(door.x + door.w / 2 - 0.012, step + 0.849, z / 2, 0.024, 0.052, 0.36, 'metal:#695b45')
    venetian(k, ground, '#768486')
    // The two pots nearer the centre rise from behind this ridge.
    stack(k, [-0.184, -4.919], [0.951, 0.589], [7.614, 9.656], gault, [
      [0.462, '#8c573e'],
      [0.426, '#ae6847'],
    ])
    // Black painted foot of the wall, left open at the door.
    const [l, r] = [door.x - door.w / 2, door.x + door.w / 2]
    for (const [a, b] of [
      [-w / 2, l],
      [r, w / 2],
    ])
      k.box((a + b) / 2, (base + 0.24) / 2, 0.006, b - a, 0.24 - base, 0.02, '#2b2b2a')
    pipe(k, w / 2 - 0.1, base, eave - 0.1)
  })
  maltingMansard(k, south, north, corner, back, false)
  // Rear wall over the lower back addition.
  elevation(k, site, corner, side, (w, base) => {
    const [o, u] = [opening(0, 0.95, 3, 4.4, 0.1), opening(0, 1, 0.9, 2.1, 0.1)]
    masonry(k, w, base, 5.2, painted, [o, u], '#e4e1d7')
    for (const hole of [o, u]) {
      joinery(k, hole, twoOverTwo)
      sillOf(k, hole)
    }
  })
  upright(k, side, back, (w) => face(k, [[-w / 2, 2.5], [w / 2, 2.5], [w / 2, 5.2], [-w / 2, 5.2]], painted)) // prettier-ignore
  eaves(k, [corner, back], 5.12, 0.14)
  // Back addition with a lean-to roof that falls from no. 30.
  const [lower, upper] = [2.75, 3.75]
  elevation(k, site, side, far, (w, base) => {
    const holes = [opening(-1.2, 0.9, 1, 2.1, 0.1), opening(0.9, 0.9, base, 2.1, 0.12)]
    masonry(k, w, base, lower, painted, holes, '#e4e1d7')
    joinery(k, holes[0], twoOverTwo)
    sillOf(k, holes[0])
    k.box(holes[1].x, (2.1 + base) / 2, -0.1, 0.9, 2.1 - base, 0.05, '#59645c')
  })
  elevation(
    k,
    site,
    far,
    end,
    (w, base) =>
    face(k, [[-w / 2, base], [w / 2, base], [w / 2, upper], [-w / 2, lower]], painted) // prettier-ignore
  )
  elevation(
    k,
    site,
    end,
    back,
    (w, base) =>
    face(k, [[-w / 2, base], [w / 2, base], [w / 2, upper], [-w / 2, upper]], painted) // prettier-ignore
  )
  flat(
    k,
    [at(side, lower + 0.03), at(far, lower + 0.03), at(end, upper + 0.03), at(back, upper + 0.03)],
    slates,
    up
  )
  eaves(k, [side, far], lower - 0.04, 0.12)
}

// Brass lamps on swan necks along both eaves of No. 35.
export function brassLamps(k: Kit, eave: number, positions: number[]) {
  const gold = 'metal:#d9ae4a'
  for (const x of positions) {
    k.rod(x, eave + 0.02, 0.32, x, eave + 0.14, 0.45, 0.014, gold, 6)
    k.rod(x, eave + 0.14, 0.45, x, eave + 0.07, 0.62, 0.014, gold, 6)
    k.cyl(x, eave - 0.01, 0.65, 0.05, 0.12, 0.13, gold, 10)
  }
}

/** One-storey corner of the restaurant at no. 35: brick piers, plate glass and a tiled pyramid. */
export function number35(k: Kit, site: Feature) {
  const [yard, notch, wall, joint, party, corner, inner, left, right, end] = site.points as Vec2[],
    brown = 'stock:#a68a80',
    timber = '#332c28',
    roofTile = 'slate:#96806f',
    gold = 'metal:#d9ae4a',
    eave = 2.85,
    flatTop = 3,
    clear = 'plateGlass:#a1b7be'
  // Glazed corner door under a gold gable, to the junction.
  elevation(k, site, left, right, (w, base, grade) => {
    const step = grade(0) + 0.05,
      door = opening(0, 1.12, base, 2.2, 0.2)
    masonry(k, w, base, eave, brown, [door], '#4c423c')
    k.box(0, (base + step) / 2, -0.12, 1.12, step - base, 0.3, 'stone:#8f877b')
    k.box(0, (step + 2.2) / 2, -0.2, 1.04, 2.2 - step, 0.012, 'glass:#2f3a42')
    for (const s of [-1, 1]) {
      k.box(s * 0.51, (step + 2.2) / 2, -0.17, 0.1, 2.2 - step, 0.09, timber)
      k.box(s * 0.36, (step + 2.0) / 2, -0.16, 0.08, 2 - step, 0.05, timber)
    }
    for (const [y, h] of [
      [step + 0.14, 0.26],
      [2, 0.09],
      [2.16, 0.08],
    ])
      k.box(0, y, -0.165, 0.92, h, 0.07, timber)
    k.rod(-0.3, step + 0.85, -0.1, -0.3, step + 1.25, -0.1, 0.014, 'metal:#c9ccce', 6)
    k.box(0, eave - 0.2, 0.03, w + 0.06, 0.34, 0.08, timber)
    // Steep gold gable with a pierced panel, turned-up feet and a finial.
    const foot = 2.22,
      peak = 3.12,
      half = 0.66
    flat(k, [[-half + 0.08, foot + 0.05, 0.12], [half - 0.08, foot + 0.05, 0.12], [0, peak - 0.1, 0.12]], 'metal:#8a7037', [0, 0, 1]) // prettier-ignore
    for (const s of [-1, 1]) {
      k.rod(s * half, foot, 0.14, 0, peak, 0.14, 0.045, gold, 6)
      k.rod(s * half, foot, 0.14, s * (half + 0.12), foot + 0.17, 0.14, 0.032, gold, 6)
      // Scrollwork on the panel.
      for (const [u, v, r] of [
        [0.42, 0.14, 0.05],
        [0.29, 0.15, 0.065],
        [0.14, 0.14, 0.055],
        [0.25, 0.3, 0.05],
        [0.12, 0.31, 0.07],
        [0.09, 0.48, 0.055],
      ])
        k.cyl(s * u, foot + v, 0.13, r, r * 0.55, 0.022, 'metal:#b08f42', 7, Math.PI / 2)
    }
    k.rod(-half, foot, 0.14, half, foot, 0.14, 0.04, gold, 6)
    k.cyl(0, peak + 0.13, 0.14, 0.02, 0.055, 0.24, gold, 8)
    k.ball(0, peak + 0.27, 0.14, 0.05, 0.05, 0.05, gold)
    k.rod(0, peak + 0.29, 0.14, 0.09, peak + 0.44, 0.14, 0.02, gold, 6)
  })
  // Plate glass to Newnham Road between dark brick piers.
  elevation(k, site, right, end, (w, base) => {
    const window = opening(0.02, w - 0.78, 0.42, 2.36, 0.14)
    masonry(k, w, base, eave, brown, [window], '#4c423c')
    k.box(window.x, (window.sill + window.head) / 2, -0.12, window.w, window.head - window.sill, 0.012, clear)
    k.box(window.x, 1.4, -1.5, window.w + 0.6, 2.8, 0.06, '#8c8175')
    for (const s of [-1, 1]) {
      k.box(window.x + s * (window.w / 2 + 0.3), 1.4, -0.8, 0.06, 2.8, 1.36, '#786e63')
      k.box(window.x + s * (window.w / 2 - 0.035), 1.39, -0.1, 0.07, 1.94, 0.09, timber)
      k.box(window.x, 1.39 + s * 0.935, -0.1, window.w - 0.14, 0.07, 0.088, timber)
    }
    k.box(window.x, 1.39, -0.1, 0.05, 1.8, 0.07, timber)
    k.box(window.x, 0.2, -0.82, window.w + 0.6, 0.06, 1.36, 'matte:#8b7255')
    k.box(window.x, 2.82, -0.82, window.w + 0.6, 0.04, 1.36, '#b8b1a6')
    // Tables behind the glass.
    for (const x of [-0.85, 0.85]) {
      k.box(x, 0.92, -0.85, 0.75, 0.04, 0.7, 'matte:#8d6a48')
      k.cyl(x, 0.57, -0.85, 0.035, 0.035, 0.68, timber, 6)
      for (const s of [-1, 1]) {
        k.box(x + s * 0.5, 0.66, -0.85, 0.05, 0.86, 0.38, 'matte:#5f4632')
      }
    }
    k.box(window.x, window.sill - 0.03, 0.0, window.w + 0.1, 0.07, 0.24, timber)
    k.box(0, eave - 0.2, 0.03, w + 0.06, 0.34, 0.08, timber)
    brassLamps(k, eave, [-1.15, 0.05, 1.25])
  })
  for (const [a, b] of [
    [yard, notch],
    [notch, wall],
    [wall, joint],
    [joint, party],
    [party, corner],
    [corner, inner],
    [inner, left],
  ])
    elevation(k, site, a, b, (w, base) =>
      masonry(k, w, base, a === yard || a === notch ? flatTop : eave, brown)
    )
  upright(k, end, yard, (w) => face(k, [[-w / 2, -0.3], [w / 2, -0.3], [w / 2, flatTop], [-w / 2, flatTop]], brown)) // prettier-ignore

  // Pyramid over the shop. Its ridge runs back to the adjoining half-timbered gable.
  const half = mix(end, yard, 0.27),
    foot = mix(end, yard, 0.54),
    over = 0.26,
    apex: Point = [-257.95, 5.05, 537.25],
    crown = at(half, 5.05)
  const spread = (p: Vec2, by: number): Vec2 => {
    const l = Math.hypot(p[0] - apex[0], p[1] - apex[2])
    return [p[0] + ((p[0] - apex[0]) * by) / l, p[1] + ((p[1] - apex[2]) * by) / l]
  }
  const drip = eave - 0.02,
    n0 = at(spread(left, over), drip),
    n1 = at(spread(right, over + 0.1), drip),
    w1 = at(outwards([right, end], over)[1], drip),
    east = at([-253.35, 537], flatTop - 0.02)
  flat(k, [n0, n1, apex], roofTile, up)
  flat(k, [n1, w1, crown, apex], roofTile, up)
  flat(k, [east, n0, apex], roofTile, up)
  flat(k, [at(foot, flatTop - 0.02), east, apex], roofTile, up)
  flat(k, [at(foot, flatTop - 0.02), apex, crown], roofTile, up)
  for (const p of [n0, n1, east]) k.rod(...p, ...apex, 0.1, 'slate:#a58d7b', 8)
  k.rod(...apex, ...crown, 0.1, 'slate:#a58d7b', 8)
  // Boards under the eaves and the gutter.
  flat(k, [at(left, eave - 0.03), at(right, eave - 0.03), [n1[0], eave - 0.03, n1[2]], [n0[0], eave - 0.03, n0[2]]], timber, [0, -1, 0]) // prettier-ignore
  flat(k, [at(right, eave - 0.03), at(end, eave - 0.03), [w1[0], eave - 0.03, w1[2]], [n1[0], eave - 0.03, n1[2]]], timber, [0, -1, 0]) // prettier-ignore
  k.rod(n0[0], drip, n0[2], n1[0], drip, n1[2], 0.05, iron, 6)
  k.rod(n1[0], drip, n1[2], w1[0], drip, w1[2], 0.05, iron, 6)
  // Flat back area, in convex pieces.
  const lid = (ring: Vec2[]) => flat(k, ring.map((p) => at(p, flatTop)), 'matte:#75787b', up) // prettier-ignore
  lid([[-253.35, 537], party, joint, wall])
  lid([[-253.35, 537], wall, notch, foot])
  lid([foot, notch, yard])
  k.rod(...at(corner, flatTop), ...at(party, flatTop), 0.05, iron, 6)
  // Weathervane: a mast with four letters on arms and an arrow.
  const [x, y, z] = apex
  k.rod(x, y, z, x, y + 1.25, z, 0.018, iron, 6)
  k.ball(x, y + 0.12, z, 0.07, 0.07, 0.07, iron)
  for (const [u, v] of [
    [1, 0],
    [0, 1],
  ]) {
    k.rod(x - 0.3 * u, y + 0.62, z - 0.3 * v, x + 0.3 * u, y + 0.62, z + 0.3 * v, 0.011, iron, 5)
    for (const s of [-1, 1])
      k.box(x + s * 0.34 * u, y + 0.62, z + s * 0.34 * v, 0.014 + 0.045 * u, 0.09, 0.014 + 0.045 * v, iron)
  }
  k.rod(x - 0.34, y + 0.98, z - 0.12, x + 0.34, y + 0.98, z + 0.12, 0.012, iron, 5)
  k.box(x - 0.26, y + 0.99, z - 0.09, 0.2, 0.17, 0.012, iron, 0, -0.34)
  k.cyl(x + 0.38, y + 0.98, z + 0.135, 0.001, 0.05, 0.12, iron, 6, 0, -0.34, -Math.PI / 2)
}
