import { rng } from '../art/pixel'
import { masonry, opening, panel, sash, sheet, stroke, type Opening, type Point } from './blocks/botolphMasonry'
import { gauged } from './blocks/peasHillFronts'
import type { Kit } from './kit'

// Bubble Pop, 26–27 Sidney Street, w147456518. Mr Ignavy, Geograph 8212138,
// 30 October 2025. The shop has no fascia. The Gault runs down to the two
// rounded windows. The doorway and piers keep their surveyed street positions.
export const displayStart = 2.257
const end = 11.27,
  centre = (displayStart + end) / 2
const stock = 'mixedStock:#a5a6aa:#938574:0.87',
  bronze = 'enamel:#352e2b',
  alloy = 'metal:#bdbcb6',
  pane = 'plateGlass:#afc4cb',
  white = '!#fff9ed',
  sides = [-1, 1]

// Small boxes, foil packs and upright gift sets. The shelf lamps pick out
// the printed fronts. Sides and tops take the street light through the glass.
const inks = [
  '#f7bc3e',
  '#3289cb',
  '#e95281',
  '#605193',
  '#ef7940',
  '#83c7b4',
  '#c22d4a',
  '#5a637b',
  '#232635',
  '#4b3d42',
  '#f3f0dc',
  '#e6ebe8',
  '#937045',
  '#f4d2b8',
  '#292531',
  '#65849b',
]
function packets(k: Kit, x: number, y: number, z: number, width: number, count: number, height: number) {
  const random = rng(8212138 + Math.round(x * 1381 + y * 724))
  const pitch = width / count
  const colour = () => '!' + inks[Math.floor(random(inks.length))]
  for (let i = 0; i < count; i++) {
    const w = Math.min(0.321, pitch * (0.55 + random(0.41)))
    const u = x + (i + 0.5 - count / 2) * pitch + (random() - 0.5) * (pitch - w)
    const h = height * (0.41 + random(0.57))
    const front = z - random(0.022)
    const ink = colour()
    const depth = Math.min(0.19, w * 0.92)
    k.box(u, y + h / 2, front - depth / 2, w, h, depth, ink.slice(1))
    panel(k, u, y + h / 2, front + 0.002, w, h, ink, 0.46, 1.11)
    const mark = front + 0.005
    const style = random()
    if (style < 0.29) {
      // Clear-fronted sets with a dark tray and a small figure inside.
      panel(k, u, y + h * 0.57, mark, w * 0.78, h * 0.61, '!#2d2a34')
      panel(k, u, y + h * 0.47, mark + 0.003, w * 0.29, h * 0.32, colour())
      panel(k, u, y + h * 0.68, mark + 0.004, w * 0.41, h * 0.23, '!#fbdeb1')
    } else if (style < 0.6) {
      panel(k, u, y + h * 0.78, mark, w * 0.89, h * 0.15, white)
      k.tri([u - w / 2, y, mark], [u + w / 2, y, mark], [u + w * 0.18, y + h * 0.61, mark], colour())
    } else {
      panel(k, u, y + h * 0.18, mark, w * 0.75, h * 0.093, colour())
      if (w > 0.123) panel(k, u + w * 0.17, y + h * 0.58, mark, w * 0.46, h * 0.43, colour(), 0.69, 1)
    }
  }
}

// The left shelves continue behind several thin uprights. The right case
// has a shorter freestanding rack in front of deeper wall units.
type Shelf = [level: number, packs: number]
function rack(k: Kit, x: number, w: number, z: number, top: number, rows: Shelf[]) {
  for (const side of sides) {
    k.box(x + (side * w) / 2, (top + 0.34) / 2, z, 0.022, top - 0.34, 0.022, '#cececa')
    panel(k, x + (side * w) / 2, (top + 0.34) / 2, z + 0.013, 0.014, top - 0.34, white)
  }
  k.box(x, 0.215, z - 0.134, w, 0.27, 0.278, '!#dfdeda')
  for (const [i, [y, count]] of rows.entries()) {
    const gap = rows[i + 1] ? rows[i + 1][0] - y : 0.222
    k.box(x, y, z - 0.136, w, 0.023, 0.272, '#eae8e5')
    panel(k, x, y, z + 0.005, w, 0.023, white)
    if (!count) continue
    packets(k, x, y + 0.012, z - 0.006, w - 0.025, count, gap - 0.029)
  }
}

function toy(k: Kit) {
  const fur = '!#aab6d4'
  k.ball(0, 0.466, 0.122, 0.113, 0.12, 0.085, fur)
  k.ball(0, 0.625, 0.122, 0.125, 0.107, 0.089, '!#c6d3ed')
  for (const s of sides) {
    k.ball(s * 0.079, 0.712, 0.117, 0.038, 0.042, 0.031, fur)
    panel(k, s * 0.044, 0.636, 0.211, 0.023, 0.029, '#25242c')
    k.ball(s * 0.086, 0.383, 0.171, 0.051, 0.037, 0.04, '!#dee1ec')
  }
}

function track(k: Kit, x: number, w: number) {
  k.box(x, 2.681, 0.086, w, 0.028, 0.043, '!#b3ada6')
  for (const s of sides) k.box(x + s * w * 0.39, 2.747, 0.086, 0.016, 0.113, 0.016, alloy)
  for (const s of [-1, 0, 1]) {
    const u = x + s * w * 0.36
    k.box(u, 2.647, 0.086, 0.018, 0.058, 0.024, '#bdb9b2')
    k.cyl(u, 2.59, 0.113, 0.047, 0.047, 0.115, '#b6b4ac', 8, -0.57)
    k.cyl(u, 2.539, 0.146, 0.045, 0.045, 0.015, white, 8, -0.57)
  }
}

// Shallow suspended ceiling boxes visible above the displays and through the fanlight.
function baffle(k: Kit, x: number, w: number, y: number) {
  for (const s of sides) k.box(x + s * w * 0.45, (2.8 + y) / 2, 0.124, 0.014, 2.8 - y, 0.018, alloy)
  k.box(x, y, 0.108, w, 0.171, 0.136, '#a5a8a5')
  panel(k, x, y, 0.179, w - 0.02, 0.151, '!#d5dbd9', 0.42, 1)
  panel(k, x, y - 0.068, 0.183, w - 0.069, 0.012, white)
}

function windowCase(k: Kit, w: number, right: boolean) {
  const bottom = 0.286,
    top = 2.921,
    mid = (bottom + top) / 2
  k.box(0, 0.178, 0.119, w, 0.283, 0.235, '!#dfdeda')
  k.box(0, 0.318, 0.104, w, 0.064, 0.272, white)
  k.box(0, 2.856, 0.126, w, 0.114, 0.232, '!#efece9')
  if (right) {
    track(k, -0.94, 0.783)
    track(k, 0.757, 0.857)
    baffle(k, -0.222, 0.512, 2.393)
    rack(k, -0.832, 1.034, -0.614, 2.038, [
      [0.397, 4],
      [0.677, 3],
      [0.966, 5],
      [1.233, 4],
      [1.49, 6],
      [1.772, 3],
    ])
    rack(k, 0.112, 0.784, -0.905, 1.851, [
      [0.877, 4],
      [1.15, 5],
      [1.433, 4],
      [1.71, 4],
    ])
    rack(k, 0.942, 0.801, -0.855, 1.878, [
      [0.424, 3],
      [0.799, 4],
      [1.117, 3],
      [1.407, 4],
      [1.7, 3],
    ])
    k.at(-0.012, 0, -0.465, 0, () => toy(k))
    k.box(-0.012, 0.212, -0.355, 0.37, 0.274, 0.334, white)
    k.box(0.213, mid, 0.237, 0.032, top - bottom, 0.033, bronze)
    panel(k, 0.204, mid, 0.256, 0.013, top - bottom, alloy)
  } else {
    track(k, -0.565, 1.015)
    track(k, 1.042, 0.904)
    baffle(k, 0.25, 0.483, 2.453)
    rack(k, -1.2, 0.74, -0.258, 2.8, [
      [0.423, 3],
      [0.721, 4],
      [1.061, 5],
      [1.431, 4],
      [1.748, 0],
    ])
    rack(k, -0.216, 1.174, -0.315, 2.8, [
      [0.423, 6],
      [0.69, 4],
      [1.061, 5],
      [1.431, 6],
      [1.748, 3],
    ])
    rack(k, 0.993, 1.178, -0.283, 2.8, [
      [0.399, 4],
      [0.756, 6],
      [1.061, 4],
      [1.431, 5],
      [1.748, 2],
    ])
    for (const x of [-0.214, 0.973]) k.box(x, 1.574, -0.572, 0.019, 2.459, 0.014, white)
  }
  k.box(0, mid, 0.231, w, top - bottom, 0.004, pane)

  // Flat metal spandrels follow the four tight quarter rounds. Keep the
  // glazing on a single plane so the reflection continues across the curve.
  for (const s of sides) {
    k.box(s * (w / 2 - 0.037), mid, 0.238, 0.074, top - bottom, 0.057, bronze)
    k.box(0, mid + (s * (top - bottom - 0.076)) / 2, 0.238, w - 0.147, 0.076, 0.057, bronze)
    for (const t of sides) {
      const x = s * (w / 2 - 0.073),
        y = mid + t * ((top - bottom) / 2 - 0.075)
      const corner: Point = [x, y, 0.265]
      const arc = (i: number): Point => {
        const a = (Math.PI * i) / 14
        return [x - s * 0.217 * (1 - Math.cos(a)), y - t * 0.217 * (1 - Math.sin(a)), 0.265]
      }
      for (let i = 0; i < 7; i++) {
        const a = arc(i),
          b = arc(i + 1)
        k.tri(corner, s === t ? b : a, s === t ? a : b, bronze)
        stroke(k, a[0], a[1], b[0], b[1], 0.268, 0.013, alloy)
      }
    }
  }
}

function entrance(k: Kit, w: number) {
  const leaf = w * 0.54,
    x = leaf - w / 2
  // The photographed left leaf sits flush here to match the closed threshold.
  k.box(0, 2.856, 0.126, w, 0.114, 0.232, '!#efece9')
  k.box(0, 0.045, 0.164, w, 0.066, 0.318, 'honedStone:#aaa79f')
  k.box(0, 0.081, 0.156, w - 0.079, 0.013, 0.224, '#696969')
  for (const s of sides) k.box(s * (w / 2 - 0.027), 1.487, 0.224, 0.054, 2.87, 0.067, bronze)
  track(k, 0.307, 0.56)
  baffle(k, -0.322, 0.549, 2.536)
  for (const y of [2.066, 2.892]) k.box(0, y, 0.224, w, 0.057, 0.068, bronze)
  k.box(0, 2.479, 0.218, w - 0.091, 0.783, 0.004, pane)
  k.box(leaf / 2, 1.06, 0.219, w - leaf, 1.945, 0.004, pane)
  k.cyl(0.438, 1.451, 0.23, 0.049, 0.049, 0.018, '#252525', 10, Math.PI / 2)
  k.box(x, 1.058, 0.221, 0.05, 1.97, 0.06, bronze)
  k.box(leaf / 2, 0.093, 0.221, w - leaf, 0.057, 0.056, bronze)
  k.at(-w / 2 + 0.054, 0, 0.223, 0, () => {
    const span = leaf - 0.092
    k.box(span / 2, 1.054, 0, span, 1.938, 0.004, pane)
    for (const u of [0, span]) {
      k.box(u, 1.054, 0.003, 0.038, 1.94, 0.036, alloy)
      panel(k, u - 0.011, 1.055, 0.023, 0.012, 1.938, white)
    }
    for (const y of [0.144, 1.98]) k.box(span / 2, y, 0.003, span, 0.088, 0.049, alloy)
    for (const s of sides) k.box(span - 0.123, 1.113, s * 0.074, 0.026, 0.54, 0.031, alloy)
    for (const y of [0.864, 1.362]) k.box(span - 0.123, y, 0, 0.027, 0.025, 0.151, alloy)
    k.box(span * 0.71, 1.984, 0.038, 0.241, 0.05, 0.043, '#474242')
  })
}

function cabinet(k: Kit, o: Opening, door = false) {
  k.at(o.x, 0, -0.276, 0, () => {
    for (const s of sides) {
      const x = (s * o.w) / 2
      const front = 0.276 - o.depth
      const a = s < 0 ? o.sill : o.head,
        b = s < 0 ? o.head : o.sill
      sheet(k, [x, a, 0.011], [x, b, 0.011], [x, b, front], [x, a, front], '!#e7e3d9')
    }
    if (door) entrance(k, o.w)
    else windowCase(k, o.w, o.x > 0)
  })
}

// The centre aisle runs between the short end displays. Continue the
// white metal runs around the walls, behind the freestanding units.
function bubbleRoom(k: Kit, width: number) {
  const wall = '!#e3e2de'
  k.box(0, 0.023, -3.24, width, 0.114, 6.48, '#cfcdc4')
  k.box(0, 2.934, -3.23, width, 0.114, 6.55, '!#dedfdd')
  k.box(0, 1.483, -6.455, width, 2.9, 0.114, wall)
  k.box(0.208, 0.083, -0.591, 1.425, 0.006, 1.13, '#6c6864')
  for (const x of [-3.25, -1.49, 0.27, 2.03, 3.55]) {
    k.box(x, 2.858, -3.21, 0.085, 0.043, 5.99, white)
    for (const z of [-1.65, -4.66]) k.box(x, 2.856, z, 0.712, 0.05, 0.795, 'light:#fffff2')
  }

  // Shelf edges, coloured cartons and the larger illustrated boxes on top.
  function gifts(w: number, seed: number) {
    k.box(0, 0.219, -0.155, w, 0.278, 0.326, wall)
    for (const s of sides) k.box(s * (w / 2 - 0.022), 1.28, -0.14, 0.04, 2.28, 0.302, white)
    for (let i = 0; i < 5; i++) {
      const y = 0.372 + i * 0.414
      k.box(0, y, -0.162, w, 0.034, 0.324, white)
      for (let j = 0; j < 6; j++) {
        const style = (seed + 5 * i + 3 * j) % inks.length
        const x = ((j - 2.5) * (w - 0.08)) / 6,
          h = 0.182 + 0.056 * (style % 4)
        const span = (w - 0.08) * 0.142
        k.box(x, y + 0.017 + h / 2, -0.142, span, h, 0.212, '!' + inks[style])
        panel(k, x, y + h * 0.65, -0.032, span * 0.67, h * 0.33, '!' + inks[(style + 5) % inks.length])
      }
    }
  }

  for (const s of sides) {
    k.box(s * (width / 2 - 0.063), 1.483, -3.19, 0.124, 2.91, 6.49, wall)
    for (let i = 0; i < 2; i++) {
      k.at(s * 3.99, 0, -2.408 - i * 2.48, (-s * Math.PI) / 2, () => gifts(2.405, i + 2 + s))
      k.at(s * (1.12 + i * 2.02), 0, -6.012, 0, () => gifts(1.97, 4 * i + 5 + s))
    }
    // Double-sided gondolas with low, stocked end caps.
    k.at(s * 1.906 + 0.195, 0, -3.23, 0, () => {
      k.box(0, 0.684, 0, 0.82, 1.209, 2.16, wall)
      for (const d of sides) {
        for (let i = 0; i < 3; i++) {
          const y = 0.49 + i * 0.362
          k.box(d * 0.48, y, 0, 0.274, 0.038, 2.16, white)
          for (let j = 0; j < 7; j++)
            k.box(
              d * 0.501,
              y + 0.138,
              (j - 3) * 0.294,
              0.204,
              0.235,
              0.256,
              '!' + inks[(j * 5 + 3 * i + 2 + s + d) % inks.length]
            )
        }
      }
      rack(k, 0, 0.98, 1.37, 1.79, [
        [0.37, 4],
        [0.738, 5],
        [1.092, 4],
        [1.442, 3],
      ])
    })
  }

  // Small checkout and a register tucked behind the right display.
  k.box(2.593, 0.54, -5.15, 1.712, 0.92, 0.633, wall)
  k.box(2.593, 1.013, -5.15, 1.772, 0.058, 0.684, white)
  k.box(2.145, 1.103, -5.143, 0.114, 0.135, 0.145, bronze)
  k.box(2.145, 1.293, -5.143, 0.427, 0.273, 0.052, bronze, -0.192)
}

export function sidneyDisplay(k: Kit, step: number, low: number) {
  const w = end - displayStart
  k.at(centre, step, 0.286, 0, () => {
    const left = opening(4.293 - centre, 3.386, 0.286, 2.921, 0.043)
    const door = opening(6.97 - centre, 1.561, 0.012, 2.921, 0.043)
    const right = opening(9.485 - centre, 2.944, 0.286, 2.921, 0.043)
    // Two close sashes over the left case, then the wide gap above the
    // entrance. The upper pair at the bookshop end sets the second sill.
    const sashes = [3.242, 4.808, 7.586, 9.514].flatMap((x) => [
      opening(x - centre, 0.843, 3.414, 5.298, 0.184),
      opening(x - centre, 0.832, 6.064, 7.749, 0.183),
    ])
    const base = low - step,
      cap = 9.62 - step
    masonry(k, w, base, cap, stock, [left, door, right, ...sashes], '#887b6d')
    for (const s of sides) {
      const x = (s * w) / 2,
        a = s < 0 ? base : cap,
        b = s < 0 ? cap : base
      sheet(k, [x, a, 0], [x, b, 0], [x, b, -0.267], [x, a, -0.267], '#736655', 1, 0.51)
    }
    k.box(0, cap + 0.046, -0.062, w, 0.096, 0.2, '#858178')
    for (const [i, o] of sashes.entries()) {
      sash(k, o, ['#443f42', '#354357', '#514c44', '#313946'][i % 4])
      gauged(k, o.x, o.head - 0.056, o.w - 0.11, '#645548', '#988878')
    }
    // Give the masonry piers solid interior returns between the glazing.
    k.at(0, 0, -0.276, 0, () => {
      bubbleRoom(k, w)
      for (const [x, span] of [
        [-0.882, 0.204],
        [0.912, 0.262],
      ])
        k.box(x + 6.97 - centre, 1.48, 0.112, span, 2.917, 0.232, '!#e7e3d9')
    })
    cabinet(k, left)
    cabinet(k, door, true)
    cabinet(k, right)
  })
}
