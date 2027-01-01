import type { Kit } from '../kit'
import { edge, quad, steel } from '../regional/mathsCentreParts'
import { sheet, type P3 } from '../regional/placeParts'

// Faulkes Gatehouse w31775561. Ben Harris, Geograph 751106, 5 April 2008.
// https://www.geograph.org.uk/photo/751106
// The two leaves share an outline but have different knotted centres.
// The turns and relief approximate the metalwork in the undated close views at
// https://www.theedkins.co.uk/jo/walks/sculpture.htm
const nickel = 'metal:#f5dfae',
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

// Opposite doors in the covered passage. The AccessAble survey of
// 15 August 2024 distinguishes the dark office door from the glass
// leaf and locked extension on the way to Seminar Room 2.
// https://www.accessable.co.uk/university-of-cambridge/clarkson-road/access-guides/centre-for-mathematical-sciences-faulkes-gatehouse
export const gatehouseBuff = 'stock:#fff0d0:#baa986:0.34'

function office(k: Kit) {
  k.box(0, 0.009, -0.089, 1.357, 0.023, 0.193, 'honedStone:#cec1a8')
  k.box(0, 1.156, -0.182, 1.364, 2.312, 0.066, steel)
  k.box(0.117, 1.127, -0.143, 0.956, 2.254, 0.059, charcoal)
  k.box(-0.522, 1.127, -0.143, 0.238, 2.254, 0.061, charcoal)
  k.box(-0.241, 1.098, -0.019, 0.022, 0.635, 0.027, edge)
  for (const y of [0.79, 1.404]) k.box(-0.241, y, -0.067, 0.025, 0.024, 0.109, edge)
  k.box(-0.929, 1.213, 0.018, 0.087, 0.151, 0.058, charcoal)
  k.box(-1.085, 1.653, 0.024, 0.622, 0.301, 0.049, 'metal:#977858')
  k.box(0.09, 1.457, -0.104, 0.195, 0.279, 0.025, '#dedfd7')
  k.box(-0.524, 1.334, -0.098, 0.137, 0.198, 0.032, '#ded4ba')
  k.box(-0.524, 1.36, -0.075, 0.061, 0.062, 0.016, '#9a4836')
}

function seminar(k: Kit) {
  // The near leaf has a measured 0.83 m opening. A second narrow leaf
  // and the two sidelights are fixed shut. Keep the lift visible behind.
  k.box(0, -0.032, -1.117, 2.107, 0.084, 2.269, '#756d60')
  k.box(0, 2.38, -1.17, 2.041, 0.161, 2.331, '#968473')
  k.box(0, 1.146, -2.172, 2.19, 2.409, 0.18, '#cdc7b7')
  k.box(0, 1.059, -2.053, 1.087, 2.119, 0.096, charcoal)
  for (const m of [-1, 1]) k.box(m * 0.229, 1.037, -1.994, 0.451, 2.052, 0.064, 'metal:#afaca4')
  for (let i = 0; i < 23; i++) {
    const z = -0.21 - i * 0.076
    k.box(0, 0.017, z, 2.038, 0.014, 0.071, i % 3 ? '#83785f' : '#5e5746')
  }
  k.box(-1.002, 1.059, -1.497, 0.047, 0.279, 0.137, edge)
  for (const y of [1.001, 1.096]) k.box(-0.971, y, -1.491, 0.021, 0.032, 0.032, charcoal)
  k.cyl(0, 2.291, -1.467, 0.163, 0.164, 0.018, 'light:#f5eacc', 10)
  quad(k, -1.022, 1.022, 0.081, 2.23, -0.147, 'plateGlass:#b3c0bc')
  for (const x of [-1.006, -0.643, 0.22, 0.657, 1.006]) k.box(x, 1.156, -0.149, 0.059, 2.309, 0.09, charcoal)
  for (const h of [0.062, 2.249]) k.box(0, h, -0.143, 2.043, 0.101, 0.086, charcoal)
  k.box(0.121, 1.115, -0.069, 0.018, 0.674, 0.021, edge)
  for (const h of [0.786, 1.443]) k.rod(0.121, h, -0.069, 0.217, h, -0.106, 0.009, edge, 6)
  k.box(1.141, 1.513, 0.012, 0.169, 0.058, 0.035, 'metal:#9c896e')
  k.box(1.136, 1.15, 0.022, 0.094, 0.167, 0.063, charcoal)
  k.box(1.136, 1.151, 0.055, 0.041, 0.159, 0.035, steel)
  k.sign(-0.213, 1.62, -0.133, 0.379, 0.054, 'Seminar Room 2', 'transparent', '#474744', 0, {
    weight: 500,
    border: false,
  })
  k.box(0.829, 1.31, -0.14, 0.116, 0.194, 0.016, '#e3d8be')
  k.box(0.829, 1.342, -0.129, 0.054, 0.058, 0.011, '#9b4837')
}

function passage(k: Kit) {
  for (const s of [-1, 1]) {
    k.box(s * 3.814, 6.749, -0.221, 6.272, 3.351, 0.242, gatehouseBuff)
    k.box(s * 2.675, 6.749, -4.285, 3.311, 3.351, 2.325, gatehouseBuff)
  }
  k.box(0, 8.201, -0.221, 1.365, 0.438, 0.242, gatehouseBuff)
  k.box(0, 8.198, -4.285, 2.046, 0.444, 2.325, gatehouseBuff)
  k.at(0, 5.676, -0.342, Math.PI, () => office(k))
  k.at(0, 5.676, -3.123, 0, () => seminar(k))
}

// The western return has a service door and a narrow panel. Two plain
// panels fill the corresponding recess on the east side.
function returns(k: Kit) {
  const black = 'enamel:#414146'
  for (const z of [-3.894, -4.796]) k.box(4.343, 7.058, z, 0.061, 2.393, 0.667, black)
  k.box(-4.345, 6.942, -4.886, 0.067, 2.358, 0.597, black)
  k.box(-4.347, 6.881, -3.829, 0.071, 2.479, 1.011, charcoal)
  k.box(-4.384, 6.856, -3.829, 0.042, 2.419, 0.946, black)
  k.box(-4.434, 6.678, -4.18, 0.094, 0.027, 0.141, steel)
  k.box(-3.795, 7.515, -0.362, 0.533, 0.292, 0.039, charcoal)
  for (const x of [-1.15, 1.15]) {
    k.box(x, 6.227, -0.367, 0.282, 0.289, 0.047, charcoal)
    k.box(x, 6.227, -0.399, 0.176, 0.177, 0.029, 'light:#ded5bc')
  }
  // Map panel on the rain pipe beside the east entrance. Approximate
  // the raised metal shapes, leave the small lettering off.
  for (const m of [-1, 1]) {
    const x = m * 7.064
    k.rod(x, 5.4, 0.212, x, 11.988, 0.212, 0.053, steel, 8)
    k.rod(x, 11.988, 0.212, x - 0.263 * m, 12.139, 0.212, 0.053, steel, 8)
    for (const h of [6.31, 7.91, 9.506, 11.29]) k.box(m * 7.013, h, 0.212, 0.209, 0.039, 0.113, steel)
  }
  k.at(7.128, 6.987, 0.212, Math.PI / 2, () => {
    k.box(0, 0, 0.016, 1.04, 1.729, 0.062, 'metal:#908e80')
    for (let i = 0; i < 4; i++)
      for (const m of [-1, 1]) {
        const x = m * (0.054 + 0.045 * i),
          y = 0.217 - i * 0.149
        k.box(x, y, 0.058, 0.094, 0.082, 0.028, charcoal, 0, 0, -0.46 * m)
      }
    k.box(0, -0.536, 0.057, 0.519, 0.08, 0.022, '#353535')
  })
}

function floor(k: Kit) {
  const p = (x: number, z: number): P3 => [x, 5.675 + 0.0094 * x, z]
  k.box(0, 5.601, -1.747, 14.918, 0.124, 2.832, '#897f6f', 0, 0, 0.0094)
  sheet(k, [p(-7.46, -0.789), p(7.46, -0.789), p(7.46, -3.16), p(-7.46, -3.16)], 'flags:#d5c7af')
  sheet(k, [p(-7.46, -0.328), p(7.46, -0.328), p(7.46, -0.789), p(-7.46, -0.789)], 'aggregate:#b2a28b')
  for (const s of [-1, 1]) {
    const x = s * 5.69
    k.box(x, 5.601 + x * 0.0094, -4.223, 2.771, 0.124, 2.108, '#897f6f', 0, 0, 0.0094)
    sheet(
      k,
      [p(x - 1.39, -3.16), p(x + 1.39, -3.16), p(x + 1.39, -5.277), p(x - 1.39, -5.277)],
      'flags:#d5c7af'
    )
    k.box(s * 7.311, 5.673 + s * 0.069, -1.747, 0.076, 0.022, 2.8, 'metal:#66584a')
  }
}

// Through passage. Local x runs eastwards, z south. The offices and lift
// open onto opposite sides. Keep the double gates shut and retain the
// existing solid boundary. https://www.cms.cam.ac.uk/faulkes-gatehouse
export function faulkesGates(k: Kit, radius: number) {
  k.at(4, 7.03, -1.73, Math.PI / 2, () => {
    for (const s of [-1, 1]) k.at(0.68 * s, 0, 0, 0, () => leaf(k, s > 0))
    k.box(0, -1.304, 0, 0.025, 0.134, 0.049, charcoal)
  })
  passage(k)
  floor(k)
  returns(k)
  for (const s of [-1, 1]) {
    k.cyl(s * 5.423, 6.951, -3.476, 0.181, 0.181, 2.907, 'castConcrete:#d1c5ac', 14)
    for (const x of [4.376, 5.736]) {
      k.box(s * x, 6.246, -0.367, 0.256, 0.385, 0.038, charcoal)
      k.box(s * x, 6.246, -0.391, 0.134, 0.285, 0.021, 'light:#ded5bc')
    }
  }
  k.box(5, 7.492, -0.387, 0.462, 0.356, 0.073, steel)
  k.box(5, 7.492, -0.431, 0.431, 0.324, 0.027, '#e1dacf')
  k.box(4.338, 7.106, -0.372, 0.082, 0.176, 0.068, edge)
  // Boards run end to end, following the curve of the lintel.
  for (let i = 0; i < 35; i++) {
    const z = -0.331 - (i + 0.5) * 0.145
    const span = Math.sqrt((radius - 0.083) ** 2 - z * z)
    k.box(0, 8.449, z, 2 * span, 0.139, 0.145, 'matte:#c6ab8e')
    if (i) k.box(0, 8.376, z + 0.072, 2 * span, 0.012, 0.01, '#62503f')
  }
}
