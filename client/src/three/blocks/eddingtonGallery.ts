import type { Kit } from '../kit'
import { panel, reveal, shelf, wall } from '../regional/eddingtonElevations'
import { windowGlass } from '../wallPanel'

// Lot M3. The terrace widths, alternating pier positions and window
// groupings follow Hill's January 2026 plans and illustrated elevations.
// https://theicon-eddington.co.uk/wp-content/uploads/The-Icon-Brochure-LR-2-2-26.pdf
export const buff = 'stock:#f1ffff:#d7dddf:0.23',
  chalk = 'paintedStock:#ede9de',
  frame = 'metal:#463d36'
export const floor = 3.17,
  ground = 1.33,
  deck = ground + 3 * floor,
  top = deck + 2 * floor + 1.01
const glass = ['glass:#455260', 'glass:#52606a', 'glass:#3d4954', 'glass:#756c62', 'glass:#4c5356']

// Slim opening light beside a fixed pane, three leaves to a terrace or
// a single stair light with its transom below centre. The liner wraps
// continuously around all four edges.
export function light(
  k: Kit,
  x: number,
  b: number,
  w: number,
  h: number,
  panes: number,
  z = 0,
  depth = 0.122,
  sky?: string
) {
  const y = b + h / 2,
    seed = Math.round(7 * Math.abs(x) + 3 * y)
  panel(k, x, y, z + 0.019, w, h, frame)
  if (sky) windowGlass(k, x, y, z + 0.039, w - 0.118, h - 0.11, 0, false, sky)
  else panel(k, x, y, z + 0.039, w - 0.118, h - 0.11, glass[seed % glass.length])
  reveal(k, x, y, w, h, z + 0.016, z + depth, '#786756')
  shelf(k, x, b + 0.016, w + 0.052, z + 0.021, z + depth + 0.031, frame)
  if (panes === 1) {
    if (h > 1.52) panel(k, x, b + 0.79, z + 0.061, w - 0.109, 0.062, frame)
  } else if (panes === 2) {
    const side = seed % 2 ? 1 : -1
    panel(k, x + side * w * 0.229, y, z + 0.061, 0.065, h - 0.105, frame)
    panel(k, x + side * w * 0.355, b + 0.86, z + 0.064, w * 0.24, 0.063, frame)
  } else {
    for (const side of [-1, 1]) panel(k, x + (side * w) / 6, y, z + 0.063, 0.064, h - 0.104, frame)
    if (seed % 3 === 1) panel(k, x, b + 0.795, z + 0.074, w - 0.112, 0.056, frame)
  }
}

// The narrow opening lights face the notch on both stacks. Only these
// casements have a transom. The fixed pane reflects the sky in one piece.
export function southLight(k: Kit, x: number, b: number, side: -1 | 1) {
  const w = 2.68,
    h = 2.36,
    y = b + h / 2
  const high = b > ground + 2 * floor
  const opening = side > 0 ? 'glass:#8bc8fc' : 'glass:#accfdf'
  const fixed = side > 0 ? 'glass:#7bc6ff' : 'glass:#a2cff0'
  const head = side > 0 && b > deck + floor ? 'glass:#e5dbcf' : opening
  const outside = x + side * 0.85
  panel(k, x, y, 0.016, w, h, 'metal:#252830')
  windowGlass(k, x - side * 0.45, y, 0.031, 1.65, h - 0.14, 0, !high, high ? fixed : 'glass:#365663')
  windowGlass(k, outside, b + 0.46, 0.031, 0.84, 0.78, 0, !high, high ? opening : 'glass:#3f6170')
  windowGlass(k, outside, b + 1.61, 0.031, 0.84, 1.36, 0, !high, high ? head : 'glass:#506972')
  reveal(k, x, y, w, h, 0.014, 0.143, 'metal:#373634')
  // The bright inner bead stops short of the dark outer reveal.
  for (const s of [-1, 1]) {
    panel(k, x + s * (w / 2 - 0.072), y, 0.047, 0.034, h - 0.108, 'metal:#e5e7e6')
    panel(k, x, y + s * (h / 2 - 0.072), 0.047, w - 0.178, 0.036, 'metal:#e5e7e6')
  }
  k.box(x + side * 0.4, y, 0.065, 0.071, h, 0.071, frame)
  k.box(outside, b + 0.89, 0.066, 0.86, 0.078, 0.073, frame)
  k.box(x, b - 0.012, 0.084, w + 0.072, 0.065, 0.19, 'metal:#a6a8a3')
}

export function rail(k: Kit, x: number, b: number, w: number, z: number) {
  const n = Math.round(w / 0.186)
  for (const y of [b + 0.058, b + 1.022]) panel(k, x, y, z, w, 0.05, frame)
  for (let i = 0; i <= n; i++) panel(k, x + (i / n - 0.5) * w, b + 0.538, z - 0.009, 0.025, 0.96, frame)
}

// Deep, sheltered openings alternating with solid parapets and smaller
// lights. The rail remains at the outer face where the doors sit back.
function loggia(k: Kit, x: number, b: number, w: number, half: boolean) {
  const h = half ? 1.82 : 2.47,
    bottom = b + 2.53 - h,
    front = half ? 0.51 : 0.92
  light(k, x, bottom, w, h, 3, 0, 0.13)
  reveal(k, x, bottom + h / 2, w + 0.025, h + 0.03, 0.129, front, 'stock:#c8cfd7:#b9b7b4:0.32')
  k.box(x, bottom - 0.049, front / 2, w + 0.29, 0.119, front + 0.06, half ? buff : frame)
  k.box(x, b + 2.61, front / 2, w + 0.29, 0.14, front + 0.06, buff)
  for (const side of [-1, 1])
    k.box(x + side * (w / 2 + 0.081), bottom + h / 2, front / 2, 0.132, h + 0.03, front + 0.031, buff)
  rail(k, x, bottom, w - 0.02, front - 0.026)
}

export function entrance(k: Kit, x: number, base: number, w: number, h: number, gate = false) {
  const y = base + h / 2
  panel(k, x, y, 0.017, w, h, '#302d29')
  reveal(k, x, y, w, h, 0.015, 0.215, 'stock:#bea889')
  for (const side of [-1, 1]) {
    const mid = x + (side * w) / 4
    panel(k, mid, y, 0.041, w / 2 - 0.034, h - 0.108, frame)
    panel(k, mid, y + 0.041, 0.067, w / 2 - 0.19, h - 0.303, gate ? 'perforated:#736659' : 'glass:#465461')
    k.box(x + side * 0.112, base + 1.11, 0.121, 0.03, 0.714, 0.064, 'metal:#b3a58f')
  }
  k.box(x, base - 0.049, 0.119, w + 0.07, 0.114, 0.25, 'stone:#beb5a6')
  k.box(x, base + h + 0.056, 0.205, w + 0.22, 0.102, 0.51, frame)
}

// Each group has an open slot below the second-floor link. The mapped
// outline is a single solid, so the eye-level screen stays on that line.
export function cricketFront(k: Kit, w: number, grade: (x: number) => number) {
  const pitch = w / 24
  for (let i = 0; i < 24; i++) {
    const x = (i - 11.5) * pitch,
      slot = i % 8 === 0,
      terrace = i % 2 === 0
    const width = pitch - 0.85
    if (slot) {
      const h = ground + floor * 2,
        step = grade(x),
        head = step + 2.6
      panel(k, x, (head - 2.04) / 2, 0, pitch, head + 2.04, '#524237')
      panel(k, x, (h + head) / 2, -2.13, pitch, h - head, 'stock:#8b755a')
      reveal(k, x, (h + head) / 2, pitch, h - head, -2.13, 0.013, 'stock:#b99b78')
      entrance(k, x, step + 0.02, pitch - 0.34, 2.46, true)
    } else {
      const base = i >= 21 ? 1.91 : i >= 17 ? 1.31 : 0.74
      panel(k, x, (ground + floor - 2.04) / 2, 0, pitch, ground + floor + 2.04, buff)
      light(k, x, base + (terrace ? 0 : 0.47), width, terrace ? 2.54 : 1.86, terrace ? 3 : 2, 0, 0.194)
      if (terrace) rail(k, x, base, width, 0.222)
    }
    // Three sets of seven sawtooth bays. Floor two reverses the
    // first-floor pattern, with a stepped parapet to the roof garden.
    for (const level of [1, 2]) {
      if (slot && level === 1) continue
      const b = ground + level * floor
      const forward = (i + level) % 2 === 0 && !slot
      const z = slot ? -2.13 : forward ? 0 : -1.48
      const cap = level === 2 ? deck + (i >= 19 ? 0 : forward ? 1.07 : 0.29) : b + floor
      const brick = forward ? buff : 'stock:#d4ba97'
      panel(k, x, (b + cap) / 2, z, pitch, cap - b, brick)
      if (z < 0) {
        for (const dir of [-1, 1]) {
          const u = x + (dir * pitch) / 2
          // At level two, only the back part of a link adjoins
          // the neighbouring recessed bay. Keep their returns disjoint.
          if (i !== 23 || dir !== 1)
            wall(k, u, z, u, slot && (i > 0 || dir === 1) ? -1.48 : 0, b, cap, 'stock:#bea487')
        }
        if (!slot) shelf(k, x, b, pitch, z, 0, buff)
        if (level === 1) shelf(k, x, cap, pitch, z, 0, '#bcac97')
      }
      light(k, x, b + 0.143, width, 2.34, forward ? 3 : 2, z)
      if (!forward && !slot) {
        k.box(x, b + 0.51, -0.108, pitch - 0.01, 1.02, 0.215, buff)
        shelf(k, x, b + 1.037, pitch - 0.012, -0.238, 0.016, 'stone:#d6c4aa')
      }
    }
  }
}

// The little elevation keys alongside the plans show the bay-by-bay
// transitions. Capital B is a full loggia, b the high-sill variant.
const north = ['WBbNSBbNSB', 'WbBSNbBSNb', 'WBbNSBBWWb', 'WBBWWBBWWB']
const south = ['bWWBBWWBBWWbbNSBN', 'bWWBBWWBbNWbBSNbb', 'bWWBBWWBBWWbbNSBN', '...........bBWWBW']

// Most of the avenue railings are flush with the masonry. The projecting
// metal pair near the corner and one lower platform stand clear of it.
function avenueBay(k: Kit, x: number, pitch: number, level: number, type: string, projects = false) {
  const b = ground + level * floor
  const bottom = level ? b : -2.04
  const head = level === 4 ? top : b + floor
  const width = pitch - 0.88
  if (projects) {
    panel(k, x, (head + bottom) / 2, 0, pitch, head - bottom, buff)
    light(k, x, b + 0.11, width, 2.42, 3, 0, 0.122, 'glass:#758b99')
    k.box(x, b - 0.076, 0.728, width + 0.16, 0.162, 1.5, frame)
    k.box(x, b - 0.17, 0.728, width + 0.093, 0.046, 1.442, 'matte:#a49b8b')
    rail(k, x, b, width + 0.1, 1.426)
    for (const side of [-1, 1]) {
      const end = x + side * (width / 2 + 0.05)
      k.box(end, b + 0.521, 1.426, 0.056, 1.052, 0.056, frame)
      k.at(end, 0, 0.725, (side * Math.PI) / 2, () => rail(k, 0, b, 1.402, 0))
    }
  } else if (type === 'B' || type === 'b') {
    const half = type === 'b'
    const sill = b + (half ? 0.71 : 0.06)
    const lintel = b + 2.53
    for (const side of [-1, 1])
      panel(k, x + side * (width / 2 + 0.22), (head + bottom) / 2, 0, 0.44, head - bottom, buff)
    panel(k, x, (bottom + sill) / 2, 0, width, sill - bottom, buff)
    panel(k, x, (head + lintel) / 2, 0, width, head - lintel, buff)
    k.at(0, 0, half ? -0.51 : -0.92, 0, () => loggia(k, x, b, width, half))
  } else {
    panel(k, x, (head + bottom) / 2, 0, pitch, head - bottom, buff)
    run(k, x, b, type, pitch, level >= 3)
  }
}

function run(k: Kit, x: number, b: number, type: string, w: number, upper = false) {
  if (type === 'B' || type === 'b') loggia(k, x, b, w - 0.88, type === 'b')
  else if (type === 'S') light(k, x, b + 1.31, 1.14, 1.2, 1)
  else if (type === 'N') light(k, x, b + 0.21, 1.13, 2.3, 1)
  else if (type === 'W')
    light(k, x, b + 0.234, w - 0.91, 2.29, 2, 0, 0.122, upper ? 'glass:#98cae8' : undefined)
}

export function avenue(k: Kit, w: number, edge: number, grade: (x: number) => number) {
  const straight = edge === 2
  const count = straight ? 17 : edge === 19 ? 3 : edge === 0 ? 1 : edge === 1 ? 4 : 2
  const offset = edge === 18 ? 0 : edge === 19 ? 2 : edge === 0 ? 5 : edge === 1 ? 6 : 0
  const pitch = w / count
  for (let j = 0; j < count; j++) {
    const x = (j + 0.5 - count / 2) * pitch,
      step = grade(x)
    if (!straight) {
      // Unlettered commercial space beside the square.
      const n = edge === 0 ? 1 : 2
      const base = step + 0.098
      const h = ground + floor - 0.26 - base
      panel(k, x, base + h / 2, 0.021, pitch, h, frame)
      for (let i = 0; i < n; i++) {
        const u = x + ((i + 0.5 - n / 2) * pitch) / n
        panel(k, u, base + h / 2, 0.046, pitch / n - 0.08, h - 0.15, i ? 'glass:#40525e' : 'glass:#354550')
      }
      panel(k, x, base + h - 0.64, 0.073, pitch, 0.058, frame)
      k.box(x, base - 0.25, 0.051, pitch, 0.5, 0.131, 'stone:#aba18c')
    } else {
      avenueBay(k, x, pitch, 0, '.NSbBNW'[j] ?? '')
      if (j === 0 || j === 7) entrance(k, x, step + 0.03, pitch - 0.32, j === 7 ? 2.71 : 3.49, true)
      else if (j > 7) {
        light(k, x, ground + 0.2, 1.14, 2.3, 1)
        light(k, x, step + 0.125, j === 16 ? 1.1 : 2.38, ground - step - 0.34, j === 16 ? 1 : 3)
        rail(k, x, step + 0.014, pitch - 0.02, 0.154)
      }
    }
    for (const [level, row] of (straight ? south : north).entries()) {
      if (straight)
        avenueBay(k, x, pitch, level + 1, row[j], (j === 15 && level >= 2) || (j === 12 && level === 1))
      else run(k, x, ground + (level + 1) * floor, row[j + offset], pitch)
    }
  }
  if (straight) {
    const span = 11 * pitch,
      x = (span - w) / 2
    panel(k, x, top - 1.572, 0.051, span, 3.13, chalk)
    for (let j = 0; j < 11; j++) light(k, x + (j - 5) * pitch, top - 2.89, pitch - 0.387, 1.53, 3, 0.068, 0.189)
  }
}
