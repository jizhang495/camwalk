import type { Kit } from '../kit'
import { plate, reveal, ribbon, type Pt } from '../regional/bodleyMasonry'
import { windowGlass } from '../wallPanel'
import { panel, sheet, stroke } from './botolphMasonry'
import type { Elevation } from './types'

// N Chadwick, 28 July 2023, https://www.geograph.org.uk/photo/7857163.
// The basement at the east end is about a metre below pavement level.
// Heights here are above the existing foundation, including the roof cap.
const stone = 'portland:#e4ded7'
const dress = 'portland:#efe9de'
const plinth = 'portland:#cec5b7'
const worn = 'portland:#ada396'
const joint = '#625950'
const iron = 'metal:#333336'
const depth = 0.208
const rect = (l: number, r: number, b: number, t: number): Pt[] => [
  [l, b],
  [r, b],
  [r, t],
  [l, t],
]

// The dressing and each projecting bed meet on the angle bisectors.
// These slopes are tan(half the turn) at survey corners p30, p29 and p28.
type Edge = { w: number; left: number; right: number }
const inset = -1.95126,
  corner = 0.31008,
  turn = 0.58696
function band(k: Kit, e: Edge, b: number, t: number, z: number, finish: string, back = depth) {
  const l = -e.left * z,
    r = e.w + e.right * z
  const u = -e.left * back,
    v = e.w + e.right * back
  panel(k, (l + r) / 2, (b + t) / 2, z, r - l, t - b, finish)
  sheet(k, [l, t, z], [r, t, z], [v, t, back], [u, t, back], finish)
  sheet(k, [r, b, z], [l, b, z], [u, b, back], [v, b, back], finish, 0.8, 0.62)
  if (!e.left) sheet(k, [l, b, back], [l, b, z], [l, t, z], [l, t, back], finish)
  if (!e.right) sheet(k, [r, b, z], [r, b, back], [r, t, back], [r, t, z], finish)
}

// Both storeys have a central stone mullion. Above the blank spandrel
// the deeper lights have two transoms. Divide the glazing behind them.
function light(k: Kit, x: number, floor: number, seed: number, blind?: string, flush = false) {
  const [b, t, width] = [
    [3.45, 5.8, 1.26],
    [7.39, 11.07, 1.31],
    [13.58, 14.44, 1.39],
  ][floor]
  const rails = [[4.81], [8.77, 9.91], []][floor]
  const h = t - b,
    mid = (t + b) / 2
  const hole = rect(x - width / 2, x + width / 2, b, t)
  reveal(k, hole, hole, depth, depth - 0.032, plinth, 0.48)
  const glass = ['glass:#606d74', 'glass:#616772', 'glass:#788890', 'glass:#566467', 'glass:#505a68']
  for (const side of [-1, 1]) {
    const u = x + (side * width) / 4
    // Pale blinds behind the lowest panes stop at the stone transom.
    // Keep the dark upper lights clear and let their reflections move.
    const colour = glass[(seed + (side === 1 && seed % 3 === 1 ? 1 : 0)) % glass.length]
    const start = blind ? rails[0] : b
    if (blind) panel(k, u, (b + start) / 2, 0.032, width / 2, start - b, blind, side < 0 ? 0.97 : 0.82, 0.47)
    windowGlass(k, u, (start + t) / 2, 0.032, width / 2, t - start, seed, floor === 0, colour)
    panel(k, u, mid, 0.048, 0.014, h, iron)
    const divs = [b, ...rails, t]
    for (let i = 1; i < divs.length; i++) {
      const n = Math.round((divs[i] - divs[i - 1]) / 0.38)
      for (let j = 1; j < n; j++) {
        const y = divs[i - 1] + ((divs[i] - divs[i - 1]) * j) / n
        panel(k, u, y, 0.054, width / 2, 0.014, iron)
      }
    }
    panel(k, x + side * (width / 2 - 0.019), mid, 0.059, 0.038, h, iron)
    panel(k, x, mid + side * (h / 2 - 0.018), 0.063, width, 0.036, iron)
  }
  k.box(x, mid, 0.116, 0.123, h, 0.18, dress)
  for (const y of rails) k.box(x, y, 0.111, width, 0.133, 0.17, dress)
  if (!flush) {
    k.box(x, b - 0.064, 0.219, width + 0.185, 0.128, 0.231, worn)
    k.box(x, b - 0.152, 0.211, width + 0.108, 0.048, 0.155, plinth)
  }
  return hole
}

function grille(k: Kit, x: number) {
  const hole = rect(x - 0.358, x + 0.358, 0.88, 1.99)
  reveal(k, hole, hole, depth, depth - 0.026, worn, 0.4)
  panel(k, x, 1.435, 0.026, 0.716, 1.11, '#151619')
  for (const dx of [-0.23, -0.08, 0.08, 0.23]) k.rod(x + dx, 0.89, 0.166, x + dx, 1.99, 0.101, 0.023, iron, 5)
  k.box(x, 1.45, 0.134, 0.716, 0.035, 0.044, iron)
  return hole
}

// Crown of the splayed bay. Estimate the outline and raised scrolls only.
// The devices on the stone shield are indistinct in the street photograph.
function cartouche(k: Kit, x: number) {
  const cap: Pt[] = Array.from({ length: 13 }, (_, i) => {
    const a = (Math.PI * i) / 12
    return [x - 0.97 * Math.cos(a), 14.93 + 0.56 * Math.sin(a)]
  })
  plate(k, cap, [], depth + 0.012, stone)
  ribbon(k, cap, 0.088, -0.03, 0.31, worn)
  const shield: Pt[] = [
    [x - 0.48, 14.64],
    [x - 0.39, 13.88],
    [x, 13.65],
    [x + 0.39, 13.88],
    [x + 0.48, 14.64],
  ]
  plate(k, shield, [], 0.323, dress)
  ribbon(k, [...shield, shield[0]], 0.076, 0.179, 0.36, worn)
  for (const s of [-1, 1]) {
    const u = x + s * 0.54
    ribbon(
      k,
      [
        [x, 14.73],
        [u, 14.81],
        [u + s * 0.16, 14.38],
        [u, 14.11],
        [u + s * 0.09, 13.76],
        [x, 13.53],
      ],
      0.087,
      0.177,
      0.335,
      plinth
    )
    for (const y of [13.82, 14.62]) k.cyl(u, y, 0.314, 0.11, 0.115, 0.112, dress, 8, Math.PI / 2)
  }
  k.box(x, 13.494, 0.29, 1.453, 0.106, 0.235, worn)
}

function cornice(k: Kit, e: Edge, h: number) {
  band(k, e, 11.09, 11.27, 0.294, dress)
  band(k, e, 11.32, 11.44, 0.254, plinth)
  band(k, e, 11.64, 11.73, 0.303, worn)
  band(k, e, 12.06, 12.18, 0.33, plinth)
  const count = Math.round(e.w / 0.414)
  for (let i = 0; i < count; i++) {
    const x = ((i + 0.5) * e.w) / count
    if (x < -e.left * 0.57 + 0.095 || x > e.w + e.right * 0.57 - 0.095) continue
    k.box(x, 12.357, 0.335, 0.151, 0.232, 0.274, worn)
  }
  band(k, e, 12.47, 12.65, 0.599, worn)
  band(k, e, 12.69, 12.84, 0.639, dress)
  band(k, e, 12.85, 12.93, 0.655, '#605b57')
  band(k, e, h - 0.07, h + 0.038, 0.263, '#56534f', 0)
}

// A cut bed has a shallow weathering and a dark undercut. Run it right
// round the corner with its two mitres, stopping only at the reveal.
function beds(k: Kit, e: Edge, a: number, b: number, bottom: number, top: number, count: number) {
  const d = depth - 0.024
  const l = a === -e.left * depth ? -e.left * d : a
  const r = b === e.w + e.right * depth ? e.w + e.right * d : b
  const pitch = (top - bottom) / count
  for (let i = 1; i <= count; i++) {
    const y = bottom + i * pitch
    panel(k, (a + b) / 2, y - (pitch + 0.033) / 2, depth, b - a, pitch - 0.033, stone)
    sheet(
      k,
      [a, y - 0.033, depth],
      [b, y - 0.033, depth],
      [r, y - 0.012, d],
      [l, y - 0.012, d],
      worn,
      0.92,
      0.29
    )
    sheet(k, [l, y - 0.012, d], [r, y - 0.012, d], [b, y, depth], [a, y, depth], joint)
  }
}

// A continuous head runs over both splayed keystones. Only one short
// horizontal joint meets the sloping sides in each intervening pier.
function lintels(k: Kit, xs: number[], l: number, r: number) {
  for (const x of xs) {
    for (const n of [-1, 0, 1]) {
      const a = (2 * n - 1) / 3,
        b = (2 * n + 1) / 3
      sheet(
        k,
        [x + 0.63 * a, 5.8, depth],
        [x + 0.63 * b, 5.8, depth],
        [x + 0.87 * b, 6.38, depth],
        [x + 0.87 * a, 6.38, depth],
        n ? stone : dress,
        n ? 0.82 : 0.93,
        1
      )
    }
    for (const n of [-1, -1 / 3, 1 / 3, 1])
      stroke(k, x + n * 0.63, 5.8, x + n * 0.87, 6.38, depth + 0.008, 0.02, joint)
  }
  for (let i = 0; i <= xs.length; i++) {
    const a = i ? xs[i - 1] + 0.63 : l,
      b = i < xs.length ? xs[i] - 0.63 : r
    const u = i ? a + 0.24 : l,
      v = i < xs.length ? b - 0.24 : r
    sheet(k, [a, 5.8, depth], [b, 5.8, depth], [v, 6.38, depth], [u, 6.38, depth], stone)
    panel(k, (a + b + u + v) / 4, 6.09, depth + 0.009, (b - a + v - u) / 2, 0.024, joint)
  }
  panel(k, (l + r) / 2, 6.38, depth + 0.008, r - l, 0.028, joint)
}

// The splay has two carved stops at pavement level and a small dark
// roundel below the first pier. The inscription cannot be resolved.
function stops(k: Kit, w: number) {
  for (const s of [1, -1]) {
    const x = s > 0 ? 0.19 : w - 0.19
    const curl: Pt[] = Array.from({ length: 12 }, (_, j) => {
      const t = (j / 11) * 2.35 * Math.PI,
        radius = 0.211 - j * 0.016
      return [x - s * radius * Math.cos(t), 1.395 - radius * Math.sin(t)]
    })
    ribbon(k, [[x + s * 0.094, 2.735], ...curl], 0.061, depth - 0.016, 0.287, plinth)
  }
  k.cyl(0.174, 3.265, 0.231, 0.117, 0.126, 0.061, 'metal:#544939', 12, Math.PI / 2)
  const joints = [
    [0.68, 2.13, 3.861],
    [0.53, 1.994, 2.762, 4.135],
    [0.981, 2.017, 3.32, 4.66],
  ]
  for (const [i, row] of joints.entries())
    for (const x of row) panel(k, x, 2.17 + i * 0.356, depth + 0.006, 0.018, 0.331, '#74685d')
}

function face(k: Kit, e: Edge, xs: number[], h: number, angle: boolean) {
  const l = -e.left * depth,
    r = e.w + e.right * depth
  const vents: Pt[][] = []
  if (angle) {
    for (const x of xs) {
      vents.push(grille(k, x))
      for (const n of [-1, -0.34, 0.34, 1])
        stroke(k, x + n * 0.358, 1.99, x + n * 0.49, 2.35, 0.221, 0.02, joint)
    }
    stops(k, e.w)
    cartouche(k, e.w / 2)
  }
  plate(k, rect(l, r, 0, 3.06), vents, depth, plinth)
  if (!e.left) sheet(k, [0, 0, 0], [0, 0, depth], [0, h, depth], [0, h, 0], plinth)
  if (!e.right) sheet(k, [r, 0, depth], [r, 0, 0], [r, h, 0], [r, h, depth], plinth)
  const seam = (a: number, b: number, y: number) =>
    panel(k, (a + b) / 2, y, depth + 0.009, b - a, 0.036, joint, 1.42, 0.58)
  for (const y of [1.565, 1.991, 2.35, 2.713, 3.06]) {
    if (angle && y < 1.99) {
      seam(l, xs[0] - 0.358, y)
      seam(xs[0] + 0.358, xs[1] - 0.358, y)
      seam(xs[1] + 0.358, r, y)
    } else seam(l, r, y)
  }

  const blinds = ['glass:#606b71', 'glass:#899999', 'glass:#798785', 'glass:#9ca7a4', 'glass:#bdc4c5']
  for (const [i, x] of xs.entries()) {
    const lower = xs.length === 5 ? blinds[i] : angle && !i ? 'glass:#838b89' : undefined
    light(k, x, 0, i, lower)
    light(k, x, 1, i + 4, undefined, xs.length === 5)
    panel(k, x, 3.255, depth, 1.26, 0.39, stone)
    if (!angle) panel(k, x, 6.09, depth, 1.26, 0.58, stone)
    panel(k, x, 7.025, depth, 1.31, 0.73, stone)
  }
  if (angle) lintels(k, xs, l, r)
  for (let i = 0; i <= xs.length; i++) {
    const a = i ? xs[i - 1] + 0.63 : l,
      b = i < xs.length ? xs[i] - 0.63 : r
    beds(k, e, a, b, 3.06, 5.8, 10)
    if (!angle) beds(k, e, a, b, 5.8, 6.38, 2)
    const u = i ? a + 0.025 : a,
      v = i < xs.length ? b - 0.025 : b
    if (!angle) beds(k, e, u, v, 6.38, 6.66, 1)
    beds(k, e, u, v, 6.66, 11.07, 16)
  }
  if (angle) beds(k, e, l, r, 6.38, 6.66, 1)
  else for (const x of xs) panel(k, x, 6.52, depth, 1.31, 0.28, stone)
  const attic = angle ? [] : xs.slice(0, 4).map((x, i) => light(k, x, 2, 10 + i))
  plate(k, rect(l, r, 11.07, h), attic, depth, stone)
  cornice(k, e, h)
}

function pipe(k: Kit, x: number, top: number) {
  k.cyl(x, (top + 0.5) / 2, 0.296, 0.056, 0.061, top - 0.5, 'metal:#686a6c', 8)
  for (let y = 1.44; y < top; y += 2.28) k.box(x, y, 0.272, 0.209, 0.051, 0.187, iron)
}

function shaft(k: Kit) {
  k.box(0.31, 6.297, 0.357, 0.924, 0.433, 0.625, worn)
  k.box(0.31, 6.609, 0.41, 1.021, 0.192, 0.843, plinth)
  k.cyl(0.31, 6.837, 0.471, 0.287, 0.389, 0.265, plinth, 12)
  k.cyl(0.31, 8.822, 0.471, 0.213, 0.263, 3.71, dress, 12)
  k.cyl(0.31, 10.827, 0.471, 0.392, 0.241, 0.313, plinth, 12)
  k.box(0.31, 11.051, 0.41, 0.925, 0.141, 0.883, stone)
}

// Start at the original mapped corners. The covered-drive shell omits
// four points at the far end, so its wall indices differ from the survey.
export function zoologyEast(k: Kit, { a, w, h }: Elevation) {
  const x = a[0]
  if (x !== 257.44 && x !== 254.91 && x !== 267.27 && x !== 271.9) return false
  k.at(-w / 2, 0, 0, 0, () => {
    if (x === 257.44) {
      face(k, { w, left: 0, right: inset }, [], h, false)
    } else if (x === 254.91) {
      face(k, { w, left: inset, right: corner }, [1.64, 4.01, 6.35, 8.68, 11], h, false)
      pipe(k, 2.82, 11.83)
      pipe(k, 7.506, h + 0.29)
    } else if (x === 267.27) {
      face(k, { w, left: corner, right: turn }, [1.29, 3.43], h, true)
    } else {
      // The short Corn Exchange Street return retains two bays. Only
      // the shaft and its stepped foot are visible from Downing Street.
      face(k, { w, left: turn, right: 0 }, [1.563, 4.061], h, false)
      shaft(k)
    }
  })
  return true
}
