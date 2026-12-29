import type { Feature, Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { foliage, leafyShrub } from '../plants'
import { length, yawOf } from '../streetPlan'
import { pitch } from '../regional/magdaleneRiver'
import { panel, windowGlass } from '../wallPanel'

// Christ's New Court, looking north from the foot of the steps.
// Robert Lamb, 13 November 2021. https://www.geograph.org.uk/photo/7018193
// The two service heads in the EA grid establish the court axes. The first
// coordinate runs east along a row and the second towards the garden.
const origin: Vec2 = [353.61, -357.3]
const angle = -Math.atan2(1.36, 23.71)
const cos = Math.cos(angle),
  sin = Math.sin(angle)
const local = ([x, z]: Vec2): Vec2 => [
  (x - origin[0]) * cos - (z - origin[1]) * sin,
  (x - origin[0]) * sin + (z - origin[1]) * cos,
]

const concrete = 'render:#d2d0c8',
  pale = 'render:#e5e3dc',
  fascia = 'enamel:#a8b6c2',
  steel = 'metal:#67727a',
  shadow = '#353837',
  frame = 'enamel:#393e41',
  baluster = 'enamel:#dbddda'

// The King Street shell ends under the third step of the court roof.
// Reuse the original outline for the lower ranges and for all collision.
const join = 3.62
function divide(p: Vec2[], i: number, j: number): Vec2 {
  const a = p[i],
    b = p[j]
  const f = (join - local(a)[1]) / (local(b)[1] - local(a)[1])
  return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f]
}

export function kingStreetShell(site: Feature): Feature {
  const p = site.points
  return { ...site, points: [divide(p, 3, 4), ...p.slice(4, 22), divide(p, 21, 22)] }
}

// The stair terminates against points 32–31–30 at 8.4225 m above the Cam.
// Keep it separate from the lower lobby in the recess between 35 and 33.
// All dimensions here are relative to the original 2.865 m foundation.
const landing = 5.558
const garden = 1.143
const gallery = 3.356

function between(a: Vec2, b: Vec2, v: number): Vec2 {
  return [a[0] + ((b[0] - a[0]) * (v - a[1])) / (b[1] - a[1]), v]
}

function run(k: Kit, a: Vec2, b: Vec2, paint: (w: number) => void) {
  k.at(a[0], 0, a[1], yawOf(a, b), () => paint(length(a, b)))
}

function slab(k: Kit, points: Vec2[], y: number) {
  pitch(
    k,
    points.map(([x, z]) => [x, y, z]),
    'stone:#928d83'
  )
}

// One continuous band of aluminium framing below the terrace. Keep the
// solid end wall flush with the external stair even at the angled head.
function lower(k: Kit, a: Vec2, b: Vec2, top: number, base: number, glazed: boolean) {
  run(k, a, b, (w) => {
    k.box(w / 2, (top + base - 0.008) / 2, -0.113, w + 0.012, top - base - 0.008, 0.225, concrete)
    k.box(w / 2, top - 0.17, -0.05, w, 0.332, 0.114, pale)
    if (!glazed) return
    for (const [low, high] of [
      [Math.max(0.27, base + 0.14), Math.min(2.79, top - 0.38)],
      [Math.max(base + 0.12, 3.06), top - 0.39],
    ]) {
      if (high - low < 0.68) continue
      const count = Math.max(1, Math.round(w / 1.41))
      const width = (w - 0.32) / count
      for (let i = 0; i < count; i++) {
        const x = 0.16 + (i + 0.5) * width
        k.box(
          x,
          (low + high) / 2,
          0.009,
          width - 0.048,
          high - low,
          0.022,
          i % 3 === 2 ? 'glass:#464a4b' : 'glass:#303738'
        )
        k.box(x - width / 2, (low + high) / 2, 0.022, 0.049, high - low, 0.056, frame)
      }
      k.box(w / 2, high - 0.49, 0.026, w - 0.27, 0.04, 0.046, steel)
      k.box(w / 2, low - 0.054, 0.024, w - 0.23, 0.115, 0.109, concrete)
    }
  })
}

// In the west return the slab edges stand clear of the windows. The ribs
// under the overhang alternate with dark pockets above the glazing.
function galleryFront(k: Kit, a: Vec2, b: Vec2, low: number, high: number) {
  run(k, a, b, (w) => {
    const count = Math.round(w / 2.56),
      bay = w / count,
      depth = high === landing ? 0.799 : 0.637,
      sill = low + 0.068,
      head = high - 0.787,
      mid = (head + sill) / 2
    k.box(w / 2, (low + high) / 2, -depth - 0.077, w, high - low, 0.14, shadow)
    k.box(w / 2, high - 0.164, -depth / 2, w, 0.307, depth + 0.035, concrete)
    k.box(w / 2, low + 0.028, -depth / 2, w, 0.091, depth + 0.013, 'render:#9d9b94')
    k.box(w / 2, head + 0.042, -depth + 0.073, w, 0.084, 0.186, steel)
    for (let i = 0; i <= count; i++) {
      const x = i * bay
      k.box(x, high - 0.521, -depth / 2 + 0.032, 0.238, 0.417, depth + 0.123, 'render:#aaa89f')
      if (i === 0 || i === count || i % 3 === 1)
        k.box(x, mid + 0.046, -depth / 2, 0.15, high - low - 0.645, depth + 0.053, 'render:#c3c1b9')
      else k.box(x, mid, -depth + 0.058, 0.063, head - sill, 0.119, frame)
      if (i === count) break
      const u = x + bay / 2
      windowGlass(k, u, mid, -depth, bay, head - sill, 0, true, i % 3 ? 'glass:#232930' : 'glass:#303637')
      k.box(u, mid, -depth + 0.038, 0.043, head - sill, 0.071, steel)
      k.box(u, mid + 0.215, -depth + 0.049, bay, 0.036, 0.072, frame)
    }
  })
}

function railing(k: Kit, a: Vec2, b: Vec2, base: number, h: number, finish = baluster, end = true) {
  run(k, a, b, (w) => {
    const count = Math.ceil(w / 2.16)
    for (let i = 0; i < count + Number(end); i++)
      k.cyl((i * w) / count, base + h / 2, 0, 0.024, 0.024, h, finish, 6)
    for (const y of [base + h * 0.48, base + h]) k.rod(0, y, 0, w, y, 0, 0.027, finish, 7)
  })
}

function clipped(k: Kit, x: number, z: number, stem: number, seed: number) {
  k.box(x, landing + 0.135, z, 1.534, 0.269, 0.882, 'stone:#867f70')
  k.cyl(x, landing + (stem + 0.32) / 2, z, 0.061, 0.089, stem - 0.182, '#635341', 7)
  leafyShrub(k, [x, landing + stem, z], 2.171, 1.128, foliage(seed % 2 ? '#526630' : '#40572b'), {
    sides: 9,
    size: 0.355,
    cards: 103,
    seed,
  })
}

function lobby(k: Kit, a: Vec2, b: Vec2) {
  run(k, a, b, (w) => {
    // A shallow rebate follows the small bend between the two mapped jambs.
    const door = 3.156
    k.box(w / 2, 1.647, -0.071, w, 2.226, 0.132, 'glass:#151a1d')
    k.box(w / 2, 0.147, -0.076, w, 0.93, 0.157, 'stone:#676458')
    k.box(w / 2, 3.927, -0.076, w, 2.264, 0.146, 'glass:#232629')
    k.box(w / 2, 5.304, -0.026, w, 0.502, 0.072, concrete)
    k.box(w / 2, 2.86, 0.031, w, 0.294, 0.241, pale)
    k.box(0.759, 4.039, 0.02, 1.437, 2.074, 0.096, 'render:#adb0ae')
    for (const x of [1.585, 2.558, 3.598, 4.742, 5.463]) k.box(x, 4.04, 0.022, 0.043, 2.096, 0.068, frame)
    k.box(w / 2, 4.314, 0.032, w, 0.039, 0.071, frame)
    for (const x of [0.104, 1.184, door - 0.837, door, door + 0.837, w - 0.115]) {
      k.box(x, 1.649, 0.018, 0.062, 2.119, 0.071, steel)
    }
    for (const side of [-1, 1]) {
      const x = door + side * 0.101
      windowGlass(k, door + side * 0.418, 1.616, 0.007, 0.751, 1.637, 0, true, 'glass:#222930')
      k.box(door + side * 0.418, 0.7, 0.018, 0.815, 0.152, 0.062, steel)
      k.cyl(x, 1.41, 0.088, 0.029, 0.029, 1.086, 'metal:#e0e1df', 8)
      for (const y of [0.924, 1.898]) k.box(x, y, 0.055, 0.046, 0.046, 0.085, steel)
      k.box(door + side * 0.224, 2.338, 0.043, 0.119, 0.216, 0.061, steel)
    }
    // Small blue access plate and the two metal closers on the glazed leaves.
    panel(k, door - 0.424, 1.781, 0.023, 0.168, 0.28, '#4388a0')
    panel(k, door - 0.424, 1.885, 0.027, 0.157, 0.051, '#b0c6ce')
    k.box(door, 2.51, 0.024, 1.695, 0.076, 0.082, steel)
    k.box(door, 2.862, 0.158, 0.193, 0.219, 0.024, frame)
    for (const x of [0.66, 4.307]) {
      k.box(x, 2.63, 0.035, 0.556, 0.184, 0.087, frame)
      k.box(x, 2.633, 0.087, 0.431, 0.083, 0.032, 'light:#fff0b1')
    }
  })
}

// A lower west gallery, a raised court reached by the long staircase and
// a separate, lower return towards the Yusuf Hamied Centre at the east.
function terraces(k: Kit, points: Vec2[]) {
  const p = points.map(local)
  const west = local(divide(points, 3, 4)),
    east = local(divide(points, 21, 22))
  const westLip = between(p[1], p[0], 25.65)
  const westMiddle = between(p[1], p[0], 29.55)
  // The gallery turns back one bay before the lobby pier, leaving the
  // lower garden level exposed here. Keep the perimeter at p35–36–37.
  const turn: Vec2 = [7.98, westMiddle[1]]
  const f = (turn[0] - westLip[0]) / (p[35][0] - westLip[0])
  const recess: Vec2 = [turn[0], westLip[1] + f * (p[35][1] - westLip[1])]
  const eastLip = between(p[25], p[26], 33.64)
  const elbow: Vec2 = [27.47, 33.18]
  slab(
    k,
    [west, east, ...p.slice(22, 26), eastLip, elbow, ...p.slice(29, 36), westLip, p[1], p[2], p[3]],
    landing
  )
  slab(k, [westLip, recess, turn, westMiddle], gallery)
  slab(k, [westMiddle, turn, recess, p[35], p[36], p[37], p[0]], garden)
  slab(k, [elbow, eastLip, ...p.slice(26, 30)], gallery)

  const podium = (a: Vec2, b: Vec2, lights = false) => lower(k, a, b, landing, -0.91, lights)
  podium(p[22], east)
  podium(p[23], p[22])
  podium(p[24], p[23], true)
  podium(p[25], p[24])
  podium(eastLip, p[25], true)
  lower(k, elbow, eastLip, landing, gallery, false)
  lower(k, p[29], elbow, landing, gallery, false)
  lower(k, p[26], eastLip, gallery, -0.42, false)
  for (const i of [26, 27, 28]) lower(k, p[i + 1], p[i], gallery, -0.4, i !== 27)
  podium(p[30], p[29], true)
  podium(p[31], p[30])
  podium(p[32], p[31])
  podium(p[33], p[32], true)
  lobby(k, p[35], p[33])
  galleryFront(k, westLip, recess, gallery, landing)
  galleryFront(k, westMiddle, turn, garden, gallery)
  lower(k, turn, recess, gallery, garden, false)
  lower(k, recess, p[35], landing, garden, true)
  run(k, recess, p[35], (w) => {
    k.box(w / 2, 2.86, 0.036, w, 0.294, 0.241, pale)
    k.box(0.79, 4.83, 0.131, 0.173, 0.119, 0.268, frame)
    k.box(0.79, 4.762, 0.172, 0.124, 0.033, 0.139, 'light:#ffe2a1')
  })
  lower(k, p[36], p[35], garden, -0.37, false)
  lower(k, p[37], p[36], garden, -0.33, false)
  lower(k, p[0], p[37], garden, -0.91, false)
  lower(k, westMiddle, p[0], garden, -0.91, false)
  lower(k, westLip, westMiddle, gallery, -0.91, true)
  podium(p[1], westLip)
  podium(p[2], p[1])
  podium(p[3], p[2], true)
  podium(west, p[3])

  run(k, westLip, p[33], (w) => {
    k.box(w / 2, landing - 0.141, 0.361, w + 0.03, 0.533, 0.891, concrete)
    k.box(w / 2, landing + 0.144, 0.364, w + 0.043, 0.052, 0.949, pale)
    railing(k, [0, 0.626], [w, 0.626], landing + 0.17, 0.825)
    for (let at = 1.28; at < w - 0.5; at += 2.52)
      k.box(at, landing - 0.211, 0.815, 0.016, 0.374, 0.021, '#83817b')
  })
  clipped(k, 8.78, 25.47, 1.246, 13)
  clipped(k, 12.53, 25.47, 1.174, 24)
  clipped(k, 20.49, 35.07, 0.876, 19)
  railing(k, westMiddle, turn, gallery, 0.928, steel, false)
  railing(k, turn, recess, gallery, 0.958)
  railing(k, p[0], p[37], garden, 0.961)
  railing(k, elbow, eastLip, landing, 0.951)
  railing(k, p[29], elbow, landing, 0.951, baluster, false)
  railing(k, p[33], p[32], landing, 0.956)
}

// Four setbacks, each about 5 m deep. A service bay on each side of the
// seven central bays climbs one storey earlier than its neighbours.
const levels = [15.05, 12.81, 10.55, 8.33, landing]
const fronts = [1.36, 6.22, 11.17, 16.11]
const backs = [-3.29, 0, 2.28, join]
const glazing = ['glass:#424e5a', 'glass:#6e7985', 'glass:#444c5a', 'glass:#657284', 'glass:#85919b']

// The paired lights sit deep under the hood. Vary the opening side and
// visible curtain width across rooms without repeating a stripe every bay.
function room(k: Kit, x: number, y: number, z: number, w: number, h: number, seed: number) {
  const mid = x + (seed % 2 ? 0.072 : -0.072) * w
  for (const side of [-1, 1]) {
    const edge = x + (side * w) / 2
    const width = Math.abs(mid - edge)
    const pane = (mid + edge) / 2
    const index = (seed + side + 1) % glazing.length
    windowGlass(k, pane, y, z, width, h, 0, false, glazing[index])
    if ((seed + side) % 4 === 0) {
      const span = width * (0.19 + 0.107 * (seed % 5))
      const u = edge - (side * span) / 2
      windowGlass(k, u, y, z + 0.009, span, h, 0, false, 'glass:#acada7')
      panel(k, u - side * (span / 2 - 0.021), y, z + 0.013, 0.042, h, 'glass:#838786')
    }
  }
  k.box(mid, y, z + 0.029, 0.046, h, 0.067, steel)
}

function row(k: Kit, left: number, right: number, count: number, setback: number, service = false) {
  const width = right - left,
    mid = (left + right) / 2,
    bay = width / count
  for (let i = service ? 1 : 0; i < 4; i++) {
    const front = fronts[i] + setback,
      back = backs[service ? i - 1 : i]
    const top = levels[service ? i - 1 : i],
      low = levels[service ? i : i + 1]
    // The dark recess ends behind the projecting lintel and its drip.
    k.box(mid, (top + low) / 2, (front + back - 0.37) / 2, width, top - low, front - back - 0.37, concrete)
    k.box(mid, low + 0.18, front - 0.128, width, 0.361, 0.49, concrete)
    k.box(mid, top - 0.399, front - 0.116, width, 0.114, 0.551, shadow)
    for (let j = 0; j < count; j++) {
      const x = left + (j + 0.5) * bay
      const opening = bay - (service ? 0.49 : 0.19)
      const h = top - low - 0.694
      const seed = Math.abs(Math.round(left * 10)) + i * 11 + j * 7 + (i + 1) * (j % 3) * 2
      room(k, x, low + 0.35 + h / 2, front - 0.299, opening, h, seed)
      for (const s of [-1, 1]) {
        k.box(x + s * (opening / 2 + 0.036), low + 0.346 + h / 2, front - 0.161, 0.087, h + 0.036, 0.401, frame)
        k.box(x + s * (bay / 2 - 0.059), top - 0.362, front + 0.064, 0.09, 0.291, 0.294, steel)
      }
      k.box(x, top - 0.163, front - 0.013, bay - 0.103, 0.338, 0.758, fascia)
      k.box(x, top - 0.308, front + 0.367, bay - 0.102, 0.049, 0.053, steel)
    }
    for (let j = 0; j <= count; j++) {
      const x = left + j * bay
      const post = top - low - 0.638
      k.box(x, low + 0.304 + post / 2, front - 0.088, 0.099, post, 0.461, pale)
      k.box(x, top - 0.421, front + 0.151, 0.18, 0.132, 0.379, 'enamel:#879198')
      if (service) {
        // Deep side cheeks and a folded metal edge remain visible in profile.
        const cheek = x + (j ? -0.1 : 0.1)
        k.box(cheek, low + post / 2 + 0.31, front - 0.088, 0.199, post, 0.562, concrete)
        k.box(cheek, top - 0.377, front - 2.11, 0.261, 0.143, 4.845, steel)
      }
    }
    k.box(mid, low + 0.684, front + 0.067, width, 0.056, 0.084, steel)
  }
  if (service) {
    const end = fronts[3] + setback - 0.26
    k.box(mid, (levels[3] + landing) / 2, (join + end) / 2, width, levels[3] - landing, end - join, concrete)
    k.box(mid, landing + 1.38, end + 0.024, width - 0.523, 2.146, 0.052, 'glass:#353d42')
  }
}

function serviceHead(k: Kit, x: number, z: number, east: boolean) {
  // The 1 m samples resolve the two broad overhanging boxes. The slim
  // flue and aerial above the eastern one are estimates from the photo.
  const top = east ? 20.19 : 20.09
  const neck = top - 3.41
  k.box(x, (neck + levels[0]) / 2, z - 0.141, 2.768, neck - levels[0], 3.241, concrete)
  k.box(x, neck - 0.069, z, 3.68, 0.139, 3.728, shadow)
  k.box(x, top - 1.706, z, 4.036, 3.413, 3.853, pale)
  k.box(x, top + 0.025, z, 4.073, 0.058, 3.884, 'metal:#a7adb0')
  for (const side of [-1, 1])
    k.box(x + side * 1.411, (neck + levels[0]) / 2, z + 1.408, 0.167, neck - levels[0], 0.356, frame)
  if (east) {
    const u = x - 0.201
    k.cyl(u, top + 1.659, z, 0.561, 0.58, 3.33, pale, 14)
    k.cyl(u, top + 3.346, z, 0.535, 0.535, 0.12, steel, 14)
    k.cyl(u, top + 4.358, z, 0.018, 0.018, 1.947, steel, 6)
  }
}

export function christsNewCourt(k: Kit, site: Feature) {
  k.at(origin[0], 0, origin[1], angle, () => {
    terraces(k, site.points)
    row(k, -11.41, -1.91, 3, -0.62)
    row(k, -1.91, 2.045, 1, -0.55, true)
    row(k, 2.045, 21.621, 7, 0)
    row(k, 21.621, 25.573, 1, 0.733, true)
    row(k, 25.573, 36.616, 4, 1.327)
    serviceHead(k, 0.164, 0.026, false)
    serviceHead(k, 23.503, 0.068, true)
  })
}
