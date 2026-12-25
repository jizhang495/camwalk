import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import {
  both,
  bow,
  brick,
  dark,
  dressing,
  flat,
  frame,
  glassCap,
  inForbes,
  lead,
  lunette,
  shade,
  sheetTo,
  side,
  slab,
  worn,
} from './forbesParts'
import type { P3 } from './placeParts'

// The east half of the Forbes Mellon Library: half an octagon in the grey brick
// and stone of Scott's ranges, with the lantern behind it.
// Arup Journal 3/1987, page 8 (plans), page 9 (drawing), page 11 (from the arch of
// the court) and page 12 (the blank east side through the gate):
// https://www.arup.com/globalassets/downloads/arup-journal/the-arup-journal-1987-issue-3.pdf
// https://commons.wikimedia.org/wiki/File:Clare_College_Memorial_Court_02.JPG (7 September 2013)
// Both diagonal sides have the tall window. The east side has a sunk brick panel over
// a stone seat. The survey puts the outer wall at 7.1 m, the cornice at 8.6 m, 1.5 m
// further in, and the lantern at 11.8 m.
const wall = 7.1,
  top = 8.62,
  plinth = 0.74,
  band = [5.03, 5.3],
  string = [5.62, 5.92],
  opening = 1.75,
  spring = 5.75
const [w0, n0, e0, d0] = [15.3, 10.85, 27, 4.47]
/** Outer corners from the west end of the south side, round the east front. */
const outer: Vec2[] = [
  [w0, 9.3],
  [w0, n0],
  [20.54, n0],
  [e0, d0],
  [e0, -d0],
  [20.54, -n0],
  [w0, -n0],
  [w0, -9.3],
]
/** The cornice stands behind a flat ledge. */
const inner: Vec2[] = [
  [w0, 9.42],
  [19.95, 9.42],
  [25.55, 3.87],
  [25.55, -3.87],
  [19.95, -9.42],
  [w0, -9.42],
]
const glass = 'glass:#53626b',
  bar = '#efeee8'

/** Corner bands of brick, long and short by turns. */
function quoins(k: Kit, w: number, ends: number[]) {
  const n = 20,
    step = (band[0] - plinth - 0.02) / n
  for (const s of ends)
    for (let i = 0; i < n; i++) {
      const l = i % 2 ? 0.5 : 0.76
      k.box(s * (w / 2 - l / 2 + 0.012), plinth + 0.02 + (i + 0.5) * step, 0.012, l, step - 0.032, 0.05, brick)
    }
}

/** The tall window: a glazed box in a deep arch. */
function window(k: Kit) {
  const half = 1.46,
    z = -0.26,
    low = 1.52,
    high = 5.68,
    back = -1.2
  // Stone jambs of the arch above the string course, then the barrel.
  for (const s of both) slab(k, s * (opening + 0.3), 0.6, string[1], wall, 0.02, 1.4, dressing)
  bow(k, 0, spring, -0.7, opening + 0.14, [-Math.PI / 2, Math.PI / 2], 20, 0.28, 1.5, dressing)
  bow(k, 0, spring, 0.02, opening + 0.05, [-Math.PI / 2, Math.PI / 2], 20, 0.1, 0.12, 'portland:#f4f0e6')
  slab(k, 0, 2 * opening, -0.3, spring, back, 0.1, '#d6cebd')
  // Lunette at the back, with an inner ring and three spokes.
  lunette(k, spring, opening, back + 0.02, glass)
  k.box(0, spring, back + 0.05, 2 * opening, 0.09, 0.09, bar)
  bow(k, 0, spring, back + 0.05, opening - 0.04, [-Math.PI / 2, Math.PI / 2], 18, 0.08, 0.09, bar)
  bow(k, 0, spring, back + 0.05, 1.24, [-Math.PI / 2, Math.PI / 2], 16, 0.05, 0.06, bar)
  for (const t of [-0.8, 0, 0.8])
    k.box(1.47 * Math.sin(t), spring + 1.47 * Math.cos(t), back + 0.05, 0.05, 0.46, 0.06, bar, 0, 0, -t)
  // The box stands on a stone base and shows its sides within the opening.
  slab(k, 0, 2 * half, -0.3, 1.4, z + 0.02, 1, dressing)
  slab(k, 0, 2 * half + 0.05, -0.3, 0.2, z + 0.05, 1, dressing)
  slab(k, 0, 2 * half + 0.12, 1.4, low, z + 0.09, 1.05, dressing)
  slab(k, 0, 2 * half - 0.04, low, high, z, 0.93, glass)
  slab(k, 0, 2 * half + 0.04, high - 0.03, high + 0.06, z + 0.05, 1, bar)
  const rows = 6,
    h = high - low
  for (let i = 0; i <= 6; i++) {
    const x = (i / 6 - 0.5) * (2 * half - 0.05)
    k.box(x, low + h / 2, z + 0.02, i % 6 ? 0.036 : 0.06, h, 0.05, bar)
  }
  const levels = [
    ...Array.from({ length: rows + 1 }, (_, i) => low + 0.02 + (i / rows) * (h - 0.24)),
    high - 0.04,
  ]
  for (const y of levels) {
    k.box(0, y, z + 0.018, 2 * half, 0.036, 0.045, bar)
    for (const s of both) k.box(s * half, y, z - 0.45, 0.05, 0.036, 0.9, bar)
  }
  for (const s of both) for (const v of [-0.45, -0.9]) k.box(s * half, low + h / 2, z + v, 0.05, h, 0.04, bar)
}

/** One side of the outer wall. The parts share its bands and corner bricks. */
function face(k: Kit, w: number, kind: 'window' | 'panel' | 'plain', ends: number[]) {
  const runs: [number, number][] =
    kind === 'window' ? both.map((s) => [(s * (w / 2 + opening)) / 2, w / 2 - opening]) : [[0, w]]
  const deep = kind === 'window' ? 1.32 : 0.4
  for (const [x, l] of runs) {
    // Let each band meet the next one round the corner.
    const lap = (out: number) => {
      const add = 2 * out * 0.4142
      return kind === 'window' ? [x + (Math.sign(x) * add) / 4, l + add / 2] : [x, l + add]
    }
    const course = (low: number, high: number, out: number, finish: string) => {
      const [c, long] = lap(out)
      slab(k, c, long, low, high, out, deep, finish)
    }
    if (kind === 'panel') {
      const sunk = 2.2
      slab(k, 0, 2 * sunk, 0.3, band[0], -0.22, 0.3, brick)
      for (const s of both) slab(k, (s * (w / 2 + sunk)) / 2, w / 2 - sunk, plinth, band[0], 0, deep, brick)
      // The stone seat runs across the panel, over a dark recess.
      for (const s of both)
        slab(k, (s * (w / 2 + sunk)) / 2 + s * 0.008, w / 2 - sunk + 0.016, -0.3, plinth, 0.04, deep, dressing)
      slab(k, 0, 2 * sunk, -0.3, 0.42, -0.2, 0.2, '#57504a')
      slab(k, 0, 2 * sunk + 0.5, 0.42, plinth, 0.33, 0.6, dressing)
      slab(k, 0, 2 * sunk + 0.54, plinth - 0.1, plinth + 0.015, 0.36, 0.62, dressing)
    } else {
      slab(k, x, l, plinth, band[0], 0, deep, brick)
      course(-0.3, plinth - 0.16, 0.03, dressing)
      course(plinth - 0.16, plinth, 0.055, dressing)
    }
    course(band[0], band[1], 0.012, dressing)
    slab(k, x, l, band[1], string[0], 0, deep, brick)
    course(string[0], string[0] + 0.14, 0.06, dressing)
    course(string[0] + 0.14, string[1], 0.15, dressing)
    slab(k, x, l, string[1], wall - 0.11, 0, deep, brick)
    slab(k, x, l, wall - 0.11, wall, 0.012, deep, shade)
  }
  quoins(k, w, ends)
  if (kind === 'window') window(k)
}

/** Brick, a stone frieze with square recesses, then the coping. */
function cornice(k: Kit, w: number, count: number) {
  const pitch = 0.74,
    hole = 0.28,
    [low, high] = [7.98, 8.32]
  slab(k, 0, w, wall - 0.05, 7.82, 0, 0.3, brick)
  slab(k, 0, w + 0.05, 7.82, low, 0.06, 0.4, dressing)
  slab(k, 0, w, low, high, -0.2, 0.15, 'portland:#a9a394')
  const start = (-count * pitch) / 2
  for (let i = 0; i < count - 1; i++)
    slab(k, start + (i + 1) * pitch, pitch - hole, low, high, 0.02, 0.24, dressing)
  const rest = w / 2 - (count * pitch) / 2 + (pitch - hole) / 2
  for (const s of both) slab(k, s * (w / 2 - rest / 2 + 0.008), rest + 0.016, low, high, 0.02, 0.24, dressing)
  slab(k, 0, w + 0.09, high, high + 0.12, 0.1, 0.42, dressing)
  slab(k, 0, w + 0.15, high + 0.12, top, 0.17, 0.5, worn)
}

/** Flat roof falling from the lantern to the parapets, then the lantern. */
function lantern(k: Kit) {
  const middle: Vec2 = [11.75, 0],
    west: Vec2[] = [
      [w0, -8.6],
      [3.1, -8.6],
      [3.1, 8.6],
      [w0, 8.6],
    ]
  const ring = [...inner.map((p): P3 => [p[0], 8.35, p[1]]), ...west.map((p): P3 => [p[0], 8.75, p[1]])]
  ring.forEach((p, i) => {
    const q = ring[(i + 1) % ring.length]
    sheetTo(k, [p, q, [middle[0], 9.2, middle[1]]], flat, [0, 1, 0])
  })
  k.at(...([middle[0], 0, middle[1], 0] as const), () => {
    const turn = Math.PI / 8,
      wide = 4.1,
      neck = 1.32,
      [foot, head] = [8.9, 10.72]
    const at = (r: number, y: number, i: number): P3 => {
      const t = turn + (i * Math.PI) / 4
      return [r * Math.sin(t), y, r * Math.cos(t)]
    }
    for (let i = 0; i < 8; i++) {
      const [a, b, c, d] = [
        at(wide, foot + 0.35, i),
        at(wide, foot + 0.35, i + 1),
        at(neck, head, i + 1),
        at(neck, head, i),
      ]
      sheetTo(k, [a, b, c, d], lead, [a[0] + b[0], 3, a[2] + b[2]])
      sheetTo(k, [at(wide, foot - 0.2, i), at(wide, foot - 0.2, i + 1), b, a], 'metal:#8c9497', [
        a[0] + b[0],
        0,
        a[2] + b[2],
      ])
      k.rod(...a, ...d, 0.035, 'metal:#a9b1b3', 5)
      // Standing seams.
      for (const s of [0.25, 0.5, 0.75]) {
        const mix = (p: P3, q: P3): P3 => p.map((v, j) => v + (q[j] - v) * s) as P3
        const [from, to] = [mix(a, b), mix(d, c)]
        k.rod(from[0], from[1] + 0.01, from[2], to[0], to[1] + 0.01, to[2], 0.018, 'metal:#a9b1b3', 4)
      }
      // Upright panes below the glass cap.
      const [e, f] = [at(neck, head + 0.42, i + 1), at(neck, head + 0.42, i)]
      sheetTo(k, [d, c, e, f], 'glass:#6d808a', [a[0] + b[0], 0, a[2] + b[2]])
      k.rod(...d, ...f, 0.04, 'enamel:#8b9a9c', 5)
    }
    glassCap(k, neck + 0.12, head + 0.42, 11.85, 8, turn, 2)
  })
}

/** The canted walls that join the octagon to the ranges of the court. */
function links(k: Kit) {
  const slope = (z: number) => 6.6 + 0.7 * (11.4 - Math.abs(z)) - 0.06
  for (const s of both) {
    const near: Vec2 = [14.3, s * 9.5],
      far: Vec2 = s < 0 ? [10.3, -13.45] : [10.35, 13.25]
    const ends: [Vec2, Vec2] = s < 0 ? [near, far] : [far, near]
    const low = slope(far[1]),
      high = slope(near[1])
    side(k, ...ends, (w) => {
      slab(k, 0, w, plinth, low, 0, 0.3, brick)
      sheetTo(
        k,
        [
          [-w / 2, low, 0],
          [w / 2, low, 0],
          [(s * w) / 2, high, 0],
        ],
        brick,
        [0, 0, 1]
      )
      // A door in a stone case leads through to Ashby Court.
      const x = s * 0.2
      for (const [a, b] of [
        [-w / 2, x - 0.98],
        [x + 0.98, w / 2],
      ])
        slab(k, (a + b) / 2, b - a, -0.3, plinth, 0.04, 0.34, dressing)
      for (const t of both) slab(k, x + t * 0.86, 0.26, -0.3, 2.5, 0.08, 0.4, dressing)
      slab(k, x, 1.98, 2.5, 2.8, 0.08, 0.4, dressing)
      slab(k, x, 2.12, 2.8, 2.9, 0.15, 0.4, dressing)
      slab(k, x, 1.46, -0.2, 2.5, 0.035, 0.05, dark)
      for (const t of [-0.69, -0.02, 0.69]) k.box(x + t, 1.2, 0.05, 0.075, 2.6, 0.06, frame)
      for (const y of [0.12, 2.1, 2.46]) k.box(x, y, 0.052, 1.42, 0.09, 0.055, frame)
      slab(k, x, 1.7, -0.3, 0.02, 0.38, 0.4, 'portland:#c2bcae')
      if (s < 0) return
      // The round window over the south door. The drawing shows none to the north.
      k.at(x, 4.3, 0.02, 0, () => {
        const r = 0.42
        lunette(k, 0, r, 0, dark)
        k.at(0, 0, 0, 0, () => {
          for (let i = 0; i < 12; i++) {
            const [a, b] = [i, i + 1].map((j) => Math.PI + (j * Math.PI) / 12)
            k.tri([0, 0, 0], [r * Math.cos(a), r * Math.sin(a), 0], [r * Math.cos(b), r * Math.sin(b), 0], dark)
          }
        })
        bow(k, 0, 0, 0.02, r + 0.09, [0, 2 * Math.PI], 20, 0.18, 0.1, dressing)
        k.box(0, 0, 0.012, 0.04, 2 * r, 0.03, frame)
        k.box(0, 0, 0.012, 2 * r, 0.04, 0.03, frame)
      })
    })
    // Its narrow end and the short wall beside the octagon.
    side(k, ...((s < 0 ? [far, [10.0, far[1]]] : [[10.0, far[1]], far]) as [Vec2, Vec2]), (w) =>
      slab(k, 0, w, -0.3, low, 0, 0.3, brick)
    )
    side(
      k,
      ...((s < 0
        ? [
            [w0, -9.32],
            [near[0] - 0.2, -9.32],
          ]
        : [
            [near[0] - 0.2, 9.32],
            [w0, 9.32],
          ]) as [Vec2, Vec2]),
      (w) => {
        slab(k, 0, w, -0.3, high + 0.1, 0, 0.3, brick)
        slab(k, 0, w, -0.3, plinth, 0.04, 0.3, dressing)
      }
    )
  }
}

export function forbesOctagon(k: Kit) {
  inForbes(k, () => {
    const kinds = ['plain', 'plain', 'window', 'panel', 'window', 'plain', 'plain'] as const
    const ends = [[], [1], both, both, both, [-1], []]
    kinds.forEach((kind, i) => side(k, outer[i], outer[i + 1], (w) => face(k, w, kind, ends[i])))
    const counts = [5, 9, 8, 9, 5]
    counts.forEach((count, i) => side(k, inner[i], inner[i + 1], (w) => cornice(k, w, count)))
    // Lead on the ledge between the two walls.
    const ledge = outer.slice(1, -1)
    ledge.slice(1).forEach((b, i) => {
      const a = ledge[i],
        [c, d] = [inner[i], inner[i + 1]]
      const strip = (p: Vec2, q: Vec2, r: Vec2, s: Vec2) =>
        sheetTo(
          k,
          [
            [p[0], wall - 0.02, p[1]],
            [q[0], wall - 0.02, q[1]],
            [r[0], wall + 0.08, r[1]],
            [s[0], wall + 0.08, s[1]],
          ],
          lead,
          [0, 1, 0]
        )
      if (kinds[i + 1] !== 'window') return strip(a, b, d, c)
      // The vault over a tall window stands up through the ledge.
      const reach = (opening + 0.26) / Math.hypot(b[0] - a[0], b[1] - a[1])
      const by = (p: Vec2, q: Vec2, s: number): Vec2 => [
        (p[0] + q[0]) / 2 + s * reach * (b[0] - a[0]),
        (p[1] + q[1]) / 2 + s * reach * (b[1] - a[1]),
      ]
      strip(a, by(a, b, -1), by(c, d, -1), c)
      strip(by(a, b, 1), b, d, by(c, d, 1))
    })
    // The cornice returns at its west ends, above the tiled roof.
    for (const s of both)
      side(
        k,
        ...((s < 0
          ? [
              [w0, -9.42],
              [w0, -8.5],
            ]
          : [
              [w0, 8.5],
              [w0, 9.42],
            ]) as [Vec2, Vec2]),
        (w) => {
          slab(k, 0, w, wall, top - 0.2, 0, 0.3, brick)
          slab(k, 0, w + 0.2, top - 0.2, top, 0.12, 0.4, worn)
        }
      )
    links(k)
    lantern(k)
  })
}
