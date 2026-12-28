import type { Kit } from './kit'
import { limestone } from './limestone'
import { plate, reveal, ribbon, type Pt } from './regional/bodleyMasonry'
import { panel } from './wallPanel'

// Great St Mary's, w26344507. South churchyard, kkbbxym, 11 December
// 2025. The broad west light and the east lights have different glass.
const stone = limestone('#b49d7e')
const pale = limestone('#c7b79f')
const grey = limestone('#a19a8d', 0.29)
const shade = limestone('#796957', 0.42)
export const porchPier = limestone('#b3aba0', 0.29)
export const aisleFlint = 'flint:#d9c8b3'
const coping = limestone('#887e71', 0.56)
const carving = limestone('#aa9b81', 0.31)
const iron = 'metal:#37383b'
const sides = [-1, 1]

// Half profiles from the outside springing to the point. Two notches
// on each side of the head give the five lobes in each narrow light.
const hood: Pt[] = [
  [1, 0],
  [0.978, 0.242],
  [0.896, 0.466],
  [0.748, 0.653],
  [0.545, 0.798],
  [0.289, 0.918],
  [0, 1],
]
// The entrance mouldings fill the centre of the 4× approach. Use a
// closer sampling of the same curve there without changing the opening.
const entranceHood: Pt[] = [
  [1, 0],
  [0.995, 0.122],
  [0.978, 0.242],
  [0.945, 0.358],
  [0.896, 0.466],
  [0.831, 0.565],
  [0.748, 0.653],
  [0.652, 0.73],
  [0.545, 0.798],
  [0.423, 0.862],
  [0.289, 0.918],
  [0.148, 0.962],
  [0, 1],
]
const cusps: Pt[] = [
  [1, 0],
  [0.933, 0.16],
  [0.755, 0.249],
  [0.544, 0.234],
  [0.739, 0.367],
  [0.711, 0.499],
  [0.576, 0.591],
  [0.302, 0.568],
  [0.433, 0.747],
  [0.322, 0.884],
  [0, 1],
]

function opening(x: number, r: number, sill: number, spring: number, rise: number, profile = hood): Pt[] {
  const ring: Pt[] = [
    [x - r, sill],
    [x + r, sill],
  ]
  for (const [u, v] of profile) ring.push([x + r * u, spring + v * rise])
  for (let i = profile.length - 2; i >= 0; i--)
    ring.push([x - r * profile[i][0], spring + profile[i][1] * rise])
  return ring
}

// Leave the complete opening clear of the backing wall. The light rubble
// between the buttresses has a pale lime bed and irregular stones.
function wall(k: Kit, x: number, span: number, cut: Pt[]) {
  const [l, bottom] = cut[0],
    [r] = cut[1]
  const top = 10.16
  const uv = (u: number, v: number): Pt => [0.872 * u + 0.029 * v, 1.23 * v + 0.048 * Math.sin(1.61 * u)]
  // Darken the foot of the rubble wall. Keep the same bed across the
  // stepped buttresses and vary the wash on the large panels.
  const gain = (u: number, v: number) =>
    (v < 0.5 ? 0.66 : 1.19) + 0.071 * Math.sin(3.73 * u + 1.23 * v) + 0.069 * Math.sin(4.61 * v - 1.75 * u)
  const strip = (a: Pt, b: Pt, c: Pt, d: Pt) => {
    const draw = ([u, v]: Pt, [p, q]: Pt, [m, n]: Pt) =>
      k.tri(
        [u, v, 0],
        [p, q, 0],
        [m, n, 0],
        aisleFlint,
        [uv(u, v), uv(p, q), uv(m, n)],
        [gain(u, v), gain(p, q), gain(m, n)]
      )
    draw(a, b, c)
    draw(a, c, d)
  }
  const slab = (a: number, b: number, h: number) => {
    const cols = Math.ceil((b - a) / 0.89),
      rows = Math.ceil(h / 1.25)
    for (let i = 0; i < cols; i++) {
      const left = a + ((b - a) * i) / cols,
        right = a + ((b - a) * (i + 1)) / cols
      for (let j = 0; j < rows; j++) {
        const low = (h * j) / rows,
          high = (h * (j + 1)) / rows
        strip([left, low], [right, low], [right, high], [left, high])
      }
    }
  }
  slab(x - span / 2, l, top)
  slab(l, r, bottom)
  slab(r, x + span / 2, top)
  for (let i = 3; i < cut.length; i++) {
    const a = cut[i],
      b = cut[i - 1]
    strip(a, b, [b[0], top], [a[0], top])
  }
}

function medallion(k: Kit, x: number, y: number, i: number) {
  // Keep the shield silhouettes and leadwork. The finer emblems in the
  // photograph are too small to identify reliably.
  k.cyl(x, y, -0.164, 0.224, 0.224, 0.022, '#676569', 14, Math.PI / 2)
  k.cyl(x, y, -0.144, 0.206, 0.206, 0.025, ['#34333c', '#393440', '#28313e', '#3f3338'][i], 14, Math.PI / 2)
  ribbon(
    k,
    [
      [x - 0.149, y + 0.098],
      [x, y + 0.316],
      [x + 0.149, y + 0.098],
    ],
    0.02,
    -0.152,
    -0.114,
    iron
  )
  // In the first bay past the door, only the third emblem reads as
  // a clear shield. Preserve the alternating curved and vertical divisions.
  if (i !== 2) {
    if (i === 1) {
      for (const s of [-1, 0, 1]) k.box(x + s * 0.072, y, -0.107, 0.017, 0.223, 0.024, '#665c61')
    } else {
      for (const s of sides) {
        const arc: Pt[] = []
        for (let j = 0; j <= 9; j++) {
          const a = (j * Math.PI * 2) / 9
          arc.push([
            x + 0.096 * Math.cos(a) + s * (i === 0 ? 0.052 : 0),
            y + 0.105 * Math.sin(a) + s * (i === 3 ? 0.047 : 0),
          ])
        }
        ribbon(k, arc, 0.014, -0.127, -0.106, '#696366')
      }
    }
    return
  }
  ribbon(
    k,
    [
      [x - 0.109, y + 0.073],
      [x - 0.086, y - 0.057],
      [x, y - 0.12],
      [x + 0.086, y - 0.057],
      [x + 0.109, y + 0.073],
      [x - 0.109, y + 0.073],
    ],
    0.014,
    -0.128,
    -0.104,
    '#636269'
  )
  for (const s of sides) {
    k.box(x + s * 0.049, y - 0.027, -0.101, 0.014, 0.144, 0.017, '#57535a')
    k.box(x, y - s * 0.029, -0.099, 0.181, 0.014, 0.014, '#57535a')
  }
}

function ventilator(k: Kit, x: number, y: number, half: number) {
  for (const s of sides) {
    k.box(x + s * (half - 0.025), y, -0.161, 0.031, 0.838, 0.053, iron)
    k.box(x, y + s * 0.406, -0.161, 2 * half - 0.038, 0.034, 0.053, iron)
  }
  k.box(x, y - 0.387, -0.128, 2 * half - 0.079, 0.019, 0.036, 'metal:#b0b1ae')
}

export function aislePlan(west: boolean, porch: boolean, south: boolean) {
  const base = south ? (porch ? 4.48 : 1.85) : porch ? 4.63 : 1.32
  const sill = base + (porch ? 0 : 0.375)
  const spring = west ? 7.255 : south ? 7.1 : 7.449
  const rise = west ? 1.235 : 1.281
  const r = porch ? 1.006 : west ? 1.381 : 1.302
  const count = porch ? 3 : 4
  const glass = west ? '#778289' : porch ? '#384451' : '#586674'
  return { west, porch, south, base, sill, spring, rise, r, count, glass, shoulder: hood[3] }
}

export type AislePlan = ReturnType<typeof aislePlan>

export function aisleLight(k: Kit, x: number, span: number, plan: AislePlan) {
  const { west, porch, south, sill, spring, rise, r, count, glass } = plan
  const pitch = (2 * r) / count
  const transom = 5.139
  const frame = (d: number) => opening(x, r + d, sill - d * 0.5, spring, rise + d)
  const inner = frame(0),
    order = frame(0.127),
    outer = frame(0.237)
  wall(k, x, span, outer)
  reveal(k, outer, order, 0, 0.035, pale)
  reveal(k, order, inner, -0.035, 0.061, stone)
  ribbon(k, frame(0.232).slice(2), 0.08, -0.018, 0.112, '#ad987a')
  if (south) ribbon(k, frame(0.107).slice(2), 0.055, -0.059, 0.012, '#b19a7d')
  for (const s of sides) k.box(x + s * (r + 0.236), spring, 0.058, 0.185, 0.092, 0.164, grey)
  const holes: Pt[][] = []
  for (let i = 0; i < count; i++) {
    const u = x + (i + 0.5 - count / 2) * pitch
    const centre = Math.abs(2 * i + 1 - count) <= 1
    const half = (pitch - 0.094) / 2
    const head = spring - (centre ? 0 : 0.233)
    const upperSill = porch ? sill + 0.028 : transom + 0.051
    const crown = centre ? 0.924 : 0.731
    holes.push(opening(u, half, upperSill, head, crown, cusps))
    if (south) {
      const edge = opening(u, half + 0.034, upperSill, head, crown + 0.056)
      ribbon(k, edge.slice(2), 0.036, -0.1, -0.042, '#9d8060')
      // The small triangular interstices above adjacent lights are glazed.
      if (i) {
        const v = u - pitch / 2
        const y = spring + (count === 4 && i === 2 ? 0.714 : 0.372)
        holes.push([
          [v - 0.097, y + 0.153],
          [v, y],
          [v + 0.097, y + 0.153],
        ])
      }
    }
    if (!porch) {
      holes.push(opening(u, half, sill + 0.027, transom - 0.339, 0.271, cusps))
      if (south && !west) medallion(k, u, 3.58, i)
      if (south) {
        const tint = west
          ? ['#838f92', '#697f80', '#788b82', '#657580']
          : ['#776964', '#646b77', '#586576', '#656474']
        panel(k, u, (sill + transom) / 2, -0.193, pitch, transom - sill, 'leaded:' + tint[i])
      }
    }
    // Upper vents above the two central western panes, and one offset
    // vent in the four-light windows immediately east of the porch.
    if (west && centre) {
      ventilator(k, u, 4.019, half)
      ventilator(k, u, 6.806, half)
    } else if (south && !porch && !west && i === 1) {
      ventilator(k, u, 6.634, half)
    } else {
      k.box(u, transom + 1.462, -0.181, pitch - 0.068, 0.026, 0.038, iron)
    }
  }
  plate(k, inner, holes, -0.096, stone)
  for (const cut of holes) reveal(k, cut, cut, -0.096, 0.105, stone, 0.47)
  plate(k, inner, [], -0.201, 'leaded:' + glass)
  if (!porch) k.box(x, transom, -0.069, 2 * r, 0.074, 0.11, pale)
  if (west) k.box(x - 3.83, 5.43, 0.03, 0.36, 8.42, 0.16, grey)
}

// Folds radiate from the arm supporting the child. The veil, bent arm
// and the inclined heads are visible in the 2025 view. Fine features
// are suggested only by the projecting brow, nose and hem.
function niche(k: Kit) {
  k.box(0, 3.938, 0.105, 0.383, 1.161, 0.189, '#514436')
  k.box(0, 3.365, 0.176, 0.475, 0.102, 0.485, porchPier)
  k.box(0, 3.293, 0.178, 0.427, 0.057, 0.414, grey)
  k.cyl(0, 3.189, 0.224, 0.182, 0.118, 0.156, grey, 8)
  k.ball(0, 3.116, 0.287, 0.112, 0.086, 0.092, carving)
  const hems = [
    [3.412, 0.008, 0.121, 0.121],
    [3.589, 0.034, 0.101, 0.112],
    [3.729, 0.021, 0.091, 0.108],
    [3.841, 0.004, 0.096, 0.103],
    [3.962, 0.018, 0.112, 0.086],
    [4.038, 0.029, 0.052, 0.057],
  ]
  for (let i = 0; i < 9; i++) {
    const pt = (j: number, t: number): [number, number, number] => {
      const [y, x, w, d] = hems[j]
      const a = (t * Math.PI) / 9
      return [x - w * Math.cos(a), y, 0.248 + (d - (t % 2) * 0.024) * Math.sin(a)]
    }
    for (let j = 1; j < hems.length; j++) {
      const a = pt(j - 1, i),
        b = pt(j - 1, i + 1),
        c = pt(j, i + 1)
      k.tri(a, b, c, carving)
      k.tri(a, c, pt(j, i), carving)
    }
  }
  k.ball(0.022, 4.07, 0.297, 0.075, 0.111, 0.081, grey)
  k.ball(0.006, 4.052, 0.357, 0.049, 0.061, 0.038, carving)
  k.ball(-0.009, 4.043, 0.393, 0.011, 0.016, 0.012, carving)
  k.ball(-0.097, 3.978, 0.359, 0.049, 0.054, 0.045, carving)
  k.ball(-0.086, 3.968, 0.386, 0.033, 0.037, 0.024, stone)
  k.ball(-0.079, 3.882, 0.358, 0.056, 0.076, 0.049, stone)
  ribbon(
    k,
    [
      [-0.042, 4.02],
      [-0.049, 4.084],
      [-0.022, 4.134],
      [0.034, 4.144],
      [0.083, 4.08],
      [0.101, 4.019],
      [0.133, 3.97],
    ],
    0.024,
    0.31,
    0.371,
    porchPier
  )
  ribbon(
    k,
    [
      [0.101, 3.966],
      [0.072, 3.939],
      [0.024, 3.932],
      [-0.026, 3.947],
    ],
    0.025,
    0.328,
    0.374,
    porchPier
  )
  for (const off of [0, 0.048])
    ribbon(
      k,
      [
        [-0.064, 3.832 - off],
        [0.016, 3.796 - off],
        [0.067, 3.736 - off],
        [0.099, 3.63 - off],
      ],
      0.019,
      0.287,
      0.355,
      carving
    )
  k.rod(0.104, 3.961, 0.319, 0.128, 3.873, 0.382, 0.035, carving, 7)
  k.rod(0.128, 3.873, 0.382, 0.052, 3.904, 0.418, 0.029, stone, 7)
  k.rod(0.052, 3.904, 0.418, -0.046, 3.917, 0.417, 0.022, carving, 7)
  k.rod(-0.113, 3.914, 0.348, -0.112, 3.825, 0.387, 0.033, stone, 7)
  k.rod(-0.112, 3.825, 0.387, -0.009, 3.857, 0.402, 0.024, carving, 7)
  for (const s of sides) {
    k.cyl(s * 0.177, 3.916, 0.29, 0.024, 0.029, 1.03, porchPier, 7)
    k.cyl(s * 0.116, 4.579, 0.219, 0.016, 0.127, 0.344, porchPier, 6)
    k.rod(s * 0.158, 4.454, 0.279, s * 0.033, 5.126, 0.211, 0.018, coping, 5)
    k.rod(s * 0.159, 3.306, 0.379, s * 0.042, 3.127, 0.377, 0.033, porchPier, 6)
    const rim = opening(s * 0.085, 0.081, 4.15, 4.235, 0.116, cusps)
    ribbon(k, rim.slice(2), 0.024, 0.289, 0.403, '#ada08b')
  }
  k.box(0, 4.397, 0.217, 0.418, 0.072, 0.403, grey)
  k.cyl(0, 4.793, 0.176, 0.039, 0.187, 0.746, porchPier, 7)
  for (let i = 0; i < 4; i++)
    k.cyl(0, 4.518 + i * 0.163, 0.176, 0.159 - i * 0.036, 0.186 - i * 0.036, 0.054, grey, 7)
  k.ball(0, 5.19, 0.176, 0.056, 0.097, 0.056, grey)
  k.box(0, 5.29, 0.176, 0.041, 0.192, 0.041, porchPier)
  k.box(0, 5.317, 0.176, 0.136, 0.038, 0.043, porchPier)
}

// The doorway keeps its original width, springing, crown and deep recess.
// A stepped hood and weathered kneelers project beyond the gable.
export function porchCarving(k: Kit) {
  const arch = (d: number) => opening(0, 0.75 + d, 0, 1.94, 0.64 + d, entranceHood)
  const cut = arch(0)
  const front: Pt[] = [
    [-1.5, 0],
    [-0.75, 0],
    ...cut.slice(2).reverse(),
    [0.75, 0],
    [1.5, 0],
    [1.5, 3.2],
    [0, 4.02],
    [-1.5, 3.2],
  ]
  plate(k, front, [], 0.024, porchPier)
  reveal(k, cut, cut, 0.024, 0.864, shade, 0.45)
  // A single splayed return between the projecting orders avoids deep
  // dark slots. The lower jambs are weathered below the hood stops.
  reveal(k, arch(0.323), arch(0.012), 0.066, -0.045, grey, 0.92)
  for (const d of [0.042, 0.148, 0.254, 0.313]) {
    const rim = arch(d)
    ribbon(
      k,
      [rim[1], ...rim.slice(2), rim[0]],
      d > 0.25 ? 0.046 : 0.077,
      0.022,
      0.151 - 0.175 * d,
      d === 0.148 ? '#93816e' : d > 0.3 ? '#7d7064' : '#b49d85'
    )
  }
  for (const s of sides) {
    k.box(s * 1.038, 1.938, 0.103, 0.127, 0.056, 0.147, grey)
    for (const y of [0.182, 0.382]) k.box(0.854 * s, y, 0.103, 0.28, 0.112, 0.206, pale)
    const x = 1.409 * s
    k.box(x, 3.175, 0.029, 0.317, 0.207, 0.341, grey)
    k.box(x, 3.323, 0.035, 0.373, 0.086, 0.402, pale)
    k.box(x, 3.653, 0.057, 0.155, 0.614, 0.163, porchPier)
    k.cyl(x, 4.107, 0.057, 0.026, 0.112, 0.47, grey, 5)
    for (let i = 0; i < 4; i++)
      k.box(x, 3.889 + i * 0.131, 0.057, 0.222 - i * 0.043, 0.057, 0.223 - i * 0.043, coping)
    k.ball(x, 4.384, 0.057, 0.034, 0.08, 0.034, grey)
    // A narrow carved frieze follows the slope beneath the coping.
    k.box(0.762 * s, 3.484, 0.093, 1.263, 0.117, 0.149, grey, 0, 0, -s * 0.479)
    for (const u of [0.342, 0.748, 1.158]) {
      const y = 3.882 - 0.522 * u
      k.box(s * u, y, 0.176, 0.091, 0.091, 0.046, coping, 0, 0, Math.PI / 4)
      k.ball(s * u, y, 0.199, 0.046, 0.042, 0.023, porchPier)
    }
    for (const u of [0.534, 1.141]) {
      const y = 4.183 - u * 0.547
      k.box(u * s, y, 0.025, 0.351, 0.317, 0.219, porchPier)
      k.box(u * s, y + 0.158, 0.038, 0.474, 0.082, 0.278, coping, 0, 0, -s * 0.5)
    }
  }
  niche(k)
}
