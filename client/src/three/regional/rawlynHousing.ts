import type { Feature, Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { coat } from './homeFinish'
import { toLocal } from './homePlan'
import { bar, framed, onPlot, opening, wall, type Plot } from './millRoadWork'
import { sheet, type P3 } from './placeParts'
import { landing, posts } from './places/plans/rawlynCourt'

// D07 B423 r2257447. The council photograph is undated.
// https://www.cambridge.gov.uk/rawlyn-court-sheltered-housing-scheme
// The south face has a lower wing, a white dormer and a higher eastern bay.
// +U runs east along the first wing, +V north into the courtyard.
const brick = coat('gault:#c6b088:#baa990:0.47')
const tiles = 'pantile:#877970'
const white = 'enamel:#ebece9'
const metal = 'metal:#abb0b5'
const dark = 'metal:#443d38'
const low = 2.813
const high = 4.49
const point = ([u, v]: Vec2, y: number): P3 => [u, y, -v]

function gutter(k: Kit, a: Vec2, b: Vec2, y: number) {
  bar(k, [a, y], [b, y], 0.168, 0.174, '#665342', -0.062, 0.054)
  bar(k, [a, y], [b, y], 0.113, 0.095, dark, 0.014, 0.151)
}

// Glass at the private entrance is dark and sealed. The address plate,
// sensors, meeting stiles and table-height crossbar sit in front of it.
function entrance(plot: Plot, a: Vec2, b: Vec2) {
  const { k } = plot
  const w = b[0] - a[0]
  const doors = opening(w / 2, 4.064, 0.079, 2.514, 0.137)
  wall(plot, {
    p: a,
    q: b,
    tops: low,
    paint: brick,
    holes: [doors],
    dress: () => {
      framed(k, doors, {
        paint: white,
        lights: [0.94, 1, 1, 0.96],
        bar: 0.105,
        bars: [1.051],
        glass: 'glass:#516165',
      })
      k.box(w / 2, 2.289, -0.063, 0.278, 0.111, 0.105, dark)
      k.box(w / 2, 1.232, -0.032, 0.035, 2.269, 0.058, 'metal:#67696c')
      k.box(w / 2 - 0.272, 1.542, -0.056, 0.309, 0.32, 0.021, '#d3d3cd')
      for (let i = 0; i < 4; i++)
        k.box(w / 2 - 0.272, 1.603 - 0.042 * i, -0.039, 0.168, 0.009, 0.016, '#5e6871')
      for (const s of [-1, 1]) k.box(w / 2 + 0.106 * s, 1.038, -0.009, 0.038, 0.379, 0.069, white)
    },
  })
}

// Hipped standing-seam canopy and low skylight behind the head of the hip.
function canopy(k: Kit) {
  const l = 5.946,
    r = 12.667,
    z = landing,
    top = 4.336,
    lip = 2.934
  const a: P3 = [l, lip, z],
    b: P3 = [r, lip, z],
    c: P3 = [11.892, top, -0.253],
    d: P3 = [9.611, top, -0.253]
  sheet(k, [a, b, c, d], metal)
  sheet(k, [[l, lip, -0.253], a, d], metal)
  sheet(k, [b, [r, lip, -0.253], c], metal)
  for (const [p, q] of [
    [a, d],
    [b, c],
  ] as const)
    k.rod(...p, ...q, 0.033, white, 6)
  for (let i = 1; i < 13; i++) {
    const x = l + ((r - l) * i) / 13
    k.rod(x, lip + 0.007, z, 9.611 + (2.281 * i) / 13, top + 0.007, -0.253, 0.018, 'metal:#969a9c', 5)
  }
  k.box((l + r) / 2, lip - 0.115, z / 2 - 0.032, r - l, 0.212, z + 0.064, '#c2c0b7')
  k.box((l + r) / 2, lip - 0.061, z, r - l + 0.056, 0.173, 0.165, white)
  k.box((l + r) / 2, lip - 0.132, z + 0.087, r - l + 0.061, 0.06, 0.058, metal)
  for (const x of posts) k.cyl(x, 1.292, z - 0.313, 0.061, 0.061, 2.88, white, 8)
  for (const x of [7.554, 10.912, 11.962]) k.box(x, 2.697, 2.936, 0.326, 0.043, 0.146, 'light:#eddcbf')
  k.cyl(r - 0.037, 1.281, z - 0.118, 0.047, 0.047, 2.853, dark, 8)
  k.box(10.994, 4.799, -0.38, 2.079, 1.131, 1.024, white)
  const skylight = opening(0, 2.15, 4.286, 5.249, 0.093)
  k.at(10.943, 0, 0.293, 0, () =>
    framed(k, skylight, { paint: white, bar: 0.076, lights: [1, 1, 1], glass: 'glass:#b9c4ce' })
  )
  k.box(10.941, 5.253, 0.112, 2.205, 0.159, 0.49, metal)
}

function dormer(k: Kit) {
  k.box(8.754, 4.997, -1.622, 2.041, 1.962, 3.939, white)
  const light = opening(0, 1.858, 4.413, 5.89, 0.109)
  k.at(8.754, 0, 0.527, 0, () =>
    framed(k, light, {
      paint: white,
      bar: 0.088,
      lights: [1, 1],
      bars: [0.788],
      glass: 'glass:#a3b0b8',
      sill: white,
    })
  )
  k.box(8.755, 6.074, -1.749, 2.167, 0.246, 4.491, metal)
  for (let i = 1; i < 6; i++) k.box(7.676 + 0.36 * i, 6.065, 0.502, 0.03, 0.23, 0.03, 'metal:#888e95')
}

function juliet(k: Kit, x: number, width: number) {
  for (const y of [2.246, 3.296]) k.box(x, y, 0.276, width + 0.043, 0.054, 0.068, dark)
  const n = Math.ceil(width / 0.119)
  for (let i = 0; i <= n; i++) k.box(x + width * (i / n - 0.5), 2.77, 0.276, 0.023, 1.058, 0.022, dark)
  for (const s of [-1, 1]) {
    k.box(x + (s * width) / 2, 2.772, 0.27, 0.059, 1.097, 0.055, dark)
    for (const y of [2.246, 3.296]) k.box(x + (s * width) / 2, y, 0.135, 0.052, 0.051, 0.301, dark)
  }
}

function front(plot: Plot, p: Vec2[], ridge: Vec2) {
  const { k } = plot
  const left: Vec2 = [6.998, 0]
  const a: Vec2 = [7.289, -1.829],
    b: Vec2 = [11.779, -1.829],
    c: Vec2 = [12.737, -4.202]
  const glass = [
    opening(0.357, 0.597, 0.128, 2.15),
    opening(2.476, 1.762, 1.008, 2.167),
    opening(5.621, 2.605, 0.179, 2.165),
  ]
  wall(plot, {
    p: p[6],
    q: left,
    tops: low,
    paint: brick,
    holes: glass,
    dress: () => {
      glass.forEach((h, i) =>
        framed(k, h, {
          paint: white,
          lights: i ? [1, 1.4, 1] : [1],
          bar: 0.074,
          bars: i === 1 ? [] : [0.813],
          sill: white,
          seed: i * 4,
        })
      )
      for (const x of [1.024, 3.821]) {
        k.box(x, 1.247, 0.108, 0.184, 0.173, 0.222, dark)
        k.box(x, 1.303, 0.135, 0.204, 0.047, 0.201, '#c4b5a7')
      }
    },
  })
  gutter(k, p[6], left, low)
  wall(plot, { p: left, q: a, tops: low, paint: brick })
  entrance(plot, a, b)
  wall(plot, {
    p: b,
    q: c,
    tops: [
      [0, low],
      [Math.hypot(c[0] - b[0], c[1] - b[1]), high],
    ],
    paint: brick,
  })
  const upper = opening(0, 0.872, 2.478, 5.333, 0.105)
  k.at(12.427, 0, 4.479, 0, () => {
    k.box(0, 4.016, -1.32, 1.034, 2.871, 2.397, '#dbd9ce')
    framed(k, upper, { paint: white, bar: 0.082, bars: [1.198, 2.072], glass: 'glass:#9dabb0' })
    for (let i = 0; i < 5; i++) k.box(-0.561, 4.733, -0.389 - i * 0.402, 0.058, 1.272, 0.044, white)
    k.box(-0.529, 4.756, -1.196, 0.031, 1.284, 2.185, 'glass:#9ca8ac')
    k.box(-0.041, 5.479, -1.213, 1.311, 0.211, 2.718, white)
    juliet(k, 0, 1.144)
  })
  wall(plot, { p: c, q: p[11], tops: high, paint: brick })
  // The lower pan-tiled slope continues behind the metal hood.
  const end: Vec2 = [13.49, 0]
  sheet(k, [point(left, low), point(a, low), point(b, low), point(end, low)], metal)
  sheet(k, [point(b, low), point(c, high), point(p[11], high), point(end, low)], metal)
  sheet(k, [point(p[6], low), point([13.49, 0], low), point([13.49, 4.727], 5.605), point(ridge, 5.605)], tiles)
  canopy(k)
  dormer(k)
}
// Each eave follows the mapped boundary, including the inner garden.
// Fold the roofs at the surveyed ridge lines, sharing the end of each run.
function range(plot: Plot, edge: Vec2[], a: Vec2, b: Vec2, eave: number, top: number | Vec2, two = false) {
  const { k } = plot
  const run = Math.hypot(b[0] - a[0], b[1] - a[1])
  const ridge = (t: number) => (typeof top === 'number' ? top : top[0] + t * (top[1] - top[0]))
  let from = a,
    along = 0
  for (let i = 1; i < edge.length; i++) {
    const p = edge[i - 1],
      q = edge[i]
    const w = Math.hypot(q[0] - p[0], q[1] - p[1])
    const n = Math.floor(w / 3.43)
    const windows: ReturnType<typeof opening>[] = []
    const floor = plot.floor((p[0] + q[0]) / 2, (p[1] + q[1]) / 2)
    const y = Math.min(eave - (two ? 4.749 : 2.346), Math.max(-0.191, floor))
    for (let j = 0; j < n; j++) {
      const x = (w * (j + 0.5)) / n
      windows.push(opening(x, j % 3 === 2 ? 0.907 : 1.688, y + 0.983, y + 2.206))
      if (two) windows.push(opening(x, j % 3 === 2 ? 0.907 : 1.688, y + 3.508, y + 4.691))
    }
    wall(plot, {
      p,
      q,
      tops: eave,
      paint: brick,
      holes: windows,
      dress: () => {
        windows.forEach((h, j) =>
          framed(k, h, {
            paint: white,
            lights: h.w > 1 ? [1, 1.77] : [1],
            bar: 0.068,
            sill: white,
            seed: j + 3 * i,
          })
        )
      },
    })
    gutter(k, p, q, eave)
    const station = (q[0] - a[0]) * (b[0] - a[0]) + (q[1] - a[1]) * (b[1] - a[1])
    const t = i === edge.length - 1 ? 1 : Math.max(along, Math.min(1, station / (run ** 2 || 1)))
    const to: Vec2 = [a[0] + t * (b[0] - a[0]), a[1] + t * (b[1] - a[1])]
    // A short return at a setback closes in brick up to the ridge.
    const gable = (q[0] - p[0]) * (to[1] - p[1]) <= (q[1] - p[1]) * (to[0] - p[0])
    sheet(
      k,
      [point(p, eave), point(q, eave), point(to, ridge(t)), point(from, ridge(along))],
      gable ? brick.tint : tiles
    )
    from = to
    along = t
  }
}

function east(plot: Plot, p: Vec2[], inside: Vec2) {
  const { k } = plot
  const a = p[11],
    b = p[12],
    c = p[13]
  const w = Math.hypot(b[0] - a[0], b[1] - a[1])
  const d = Math.hypot(c[0] - b[0], c[1] - b[1])
  const left: Vec2 = [a[0] + 1.078, a[1] + 5.014],
    right: Vec2 = [b[0] + 1.078, b[1] + 5.014]
  const peak: Vec2 = [(left[0] + right[0]) / 2, (left[1] + right[1]) / 2]
  const lights = [opening(1.769, 1.787, 3.094, 4.178), opening(4.697, 1.706, 2.023, 4.157)]
  wall(plot, {
    p: a,
    q: b,
    tops: high,
    paint: brick,
    holes: lights,
    dress: () => {
      framed(k, lights[0], {
        paint: white,
        lights: [1, 1.487, 1],
        bar: 0.072,
        sill: white,
        glass: 'glass:#556365',
      })
      framed(k, lights[1], {
        paint: white,
        lights: [1, 1.515],
        bar: 0.078,
        sill: white,
        glass: 'glass:#a0b0b6',
      })
      juliet(k, 4.697, 1.942)
      k.cyl(w - 0.125, 2.103, 0.059, 0.051, 0.051, 4.928, dark, 7)
      const angle = Math.atan2(7.074 - high, 5.129)
      k.box(4.327, 5.914, -2.61, 1.944, 0.129, 2.531, dark, angle)
      k.box(4.327, 5.994, -2.557, 1.751, 0.066, 2.369, 'glass:#9caebd', angle)
      k.box(4.327, 6.018, -2.529, 1.756, 0.083, 0.055, white, angle)
    },
  })
  wall(plot, {
    p: b,
    q: c,
    tops: [
      [0, high],
      [5.13, 7.074],
      [d, 5.222],
    ],
    paint: brick,
  })
  gutter(k, a, b, high)
  sheet(k, [point(a, high), point(b, high), point(right, 7.074), point(left, 7.074)], tiles)
  sheet(k, [point(right, 7.074), point(c, 5.222), point(peak, 7.074)], tiles)
  sheet(k, [point(inside, 5.222), point(left, 7.074), point(peak, 7.074)], tiles)
  bar(k, [left, 7.074], [right, 7.074], 0.139, 0.102, '#795e49')
  return { peak, left }
}

// The upper roof closes against the lower ridge where the cross section
// changes between single- and two-storey flats.
function join(k: Kit, line: Vec2[], bottom: number[], top: number[]) {
  for (let i = 1; i < line.length; i++)
    sheet(
      k,
      [
        point(line[i - 1], bottom[i - 1]),
        point(line[i], bottom[i]),
        point(line[i], top[i]),
        point(line[i - 1], top[i - 1]),
      ],
      brick.tint
    )
}

export function rawlynHousing(k: Kit, site: Feature) {
  onPlot(k, site, site.points[6], site.points[7], (plot) => {
    const local = (p: Vec2) => toLocal(plot.frame, p)
    const p = site.points.map(local),
      h = site.holes![0].map(local)
    // 11 December 2019 EA TL4555. The eastern and northern arms rise
    // 7–8 m above grade. A single storey extends around the car park.
    const nw: Vec2 = [-0.562, 58.723],
      ne: Vec2 = [24.638, 50.776]
    const sw: Vec2 = [-4.207, 4.727],
      se: Vec2 = [13.49, 4.727]
    const elbow: Vec2 = [-4.57, -10.258],
      bend: Vec2 = [-13.911, -10.16],
      end: Vec2 = [-14.603, -27.247]
    front(plot, p, sw)
    const { peak, left } = east(plot, p, h[3])
    range(plot, p.slice(13, 20), peak, ne, 5.222, [7.074, 7.786], true)
    range(plot, p.slice(19, 30), ne, nw, 5.222, 7.786, true)
    range(plot, [h[1], h[2]], nw, ne, 5.222, 7.786, true)
    range(plot, [h[2], h[3]], ne, peak, 5.222, [7.786, 7.074], true)
    range(plot, p.slice(29, 35), nw, sw, 3.157, 5.605)
    range(plot, [...h.slice(4), h[0], h[1]], sw, nw, 3.157, 5.605)
    range(plot, [h[3], h[4]], se, sw, low, 5.605)
    range(plot, p.slice(34, 36), sw, elbow, low, 5.605)
    range(plot, p.slice(35, 37), elbow, bend, 2.422, 4.492)
    range(plot, p.slice(36), bend, end, 2.422, 4.492)
    range(plot, [p[40], p[0], p[1]], end, end, 2.422, 4.492)
    range(plot, p.slice(1, 5), end, bend, 2.422, 4.492)
    range(plot, p.slice(4, 6), bend, elbow, 2.422, 4.492)
    range(plot, p.slice(5, 7), elbow, sw, low, 5.605)
    join(k, [p[29], nw, h[1]], [3.157, 5.605, 3.157], [5.222, 7.786, 5.222])
    join(k, [p[35], elbow, p[5]], [2.422, 4.492, 2.422], [low, 5.605, low])
    join(k, [p[34], sw, h[4]], [low, 5.605, low], [3.157, 5.605, 3.157])
    // Upper return behind the glass landing.
    sheet(k, [point(se, 5.605), point([13.49, 0], low), point(p[11], high), point(left, 7.074)], brick.tint)
    sheet(k, [point(se, 5.605), point(left, 7.074), point(h[3], 5.222), point(h[3], low)], brick.tint)
  })
}
