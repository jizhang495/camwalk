import type { Kit } from '../kit'
import { panel } from '../wallPanel'
import { masonry } from './ansteyOutbuildings'
import { glazed, pitched, sheet, stack, type P3 } from './placeParts'
import type { Range } from './places/plans/ansteyFarm'
import {
  detached,
  end,
  kitchen,
  north,
  returnRoof,
  rooflet,
  slate,
  south,
  stackBase,
  storeys,
  tail,
} from './places/plans/highStreetCottages'

const rose = 'brick:#94725d:#aa8c72:0.58'
const soot = 'brick:#824d3b:#89786b:0.8'
const lime = 'render:#cabb9a'
const dark = 'enamel:#322e2a'
const trim = '#f0ece3'
const sage = '#a7b1a6'

// The photographs show slightly different light counts in each opening,
// with dark architraves at No. 22 and pale lead bars along the pair.
function panes(
  k: Kit,
  x: number,
  y: number,
  w: number,
  h: number,
  lights: number,
  frame: string,
  lead = false
) {
  const cy = y + h / 2
  glazed(k, x, y, w, h, { frame, lights, glass: lead ? 'glass:#746d61' : 'glass:#5e6765', sill: '' })
  const bar = lead ? '#675f53' : frame
  for (let i = 1; i < (lead ? 4 : 2); i++)
    panel(k, x, y + (h * i) / (lead ? 4 : 2), 0.036, w - 0.046, lead ? 0.013 : 0.024, bar)
  if (lead)
    for (let i = 0; i < lights; i++)
      panel(k, x + w * ((i + 0.5) / lights - 0.5), cy, 0.037, 0.013, h - 0.046, bar)
}

type Brow = [centre: number, width: number]
const single: Brow[] = [[2.363, 1.018]]
const pair: Brow[] = [
  [1.814, 1.148],
  [7.161, 1.016],
  [13.085, 1.163],
]

// A thick cut edge rises around each cheek. The underside and arch share
// the same profile, keeping the plaster closed from the low pavement view.
function thatch(k: Kit, range: Range, eyes: Brow[], brick: string) {
  const [l, r, b, f] = range,
    solo = range === detached,
    centre = (b + f) / 2
  const low = solo ? 1.879 : 2.614
  const top = (x: number) => (solo ? 6.54 + 0.038 * x : 6.926 + 0.004 * x)
  const left = l - (range === north ? 0 : 0.217),
    right = r + (range === south ? 0 : 0.23)
  const profile: [number, number][] = [[left, 0]]
  for (const [x, w] of eyes) {
    const half = w / 2
    profile.push([x - half - 0.226, 0], [x - half - 0.072, 0.029], [x - half - 0.049, 0.251])
    const curve: [number, number][] = []
    for (let j = 0; j <= 12; j++) {
      const t = (Math.PI * j) / 12
      curve.push([x - half * Math.cos(t), (solo ? 0.952 : 0.932) + 0.292 * Math.sin(t)])
    }
    profile.push(...curve, [x + half + 0.049, 0.251], [x + half + 0.072, 0.029], [x + half + 0.226, 0])
    sheet(
      k,
      [
        [x - half - 0.068, low + 0.195, f + 0.003],
        [x + half + 0.068, low + 0.195, f + 0.003],
        ...curve.reverse().map(([u, h]): P3 => [u, low + h + 0.049, f + 0.003]),
      ],
      brick
    )
  }
  profile.push([right, 0])

  const straw = solo ? 'thatch:#565443' : 'thatch:#494633'
  const cut = 'thatch:#3e372a'
  for (const side of [1, -1]) {
    const sections = side > 0 ? profile : [profile[0], profile[profile.length - 1]]
    const row = ([x, lift]: [number, number]): P3[] => {
      const h = top(x),
        edge = f - centre + 0.37 - lift * 0.171
      const pt = (y: number, z: number): P3 => [x, y, centre + side * z]
      return [
        pt(low + lift, f - centre - 0.051),
        pt(low + lift, edge - 0.091),
        pt(low + lift + 0.056, edge),
        pt(low + lift + 0.198, edge - 0.028),
        pt(low + lift * 0.68 + 0.743, edge - 0.32),
        pt(h - 1.35 + lift * 0.036, 1.199),
        pt(h - 0.26, 0.274),
        pt(h, 0),
      ]
    }
    for (let i = 1; i < sections.length; i++) {
      const a = row(sections[i - 1]),
        q = row(sections[i])
      for (let n = 1; n < a.length; n++) {
        const band = [a[n - 1], q[n - 1], q[n], a[n]]
        sheet(k, side < 0 ? band.reverse() : band, n < 3 ? cut : straw)
      }
    }
    // Keep the party line open between the two halves of the same roof.
    for (const x of [left, right]) {
      if (x === l || x === r) continue
      const points = row([x, 0])
      for (let i = 4; i < points.length; i++) {
        const [a, y, z] = points[i - 1],
          [u, v, t] = points[i]
        const face: P3[] = [
          points[i - 1],
          points[i],
          [u, v - 0.369, t - side * 0.059],
          [a, y - 0.369, z - side * 0.059],
        ]
        sheet(k, (x === right) === side > 0 ? face.reverse() : face, cut)
      }
    }
    // The freestanding cottage has a scalloped block ridge. The adjoining
    // pair has a plain weathered ridge and only the end stacks stand proud.
    const cap = (x: number, drop: number, out = 0): P3 => [
      x,
      top(x) + 0.078 - drop,
      centre + side * (drop * 0.884 + out),
    ]
    const count = solo ? 10 : 1
    const step = (right - left) / count
    for (let i = 0; i < count; i++) {
      const a = left + i * step,
        depth = solo ? 0.143 : 0
      let prev = a,
        y = 0.394
      for (let j = 1; j <= (solo ? 6 : 1); j++) {
        const t = solo ? j / 6 : 1,
          x = a + t * step,
          h = 0.394 + depth * Math.sin(Math.PI * t)
        const face = [cap(prev, y, 0.085), cap(x, h, 0.085), cap(x, 0), cap(prev, 0)]
        const rim = [cap(prev, y), cap(x, h), cap(x, h, 0.085), cap(prev, y, 0.085)]
        sheet(k, side > 0 ? face : face.reverse(), 'thatch:#494636')
        sheet(k, side > 0 ? rim : rim.reverse(), cut)
        prev = x
        y = h
      }
    }
  }
  for (const [x, s] of [
    [l, -1],
    [r, 1],
  ]) {
    if (x === left || x === right) continue
    const gable: P3[] = [
      [x, low + 0.206, b],
      [x, low + 0.206, f],
      [x, top(x) - 0.14, centre],
    ]
    sheet(k, s > 0 ? gable.reverse() : gable, brick)
    for (const z of [b, f])
      k.rod(
        x + s * 0.028,
        low + 0.287,
        z,
        x + s * 0.028,
        top(x) - 0.219,
        centre,
        0.075,
        solo ? dark : 'weatheredOak:#a27a50',
        4
      )
  }
}

// A slate range behind the flint screen appears in both the estate agent's
// view and the February 2019 walk north. The side passage stays behind its gate.
function slateWing(k: Kit) {
  const [l, r, b, f] = slate
  const grey = 'slate:#888785',
    board = 'weatheredOak:#79797b'
  masonry(k, slate, 2.383, rose)
  k.at((l + r) / 2, 0, (b + f) / 2, 0, () =>
    pitched(k, {
      w: (r - l) / 2,
      d: (f - b) / 2,
      eaves: 2.383,
      ridge: 6.312,
      finish: grey,
      wall: rose,
      over: 0.087,
      verge: 0.078,
      trim: dark,
    })
  )
  for (const [x, z] of [
    [-6.388, 1.034],
    [-3.707, 0.851],
  ]) {
    k.at(x, 0, z, 0, () => {
      k.box(0, 3.706, -0.523, 1.381, 1.576, 1.098, board)
      k.at(0, 0, -0.541, Math.PI / 2, () =>
        pitched(k, {
          w: 0.651,
          d: 0.691,
          eaves: 4.486,
          ridge: 5.319,
          finish: grey,
          wall: board,
          trim: dark,
          over: 0.109,
          verge: 0.04,
        })
      )
      k.at(0, 0, 0.044, 0, () => panes(k, 0, 3.314, 1.094, 0.916, 2, trim))
    })
  }
  stack(k, -6.421, -1.223, 5.628, 6.446, soot, 1)
  for (const x of [-6.784, -3.77]) k.at(x, 0, f, 0, () => panes(k, 0, 0.791, 0.932, 1.359, 2, dark))
  masonry(k, tail, 3.387, rose)
  k.at((tail[0] + tail[1]) / 2, 0, (tail[2] + tail[3]) / 2, Math.PI / 2, () =>
    pitched(k, {
      w: (tail[3] - tail[2]) / 2,
      d: (tail[1] - tail[0]) / 2,
      eaves: 3.387,
      ridge: 6.391,
      finish: grey,
      wall: rose,
      over: 0.087,
      trim: dark,
    })
  )
}

export function detachedCottage(k: Kit) {
  const [l, r, , f] = detached
  masonry(k, detached, 2.104, rose)
  thatch(k, detached, single, rose)
  stack(k, -0.272, -0.652, 5.928, 7.612, 'brick:#956450:#8f7860:0.57')
  k.box(-0.271, 6.377, -0.137, 1.162, 0.139, 0.583, 'metal:#918d81', 0.487)
  k.at(0, 0, f, 0, () => {
    k.box((l + r) / 2, 0.149, 0.018, r - l, 0.397, 0.068, 'brick:#443f3a:#4d4741:0.7')
    for (const [x, y, w, h] of [
      [0.476, 0.581, 0.815, 0.758],
      [3.25, 0.476, 1.043, 0.929],
      [6.599, 0.623, 0.872, 0.759],
    ]) {
      k.box(x, y + h / 2, 0.016, w + 0.181, h + 0.173, 0.075, dark)
      k.box(x, y - 0.06, 0.067, w + 0.217, 0.062, 0.196, dark)
      k.at(0, 0, 0.047, 0, () => panes(k, x, y, w, h, w > 1 ? 4 : 3, trim))
      k.box(x, y + h + 0.131, 0.01, w + 0.177, 0.119, 0.059, 'brick:#b68b68:#b7a489:0.68')
    }
    panes(k, 2.363, 2.19, 0.824, 0.803, 2, sage)
    k.box(2.363, 2.131, 0.057, 0.969, 0.066, 0.138, trim)
  })
  slateWing(k)
  masonry(k, kitchen, 3.096, rose)
  k.at((kitchen[0] + kitchen[1]) / 2, 0, (kitchen[2] + kitchen[3]) / 2, Math.PI / 2, () =>
    pitched(k, {
      w: (kitchen[3] - kitchen[2]) / 2,
      d: (kitchen[1] - kitchen[0]) / 2,
      eaves: 3.096,
      ridge: 5.207,
      finish: 'slate:#696567',
      wall: rose,
      trim: dark,
      over: 0.114,
    })
  )
  k.at(kitchen[1], 0, 0, Math.PI / 2, () => panes(k, 6.458, 0.85, 1.903, 1.137, 3, trim))
}

// The stepped panel door in the middle of the sweep is marked 24.
// Both surviving street doors have a low head and a dark threshold.
function door(k: Kit, x: number, y: number, width: number, height: number, number: string) {
  const paint = number === '24' ? 'enamel:#354451' : 'enamel:#2e2826'
  const c = y + height / 2
  k.box(x, c, 0.049, width, height, 0.098, paint)
  for (const side of [-1, 1]) {
    const u = x + side * width * 0.219
    k.box(
      x + (side * (width + 0.068)) / 2,
      c,
      0.044,
      0.073,
      height + 0.123,
      0.116,
      number === '24' ? dark : trim
    )
    for (const [h, d] of [
      [0.257, 0.324],
      [0.582, 0.228],
      [0.818, 0.184],
    ]) {
      panel(k, u, y + height * h, 0.103, 0.347 * width, d * height, '#171d20')
      panel(k, u, y + height * h, 0.108, 0.347 * width - 0.038, d * height - 0.037, paint)
    }
  }
  k.box(x, y + height + 0.035, 0.044, width + 0.152, 0.081, 0.116, number === '24' ? dark : trim)
  k.box(x, y - 0.048, 0.109, width + 0.138, 0.122, 0.237, 'stone:#676059')
  k.box(x - 0.296, c + 0.047, 0.137, 0.05, 0.144, 0.07, 'metal:#c3b193')
  k.sign(x, c + height * 0.31, 0.123, 0.174, 0.124, number, 'transparent', '#eee3cd', 0, { border: false })
}

// Small tiled lean-tos at both ends. The west-facing wall of the
// southerly one is mostly hidden behind the long boarded screen.
function lean(k: Kit, [l, r, b, f]: Range, direction: number, wall: string) {
  const low = direction > 0 ? 2.174 : 2.196,
    high = direction > 0 ? 3.49 : 3.082
  const a = direction > 0 ? l : r,
    u = direction > 0 ? r : l
  k.box((l + r) / 2, (low - 0.323) / 2, (f + b) / 2, r - l, low + 0.323, f - b, wall)
  for (const z of [b, f]) {
    const tri: P3[] = [
      [l, low, z],
      [r, low, z],
      [a, high, z],
    ]
    sheet(k, z === f ? tri : tri.reverse(), wall)
  }
  const tile = 'agedClay:#68452c',
    edge = u + direction * 0.141
  const slope: P3[] = [
    [a, high + 0.09, f + 0.109],
    [edge, low + 0.013, f + 0.109],
    [edge, low + 0.013, b - 0.106],
    [a, high + 0.09, b - 0.106],
  ]
  sheet(k, direction > 0 ? slope : slope.reverse(), tile)
  k.box(edge, low - 0.04, (b + f) / 2, 0.078, 0.109, f - b + 0.213, tile)
  for (const z of [b - 0.102, f + 0.101]) k.rod(a, high + 0.057, z, edge, low, z, 0.065, tile, 5)
}

export function pairCottage(k: Kit, range: Range) {
  const [l, r, , f] = range
  const first = range === south
  const brick = 'brick:#795542:#86786a:0.58'
  masonry(k, range, 2.828, brick)
  const eyes = first ? pair.slice(0, 2) : pair.slice(2)
  thatch(k, range, eyes, brick)
  k.at(0, 0, f, 0, () => {
    const a = first ? r : 8.427
    for (const [u, v] of first
      ? [[l, a]]
      : [
          [l, a],
          [9.383, r],
        ]) {
      k.box((u + v) / 2, 0.287, 0.014, v - u, 0.899, 0.062, 'render:#bea66d')
      k.box((u + v) / 2, 1.77, 0.02, v - u, 0.195, 0.101, soot)
    }
    const casements = first
      ? [
          [2.062, 1.128],
          [4.827, 0.943],
          [7.611, 1.093],
        ]
      : [
          [10.393, 0.879],
          [13.172, 1.116],
        ]
    for (const [x, w] of casements) {
      panes(k, x, 0.767, w, 0.852, w < 1 ? 2 : 3, sage, true)
      k.box(x, 0.748, 0.055, w + 0.052, 0.049, 0.112, sage)
      k.box(x, 1.664, 0.021, w + 0.028, 0.082, 0.071, 'brick:#ad7d60')
    }
    for (const [x, w] of eyes) {
      const glow = x > 9 ? 'glass:#3d4b67' : 'glass:#6b7974'
      glazed(k, x, 2.781, w - 0.143, 0.777, { frame: sage, glass: glow, lights: 2, transom: 0.528, sill: sage })
    }
    if (!first) door(k, 8.907, 0.147, 0.804, 1.747, '24')
  })
  if (first) {
    stack(k, -0.055, -0.573, 6.334, 7.886, soot)
    lean(k, rooflet, -1, brick)
  } else {
    stack(k, 15.358, -0.653, 6.33, 8.138, brick, 1)
    lean(k, end, 1, lime)
  }
}

// Segmental arches under the raised course. The blank bay has the same
// raised brickwork but no opening in either the 2016 or 2019 photograph.
function sash(k: Kit, x: number) {
  const w = 1.244
  const curve = (u: number) => 1.571 + 0.122 * (1 - ((2 * u) / w) ** 2)
  glazed(k, x, 0.589, w, 0.992, { frame: trim, lights: 3, glass: 'glass:#544f47', sill: '' })
  const arc: P3[] = [
    [x - w / 2, 1.558, 0.061],
    [x + w / 2, 1.558, 0.061],
  ]
  for (let i = 10; i >= 0; i--) {
    const u = w * (i / 10 - 0.5)
    arc.push([x + u, curve(u), 0.061])
  }
  sheet(k, arc, trim)
  for (let i = 0; i < 11; i++) {
    const a = (i - 5.5) / 11,
      b = (i - 4.5) / 11
    sheet(
      k,
      [
        [x + w * a, curve(w * a), 0.036],
        [x + w * b, curve(w * b), 0.036],
        [x + (w + 0.227) * b, curve(w * b) + 0.208, 0.036],
        [x + (w + 0.227) * a, curve(w * a) + 0.208, 0.036],
      ],
      i % 2 ? '#994e37' : '#ab6041'
    )
  }
  for (const u of [-1, 0, 1]) panel(k, x + (u * w) / 3, 1.087, 0.041, 0.018, 0.929, trim)
  for (const y of [0.91, 1.229]) panel(k, x, y, 0.042, w - 0.054, 0.023, trim)
  k.box(x, 0.549, 0.061, w + 0.048, 0.074, 0.131, trim)
}

function band(k: Kit) {
  let last = storeys[0]
  const run = (a: number, b: number, y: number) => k.box((a + b) / 2, y, 0.009, b - a, 0.162, 0.113, rose)
  for (const [l, r] of [
    [-0.017, 1.872],
    [2.378, 3.632],
    [4.915, 6.527],
    [7.599, 9.103],
    [10.474, 12.141],
  ]) {
    run(last, l, 1.999)
    run(l, r, 2.179)
    for (const x of [l, r]) k.box(x, 2.087, 0.01, 0.136, 0.234, 0.109, rose)
    last = r
  }
  run(last, storeys[1], 1.999)
}

export function tiledHouse(k: Kit) {
  const [l, r, b, f] = storeys,
    centre = 0.166
  const eave = 4.438,
    back = 3.62,
    ridge = 7.869
  const tile = 'agedClay:#746053'
  masonry(k, storeys, back, rose)
  masonry(k, [l, r, b + 0.736, f], eave, rose, back)
  for (const [x, side] of [
    [l, -1],
    [r, 1],
  ]) {
    const cheek: P3[] = [
      [x, back, b],
      [x, back, b + 0.736],
      [x, eave, b + 0.736],
    ]
    sheet(k, side < 0 ? cheek : cheek.reverse(), rose)
    const end: P3[] = [
      [x, eave, b + 0.736],
      [x, eave, f],
      [x, ridge, centre],
    ]
    sheet(k, side < 0 ? end : end.reverse(), 'render:#76695a')
    k.rod(x + side * 0.045, eave, f, x + side * 0.045, ridge, centre, 0.084, dark, 4)
    k.rod(x + side * 0.045, back, b, x + side * 0.045, ridge, centre, 0.084, dark, 4)
  }
  for (const [z, y, side] of [
    [f, eave, 1],
    [b, back, -1],
  ]) {
    const roof: P3[] = [
      [l - 0.081, y - 0.125, z + 0.126 * side],
      [r + 0.081, y - 0.125, z + 0.126 * side],
      [r + 0.081, ridge, centre],
      [l - 0.081, ridge, centre],
    ]
    sheet(k, side > 0 ? roof : roof.reverse(), tile)
    k.box((l + r) / 2, y - 0.143, z + side * 0.075, r - l + 0.17, 0.137, 0.197, dark)
    k.rod(l - 0.082, y - 0.095, z + 0.219 * side, r + 0.082, y - 0.095, z + 0.219 * side, 0.053, dark, 6)
  }
  k.rod(l - 0.1, ridge, centre, r + 0.1, ridge, centre, 0.067, tile, 6)
  for (const x of [l + 0.096, r - 0.115]) {
    k.rod(x, 4.38, f + 0.177, x, 4.116, f + 0.062, 0.056, dark, 6)
    k.rod(x, 4.116, f + 0.062, x, 0.034, f + 0.062, 0.056, dark, 6)
  }
  const yellow = 'stock:#dfc99a:#9e845f:0.74'
  masonry(k, stackBase, 8.945, yellow)
  for (const y of [4.314, 6.012, 8.946]) k.box(-1.127, y, centre, 0.728, 0.113, 0.869, yellow)
  k.cyl(-1.114, 9.245, centre, 0.125, 0.135, 0.524, 'agedClay:#985941', 10)
  stack(k, 8.865, centre, 7.139, 9.602, 'brick:#945c41:#a78d70:0.72')
  k.at(0, 0, f, 0, () => {
    k.box((l + r) / 2, 0.191, 0.008, r - l, 0.436, 0.038, soot)
    band(k)
    for (const x of [0.824, 5.652, 8.338, 11.292]) {
      panes(k, x, 3.047, 1.249, 0.889, 3, trim, true)
      k.box(x, 3.006, 0.056, 1.269, 0.068, 0.097, trim)
      if (x !== 8.338) sash(k, x)
    }
    k.box(8.338, 1.137, 0.013, 1.148, 1.957, 0.047, yellow)
    door(k, 8.338, 0.133, 0.818, 1.702, '30')
  })
  k.at(l, 0, 0, -Math.PI / 2, () => panes(k, -0.967, 2.669, 0.722, 1.145, 2, trim, true))
  k.at(0, 0, b, Math.PI, () => {
    for (const u of [2.168, 5.124, 8.393]) panes(k, -u, 1.079, 0.938, 1.112, 2, trim)
  })
  leanAtBack(k)
}
function leanAtBack(k: Kit) {
  const [l, r, b, f] = returnRoof
  masonry(k, returnRoof, 3.428, rose)
  sheet(
    k,
    [
      [r + 0.081, 3.423, b - 0.123],
      [l - 0.081, 3.423, b - 0.123],
      [l - 0.081, 4.612, f + 0.931],
      [r + 0.081, 4.612, f + 0.931],
    ],
    'agedClay:#77675c'
  )
  for (const x of [l, r]) {
    const end: P3[] = [
      [x, 3.427, b],
      [x, 3.427, f],
      [x, 4.171, f],
    ]
    sheet(k, x === l ? end : end.reverse(), rose)
  }
}
