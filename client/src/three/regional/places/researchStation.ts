import type { Vec2 } from '../../../geo'
import type { Kit } from '../../kit'
import { flat, rect, wall, type Opening } from '../hillsVillas'
import { cladding } from '../homeModern'
import type { Place } from '../placePainters'
import { along, pave, sheet, shrub } from '../placeParts'
import { origin, point, rails, spans, yaw, type Span } from './plans/researchStation'

// MD Ecology, Eddington environmental statement, September 2025, volume
// 3 part 3, sheets 23–26. The farm buildings have no public entrances.
// https://eddington-cambridge.co.uk/wp-content/uploads/NWC.08_ENVIRONMENTAL-STATEMENT_VOLUME-3_SEPTEMBER-2025_part_3.pdf#page=113
const iron = 'metal:#373937'
const cream = 'render:#dbd9bf'
const stock = 'stock:#f5dc8d:#b09b6f:0.68'
const concrete = 'concrete:#aca795'
const grey = 'metal:#5b605d'
const base = -0.63

// Each roof has a shallow overhang and a folded ridge. Fine crests run
// down the pitch, catching light on the corrugated sheets. The long
// timber sheds sag slightly in the middle.
function pitched(k: Kit, [l, r, s, n, h, t, p = (l + r) / 2]: Span, finish: string, sag = 0) {
  const a = s - 0.123,
    b = n + 0.123,
    y = h - 0.052
  const edge = (u: number, w: number, v: number, z: number) => {
    const mid = (a + b) / 2
    const slope = (from: number, to: number, low: number, high: number) => {
      sheet(
        k,
        [
          [u, v - low, -from],
          [w, z - low, -from],
          [w, z - high, -to],
          [u, v - high, -to],
        ],
        finish
      )
      for (let d = from + 0.089; d < to - 0.022; d += 0.163) {
        const dy = low + ((high - low) * (d - from)) / (to - from) - 0.011
        sheet(
          k,
          [
            [u, v - dy, -d],
            [w, z - dy, -d],
            [w, z - dy, -d - 0.022],
            [u, v - dy, -d - 0.022],
          ],
          'metal:#727470'
        )
      }
    }
    slope(a, mid, 0, sag)
    slope(mid, b, sag, 0)
    for (const d of [a, b])
      k.box(
        (u + w) / 2,
        (v + z) / 2 - 0.049,
        -d,
        Math.hypot(w - u, z - v),
        0.126,
        0.097,
        iron,
        0,
        0,
        Math.atan2(z - v, w - u)
      )
  }
  edge(l - 0.103, p, y, t)
  edge(p, r + 0.103, t, y)
  const depth = (b - a) / 2
  for (const sign of [-1, 1])
    k.box(
      p,
      t - sag / 2,
      -(a + b) / 2 + (sign * depth) / 2,
      0.127,
      0.087,
      depth + 0.046,
      grey,
      -sign * Math.atan2(sag, depth)
    )
  for (const x of [l - 0.084, r + 0.084]) k.box(x, y - 0.03, -(s + n) / 2, 0.109, 0.103, b - a, iron)
}

const end = (l: number, r: number, h: number, t: number, p = (l + r) / 2): Vec2[] => [
  [l, base],
  [r, base],
  [r, h],
  [p, t],
  [l, h],
]
function light(x: number, y: number, w: number, h: number): Opening {
  return {
    ring: rect(x, y, w, h),
    deep: 0.128,
    frame: iron,
    rows: [0.748],
    glass: 'glass:#344748',
    sill: '#4b4537',
  }
}

// Disused A, low steel roof and dark top-hung windows flanking the
// recessed timber door. The small notices are unreadable.
function rendered(k: Kit, span: Span) {
  const [l, r, s, n, h, t, p] = span
  const mid = 16.81
  k.at(0, 0, -s, 0, () => {
    wall(k, end(l, r, h, t, p), cream, [
      ...[12.28, 14.45, 19.1, 21.31].map((x) => light(x, 1.484, 1.116, 1.31)),
      {
        ring: rect(mid, 0.269, 1.359, 2.441),
        frame: '#684a32',
        glass: 'glass:#322f29',
        deep: 0.319,
        cols: [0.5],
        rows: [0.225, 0.833],
        bar: 0.069,
      },
    ])
    k.box(mid, 3.739, 0.078, 0.207, 0.208, 0.192, '#c2b89f')
    k.box(mid, 3.712, 0.179, 0.141, 0.138, 0.022, '#e8dab4')
    for (const [x, y, w, c] of [
      [-0.293, 1.75, 0.241, '#b5b2a5'],
      [0.249, 1.24, 0.29, '#a74855'],
      [0.226, 1.716, 0.381, '#ded4be'],
    ] as const)
      flat(k, mid + x - w / 2, mid + x + w / 2, y, y + 0.157, -0.297, c)
    k.box(mid, 0.153, 0.129, 1.451, 0.202, 0.591, '#7c7465')
    for (const [a, b] of [
      [l, mid - 0.675],
      [mid + 0.675, r],
    ])
      k.box((a + b) / 2, -0.113, 0.016, b - a, 0.823, 0.042, 'brick:#685949')
  })
  k.at(0, 0, -n, Math.PI, () => wall(k, end(-r, -l, h, t, p === undefined ? undefined : -p), cream))
  for (const sign of [-1, 1]) {
    k.at(sign < 0 ? l : r, 0, 0, (sign * Math.PI) / 2, () => {
      const [a, b] = sign < 0 ? [-n, -s] : [s, n]
      wall(k, [a, b, base, h], cream)
      k.box((a + b) / 2, -0.113, 0.016, b - a, 0.823, 0.042, 'brick:#685949')
    })
  }
  pitched(k, span, 'metal:#798282')
}

function grid(x: number, y: number, w: number, h: number, cols = 3): Opening {
  return {
    ...light(x, y, w, h),
    cols: Array.from({ length: cols - 1 }, (_, i) => (i + 1) / cols),
    rows: [0.255, 0.498, 0.747],
    frame: '#d2cec0',
    rim: 0.042,
    bar: 0.024,
    sill: '#754131',
  }
}

// Disused B, sheet 24. Two rows of pale stock, red boarded doors and
// a taller part with a mezzanine. The white drainpipe marks the splice.
function stepped(k: Kit, span: Span) {
  const [l, r, s, n, h, t, p] = span
  const step = 10.673,
    low = 3.08,
    ridge = 5.691
  k.at(0, 0, -s, 0, () => {
    const cuts = [
      grid(2.31, 1.049, 1.394, 1.205),
      grid(6.537, 1.049, 1.354, 1.205),
      grid(4.14, 4.178, 0.927, 0.827, 2),
    ]
    wall(k, end(l, r, h, t, p), stock, cuts)
    k.box(l + 0.42, 2.015, 0.082, 0.084, 4.16, 0.084, '#653928')
    for (const x of [2.31, 6.537]) k.box(x, 2.404, 0.014, 1.71, 0.268, 0.041, '#ac935e')
  })
  k.at(0, 0, -n, Math.PI, () => wall(k, end(-r, -l, low, ridge, p === undefined ? undefined : -p), stock))
  k.at(0, 0, -step, Math.PI, () =>
    wall(
      k,
      [
        [-r, low - 0.14],
        [-l, low - 0.14],
        [-l, h],
        [-(p ?? 4.12), t],
        [-r, h],
      ],
      stock
    )
  )
  k.at(r, 0, 0, Math.PI / 2, () => {
    wall(k, [s, step, base, h], stock)
    wall(k, [step, n, base, low], stock)
  })
  k.at(l, 0, 0, -Math.PI / 2, () => {
    const door = (x: number): Opening => ({
      ring: rect(x, 0.093, 0.941, 2.076),
      deep: 0.109,
      frame: iron,
      glass: 'plank:#89412c',
    })
    wall(k, [-step, -s, base, h], stock, [
      door(-9.56),
      grid(-8.075, 1.074, 0.802, 1.101, 2),
      door(-6.42),
      grid(-2.506, 1.043, 1.518, 1.223, 5),
    ])
    wall(k, [-n, -step, base, low], stock, [
      grid(-15.61, 1.044, 0.78, 1.173, 2),
      grid(-14.21, 1.044, 0.78, 1.173, 2),
      door(-12.682),
      grid(-11.51, 1.044, 0.78, 1.173, 2),
    ])
    for (const [x, w] of [
      [-2.506, 1.853],
      [-6.42, 1.238],
      [-8.075, 1.126],
      [-9.56, 1.238],
    ]) {
      k.box(x, 2.391, 0.012, w, 0.269, 0.039, '#b39d6c')
    }
    for (const x of [-9.56, -6.42, -12.682]) {
      for (let j = -3; j <= 3; j++)
        flat(k, x + j * 0.102, x + j * 0.102 + 0.011, 0.173, 2.097, -0.092, '#562c20')
      flat(k, x - 0.25, x + 0.25, 0.202, 0.48, -0.085, '#452f20')
      for (let i = 0; i < 4; i++)
        flat(k, x - 0.232, x + 0.232, 0.225 + i * 0.069, 0.25 + i * 0.069, -0.079, grey)
      k.box(x - 0.267, 1.014, -0.024, 0.113, 0.035, 0.108, iron)
    }
    for (const d of [step, 5.75]) k.box(-d, 2.018, 0.119, 0.087, 4.383, 0.102, 'metal:#ccc6b7')
    k.rod(-10.64, 2.57, 0.08, -3.927, 2.809, 0.08, 0.016, iron, 5)
    k.rod(-3.927, 2.809, 0.08, -3.307, 1.375, 0.08, 0.016, iron, 5)
    for (let j = 0; j < 10; j++) flat(k, -3.185, -1.827, 1.38 + j * 0.064, 1.401 + j * 0.064, -0.125, '#989587')
  })
  pitched(k, [l, r, s, step, h, t, p], grey)
  pitched(k, [l, r, step + 0.117, n, low, ridge, p], grey)
  for (const [x, y, v] of [
    [2.47, 5.913, 9.116],
    [2.76, 5.231, 15.019],
  ])
    k.cyl(x, y, -v, 0.079, 0.079, 1.774, grey, 8)
}

// Horizontal feather-edge boarding on the older pair. Courses stop
// at the jambs and taper at the two verges.
const timber = '#514e46'
function weatherboards(k: Kit, l: number, r: number, h: number, openings: Opening[], guide?: [number, number]) {
  const outline = guide ? end(l, r, h, guide[1], guide[0]) : rect((l + r) / 2, base, r - l, h - base)
  wall(k, outline, timber, openings)
  flat(k, l, r, base, 0.245, 0.009, '#aaa489')
  const head = guide ? guide[1] : h
  for (let y = 0.28; y < head - 0.06; y += 0.173) {
    let a = l,
      b = r
    if (guide && y > h) {
      const f = (y + 0.025 - h) / (head - h)
      a += (guide[0] - l) * f
      b -= (r - guide[0]) * f
    }
    let x = a
    for (const { ring } of openings) {
      if (y + 0.03 < ring[0][1] || y >= ring[2][1]) continue
      if (x < ring[0][0]) flat(k, x, ring[0][0], y, y + 0.021, 0.011, '#342e28')
      x = ring[1][0]
    }
    if (x < b) flat(k, x, b, y, y + 0.021, 0.011, '#342e28')
  }
}

function boarded(k: Kit, span: Span) {
  const [l, r, s, n, h, t, p = (l + r) / 2] = span
  k.at(0, 0, -n, Math.PI, () => {
    weatherboards(
      k,
      -r,
      -l,
      h,
      [{ ring: rect(11.081, 0.083, 0.95, 1.85), glass: 'plank:#694f37', frame: '#4e3929' }],
      [-p, t]
    )
    for (let j = 0; j < 2; j++) k.box(10.839, 0.347 + j * 1.251, 0.015, 0.483, 0.037, 0.046, iron)
    k.box(-p, 1.949, 0.037, 0.118, 1.98, 0.118, '#545034')
  })
  k.at(0, 0, -s, 0, () => weatherboards(k, l, r, h, [], [p, t]))
  k.at(l, 0, 0, -Math.PI / 2, () => weatherboards(k, -n, -s, h, []))
  k.at(r, 0, 0, Math.PI / 2, () => {
    weatherboards(k, s, n, h, [])
    k.box(s + 0.353, 1.002, 0.016, 0.705, 1.92, 0.074, 'stock:#d6c49c')
    k.box(n - 0.135, 1.034, 0.087, 0.064, 2.138, 0.082, 'metal:#aba89e')
  })
  pitched(k, span, 'metal:#353537')
}

// Shed 2 has two open storage bays. Put the roof structure and dark
// stored sheets behind the barred front. Keep the private threshold
// solid, including the open work bays shown in the survey.
function storage(k: Kit, span: Span) {
  const [l, r, s, n, h, t, p = (l + r) / 2] = span
  k.at(0, 0, -n, Math.PI, () => {
    weatherboards(
      k,
      -r,
      -l,
      h,
      [{ ...light(10.66, 1.18, 0.974, 1.105), rows: [0.49], cols: [0.5], frame: '#655f55' }],
      [-p, t]
    )
    const u = 12.751,
      v = 14.243
    const head = (x: number) => t + ((h - t) * (x + p)) / (-l + p)
    sheet(
      k,
      [
        [u, 0.079, 0.029],
        [v, 0.079, 0.029],
        [v, head(v), 0.029],
        [u, head(u), 0.029],
      ],
      'stock:#eee1aa'
    )
    flat(k, 13.18, 13.372, 2.267, 2.48, 0.048, iron)
  })
  k.at(0, 0, -s, 0, () => weatherboards(k, l, r, h, [], [p, t]))
  k.at(l, 0, 0, -Math.PI / 2, () => weatherboards(k, -n, -s, h, []))
  k.at(r, 0, 0, Math.PI / 2, () => {
    const cut = { ring: rect(-3.704, 0.074, 0.879, 2.131), frame: timber, glass: '#181715', deep: 0.382 }
    const high = {
      ...light(-1.539, 1.211, 2.378, 1.078),
      cols: Array.from({ length: 9 }, (_, i) => (i + 1) / 10),
      rows: [],
      bar: 0.038,
      frame: '#a8a598',
    }
    weatherboards(k, -4.455, n, h, [cut, high])
    weatherboards(k, -9.138, -6.943, h, [])
    weatherboards(k, s, -11.872, h, [])
    for (const [a, b] of [
      [-11.872, -9.138],
      [-6.943, -4.455],
    ]) {
      const x = (a + b) / 2
      k.box(x, 2.534, 0.009, b - a, 0.263, 0.087, timber)
      k.box(x, 1.23, -2.863, b - a, 2.868, 0.098, '#211f1b')
      k.box(x, -0.062, -1.426, b - a, 0.16, 2.846, concrete)
      k.box(x, 2.536, -1.426, b - a, 0.113, 2.852, '#39342e')
      for (const u of [a, b]) {
        k.box(u, 1.224, -1.426, 0.102, 2.754, 2.868, timber)
        k.box(u, 1.201, 0.081, 0.117, 2.737, 0.094, '#877a60')
      }
      for (let j = 0; j < 3; j++)
        k.box(
          x + 0.31 * j,
          0.664,
          -1.429 - 0.285 * j,
          0.791,
          1.341,
          0.105,
          j === 1 ? '#393936' : '#524c42',
          0.136,
          0.093
        )
    }
  })
  pitched(k, span, 'metal:#474748')
}

// Sheds 3–6 are boarded up. Their dark vertical planks, paired leaves,
// low concrete plinths and the little warning plates identify the row.
function row(k: Kit, span: Span, board: string) {
  const [l, r, s, n, h, t, p = (l + r) / 2] = span
  for (const d of [s, n]) {
    k.at(0, 0, -d, d === s ? 0 : Math.PI, () => {
      const a = d === s ? l : -r,
        b = d === s ? r : -l,
        mid = d === s ? p : -p
      flat(k, a, b, base, 0.212, 0, concrete)
      cladding(k, [a, b], [0.212, h], 0, 'plank:' + board)
      k.tri([a, h, 0], [b, h, 0], [mid, t, 0], board)
      for (let u = a + 0.2; u < b - 0.05; u += 0.2) {
        const y = h + (t - h) * Math.min((u - a) / (mid - a), (b - u) / (b - mid))
        flat(k, u - 0.008, u + 0.008, h, y, 0.012, '#302e2c')
      }
      if (d !== n) return
      for (const sign of [-1, 1]) {
        const x = mid + sign * 0.79
        k.box(x, 1.014, 0.05, 1.568, 2.278, 0.112, board)
        for (let j = -3; j <= 3; j++)
          flat(k, x + j * 0.197 - 0.009, x + j * 0.197 + 0.009, -0.095, 2.151, 0.117, '#33312c')
        for (const y of [0.322, 1.96]) k.box(x + sign * 0.379, y, 0.134, 0.771, 0.053, 0.033, iron)
        k.box(x - sign * 0.65, 0.966, 0.158, 0.074, 0.21, 0.051, 'metal:#aca490')
      }
      k.box(mid, 2.238, 0.079, 3.35, 0.195, 0.166, '#292824')
    })
  }
  for (const sign of [-1, 1])
    k.at(sign < 0 ? l : r, 0, 0, (sign * Math.PI) / 2, () => {
      const a = sign < 0 ? -n : s,
        b = sign < 0 ? -s : n
      flat(k, a, b, base, 0.212, 0, concrete)
      cladding(k, [a, b], [0.212, h], 0, 'plank:' + board)
      for (let u = a + 0.194; u < b; u += 4.25) k.box(u, 0.993, 0.046, 0.107, 2.049, 0.109, '#3e3934')
      if (sign < 0) flat(k, a + 0.45, a + 0.72, 1.61, 1.827, 0.029, '#c1993e')
    })
  pitched(k, span, 'metal:#535553', 0.072)
}

type Building = (k: Kit, span: Span) => void
function study(draw: Building) {
  return (k: Kit, site: { id: string }) => k.at(origin[0], 0, origin[1], yaw, () => draw(k, spans[site.id]))
}
export default {
  homes: {
    w155194972: study(rendered),
    w155194959: study(stepped),
    w155194956: study(boarded),
    w155194946: study(storage),
    w155194952: study((k, span) => row(k, span, '#53504b')),
    w155194967: study((k, span) => row(k, span, '#585652')),
    w155194947: study((k, span) => row(k, span, '#49494c')),
    w155194960: study((k, span) => row(k, span, '#575650')),
  },
  *paint(k) {
    const patch = (l: number, r: number, s: number, n: number, y: number, finish: string) =>
      pave(k, [point(l, s), point(r, s), point(r, n), point(l, n)], y, finish)
    // Concrete ramp and staggered joints across the lower service yard.
    patch(-9.93, 0.26, 0.29, 24.54, 0.014, 'concrete:#a49880')
    patch(-14.02, -9.93, 17.34, 24.54, 0.014, 'concrete:#a49880')
    for (let i = 0; i < 6; i++) {
      const d = 1.13 + i * 3.922
      patch(-9.93, 0.26, d, d + 0.033, 0.025, '#5f5b46')
    }
    for (const u of [-9.47, -5.759, -2.126]) patch(u, u + 0.028, 0.29, 24.54, 0.023, '#666248')
    patch(-66.19, -14.02, 23.316, 24.54, 0.014, 'concrete:#a99f86')
    for (const id of ['w155194952', 'w155194967', 'w155194947', 'w155194960']) {
      const [l, r, , d] = spans[id]
      patch(l + 0.538, r - 0.538, d, 23.316, 0.014, 'concrete:#9a917e')
    }
    yield
    // The short slabs and shrubs frame A's central door. Leave the
    // threshold clear and the wall just visible behind the hedge.
    for (let i = 0; i < 8; i++) {
      const d = -8.689 - i * 0.861
      patch(16.175, 17.501, d - 0.832, d, 0.013, 'concrete:#928e75')
    }
    for (const u of [10.959, 12.118, 13.282]) shrub(k, ...point(u, -10.215), 1.52, '#839840')
    yield
    for (const [i, line] of rails.entries()) {
      along(k, line, i === 0 ? 6 : 2.31, (size, _, last) => {
        const post = (x: number) => k.box(x, 0.605, 0, 0.119, 1.423, 0.123, '#756c50')
        post(-size / 2)
        if (last) post(size / 2)
        for (const y of [0.33, 0.717, 1.161])
          k.box(0, y, 0, size - 0.108, i === 0 ? 0.063 : 0.128, 0.072, i === 0 ? grey : '#817b5e')
      })
      yield
    }
  },
} satisfies Place
