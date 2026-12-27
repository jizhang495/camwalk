import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { first as upper, type Slab } from './levels'
import { church, fisher, petty, rise } from './plan'
import { stairFlight } from './stairFlight'
import { stairBank } from './stairs'
import { churchDeck } from './upperChurch'

// The square feeds two glazed ridges, ending in shorter, backlit street
// passages. Repeated bow ties and the lion above the gable are particularly
// clear in the high view from the bridge. Bay widths and heights estimated.
// https://www.geograph.org.uk/photo/1441271
// https://www.thelionyard.co.uk/wp-content/uploads/2018/05/Lion_Yard_Interactive.pdf#page=5
const white = '#f5f4ef'
const shadow = '#b4babe'
const dark = '#354251'
const eave = 8.72,
  ridge = 10.18
const soffit = 4.275
const sides = [-1, 1]

// Local +z runs from the square towards the street in both arms.
function skylight(k: Kit, half: number, length: number, night: boolean, rain: boolean) {
  const sky = night ? '!#263753' : rain ? '!#b9cbd5' : '!#bedff9'
  const bays = Math.round(length / 4.6)
  const span = Math.hypot(half, ridge - eave)
  const pitch = Math.atan2(ridge - eave, half)
  k.box(0, ridge - 0.054, length / 2, 0.153, 0.139, length, white)
  for (const side of sides) {
    const x = side * half
    k.box(x, eave - 0.06, length / 2, 0.21, 0.24, length, white)
    k.box(x * 0.91, eave + 0.08, length / 2, 0.053, 0.066, length, shadow)
    for (let j = 0; j < bays * 4; j++) {
      const a = (j * length) / (4 * bays),
        b = ((j + 1) * length) / (4 * bays)
      const p = 0.88 + 0.21 * Math.sin(a * 0.6 + side),
        q = 0.88 + 0.21 * Math.sin(b * 0.6 + side)
      k.tri([x, eave, a], [0, ridge, a], [0, ridge, b], sky, undefined, [p + 0.4, p, q])
      k.tri([x, eave, a], [0, ridge, b], [x, eave, b], sky, undefined, [p + 0.4, q, q + 0.4])
      k.box(x / 2, (ridge + eave) / 2 - 0.08, b, span, 0.16, 0.076, white, 0, 0, -side * pitch)
      if (j % 4 !== 1) continue
      // Shallow segmented trusses, well below the glazing bars.
      k.rod(x, eave - 0.27, b, x / 2, eave + 0.17, b, 0.091, white, 6)
      k.rod(x / 2, eave + 0.17, b, 0, eave + 0.31, b, 0.091, white, 6)
      k.box(x * 0.94, eave - 0.85, b, 0.36, 0.086, 0.077, shadow)
      k.box(x * 0.89, eave - 0.92, b, 0.13, 0.066, 0.11, '!#fff4d5')
    }
  }
}

// Small vermilion relief over the exits. The open mane, ears and muzzle
// read at the scale of the passage without adding a decal to either wing.
function lion(k: Kit, y: number, z: number) {
  const red = '#bb3834'
  for (const side of sides) {
    const outline = [
      [0, 0.39],
      [0.22, 0.35],
      [0.41, 0.34],
      [0.32, 0.18],
      [0.45, 0.04],
      [0.32, 0.02],
      [0.39, -0.16],
      [0.24, -0.12],
      [0.25, -0.29],
      [0, -0.42],
    ]
    for (let i = 1; i < outline.length; i++) {
      const [a, b] = outline[i - 1],
        [u, v] = outline[i]
      k.tri([side * a, y + b, z], [side * u, y + v, z], [side * 0.1, y + 0.01, z], red)
    }
    k.tri([0, y + 0.36, z], [side * 0.1, y + 0.01, z], [0, y - 0.41, z], red)
    const face = z - 0.012
    k.tri(
      [0.225 * side, y + 0.12, face],
      [0.065 * side, y + 0.086, face],
      [0.073 * side, y + 0.02, face],
      white
    )
    k.tri([0.18 * side, y - 0.095, face], [0, y - 0.184, face], [0.09 * side, y - 0.23, face], white)
  }
  k.tri([-0.075, y - 0.061, z - 0.015], [0.075, y - 0.061, z - 0.015], [0, y - 0.13, z - 0.015], white)
}

// Translucent ceiling with a solid perimeter, following the fall to the street.
// https://www.geograph.org.uk/photo/6025077
// https://www.geograph.org.uk/photo/7009260
function lightbox(k: Kit, width: number, length: number, from: number, to: number, night: boolean) {
  const slope = Math.atan2(from - to, length)
  const h = (from + to) / 2 + 3.6
  const light = night ? '!#ecdebd' : '!#fff8e9'
  k.box(0, h + 0.16, length / 2, width + 0.08, 0.3, length + 0.045, white, slope)
  const count = Math.ceil(length / 2.6)
  const step = length / count
  for (let j = 0; j < count; j++) {
    const z = j * step,
      y = 3.6 + from + ((to - from) * j) / count,
      next = y + (to - from) / count
    k.box(0, y, z, width - 1.25, 0.026, 0.029, shadow)
    for (const side of sides) {
      // The diffuser is brightest on axis, fading into the two channels.
      const edge = side * (width / 2 - 0.66)
      k.tri([edge, y, z], [0, y, z], [0, next, z + step], light, undefined, [0.78, 1, 1])
      k.tri([edge, y, z], [0, next, z + step], [edge, next, z + step], light, undefined, [0.78, 1, 0.78])
      const x = side * (width / 2 - 0.35)
      k.box(x, y, z, 0.14, 0.033, 0.14, dark)
      k.box(x, y - 0.017, z, 0.1, 0.011, 0.1, light)
    }
  }
}

// Black-framed upper windows, with a warmer band behind the lower panels.
// The wall is along x and faces +z.
function windows(k: Kit, length: number, night: boolean) {
  const count = Math.round(length / 1.45)
  const bay = length / count,
    high = eave - 0.17
  const sill = upper + 1.52
  k.box(
    length / 2,
    (upper + sill) / 2,
    0,
    length,
    sill - upper,
    0.078,
    night ? 'lamplitGlass:#302c2b' : 'glass:#806d60'
  )
  k.box(length / 2, (sill + high) / 2, 0, length, high - sill, 0.078, night ? 'glass:#243046' : 'glass:#556274')
  for (let i = 0; i < count; i++) {
    const x = i * bay
    k.box(x, (high + upper) / 2, 0.068, 0.068, high - upper, 0.116, '#232933')
  }
  for (const y of [upper, sill, high]) k.box(length / 2, y, 0.074, length, 0.072, 0.114, '#232933')
}

function gable(k: Kit, half: number, from: number, night: boolean) {
  k.box(0, (ridge + from) / 2, 0.11, 2 * half, ridge - from, 0.22, white)
  const pane = night ? '!#344056' : '!#556572'
  k.box(0, 5.89, -0.046, 3.06, 2.6, 0.052, pane)
  k.tri([-1.53, 7.19, -0.072], [1.53, 7.19, -0.072], [0, 7.89, -0.072], pane)
  for (const side of sides) {
    k.rod(side * 2.26, 7.22, -0.15, 0, 8.26, -0.15, 0.15, white, 6)
    k.rod(side * 1.55, 7.2, -0.12, 0, 7.91, -0.12, 0.06, shadow, 6)
    k.box(side * 1.56, 5.89, -0.116, 0.087, 2.68, 0.083, shadow)
  }
  for (const y of [4.58, 5.79, 6.8, 7.19]) k.box(0, y, -0.116, 3.11, 0.062, 0.096, shadow)
  k.box(0, 6.23, -0.11, 0.084, 3.33, 0.084, white)
  lion(k, 8.98, -0.045)
}

export function pettyRoof(k: Kit, night = false, rain = false) {
  const [start, a] = petty[0],
    [end, b] = petty[2]
  const half = (b - a) / 2,
    s = a + half,
    length = 152 - start
  k.at(start, 0, -s, Math.PI / 2, () => {
    skylight(k, half, length, night, rain)
    for (const side of sides) {
      const x = side * half
      k.box(x + side * 0.065, (upper + eave) / 2, length / 2, 0.15, eave - upper, length, white)
      // The shops descend to Petty Cury below a level first floor.
      for (const [l, r] of [
        [start, 132],
        [132, 152],
      ]) {
        const y1 = rise(l, s) + 3.69,
          y2 = rise(r, s) + 3.69
        k.tri([x, y1, l - start], [x, y2, r - start], [x, upper, r - start], white)
        k.tri([x, y1, l - start], [x, upper, r - start], [x, upper, l - start], white)
      }
      for (let z = 2; z < length; z += 2)
        k.box(x - side * 0.014, (upper + eave) / 2, z, 0.023, eave - upper, 0.021, shadow)
    }
    k.at(-half + 0.058, 0, length - 1.2, Math.PI / 2, () => windows(k, length - 1.2, night))
    k.at(half - 0.058, 0, 0, -Math.PI / 2, () => windows(k, 8.5, night))
    k.at(0, 0, length, 0, () => {
      gable(k, half, rise(152, s) + 3.6, night)
      // The Petty Cury street face is skew to the arcade.
      const far = end - 152,
        near = petty[3][0] - 152
      lightbox(k, 2 * half, near, rise(152, s), rise(152 + near, s), night)
      const y = rise(152 + near, s) + 3.6
      k.tri([-half, y, near - 0.04], [half, y, near - 0.04], [half, y - 0.03, far - 0.08], white)
      const yaw = -Math.atan2(far - near, 2 * half)
      k.box(0, y + 0.129, (near + far) / 2 - 0.102, (2 * half) / Math.cos(yaw), 0.34, 0.198, white, 0, yaw)
    })
  })
}

export function rail(k: Kit, width: number) {
  k.box(0, upper + 0.53, 0, width, 1.06, 0.024, 'plateGlass:#b9d4df')
  k.box(0, upper + 1.083, 0, width, 0.046, 0.064, 'metal:#b4babe')
  const n = Math.ceil(width / 1.45)
  for (let i = 0; i <= n; i++) k.box(width * (i / n - 0.5), upper + 0.34, 0, 0.082, 1.45, 0.075, dark)
}

// Keep the square grid continuous around both chamfered corners of
// Lion Yard. The slab shows through between the 600 mm stone tiles.
function cut(ring: Vec2[], axis: number, limit: number, sign: number) {
  const result: Vec2[] = []
  let a = ring[ring.length - 1]
  for (const b of ring) {
    const p = sign * (a[axis] - limit),
      q = sign * (b[axis] - limit)
    if (p * q < 0) {
      const t = p / (p - q)
      result.push([a[0] + t * (b[0] - a[0]), a[1] + t * (b[1] - a[1])])
    }
    if (q >= 0) result.push(b)
    a = b
  }
  return result
}

export function yardPaving(k: Kit, points: Slab['points']) {
  const colours = ['enamel:#e8e2da', 'enamel:#e3dcd4', 'enamel:#efe9df', 'enamel:#ede7de']
  const x = points.map((p) => p[0]),
    s = points.map((p) => p[1])
  const side = 0.6
  const courses = (ring: Vec2[], axis: number, values: number[], lay: (q: Vec2[], i: number) => void) => {
    const end = Math.ceil(Math.max(...values) / side)
    for (let i = Math.floor(Math.min(...values) / side); i < end; i++) {
      const a = cut(ring, axis, i * side + 0.003, 1)
      const b = cut(a, axis, (i + 1) * side - 0.003, -1)
      if (b.length >= 3) lay(b, i)
    }
  }
  k.convexGround(
    points.map(([x, s]) => [x, -s]),
    upper - 0.005,
    'enamel:#b8ad9c'
  )
  courses(points, 1, s, (row, j) =>
    courses(row, 0, x, (tile, i) => {
      const tint = colours[(i * j + j + i * 3) % colours.length]
      k.convexGround(
        tile.map(([x, s]) => [x, -s]),
        upper,
        tint
      )
    })
  )
}

// The grade from the street levels off under the first tread. Keep the
// diagonal of the landing on the same edge used by the collision slab.
function stairHall(k: Kit) {
  const { x, s, depth, width, levels } = stairBank.church
  const [ground] = levels
  const centre = x - depth / 2
  const wall = '#eae5db'
  const top = 8.68
  k.box(centre, top + 0.07, -s, depth, 0.14, width, white)
  k.box(x - depth - 0.09, 4.49, -s, 0.18, 8.4, width, wall)
  for (const side of sides) {
    const face = -s + side * (width / 2 + 0.06)
    k.box(centre, 4.49, face, depth, 8.4, 0.12, wall)
    k.box(centre, 5.07, face - side * 0.069, depth, 0.091, 0.023, shadow)
    k.box(centre, top - 0.011, -s + side * 0.89, 3.95, 0.024, 0.165, '!#fff2d6')
    k.box(94.9, 2.26, -62.3 + side * 1.156, 2.21, 4.08, 0.112, wall)
    k.box(94.9, 0.572, -62.3 + side * 1.097, 2.22, 0.184, 0.017, dark)
  }
  const stone = 'enamel:#e7dfd4'
  const street = rise(96, 61.2)
  k.tri([93.8, ground, -61.2], [96, street, -61.2], [96, ground, -63], stone)
  k.tri([93.8, ground, -61.2], [96, ground, -63], [93.8, ground, -63], stone)
  k.box(94.9, ground - 0.05, -63.2, 2.2, 0.1, 0.4, stone)
  k.box(94.88, soffit - 0.012, -62.3, 0.22, 0.027, 1.6, '!#ffefd6')
  k.at(95.97, soffit - 0.32, -62.3, Math.PI / 2, () => {
    k.box(0, 0, 0, 2.2, 0.66, 0.122, dark)
    k.sign(0, 0, 0.065, 1.68, 0.277, 'First floor', 'transparent', '#f7f4ea', 0, { height: 0.82 })
  })
  // Estimated wayfinding on the half landing, clear of the handrail.
  k.at(x - depth + 0.024, (ground + upper) / 2 + 1.62, -s, Math.PI / 2, () => {
    k.box(0, 0, 0, 1.78, 0.77, 0.05, dark)
    k.box(0, 0, 0.028, 1.52, 0.007, 0.008, shadow)
    for (const side of sides) {
      const text = side < 0 ? '← Ground floor' : 'First floor →'
      k.sign(0, side * 0.19, 0.034, 1.46, 0.235, text, 'transparent', '#fffbed', 0, { font: 'Arial' })
    }
  })
  stairFlight(k, stairBank.church)
}

// Kiosk 1 on the upper bridge, as mapped in July 2026. The mirrors,
// chairs and worktop are estimates within the recorded footprint.
// https://find-and-update.company-information.service.gov.uk/company/15418995
function browBar(k: Kit) {
  const walnut = '#4a3436',
    brass = 'metal:#ceb485',
    linen = '#dcc8b6'
  k.at(99.43, upper, -86.75, Math.PI, () => {
    k.box(0, 0.067, 0, 3.58, 0.134, 2.24, walnut)
    k.box(0, 0.55, -1.075, 3.6, 1.08, 0.146, walnut)
    k.box(0, 0.931, -0.837, 3.59, 0.078, 0.598, linen)
    for (const side of sides) {
      const x = side * 0.862
      k.box(side * 1.747, 0.517, 0, 0.134, 1.034, 2.22, walnut)
      k.box(side * 1.747, 1.047, 0, 0.142, 0.036, 2.22, brass)
      k.cyl(x, 1.226, -1.001, 0.296, 0.296, 0.063, brass, 12, Math.PI / 2)
      k.cyl(x, 1.226, -0.961, 0.249, 0.249, 0.027, 'glass:#c6cdd5', 12, Math.PI / 2)
      k.cyl(x, 0.341, -0.041, 0.061, 0.105, 0.46, brass, 8)
      k.box(x, 0.586, 0, 0.628, 0.146, 0.588, '#33282a')
      k.box(x, 0.815, 0.292, 0.625, 0.587, 0.122, walnut, 0.17)
      for (const hand of sides) k.box(x + hand * 0.296, 0.708, 0, 0.078, 0.304, 0.526, walnut)
      for (let i = 0; i < 4; i++) {
        const u = x + side * (0.393 + i * 0.088)
        k.box(u, 1.026, -0.776, 0.069, 0.114, 0.069, ['#d2a08a', '#b7655b', '#d9b9b6', '#a15152'][i])
        k.box(u, 1.105, -0.776, 0.051, 0.056, 0.052, brass)
      }
    }
    k.box(0, 0.561, 1.008, 3.58, 1.122, 0.245, walnut)
    k.box(0, 1.141, 0.963, 3.626, 0.071, 0.36, linen)
    k.box(0, 0.209, 1.137, 3.56, 0.029, 0.018, brass)
    k.sign(0, 0.683, 1.14, 2.72, 0.36, 'Perfect Eyebrows', 'transparent', '#fff0dd', 0, {
      font: 'Georgia',
      weight: 500,
      height: 0.78,
    })
  })
}

// OSM w1539977595. Drive both bridge edges from their collision lines,
// leaving the whole route to the stair, lift and main gallery unobstructed.
function promenade(k: Kit) {
  for (const { points, y, ceiling } of churchDeck.slabs) {
    if (ceiling || y !== upper) continue
    const [[a, b], , [c, d]] = points
    const height = upper - soffit - 0.01
    k.box((a + c) / 2, soffit + height / 2, -(b + d) / 2, c - a, height, d - b, white)
    yardPaving(k, points)
  }
  for (const { a, b, guard } of churchDeck.walls) {
    if (!guard) continue
    const dx = b[0] - a[0],
      ds = b[1] - a[1]
    k.at((a[0] + b[0]) / 2, 0, -(a[1] + b[1]) / 2, Math.atan2(ds, dx), () => rail(k, Math.hypot(dx, ds)))
  }
  // Conceal structural depth above the shop heads on the closed side.
  k.box(101.34, (soffit + eave) / 2, -78.45, 0.18, eave - soffit, 18.9, white)
  k.box(94.9, eave - 0.045, -74.55, 2.24, 0.14, 26.7, white)
  k.box(102.25, eave - 0.045, -65.1, 2.04, 0.14, 7.8, white)
  for (let i = 0; i < 8; i++) {
    const s = 62.34 + 3.4 * i
    k.box(94.89, eave - 0.136, -s, 0.158, 0.046, 0.158, '!#fff4d5')
    if (i === 0) continue
    k.box(96, (eave + upper) / 2, -s, 0.123, eave - upper, 0.159, white)
  }
  for (const s of [62.34, 65.74, 68.16]) k.box(102.34, eave - 0.136, -s, 0.158, 0.046, 0.158, '!#fff4d5')
  for (const x of [97, 100.3]) k.box(x, soffit - 0.002, -89.225, 0.16, 0.02, 0.16, '!#fff5e6')
  browBar(k)
}

export function churchRoof(k: Kit, night = false, rain = false) {
  const [[a, start], [b], [, end]] = church
  const half = (b - a) / 2,
    mid = a + half,
    length = start - 61.2
  k.at(mid, 0, -start, 0, () => {
    skylight(k, half, length, night, rain)
    k.tri([-half, eave, length], [half, eave, length], [0, ridge, length], white)
    lion(k, 9.18, length - 0.078)
    k.at(0, 0, start - 63.45, 0, () =>
      lightbox(k, half * 2, 63.45 - end, rise(mid, 63.45), rise(mid, end), night)
    )
  })
  k.at(101.216, 0, -85.6, -Math.PI / 2, () => windows(k, 16.6, night))
  stairHall(k)
  promenade(k)
}

// Nineteen perforations per metre on both axes of the acoustic panels.
export function perforated(k: Kit, x: number, y: number, z: number, w: number, d: number) {
  const material = 'perforated:#f7f2ee'
  const u = x - w / 2,
    v = z - d / 2,
    h = (d * 19) / 23
  k.tri([u, y, v], [u + w, y, v], [u + w, y, v + d], material, [
    [0, 0],
    [w, 0],
    [w, h],
  ])
  k.tri([u, y, v], [u + w, y, v + d], [u, y, v + d], material, [
    [0, 0],
    [w, h],
    [0, h],
  ])
}

// The library occupies the upper floor across Fisher Square (w1539794544).
// Its double row of dark windows returns around the court above Smiggle.
// https://www.geograph.org.uk/photo/6320516
export function fisherRoof(k: Kit, night = false, _rain = false) {
  const [left, s] = fisher[0],
    [right, back] = fisher[6],
    edge = petty[1][0],
    w = edge - left
  k.box(left + w / 2, (eave + 4.1) / 2, -s - 0.082, w, eave - 4.1, 0.17, white)
  for (const y of [5.47, 7.6]) {
    k.box(left + w / 2, y, -s + 0.022, w - 0.6, 1.35, 0.046, night ? 'glass:#232e41' : 'glass:#4f677a')
    for (let i = 0; i < 15; i++)
      k.box(left + 0.29 + ((w - 0.58) * i) / 14, y, -s + 0.077, 0.07, 1.39, 0.072, '#222b39')
  }
  for (let i = 1; i < 4; i++) k.box(left + (w * i) / 4, 6.51, -s + 0.053, 0.186, 4.29, 0.142, white)
  const centre = (left + right) / 2
  k.box(centre, 4.23, -(s + back) / 2, right - left, 0.21, back - s, white)
  for (let i = 0; i < 5; i++) {
    const z = -s - 1.75 - i * 3.5
    k.box(centre, 4.12, z, 5.8, 0.03, 2.93, '!#ffefd4')
    perforated(k, centre, 4.093, z, 5.66, 2.8)
    for (const side of sides) k.box(centre + side * 1.96, 4.086, z, 0.176, 0.018, 0.176, '!#fff7e4')
  }
  const [x, turn] = fisher[2],
    [reveal, end] = fisher[4]
  k.box((left + x) / 2, 4.23, -(turn + back) / 2, left - x, 0.21, back - turn, white)
  k.box((x + reveal) / 2, 4.17, -(back + end + 0.03) / 2, reveal - x, 0.28, end - back + 0.09, white)
  for (const z of [124.25, 126.45]) k.box((left + x) / 2, 4.113, -z, 3.1, 0.032, 0.138, '!#fff3df')
}
