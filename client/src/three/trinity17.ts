import type { Kit } from './kit'
import { bistro, counter, lining } from './blocks/displayJoinery'
import { masonry, opening, panel, sheet, stroke, type Opening, type Point } from './blocks/botolphMasonry'
import { shopReveal } from './trinityReveal'
import { windowGlass } from './wallPanel'

// Nos. 18 and 17, from TOAST towards The Ivy. Manske's 27 August 2016
// Blue Boar Hotel view gives the three tiers, shutters and ironwork.
// The map and shop approaches supply today's occupants of the two bays.
const white = 'paintedStock:#f3f2ed',
  sash = '#ede9dc',
  sill = 'honedStone:#d5cfc3',
  black = 'enamel:#232427',
  iron = 'metal:#252427',
  plate = 'plateGlass:#8c989e',
  brass = 'metal:#c6a46d',
  sides = [-1, 1],
  shopTop = 3.77,
  wall = 0.132

// Each louvre is one inclined strip. The recessed dark backing shows in
// the gaps at eye level. The thin rails cross a different number per tier.
function shutter(k: Kit, x: number, y: number, h: number, w: number) {
  const low = y - h / 2
  k.box(x, y, 0.017, w, h, 0.034, '#1c1d20')
  for (const s of sides) k.box(x + s * (w / 2 - 0.024), y, 0.046, 0.048, h, 0.031, black)
  const rows = Math.max(2, Math.round(h / 0.79))
  for (let i = 0; i <= rows; i++) {
    const a = low + 0.025 + ((h - 0.05) * i) / rows
    k.box(x, a, 0.046, w - 0.094, 0.05, 0.035, black)
    if (i === rows) break
    const count = Math.round((h / rows - 0.053) / 0.048),
      pitch = ((h - 0.05) / rows - 0.05) / count,
      l = x - w / 2 + 0.046,
      r = x + w / 2 - 0.046
    for (let j = 0; j < count; j++) {
      const foot = a + 0.025 + j * pitch,
        head = foot + pitch * 0.87
      sheet(k, [l, foot, 0.057], [r, foot, 0.057], [r, head, 0.038], [l, head, 0.038], '#323337', 1.11, 0.44)
    }
  }
}

// Fine scrolls spring from the corners of the oval and from the head
// rail. Keep the iron in one group of faces in front of the joinery.
function scroll(k: Kit, x: number, y: number, r: number, s: number, t: number) {
  let a = x + s * r,
    b = y
  for (let i = 1; i <= 10; i++) {
    const q = i * 0.776,
      radius = r * (1 - 0.082 * i),
      u = x + s * radius * Math.cos(q),
      v = y + t * radius * Math.sin(q)
    stroke(k, a, b, u, v, 0.073, 0.013, iron)
    a = u
    b = v
  }
}

function guard(k: Kit, x: number, base: number, w: number) {
  const half = w / 2 - 0.015,
    y = base + 0.383
  for (const s of sides) {
    k.box(x + s * half, base + 0.462, 0.043, 0.027, 0.9, 0.047, iron)
    for (const d of sides) {
      stroke(k, x + s * half, y, x, y + d * 0.354, 0.058, 0.016, iron)
      stroke(k, x + s * half * 0.715, y + d * 0.253, x + s * 0.038, y + d * 0.025, 0.076, 0.014, iron)
      scroll(k, x + s * (half - 0.097), y + d * 0.278, 0.087, s, d)
    }
  }
  for (const v of [0.028, 0.745, 0.894]) k.box(x, base + v, 0.064, w, 0.022, 0.023, iron)
  for (let i = 0; i < 20; i++) {
    const a = (i * Math.PI) / 10,
      b = ((i + 1) * Math.PI) / 10
    stroke(
      k,
      x + half * Math.cos(a),
      y + 0.357 * Math.sin(a),
      x + half * Math.cos(b),
      y + 0.357 * Math.sin(b),
      0.067,
      0.016,
      iron
    )
  }
  // The small central lozenge is open like the larger one around it.
  for (const s of sides)
    for (const d of sides) stroke(k, x + s * 0.064, y, x, y + d * 0.064, 0.076, 0.016, iron)
  for (let i = -3; i <= 3; i++) scroll(k, x + i * 0.149, base + 0.816, 0.075, i % 2 ? 1 : -1, 1)
}

function windowBay(k: Kit, o: Opening, tier: number, column: number) {
  const { x, w, sill: low, head, depth } = o,
    h = head - low,
    y = low + h / 2,
    z = -depth
  const panes = ['#696965', '#72767a', '#5d6163', '#4e5053']
  windowGlass(k, x, y, z, w, h, column + 3, tier === 2, 'glass:' + panes[(column + tier) % 4])
  // The lower windows have partly drawn warm curtains. The clear centre
  // of the pane still reflects daylight, including at the oblique approach.
  if (tier === 0 || column === 1 || (tier === 1 && column === 3)) {
    const pull = column === 3 ? 0.43 : 0.26,
      direction = column === 2 ? 1 : -1,
      start = x + (direction * (w - pull)) / 2
    panel(k, start, y, z + 0.008, pull, h, tier ? '#c6c4be' : '#b0a18a', 0.69, 0.42)
    for (let i = 1; i < 5; i++)
      panel(k, start + pull * (i / 5 - 0.5), y, z + 0.012, 0.022, h, '#887f75', 0.77, 0.42)
  }
  for (const s of sides) {
    k.box(x + s * (w / 2 - 0.046), y, z + 0.038, 0.086, h, 0.076, sash)
    panel(k, x, y + s * (h / 2 - 0.042), z + 0.054, w - 0.154, 0.084, sash)
    panel(k, x + (s * (w - 0.148)) / 6, y, z + 0.035, 0.024, h - 0.112, sash)
    // The folded leaves nearly touch between the sashes. The middle
    // pair has a slightly tighter spacing than its two neighbours.
    const extent = (column === 1 && s > 0) || (column === 2 && s < 0) ? 0.521 : 0.54
    shutter(k, x + s * (w / 2 + extent / 2 + 0.011), y, h + 0.048, extent)
  }
  const rows = 5 - tier
  for (let i = 1; i < rows; i++) {
    const v = low + 0.07 + (i * (h - 0.14)) / rows
    if (i === rows - (tier === 2 ? 1 : 2)) k.box(x, v, z + 0.049, w - 0.153, 0.059, 0.067, sash)
    else panel(k, x, v, z + 0.039, w - 0.152, 0.025, sash)
  }
  k.box(x, low - 0.047, -0.008, w + 0.143, 0.092, 0.205, sill)
  if (tier === 0) guard(k, x, low, w)
}

function upper(k: Kit, w: number, top: number) {
  const holes: Opening[] = []
  for (const [low, high] of [
    [4.075, 6.478],
    [7.838, 9.986],
    [top - 2.42, top - 1.003],
  ])
    for (const axis of [0.159, 0.377, 0.59, 0.806])
      holes.push(opening(w * (axis - 0.5), 1.107, low, high, 0.107))
  masonry(k, w, shopTop, top, white, holes, '#d7d5d0')
  holes.forEach((hole, i) => windowBay(k, hole, Math.floor(i / 4), i % 4))
  // The ends abut a short return towards No. 19 and the stone at No. 16.
  for (const s of sides) {
    const x = (s * w) / 2
    sheet(k, [x, shopTop, 0], [x, top, 0], [x, top, -wall], [x, shopTop, -wall], white)
  }
  k.box(0, top - 0.303, -0.017, w, 0.113, 0.173, sill)
  k.box(0, top - 0.114, 0.094, w, 0.055, 0.387, sash)
  k.box(0, top - 0.029, 0.114, w, 0.112, 0.445, sill)
  for (let i = 0; i < 21; i++) k.box(w * ((i + 0.5) / 21 - 0.5), top - 0.205, 0.132, 0.146, 0.132, 0.284, black)
}

// Cubitts describes the pink frontage inspired by Finella. Permit Room
// identifies its mustard yellow door. The shades are estimates.
// https://cubitts.com/blogs/stores/cambridge
// https://www.permitroom.co.uk/locations/cambridge/
const pink = '#edbcad',
  rose = '#ab7e71',
  mustard = 'enamel:#dc9b2d',
  ochre = '#9c631e',
  pine = '#26332f',
  dark = '#171e1c',
  line = '#c9ac80'
function fascia(k: Kit, width: number, paint: string, edge: string) {
  const mid = width / 2
  k.box(mid, 3.359, 0.065, width, 0.754, 0.127, paint)
  for (const [y, h, depth] of [
    [3.014, 0.094, 0.152],
    [3.095, 0.052, 0.133],
    [3.638, 0.064, 0.153],
    [3.721, 0.098, 0.197],
  ])
    k.box(mid, y, depth / 2, width, h, depth, y === 3.638 ? edge : paint)
  for (const s of sides) {
    const u = mid + s * (mid - 0.15)
    k.box(u, 3.353, 0.117, 0.165, 0.453, 0.128, paint)
    k.box(u, 3.496, 0.153, 0.182, 0.283, 0.098, paint, 0.346)
    k.box(u, 3.162, 0.111, 0.203, 0.079, 0.131, edge)
  }
}

function pier(k: Kit, x: number, w: number, paint: string, edge: string) {
  k.box(x, 1.503, 0.074, w, 3.066, 0.137, paint)
  for (const s of sides) panel(k, x + s * (w / 2 - 0.034), 1.551, 0.149, 0.017, 2.526, edge)
  for (const [y, h, d] of [
    [0.107, 0.296, 0.158],
    [0.279, 0.057, 0.169],
    [2.815, 0.071, 0.166],
    [2.918, 0.117, 0.182],
  ])
    k.box(x, y, d / 2, w, h, d, y === 2.815 ? edge : paint)
}

function spectacles(k: Kit, x: number, y: number, seed: number) {
  const rim = ['#30292a', '#804333', '#c0a06d', '#44392d'][seed % 4]
  for (const s of sides) {
    const u = x + s * 0.038
    const p = (i: number, d: number): Point => {
      const a = (Math.PI * (i + 0.5)) / 4
      return [u + (0.033 - d) * Math.cos(a), y + (0.023 - d) * Math.sin(a), 0.095]
    }
    for (let j = 0; j < 8; j++) sheet(k, p(j, 0), p(j + 1, 0), p(j + 1, 0.005), p(j, 0.005), rim)
    const end = u + s * 0.029
    sheet(
      k,
      [end, y, 0.095],
      [end, y + 0.007, 0.095],
      [end - s * 0.007, y - 0.016, 0.029],
      [end - s * 0.007, y - 0.023, 0.029],
      rim
    )
  }
  panel(k, x, y + 0.008, 0.096, 0.022, 0.007, rim)
}

// Shadowed timber trays, pale fitted cupboards and frames behind the glass.
function display(k: Kit, x: number, w: number) {
  k.box(x, 0.154, 0.068, w, 0.378, 0.133, black)
  k.box(x, 0.372, 0.078, w, 0.087, 0.165, pink)
  for (let i = 0; i < 3; i++) {
    const u = x + ((i - 1) * w) / 3
    k.box(u, 0.653, 0.059, w / 3 - 0.065, 0.472, 0.079, '#859182')
    panel(k, u, 0.654, 0.102, w / 3 - 0.155, 0.36, '#707c6f', 0.95, 0.63)
    panel(k, u, 0.779, 0.109, 0.078, 0.021, brass)
    if (i !== 1)
      for (const s of sides) k.box(u + s * (w / 6 - 0.024), 1.454, 0.055, 0.037, 1.137, 0.092, '#9ca596')
    for (let row = 0; row < 3; row++) {
      const y = 0.903 + row * 0.369
      if (i === 1 && row > 0) continue
      k.box(u, y, 0.061, w / 3 - 0.049, 0.038, 0.089, '#9a734d')
      panel(k, u, y + 0.024, 0.108, w / 3 - 0.078, 0.011, '!#edc98c', 0.48)
      for (const j of [-1, 0, 1]) {
        const a = u + j * 0.234
        if (row + j + i === 2) k.box(a, y + 0.084, 0.061, 0.172, 0.127, 0.067, '#855940')
        else spectacles(k, a, y + 0.052, 3 * row + j + i + 1)
      }
    }
    k.box(u, 2.825, 0.068, 0.191, 0.066, 0.077, black)
    panel(k, u, 2.791, 0.101, 0.138, 0.026, '!#fff2cc')
  }
  // A single notice occupies the clear middle pane, between the muntins.
  const notice = w / 5 - 0.109
  for (const s of sides) panel(k, x + s * notice * 0.37, 1.657, 0.069, 0.006, 0.216, iron)
  k.box(x, 1.424, 0.07, notice, 0.254, 0.026, '#d9c6aa')
  k.sign(x, 1.424, 0.087, notice - 0.049, 0.1, 'Eye exams available', 'transparent', '#332c23', 0, {
    font: 'Arial,sans-serif',
    weight: 500,
    border: false,
  })
  panel(k, x, 1.699, 0.118, w, 2.568, plate)
  for (let j = 0; j <= 5; j++)
    k.box(x + w * (j / 5 - 0.5), 1.69, 0.128, j === 0 || j === 5 ? 0.074 : 0.045, 2.557, 0.047, black)
  for (const y of [0.464, 1.067, 1.761, 2.405, 2.967]) k.box(x, y, 0.129, w, 0.041, 0.051, black)
}

function handle(k: Kit, x: number) {
  k.cyl(x, 1.139, 0.109, 0.014, 0.014, 0.388, brass, 7)
  for (const y of [0.996, 1.284]) k.box(x, y, 0.091, 0.026, 0.025, 0.058, brass)
}

function fittingRoom(k: Kit, w: number) {
  const walnut = 'wood:#885d3e'
  const sage = '#879389'
  lining(k, w - 0.473, 2.89, 5.421, '#efd7c3', 'wood:#b99870')
  // Backlit spectacle cases with drawer fronts and brass pulls. The
  // central brass-framed mirror is visible through the entrance.
  for (const s of sides) {
    const u = s * 1.448
    k.box(u, 1.273, -5.298, 1.609, 2.338, 0.137, walnut)
    k.box(u, 1.611, -5.21, 1.509, 1.518, 0.059, '#f8e0b1')
    for (let i = 0; i < 4; i++) {
      const y = 0.912 + i * 0.371
      k.box(u, y, -5.055, 1.514, 0.047, 0.257, walnut)
      k.box(u, y + 0.03, -4.949, 1.486, 0.014, 0.021, '!#ffe0a4')
      k.at(u, y, -5.069, 0, () => {
        for (let j = -2; j <= 2; j++) spectacles(k, j * 0.296, 0.062, i + j + 2)
      })
    }
    for (let i = 0; i < 3; i++) {
      k.box(u, 0.192 + 0.262 * i, -5.096, 1.572, 0.251, 0.306, sage)
      k.box(u, 0.211 + 0.262 * i, -4.918, 0.216, 0.021, 0.056, brass)
    }
  }
  k.box(0, 1.324, -5.32, 0.934, 2.032, 0.062, brass)
  k.box(0, 1.324, -5.28, 0.864, 1.968, 0.026, 'glass:#789597')
  k.at(-0.871, 0, -2.932, 0, () => counter(k, 2.402, sage, walnut))
  for (const x of [-1.241, -0.532]) {
    k.box(x, 0.96, -2.868, 0.626, 0.038, 0.371, '#ecd9b9')
    k.at(x, 0.98, -2.902, 0, () => {
      for (const i of [-1, 0, 1]) spectacles(k, i * 0.191, 0.033, 2 + i)
    })
    k.box(x, 2.523, -2.956, 0.015, 0.687, 0.015, brass)
    k.ball(x, 2.176, -2.956, 0.133, 0.132, 0.133, '!#fff3d7')
  }
  // A fitting mirror at each end of the upholstered window-side bench.
  const edge = (w - 0.473) / 2 - 0.04
  k.box(edge - 0.324, 0.209, -2.637, 0.548, 0.418, 2.255, walnut)
  for (const s of sides) {
    const z = -2.637 + s * 0.562
    k.box(edge - 0.324, 0.466, z, 0.58, 0.096, 1.11, '#ae796a')
    k.box(edge - 0.099, 0.732, z, 0.146, 0.442, 1.11, '#995e50')
    k.at(edge - 0.046, 1.65, z, -Math.PI / 2, () => {
      k.box(0, 0, 0, 0.808, 1.138, 0.092, walnut)
      panel(k, 0, 0, 0.049, 0.757, 1.094, brass)
      panel(k, 0, 0, 0.052, 0.726, 1.051, 'glass:#809a95')
      k.box(0, 0.579, 0.082, 0.731, 0.038, 0.173, brass)
      panel(k, 0, 0.55, 0.154, 0.671, 0.023, '!#ffebbe')
    })
  }
}

function cubitts(k: Kit, w: number) {
  k.at(w / 2, 0.1, 0, 0, () => fittingRoom(k, w))
  const divider = w - 1.938,
    left = divider + 0.165,
    right = w - 0.267,
    x = (left + right) / 2,
    span = right - left
  fascia(k, w, pink, rose)
  pier(k, 0.155, 0.309, pink, rose)
  pier(k, divider, 0.33, pink, rose)
  pier(k, w - 0.134, 0.267, pink, rose)
  display(k, divider / 2 + 0.07, divider - 0.474)
  k.sign(divider / 2 + 0.07, 3.372, 0.139, 1.826, 0.342, 'CUBITTS', 'transparent', '#292d2c', 0, {
    font: 'Georgia,serif',
    weight: 500,
    height: 0.753,
    tracking: 0.1,
    border: false,
    raised: true,
  })
  k.sign(x, 3.372, 0.139, 0.459, 0.321, '18', 'transparent', '#332c23', 0, {
    font: 'Georgia,serif',
    border: false,
  })
  // The left-hand door sits under the patterned rectangular fanlight.
  shopReveal(k, x, [span / 2 - 0.094, 0.026], [span / 2, 0.137], 2.981, pink, 0.51)
  panel(k, x, 1.728, 0.047, span - 0.284, 2.479, plate)
  for (const s of sides) k.box(x + s * (span / 2 - 0.164), 2.671, 0.044, 0.133, 0.636, 0.061, pink)
  for (const s of sides) {
    k.box(x + s * (span / 2 - 0.163), 1.211, 0.044, 0.133, 2.24, 0.061, pink)
    for (const y of [0.346, 1.113, 1.874]) panel(k, x + s * (span / 2 - 0.163), y, 0.082, 0.075, 0.531, rose)
  }
  k.box(x, 0.294, 0.042, span - 0.395, 0.414, 0.052, pink)
  k.box(x, 2.348, 0.093, span, 0.088, 0.14, pink)
  handle(k, x - 0.407)
  for (let i = 0; i < 3; i++) {
    const r = 0.47 - i * 0.116
    for (let j = 0; j < 12; j++) {
      const a = (j * Math.PI) / 12,
        b = ((j + 1) * Math.PI) / 12
      stroke(
        k,
        x + r * Math.cos(a),
        2.394 + r * Math.sin(a),
        x + r * Math.cos(b),
        2.394 + r * Math.sin(b),
        0.091,
        0.019,
        '#816e54'
      )
    }
  }
  for (let i = 1; i < 8; i++) {
    const a = (i * Math.PI) / 8
    stroke(k, x, 2.393, x + 0.47 * Math.cos(a), 2.393 + 0.47 * Math.sin(a), 0.097, 0.018, '#94846d')
  }
}

function bar(k: Kit) {
  const wood = 'wood:#693e2c'
  lining(k, 3.593, 2.904, 7.352, '#995741', 'flags:#936a4d')
  // Walnut drinks shelves and a central menu mirror at the far end of
  // the narrow bar. Leave the middle of the dining room as an aisle.
  k.box(0, 1.479, -7.266, 3.241, 2.317, 0.082, wood)
  k.box(0, 1.721, -7.216, 1.095, 1.375, 0.036, 'glass:#465b54')
  const bottle = ['#647b4e', '#c77d35', '#83492a', '#467372']
  for (const s of sides) {
    for (let row = 0; row < 3; row++) {
      const y = 1.112 + 0.438 * row
      k.box(s * 1.11, y, -7.07, 0.986, 0.044, 0.298, wood)
      k.box(s * 1.11, y - 0.025, -6.968, 0.961, 0.011, 0.033, '!#ffd68e')
      for (let i = 0; i < 6; i++) {
        const x = s * 1.11 + (i - 2.5) * 0.145
        const c = bottle[(row + i + s + 1) % 4]
        k.cyl(x, y + 0.144, -7.036, 0.051, 0.053, 0.244, c, 7)
        k.cyl(x, y + 0.309, -7.036, 0.023, 0.028, 0.09, c, 7)
        k.cyl(x, y + 0.159, -7.036, 0.054, 0.054, 0.077, '#ebd3a0', 7)
      }
    }
    for (const z of [-1.728, -3.946]) {
      k.at(s * 1.097, 0, z, Math.PI / 2, () => bistro(k, wood, '#824434'))
      k.box(s * 1.097, 2.531, z, 0.017, 0.752, 0.017, brass)
      k.cyl(s * 1.097, 2.13, z, 0.121, 0.241, 0.197, '#94633c', 10)
      k.ball(s * 1.097, 2.051, z, 0.151, 0.133, 0.151, '!#ffca84')
    }
  }
  // Brass beer taps stand on the free side of the till.
  k.at(0, 0, -5.807, 0, () => counter(k, 3.157, pine, wood))
  k.cyl(-0.74, 1.141, -5.729, 0.049, 0.063, 0.398, brass, 8)
  k.box(-0.74, 1.332, -5.729, 0.589, 0.091, 0.097, brass)
  for (const x of [-0.948, -0.74, -0.532]) {
    k.box(x, 1.393, -5.668, 0.038, 0.191, 0.041, dark, 0.159)
    k.cyl(x, 1.307, -5.63, 0.059, 0.059, 0.074, line, 8, Math.PI / 2)
  }
  for (let i = -4; i <= 4; i++) k.box(i * 0.338, 0.493, -5.486, 0.238, 0.484, 0.022, i % 2 ? dark : '#435443')
}

// The restaurant designers confirm the Blue Boar arch survives.
// https://macaulaysinclair.com/case-study/permit-room-cambridge/
// Keep the barrel shallow over the street. Its ends spring from the
// old pilasters above head height, clear of both approach lines.
function permitRoom(k: Kit, w: number) {
  const x = w / 2,
    half = 1.268,
    spring = 2.205,
    rise = 0.718,
    rim = 0.365
  fascia(k, w, pine, dark)
  k.sign(x, 3.358, 0.143, 2.418, 0.374, 'PERMIT ROOM', 'transparent', '#f1d6a7', 0, {
    font: 'Georgia,serif',
    weight: 600,
    tracking: 0.044,
    height: 0.82,
    raised: true,
    border: false,
  })
  for (const s of sides) {
    const u = x + (s * (x + half)) / 2
    pier(k, u, x - half, pine, dark)
    panel(k, u, 1.584, 0.153, 0.729, 2.171, dark)
    k.box(u, 1.554, 0.154, 0.48, 0.756, 0.039, brass)
    panel(k, u, 1.554, 0.177, 0.428, 0.703, '#e1cfac', 0.73, 1.13)
    // Shallow glazed notice cases. Leave the changing menu unlettered.
    panel(k, u, 1.81, 0.183, 0.175, 0.032, '#703a27')
    for (let i = 0; i < 7; i++) {
      const y = 1.728 - 0.072 * i
      panel(k, u - 0.04, y, 0.184, 0.237 - (i % 3) * 0.031, 0.014, '#876344')
      panel(k, u + 0.141, y, 0.184, 0.038, 0.014, '#876344')
    }
    k.box(u, 2.145, 0.144, 0.562, 0.083, 0.093, dark)
    panel(k, u, 2.107, 0.189, 0.412, 0.013, '!#ffdaa0')
    k.box(x + s * (half + 0.047), spring - 0.048, rim / 2, 0.178, 0.096, rim, pine)
  }
  shopReveal(k, x, [half - 0.165, 0.014], [half, 0.151], spring, dark, 0.34)
  const point = (i: number, z: number, extra = 0): Point => {
    const t = (i * Math.PI) / 20
    return [x + (half + extra) * Math.cos(t), spring + (rise + extra) * Math.sin(t), z]
  }
  for (let i = 0; i < 20; i++) {
    const j = i + 1,
      a = point(i, 0.118),
      b = point(j, 0.118)
    sheet(k, b, a, [a[0], 3.003, a[2]], [b[0], 3.003, b[2]], pine)
    k.tri([x, spring, 0.024], point(i, 0.024), point(j, 0.024), plate)
    sheet(k, point(i, 0.024), point(i, rim), point(j, rim), point(j, 0.024), '#694922', 0.43, 0.92)
    sheet(k, point(i, rim), point(i, rim, 0.068), point(j, rim, 0.068), point(j, rim), '#555451')
    sheet(
      k,
      point(i, rim, 0.068),
      point(i, 0.115, 0.068),
      point(j, 0.115, 0.068),
      point(j, rim, 0.068),
      'metal:#575957'
    )
    if (i % 4 === 2) stroke(k, x, spring, a[0], a[1], 0.058, 0.026, '#8b7750')
  }
  k.at(x, 0.1, 0, 0, () => bar(k))
  for (const s of sides) {
    const u = x + s * 0.527
    // Keep the warm light behind the glass. The panelled leaves sit
    // back from the notice cases on either side of the entrance.
    panel(k, u, 2.073, 0.016, 0.015, 0.242, brass)
    panel(k, u, 1.886, 0.021, 0.196, 0.169, '!#ffcb7e')
    for (let i = 0; i < 3; i++) panel(k, u, 1.833 + 0.049 * i, 0.026, 0.225, 0.01, '#bc833f')
    k.box(u, 0.429, 0.04, 1.056, 0.657, 0.056, mustard)
    panel(k, u, 0.418, 0.074, 0.837, 0.483, ochre)
    k.box(u, 0.419, 0.071, 0.778, 0.426, 0.024, mustard)
    panel(k, u, 0.151, 0.078, 0.847, 0.063, brass)
    handle(k, x + s * 0.099)
  }
  panel(k, x, 1.463, 0.034, 2.152, 1.387, plate)
  for (const u of [-1.035, -0.051, 0.051, 1.035]) k.box(x + u, 1.152, 0.046, 0.099, 2.109, 0.057, mustard)
  for (const h of [0.761, 2.183]) k.box(x, h, 0.049, 2.182, 0.103, 0.061, mustard)
  panel(k, x, 2.201, 0.084, 2.142, 0.015, line)
}

export function trinity17(k: Kit, w: number, top: number) {
  const split = 0.535 * w
  k.at(w / 2, 0, wall, 0, () => upper(k, w, top))
  cubitts(k, split)
  k.at(split, 0, 0, 0, () => permitRoom(k, w - split))
}
