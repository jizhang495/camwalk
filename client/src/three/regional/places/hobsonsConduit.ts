import { rng } from '../../../art/pixel'
import { rigid, type Kit } from '../../kit'
import { clump } from '../../plants'
import { stream } from '../brooksideGrounds'
import { hobsonCrest } from '../hobsonCarving'
import type { Place } from '../placePainters'
import { alongParts, type P3 } from '../placeParts'
import { baseWidth, baseYaw, board, centre, iron, pool, retaining } from './plans/hobsonsConduit'

// Hobson's Conduit on the Lensfield Road green, N Chadwick, 28 July 2023.
// https://www.geograph.org.uk/photo/7856976
// The near lip, stone courses, niche depths, plaque, summer planting
// and parapet carvings are estimates from this west-bank view.
const pale = 'plaster:#faf5eb',
  worn = 'plaster:#c5bcb1'
const warm = 'plaster:#cfbd9f',
  dark = 'plaster:#76695b'
const trim = 'plaster:#ded2bd',
  stain = 'plaster:#938371'
const metal = 'enamel:#d3d1bd'
const facet = 0.465,
  footRadius = 1.029,
  slabTop = 0.689
type Course = [y: number, distance: number, finish?: string]

// One side of the octagon. Alternate faces are slightly wider and
// present the reliefs square to the viewer on each side of the green.
function side(k: Kit, i: number) {
  const bevel = i % 2 === 1
  const edge = (d: number) => d * (bevel ? (1 - facet) * Math.SQRT1_2 : facet)
  const out = (d: number) => d * (bevel ? (1 + facet) * Math.SQRT1_2 : 1)
  function course(profile: Course[]) {
    for (let j = 1; j < profile.length; j++) {
      const [y, d] = profile[j - 1],
        [top, depth, finish = trim] = profile[j]
      const l = edge(d),
        r = edge(depth)
      const a: P3 = [-l, y, out(d)],
        b: P3 = [l, y, out(d)]
      const c: P3 = [r, top, out(depth)],
        e: P3 = [-r, top, out(depth)]
      const base = y + i * 0.173,
        v = base + Math.hypot(top - y, depth - d)
      const u = i * 0.787
      const shade = 0.965 + 0.066 * Math.sin(i * 17 + y * 11)
      k.tri(
        a,
        b,
        c,
        finish,
        [
          [u - l, base],
          [u + l, base],
          [u + r, v],
        ],
        [shade, 0.92, 1]
      )
      if (r)
        k.tri(
          a,
          c,
          e,
          finish,
          [
            [u - l, base],
            [u + r, v],
            [u - r, v],
          ],
          [shade, 1, shade]
        )
    }
  }
  // The lower mouldings are chalkier than the shaft. Fine rust staining
  // follows the bottom arris, beneath the otherwise pale stone faces.
  course([
    [slabTop, footRadius],
    [0.735, footRadius, 'plaster:#d2c4ac'],
    [0.751, footRadius, i % 3 ? '#bb9d7c' : '#9e7252'],
    [0.768, 1.062, 'plaster:#c6b8a0'],
    [0.809, 1.062, 'plaster:#e9e2cc'],
    [0.854, 1.025, 'plaster:#e9e2cc'],
    [1.117, 1.025, 'honedStone:#ded6c4'],
    [1.138, 1.064, 'plaster:#baad94'],
    [1.168, 1.082, trim],
    [1.2, 1.082, pale],
    [1.217, 1.022, pale],
    [1.254, 1.018, trim],
    [1.282, 0.97, pale],
    [1.304, 0.94, trim],
  ])
  if (!i) jointLeaves(k)
  // Deeply splayed pilasters frame the damp recess under each shell.
  const half = edge(0.94),
    z = out(0.94)
  const xs = [-half, 0.129 - half, 0.2 - half, 0, half - 0.2, half - 0.129, half]
  const heights = [1.304, 1.37, 1.534, 1.788, 2.016]
  const tones = [worn, trim, 'plaster:#dfcba7', 'plaster:#dfcba7', trim, 'plaster:#b6ad9f']
  const point = (j: number, y: number): P3 => [xs[j], y, z - (j >= 2 && j <= 4 ? 0.09 : 0)]
  const sill = (j: number) => point(j, heights[0])
  k.tri(sill(1), sill(5), sill(4), worn)
  k.tri(sill(1), sill(4), sill(2), worn)
  function shade(j: number, h: number) {
    const patch = 1.01 + 0.14 * Math.cos(11 * i + 13 * j + 6 * h)
    const damp = h < 2 ? Math.max(0, 1 - Math.abs(j - 3) / 2) * (h ? 0.29 : 0.62) : 0
    return patch - damp - (h === 4 ? 0.12 : 0)
  }
  for (let h = 0; h < heights.length - 1; h++) {
    const a = heights[h],
      b = heights[h + 1]
    for (let j = 0; j < xs.length - 1; j++) {
      const p = point(j, a),
        q = point(j + 1, a),
        r = point(j + 1, b),
        s = point(j, b)
      const u = xs[j] + i * 0.718,
        v = xs[j + 1] + i * 0.718
      k.tri(
        p,
        q,
        r,
        tones[j],
        [
          [u, a],
          [v, a],
          [v, b],
        ],
        [shade(j, h), shade(j + 1, h), shade(j + 1, h + 1)]
      )
      k.tri(
        p,
        r,
        s,
        tones[j],
        [
          [u, a],
          [v, b],
          [u, b],
        ],
        [shade(j, h), shade(j + 1, h + 1), shade(j, h + 1)]
      )
    }
  }
  course([
    [2.016, 0.85],
    [2.016, 0.958, dark],
    [2.039, 0.967, stain],
    [2.058, 0.967, worn],
    [2.072, 0.94, trim],
  ])
  k.at(0, 0, z, 0, () => shell(k, half))
  course([
    [2.37, 0.94],
    [2.395, 0.979, dark],
    [2.414, 0.979, stain],
    [2.436, 0.948, worn],
    [2.458, 0.934, trim],
    [2.884, 0.934, bevel ? warm : 'plaster:#e1ceb0'],
    [2.89, 0.955, stain],
    [2.913, 0.955, trim],
    [2.923, 0.973, dark],
    [2.941, 0.973, worn],
    [2.969, 0.989, trim],
    [2.985, 0.989, stain],
    [3.013, 0.937, trim],
    [3.199, 0.937, 'plaster:#cbb899'],
    [3.235, 0.956, dark],
    [3.281, 1.012, stain],
    [3.322, 1.035, dark],
    [3.349, 1.028, worn],
    [3.377, 0.976, stain],
    [3.397, 0.952, dark],
    [3.447, 0.952, worn],
    [3.447, 0, stain],
  ])
  k.at(0, 2.67, out(0.934), 0, () => {
    if (bevel) vent(k)
    else panel(k, i === 0)
  })
}

/** The joints in the fan deepen towards a central throat behind the lip. */
function shell(k: Kit, half: number) {
  const low = 2.072,
    high = 2.37
  const rim = (i: number, outer: boolean): P3 => {
    const a = (i * Math.PI) / 22
    const r = outer ? 0.27 : 0.24
    const h = r + (i % 2 ? 0.008 : -0.019)
    return [r * Math.cos(a), low + h * Math.sin(a), outer ? 0 : i % 2 ? 0.023 : 0.013]
  }
  const throat: P3 = [0, low + 0.014, -0.078]
  for (let i = 0; i < 22; i++) {
    const l = rim(i + 1, false),
      r = rim(i, false),
      a = rim(i, true),
      b = rim(i + 1, true)
    k.tri(throat, r, l, i % 2 ? 'plaster:#947857' : 'plaster:#bda282', undefined, [0.47, 1, 0.91])
    k.tri(r, a, b, trim)
    k.tri(r, b, l, trim)
    k.tri(b, a, [a[0], high, 0], worn)
    k.tri(b, [a[0], high, 0], [b[0], high, 0], worn)
  }
  for (const x of [-half, 0.27]) {
    const end = x < 0 ? -0.27 : half
    k.tri([x, low, 0], [end, low, 0], [end, high, 0], worn)
    k.tri([x, low, 0], [end, high, 0], [x, high, 0], worn)
  }
  // Close the sill between the recessed throat and the projecting rim.
  for (const i of [0, 22]) {
    const lip = rim(i, false)
    k.tri(throat, lip, [lip[0], low, 0], stain)
    k.tri(throat, [lip[0], low, 0], [0, low, 0], dark)
  }
  k.box(0, low + 0.022, -0.04, 0.094, 0.051, 0.076, stain)
}

/** A small quatrefoil in each return. */
function vent(k: Kit) {
  k.box(0, 0, 0.009, 0.239, 0.23, 0.024, 'plaster:#c0af98')
  for (let i = 0; i < 4; i++) {
    const a = (i * Math.PI) / 2
    k.cyl(0.056 * Math.sin(a), 0.056 * Math.cos(a), 0.022, 0.037, 0.037, 0.008, '#312e29', 8, Math.PI / 2)
    k.box(
      0.079 * Math.sign(Math.cos(a + 0.5)),
      0.079 * Math.sign(Math.sin(a + 0.5)),
      0.023,
      0.031,
      0.031,
      0.009,
      '#574e3f',
      0,
      0,
      Math.PI / 4
    )
  }
  k.cyl(0, 0, 0.026, 0.025, 0.025, 0.019, stain, 8, Math.PI / 2)
}

function panel(k: Kit, west: boolean) {
  for (const s of [-1, 1]) {
    k.box(s * 0.359, 0, 0.019, 0.036, 0.415, 0.044, trim)
    k.box(0, s * 0.191, 0.021, 0.684, 0.032, 0.055, trim)
    k.box(0, s * 0.167, 0.011, 0.673, 0.013, 0.029, stain)
  }
  if (!west) return
  // Only fragments are legible in the 2023 view. Indicate the worn
  // lines of lettering without inventing the missing dates or words.
  const letters = { font: 'Georgia, serif', height: 0.8, border: false, weight: 400, pixelsPerMetre: 720 }
  k.sign(0, 0.062, 0.008, 0.44, 0.061, 'Market Hill', 'transparent', '#856d53', 0, letters)
  k.sign(0, -0.102, 0.008, 0.554, 0.064, 'Public Subscription', 'transparent', '#856d53', 0, letters)
  for (const y of [0.117, 0.007, -0.047])
    for (let j = 0; j < 5; j++)
      k.box((j - 2) * 0.11, y, 0.004, 0.084 + 0.015 * Math.cos(y * 74 + j), 0.012, 0.007, '#9e896f')
}

// Low growth at the visible joint of the octagon and square slab.
// Follow the chamfer on the left. The opposite bank is undocumented.
function jointLeaves(k: Kit) {
  const random = rng(7856976)
  for (const [start, run, count] of [
    [-1.01, 0.16, 23],
    [0.33, 0.08, 12],
  ]) {
    for (let i = 0; i < count; i++) {
      const x = start + random(run)
      const z = Math.min(footRadius, footRadius * (1 + facet) - Math.abs(x)) + 0.012
      const a = random(Math.PI) + (x < 0 ? 0.65 : 0),
        c = Math.cos(a),
        s = Math.sin(a)
      const reach = 0.036 + random(0.113),
        h = 0.022 + random(0.074)
      const at = (t: number, width: number): P3 => [
        x + t * c * reach - s * width,
        slabTop - 0.012 + t * h + t * (1 - t) * 0.076,
        z + t * s * reach + c * width,
      ]
      const leaf = ['#61612c', '#77733b', '#746338', '#555c2f'][i % 4]
      const l = at(0.55, 0.011),
        r = at(0.55, -0.011)
      k.tri(at(0, 0), l, r, leaf, undefined, [0.44, 0.89, 0.97])
      k.tri(r, l, at(1, 0), leaf, undefined, [0.97, 0.89, 1.15])
    }
  }
}

function platform(k: Kit) {
  k.box(0, 0.267, 0, baseWidth, 0.788, baseWidth, 'honedStone:#d8ceb8')
  k.box(0, slabTop - 0.014, 0, baseWidth + 0.006, 0.028, baseWidth + 0.006, 'plaster:#b3a38c')
  for (let i = 0; i < 4; i++) {
    k.at(0, 0, 0, (i * Math.PI) / 2, () => {
      const front = baseWidth / 2
      k.box(0, 0.309, front + 0.002, 0.008, 0.703, 0.008, 'plaster:#b5a687')
      for (const x of [-0.052, 0.052])
        k.cyl(x, 0.596, front + 0.008, 0.014, 0.014, 0.016, stain, 6, Math.PI / 2)
    })
  }
}

// Low black interpretive panel seen above the summer flowers. Only
// the heading can be read. Keep two blocks of worn light engraving.
function information(k: Kit) {
  const paint = 'enamel:#505459'
  for (const x of [-0.34, 0.34]) k.box(x, 0.194, 0, 0.035, 0.519, 0.05, paint)
  k.box(0, 0.447, 0, 0.91, 0.35, 0.027, paint, -0.573)
  k.box(0, 0.637, -0.093, 0.91, 0.094, 0.034, paint)
  k.sign(0, 0.637, -0.072, 0.416, 0.064, 'HOBSON’S CONDUIT', 'transparent', '#e6e4d8', 0, {
    height: 0.72,
    weight: 500,
    pixelsPerMetre: 640,
    border: false,
  })
  const mark = (x: number, y: number): P3 => [x, y, 0.02 - (y - 0.447) * Math.tan(0.573)]
  const random = rng(7856976)
  for (const s of [-1, 1])
    for (let i = 0; i < 12; i++) {
      const start = s * 0.218 - 0.187,
        y = 0.564 - i * 0.02,
        end = start + 0.297 + random(0.076)
      for (let x = start; x < end - 0.016; ) {
        const r = Math.min(end, x + 0.026 + random(0.049))
        const tint = random() < 0.5 ? '#9b998a' : '#858579'
        k.tri(mark(x, y), mark(r, y), mark(r, y + 0.006), tint)
        k.tri(mark(x, y), mark(r, y + 0.006), mark(x, y + 0.006), tint)
        x = r + 0.009
      }
    }
}

// The pale flowers form small loose sprays. Break the rim up with gaps
// between the florets, with softer grey and straw tones in the grass.
function flowers(k: Kit, x: number, z: number, seed: number, east: boolean) {
  const random = rng(7856976 + 7793 * seed)
  const foot = !east && x > 332.65 ? 0.014 : -0.032
  const h = (east ? 0.28 : 0.47) + random(0.17)
  const tint = ['#738032', '#6b792b', '#5d712d', '#858533'][seed % 4]
  clump(k, [x, foot, z], h, 0.6, tint, { cards: 11, seed })
  const count = (east ? 4 : 8) + Math.floor(random(6))
  for (let i = 0; i < count; i++) {
    const angle = seed + i * 2.4 + random(0.67),
      reach = 0.216 * Math.sqrt(random())
    const u = x + Math.cos(angle) * reach,
      v = z + Math.sin(angle) * reach
    const top = foot + h - 0.018 + random(0.155)
    const y = !east && Math.hypot(u - board[0], v - board[1]) < 0.54 ? top * 0.77 : top
    k.tri([x - 0.006, foot, z], [x + 0.006, foot, z], [u, y, v], '#78803d')
    const colour = east && seed % 3 ? '#d1b651' : ['#bcb6a6', '#aaa390', '#c9c4b0', '#d4cdb9'][i % 4]
    const r = 0.018 + random(0.014)
    const tip = (a: number): P3 => {
      const d = r * (0.8 + random(0.38))
      return [u + Math.sin(a) * d, y + d * (0.28 + 0.24 * Math.cos(a + angle)), v + Math.cos(a) * d]
    }
    for (let j = 0; j < 5; j++) {
      const a = angle + (j * 2 * Math.PI) / 5
      k.tri([u, y, v], tip(a - 0.49), tip(a + 0.49), colour, undefined, [0.58, 0.99, 0.82])
    }
  }
}

export default {
  *paint(k) {
    const [x, z] = centre,
      floor = k.ground(x, z),
      axis = (-3 * Math.PI) / 8
    rigid(k, floor, () => k.at(x, 0, z, baseYaw, () => platform(k)))
    yield
    for (let i = 0; i < 8; i++) {
      rigid(k, floor, () => k.at(x, 0, z, axis + (i * Math.PI) / 4, () => side(k, i)))
      yield
    }
    rigid(k, floor, () => k.at(x, 0, z, axis, () => hobsonCrest(k)))
    yield
    rigid(k, k.ground(...board), () => k.at(board[0], 0, board[1], baseYaw, () => information(k)))
    yield
    yield* stream(k, pool)
    yield* alongParts(k, retaining, 2.45, (w) => {
      k.box(0, 0.085, 0, w, 0.358, 0.246, 'stock:#a9a590')
      k.box(0, 0.286, 0, w, 0.044, 0.268, 'honedStone:#857e6b')
    })
    yield* alongParts(k, iron, 2.1, (w, i, last) => {
      k.box(-w / 2, 0.698, 0, 0.043, 1.556, 0.043, metal)
      if (last) k.box(w / 2, 0.698, 0, 0.043, 1.556, 0.043, metal)
      for (const y of [0.19, 1.369]) k.box(0, y, 0, w, 0.031, 0.036, metal)
      const n = Math.round(w / 0.142)
      for (let j = 1; j < n; j++)
        k.box(w * (j / n - 0.5), 0.797, 0, 0.018, 1.352, 0.018, (i + j) % 7 ? metal : '#b2ad9d')
    })
    // The flowers on the near bank are loose tufts through long grass.
    // Leave the camera, plinth and information panel approachable.
    for (let i = 0; i < 15; i++) {
      for (let j = 0; j < 7; j++) {
        const u = 330.75 + 0.355 * j + 0.085 * Math.sin(i * 11 + j)
        const v = 678.4 + 0.44 * i + 0.106 * Math.cos(j * 23 - i)
        if (Math.hypot(u - board[0], v - board[1]) < 0.33) continue
        rigid(k, k.ground(u, v), () => flowers(k, u, v, i * 7 + j, false))
      }
      const [u, v] = retaining[1]
      const p = u + 0.47 - i * 0.108,
        q = v + i * 0.507
      rigid(k, k.ground(p, q), () => flowers(k, p, q, i, true))
      yield
    }
  },
} satisfies Place
