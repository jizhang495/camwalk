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
    const depth = Math.min(front - 0.029, 0.074)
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
  for (const [i, [y, count]] of rows.entries()) {
    const gap = rows[i + 1] ? rows[i + 1][0] - y : 0.222
    const depth = Math.min(z - 0.028, 0.115)
    k.box(x, y, z - depth / 2, w, 0.023, depth, '#eae8e5')
    panel(k, x, y, z + 0.005, w, 0.023, white)
    if (!count) continue
    panel(k, x, y + gap / 2, 0.016, w, gap, '!#eee7df', 0.8, 0.28 + (i % 3) * 0.11)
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
  panel(k, 0, 1.306, 0.011, w, 2.04, '!#faf7f4', 0.35, 0.98)
  panel(k, 0, 2.626, 0.011, w, 0.6, '!#ebedec', 0.59, 0.92)
  k.box(0, 2.348, 0.049, w, 0.026, 0.071, white)
  k.box(0, 0.318, 0.126, w, 0.064, 0.232, white)
  k.box(0, 2.856, 0.126, w, 0.114, 0.232, '!#efece9')
  if (right) {
    track(k, -0.94, 0.783)
    track(k, 0.757, 0.857)
    baffle(k, -0.222, 0.512, 2.393)
    rack(k, -0.832, 1.034, 0.203, 2.038, [
      [0.397, 4],
      [0.677, 3],
      [0.966, 5],
      [1.233, 4],
      [1.49, 6],
      [1.772, 3],
    ])
    rack(k, 0.112, 0.784, 0.133, 1.851, [
      [0.877, 4],
      [1.15, 5],
      [1.433, 4],
      [1.71, 4],
    ])
    rack(k, 0.942, 0.801, 0.174, 1.878, [
      [0.424, 3],
      [0.799, 4],
      [1.117, 3],
      [1.407, 4],
      [1.7, 3],
    ])
    k.at(-0.012, 0, 0, 0, () => toy(k))
    k.box(0.213, mid, 0.237, 0.032, top - bottom, 0.033, bronze)
    panel(k, 0.204, mid, 0.256, 0.013, top - bottom, alloy)
  } else {
    track(k, -0.565, 1.015)
    track(k, 1.042, 0.904)
    baffle(k, 0.25, 0.483, 2.453)
    rack(k, -1.2, 0.74, 0.153, 2.8, [
      [0.423, 3],
      [0.721, 4],
      [1.061, 5],
      [1.431, 4],
      [1.748, 0],
    ])
    rack(k, -0.216, 1.174, 0.196, 2.8, [
      [0.423, 6],
      [0.69, 4],
      [1.061, 5],
      [1.431, 6],
      [1.748, 3],
    ])
    rack(k, 0.993, 1.178, 0.164, 2.8, [
      [0.399, 4],
      [0.756, 6],
      [1.061, 4],
      [1.431, 5],
      [1.748, 2],
    ])
    for (const x of [-0.214, 0.973]) k.box(x, 1.574, 0.214, 0.019, 2.459, 0.014, white)
  }
  panel(k, 0, mid, 0.231, w, top - bottom, pane)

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
  // The left leaf stands ajar. Keep a clear strip of lit floor between
  // the two end caps, visible through the fixed pane and the open door.
  panel(k, 0, 1.47, 0.012, w, 2.9, '!#eeeae1', 0.64, 0.98)
  panel(k, 0, 0.304, 0.018, w, 0.55, '!#c9c7c0', 0.58, 1.1)
  k.box(0, 0.602, 0.029, w, 0.046, 0.024, white)
  k.box(0, 2.856, 0.126, w, 0.114, 0.232, '!#efece9')
  k.box(0, 0.045, 0.164, w, 0.066, 0.318, 'honedStone:#aaa79f')
  k.box(0, 0.081, 0.156, w - 0.079, 0.013, 0.224, '#696969')
  k.box(-0.49, 0.224, 0.068, 0.449, 0.28, 0.092, '!#dfddd5')
  k.box(0.47, 0.471, 0.067, 0.411, 0.764, 0.084, '!#e5e2d6')
  rack(k, -0.49, 0.449, 0.092, 1.874, [
    [0.37, 2],
    [0.657, 3],
    [0.98, 2],
    [1.262, 3],
    [1.583, 2],
  ])
  rack(k, 0.47, 0.411, 0.137, 1.962, [
    [0.851, 3],
    [1.089, 2],
    [1.362, 3],
    [1.608, 4],
  ])
  for (const s of sides) k.box(s * (w / 2 - 0.027), 1.487, 0.224, 0.054, 2.87, 0.067, bronze)
  track(k, 0.307, 0.56)
  baffle(k, -0.322, 0.549, 2.536)
  for (const y of [2.066, 2.892]) k.box(0, y, 0.224, w, 0.057, 0.068, bronze)
  panel(k, 0, 2.479, 0.218, w - 0.091, 0.783, pane)
  panel(k, leaf / 2, 1.06, 0.219, w - leaf, 1.945, pane)
  k.cyl(0.438, 1.451, 0.23, 0.049, 0.049, 0.018, '#252525', 10, Math.PI / 2)
  k.box(x, 1.058, 0.221, 0.05, 1.97, 0.06, bronze)
  k.box(leaf / 2, 0.093, 0.221, w - leaf, 0.057, 0.056, bronze)
  k.at(-w / 2 + 0.054, 0, 0.233, 0.247, () => {
    const span = leaf - 0.092
    panel(k, span / 2, 1.054, 0, span, 1.938, pane)
    for (const u of [0, span]) {
      k.box(u, 1.054, 0.003, 0.038, 1.94, 0.036, alloy)
      panel(k, u - 0.011, 1.055, 0.023, 0.012, 1.938, white)
    }
    for (const y of [0.144, 1.98]) k.box(span / 2, y, 0.003, span, 0.088, 0.049, alloy)
    k.box(span - 0.123, 1.113, 0.074, 0.026, 0.54, 0.031, alloy)
    for (const y of [0.864, 1.362]) k.box(span - 0.123, y, 0.043, 0.027, 0.025, 0.081, alloy)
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
    cabinet(k, left)
    cabinet(k, door, true)
    cabinet(k, right)
  })
}
