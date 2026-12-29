import type { Kit } from './kit'
import { masonry, opening, type Opening, type Point } from './blocks/botolphMasonry'
import { scroll } from './blocks/marketHillCorner'
import { panel, windowGlass } from './wallPanel'

// Montagu House, 25 Sidney Street, w147456518. The corner and the two
// brick returns follow N Chadwick's https://www.geograph.org.uk/photo/6671348
// and https://www.geograph.org.uk/photo/4840866. Relief depths are estimates.
const brick = 'brick:#dfb9a7:#9d8174:0.79',
  quoin = 'brick:#e5bca3:#a18a7e:0.69',
  stone = 'portland:#ecd3a9',
  shade = 'portland:#b39a75',
  edge = 'portland:#f7dfb7',
  casing = '#f6f4ec',
  lead = 'metal:#545052',
  gilt = 'metal:#d7a958',
  sides = [-1, 1]

// The tall lower sashes have three rows in each half. The short attic
// sashes have two. The meeting rail stands proud of the glazing bars.
function light(k: Kit, o: Opening, seed: number, tone: string, arch = false) {
  const { x, w, sill, head, depth } = o,
    h = head - sill,
    y = (sill + head) / 2,
    z = -depth,
    rows = h > 1.87 ? 3 : 2
  for (const s of sides) {
    windowGlass(k, x, y + (s * h) / 4, z, w, h / 2, seed, s < 0, tone)
    k.box(x + s * (w / 2 - 0.04), y, z + 0.039, 0.085, h, 0.08, casing)
    if (!arch || s < 0) k.box(x, y + s * (h / 2 - 0.041), z + 0.036, w - 0.145, 0.083, 0.074, casing)
    for (let i = 1; i < rows; i++)
      panel(k, x, y + (s * i * h) / (2 * rows), z + 0.043, w - 0.135, 0.032, casing)
  }
  for (const i of [-1, 0, 1])
    panel(k, x + (i * (w - 0.145)) / 4, y, z + 0.042, 0.033, h - (arch ? 0 : 0.124), casing)
  k.box(x, y, z + 0.068, w - 0.124, 0.076, 0.082, casing)
  k.box(x, sill - 0.043, 0.006, w + 0.145, 0.09, 0.171 + depth, shade)
  if (!arch) return

  // Shallow segmental head with a gauged brick ring and contrasting key.
  const pt = (i: number, dy: number, front: number): Point => {
    const t = i / 5 - 1
    return [x + (w / 2 + dy * 0.35) * t, head + 0.173 * (1 - t * t) + dy, front]
  }
  for (let i = 0; i < 10; i++) {
    const a = pt(i, 0, 0),
      b = pt(i + 1, 0, 0),
      insideA = pt(i, 0, z),
      insideB = pt(i + 1, 0, z)
    k.tri([x, head, z], insideB, insideA, tone)
    k.tri(insideA, a, b, '#754736')
    k.tri(insideA, b, insideB, '#754736')
    const c = pt(i, 0.268, 0.024),
      d = pt(i + 1, 0.268, 0.024)
    const red = i % 2 ? '#905440' : '#9b5f4e'
    k.tri(a, b, c, red)
    k.tri(c, b, d, red)
    k.box(
      (a[0] + b[0]) / 2,
      (a[1] + b[1]) / 2 + 0.012,
      z + 0.038,
      w / 10 + 0.019,
      0.072,
      0.093,
      casing,
      0,
      0,
      Math.atan2(b[1] - a[1], b[0] - a[0])
    )
  }
  for (const s of [-1, 0, 1])
    panel(k, x + (s * (w - 0.145)) / 4, head + (s ? 0.059 : 0.078), z + 0.042, 0.033, s ? 0.118 : 0.156, casing)
  k.box(x, head + 0.401, 0.043, 0.219, 0.427, 0.147, stone)
}

function sideWindows(k: Kit, w: number, count: number) {
  const holes: Opening[] = []
  for (let i = 0; i < count; i++) {
    const x = w * ((i + 0.5) / count - 0.5)
    holes.push(
      opening(x, 1.806, 4.458, 6.629, 0.109),
      opening(x, 1.774, 7.946, 9.813, 0.111),
      opening(x, 1.768, 11.071, 12.631, 0.111)
    )
  }
  // Clear the full rise of each arch before inserting the curved soffit.
  const cuts = holes.map((o, i) => (i % 3 === 0 ? { ...o, head: o.head + 0.174 } : o))
  masonry(k, w, 4.367, 13.298, brick, cuts, '#945b46')
  for (const [i, o] of holes.entries())
    light(k, o, i + 3, ['glass:#485157', 'glass:#677379', 'glass:#737878'][i % 3], i % 3 === 0)
  k.box(0, 10.443, 0.019, w, 0.161, 0.134, quoin)
  k.box(0, 10.362, 0.029, w, 0.06, 0.139, '#784838')
}

// The short balusters are turned rather than straight rods. The heavy
// stone slab bears on a pair of fluted brackets over the first sash.
function balcony(k: Kit) {
  k.box(0, 7.579, 0.54, 3.096, 0.183, 0.781, shade)
  k.box(0, 7.702, 0.56, 3.144, 0.072, 0.805, stone)
  k.box(0, 7.754, 0.572, 3.169, 0.036, 0.829, lead)
  for (const s of sides) {
    k.box(s * 1.135, 7.273, 0.483, 0.312, 0.408, 0.392, stone)
    k.box(s * 1.135, 7.342, 0.637, 0.328, 0.315, 0.208, shade, -0.461)
    for (const d of [-1, 0, 1])
      k.cyl(s * 1.135 + 0.093 * d, 7.316, 0.673, 0.133, 0.133, 0.078, stone, 8, 0, 0, Math.PI / 2)
    k.box(s * 1.169, 8.031, 0.777, 0.292, 0.556, 0.281, stone)
    k.box(s * 1.169, 8.018, 0.923, 0.189, 0.372, 0.028, edge)
    k.box(s * 1.169, 8.303, 0.649, 0.342, 0.107, 0.678, edge)
  }
  for (let i = 0; i < 8; i++) {
    const x = (i - 3.5) * 0.241
    k.cyl(x, 7.881, 0.809, 0.08, 0.042, 0.213, stone, 8)
    k.cyl(x, 8.066, 0.809, 0.037, 0.08, 0.159, stone, 8)
    k.cyl(x, 8.203, 0.809, 0.079, 0.037, 0.118, stone, 8)
  }
  k.box(0, 8.277, 0.81, 2.245, 0.1, 0.248, stone)
  k.box(0, 8.348, 0.813, 2.738, 0.055, 0.372, lead)
}

// Four fields picked out within the carved rim. Use the main colour
// divisions visible in both views. The small devices are indistinct.
function shield(k: Kit) {
  const outline: [number, number][] = [
    [0, 0.348],
    [-0.323, 0.348],
    [-0.351, 0.245],
    [-0.325, 0],
    [-0.275, -0.181],
    [-0.168, -0.336],
    [0, -0.434],
    [0.168, -0.336],
    [0.275, -0.181],
    [0.325, 0],
    [0.351, 0.245],
    [0.323, 0.348],
  ]
  const ring = (scale: number, z: number) => outline.map(([x, y]): Point => [x * scale, y * scale, z])
  const field = ring(1, 0.817),
    rim = ring(1.118, 0.85),
    back = ring(1.294, 0.548)
  for (let i = 0; i < field.length; i++) {
    const j = (i + 1) % field.length
    const color = ['#a84d35', '#487357', '#efe0c0', '#487357'][Math.floor(i / 3)]
    k.tri([0, 0, 0.836], field[i], field[j], color)
    k.tri(field[i], rim[i], rim[j], gilt)
    k.tri(field[i], rim[j], field[j], gilt)
    k.tri(rim[i], back[i], back[j], shade)
    k.tri(rim[i], back[j], rim[j], shade)
  }
  k.box(0, -0.029, 0.838, 0.021, 0.803, 0.018, gilt)
  k.box(0, 0, 0.839, 0.672, 0.022, 0.019, gilt)
  panel(k, 0.152, -0.067, 0.84, 0.283, 0.079, '#a5422a')
  for (const s of sides) {
    for (let i = 0; i < 3; i++) {
      const u = 0.069 + i * 0.093
      panel(k, -u, 0.167, 0.84, 0.047, 0.182, '#f3dfb0')
      const y = 0.089 + i * 0.067
      k.box(s * u, s * y, 0.842, 0.059, 0.059, 0.012, gilt, 0, 0, Math.PI / 4)
    }
    scroll(k, s * 0.435, 0.229, 0.682, 0.118, s)
    k.box(s * 0.308, 0.36, 0.668, 0.228, 0.071, 0.201, stone, 0, 0, -s * 0.386)
  }
  // Gilded finial over the shield.
  k.cyl(0, 0.45, 0.713, 0.154, 0.112, 0.098, gilt, 8)
  k.cyl(0, 0.546, 0.708, 0.101, 0.148, 0.113, gilt, 8)
  k.cyl(0, 0.637, 0.703, 0.026, 0.091, 0.076, gilt, 8)
}

// Stone brackets and the two short horizontal returns below the raking
// cornice. The upper sash continues behind the projecting pediment.
function pediment(k: Kit) {
  k.box(0, 10.191, 0.385, 2.81, 0.178, 0.284, edge)
  k.box(0, 10.431, 0.362, 2.787, 0.311, 0.333, shade)
  k.tri([-1.869, 10.574, 0.526], [1.869, 10.574, 0.526], [0, 11.246, 0.526], stone)
  for (const s of sides) {
    const u = s * 1.349,
      a = -s * 0.344
    k.box(u, 10.111, 0.376, 0.339, 0.942, 0.315, stone)
    k.box(u, 10.059, 0.558, 0.249, 0.541, 0.281, shade, 0.315)
    k.box(u, 10.507, 0.511, 0.542, 0.139, 0.447, stone)
    for (const i of [-1, 0, 1])
      k.cyl(u + i * 0.109, 10.289, 0.607, 0.169, 0.169, 0.085, edge, 10, 0, 0, Math.PI / 2)
    scroll(k, u, 9.823, 0.545, 0.119, s)
    for (let i = 0; i < 3; i++) scroll(k, s * (0.567 + 0.216 * i), 10.379, 0.528, 0.114, s)
    k.box(s * 1.487, 10.596, 0.433, 0.743, 0.103, 0.573, edge)
    k.box(s * 0.909, 10.929, 0.462, 2.016, 0.111, 0.621, stone, 0, 0, a)
    k.box(s * 0.909, 10.991, 0.463, 2.053, 0.041, 0.665, lead, 0, 0, a)
    k.box(s * 0.877, 10.825, 0.574, 1.814, 0.063, 0.266, shade, 0, 0, a)
  }
  k.at(0, 10.714, 0, 0, () => shield(k))
}

function stoneBay(k: Kit) {
  // The carved panel narrows above the crest. Keep the top opening
  // separate so the brick shows beside it on the third floor.
  const lower = opening(0, 1.813, 4.448, 6.702, 0.128),
    middle = opening(0, 1.798, 7.801, 9.844, 0.127),
    top = opening(0, 1.671, 11.173, 12.712, 0.124)
  k.at(0, 0, 0.377, 0, () => {
    masonry(k, 2.882, 4.376, 10.201, stone, [lower, middle], '#b29570')
    masonry(k, 2.461, 10.201, 13.111, stone, [top], '#b29570')
    light(k, lower, 2, 'glass:#505b60')
    light(k, middle, 3, 'glass:#818b8b')
    light(k, top, 5, 'glass:#8e969b')
  })
  for (const s of sides) {
    k.box(s * 1.392, 7.288, 0.247, 0.097, 5.824, 0.246, shade)
    k.box(s * 1.186, 11.65, 0.244, 0.089, 2.918, 0.241, shade)
    for (const { sill, head, w } of [lower, middle, top]) {
      const y = (sill + head) / 2
      k.box(s * (w / 2 + 0.069), y + 0.039, 0.388, 0.128, head - sill + 0.103, 0.082, edge)
      k.box(s * (w / 2 + 0.159), y + 0.052, 0.39, 0.045, head - sill + 0.123, 0.045, shade)
    }
    // The large curls at the foot of the bay sit on separate blocks.
    k.box(s * 1.663, 4.543, 0.294, 0.494, 0.286, 0.297, stone)
    k.box(s * 1.591, 5.035, 0.257, 0.298, 1.271, 0.239, stone)
    k.cyl(s * 1.691, 4.85, 0.323, 0.226, 0.226, 0.211, shade, 12, Math.PI / 2)
    scroll(k, s * 1.691, 4.85, 0.419, 0.202, s)
    for (let i = 0; i < 3; i++) scroll(k, s * 1.559, 5.182 + 0.179 * i, 0.371, 0.091, -s)
    k.box(s * 1.298, 11.59, 0.268, 0.167, 0.461, 0.219, stone)
    scroll(k, s * 1.303, 11.612, 0.371, 0.105, s)
  }
  for (const { w, head } of [lower, middle, top]) {
    k.box(0, head + 0.073, 0.386, w + 0.271, 0.121, 0.093, edge)
    k.box(0, head + 0.161, 0.392, w + 0.356, 0.043, 0.068, shade)
  }
  k.box(0, 13.064, 0.36, 2.504, 0.122, 0.253, edge)
  balcony(k)
  pediment(k)
}

export function montaguUpper(k: Kit, w: number, face: 'corner' | 'sussex' | 'sidney') {
  const corner = face === 'corner'
  if (corner) {
    panel(k, 0, 8.828, 0.177, w, 8.942, brick)
    stoneBay(k)
  } else {
    k.at(0, 0, 0.177, 0, () => sideWindows(k, w, face === 'sussex' ? 3 : 2))
  }
  // Turn the projecting brick courses around both arrises. The
  // staggered ends on the returns line up with those on the chamfer.
  for (const s of sides) {
    if ((face === 'sidney' && s < 0) || (face === 'sussex' && s > 0)) continue
    k.box((s * w) / 2, 8.841, 0.085, 0.205, 8.868, 0.214, brick)
    for (let i = 0; i < 39; i++) {
      const length = corner ? 1.02 : i % 2 ? 0.786 : 0.538
      k.box(s * ((w - length) / 2 + 0.111), 4.536 + 0.225 * i, 0.163, length, 0.151, 0.132, quoin)
    }
  }
  k.box(0, 13.203, 0.181, w + 0.169, 0.095, 0.237, lead)
  const blocks = Math.floor(w / 0.495)
  for (let i = 0; i < blocks; i++)
    k.box(w * ((i + 0.5) / blocks - 0.5), 13.226, 0.283, 0.135, 0.131, 0.189, '#443c37')
}
