import type { Feature, Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { sheet, threshold, walls, type P3 } from '../regional/placeParts'
import { along } from '../regional/places/plans/brookgate'
import { courses, deck, glaze, inside, pane, pierced } from '../regional/stationOffices'
import { length, yawOf } from '../streetPlan'
import { collegeGlazing } from './collegeGlazing'
import { spray } from './planting'
import { sashWindow } from './sashWindow'
import type { BuildingDetail } from './types'

// The Earl of Derby, a public house of the late 19th century.
// Front and south side, May 2021, with the grey ground floor:
// https://www.geograph.org.uk/photo/6855779
// North side, N Chadwick, 17 and 29 July 2023:
// https://www.geograph.org.uk/photo/7845229 and /photo/7915167
// South side, March 2023: https://www.geograph.org.uk/photo/7646205
// Eaves and ridges: Environment Agency 1 m lidar, December 2019. The map draws
// the low strip on the north side and the two-storey house as one outline. The
// width of that strip, the rear and the annexe openings are estimated.
type Span = [number, number]
const brick = 'stock:#d2c8ad',
  annexe = 'stock:#ddd3bb',
  render = 'matte:#c8cbce',
  groove = 'matte:#989da0',
  dark = 'matte:#34383b',
  slate = 'slate:#8b8582',
  green = '#22372d',
  cream = '#e9e2c8',
  white = '#eceae3',
  lead = 'metal:#8d9397'
const eaves = 5.8,
  ridge = 8.2,
  lobby = 3,
  yardTop = 2.32,
  yardEnd = -0.8,
  casement: Span = [0.82, 1.88]

// The long north slope is seen nearly edge on over the yard. Expose the
// thin edge of each lap and keep a single metric UV frame up the whole face.
function northSlates(k: Kit, [a, b, c, d]: P3[], slope: number, tiles: string) {
  const count = Math.round(slope / 0.225),
    width = Math.hypot(b[0] - a[0], b[2] - a[2]),
    uv = ([x, , z]: P3, t: number): Vec2 => [
      ((x - a[0]) * (b[0] - a[0]) + (z - a[2]) * (b[2] - a[2])) / width,
      t * slope,
    ],
    edge = (p: P3, q: P3, t: number, lap = 0): P3 => [
      p[0] + t * (q[0] - p[0]),
      p[1] + t * (q[1] - p[1]) + lap,
      p[2] + t * (q[2] - p[2]),
    ]
  for (let i = 0; i < count; i++) {
    const low = i / count,
      high = (i + 1) / count,
      l = edge(a, d, low, 0.012),
      r = edge(b, c, low, 0.012),
      p = edge(b, c, high),
      q = edge(a, d, high)
    k.tri(l, r, p, tiles, [uv(l, low), uv(r, low), uv(p, high)], [1, 1, 0.86])
    k.tri(l, p, q, tiles, [uv(l, low), uv(p, high), uv(q, high)], [1, 0.86, 0.86])
    sheet(k, [edge(a, d, low), edge(b, c, low), r, l], '#746c63')
  }
}

/** Hipped roof. The house has shorter end hips either side of the long lead flat. */
function hipped(
  k: Kit,
  ring: Vec2[],
  low: number,
  high: number,
  run: number,
  { end = run, rearEnd = run, over = 0.45, tiles = slate, yard = false } = {}
) {
  const drop = low - ((high - low) / run) * over,
    foot = inside(ring, -over),
    top = inside(ring, [end, run, rearEnd, run]),
    up = ([x, z]: Vec2, y: number): P3 => [x, y, z]
  ring.forEach((a, i) => {
    const j = (i + 1) % ring.length,
      face = [up(foot[i], drop), up(foot[j], drop), up(top[j], high), up(top[i], high)]
    if (yard && i === 3) northSlates(k, face, Math.hypot(run + over, high - drop), tiles)
    else sheet(k, face, tiles)
    sheet(
      k,
      [up(ring[j], drop - 0.03), up(foot[j], drop - 0.03), up(foot[i], drop - 0.03), up(a, drop - 0.03)],
      dark
    )
    k.rod(foot[i][0], drop + 0.03, foot[i][1], top[i][0], high + 0.03, top[i][1], 0.075, slate, 6)
    k.rod(top[i][0], high + 0.03, top[i][1], top[j][0], high + 0.03, top[j][1], 0.08, slate, 6)
    const w = length(foot[i], foot[j])
    k.at((foot[i][0] + foot[j][0]) / 2, drop, (foot[i][1] + foot[j][1]) / 2, yawOf(foot[i], foot[j]), () =>
      k.box(0, -0.02, 0.03, w + 0.1, 0.15, 0.12, dark)
    )
  })
  deck(k, top, high, lead)
}

const holesAt = (list: number[], wide: number) => list.map((x): Span => [x - wide / 2, x + wide / 2])
/** Upper wall with sashes and flat brick heads. */
function upper(k: Kit, whole: Span, [low, high]: Span, list: number[], tint = brick, wide = 1.05) {
  const holes = holesAt(list, wide),
    [sill, head] = [low + 0.28, low + 1.92]
  pierced(k, whole, [low, high], [sill, head], holes, 0.12, tint)
  for (const x of list) {
    sashWindow(k, x, (sill + head) / 2, -0.12, wide, head - sill, 3, white)
    k.box(x, sill - 0.03, 0.03, wide + 0.16, 0.09, 0.16, 'stone:#d5cbb9')
    pane(k, [x - wide / 2 - 0.1, x + wide / 2 + 0.1], [head, head + 0.24], 0.006, 'brick:#ab9270')
  }
}
/** Grey ground floor with grooves and a dark plinth. */
function rendered(k: Kit, [l, r]: Span, base: number, holes: Span[], [sill, head]: Span, top = 3.12) {
  pierced(k, [l, r], [base, top], [sill, head], holes, 0.12, render)
  courses(k, [l, r], [0.92, 1.35, 1.78, 2.21, 2.64], 0.02, groove, holes, [sill, head])
  k.box((l + r) / 2, (base + 0.5) / 2, 0.012, r - l, 0.5 - base, 0.05, dark)
}
const board = (k: Kit, x: number, y: number, w: number, h: number) => {
  k.box(x, y, 0.025, w, h, 0.05, 'enamel:' + cream)
  k.box(x, y, 0.035, w - 0.07, h - 0.07, 0.05, 'enamel:' + green)
}
const flowers = (k: Kit, x: number, y: number, w: number) => {
  k.box(x, y, 0.13, w, 0.17, 0.2, 'matte:#3a2f28')
  for (let i = 0; i < 3; i++)
    spray(k, x + (i - 1) * w * 0.31, y + 0.06, 0.15, 0.34, i % 2 ? '#c94a78' : '#d8786a')
}
function chimney(k: Kit, [x, z]: Vec2, yaw: number, [low, high]: Span, [w, d]: Span, pots: number) {
  const north = pots === 2
  k.at(x, 0, z, yaw, () => {
    k.box(0, (low + high) / 2, 0, w, high - low, d, north ? 'stock:#c5d4ec:#77777d:0.84' : brick)
    if (north) {
      k.box(0, 5.96, 0, w + 0.08, 0.28, d + 0.1, lead)
      k.box(0, 5.79, d / 2 + 0.16, w + 0.11, 0.035, 0.36, 'metal:#6b7481', Math.atan(0.6))
    }
    for (const [y, out] of [
      [high - 0.5, 0.1],
      [high - 0.34, 0.2],
      [high - 0.02, 0.1],
    ])
      k.box(0, y, 0, w + out, 0.14, d + out, north ? 'stock:#77706b:#6a6059' : 'stock:#a89d86')
    for (let i = 0; i < pots; i++) {
      if (north) {
        const u = (i - 0.5) * 0.45
        k.cyl(u, high + 0.35, 0, 0.12, 0.15, 0.7, i ? '#64554c' : '#998165', 10)
        k.cyl(u, high + 0.67, 0, 0.13, 0.16, 0.08, '#474142', 10)
      } else
        k.cyl((i - (pots - 1) / 2) * 0.33, high + 0.3, 0, 0.1, 0.13, 0.6, i % 3 ? '#c08a4e' : '#b5714a', 10)
    }
  })
}

function front(k: Kit, w: number, base: number) {
  const windows = [-3.45, -0.35, 3.05],
    whole: Span = [-w / 2, w / 2]
  rendered(k, whole, base, holesAt(windows, 1.1), [0.62, 2.62])
  for (const x of windows) {
    sashWindow(k, x, 1.62, -0.12, 1.1, 2, 3, white)
    k.box(x, 0.58, 0.03, 1.26, 0.08, 0.16, 'stone:#d5cbb9')
  }
  k.box(0, 3.4, 0.03, w, 0.56, 0.1, dark)
  upper(k, whole, [3.68, eaves], windows)
  k.box(-0.3, 3.38, 0.1, 5.3, 0.52, 0.06, 'enamel:' + green)
  k.sign(-0.3, 3.38, 0.135, 5.1, 0.46, 'EARL OF DERBY', green, cream, 0, {
    font: 'Georgia,serif',
    weight: 700,
    height: 0.78,
    border: false,
    tracking: 0.06,
    raised: true,
  })
  for (const x of [-1.95, 1.35, 4.75]) board(k, x, 1.75, 0.85, 1.15)
  for (const x of windows) flowers(k, x, 3.78, 1.15)
  // Sign on its bracket, with a face to each direction of the road
  const x = w / 2 - 0.55
  k.box(x, 5.42, 0.5, 0.05, 0.05, 1, dark)
  k.rod(x, 4.98, 0.04, x, 5.4, 0.62, 0.018, dark, 6)
  k.box(x, 4.82, 0.6, 0.07, 1.1, 0.8, 'enamel:' + green)
  for (const s of [-1, 1]) {
    k.sign(x + s * 0.042, 5.05, 0.6, 0.7, 0.2, 'EARL OF', green, cream, (s * Math.PI) / 2, serif)
    k.sign(x + s * 0.042, 4.8, 0.6, 0.7, 0.2, 'DERBY', green, cream, (s * Math.PI) / 2, serif)
  }
}
const serif = { font: 'Georgia,serif', weight: 700, height: 0.62, border: false }

/** South wall. +X runs from the road to the rear. */
function side(k: Kit, w: number, base: number, foot: number) {
  const l = -w / 2,
    split = l + 3.5,
    window = l + 2.4
  rendered(k, [l, split], base, holesAt([window], 1.1), [0.62, 2.62])
  sashWindow(k, window, 1.62, -0.12, 1.1, 2, 3, white)
  k.box((l + split) / 2, 3.4, 0.03, split - l, 0.56, 0.1, dark)
  pane(k, [split, w / 2], [base, 3.68], 0, brick)
  upper(k, [l, w / 2], [3.68, eaves], [l + 2.4, l + 5.4, l + 8.6])
  board(k, l + 1, 4.8, 1.05, 0.75)
  k.cyl(l + 3.9, (base + eaves) / 2, 0.07, 0.05, 0.05, eaves - base, dark, 8)
  // Lean-to with a glass roof. The drive passes 95 cm in front of the wall.
  const [a, b, deep] = [split + 0.75, w / 2 - 0.35, 0.92],
    mid = (a + b) / 2,
    wide = b - a
  k.at(mid, foot, 0, 0, () => {
    k.box(0, 0.36, deep - 0.06, wide, 0.86, 0.12, 'paintedStock:#e6e7e6')
    pane(k, [-wide / 2, wide / 2], [0.78, 2.2], deep - 0.03, 'glass:#66757a')
    for (let i = 0; i <= 8; i++) k.box((i / 8 - 0.5) * wide, 1.5, deep - 0.02, 0.07, 1.46, 0.08, white)
    for (const y of [0.8, 1.78, 2.2]) k.box(0, y, deep - 0.02, wide + 0.06, 0.08, 0.1, white)
    // White door in the middle
    k.box(0.3, 1.02, deep, 0.92, 2.04, 0.08, white)
    pane(k, [-0.02, 0.62], [1.05, 1.9], deep + 0.045, 'glass:#5b6a70')
    const roof: P3[] = [
      [-wide / 2 - 0.08, 2.24, deep + 0.05],
      [wide / 2 + 0.08, 2.24, deep + 0.05],
      [wide / 2 + 0.08, 3.05, 0],
      [-wide / 2 - 0.08, 3.05, 0],
    ]
    sheet(k, roof, 'glass:#8b9a98')
    for (let i = 0; i <= 9; i++) {
      const x = (i / 9 - 0.5) * wide
      k.rod(x, 2.27, deep + 0.04, x, 3.07, 0.02, 0.018, lead, 4)
    }
    for (const s of [-1, 1])
      k.at((s * wide) / 2, 0, deep / 2, (s * Math.PI) / 2, () => {
        k.box(0, 0.36, -0.05, deep, 0.86, 0.1, 'paintedStock:#e6e7e6')
        const [p, q] = s > 0 ? [2.2, 3.03] : [3.03, 2.2]
        k.tri([-deep / 2, 0.78, 0], [deep / 2, 0.78, 0], [deep / 2, q, 0], 'glass:#66757a')
        k.tri([-deep / 2, 0.78, 0], [deep / 2, q, 0], [-deep / 2, p, 0], 'glass:#66757a')
      })
  })
}

/** From the yard towards Hills Road. The low flat roof sits below all four sills. */
function northUpper(k: Kit, w: number) {
  const stock = 'stock:#f1ffff:#9e9b92:0.96',
    sill = 3.52,
    head = 5.25,
    mid = (sill + head) / 2,
    centres = [-w / 2 + 0.77, -w / 2 + 3.03, -w / 2 + 5.75, w / 2 - 1.22],
    holes = centres.map((x, i): Span => [x - (i ? 0.53 : 0.28), x + (i ? 0.53 : 0.28)])
  pierced(k, [-w / 2, w / 2], [yardTop - 0.08, eaves], [sill, head], holes, 0.13, stock)
  centres.forEach((x, i) => {
    const [l, r] = holes[i]
    sashWindow(k, x, mid, -0.13, r - l, head - sill, i ? 3 : 2, white)
    // Two pale curtains, then blue in the bay above the white door.
    if (i) {
      const curtainTint = ['glass:#f6f1e6', 'glass:#ced5cc', 'glass:#d6efff'][i - 1],
        edge = i === 1 ? 0.16 : 0.055
      for (const sign of [-1, 1])
        collegeGlazing(
          k,
          x + (edge - 0.055) / 2,
          mid + sign * 0.415,
          sign > 0 ? -0.085 : -0.107,
          r - l - edge - 0.055,
          0.81,
          { style: 'sash', curtain: 'drawn', curtainTint, seed: i }
        )
    } else {
      for (const sign of [-1, 1])
        k.box(x, mid + sign * 0.41, sign > 0 ? -0.079 : -0.101, r - l - 0.08, 0.022, 0.021, white)
    }
    k.box(x, sill - 0.05, 0.02, r - l + 0.17, 0.1, 0.32, 'honedStone:#d0c8b7')
    k.box(x, sill - 0.12, 0.03, r - l + 0.1, 0.045, 0.2, 'honedStone:#837b72')
    // The soldiers under the eaves run up and down, unlike the wall courses.
    const width = r - l + 0.12,
      count = Math.round(width / 0.08)
    pane(k, [l - 0.06, r + 0.06], [head, head + 0.18], 0.006, '#685c50')
    for (let j = 0; j < count; j++) {
      const a = l - 0.06 + (j * width) / count,
        b = a + width / count - 0.01
      pane(k, [a, b], [head, head + 0.18], 0.012, ['#948470', '#8a7764', '#7e7267'][j % 3])
    }
  })
  // Keep the two food notices without prices, opening times or campaign artwork.
  const x = w / 2 - 3.35
  // Opaque poster backgrounds keep the finer strokes in the lower mip levels.
  k.box(x, 4.81, 0.03, 1.91, 0.61, 0.06, '#e5dfd2')
  k.sign(x - 0.31, 4.81, 0.069, 1.2, 0.32, 'BREAKFAST', '#e2ddcf', '#974e33', 0, {
    ...serif,
    font: 'Arial,sans-serif',
    height: 0.78,
  })
  for (const h of [4.62, 4.99]) pane(k, [x - 0.76, x + 0.15], [h, h + 0.018], 0.069, '#aa7855')
  const plate = (u: number, y: number, z: number, r: number, tint: string) =>
    k.cyl(x + u, y, z, r, r, 0.012, tint, 12, Math.PI / 2)
  plate(0.61, 4.81, 0.07, 0.29, '#bd885b')
  plate(0.61, 4.81, 0.079, 0.24, '#fcf6eb')
  plate(0.5, 4.86, 0.088, 0.07, '#edb245')
  plate(0.74, 4.75, 0.088, 0.082, '#b25138')
  k.box(x, 3.93, 0.04, 1.66, 1.06, 0.08, 'enamel:#292a30')
  pane(k, [x - 0.78, x + 0.78], [3.45, 4.41], 0.085, '#d9dee0')
  k.sign(x, 4.09, 0.094, 1.56, 0.4, 'FOOD', '#d2d7db', '#303741', 0, {
    ...serif,
    height: 0.74,
    tracking: 0.08,
  })
  k.sign(x, 3.69, 0.094, 1.56, 0.4, 'AVAILABLE', '#d2d7db', '#303741', 0, serif)
  pane(k, [x - 0.49, x + 0.49], [3.88, 3.901], 0.1, '#908376')
  const pipe = 1.32
  k.rod(-w / 2 - 0.28, 5.62, 0.38, w / 2 + 0.28, 5.62, 0.38, 0.062, dark, 8)
  k.rod(pipe, 5.62, 0.38, pipe, 5.23, 0.08, 0.063, dark, 8)
  k.cyl(pipe, 4.09, 0.08, 0.058, 0.058, 2.29, dark, 8)
  k.cyl(pipe, 5.82, 0.4, 0.055, 0.072, 0.48, 'metal:#656872', 8)
  k.cyl(0.41, 4.3, 0.07, 0.04, 0.04, 2.7, dark, 8)
  for (const y of [3.32, 4.96]) k.cyl(pipe, y, 0.08, 0.08, 0.08, 0.064, dark, 8)
  // Small dark bracket beside the last sash, above the lobby parapet.
  const bracket = w / 2 - 0.24
  k.box(bracket, 3.88, 0.04, 0.09, 0.31, 0.09, dark)
  k.rod(bracket, 3.78, 0.05, bracket + 0.31, 4.02, 0.24, 0.023, dark, 6)
  k.box(bracket + 0.08, 3.93, 0.09, 0.88, 0.026, 0.036, dark)
}

/** Six small panes on the left, four and an opening fanlight on the right. */
function yardCasement(k: Kit, x: number) {
  const [sill, head] = casement,
    rail = 1.54
  k.at(x, 0, 0, 0, () => {
    pane(k, [-0.715, 0], [sill, head], -0.102, 'glass:#353337')
    pane(k, [0, 0.715], [sill, rail], -0.102, 'glass:#272933')
    pane(k, [0, 0.715], [rail, head], -0.11, '#19191d')
    const post = (u: number, high: number, w: number) =>
      k.box(u, (high + sill) / 2, -0.069, w, high - sill, 0.072, white)
    for (const u of [-0.68, 0, 0.68]) post(u, head, 0.07)
    post(-0.355, head, 0.032)
    post(0.36, rail, 0.032)
    for (const y of [sill + 0.035, head - 0.035]) k.box(0, y, -0.065, 1.43, 0.07, 0.08, white)
    k.box(0, 1.21, -0.058, 1.32, 0.032, 0.05, white)
    k.box(-0.35, rail, -0.058, 0.68, 0.033, 0.05, white)
    k.box(0.35, rail - 0.034, -0.065, 0.68, 0.067, 0.08, white)
    // The projecting lower rail throws a thin shadow onto the fixed light.
    const tilt = -0.33,
      light = (u: number, v: number, w: number, h: number, frame = true) =>
        k.box(
          u,
          1.817 - v * Math.cos(tilt),
          -0.033 - v * Math.sin(tilt) + (frame ? 0.013 : 0),
          w,
          h,
          frame ? 0.043 : 0.02,
          frame ? white : 'glass:#4d4f58',
          tilt
        )
    light(0.34, 0.123, 0.598, 0.25, false)
    for (const u of [0.059, 0.34, 0.62]) light(u, 0.123, 0.035, 0.25)
    for (const v of [0.009, 0.239]) light(0.34, v, 0.606, 0.042)
    k.box(0, sill - 0.031, 0, 1.56, 0.069, 0.24, 'honedStone:#d5cfc4')
  })
}

/** The sports banner's two fields now carry the pub's name and street number. */
function lobbyBoards(k: Kit, win: number) {
  const sign = win - 0.13,
    navy = '#30384d',
    paper = '#e1e4e6'
  k.box(sign, 2.39, 0.043, 3.26, 0.69, 0.086, 'enamel:' + paper)
  k.sign(sign - 0.39, 2.4, 0.093, 2.13, 0.34, 'EARL OF DERBY', navy, white, 0, {
    ...serif,
    height: 0.8,
    pixelsPerMetre: 196,
  })
  pane(k, [sign - 1.455, sign + 0.675], [2.185, 2.23], 0.093, '#974044')
  k.sign(sign + 1.085, 2.39, 0.093, 0.61, 0.38, '129', paper, navy, 0, serif)
  for (const y of [2.17, 2.59]) pane(k, [sign + 0.815, sign + 1.34], [y, y + 0.024], 0.093, '#974044')

  const x = win + 1.52
  k.box(x, 1.4, 0.038, 1.46, 1.07, 0.076, 'enamel:' + paper)
  pane(k, [x - 0.7, x + 0.7], [0.9, 1.9], 0.082, navy)
  k.sign(x, 1.697, 0.093, 1.37, 0.35, 'HILLS ROAD', navy, white, 0, { ...serif, height: 0.71 })
  pane(k, [x - 0.55, x + 0.55], [1.489, 1.513], 0.093, '#dad9d4')
  for (const h of [1.1, 1.19, 1.28, 1.37]) {
    pane(k, [x - 0.42, x - 0.08], [h, h + 0.016], 0.093, '#c5c3b8')
    pane(k, [x + 0.08, x + 0.42], [h, h + 0.016], 0.093, '#c5c3b8')
  }
}

/** Yard doors and asymmetric casement in the darker brick of the extension. */
function northLobby(k: Kit, w: number, base: number, foot: (x: number) => number) {
  const stock = 'mixedStock:#dae1e7:#8b827d:0.68',
    yard = -1.56,
    door = w / 2 - 1.37,
    win = door - 3.22,
    y = foot(yard),
    d = foot(door)
  pierced(k, [-w / 2, yardEnd], [base, yardTop], [y, y + 2.18], holesAt([yard], 1.32), 0.16, stock)
  k.box((yardEnd - w / 2) / 2, yardTop, -0.08, yardEnd + w / 2, 0.09, 0.29, dark)
  k.at(yard, y, 0, 0, () => {
    k.box(0, 1.09, -0.15, 1.32, 2.18, 0.07, '#532b25')
    for (const x of [-0.3, 0.3]) {
      pane(k, [x - 0.23, x + 0.23], [1.04, 1.98], -0.109, 'glass:#27262a')
      k.box(x, 0.53, -0.105, 0.44, 0.72, 0.045, '#3d2120')
    }
    k.box(0, 1.09, -0.09, 0.045, 2.18, 0.05, '#3d2120')
    k.box(0, 2.24, 0.2, 1.48, 0.11, 0.48, dark)
    k.box(0, 2.31, 0.2, 1.57, 0.028, 0.56, lead, 0.08)
  })
  pierced(k, [yardEnd, door - 0.77], [base, lobby], casement, holesAt([win], 1.43), 0.11, stock)
  yardCasement(k, win)
  pierced(k, [door - 0.77, w / 2], [base, lobby], [d, d + 1.94], holesAt([door], 0.9), 0.15, stock)
  k.at(door, d, 0, 0, () => {
    k.box(0, 0.97, -0.14, 0.9, 1.94, 0.06, '#d3d5d5')
    k.box(0, 0.96, -0.095, 0.788, 1.84, 0.056, white)
    pane(k, [-0.325, 0.325], [0.84, 1.8], -0.058, 'glass:#242737')
    for (const x of [-0.108, 0.108]) k.box(x, 1.32, -0.045, 0.021, 0.96, 0.04, white)
    for (const h of [1.16, 1.48]) k.box(0, h, -0.045, 0.65, 0.021, 0.04, white)
    for (const s of [-1, 1]) {
      k.box(s * 0.415, 0.97, -0.06, 0.07, 1.94, 0.13, white)
      k.box(s * 0.168, 0.46, -0.061, 0.29, 0.63, 0.025, '#d3d4cf')
    }
    pane(k, [-0.301, -0.221], [1.59, 1.64], -0.047, '#d5a354')
    k.box(-0.343, 0.82, -0.015, 0.052, 0.16, 0.09, 'metal:#84775d')
    k.box(0, 1.91, -0.044, 0.9, 0.063, 0.14, white)
  })
  lobbyBoards(k, win)
  const width = w / 2 - yardEnd,
    pipe = yardEnd + 0.4
  k.box(yardEnd + width / 2, lobby, -0.065, width + 0.09, 0.068, 0.31, 'honedStone:#908579')
  k.box(yardEnd + width / 2, lobby - 0.06, 0.02, width, 0.043, 0.093, dark)
  k.cyl(pipe, (base + 2.56) / 2, 0.08, 0.053, 0.053, 2.56 - base, dark, 8)
  k.cyl(pipe, 2.61, 0.116, 0.115, 0.07, 0.16, dark, 8)
  k.box(pipe, 2.735, 0.109, 0.25, 0.108, 0.205, dark)
  for (const y of [0.48, 1.93, 2.38]) k.cyl(pipe, y, 0.08, 0.072, 0.072, 0.052, dark, 8)
}

/** Low strip along the north side, with the main door at the road. */
function strip(k: Kit, site: Feature, ring: Vec2[]) {
  walls(
    k,
    site,
    lobby,
    (wall, base, i) => {
      if (i === 1) return
      const { w } = wall,
        whole: Span = [-w / 2, w / 2]
      if (!i) {
        k.box(0, lobby + 0.05, -0.1, w + 0.06, 0.12, 0.34, dark)
        rendered(k, whole, base, [], [1, 2], lobby - 0.14)
        pane(k, whole, [lobby - 0.14, lobby], 0, dark)
        k.at(0.1, threshold(k, site, wall, 0.1), 0, 0, () => {
          for (const s of [-1, 1]) k.box(s * 0.68, 1.25, 0.08, 0.2, 2.5, 0.16, white)
          k.box(0, 2.62, 0.1, 1.72, 0.26, 0.2, white)
          k.box(0, 2.79, 0.12, 1.86, 0.08, 0.25, white)
          k.box(0, 1.24, 0.03, 1.16, 2.48, 0.06, '#d9d8d2')
          k.box(0, 1.04, 0.07, 0.94, 2.06, 0.05, white)
          pane(k, [-0.42, 0.42], [2.16, 2.44], 0.065, 'glass:#5b666c')
          for (const u of [-0.22, 0.22]) {
            k.box(u, 0.55, 0.1, 0.32, 0.72, 0.02, '#dcdad2')
            pane(k, [u - 0.16, u + 0.16], [1.12, 1.9], 0.1, 'glass:#5b666c')
          }
          k.box(0.38, 1.02, 0.12, 0.05, 0.12, 0.05, 'metal:#b9a368')
        })
        return
      }
      if (i === 2) return pane(k, whole, [base, yardTop], 0, brick)
      northLobby(k, w, base, (x) => threshold(k, site, wall, x))
    },
    ring
  )
  // The low roof over the yard doors meets the taller lobby at a brick upstand.
  const [road, house, back, yard] = ring,
    w = length(yard, road),
    fraction = 0.5 + yardEnd / w,
    outer = along(yard, road)(w * fraction, 0),
    inner = along(back, house)(length(back, house) * fraction, 0),
    low = yardTop - 0.025,
    high = lobby - 0.025
  deck(k, [outer, inner, back, yard], low, lead)
  deck(k, [road, house, inner, outer], high, lead)
  sheet(
    k,
    [
      [inner[0], low, inner[1]],
      [outer[0], low, outer[1]],
      [outer[0], high, outer[1]],
      [inner[0], high, inner[1]],
    ],
    brick
  )
}

const model: BuildingDetail = {
  id: 'w225399270',
  name: 'Earl of Derby',
  view: [1118.6, 1323.4, 1131.5, 1317, 3.4],
  wall: brick,
  roof: slate,
  eaves,
  roofRise: 0,
  mass(k, site) {
    const p = site.points
    if (p.length !== 10) return false
    const [, b, c, d, e, f, g, h, i, j] = p
    const a = along(j, p[0])(2.4, 0),
      rear = along(i, b)(2.4, 0),
      house = [a, p[0], b, rear]
    walls(
      k,
      site,
      eaves,
      (wall, base, n) => {
        const { w } = wall
        if (!n) return front(k, w, base)
        if (n === 1) return side(k, w, base, threshold(k, site, wall, 2))
        if (n === 2) return pane(k, [-w / 2, w / 2], [3.3, eaves], 0, brick)
        northUpper(k, w)
      },
      house
    )
    strip(k, site, [j, a, rear, i])
    // The high north returns run for about 6.7 m. The July view puts the
    // shorter hip above the yard end, behind the second sash.
    hipped(k, house, eaves, ridge, 4, {
      end: 2.9,
      rearEnd: 1.85,
      over: 0.28,
      tiles: 'slate:#c4b7ac',
      yard: true,
    })
    const north = along(rear, a),
      n = length(rear, a)
    chimney(k, north(n - 3, -0.5), yawOf(rear, a), [4.9, 9], [1.14, 0.8], 2)
    const south = along(p[0], b)
    chimney(k, south(4.9, -4.6), yawOf(p[0], b), [7.4, 9.3], [1.5, 0.75], 4)

    // Flat link, then the lower range behind it
    walls(
      k,
      site,
      3.5,
      ({ w }, base, n) => {
        if (n > 2 && n !== 4) return
        pane(k, [-w / 2, w / 2], [base, 3.5], 0, brick)
        k.box(0, 3.5, -0.08, w + 0.04, 0.14, 0.26, dark)
        if (n !== 1) return
        // Awning over the bench tables
        for (const x of [-2.9, 2.9]) k.box(x, 1.2, 1.9, 0.1, 2.5, 0.1, 'matte:#5b3a26')
        sheet(
          k,
          [
            [-3.1, 2.42, 2.05],
            [3.1, 2.42, 2.05],
            [3.1, 2.95, 0.02],
            [-3.1, 2.95, 0.02],
          ],
          'matte:#702a26'
        )
        k.box(0, 2.36, 2.04, 6.2, 0.16, 0.03, 'matte:#7a2f2a')
        k.box(-1.5, 1.05, 0.03, 1, 2.1, 0.06, green)
        glaze(k, [0.4, 2.4], [0.95, 2.2], 0.02, { frame: white, glass: 'glass:#59676d', bars: [0.5] })
      },
      [b, c, d, e, h, i]
    )
    deck(k, [b, c, d, e, h, i], 3.46, lead)
    const back = [e, f, g, h]
    walls(
      k,
      site,
      5,
      ({ w }, base, n) => {
        const whole: Span = [-w / 2, w / 2]
        if (n === 3) return pane(k, whole, [3.4, 5], 0, annexe)
        pane(k, whole, [base, 5], 0, annexe)
        const count = n === 1 ? 2 : 4
        for (let j = 0; j < count; j++) {
          const x = ((j + 0.5) / count - 0.5) * (w - 1)
          for (const y of [0.95, 3.35]) {
            if (!n && y < 1 && j === 1) {
              k.box(x, 1.05, 0.03, 0.98, 2.1, 0.06, green)
              continue
            }
            glaze(k, [x - 0.55, x + 0.55], [y, y + 1.15], 0.015, {
              frame: white,
              glass: 'glass:#54626a',
              bars: [0.5],
            })
            k.box(x, y - 0.04, 0.04, 1.24, 0.08, 0.12, 'stone:#d5cbb9')
          }
        }
      },
      back
    )
    hipped(k, back, 5, 7, 4.1)
    if (k.scope !== 'district') return true
    benches(k, along(c, d))
    return true
  },
}
export default model

/** Two bench tables under the awning. */
function benches(k: Kit, at: (s: number, out: number) => Vec2) {
  const [a, b] = [at(0, 0), at(1, 0)]
  for (const s of [2.2, 5.6]) {
    const [x, z] = at(s, 1.05)
    k.at(x, 0.02, z, yawOf(a, b), () => {
      k.box(0, 0.72, 0, 1.7, 0.05, 0.62, 'matte:#6b4a33')
      for (const v of [-0.58, 0.58]) k.box(0, 0.43, v, 1.7, 0.05, 0.24, 'matte:#6b4a33')
      for (const u of [-0.62, 0.62]) {
        k.box(u, 0.38, 0, 0.07, 0.05, 1.3, 'matte:#5b3f2b')
        for (const v of [-0.3, 0.3]) k.box(u, 0.36, v, 0.07, 0.74, 0.07, 'matte:#5b3f2b')
      }
    })
  }
}
