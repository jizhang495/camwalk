import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { onFront, opening, ridge, sill, slope, wall, type Opening, type Site } from '../regional/gwydirParts'
import { coat, sheet } from '../regional/homeFinish'
import { windowGlass } from '../wallPanel'
import type { BuildingDetail } from './types'

// Albemarle Way, D11 B106. Pocock + Shaw cover (April 2024 brochure)
// and Hockeys first exterior (September 2026 listing). A flight of steps
// and six flats to each address plate. The seven stairs alternate sides.
// EA TL4560 last returns suggest ridges at 11.5 m and lower stair roofs.
// The returns at the ends and the park side are less certain.
const brick = coat('brick:#b98d67:#b59b7c:0.57')
const bands: [number, typeof brick][] = [[12, brick]]
const tiles = coat('concrete:#6d645a')
const eaves = 10.05,
  high = 11.49,
  landing = 5.18
const frame = '#e8e6e0',
  panel = 'enamel:#d7c79e',
  edge = 'metal:#524d48'
const west = -0.05,
  east = -8.67
const pi = Math.PI

function pane(k: Kit, o: Opening, seed: number) {
  const { x, w, low, top, deep } = o
  const tall = top - low > 1.35
  const y = (low + top) / 2
  sheet(k, x - w / 2, x + w / 2, low, top, -deep, frame)
  windowGlass(k, x, y, 0.008 - deep, w - 0.115, top - low - 0.119, seed, false)
  if (w > 1.13) k.box(x, y, 0.032 - deep, 0.055, top - low, 0.058, frame)
  if (tall) k.box(x, low + (low < 5.3 ? 1.48 : 0.354), 0.035 - deep, w, 0.06, 0.068, frame)
  sill(k, o, frame, 0.04, 0.038, 0.035)
}

function balustrade(k: Kit, x: number, y: number, z: number, w: number) {
  k.box(x, y + 0.381, z, w, 0.766, 0.096, panel)
  const n = Math.round(w / 0.173)
  for (let i = 0; i < n; i++) {
    const u = x + w * ((i + 0.5) / n - 0.5)
    sheet(k, u - 0.022, u + 0.022, y + 0.105, y + 0.697, z + 0.051, '#c5b48e')
  }
  for (const h of [0.776, 1.012]) k.box(x, y + h, z, w, 0.029, 0.041, frame)
  for (let i = 0; i <= n; i++) {
    const u = x + w * (i / n - 0.5)
    sheet(k, u - 0.012, u + 0.012, y + 0.739, y + 1.02, z + 0.018, frame)
  }
}

// Upright joints between the perforated panels keep both ends square to
// the landings. The outside handrail follows the pitch of the treads.
function guard(k: Kit, run: number, rise: number, y: number, z: number) {
  const rail = 'metal:#474441',
    finish = 'perforated:#ded9c9'
  for (let j = 0; j < 3; j++) {
    const x = run * (j / 3 - 0.5),
      next = x + run / 3
    const lo = y + rise * (j / 3 - 0.5),
      hi = lo + rise / 3
    k.tri([x, lo, z], [next, hi, z], [next, hi + 0.735, z], finish, [
      [0, 0],
      [0.96, 0],
      [0.96, 0.699],
    ])
    k.tri([x, lo, z], [next, hi + 0.735, z], [x, lo + 0.735, z], finish, [
      [0, 0],
      [0.96, 0.699],
      [0, 0.699],
    ])
    k.box(x, lo + 0.355, z + 0.009, 0.035, 0.93, 0.039, rail)
  }
  k.box(run / 2, y + rise / 2 + 0.355, z + 0.009, 0.035, 0.93, 0.039, rail)
  k.box(0, y + 0.803, z, Math.hypot(run, rise), 0.049, 0.056, rail, 0, 0, Math.atan2(rise, run))
}

// Single flights change direction at each half landing. Keep the low iron
// gate at the front of the opening, in line with the private boundary.
function stair(k: Kit, w: number, depth: number) {
  const steel = 'metal:#dedbd0'
  const back = -depth + 0.06
  sheet(k, -w / 2, w / 2, -0.26, 7.87, back, '#4e4336')
  for (let i = 0; i < 3; i++) {
    const y = (landing * i) / 2
    for (const side of [-1, 1]) {
      const u = side * w * 0.274
      k.box(u, y + 1.06, back + 0.03, 0.91, 2.12, 0.05, '#616052')
      k.box(u, y + 1.37, back + 0.064, 0.691, 1.067, 0.044, 'glass:#353333')
    }
  }
  for (let i = 0; i < 4; i++) {
    const dir = i % 2 === 0 ? -1 : 1
    const y = (landing * i) / 4,
      z = -1.05 - (i % 2) * 0.925
    const run = w - 0.757,
      rise = landing / 4,
      span = Math.hypot(run, rise),
      tilt = Math.atan2(rise, run) * dir
    k.box(0, y + rise / 2 - 0.091, z, span, 0.153, 0.917, panel, 0, 0, tilt)
    k.box((dir * run) / 2, y + rise - 0.083, -1.51, 0.782, 0.166, 1.86, panel)
    guard(k, run, rise * dir, y + rise / 2 + 0.096, z + 0.461)
    for (let j = 0; j < 7; j++) {
      const t = (j + 0.5) / 7 - 0.5
      k.box(dir * run * t, y + rise * (t + 0.5) + 0.009, z, run / 7, rise / 7 - 0.018, 0.889, 'matte:#777166')
    }
  }
  k.box(0, landing / 2 - 0.091, back + 0.421, w, 0.182, 0.845, panel)
  k.box(0, 0.012, -depth / 2, w, 0.109, depth, 'matte:#7c766d')
  k.box(0, landing - 0.111, -depth / 2, w, 0.222, depth, panel)
  balustrade(k, 0, landing, -0.106, w - 0.032)
  k.box(0, 7.68, -depth / 2, w + 0.08, 0.181, depth + 0.131, panel, 0.069)
  for (let j = 0; j <= 16; j++) k.box(w * (j / 16 - 0.5), 0.515, -0.068, 0.016, 1.03, 0.023, steel)
  for (const h of [0.071, 1.025]) k.box(0, h, -0.068, w, 0.024, 0.038, steel)
  for (let j = 0; j < 8; j++)
    k.box(w * (j / 8 - 0.4375), 0.548, -0.031, 0.593, 0.018, 0.024, steel, 0, 0, j % 2 ? 0.766 : -0.766)
}

// Ends of the projecting gables in the frame of the long road-facing
// wall. Coordinates are measured from point 33, +x towards Arbury Road.
type Tower = [number, number, number]
const towers: Tower[] = [
  [-55.04, -44.04, -12.56],
  [-40.48, -29.11, 2.55],
  [-25.93, -14.95, -12.67],
  [-11.12, 0.06, 2.806],
  [3.93, 14.56, -11.99],
  [18.13, 29.66, 2.811],
  [33.08, 44.61, -11.71],
]

function tower(k: Kit, s: Site, [a, b, z]: Tower, n: number) {
  const sign = z > west ? 1 : -1,
    inner = sign === 1 ? west : east,
    depth = Math.abs(z - inner)
  const start = sign === 1 ? a : b,
    width = b - a,
    gap = 3.37,
    w = (width - gap) / 2
  const p = (x: number, t = z): Vec2 => [start + sign * x, t]
  for (const right of [false, true]) {
    const x = right ? w + gap : 0,
      h = right ? high : eaves,
      H = right ? eaves : high
    const face: Vec2[] = [
      [0, h],
      [w, H],
    ]
    const openings = [
      opening(w / 2, 1.35, 1.56, 2.073),
      opening(w / 2, 1.158, 3.514, 4.462),
      opening(w / 2, 1.398, 5.775, 7.22),
      opening(w / 2, 1.16, 8.613, 9.54),
    ]
    wall(k, s, p(x), p(x + w), { tops: face, bands, ops: openings }, () => {
      for (const [j, o] of openings.entries()) pane(k, o, n * 19 + j + (right ? 5 : 0))
      if (right) {
        const from = 6 * (n - 1) + 1
        k.sign(0.442, 2.413, 0.018, 0.371, 0.203, from + '–' + (from + 5), frame, '#353735', 0, {
          font: 'Arial,sans-serif',
          height: 0.62,
          border: false,
        })
        k.sign(0.442, 2.485, 0.022, 0.337, 0.043, 'ALBEMARLE WAY', 'transparent', '#363733', 0, {
          font: 'Arial,sans-serif',
          height: 0.8,
          border: false,
        })
      }
      k.box(right ? w - 0.36 : 0.36, 4.998, 0.018, 0.018, 10, 0.02, edge)
      k.box(
        w / 2,
        (h + H) / 2,
        0.009,
        Math.hypot(w, h - H) + 0.093,
        0.093,
        0.112,
        edge,
        0,
        0,
        Math.atan2(H - h, w)
      )
    })
    wall(k, s, p(x, inner), p(x), { tops: h, bands })
    wall(k, s, p(x + w), p(x + w, inner), { tops: H, bands })
    const seam: Vec2[] = right
      ? [
          [0, eaves],
          [w, high],
        ]
      : [
          [0, high],
          [w, eaves],
        ]
    wall(k, s, p(x + w, inner), p(x, inner), { base: eaves, tops: seam, bands })
    slope(k, s, [pRoof(x, h, z), pRoof(x + w, H, z), pRoof(x + w, H, inner), pRoof(x, h, inner)], tiles, eaves)
    function pRoof(u: number, height: number, t: number): [number, number, number] {
      return [start + sign * u, height, t]
    }
  }
  k.at((a + b) / 2, 0, z, sign === 1 ? 0 : pi, () => stair(k, gap, depth))
  wall(k, s, p(w, inner), p(w + gap, inner), { base: 7.56, tops: eaves, bands })
}

function balconies(k: Kit, s: Site, a: number, b: number, z: number, count: number, n: number) {
  const dir = z === west ? 1 : -1,
    span = (b - a) / count,
    start = dir === 1 ? a : b
  const windows: Opening[] = []
  // Geograph 5108078 shows just casements on the short bay by the letterbox.
  const endBay = n === 6 && count === 1
  for (let i = 0; i < count; i++) {
    const x = (i + 0.5) * span
    windows.push(
      opening(x, 1.328, 1.54, 2.079),
      opening(x - 0.21, 0.896, 3.616, 4.509),
      endBay ? opening(x, 1.398, 5.775, 7.22) : opening(x, 1.844, landing + 0.019, 7.225),
      opening(x + 0.16, 1.348, 8.59, 9.57)
    )
  }
  wall(k, s, [start, z], [start + dir * (b - a), z], { tops: eaves, bands, ops: windows }, (w) => {
    for (const [i, o] of windows.entries()) pane(k, o, 7 * n + i)
    for (let i = 0; i < count && !endBay; i++) {
      const x = (i + 0.5) * span,
        d = 1.238
      k.box(x, landing - 0.114, d / 2, span, 0.228, d, 'matte:#e1d3b2')
      balustrade(k, x, landing, d - 0.06, span - 0.113)
      if (i > 0) {
        k.box(i * span, 3.122, d / 2, 0.177, 6.538, d + 0.134, brick.tint)
        k.box(i * span, 6.41, d / 2, 0.197, 0.108, d + 0.163, edge)
      }
    }
    if (!endBay) {
      const portalSide = z === west ? (a > towers[n][0] ? 0 : w) : a > towers[n][0] ? w : 0
      k.box(portalSide, 3.04, 0.599, 0.161, 6.32, 1.25, brick.tint)
      k.box(portalSide, 6.228, 0.599, 0.19, 0.114, 1.291, edge)
    }
    k.box(w / 2, eaves - 0.037, 0.036, w, 0.09, 0.131, edge)
    k.cyl(0.128, eaves / 2, 0.071, 0.047, 0.047, eaves, edge, 6)
    if (n === 2 || n === 5) {
      const p = span * 0.84
      k.box(p, landing + 0.822, 0.887, 0.78, 0.266, 0.244, '#956949')
      k.ball(p - 0.108, landing + 1.06, 0.88, 0.31, 0.294, 0.2, '#65733b')
      k.ball(p + 0.204, landing + 1.06, 0.89, 0.179, 0.218, 0.18, '#566a37')
    }
  })
}

// The through stairs meet the green via shorter returns. Leave the full
// width of each approach clear to the point where the path meets the wall.
function link(k: Kit, s: Site, i: number) {
  const [l, r, outer] = towers[i],
    z = outer > west ? east : west
  const a = i ? towers[i - 1][1] : l,
    b = i + 1 < towers.length ? towers[i + 1][0] : r
  const mid = (l + r) / 2,
    lo = mid - 1.795,
    hi = mid + 1.795
  balconies(k, s, a, lo, z, i === 0 ? 1 : 2, i)
  balconies(k, s, hi, b, z, i === 6 ? 1 : 2, i)
  const x = z === west ? lo : hi
  const windows = [
    opening(1.795, 1.424, 0.06, 2.251, 0.19),
    opening(1.795, 1.295, 3.541, 4.522),
    opening(1.795, 1.352, 5.911, 7.187),
    opening(1.795, 1.294, 8.661, 9.56),
  ]
  wall(k, s, [x, z], [x === lo ? hi : lo, z], { tops: eaves, bands, ops: windows }, (w) => {
    for (const [j, o] of windows.entries()) pane(k, o, 13 * i + j)
    k.box(w / 2, 1.118, -0.15, 0.055, 2.143, 0.063, edge)
    k.box(w / 2, 2.303, 0.232, w, 0.147, 0.832, panel)
    k.box(w / 2, eaves - 0.04, 0.03, w, 0.087, 0.124, edge)
  })
}

function end(k: Kit, s: Site, x: number, dir: number) {
  const mid = dir > 0 ? -5.827 : -6.527,
    half = dir > 0 ? 1.811 : 2.143
  const out = x + dir * (dir > 0 ? 3.22 : 3.55),
    tip = dir > 0 ? west : east,
    other = dir > 0 ? east : west
  const p = (u: number, t = x): Vec2 => [t, mid - dir * u]
  const wing = [opening(1.91, 1.33, 3.637, 4.661)]
  if (dir === 1) {
    wing.push(opening(1.911, 1.368, 5.847, 7.19), opening(1.963, 1.331, 8.636, 9.59))
  }
  const crown = (z: number) => high - (high - eaves) * Math.abs(((z - (west + east) / 2) * 2) / (west - east))
  const width = Math.abs(tip - mid) - half
  if (dir > 0)
    wall(
      k,
      s,
      [x, tip],
      p(-half),
      {
        tops: [
          [0, eaves],
          [width, crown(mid + dir * half)],
        ],
        bands,
        ops: wing,
      },
      () => {
        for (const [i, o] of wing.entries()) pane(k, o, 5 + i)
      }
    )
  wall(
    k,
    s,
    p(-half),
    p(-half, out),
    { tops: high, bands, ops: wing.map((o) => ({ ...o, x: Math.abs(x - out) / 2 })) },
    () => {
      for (const [i, o] of wing.entries()) pane(k, { ...o, x: Math.abs(x - out) / 2 }, 19 + i)
    }
  )
  const endWindows = [
    opening(half, 1.46, 1.508, 2.047),
    opening(half, 1.456, 3.598, 4.555),
    opening(half, 1.371, 5.77, 7.167),
    opening(half, 1.35, 8.587, 9.654),
  ]
  wall(k, s, p(-half, out), p(half, out), { tops: high, bands, ops: endWindows }, () => {
    for (const [i, o] of endWindows.entries()) pane(k, o, 7 + i)
  })
  wall(k, s, p(half, out), p(half), { tops: high, bands })
  if (Math.abs(other - mid) > half + 0.02)
    wall(k, s, p(half), [x, other], {
      tops: [
        [0, crown(mid - dir * half)],
        [Math.abs(other - mid) - half, eaves],
      ],
      bands,
    })
  k.box((x + out) / 2, high - 0.03, mid, Math.abs(out - x) + 0.074, 0.139, 2 * half + 0.122, 'matte:#6f6559')
}

export default {
  id: 'w881965827',
  name: 'Albemarle Way flats',
  view: [416.39, -2820.03, 425, -2794, 1.62],
  eaves,
  roofRise: high - eaves,
  mass(k, site) {
    onFront(k, site, 33, (s) => {
      const l = towers[0][0],
        r = towers.at(-1)![1],
        mid = (west + east) / 2
      for (const z of [west, east])
        slope(
          k,
          s,
          [
            [l, eaves, z],
            [r, eaves, z],
            [r, high, mid],
            [l, high, mid],
          ],
          tiles,
          eaves
        )
      ridge(k, [l, high, mid], [r, high, mid], '#564b43')
      for (const [i, t] of towers.entries()) {
        tower(k, s, t, 7 - i)
        link(k, s, i)
      }
      end(k, s, l, -1)
      end(k, s, r, 1)
    })
    return true
  },
} satisfies BuildingDetail
