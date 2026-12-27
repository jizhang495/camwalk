import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import {
  door,
  eavesBoard,
  lintel,
  onFront,
  opening,
  pipe,
  ridge,
  sash,
  sill,
  slope,
  verge,
  wall,
  type Opening,
  type Site,
} from '../regional/gwydirParts'
import { coat, sheet } from '../regional/homeFinish'
import type { BuildingDetail } from './types'

// The north side of Broad Street, opposite the Science Centre. The July 2020
// photograph on Commons shows the buff gable, the band under the eaves and a
// flat-topped dormer. The street-facing bay and entrance are fitted to the
// exposed part of edge 2. The photograph does not show the parking court.
const eaves = 7.45,
  top = 9.5
const brick = coat('gault:#d4b98c')
const roof = coat('slate:#50555c')
const stone = '#c6beaa',
  dark = '#373b40',
  frame = '#eeece8'

function openingWithSash(k: Kit, o: Opening, wide: boolean) {
  sash(k, o, { lights: wide ? 2 : 1, frame })
  // Bed the sill above the brick face at the foot of the reveal.
  sill(k, { ...o, low: o.low + 0.012 }, '#948d7d', 0.085, 0.096, 0.092)
  lintel(k, o, stone, 0.216, 0.023, 0.09)
}

// A low lead cheek and the projecting cap run back into the slate slope.
// At the southern return the wider brick cheeks carry short stone upstands.
function dormer(k: Kit, x: number, brickSides = false) {
  const z = -0.21
  const w = brickSides ? 1.92 : 1.47
  const cap = brickSides ? 8.96 : 8.82
  const back = ((cap - eaves) * 4.62) / (top - eaves)
  const d = back + z
  const y = eaves + 0.05
  const cheek = brickSides ? 'stock:#f6e3bc' : '#55595c'
  k.box(x, (cap + y) / 2, z - d / 2, w, cap - y, d, cheek)
  k.box(x, cap + 0.045, z - d / 2 + 0.035, w + 0.186, 0.09, d + 0.24, dark)
  k.box(x, cap - 0.036, z + 0.032, w + 0.114, 0.07, 0.103, '#857d6d')
  for (const side of [-1, 1]) {
    k.box(x + side * (w / 2 - 0.074), (cap + y) / 2, z + 0.079, 0.149, cap - y, 0.159, cheek)
    if (brickSides) k.box(x + side * (w / 2 - 0.074), cap + 0.133, z - 0.11, 0.23, 0.1, 0.67, stone)
  }
  k.at(x, 0, z + 0.127, 0, () => {
    const o = opening(0, w - 0.35, y + 0.035, cap - 0.059, 0.107)
    sash(k, o, { lights: brickSides ? 2 : 1, frame })
    sill(k, o, '#d0cdc6', 0.079, 0.08, 0.09)
  })
}

function ranges(k: Kit, s: Site) {
  const [c, d, , b] = s.ring
  // The end of the terrace to the west meets this wall for the first 9.1 m.
  // Tuck the common face just inside the boundary to avoid coincident bricks.
  const join: Vec2 = [9.2, 0]
  const behind: Vec2 = [0, -0.042]
  const bands: [number, typeof brick][] = [
    [0.46, coat('gault:#b29977')],
    [99, brick],
  ]
  wall(k, s, behind, join, { tops: eaves, bands })
  const entry = opening(3.49, 1.28, s.grade(join[0] + 3.49, 0.23) + 0.1, 2.615, 0.206)
  const street = [1.48, 5.78].flatMap((x) => [
    opening(x, 1.17, 0.973, 2.615, 0.15),
    opening(x, 1.12, 3.91, 5.27, 0.15),
  ])
  wall(k, s, join, b, { tops: eaves, bands, phase: join[0], ops: [entry, ...street] }, (w) => {
    street.forEach((o) => openingWithSash(k, o, false))
    sheet(k, entry.x - 0.64, entry.x + 0.64, entry.low, entry.top, -0.218, dark)
    door(k, entry, { paint: '#2e4151', frame, kind: 'glazed', over: 0.329, step: '#a69e8d' })
    lintel(k, entry, stone, 0.22, 0.044, 0.114)
    k.box(entry.x, 2.878, 0.18, 1.74, 0.092, 0.53, 'metal:#595e62')
    k.box(entry.x, 2.812, 0.114, 1.565, 0.052, 0.359, stone)
    const buzzer = entry.x + 0.828
    k.box(buzzer, 1.398, 0.04, 0.169, 0.359, 0.064, 'metal:#908e84')
    k.box(buzzer, 1.493, 0.08, 0.112, 0.098, 0.026, dark)
    for (let i = 0; i < 5; i++) k.box(buzzer, 1.404 - i * 0.035, 0.078, 0.077, 0.015, 0.02, frame)
    pipe(k, 0.193, s.foot(join, b), eaves - 0.09, 0.089, dark)
    k.box(w / 2, 6.18, 0.035, w, 0.147, 0.116, 'stone:#b8ab95')
    dormer(k, 1.48)
    dormer(k, 5.78, true)
  })

  const rear = [1.71, 4.51, 8.3, 12.17, 14.9].flatMap((x, i) => {
    const w = i === 2 ? 0.84 : i === 1 || i === 3 ? 1.48 : 1.1
    return [opening(x, w, 0.926, 2.54), opening(x, w, 3.88, 5.28)]
  })
  wall(k, s, c, d, { tops: eaves, bands, ops: rear }, (w) => {
    rear.forEach((o) => openingWithSash(k, o, o.w > 1.25))
    k.box(w / 2, 6.18, 0.035, w, 0.147, 0.115, 'stone:#b3a791')
    for (const x of [0.27, w - 0.29]) pipe(k, x, s.foot(c, d), eaves - 0.09, 0.085, dark)
    for (const x of [1.71, 8.3, 14.9]) dormer(k, x)
  })

  // The Science Centre faces the largely blank gable. Continue the coping
  // past its short level shoulder at each end of the slate.
  for (const [p, q] of [
    [b, c],
    [d, behind],
  ]) {
    const south = p === b
    const w = Math.hypot(q[0] - p[0], q[1] - p[1])
    const line: Vec2[] = [
      [0, eaves],
      [w / 2, top],
      [w, eaves],
    ]
    const end = south
      ? []
      : [2.51, 6.61].flatMap((x) => [opening(x, 1.12, 0.775, 2.42), opening(x, 1.12, 3.8, 5.21)])
    if (!south) end.push(opening(w / 2, 0.91, 6.66, 8.049))
    wall(k, s, p, q, { tops: line, bands, ops: end }, () => {
      end.forEach((o) => openingWithSash(k, o, false))
      verge(
        k,
        line.map(([x, y]) => [x, y + 0.087]),
        -0.032,
        stone,
        0.11,
        0.219
      )
      for (const x of [0.256, w - 0.256]) k.box(x, eaves + 0.181, -0.034, 0.538, 0.108, 0.27, '#8e877b')
    })
  }
  const north: Vec2 = [(d[0] + behind[0]) / 2, (d[1] + behind[1]) / 2]
  const south: Vec2 = [(b[0] + c[0]) / 2, (b[1] + c[1]) / 2]
  for (const [p, q, m, n] of [
    [behind, b, south, north],
    [c, d, north, south],
  ]) {
    slope(
      k,
      s,
      [
        [p[0], eaves, p[1]],
        [q[0], eaves, q[1]],
        [m[0], top, m[1]],
        [n[0], top, n[1]],
      ],
      roof,
      eaves
    )
    eavesBoard(k, p, q, eaves, { trim: '#635f59', gutter: dark, out: 0.084, drop: 0.026 })
  }
  ridge(k, [north[0], top, north[1]], [south[0], top, south[1]], '#646265')
}

export default {
  id: 'w134395803',
  name: 'Dormers at the end of Broad Street',
  view: [1209.529, 4.521, 1224.177, 9.652, 4.09],
  eaves,
  roofRise: top - eaves,
  mass(k, building) {
    onFront(k, building, 2, (s) => ranges(k, s))
    return true
  },
} satisfies BuildingDetail
