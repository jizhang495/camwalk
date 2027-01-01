import type { Vec2 } from '../../geo'
import { plainSash, sashWindow } from '../blocks/sashWindow'
import { rigid, type Kit } from '../kit'
import { foliage, leafyShrub } from '../plants'
import { clippedHedge } from './clippedHedge'
import { coat, face, panel } from './homeFinish'
import { onFacet, type Hole } from './homeFronts'
import type { Plane } from './homePlan'
import { alongEdge } from './homeRoof'
import { barge, crest, door, eaves, house, roof, stack, wall, type House } from './perneHouses'
import type { Scenery } from './scenery'
import { endBay, endHedge, endShrubs, endPosts } from './places/plans/perneRoundabout'

// Looking south down Lichfield Road across Cherry Hinton Road.
// John Sutton, 28 August 2025, https://www.geograph.org.uk/photo/8136031
// The west end is hidden by a birch in 2025. Two clearer angles show a flush
// pair of lights below a short cross gable, a stone tablet, and red brick
// courses continuing round the corner. See the evidence for w171778347.
// https://cms.capturingcambridge.org/wp-content/uploads/2016/08/QE607.jpg
// https://www.onthemarket.com/details/9892326/
// The gault and pointing read as one muted field around the red bands.
const stock = coat('gault:#ada594:#9a9284:0.54')
const red = coat('brick:#87594b:#77574c:0.61')
const frame = '#f2f0e9'
const porchPaint = '#d9d8cf'
const sill = 'honedStone:#c7bdab'
const iron = 'metal:#343033'
const slate = 'slate:#62636a'

// U runs west from corner 3. V runs into the building. The EA returns
// show a long ridge with stacks near both ends and a step at the back.
const ridge = 4.48
const pitch = (8.7 - 6.9) / ridge
const slopes: Plane[] = [
  [0, pitch, 6.9],
  [0, -pitch, 8.7 + pitch * ridge],
]

function shell(h: House) {
  const { k, ring } = h
  const [a, b, c, d, e, f] = ring
  const centre = b[0] / 2
  const landing: Hole = { kind: 'window', x: centre, w: 1.04, low: 4.36, top: 6.07, deep: 0.135, lights: 1 }
  const entry: Hole = { kind: 'door', x: centre, w: 1.13, low: 0.09, top: 2.52, deep: 0.16, lights: 0 }
  const band = (y: number) =>
    y < 0.45 || (y > 3.33 && y < 3.48) || (y > 4.14 && y < 4.31) || (y > 6.34 && y < 6.48) ? red : stock
  const west = b[0] - 2.74
  const pair: Hole[] = [
    { kind: 'window', x: west, w: 2.12, low: 1.24, top: 3.13, deep: 0.13, lights: 2 },
    { kind: 'window', x: west, w: 2.12, low: 4.32, top: 6.14, deep: 0.13, lights: 2 },
  ]
  wall(h, a, b, slopes, band, [entry, landing, ...pair])
  for (const { x, w, low, top, deep } of pair) {
    const y = (top + low) / 2
    for (const sign of [-1, 1]) {
      sashWindow(k, x + sign * 0.57, y, -deep, 0.98, top - low, 1, frame)
      const jamb = x + sign * (w / 2 + 0.107)
      panel(k, jamb - 0.107, jamb + 0.107, low, top, 0.018, red)
    }
    k.box(x, y, -0.046, 0.16, top - low, 0.261, sill)
    k.box(x, low - 0.04, 0, w + 0.2, 0.093, 0.32, sill)
    k.box(x, top + 0.124, 0, w + 0.4, 0.25, 0.3, sill)
  }
  lozenge(k, west)
  westGable(k, west)
  sashWindow(
    k,
    centre,
    (landing.low + landing.top) / 2,
    -landing.deep,
    landing.w,
    landing.top - landing.low,
    1,
    frame
  )
  k.box(centre, 4.302, 0, 1.246, 0.118, 0.301, sill)
  door(k, centre, entry.low, entry.w, entry.top - entry.low, -entry.deep, {
    paint: '#534035',
    frame,
    glass: [1.13, 1.95],
    light: 0.31,
  })
  for (const sign of [-1, 1]) {
    const x = centre + sign * 0.614
    panel(k, x - 0.095, x + 0.095, 4.3, 6.1, 0.017, red)
    k.cyl(centre + sign * (centre - 0.15), 3.29, 0.089, 0.05, 0.05, 6.85, iron, 7)
  }
  k.box(centre, 6.18, 0, 1.34, 0.22, 0.27, sill)

  // Follow the surveyed return rather than extending the long back wall
  // over the recess. The rear openings and roof of the short wing are estimates.
  const side: Hole[] = [
    { kind: 'window', x: 1.86, w: 1, low: 4.32, top: 6.13, deep: 0.14, lights: 1 },
    { kind: 'window', x: 6, w: 0.8, low: 4.62, top: 5.97, deep: 0.14, lights: 1 },
  ]
  wall(h, b, c, slopes, band, side)
  alongEdge(k, b, c, () => {
    for (const { x, w, low, top, deep } of side) {
      sashWindow(k, x, (top + low) / 2, -deep, w, top - low, 1, frame)
      k.box(x, low - 0.04, 0, w + 0.17, 0.095, 0.33, sill)
      k.box(x, top + 0.1, 0, w + 0.29, 0.2, 0.29, sill)
    }
    // The brickwork steps out into the buff wall at each string course.
    for (const [low, high] of [
      [0.45, 3.33],
      [3.48, 4.14],
      [4.31, 6.34],
    ]) {
      const rows = Math.round((high - low) / 0.17)
      for (let i = 0; i < rows; i++) {
        const d = (high - low) / rows
        panel(k, 0, 0.21 + Math.abs((i % 8) - 4) * 0.075, low + i * d, low + (i + 1) * d, 0.013, red)
      }
    }
  })
  for (const [p, q] of [
    [c, d],
    [d, e],
    [e, f],
    [f, a],
  ]) {
    wall(h, p, q, slopes, stock)
    if (p !== c && p !== e) continue
    alongEdge(k, p, q, (w) => {
      for (const u of [w * 0.26, w * 0.74]) for (const y of [2.07, 5.09]) plainSash(k, u, y, 0.012, 1.06, 1.57)
    })
  }
  const l = -0.14,
    r = c[0] + 0.14,
    back = f[1] + 0.18,
    end = d[1] + 0.18
  roof(
    k,
    slopes,
    [
      [l, -0.25],
      [r, -0.25],
      [r, back],
      [l, back],
    ],
    slate,
    6.68
  )
  roof(
    k,
    slopes,
    [
      [5, back],
      [r, back],
      [r, end],
      [5, end],
    ],
    slate,
    6.68
  )
  crest(k, [l, 8.7, ridge], [r, 8.7, ridge], iron, 0.085)
  for (const [x0, x1] of [
    [l, west - 1.43],
    [west + 1.43, r],
  ])
    eaves(k, [x0, -0.25], [x1, -0.25], 6.9 - pitch * 0.25, 0.25, '#5a473b', iron)
  eaves(k, [5, back], [l, back], 8.7 - pitch * (back - ridge), 0.22, '#5a473b', iron)
  eaves(k, [r, end], [5, end], 8.7 - pitch * (end - ridge), 0.22, '#5a473b', iron)
  barge(k, [r, -0.25], [r, end], slopes, 0.14, iron)
  barge(k, [l, back], [l, -0.25], slopes, 0.14, iron)
  for (const x of [0.5, b[0] - 0.55])
    stack(k, [x, ridge], [0.62, 1.09], [8.16, 10.02], 'gault:#ad9981', { rows: 1, each: 3 })
}

// A little slate cross roof rising out of the main slope. Its face is
// flush with the wall below, clear of the ground beside the porch.
function westGable(k: Kit, x: number) {
  const half = 1.46,
    top = 8.27,
    lip = 6.76
  const slope = (top - lip) / half
  const planes: Plane[] = [
    [slope, 0, top],
    [-slope, 0, top],
  ]
  k.at(x, 0, 0, 0, () => {
    const front: Vec2[] = [
      [-half, lip],
      [half, lip],
      [0, top],
    ]
    face(
      k,
      front.map(([u, y]) => [u, y, 0.036]),
      stock,
      front
    )
    const extent = (top - 6.9) / pitch
    roof(
      k,
      planes,
      [
        [-half, -0.32],
        [half, -0.32],
        [half, extent],
        [-half, extent],
      ],
      slate,
      lip
    )
    crest(k, [0, top, -0.32], [0, top, extent], '#904f36', 0.071)
    barge(k, [-half, -0.32], [half, -0.32], planes, 0.125, '#693728')
    k.box(0, 7.265, 0.061, 0.49, 0.57, 0.08, sill)
    k.cyl(0, top + 0.09, 0.28, 0.024, 0.06, 0.32, '#884331', 7)
  })
}

// A red brick lozenge with a small buff centre below each upper sash.
function lozenge(k: Kit, x: number) {
  for (const [radius, z, paint] of [
    [0.33, 0.015, red],
    [0.115, 0.024, stock],
  ] as const) {
    const y = 3.813
    const corners: Vec2[] = [
      [x, y - radius],
      [x + radius, y],
      [x, y + radius],
      [x - radius, y],
    ]
    face(
      k,
      corners.map(([u, v]) => [u, v, z]),
      paint,
      corners
    )
  }
}

function bay(h: House, x: number) {
  const { k } = h
  const base = h.foot([x - 1.4, -0.8], [x + 1.4, -0.8])
  k.at(x, 0, 0, 0, () => {
    const edges: Vec2[] = [
      [-1.43, 0],
      [-0.68, 0.78],
      [0.68, 0.78],
      [1.43, 0],
    ]
    for (let i = 1; i < edges.length; i++)
      onFacet(k, edges[i - 1], edges[i], (w) => {
        const u = w / 2
        panel(k, 0, w, base, 1.39, 0, stock, x, 0.67, 1)
        panel(k, 0, w, 3.26, 4.31, 0, stock, x)
        panel(k, 0, w, 3.31, 3.46, 0.012, red, x)
        panel(k, 0, w, 4.15, 4.27, 0.012, red, x)
        lozenge(k, u)
        for (const [low, high] of [
          [1.39, 3.26],
          [4.31, 6.1],
        ]) {
          const width = w - (i === 2 ? 0.182 : 0.384)
          const mid = (high + low) / 2
          sashWindow(k, u, mid, -0.081, width, high - low, 1, frame)
          for (const s of [-1, 1])
            k.box(u + (s * (w + width)) / 4, mid, -0.014, (w - width) / 2 + 0.015, high - low, 0.167, sill)
          k.box(u, low - 0.046, 0.006, w + 0.074, 0.109, 0.231, sill)
          k.box(u, high + 0.051, 0.016, w + 0.064, 0.106, 0.22, sill)
        }
        panel(k, 0, w, 6.15, 6.66, 0, stock, x)
        k.box(u, 6.42, 0.013, w + 0.073, 0.131, 0.217, sill)
        k.box(u, 6.585, 0.028, w + 0.107, 0.105, 0.27, iron)
      })
    // Three slate facets return into the main pitch above the cornice.
    const cap: Vec2[] = [
      [-1.62, 0],
      [-0.746, -0.951],
      [0.746, -0.951],
      [1.62, 0],
    ]
    const apex = 7.385,
      lip = 6.633
    const planes: Plane[] = []
    for (let i = 1; i < cap.length; i++) {
      const [u, v] = cap[i - 1],
        [r, t] = cap[i]
      // All three edges are level and their slopes meet at (0, 0).
      const scale = (apex - lip) / (u * t - r * v)
      planes.push([(v - t) * scale, (r - u) * scale, apex])
    }
    planes.push([0, -0.95, apex])
    roof(k, planes, [...cap, [1.62, 0.54], [-1.62, 0.54]], slate, 6.47)
    for (const s of [-1, 1]) crest(k, [s * 0.746, lip, -0.951], [0, apex, 0], iron, 0.036)
    k.cyl(0, 7.515, 0, 0.028, 0.045, 0.435, iron, 6)
  })
}

function porch(h: House) {
  const { k, ring } = h
  const half = 1.734,
    out = 1.614,
    top = 4.216,
    slope = 0.805
  const planes: Plane[] = [
    [slope, 0, top],
    [-slope, 0, top],
  ]
  k.at(ring[1][0] / 2, 0, 0, 0, () => {
    roof(
      k,
      planes,
      [
        [-half, -out],
        [half, -out],
        [half, 0],
        [-half, 0],
      ],
      slate,
      2.7
    )
    crest(k, [0, top, -out], [0, top, 0], iron, 0.061)
    // The dark roof edge shows behind the narrow painted bargeboards.
    barge(k, [-half, 0.067 - out], [half, 0.067 - out], planes, 0.216, iron)
    barge(k, [-half, -out], [half, -out], planes, 0.111, porchPaint)
    const forward = out - 0.124
    k.tri([-1.414, 2.86, forward], [1.414, 2.86, forward], [0, 4.12, forward], '#554336')
    for (const x of endPosts) {
      const s = Math.sign(x)
      k.box(x, 1.457, forward, 0.108, 3.108, 0.137, porchPaint)
      k.box(x, 2.91, forward / 2, 0.107, 0.101, forward, porchPaint)
      k.box(s * 0.641, 2.725, forward - 0.019, 1.227, 0.334, 0.044, 'glass:#515951')
      for (const u of [0.381, 0.811]) {
        const high = top - slope * u - 0.097
        k.box(s * u, (high + 2.91) / 2, forward + 0.042, 0.061, high - 2.91, 0.08, porchPaint)
      }
    }
    k.box(0, 2.918, forward, 2.767, 0.098, 0.181, porchPaint)
    k.box(0, 3.418, forward + 0.13, 0.096, 2.16, 0.119, porchPaint)
    k.box(0, 2.539, forward, 2.576, 0.079, 0.153, porchPaint)
    k.box(0, 0, forward / 2, 2.817, 0.178, forward + 0.39, sill)
  })
}

export const lichfieldEnd: Scenery = {
  id: 'w171778347',
  paint(k, b) {
    house(k, b, 3, 4, (h) => {
      shell(h)
      bay(h, endBay)
      porch(h)
      if (k.scope !== 'district') return
      // The 2.1 m clipped hedge stands back from the south pavement.
      // Leave the gap at the west end visible. The van was transient.
      clippedHedge(k, endHedge, 2.16, 1.21, '#a7bd73')
      // Taller growth fills the eastern return in the survey and photograph.
      for (const [x, z, height, tint] of endShrubs)
        rigid(k, k.ground(x, z), () =>
          leafyShrub(k, [x, -0.03, z], 3.33, height, foliage(tint), { seed: z, cards: 240 })
        )
    })
  },
}
