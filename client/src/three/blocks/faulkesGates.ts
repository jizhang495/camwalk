import type { Kit } from '../kit'
import { brick, edge, steel, glass } from '../regional/mathsCentreParts'
import type { P3 } from '../regional/placeParts'

// Faulkes Gatehouse w31775561. Ben Harris, Geograph 751106, 5 April 2008.
// https://www.geograph.org.uk/photo/751106
// The two leaves share an outline but have different knotted centres.
// The turns and relief approximate the metalwork in the undated close views at
// https://www.theedkins.co.uk/jo/walks/sculpture.htm
const nickel = 'metal:#dbd3be',
  charcoal = 'metal:#3c3d40'

// Trace a flat strip of metal with a little relief at the crossings.
function strip(k: Kit, path: P3[], width: number, closed = false) {
  const n = path.length
  const edges = path.map((p, i) => {
    const [x, y, z] = p,
      a = path[i - 1] ?? (closed ? path[n - 1] : p),
      b = path[i + 1] ?? (closed ? path[0] : p),
      dx = b[0] - a[0],
      dy = b[1] - a[1],
      s = width / 2 / Math.hypot(dx, dy)
    const side = (d: number): P3 => [x - d * dy, y + d * dx, z]
    return [side(s), side(-s)]
  })
  for (let i = closed ? 0 : 1; i < n; i++) {
    const [a, b] = edges[(i + n - 1) % n],
      [c, d] = edges[i]
    k.tri(a, b, c, nickel)
    k.tri(b, d, c, nickel)
  }
}

// Centre line in centimetres. The strand weaves between the inside of
// the ring and the two much smaller loops in the middle.
const turns: P3[] = [
  [-3, -20, 0],
  [7, -19, 1],
  [15, -9, 1],
  [18, 1, 2],
  [9, 13, -1],
  [1, 15, -1],
  [-2, 11, -2],
  [4, 4, 1],
  [13, -2, -1],
  [20, 4, -2],
  [17, 13, 2],
  [9, 14, -4],
  [1, 7, 3],
  [-4, -1, -2],
  [-5, -6, 1],
  [-12, -4, 2],
  [-15, -8, -2],
  [-12, -14, -4],
  [-4, -14, 2],
  [1, -9, 2],
  [-2, -1, 2],
  [-9, -1, -1],
  [-9, -8, -1],
  [-16, -9, 2],
  [-19, -1, 0],
  [-13, 11, 0],
  [-2, 19, 0],
  [8, 19, -3],
  [12, 11, 4],
  [11, 0, -4],
  [8, -7, -2],
  [1, -11, -3],
  [-7, -11, 1],
  [-9, -17, 2],
]
function ornament(k: Kit, north: boolean) {
  const points = turns.map(([x, y, z]): P3 => {
    if (north) return [x / 100, y / 100, z / 100]
    // The lower tangle on the south leaf turns the other way.
    const c = Math.cos(0.23),
      s = Math.sin(0.23)
    return [(-c * x + s * y) / 100, (s * x + c * y) / 100, (x <= 1 && y < 0 ? -z : z) / 100]
  })
  const n = points.length
  strip(
    k,
    points.flatMap((a, i) => {
      const b = points[(i + 1) % n],
        p = points[(i + n - 1) % n],
        q = points[(i + 2) % n]
      const half = (j: number) => (9 * (a[j] + b[j]) - p[j] - q[j]) / 16
      return [a, [half(0), half(1), half(2)] as P3]
    }),
    0.023,
    true
  )
  strip(
    k,
    Array.from({ length: 28 }, (_, i): P3 => {
      const a = (i * Math.PI) / 14
      return [0.239 * Math.cos(a), 0.239 * Math.sin(a), 0]
    }),
    0.028,
    true
  )
}

function leaf(k: Kit, north: boolean) {
  const w = 0.647,
    h = 0.584
  for (const s of [-1, 1]) {
    k.box(s * w, 0, 0, 0.055, 2.55, 0.077, steel)
    k.box(0, s * 1.216, 0, 1.34, 0.117, 0.083, steel)
    for (const m of [-1, 1]) {
      strip(
        k,
        Array.from({ length: 9 }, (_, j): P3 => {
          const t = (j * Math.PI) / 16
          return [m * w * (1 - Math.cos(t)), s * h * (1 - Math.sin(t)), 0.004]
        }),
        0.028
      )
    }
    // Each upright stops at the curved shoulders of the knot.
    for (let i = -4; i <= 4; i++) {
      const x = i * 0.13,
        y = h * (1 - Math.sqrt(1 - (1 - Math.abs(x) / w) ** 2))
      k.box(x, (s * (1.17 + y)) / 2, 0, 0.015, 1.17 - y, 0.024, charcoal)
    }
  }
  ornament(k, north)
}

function doorway(k: Kit) {
  k.box(0, 1.16, 0, 1.28, 2.32, 0.083, 'metal:#4c4542')
  k.box(0, 1.117, 0.047, 1.145, 2.234, 0.073, 'matte:#635a4c')
  k.box(0.127, 1.41, 0.091, 0.602, 1.456, 0.026, glass)
  k.box(-0.384, 1, 0.138, 0.031, 0.53, 0.074, edge)
  k.box(-0.79, 1.251, 0.047, 0.099, 0.176, 0.061, charcoal)
}

// Through passage. Local x runs eastwards, z south. The offices and lift
// open onto opposite sides. Keep the double gates shut and retain the
// existing solid boundary. https://www.cms.cam.ac.uk/faulkes-gatehouse
export function faulkesGates(k: Kit, radius: number) {
  k.at(4, 7.03, -1.73, Math.PI / 2, () => {
    for (const s of [-1, 1]) k.at(0.68 * s, 0, 0, 0, () => leaf(k, s > 0))
    k.box(0, -1.304, 0, 0.025, 0.134, 0.049, charcoal)
  })
  // Sloping flagstones, with a coarse border next to the office wall.
  k.box(0, 5.611, -1.747, 14.918, 0.124, 2.832, 'flags:#a49988', 0, 0, 0.0094)
  k.box(0, 5.619, -0.631, 14.926, 0.124, 0.435, 'aggregate:#a49c8e', 0, 0, 0.0094)
  k.box(0, 6.749, -0.221, 13.901, 3.351, 0.242, brick)
  k.box(0, 6.749, -4.285, 8.661, 3.351, 2.325, brick)
  k.at(0, 5.676, -0.358, Math.PI, () => doorway(k))
  k.at(0, 5.676, -3.103, 0, () => doorway(k))
  for (const s of [-1, 1]) {
    k.box(s * 5.69, 5.615, -4.223, 2.771, 0.124, 2.108, 'aggregate:#a49c8e', 0, 0, 0.0094)
    k.cyl(s * 5.423, 6.951, -3.476, 0.181, 0.181, 2.907, 'castConcrete:#d1c5ac', 14)
    for (const x of [4.376, 5.736]) {
      k.box(s * x, 6.246, -0.367, 0.256, 0.385, 0.038, charcoal)
      k.box(s * x, 6.246, -0.391, 0.134, 0.285, 0.021, 'light:#ded5bc')
    }
  }
  k.box(5, 7.492, -0.387, 0.462, 0.356, 0.073, steel)
  k.box(5, 7.492, -0.431, 0.431, 0.324, 0.027, '#e1dacf')
  k.box(4.338, 7.106, -0.372, 0.082, 0.176, 0.068, edge)
  for (const z of [-3.894, -4.796]) k.box(4.343, 7.058, z, 0.061, 2.393, 0.667, 'metal:#484a53')
  // Boards run end to end, following the curve of the lintel.
  for (let i = 0; i < 35; i++) {
    const z = -0.331 - (i + 0.5) * 0.145
    const span = Math.sqrt(radius ** 2 - z * z)
    k.box(0, 8.449, z, 2 * span, 0.139, 0.145, 'matte:#b18d6c')
    if (i) k.box(0, 8.376, z + 0.072, 2 * span, 0.012, 0.01, '#62503f')
  }
}
