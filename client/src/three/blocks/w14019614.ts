import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { boatDoor, flagpole, footing, slab, stud } from '../regional/boathouseParts'
import { coat, flat, on, rooflight, slope, wall, type Look, type Point } from '../regional/defrevilleParts'
import { dim, panel, sheet } from '../regional/homeFinish'
import {
  edgeBoard,
  glazed,
  seam,
  pavers,
  oars,
  pane,
  plate,
  shield,
  stand,
  underside,
  type Grade,
} from '../regional/kimberleyBoats'
import { downpipe } from '../regional/tenisonMasonry'
import type { BuildingDetail } from './types'

// Cambridge '99 Rowing Club beside the slipway at Kimberley Road: brick piers,
// two folded steel doors, the green balcony with its chevrons, two tiers of dark
// timber windows under a cropped gable, and a clock on the ridge. It follows
// photographs of 17 October 2015 (https://www.geograph.org.uk/photo/4874701),
// 30 June 2017 (https://www.geograph.org.uk/photo/5626576), 28 August 2018
// (https://www.geograph.org.uk/photo/5999905 and /5999894 for the lane) and
// 13 July 2025 (https://www.geograph.org.uk/photo/8095112, the west side). The
// lengths and the two aisles follow the height survey of December 2019. The
// back wall is an estimate.
const brick = coat('gault:#b48a69')
const look: Look = { brick, red: coat('brick:#a5745a'), stone: '#a9a196', frame: '#3a2c28' }
const timber = '#3a2c28',
  maroon = '#45322e',
  green = '#37755b',
  sky = '#86b9da',
  orange = '#cf8c36',
  steel = '#8f999f',
  bottle = '#204a3b',
  lead = '#8b9095'
const tiles = coat('plain:#6f675e')
const wide = 11.33,
  back = 21.75,
  floor = 3.55
const mid = 5.7,
  ridge = 9.4,
  pitch = 0.56,
  verge = -1.84,
  knee = 2,
  eave = 5.8
const top = (u: number) => ridge - pitch * Math.abs(u - mid)
const under = (u: number) => top(u) - 0.2
const P = (u: number, y: number, v: number): Point => [u, y, -v]
/** Aisles below the longer slope beside the lane: outer face, front, back and eaves. */
const aisles = [
  { u: 13.6, v: [8.2, 13.75] as Vec2, eave: 13.92 },
  { u: 14.82, v: [13.75, 19.46] as Vec2, eave: 15.1 },
]

function front(k: Kit, foot: number, grade: Grade) {
  const [a, b] = [0.75, 10.6]
  const low = footing(grade, wide / 2, b - a)
  wall(k, [0, 0], [a, 0], 6.0, look, { base: foot })
  wall(k, [b, 0], [wide, 0], 6.0, look, { base: foot })
  // Inner faces of the piers.
  for (const [u, from, to] of [
    [a, 0, 0.45],
    [b, 0.45, 0],
  ])
    on(k, [u, from], [u, to], (w) => panel(k, 0, w, foot, 6.1, 0, brick, 0, 0.8))
  k.at(0, 0, 0, 0, () => {
    sheet(k, a, b, 2.9, 3.4, -0.12, '#3a3533')
    k.box((a + b) / 2, 3.05, -0.08, b - a, 0.22, 0.1, '#463c38')
    // Two leaves of folded steel, one behind the other.
    for (const [l, r, z] of [
      [a, 5.72, -0.2],
      [5.64, b, -0.27],
    ]) {
      sheet(k, l, r, low, 2.95, z, dim(steel, 0.82))
      const n = Math.round((r - l) / 0.3)
      for (let i = 0; i < n; i++)
        k.box(l + ((i + 0.5) * (r - l)) / n, (low + 2.95) / 2, z + 0.03, 0.15, 2.95 - low, 0.06, steel)
      k.box((l + r) / 2, 2.88, z + 0.05, r - l, 0.1, 0.05, dim(steel, 0.7))
    }
    k.box(5.68, low + 1.15, -0.17, 0.09, 0.3, 0.05, '#4b5257')
    for (const x of [3.55, 7.85]) {
      k.box(x, 3.03, 0.0, 0.26, 0.1, 0.16, '#d9d4c6')
      k.box(x, 2.97, 0.0, 0.2, 0.03, 0.12, '#fff3cf')
    }
  })
}

/** Dark timber windows behind the balcony and under the gable. */
function windows(k: Kit) {
  const plane = 0.35,
    glass = ['glass:#3d474e', 'glass:#4a555c', 'glass:#424d55']
  const [a, b] = [0.75, 10.6]
  const lid = top(mid - knee) - 0.28
  k.at(0, 0, -plane, 0, () => {
    for (const ring of [
      [
        [a, floor],
        [b, floor],
        [b, under(b)],
        [mid + knee, lid],
        [mid - knee, lid],
        [a, under(a)],
      ],
    ] as Vec2[][])
      plate(k, ring, timber)
    for (const [l, r, n, rail] of [
      [0.95, 3.55, 3, 0],
      [3.85, 7.65, 4, 5.72],
      [7.95, 10.4, 3, 0],
    ]) {
      const w = (r - l) / n
      for (let i = 0; i < n; i++) {
        const [p, q] = [l + w * i, l + w * (i + 1)]
        glazed(k, pane(p, q, floor + 0.08, rail || 6.05), timber, {
          z: 0.012,
          glass: glass[(i + n) % 3],
          edge: 0.05,
        })
        if (rail) glazed(k, pane(p, q, rail, 6.05), timber, { z: 0.012, glass: glass[1], edge: 0.045 })
      }
    }
    // Etched badges on the middle doors.
    for (const x of [4.85, 6.65]) {
      shield(k, x, 4.95, 0.3, 0.36, '#566268', 0.016)
      oars(k, x, 4.95, 0.62, '#5a666c', { z: 0.018, turn: 0.8 })
    }
    for (const x of [3.7, 7.8]) k.box(x, (floor + 6.3) / 2, 0.05, 0.16, 6.3 - floor, 0.14, timber)
    k.box((a + b) / 2, 6.26, 0.05, b - a, 0.38, 0.14, dim(timber, 1.12))
    // Slanted lights follow the rafters on both sides of the bay.
    for (const s of [-1, 1]) {
      const at = (d: number) => mid + s * d
      const rise = (d: number) => under(at(d)) - 0.42
      for (const [p, q] of [
        [2.12, 2.75],
        [2.75, 4.05],
      ]) {
        const ring: Vec2[] = [
          [at(p), 6.5],
          [at(q), 6.5],
          [at(q), Math.max(6.52, rise(q))],
          [at(p), rise(p)],
        ]
        glazed(k, s > 0 ? ring : ring.reverse(), timber, {
          z: 0.012,
          glass: glass[p > 2.5 ? 0 : 1],
          edge: 0.05,
        })
      }
    }
  })
  // The bay hangs over the balcony with the name along its foot.
  const [l, r, out] = [3.75, 7.7, -0.77]
  const sill = 6.12
  slab(k, [l - 0.05, r + 0.05], [out - 0.04, plane], sill + 0.03, 0.08, timber)
  k.at(0, 0, -out, 0, () => {
    sheet(k, l, r, sill, lid, 0, timber)
    const w = (r - l - 0.12) / 4
    for (let i = 0; i < 4; i++)
      glazed(k, pane(l + 0.06 + w * i, l + 0.06 + w * (i + 1), 6.5, 7.92), timber, {
        z: 0.012,
        glass: ['glass:#66747c', 'glass:#5a6870'][i % 2],
        edge: 0.045,
      })
    k.box((l + r) / 2, 6.29, 0.05, r - l + 0.14, 0.36, 0.1, '#40322e')
    k.sign((l + r) / 2, 6.29, 0.105, 3.5, 0.3, "CAMBRIDGE '99 ROWING CLUB", '#40322e', '#3f9cdc', 0, {
      font: 'Optima,Candara,"Gill Sans",sans-serif',
      weight: 700,
      height: 0.72,
      border: false,
    })
  })
  for (const s of [-1, 1]) {
    const u = s < 0 ? l : r
    on(k, s < 0 ? [u, plane] : [u, out], s < 0 ? [u, out] : [u, plane], (w) => {
      sheet(k, 0, w, sill, lid, 0, timber)
      glazed(k, pane(0.06, w - 0.06, 6.5, 7.92), timber, { z: 0.012, glass: glass[2], edge: 0.05 })
    })
  }
}

function balcony(k: Kit) {
  const [l, r, out] = [0.3, 11.05, -1.73]
  slab(k, [l, r], [out, 0.35], floor, 0.06, '#77706a')
  slab(k, [l, r], [out + 0.03, 0.3], floor - 0.06, 0.18, '#3c4a43')
  // Green channel round the edge.
  for (const y of [floor + 0.01, floor - 0.29])
    k.box((l + r) / 2, y, -out + 0.02, r - l + 0.1, 0.045, 0.11, green)
  k.box((l + r) / 2, floor - 0.14, -out, r - l + 0.06, 0.3, 0.05, dim(green, 0.92))
  for (const u of [l, r]) k.box(u, floor - 0.14, -out / 2, 0.06, 0.33, -out, green)
  const high = 4.62,
    foot = floor + 0.18
  k.box((l + r) / 2, high, -out - 0.02, r - l + 0.16, 0.085, 0.14, '#5d3b34')
  k.box((l + r) / 2, foot - 0.03, -out - 0.02, r - l, 0.045, 0.045, green)
  for (const u of [l, r]) k.box(u, high, -out / 2, 0.13, 0.085, -out, '#5d3b34')
  const first = 0.7,
    bay = (r + l - 2 * first) / 10
  const post = (u: number, v: number) => k.box(u, (floor + high) / 2, -v, 0.06, high - floor, 0.06, green)
  for (const u of [l + 0.03, r - 0.03]) for (const v of [out + 0.02, out / 2, -0.05]) post(u, v)
  k.at(0, 0, -out - 0.02, 0, () => {
    for (let i = 0; i <= 10; i++)
      k.box(first + bay * i, (floor + high) / 2, 0, 0.055, high - floor, 0.06, green)
    // Five bars in each bay climb to every second post.
    const rise = high - 0.13 - foot
    for (let i = 0; i < 10; i++) {
      const up = i % 2 === 0
      const [a, b] = up ? [first + bay * i, first + bay * (i + 1)] : [first + bay * (i + 1), first + bay * i]
      for (let j = -2; j <= 2; j++) {
        const by = j * 0.27
        const line = (t: number): Vec2 => [a + (b - a) * t, foot + by + rise * t]
        const t0 = Math.max(0, -by / rise),
          t1 = Math.min(1, (high - 0.05 - foot - by) / rise)
        const [p, q] = [line(t0), line(t1)]
        stud(k, p, q, 0.03, j ? sky : orange, j ? 0 : 0.004, 0.03)
      }
    }
  })
  // The ends have level bars.
  for (const u of [l + 0.03, r - 0.03])
    for (let y = floor + 0.2; y < high - 0.1; y += 0.17) k.box(u, y, -out / 2, 0.028, 0.028, -out - 0.08, sky)
  flagpole(k, 2.8, out - 0.12, 3.32, 11.75, '#c9ccca')
  k.box(2.8, floor - 0.13, -out + 0.08, 0.18, 0.24, 0.12, '#a9adab')
}

function roof(k: Kit) {
  const [l, r] = [mid - eave, mid + eave]
  const end = back + 0.22,
    peak = 0.12
  const e = top(l),
    h = top(mid - knee)
  slope(
    k,
    [P(l, e, verge), P(mid - knee, h, verge), P(mid, ridge, peak), P(mid, ridge, end), P(l, e, end)],
    tiles
  )
  slope(
    k,
    [P(r, e, verge), P(mid + knee, h, verge), P(mid, ridge, peak), P(mid, ridge, end), P(r, e, end)],
    tiles
  )
  slope(k, [P(mid - knee, h, verge), P(mid + knee, h, verge), P(mid, ridge, peak)], tiles)
  k.rod(mid, ridge + 0.02, -peak, mid, ridge + 0.02, -end, 0.1, dim('#6f675e', 0.92), 6)
  for (const s of [-1, 1]) k.rod(mid + s * knee, h + 0.02, -verge, mid, ridge + 0.02, -peak, 0.05, '#6f675e', 5)
  // The long slope runs on over the aisles.
  for (const { u, v, eave: edge } of aisles) {
    const [f, b] = [v[0] - 0.16, v[1] + (u > 14 ? 0.16 : 0)]
    slope(k, [P(r, e, f), P(edge, top(edge), f), P(edge, top(edge), b), P(r, e, b)], tiles)
    edgeBoard(k, P(r - 0.1, top(r - 0.1) - 0.02, f), P(edge, top(edge) - 0.02, f), 0.2, 0.05, maroon)
    edgeBoard(k, P(r - 0.1, top(r - 0.1) - 0.02, b), P(edge, top(edge) - 0.02, b), 0.2, 0.05, maroon)
    underside(
      k,
      [
        P(u, top(edge) - 0.16, f),
        P(edge, top(edge) - 0.16, f),
        P(edge, top(edge) - 0.16, b),
        P(u, top(edge) - 0.16, b),
      ],
      maroon
    )
    k.box(edge + 0.05, top(edge) - 0.08, -(f + b) / 2, 0.11, 0.1, b - f, '#2d2b2b')
  }
  const boards: [Point, Point][] = [
    [P(l, e, verge), P(mid - knee, h, verge)],
    [P(mid - knee, h, verge), P(mid + knee, h, verge)],
    [P(mid + knee, h, verge), P(r, e, verge)],
    [P(l, e, end), P(mid, ridge, end)],
    [P(mid, ridge, end), P(r, e, end)],
  ]
  for (const [a, b] of boards) {
    edgeBoard(k, a, b, 0.3, 0.06, maroon)
    edgeBoard(k, [a[0], a[1] + 0.03, a[2]], [b[0], b[1] + 0.03, b[2]], 0.05, 0.12, '#58504a')
  }
  // Red boards below the overhang, with the level part behind the cropped end.
  const warm = '#4c2d22'
  for (const s of [-1, 1]) {
    const [o, i] = [mid + s * eave, mid + s * knee]
    underside(
      k,
      [P(o, under(o), verge), P(i, under(i), verge), P(i, under(i), 0.36), P(o, under(o), 0.36)],
      warm
    )
    // Gutters, and the green ends of the wall plates.
    const [from, to] = s < 0 ? [verge, end] : [verge, aisles[0].v[0]]
    k.box(o + s * 0.06, e - 0.05, -(from + to) / 2, 0.12, 0.1, to - from, '#2d2b2b')
    if (s > 0) k.box(o + 0.06, e - 0.05, -(19.7 + end) / 2, 0.12, 0.1, end - 19.7, '#2d2b2b')
    underside(
      k,
      [
        P(o, e - 0.16, 0),
        P(s < 0 ? 0 : wide, e - 0.16, 0),
        P(s < 0 ? 0 : wide, e - 0.16, end),
        P(o, e - 0.16, end),
      ],
      maroon
    )
    for (const d of [5.45, 3.6])
      k.box(mid + s * d, under(mid + s * d) - 0.13, 0.85, 0.2, 0.22, 1.86, d > 5 ? green : dim(maroon, 0.9))
    edgeBoard(k, P(o, e - 0.02, 0.1), P(o, e - 0.02, end), 0.18, 0.04, maroon)
  }
  underside(
    k,
    [
      P(mid - knee, h - 0.21, verge),
      P(mid + knee, h - 0.21, verge),
      P(mid + knee, h - 0.21, 0.36),
      P(mid - knee, h - 0.21, 0.36),
    ],
    warm
  )
  for (const [u, v] of [
    [3.4, 14.6],
    [3.4, 16.4],
  ])
    rooflight(k, u, top(u), v, -Math.PI / 2, Math.atan(pitch), 0.7, 0.9)
}

/** Clock turret on its lead base, with a boat for a weathervane. */
function clock(k: Kit) {
  const [u, v] = [5.73, 0.42]
  const [low, neck, high] = [8.6, 9.62, 11.0]
  k.box(u, (low + neck) / 2, -v, 1.22, neck - low, 1.22, lead)
  for (let i = -1; i <= 1; i++)
    for (const s of [-1, 1]) {
      k.box(u + i * 0.36, (low + neck) / 2, -v + s * 0.615, 0.025, neck - low, 0.02, dim(lead, 1.15))
      k.box(u + s * 0.615, (low + neck) / 2, -v + i * 0.36, 0.02, neck - low, 0.025, dim(lead, 1.15))
    }
  k.box(u, (neck + high) / 2, -v, 1.28, high - neck, 1.28, bottle)
  k.box(u, neck + 0.05, -v, 1.5, 0.1, 1.5, dim(bottle, 0.86))
  k.box(u, neck + 0.15, -v, 1.4, 0.1, 1.4, bottle)
  k.box(u, high - 0.13, -v, 1.38, 0.08, 1.38, bottle)
  k.box(u, high - 0.03, -v, 1.56, 0.12, 1.56, dim(lead, 0.86))
  // Flat pilasters frame each side.
  for (const s of [-1, 1])
    for (const t of [-1, 1])
      k.box(u + s * 0.58, (neck + high) / 2, -v + t * 0.58, 0.16, high - neck, 0.16, dim(bottle, 1.1))
  k.at(u, 10.31, -v + 0.64, 0, () => {
    k.cyl(0, 0, 0.02, 0.485, 0.485, 0.05, '#2a3a34', 24, Math.PI / 2)
    k.cyl(0, 0, 0.032, 0.45, 0.45, 0.05, '#eceee9', 24, Math.PI / 2)
    k.cyl(0, 0, 0.036, 0.29, 0.29, 0.05, '#dfe3df', 24, Math.PI / 2)
    k.cyl(0, 0, 0.039, 0.27, 0.27, 0.05, '#f1f2ee', 24, Math.PI / 2)
    for (let i = 0; i < 12; i++) {
      const t = (i * Math.PI) / 6
      k.box(
        Math.sin(t) * 0.36,
        Math.cos(t) * 0.36,
        0.062,
        i % 3 ? 0.035 : 0.055,
        0.115,
        0.008,
        '#23262a',
        0,
        0,
        -t
      )
    }
    // Quarter past four, as photographed in June 2017.
    for (const [turn, long, thick] of [
      [Math.PI / 2, 0.36, 0.026],
      [(4.25 * Math.PI) / 6, 0.24, 0.04],
    ])
      k.box(
        (Math.sin(turn) * long) / 2 - Math.sin(turn) * 0.04,
        (Math.cos(turn) * long) / 2 - Math.cos(turn) * 0.04,
        0.07,
        thick,
        long,
        0.01,
        '#17191b',
        0,
        0,
        -turn
      )
  })
  // Lead roof with a hollow curve.
  const rings: Vec2[] = [
    [0.8, high + 0.02],
    [0.55, high + 0.17],
    [0.33, high + 0.38],
    [0.17, high + 0.66],
    [0.05, high + 0.86],
  ]
  for (let i = 1; i < rings.length; i++) {
    const [[a, y], [b, z]] = [rings[i - 1], rings[i]]
    const ring = (d: number, h: number) => [
      P(u - d, h, v - d),
      P(u + d, h, v - d),
      P(u + d, h, v + d),
      P(u - d, h, v + d),
    ]
    const [p, q] = [ring(a, y), ring(b, z)]
    for (let j = 0; j < 4; j++)
      slope(k, [p[j], p[(j + 1) % 4], q[(j + 1) % 4], q[j]], flat(i % 2 ? '#a3a9ad' : lead))
  }
  // Letters for west and east, then an eight on the turning arm.
  const y = high + 1.12
  k.cyl(u, high + 1.2, -v, 0.014, 0.022, 0.75, '#33363a', 6)
  k.box(u, y, -v, 0.98, 0.02, 0.02, '#33363a')
  k.box(u, y, -v, 0.02, 0.02, 0.98, '#33363a')
  k.at(0, 0, -v, 0, () => {
    const h = 0.2
    const w: Vec2[] = [
      [-0.12, 0.5],
      [-0.06, -0.5],
      [0, 0.3],
      [0.06, -0.5],
      [0.12, 0.5],
    ]
    for (let i = 1; i < w.length; i++)
      stud(
        k,
        [u - 0.62 + w[i - 1][0], y + w[i - 1][1] * h],
        [u - 0.62 + w[i][0], y + w[i][1] * h],
        0.026,
        '#2b2d30',
        0,
        0.02
      )
    k.box(u + 0.54, y, 0, 0.028, h, 0.02, '#2b2d30')
    for (const t of [-1, 0, 1]) k.box(u + 0.6, y + (t * (h - 0.026)) / 2, 0, 0.13, 0.026, 0.02, '#2b2d30')
  })
  k.at(u, high + 1.58, -v, 0.35, () => {
    k.ball(0, 0, 0, 0.56, 0.035, 0.05, '#b9a26a')
    for (let i = 0; i < 8; i++) k.box(-0.3 + i * 0.085, 0.045, 0, 0.03, 0.05, 0.03, '#3b3a36')
  })
}

function walls(k: Kit, foot: number, grade: Grade) {
  const high = top(0) - 0.12
  // West wall over the roof of the next boathouse.
  wall(k, [0, back], [0, 0], high, look, {
    base: foot,
    lights: [{ x: back - 1.4, w: 0.85, low: 4.85, top: 5.85, panes: [2, 1], head: 'none' }],
    more: (w) => {
      downpipe(k, w - 0.35, high - 0.1, foot + 0.4, '#5d3a34')
      for (const x of [2.2, 8]) k.box(x, 5.4, 0.02, 0.34, 0.34, 0.06, '#8a867d')
    },
  })
  wall(k, [wide, 0], [wide, 8.2], high, look, {
    base: foot,
    more: () => {
      // Satellite dish.
      k.rod(5.7, 5.05, 0, 5.7, 5.05, 0.35, 0.025, '#4a4d50', 5)
      k.cyl(5.7, 5.12, 0.4, 0.32, 0.28, 0.05, '#55585b', 12, Math.PI / 2)
      downpipe(k, 7.9, high - 0.1, grade(wide + 0.2, 7.9) + 0.05, '#5d3a34')
    },
  })
  // First aisle: the crest looks at the river.
  const [one, two] = aisles
  const sloped = (from: number, to: number, less = 0.14): Vec2[] => [
    [0, top(from) - less],
    [Math.abs(to - from), top(to) - less],
  ]
  wall(k, [wide, one.v[0]], [one.u, one.v[0]], sloped(wide, one.u), look, {
    base: foot,
    lights: [
      {
        x: 1.0,
        w: 0.95,
        low: grade(wide + 1, one.v[0] - 0.3) + 0.01,
        top: grade(wide + 1, one.v[0] - 0.3) + 2.05,
        panes: 'open',
        head: 'brick',
        deep: 0.1,
      },
    ],
    more: () => {
      const y = grade(wide + 1, one.v[0] - 0.3) + 0.01
      boatDoor(k, 1.0, y, y + 2.04, 0.95, '#2c2f31', { z: -0.07, leaves: 1 })
      k.box(1.22, 3.88, 0.03, 0.98, 0.98, 0.05, '#e5e5df')
      oars(k, 1.22, 3.9, 1.1, '#3c4140', { z: 0.06, turn: 0.78, blade: '#2f5a49' })
      shield(k, 1.22, 3.87, 0.52, 0.6, '#2f5a49', 0.075)
      shield(k, 1.22, 3.87, 0.42, 0.49, '#4d6f5e', 0.08)
      k.box(1.22, 4.24, 0.08, 0.3, 0.09, 0.012, '#2f5a49')
    },
  })
  wall(k, [one.u, one.v[0]], [one.u, one.v[1]], top(one.eave) - 0.1, look, { base: foot })
  wall(k, [one.u, two.v[0]], [two.u, two.v[0]], sloped(one.u, two.u), look, {
    base: foot,
    lights: [
      {
        x: 0.62,
        w: 0.86,
        low: grade(two.u - 0.5, two.v[0] - 0.3) + 0.01,
        top: grade(two.u - 0.5, two.v[0] - 0.3) + 2.05,
        panes: 'open',
        head: 'none',
      },
    ],
    more: (w) => {
      const y = grade(two.u - 0.5, two.v[0] - 0.3) + 0.01
      boatDoor(k, 0.62, y, y + 2.04, 0.86, '#6d4634', { z: -0.06, leaves: 1 })
      // Small tiled canopy.
      slope(
        k,
        [
          [0.02, y + 2.75, 0],
          [w + 0.05, y + 2.6, 0],
          [w + 0.05, y + 2.35, 0.75],
          [0.02, y + 2.5, 0.75],
        ],
        tiles
      )
      underside(
        k,
        [
          [0.02, y + 2.42, 0],
          [w, y + 2.27, 0],
          [w, y + 2.27, 0.75],
          [0.02, y + 2.42, 0.75],
        ],
        maroon
      )
      stud(k, [0.02, y + 2.46], [w + 0.05, y + 2.31], 0.12, timber, 0.75, 0.05)
      k.box(w - 0.06, y + 1.15, 0.68, 0.1, 2.3, 0.1, timber)
    },
  })
  wall(k, [two.u, two.v[0]], [two.u, two.v[1]], top(two.eave) - 0.1, look, {
    base: foot,
    lights: [1.6, 4.1].map((x) => ({ x, w: 1.1, low: 2.0, top: 2.95, panes: [2, 1], head: 'brick' })),
  })
  wall(
    k,
    [two.u, two.v[1]],
    [wide, two.v[1]],
    [
      [0, top(two.u) - 0.14],
      [two.u - wide, top(wide) - 0.14],
    ],
    look,
    { base: foot }
  )
  wall(k, [wide, two.v[1]], [wide, back], high, look, { base: foot })
  // Low flat store at the back corner.
  const [a, b] = [20.6, 22.55]
  wall(k, [wide, a], [14.35, a], 4.7, look, { base: foot })
  wall(k, [14.35, a], [14.35, b], 4.7, look, { base: foot })
  wall(k, [14.35, b], [wide - 0.6, b], 4.7, look, { base: foot })
  wall(k, [wide - 0.6, b], [wide - 0.6, back], 4.7, look, { base: foot })
  slope(
    k,
    [P(wide - 0.6, 4.68, a), P(14.35, 4.68, a), P(14.35, 4.68, b), P(wide - 0.6, 4.68, b)],
    coat('felt:#5b5a58')
  )
  for (const [u, v, w, d] of [
    [12.55, a, 3.66, 0.16],
    [12.55, b, 3.66, 0.16],
    [14.35, (a + b) / 2, 0.16, 2.1],
  ])
    k.box(u, 4.72, -v, w, 0.12, d, '#8f877b')
  // Gable at the back.
  wall(
    k,
    [wide, back],
    [0, back],
    [
      [0, high],
      [wide - mid, ridge - 0.16],
      [wide, high],
    ],
    look,
    {
      base: foot,
      lights: [
        { x: wide - mid, w: 1.6, low: 6.3, top: 7.4, panes: [2, 1], head: 'brick' },
        { x: 4.6, w: 1.4, low: 3.9, top: 5.1, panes: [2, 1], head: 'brick' },
        { x: 8.2, w: 1.4, low: 3.9, top: 5.1, panes: [2, 1], head: 'brick' },
      ],
    }
  )
}

const model: BuildingDetail = {
  id: 'w14019614',
  name: "Cambridge '99 Rowing Club boathouse",
  view: [840.93, -837.82, 838.06, -848.13, 5.4],
  wall: brick.tint,
  roof: 'slate:#6f675e',
  eaves: 6,
  mass(k, site) {
    stand(k, site, 'ninetyNine', (grade, slip) => {
      const foot = Math.min(-0.3, grade(0.4, -0.3), grade(wide, -0.3), grade(14.8, 14)) - 0.3
      front(k, foot, grade)
      windows(k)
      balcony(k)
      roof(k)
      clock(k)
      walls(k, foot, grade)
      // Dark bricks divide the concrete into bays from the building to the water.
      for (const [u, v] of [
        [-0.1, -7.9],
        [5.7, -10.1],
        [11.5, -12.3],
      ])
        seam(k, slip, [u, -0.05], [u, v], u > 5 && u < 6 ? 0.3 : 0.5, pavers)
    })
    return true
  },
}
export default model
