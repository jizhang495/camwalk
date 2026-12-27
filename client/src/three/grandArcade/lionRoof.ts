import type { Kit } from '../kit'
import { kitRail, sportsSign } from './lionChurch'
import { church, fisher, petty, rise } from './plan'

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
const soffit = 4.275,
  upper = 4.775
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

function rail(k: Kit, width: number) {
  k.box(0, upper + 0.53, 0, width, 1.06, 0.024, 'plateGlass:#b9d4df')
  k.box(0, upper + 1.083, 0, width, 0.046, 0.064, 'metal:#b4babe')
  const n = Math.ceil(width / 1.45)
  for (let i = 0; i <= n; i++) k.box(width * (i / n - 0.5), upper + 0.34, 0, 0.082, 1.45, 0.075, dark)
}

// OSM w1539977595: the side gallery links two bridges. The first has a
// projecting kiosk; the second fronts the upper Sports Direct entrance.
export function churchRoof(k: Kit, night = false, rain = false) {
  const [[a, start], [b], [, end]] = church
  const half = (b - a) / 2,
    mid = a + half,
    length = start - 61.22
  k.at(mid, 0, -start, 0, () => {
    skylight(k, half, length, night, rain)
    // Recess the shop windows behind the two-metre open balcony on the west.
    for (const side of sides) {
      const x = side * half,
        width = side < 0 ? 2.05 : 0.21,
        wall = x + side * width
      k.box(x + side * (width / 2 - 0.044), (upper + soffit) / 2, length / 2, width + 0.08, 0.5, length, white)
      k.box((x + wall) / 2, eave - 0.043, length / 2, width + 0.22, 0.14, length, white)
      k.box(wall, (upper + eave) / 2, length / 2, 0.16, eave - upper, length, white)
      if (side < 0) {
        k.at(wall + 0.13, 0, length, Math.PI / 2, () => windows(k, length, night))
        for (let z = 0; z < length; z += 3.4) {
          k.box(x - 0.32, (eave + upper) / 2, z, 0.225, eave - upper, 0.19, white)
          k.box(x - 0.91, eave - 0.125, z, 0.14, 0.04, 0.14, '!#fff4d5')
        }
      } else {
        k.at(wall - 0.13, 0, 7.15, -Math.PI / 2, () => windows(k, 16.6, night))
      }
    }
    const near = start - 90.55,
      far = start - 87.87,
      last = start - 63.45
    k.box(0, (upper + soffit) / 2, (near + far) / 2, 2 * half, 0.5, far - near, white)
    for (const z of [near, far, last]) k.at(0, 0, z, 0, () => rail(k, 2 * half))
    for (const [u, v] of [
      [0, near],
      [far, last],
    ])
      k.at(-half, 0, (u + v) / 2, Math.PI / 2, () => rail(k, v - u))
    for (const x of sides) {
      k.box(x * 1.65, soffit - 0.002, (near + far) / 2, 0.16, 0.02, 0.16, '!#fff5e6')
      k.box(x * 1.65, upper + 0.57, (near + far) / 2, 0.34, 1.14, 0.34, '#4b4950')
    }
    k.box(0.82, (upper + soffit) / 2, far + 1.135, 3.61, 0.5, 2.27, white)
    k.box(0.82, upper + 0.53, far + 1.53, 3.2, 1.06, 1.36, '#4b4346')
    k.box(0.82, upper + 1.07, far + 1.53, 3.33, 0.083, 1.5, '#dcd6cf')
    k.box(-1.03, (upper + ridge) / 2, length, 2 * half + 2.5, ridge - upper, 0.18, white)
    k.box(0, upper + 1.13, length - 0.13, 4.89, 2.21, 0.092, dark)
    // The same kit rail glimpsed on the approach from Church Walk.
    for (let i = -2; i <= 2; i++) {
      k.box(i * 0.941, upper + 1.13, length - 0.2, 0.862, 2.14, 0.059, '#c4b397')
      k.box(i * 0.941, upper + 2.11, length - 0.714, 0.684, 0.073, 0.05, '!#fff6db')
    }
    k.at(0, upper, length - 0.96, Math.PI, () => kitRail(k, 4.9))
    k.box(0, upper + 1.13, length - 0.923, 4.89, 2.28, 0.028, 'plateGlass:#cddfe5')
    k.box(0, upper + 2.252, length - 0.521, 4.96, 0.132, 0.913, dark)
    k.box(0, upper + 2.66, length - 0.521, 5, 0.697, 0.913, dark)
    k.at(0, upper + 2.66, length - 0.98, Math.PI, () => sportsSign(k))
    lion(k, 8.98, length - 0.13)
    k.box(0, upper - 0.28, (last + length) / 2, half * 2, 0.56, length - last, white)
    k.at(0, 0, last, 0, () => lightbox(k, half * 2, 63.45 - end, rise(mid, 63.45), rise(mid, end), night))
  })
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
