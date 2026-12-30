import { rng } from '../art/pixel'
import { masonry, opening, panel, stroke, type Opening, type Point } from './blocks/botolphMasonry'
import { collegeGlazing } from './blocks/collegeGlazing'
import type { ShopOpening } from './blocks/shopBacking'
import type { Kit } from './kit'
import { millRoom } from './millRoom'
import { leafCard } from './plants'
import { windowGlass } from './wallPanel'

// The Mill, w136330946. Manske's 2017 Mill Lane view gives the sash
// positions and painted brick. Humphrey (2015) and Tilman2007 (2026)
// show the smaller Granta Place window and the painted roundel.
// See client/public/mill-lane/credits.html. Local +Z faces the street.
const white = '#fffaf1'
const black = 'enamel:#282829'
const tiles = 'agedClay:#624939'
const front = 0.113
const reveal = 0.091
const glass = front - reveal
const sides = [-1, 1]

const pane = 'plateGlass:#9badaf'

// Keep the eastern neighbour and the stand-alone shell opaque. MillLane
// paints both faces in the district, from the same datum as the building.
export const millShopOpenings: ShopOpening[] = [
  { from: [-72.54, 270.6], to: [-98.64, 277.88], span: [0.457, 0.962], head: 3.07, districtOnly: true },
  { from: [-98.64, 277.88], to: [-95.23, 288.52], span: [0.14, 0.806], head: 3.07, districtOnly: true },
]

function sash(k: Kit, o: Opening, seed: number, light: boolean, small = false) {
  const { x, sill, head, w } = o
  const y = (sill + head) / 2,
    h = head - sill,
    frame = light ? white : '#575657'
  if (light) {
    collegeGlazing(k, x, y, glass + 0.012, w, h, {
      style: 'sash',
      seed,
      curtain: small ? 'none' : seed % 3 ? 'open' : 'parted',
    })
  } else {
    panel(k, x, y, 0.046, w - 0.08, h - 0.081, pane)
    k.box(x, sill + 0.014, -0.121, w + 0.123, 0.059, 0.323, '#613e2c')
    for (const s of sides) k.box(x + (s * (w - 0.043)) / 2, y, -0.108, 0.05, h, 0.269, '#4e4137')
  }
  for (const s of sides) {
    const z = glass + (s > 0 ? 0.027 : 0.009) + (light ? 0 : 0.019)
    const mid = y + (s * (h - 0.08)) / 4
    k.box(x + (s * (w - 0.061)) / 2, y, glass + 0.031, 0.065, h, 0.074, frame)
    k.box(x, y + (s * (h - 0.069)) / 2, z + 0.013, w - 0.1, 0.071, 0.047, frame)
    if (!light) {
      const u = x + (s * (w - 0.12)) / 6
      k.box(u, y, 0.084, 0.029, h - 0.115, 0.025, '#686460')
      k.box(x, mid, 0.079, w - 0.111, 0.026, 0.03, frame)
      k.box(x + (s * (w - 0.038)) / 2, y, 0.103, 0.046, h, 0.043, '#45423f')
    } else if (small) panel(k, x, mid, z + 0.009, 0.028, h / 2, frame)
    else {
      for (const edge of sides) panel(k, x + (edge * (w - 0.12)) / 6, mid, z + 0.009, 0.024, h / 2, frame)
      panel(k, x, mid, z + 0.013, w - 0.11, 0.024, frame)
    }
  }
  k.box(x, y, light ? glass + 0.038 : 0.09, w - 0.101, 0.056, 0.064, frame)
  if (!light) {
    k.box(x, y + 0.024, 0.115, w - 0.118, 0.012, 0.025, '#75706b')
    k.box(x, sill + 0.052, 0.086, w - 0.091, 0.113, 0.073, frame)
  }
  k.box(x, sill - 0.032, 0.119, w + 0.148, 0.083, 0.191, black)
  if (light) {
    k.box(x, head + 0.059, front, w + 0.105, 0.12, 0.036, 'render:#e6ddcc')
    k.box(x, head + 0.119, front + 0.01, w + 0.14, 0.022, 0.051, white)
  }
}

// A sheltered lip under the gutter. Between the lights the ordinary
// pale render continues to within a handspan of the eaves. Directly
// behind each bracket the dark staining extends down the wall.
function eaves(k: Kit, a: number, b: number, lamps: number[], finish: string) {
  const marks = [a, ...lamps.flatMap((x) => [x - 0.43, x - 0.132, x + 0.091, x + 0.401]), b]
  const random = rng(136330946)
  const row = (x: number) => {
    const gap = Math.min(...lamps.map((u) => Math.abs(u - x)))
    const damp = Math.max(0, 1 - gap / 0.43)
    return [
      { y: 6.13, shade: 1 },
      { y: 6.358 - 0.177 * damp, shade: 0.965 - 0.486 * damp },
      { y: 6.558, shade: 0.464 + random(0.191) },
    ]
  }
  const point = (x: number, y: number): Point => [x, y, front]
  let last = row(a)
  for (let i = 1; i < marks.length; i++) {
    const l = marks[i - 1],
      r = marks[i],
      next = row(r)
    for (let j = 1; j < next.length; j++) {
      const p = last[j - 1],
        q = next[j - 1],
        s = next[j],
        t = last[j]
      k.tri(point(l, p.y), point(r, q.y), point(r, s.y), finish, undefined, [p.shade, q.shade, s.shade])
      k.tri(point(l, p.y), point(r, s.y), point(l, t.y), finish, undefined, [p.shade, s.shade, t.shade])
    }
    last = next
  }
}

// Manske's Mill Lane view shows paint loss in short patches beside
// the entrance and corner, and a small round fitting past the H plate.
function streetWear(k: Kit, w: number, lamps: number[]) {
  const random = rng(946)
  // Small flecks below each bracket disperse towards the clean plaster.
  for (const lamp of lamps) {
    for (let i = 0; i < 19; i++) {
      const x = lamp + random(0.5) - 0.25
      const y = 6.223 - random(0.54) * random(1)
      const r = 0.006 + random(0.018),
        z = front + 0.005
      k.tri([x - r, y, z], [x, y - r * 1.8, z], [x + r, y + r, z], i % 3 ? '#b1a697' : '#897e74')
    }
  }
  for (const u of [0.734, 0.806, 0.916, 0.938, 0.971]) {
    for (let i = 0; i < 13; i++) {
      const x = w * u + random(0.69) - 0.345
      const y = 0.397 - Math.floor(random(u < 0.83 ? 3 : 5)) * 0.074 + random(0.026)
      const dx = 0.013 + random(0.059),
        dy = 0.007 + random(0.019)
      const tint = i % 5 ? '#85725e' : '#b8a88d'
      k.tri([x - dx, y, 0.131], [x + dx, y - dy, 0.131], [x + dx * 0.63, y + dy, 0.131], tint)
    }
  }
  const x = w * 0.977
  k.cyl(x, 0.863, 0.128, 0.089, 0.101, 0.033, '#584a42', 12, Math.PI / 2)
  k.cyl(x, 0.863, 0.147, 0.056, 0.068, 0.017, 'metal:#8e7d68', 10, Math.PI / 2)
  k.box(x, 0.863, 0.16, 0.094, 0.021, 0.017, '#322b2a')
}

// Run a continuous course past the openings. Leave the existing pub
// doorway and raised thresholds to MillLane, including the two side doors.
export function millFront(k: Kit, w: number, north: boolean, door: Opening) {
  const wall = (a: number, b: number, low: number, high: number, tint: string, holes: Opening[]) => {
    const mid = (a + b) / 2
    const local = holes.map((o) => ({ ...o, x: o.x - mid }))
    k.at(mid, 0, front, 0, () => masonry(k, b - a, low, high, tint, local, '#d9cfbb'))
  }
  const windows = (bays: number[][]) => bays.map(([u, width, l, h]) => opening(w * u, width, l, h, reveal))
  const low = north
    ? windows([
        [0.485, 1.061, 0.85, 2.65],
        [0.638, 1.061, 0.95, 2.73],
        [0.765, 1.012, 1.02, 2.802],
        [0.926, 1.032, 1.108, 2.866],
      ])
    : windows([
        [0.215, 0.894, 0.98, 2.862],
        [0.71, 0.946, 0.926, 2.69],
      ])
  const high = north
    ? windows([
        [0.374, 1.13, 4.31, 6.107],
        [0.485, 1.121, 4.31, 6.092],
        [0.64, 1.103, 4.306, 6.022],
        [0.765, 1.107, 4.264, 5.978],
        [0.927, 1.089, 4.198, 5.865],
      ])
    : windows([
        [0.579, 0.986, 4.324, 6.125],
        [0.819, 0.649, 4.965, 5.937],
      ])
  const left = north ? 0.315 * w : -0.118,
    right = north ? w + 0.118 : w
  const doors = [door]
  if (north) {
    doors.push(opening(w * 0.363, 1.05, 0.61, 2.68, reveal), opening(w * 0.565, 1.05, 0.462, 2.598, reveal))
    // The pale return east of the drain is partly outside the photograph.
    // Carry on the narrow upper lights and tall lower panes visible at No. 13.
    const east = windows([
      [0.068, 1.03, 4.426, 6.212],
      [0.176, 1.042, 4.426, 6.212],
      [0.088, 1.033, 0.728, 3.407],
      [0.179, 1.031, 0.728, 3.412],
      [0.27, 1.024, 0.728, 3.421],
    ])
    wall(0, left, 0.43, 6.558, 'render:#d5d3cc', east)
    east.forEach((o, i) => sash(k, o, i + 31, true, i < 2))
  }
  const join = 3.27
  const lamps = (north ? [0.719, 0.839, 0.98] : [0.232, 0.456, 0.849]).map((u) => u * w)
  const finish = north ? 'render:#faf4e9' : 'paintedStock:#fcf8ed'
  wall(left, right, 0.43, join, 'paintedStock:#e4ded1', [...low, ...doors])
  wall(left, right, join, 6.13, finish, high)
  const mid = (left + right) / 2
  k.at(mid, 0, 0, 0, () => {
    eaves(
      k,
      left - mid,
      right - mid,
      lamps.map((x) => x - mid),
      finish
    )
  })
  // Give the exterior masonry a plaster face and deep reveals inside.
  // The wall across the corner follows Granta Place's slightly oblique plan.
  const start = north ? w * 0.457 : 0.21
  const end = north ? w - 0.21 : 10.81
  const centre = (start + end) / 2
  const openings = [...low, ...doors]
    .filter((o) => o.x > start)
    .map((o) => ({
      ...o,
      x: centre - o.x,
      sill: o === door ? 0.275 : o.sill,
      depth: 0.248,
    }))
  k.at(centre, 0, -0.224, Math.PI, () =>
    masonry(k, end - start, 0.275, 3.18, 'render:#d6bd9c', openings, '#8c755f')
  )
  if (north) k.at(door.x, 0.275, 0, 0, () => millRoom(k))
  low.forEach((o, i) => sash(k, o, i, false))
  high.forEach((o, i) => sash(k, o, i + 3, true, o.w < 0.8))

  // Small wall lights and cable below the gutter. The visible fittings
  // provide the scale on the otherwise bare wall between the upper sashes.
  k.rod(left, 6.406, 0.138, right, 6.406, 0.138, 0.012, black, 6)
  for (const x of lamps) {
    k.rod(x, 6.41, 0.138, x, 6.244, 0.338, 0.019, black, 6)
    k.box(x, 6.238, 0.361, 0.297, 0.103, 0.226, black, -0.36)
    k.box(x, 6.177, 0.367, 0.24, 0.024, 0.166, '!#eadac1', -0.36)
  }
  if (north) {
    streetWear(k, w, lamps)
    k.rod(w * 0.718, 6.406, 0.131, w * 0.716, 3.118, 0.131, 0.009, '#726554', 6)
    k.rod(w * 0.716, 3.118, 0.131, w * 0.711, 0.442, 0.131, 0.01, '#806b55', 6)
    // Unlettered square light and its conduit beside the middle sash.
    const lamp = w * 0.6
    k.box(lamp, 5.415, 0.179, 0.343, 0.355, 0.204, black)
    k.box(lamp, 5.415, 0.276, 0.291, 0.29, 0.045, '#d4cfbd')
    k.box(lamp, 5.58, 0.23, 0.362, 0.032, 0.172, '#4f4b44')
    k.rod(lamp, 5.58, 0.144, lamp, 6.406, 0.144, 0.008, '#706b5d', 6)
    k.box(w * 0.684, 2.477, 0.13, 0.377, 0.44, 0.053, '#efeadd')
    for (let i = 0; i < 7; i++) panel(k, w * 0.684, 2.33 + i * 0.047, 0.161, 0.291, 0.037, '#514f45')
    k.box(w * 0.948, 0.86, 0.128, 0.164, 0.218, 0.031, '#daba51')
    k.sign(w * 0.948, 0.86, 0.149, 0.14, 0.188, 'H', 'transparent', '#22211c', 0, { border: false })
  } else {
    k.box(w * 0.568, 3.236, 0.155, 2.113, 0.677, 0.111, black)
    k.sign(w * 0.568, 3.236, 0.221, 1.918, 0.469, 'THE MILL', 'transparent', white, 0, {
      weight: 400,
      border: false,
      tracking: 0.064,
    })
    k.at(w * 0.253, 5.11, front, 0, () => roundel(k))
  }
}

// Large, faded wall painting. The smaller words are illegible in both views.
function roundel(k: Kit) {
  const ink = '#847e72'
  for (let i = 0; i < 32; i++) {
    const a = (Math.PI * i) / 16,
      b = (Math.PI * (i + 1)) / 16
    stroke(k, 0.4 * Math.cos(a), 0.4 * Math.sin(a), 0.4 * Math.cos(b), 0.4 * Math.sin(b), 0.008, 0.021, ink)
  }
  for (const s of sides) {
    for (const y of [-0.175, -0.129, 0.133, 0.176]) panel(k, s * 0.817, y, 0.008, 0.81, 0.016, ink)
    for (const d of sides) {
      stroke(k, s * 1.22, d * 0.178, s * 1.279, 0, 0.008, 0.017, ink)
      stroke(k, s * 0.414, d * 0.24, s * 0.546, d * 0.323, 0.008, 0.021, ink)
      stroke(k, s * 0.546, d * 0.323, s * 0.663, d * 0.261, 0.008, 0.021, ink)
    }
    stroke(k, 0, 0.67, s * 0.51, 0.6, 0.008, 0.021, ink)
    stroke(k, s * 0.51, 0.6, s * 0.863, 0.454, 0.008, 0.021, ink)
  }
  k.sign(0, 0.177, 0.011, 0.265, 0.136, 'THE', 'transparent', ink, 0, { border: false })
  k.sign(0, -0.02, 0.011, 0.644, 0.275, 'MILL', 'transparent', ink, 0, { border: false, weight: 400 })
}

// The 2015 view looks square onto the hanging sign. Keep the stepped
// border, fine circle and two scales of type visible from either end.
export function millBoard(k: Kit) {
  const pale = '#e6e2cf'
  k.rod(-0.82, 0.799, 0, 0.59, 0.799, 0, 0.023, black)
  k.rod(-0.8, 1.048, 0, 0.24, 0.799, 0, 0.021, black)
  k.box(0, 0, 0, 0.839, 1.436, 0.06, black)
  for (const s of sides) {
    k.box(s * 0.247, 0.748, 0, 0.031, 0.108, 0.033, black)
    k.rod(0.569, 0.779, 0, -0.095, 0.73, s * 0.391, 0.017, black, 6)
    k.box(-0.095, 0.707, s * 0.391, 0.228, 0.082, 0.112, '#554e44', s * 0.67)
    k.at(0, 0, s * 0.033, s === 1 ? 0 : Math.PI, () => {
      panel(k, 0, 0, 0.002, 0.773, 1.343, '#283537')
      for (const edge of sides) {
        panel(k, edge * 0.369, 0, 0.006, 0.013, 1.286, pale)
        panel(k, 0, edge * 0.637, 0.006, 0.742, 0.012, pale)
        panel(k, 0, edge * 0.489, 0.006, 0.407, 0.023, pale)
      }
      for (let i = 0; i < 28; i++) {
        const a = (i * Math.PI) / 14,
          b = ((i + 1) * Math.PI) / 14
        const r = 0.319
        stroke(k, Math.cos(a) * r, Math.sin(a) * r, Math.cos(b) * r, Math.sin(b) * r, 0.007, 0.022, pale)
      }
      k.sign(0, 0.141, 0.009, 0.216, 0.089, 'THE', 'transparent', pale, 0, { border: false })
      k.sign(0, 0, 0.009, 0.552, 0.17, 'MILL', 'transparent', pale, 0, { border: false, height: 0.9 })
    })
  }
}

// Horizontal sash lights over a low panel. The two doors east
// of the entrance are left plain, with no assumed use or lettering.
export function millDoor(k: Kit, x: number, w: number, base: number, head: number, glazed = true) {
  const h = head - base
  const a = base + h * 0.33,
    b = head - 0.428
  const lower = glazed ? a : head
  k.box(x, (base + lower) / 2, 0.029, w, lower - base, 0.039, '#464442')
  for (const s of sides) {
    panel(k, x + s * w * 0.215, base + h * 0.145, 0.053, w * 0.36, h * 0.204, '#302f31')
    k.box(x + s * w * 0.215, base + h * 0.252, 0.064, w * 0.37, 0.022, 0.03, '#605c54')
    if (!glazed) panel(k, x + s * w * 0.215, base + h * 0.634, 0.053, w * 0.36, h * 0.632, '#373636')
  }
  if (!glazed) {
    k.box(x, base + 0.94, 0.065, 0.264, 0.044, 0.044, 'metal:#877252')
    return
  }
  for (const s of sides) {
    k.box(x + s * (w / 2 - 0.056), (a + b) / 2, 0.029, 0.113, b - a, 0.062, '#464442')
    k.box(x + s * (w / 2 - 0.022), head - 0.153, 0.029, 0.045, 0.307, 0.063, '#393638')
    k.box(x + s * (w / 2 - 0.014), (head + base) / 2, -0.106, 0.033, h, 0.231, '#554436')
  }
  k.box(x, b + 0.061, 0.028, w, 0.122, 0.065, '#464442')
  k.box(x, head - 0.018, 0.032, w, 0.038, 0.068, '#343033')
  k.box(x, a - 0.021, 0.032, w, 0.059, 0.069, '#655746')
  k.rod(x - w / 2 + 0.103, 1.21, -0.035, x - w / 2 + 0.103, 1.44, -0.035, 0.019, 'metal:#b68953')
  panel(k, x, head - 0.154, 0.035, w - 0.088, 0.305, pane)
  panel(k, x, (a + b) / 2, 0.044, w - 0.225, b - a, pane)
  for (const s of sides) k.box(x + s * w * 0.131, (a + b) / 2, 0.053, 0.023, b - a, 0.055, '#645e54')
  for (let i = 1; i < 4; i++) k.box(x, a + ((b - a) * i) / 4, 0.053, w - 0.212, 0.022, 0.059, '#645e54')
}

// Cup petals towards the viewer along a short trumpet. The shaded throat
// ties each bloom into its clump. Five facets replace a capped cylinder.
function bloom(k: Kit, x: number, y: number, z: number, size: number, turn: number, tint: string) {
  const base: Point = [x, y + size * 0.26, z - size * 1.13]
  const lip = (i: number): Point => {
    const a = turn + (i * Math.PI * 2) / 5
    return [x + size * Math.cos(a), y + size * Math.sin(a), z + size * 0.33 * Math.sin(a - turn)]
  }
  let p = lip(0)
  for (let i = 1; i <= 5; i++) {
    const q = lip(i)
    k.tri(base, p, q, tint, undefined, [0.59, 1.12, 1.12])
    p = q
  }
}

// The September troughs are almost hidden under overlapping cascades.
// Let the length of each trailing branch vary independently of the flowers.
export function flowerBox(k: Kit, left: number, right: number) {
  const span = right - left,
    n = Math.ceil(span / 0.153),
    rand = rng(Math.round(left * 1049))
  const colours = ['#fa297f', '#ff77b1', '#e93290', '#a33978', '#fff6ec', '#ef2240', '#de488f']
  const leaves = ['#6e843b', '#8b9554', '#606d3a', '#678448']
  k.box((left + right) / 2, 3.24, 0.263, span, 0.271, 0.32, black)
  k.box((left + right) / 2, 3.352, 0.268, span + 0.035, 0.072, 0.377, '#514839')
  for (let i = 0; i < n; i++) {
    const u = left + ((i + 0.5) * span) / n
    const y = 3.286 + Math.sin(4 * u) * 0.067 + Math.cos(8.2 * u) * 0.042
    const z = 0.388 + 0.046 * Math.cos(u * 5.7)
    const r = 0.423 + 0.059 * Math.sin(i + 0.5) + 0.05 * Math.sin(u * 5.4)
    k.cyl(u, y, z, r, r * 0.62, 0.422, 'foliage:#7f9a57', 7, Math.PI / 2, i)
    const drop = 0.513 + 0.136 * Math.sin(u * 6) + rand(0.127)
    for (let j = 0; j < 10; j++) {
      const x = u + rand(0.292) - 0.146
      const rise = j < 4 ? 0.86 * r + rand(0.162) : -drop + rand(0.215)
      const lean = rand(0.42) - 0.21,
        spread = Math.sign(rise) * 0.116
      leafCard(
        k,
        (a, v) => [x + lean * v + a * spread, y + v * rise, z + 0.188 + v * 0.057 + a * lean * 0.3],
        leaves[(i + j) % leaves.length],
        [0.65, 1.16]
      )
    }
    for (let j = 0; j < 18; j++) {
      const t = rand(2) - 1
      const shade = Math.floor(u * 2.85) + Math.floor(rand(3))
      const tone = colours[(shade + colours.length) % colours.length]
      const x = u + rand(0.323) - 0.161
      // Most flower heads emerge just beyond the sprays. Tuck the lowest
      // ones in towards the trailing stems, clear of the doorway fascia.
      const reach = z + 0.269 + rand(0.046) - t * t * 0.028
      bloom(k, x, y + t * r * 1.13, reach, 0.019 + rand(0.028), rand(6.28), tone)
    }
  }
}

// Join the two tile pitches at the mitre of the mapped corner. The
// metre grid falls almost flat at both eaves. Retain its 6.6 m and
// 8.8 m datums and close the inferred ridge back into the survey mesh.
function pitch(k: Kit, w: number, north: boolean) {
  const edge = 0.11,
    run = 2.65,
    along = Math.hypot(2.2, run + edge)
  const mitre = 1.039
  const x0 = north ? 0 : -edge * mitre,
    x1 = north ? w + edge * mitre : w,
    r0 = north ? 0 : run * mitre,
    r1 = north ? w - run * mitre : w
  const a: Point = [x0, 6.6, edge],
    b: Point = [x1, 6.6, edge],
    c: Point = [r1, 8.8, -run],
    d: Point = [r0, 8.8, -run]
  const slope = (l: Point, r: Point, p: Point, q: Point, v: number) => {
    k.tri(l, r, p, tiles, [
      [l[0], 0],
      [r[0], 0],
      [p[0], v],
    ])
    k.tri(l, p, q, tiles, [
      [l[0], 0],
      [p[0], v],
      [q[0], v],
    ])
  }
  slope(a, b, c, d, along)
  const l: Point = [north ? 0 : 4.45, 6.6, -4.27],
    r: Point = [north ? w - 4.45 : w, 6.6, -4.27]
  slope(d, c, r, l, Math.hypot(2.2, 4.27 - run))
  k.rod(...d, ...c, 0.058, '#744e41', 8)
  if (north) {
    k.tri(a, d, l, tiles, [
      [0, 0],
      [run, 2.2],
      [4.27, 0],
    ])
    k.rod(...b, ...c, 0.064, '#705143', 8)
  } else
    k.tri(b, r, c, tiles, [
      [0, 0],
      [4.27, 0],
      [run, 2.2],
    ])
}

function dormer(k: Kit) {
  // Short white paired casement, triangular front and painted bargeboards.
  k.box(0, 7.424, -1.204, 1.187, 1.109, 1.635, tiles)
  k.box(0, 7.492, -0.373, 1.184, 1.029, 0.094, white)
  k.tri([-0.612, 7.996, -0.332], [0.612, 7.996, -0.332], [0, 8.551, -0.332], 'render:#f9f5eb')
  for (const s of sides) {
    const x = s * 0.247
    windowGlass(k, x, 7.49, -0.311, 0.473, 0.86, 0, false, 'glass:#6c7d8a')
    for (const d of sides) k.box(x + d * 0.221, 7.49, -0.289, 0.036, 0.891, 0.052, white)
    k.box(x, 7.49, -0.284, 0.441, 0.021, 0.033, white)
    k.box(0, 7.49 + s * 0.45, -0.288, 1.071, 0.064, 0.093, white)
    k.box(s * 0.343, 8.258, -1.367, 0.972, 0.102, 2.22, tiles, 0, 0, -s * 0.731)
    k.box(s * 0.331, 8.169, -0.285, 0.936, 0.088, 0.084, white, 0, 0, -s * 0.731)
  }
  k.box(0, 7.003, -0.342, 1.237, 0.089, 0.236, white)
  k.box(0, 6.946, -0.357, 1.27, 0.041, 0.281, 'metal:#857e74')
}

export function millRoof(k: Kit, w: number, north: boolean) {
  pitch(k, w, north)
  for (const u of north ? [0.389, 0.631, 0.772] : [0.226]) k.at(w * u, 0, 0, 0, () => dormer(k))
}
