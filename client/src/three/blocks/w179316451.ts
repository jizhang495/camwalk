import { rng } from '../../art/pixel'
import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { hedge, laurel } from '../regional/newnhamPlanting'
import { pantileUV, pave } from '../regional/placeParts'
import { masonry, opening, panel, stroke, type Opening } from './botolphMasonry'
import { lights, run, slope } from './grantchesterCottages'
import { rainpipe } from './millLaneJoinery'
import type { BuildingDetail } from './types'

// The Old Stores, 5 High Street. Now a house, including the old display bays.
// https://www.geograph.org.uk/photo/649125 29 Dec 2007, west elevation
// https://www.geograph.org.uk/photo/3423930 21 Apr 2013, approach from Coton Road
const stock = 'paintedStock:#f4f3eb'
const pan = 'pantile:#b3aea4'
const wood = '#f7f5ea'
const trim = '#dfded4'
const iron = 'metal:#373735'
const base = -0.63
const turn = Math.PI / 2

// A thin, pointed grille over each of the three fixed lights. The rising
// bars cross as they curve towards the neighbouring heads.
function tracery(k: Kit, { x, w, sill, head, depth }: Opening, columns: number) {
  const h = head - sill,
    y = (head + sill) / 2,
    bay = w / 3,
    z = -depth
  for (let i = 0; i < 3; i++) {
    const mid = x + (i - 1) * bay
    const spring = head - h * 0.342
    const step = (bay - 0.086) / columns
    const l = mid - bay / 2 + 0.043
    panel(k, mid, y, z, bay, h, columns === 3 ? 'glass:#4a4d4d' : 'glass:#bba383', 0.96, 0.75)
    for (const v of [spring, (spring + sill) / 2]) k.box(mid, v, z + 0.025, bay - 0.058, 0.033, 0.047, wood)
    for (let j = 0; j < columns; j++) {
      const left = l + j * step
      if (j) k.box(left, (spring + sill) / 2, z + 0.024, 0.027, spring - sill, 0.046, wood)
      for (const s of [-1, 1]) {
        const start = left + (s > 0 ? 0 : step)
        for (let n = 0; n < 4; n++) {
          const at = (t: number): Vec2 => [
            start + s * step * (0.3 * t + 0.55 * t * t),
            spring + (head - spring - 0.045) * t,
          ]
          stroke(k, ...at(n / 4), ...at((n + 1) / 4), z + 0.04, 0.026, wood)
        }
      }
    }
    if (i) k.box(mid - bay / 2, y, z + 0.04, 0.108, h, 0.109, trim)
  }
  for (const s of [-1, 1]) {
    k.box(x + s * (w / 2 - 0.04), y, z + 0.05, 0.08, h, 0.117, wood)
    k.box(x, y + s * (h / 2 - 0.038), z + 0.04, w, 0.076, 0.106, wood)
  }
  k.box(x, sill - 0.041, -0.008, w + 0.124, 0.078, 0.27, 'honedStone:#e1ddd1')
}

function upperLight(k: Kit, { x, w, sill, head, depth }: Opening, paired = false) {
  const h = head - sill,
    y = (head + sill) / 2,
    z = -depth
  panel(k, x, y, z, w, h, 'glass:#454952', 0.93, 0.61)
  for (const s of [-1, 1]) {
    k.box(x + s * (w / 2 - 0.029), y, z + 0.021, 0.058, h, 0.082, wood)
    k.box(x, y + s * (h / 2 - 0.03), z + 0.021, w, 0.06, 0.082, wood)
  }
  const count = paired ? 4 : 2
  for (let j = 1; j < count; j++)
    k.box(x + w * (j / count - 0.5), y, z + 0.034, j === 2 ? 0.076 : 0.024, h - 0.086, 0.04, wood)
  for (const f of [0.25, 0.5, 0.75]) k.box(x, sill + f * h, z + 0.03, w - 0.071, 0.026, 0.046, wood)
  k.box(x, sill - 0.036, -0.021, w + 0.104, 0.069, 0.204, trim)
}

function foldingDoor(k: Kit, { x, w, sill, head, depth }: Opening) {
  const z = -depth,
    step = (w - 0.088) / 4
  panel(k, x, (sill + head) / 2, z, w, head - sill, '#4d4a43')
  for (let i = 0; i < 4; i++) {
    const u = x + (i - 1.5) * step
    k.box(u, (head + sill) / 2 - 0.031, z + 0.021, step - 0.012, head - sill - 0.062, 0.04, trim)
    for (const h of [0.251, 0.862]) {
      panel(k, u, h, z + 0.044, step - 0.122, 0.524, '#a39f97')
      panel(k, u, h - 0.012, z + 0.048, step - 0.157, 0.494, '#eee9da', 0.96, 0.86)
    }
    // One shallow elliptical head running across four separate panes.
    const l = u - step / 2 + 0.064
    for (let n = 0; n < 5; n++) {
      const a = l + (n * (step - 0.128)) / 5,
        b = l + ((n + 1) * (step - 0.128)) / 5
      const top = (v: number) => 1.451 + 0.351 * Math.sqrt(1 - ((v - x) / (w / 2)) ** 2)
      k.tri([a, 1.211, z + 0.051], [b, 1.211, z + 0.051], [b, top(b), z + 0.051], 'glass:#41474b')
      k.tri([b, top(b), z + 0.051], [a, top(a), z + 0.051], [a, 1.211, z + 0.051], 'glass:#41474b')
    }
  }
  for (const s of [-1, 1]) {
    k.box(x + s * (w / 2 + 0.153), head + 0.09, 0.051, 0.144, 0.182, 0.105, 'enamel:#9c3930')
    k.box(x + s * 0.09, 1.084, z + 0.088, 0.091, 0.036, 0.077, iron)
  }
  k.box(x, head + 0.125, 0.021, w + 0.105, 0.25, 0.079, stock)
}

function front(k: Kit) {
  const wing = opening(2.134, 2.744, 0.616, 1.965)
  const doors = opening(5.872, 2.868, -0.191, 1.949)
  const window = opening(11.372, 4.576, 0.654, 2.371)
  const light = opening(8.262, 0.526, 3.793, 4.641)
  const upper = [
    opening(10.288, 0.493, 3.721, 4.832),
    opening(11.456, 1.036, 3.721, 4.832),
    opening(12.539, 0.474, 3.721, 4.832),
  ]
  function section(l: number, r: number, top: number, holes: Opening[]) {
    const mid = (l + r) / 2
    k.at(mid, 0, 0, 0, () =>
      masonry(
        k,
        r - l,
        base,
        top,
        stock,
        holes.map((o) => ({ ...o, x: o.x - mid })),
        '#dbdacb'
      )
    )
  }
  section(0, 3.709, 2.63, [wing])
  section(3.709, 8.847, 4.962, [doors, light])
  section(8.847, 14.04, 4.859, [window, ...upper])
  k.tri([8.847, 4.859, 0], [14.04, 4.859, 0], [11.478, 7.054, 0], stock)
  tracery(k, wing, 3)
  tracery(k, window, 4)
  foldingDoor(k, doors)
  upperLight(k, light)
  for (const o of upper) upperLight(k, o, o.w > 0.9)
  k.box(6.27, 2.692, 0.037, 5.1, 0.068, 0.089, trim)
  for (let i = 0; i < 20; i++) k.box(3.891 + i * 0.249, 2.611, 0.027, 0.173, 0.095, 0.056, stock)
  k.box(11.423, 3.634, 0.05, 5.064, 0.059, 0.132, trim)
  k.box(11.48, 5.84, 0.071, 0.262, 0.157, 0.146, 'metal:#9aa5a6', 0.16)
  rainpipe(k, 3.825, 4.883)
  rainpipe(k, 8.759, 4.885)
}

// Match the lower and taller ranges of the EA surface to the two returns
// in the map. All entrances and the narrow rear court keep their map edges.
function ranges(k: Kit) {
  run(k, [0, -17.95], [0, 0], (w) => {
    masonryAt(k, w, 2.63)
    for (const x of [2.26, 6.49, 10.89, 15.11]) lights(k, x, 2.11, 1.123, 1.18)
    rainpipe(k, 0.09, 2.57)
    k.tri([13.25, 2.63, 0], [17.95, 2.63, 0], [15.59, 4.368, 0], stock)
  })
  run(k, [3.709, -7.13], [3.709, 0], (w) => {
    k.at(w / 2, 0, 0, 0, () => masonry(k, w, 2.39, 4.962, stock))
    k.tri([0, 4.962, 0], [w, 4.962, 0], [3.57, 6.943, 0], stock)
    k.box(3.54, 5.219, 0.02, 0.16, 0.226, 0.055, iron)
  })
  run(k, [14.04, 0], [14.04, -15.065], (w) => {
    masonryAt(k, w, 4.859)
    for (const x of [2.18, 6.143, 10.33, 13.562]) {
      lights(k, x, 4.38, 0.971, 1.079)
      if (x > 3) lights(k, x, 2.038, 1.215, 1.317)
    }
    rainpipe(k, w - 0.133, 4.79)
  })
  run(k, [14.04, -15.065], [7.59, -15.065], (w) => {
    masonryAt(k, w, 3.863)
    k.tri([0, 3.863, 0], [w, 3.863, 0], [2.562, 7.054, 0], stock)
    k.tri([0, 3.863, 0], [2.562, 7.054, 0], [0, 4.859, 0], stock)
    for (const x of [1.316, 4.935]) lights(k, x, 2.042, 1.2, 1.281)
    lights(k, 2.562, 5.211, 1.07, 1.208)
  })
  run(k, [7.59, -15.065], [7.59, -7.108], (w) => {
    masonryAt(k, w, 3.863)
    for (const x of [1.98, 5.99]) lights(k, x, 2.12, 1.287, 1.33)
  })
  run(k, [7.59, -7.108], [3.709, -7.108], (w) => {
    masonryAt(k, w, 4.962)
    lights(k, w / 2, 4.42, 1.12, 1.204)
    k.box(w / 2, 0.823, 0.015, 0.982, 2.53, 0.08, 'weatheredOak:#656d6c')
  })
  run(k, [4.265, -7.108], [4.265, -17.95], (w) => {
    masonryAt(k, w, 2.63)
    for (const x of [2.4, 5.81, 8.79]) lights(k, x, 2.11, 0.921, 1.026)
  })
  run(k, [4.265, -17.95], [0, -17.95], (w) => {
    masonryAt(k, w, 2.63)
    k.tri([0, 2.63, 0], [w, 2.63, 0], [w / 2, 4.368, 0], stock)
    lights(k, w / 2, 2.11, 1.12, 1.143)
  })
}

function masonryAt(k: Kit, w: number, h: number) {
  k.at(w / 2, 0, 0, 0, () => masonry(k, w, base, h, stock))
}

function roofs(k: Kit) {
  // The street pitches run across the left wing and over the garage.
  // The two longer gables return at right angles around the rear court.
  function across(l: number, r: number, d: number, low: number, high: number, edge = r) {
    slope(k, l, edge, [low, 0.132], [high, -d / 2], pan)
    if (edge < r) {
      const v = Math.hypot(d / 2 + 0.132, high - low)
      k.tri([edge, low, 0.132], [r, high, -d / 2], [edge, high, -d / 2], pan, [
        pantileUV(edge / 0.22, 0),
        pantileUV(r / 0.22, v),
        pantileUV(edge / 0.22, v),
      ])
    }
    k.at(0, 0, -d, Math.PI, () => slope(k, -r, -l, [low, 0.127], [high, -d / 2], pan))
    k.box((l + edge) / 2, low - 0.045, 0.145, edge - l, 0.101, 0.122, iron)
    k.box((l + r) / 2, low - 0.045, -d - 0.145, r - l, 0.101, 0.122, iron)
    k.rod(l, high, -d / 2, r, high, -d / 2, 0.088, '#78604d', 8)
  }
  across(-0.103, 3.74, 4.72, 2.63, 4.368)
  across(3.598, 11.389, 7.108, 4.962, 6.943, 8.87)
  function range(
    l: number,
    r: number,
    peak: number,
    from: number,
    depth: number,
    left: number,
    right: number,
    top: number
  ) {
    k.at(peak, 0, 0, turn, () => slope(k, from, depth + 0.129, [right, r - peak + 0.119], [top, 0], pan))
    k.at(peak, 0, 0, -turn, () =>
      slope(k, -depth - 0.129, -Math.max(from, 0.047), [left, peak - l + 0.119], [top, 0], pan)
    )
    for (const [edge, h, start] of [
      [l - 0.11, left, l > 0 ? 7.108 : from],
      [r + 0.11, right, from],
    ])
      k.box(edge, h - 0.039, -(depth + start) / 2, 0.122, 0.093, depth - start + 0.137, iron)
    k.rod(peak, top, -from, peak, top, -depth - 0.129, 0.086, '#745f50', 8)
  }
  range(0, 4.265, 2.133, 2.36, 17.95, 2.63, 2.63, 4.368)
  range(7.59, 14.04, 11.478, 0.021, 15.065, 3.863, 4.859, 7.054)
  for (const [x, h] of [
    [8.756, 4.815],
    [14.13, 4.817],
  ]) {
    const dx = x - 11.478
    k.box(
      11.478 + dx / 2,
      (h + 7.04) / 2,
      0.083,
      Math.hypot(dx, 7.04 - h) + 0.112,
      0.138,
      0.108,
      iron,
      0,
      0,
      Math.atan2(h - 7.04, dx)
    )
  }
  // Small metal flue on the middle ridge, visible in both street photos.
  k.cyl(8.05, 7.1, -3.554, 0.114, 0.121, 0.753, 'metal:#b5b5b2', 9)
  k.cyl(8.05, 7.5, -3.554, 0.157, 0.157, 0.066, iron, 9)
}

function vine(k: Kit) {
  // Winter and early spring views both show the woody framework. The
  // trained stems fork above the folding doors into two horizontal runs.
  const wood = '#655445'
  const limb = (points: Vec2[], width: number) => {
    for (let i = 1; i < points.length; i++) {
      const [x, y] = points[i - 1],
        [a, b] = points[i]
      k.rod(x, y, 0.122, a, b, 0.122, width, wood, 5)
    }
  }
  limb(
    [
      [8.353, base],
      [8.392, 0.88],
      [8.249, 1.86],
      [8.331, 2.47],
      [8.018, 3.086],
      [7.1, 3.26],
    ],
    0.051
  )
  limb(
    [
      [8.533, base],
      [8.317, 1.02],
      [8.51, 2.024],
      [8.472, 2.464],
      [8.798, 3.13],
      [9.182, 3.397],
    ],
    0.039
  )
  const r = rng(179316451)
  for (const d of [-1, 1]) {
    for (let i = 0; i < 4; i++) {
      let x = 8.38 + d * 0.047 * i,
        y = 2.21 + i * 0.074
      const span = (d < 0 ? 4.33 : 5.24) - r(0.46)
      for (let j = 1; j <= 14; j++) {
        const a = 8.38 + d * span * (j / 14),
          b = 2.91 + i * 0.162 + Math.sin(j * 0.91 + i * 4.321) * 0.092 + r(0.088)
        stroke(k, x, y, a, b, 0.125, 0.039 - 0.0019 * j, wood)
        let u = a,
          v = b
        const step = r(0.25) - 0.113,
          drop = (2.57 + r(0.91) - b) / 4
        for (let n = 0; n < 4; n++) {
          const p = u + step + r(0.21) - 0.1,
            q = v + drop + r(0.17) - 0.085
          stroke(k, u, v, p, q, 0.128, 0.016 - 0.002 * n, '#776352')
          u = p
          v = q
        }
        x = a
        y = b
      }
    }
  }
}

export default {
  id: 'w179316451',
  name: 'The Old Stores, 5 High Street, Grantchester',
  view: [-1656.534, 2573.281, -1639.691, 2572.839, 3.255],
  eaves: 4.962,
  roofRise: 2.092,
  roof: pan,
  wall: stock,
  mass(k, site) {
    if (site.points.length !== 8) return false
    run(k, site.points[7], site.points[0], () => {
      front(k)
      ranges(k)
      roofs(k)
      vine(k)
      if (k.scope !== 'building') {
        pave(
          k,
          [
            [-0.08, 0],
            [-0.08, 7.61],
            [7.53, 5.87],
            [12.06, 4.727],
            [14.2, 4.01],
            [14.2, 0],
          ],
          -0.014,
          'asphalt:#c7bbaa'
        )
        hedge(k, [9.034, 0.101], [10.544, 0.101], 1.21, 0.34, laurel, 'grass:#8da26a')
        hedge(k, [10.56, 0.123], [11.562, 0.123], 1.08, 0.31, laurel, 'grass:#a7ad58')
        hedge(k, [11.578, 0.101], [12.764, 0.101], 1.164, 0.32)
        hedge(k, [12.78, 0.093], [14.021, 0.093], 1.285, 0.34, laurel)
      }
    })
    return true
  },
} satisfies BuildingDetail
