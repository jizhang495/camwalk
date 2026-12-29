import type { Kit } from './kit'
import { masonry, opening, panel, sheet, type Point } from './blocks/botolphMasonry'
import { sashWindow } from './blocks/sashWindow'

// Unit A, Joshua Taylor Building. Both elevations run left to right, +Z to
// the footway. Geograph 703658 fixes the corner and lights, 7375663 shows
// the current Market Street treatment and 7503109 the full Sidney return.
const green = 'enamel:#20513c'
const bead = 'enamel:#2e634b'
const iron = 'enamel:#28282b'
const paint = '#eae6db'
const wall = 'render:#ede6da'

// Measured turn from Market Street into Sidney Street, 87.91°. Meet each
// band at its own mitre instead of leaving a notch between the two fronts.
function corner(k: Kit, w: number) {
  const turn = Math.atan2(29.89, -9.08) - Math.atan2(3.28, 9.53)
  const edge = (y: number, depth: number): Point[] => [
    [w, y, depth],
    [w + Math.tan(turn / 2) * depth, y, depth],
    [w + Math.sin(turn) * depth, y, Math.cos(turn) * depth],
  ]
  let last = edge(-0.042, 0.178)
  function band(y: number, depth: number, tint: string) {
    const next = edge(y, depth)
    for (const i of [0, 1]) sheet(k, last[i], last[i + 1], next[i + 1], next[i], tint)
    last = next
  }
  band(0.26, 0.178, bead)
  band(0.26, 0.159, green)
  band(3.364, 0.159, green)
  band(3.364, 0.233, green)
  band(3.465, 0.233, green)
  band(3.465, 0.185, green)
  band(3.989, 0.185, green)
  band(3.989, 0.227, green)
  band(4.037, 0.227, green)
  band(4.037, 0.254, bead)
  band(4.137, 0.254, bead)
  band(4.137, 0.136, bead)
  band(7.984, 0.136, wall)
  band(7.984, 0.308, iron)
  band(8.132, 0.308, iron)
  band(8.132, 0.348, iron)
  band(8.182, 0.348, 'enamel:#434348')
  band(8.182, 0.136, iron)
  band(8.78, 0.136, wall)
  band(8.78, 0.188, '#cfc8bd')
  band(8.844, 0.188, '#cfc8bd')
  sheet(k, [w, 8.844, 0], last[0], last[1], last[2], '#cfc8bd')
}

// The short lights above the shop and in the dormers are fixed grids.
function light(k: Kit, x: number, y: number, z: number, w: number, h: number, columns: number) {
  panel(k, x, y, z, w, h, columns === 4 ? 'glass:#7b858d' : 'glass:#424956', 1, 0.66)
  for (const s of [-1, 1]) {
    k.box(x + s * (w / 2 - 0.022), y, z + 0.021, 0.044, h, 0.052, paint)
    k.box(x, y + s * (h / 2 - 0.022), z + 0.02, w - 0.088, 0.044, 0.046, paint)
  }
  for (let i = 1; i < columns; i++)
    k.box(x + (i / columns - 0.5) * w, y, z + 0.013, 0.024, h - 0.088, 0.028, paint)
  k.box(x, y, z + 0.019, w - 0.088, 0.03, 0.032, paint)
}

// The return reflects 18–19 and Waterstones. Across the surveyed turn at
// 4.07 m the distance to the opposite wall changes slope. Keep the UVs
// continuous across this whole frontage, including the three upper lights.
function sidneyPane(k: Kit, x: number, y: number, z: number, w: number, h: number, tint: string) {
  const l = x - w / 2
  const r = x + w / 2
  const lo = y - h / 2
  const hi = y + h / 2
  const uv = (u: number): [number, number] => [u - 4.07, 9.39 - (u - 4.07) * (u < 4.07 ? 0.208 : 0.047)]
  const a = uv(l)
  const b = uv(r)
  k.tri([l, lo, z], [r, lo, z], [r, hi, z], tint, [a, b, b], [1, 0.98, 0.68])
  k.tri([l, lo, z], [r, hi, z], [l, hi, z], tint, [a, b, a], [1, 0.68, 0.71])
}

function returnSash(k: Kit, x: number, y: number, w: number, h: number) {
  for (const s of [-1, 1]) {
    sidneyPane(k, x, y + (s * h) / 4, s > 0 ? 0.079 : 0.052, w, h / 2, 'streetWindow:#5b6974')
    k.box(x + s * (w / 2 - 0.018), y, 0.085, 0.036, h, 0.066, paint)
    k.box(x, y + (s * h) / 2, 0.087, w, 0.054, 0.064, iron)
  }
  k.box(x, y, 0.094, w, 0.045, 0.075, paint)
}

function upper(k: Kit, w: number, market: boolean) {
  // Recess the sashes into the new render, leaving the underlying shell
  // intact. The low row on Market sits immediately behind the fascia.
  const holes = market
    ? [0.136, 0.352, 0.569, 0.804].flatMap((u) => [
        opening((u - 0.5) * w, 1.305, 4.12, 4.997, 0.1),
        opening((u - 0.5) * w, 1.342, 5.776, 7.744, 0.1),
      ])
    : [opening(w * 0.226, 2.37, 4.296, 6.186, 0.1)]
  k.at(w / 2, 0, 0.136, 0, () => masonry(k, w, 4.1, 8.811, wall, holes, '#5d5650'))
  const end = market ? 0 : w
  const [l, r] = market ? [0, 0.136] : [0.136, 0]
  sheet(k, [end, 4.1, l], [end, 4.1, r], [end, 8.811, r], [end, 8.811, l], wall)
  for (const o of holes) {
    const x = w / 2 + o.x
    const h = o.head - o.sill
    const y = o.sill + h / 2
    panel(k, x, y, 0.033, o.w, h, iron)
    if (!market) {
      // The broad central sash and the two narrower flanking sashes share
      // one black casing. The painted fall pipe is well clear of the light.
      for (const s of [-1, 1]) {
        k.box(x + s * 1.115, y, 0.09, 0.14, h, 0.142, iron)
        k.box(x + s * 0.507, y, 0.084, 0.093, h, 0.104, iron)
        returnSash(k, x + s * 0.8, y, 0.47, h - 0.181)
      }
      returnSash(k, x, y, 0.907, h - 0.181)
      k.box(x, o.head - 0.054, 0.1, o.w, 0.109, 0.137, iron)
      k.box(x, o.head - 0.027, 0.17, o.w + 0.056, 0.046, 0.047, 'enamel:#4f4d49')
    } else if (h < 1) {
      light(k, x, y, 0.047, o.w - 0.105, h - 0.069, 3)
    } else {
      sashWindow(k, x, y, 0.038, o.w - 0.115, h - 0.094, 3, paint)
      k.box(x, o.head, 0.107, o.w + 0.105, 0.057, 0.119, iron)
    }
    if (h > 1) k.box(x, o.sill - 0.015, 0.125, o.w + 0.147, 0.066, 0.211, iron)
  }
  // The dentilled black cornice is below a second band of pale render.
  k.box(w / 2, 8.06, 0.143, w, 0.153, 0.33, iron)
  k.box(w / 2, 8.157, 0.165, w, 0.051, 0.367, 'enamel:#434348')
  const count = Math.round(w / 0.399)
  for (let i = 0; i < count; i++) k.box((w * (i + 0.5)) / count, 7.95, 0.203, 0.098, 0.087, 0.158, iron)
  k.box(w / 2, 8.812, 0.078, w, 0.064, 0.221, '#cfc8bd')
  for (const u of market ? [0.188, 0.5, 0.812] : [0.412, 0.631, 0.846]) {
    const x = w * u
    k.box(x, 9.25, -0.446, 1.412, 1.025, 1.296, iron)
    light(k, x, 9.277, 0.208, 1.224, 0.817, 4)
    k.box(x, 9.813, -0.305, 1.625, 0.163, 1.372, 'slate:#645854')
    k.box(x, 9.788, 0.39, 1.635, 0.116, 0.081, iron)
  }
}

// A continuous curved fall above each pane, with a separate rounded end
// to each stripe. Leave the door and the joinery between blinds uncovered.
function blind(k: Kit, a: number, b: number) {
  const n = 2 * Math.round((b - a) / 0.25 - 0.5) + 1
  const width = (b - a) / n
  for (const x of [a, b]) {
    const edge = x === a ? 1 : -1
    k.box(x + edge * 0.011, 3.211, 0.221, 0.022, 0.329, 0.161, green)
    k.rod(x, 3.025, 0.153, x, 3.025, 0.448, 0.013, green, 6)
  }
  for (let i = 0; i < n; i++) {
    const l = a + width * i
    const r = l + width
    const c = i % 2 ? '#f4f2e9' : '#378447'
    sheet(k, [l, 3.305, 0.343], [r, 3.305, 0.343], [r, 3.403, 0.154], [l, 3.403, 0.154], c)
    sheet(k, [l, 3.176, 0.431], [r, 3.176, 0.431], [r, 3.305, 0.343], [l, 3.305, 0.343], c)
    sheet(k, [l, 3.033, 0.46], [r, 3.033, 0.46], [r, 3.176, 0.431], [l, 3.176, 0.431], c)
    sheet(k, [l + 0.019, 2.991, 0.46], [r - 0.019, 2.991, 0.46], [r, 3.033, 0.46], [l, 3.033, 0.46], c)
    k.tri([l + 0.019, 2.991, 0.46], [(l + r) / 2, 2.976, 0.46], [r - 0.019, 2.991, 0.46], c)
  }
}

function shop(k: Kit, w: number, centre: number) {
  for (const x of [0.02, w - 0.02]) k.box(x, 1.677, 0.075, 0.04, 3.435, 0.167, green)
  k.box(w / 2, 3.754, 0.079, w, 0.712, 0.211, green)
  k.box(w / 2, 4.087, 0.115, w, 0.1, 0.278, bead)
  k.box(w / 2, 4.014, 0.113, w, 0.05, 0.228, green)
  k.box(w / 2, 3.414, 0.109, w, 0.101, 0.249, green)
  k.box(centre, 3.998, 0.255, 3.162, 0.032, 0.059, iron)
  k.box(centre, 3.978, 0.259, 2.963, 0.01, 0.028, '!#fff5d8')
  k.sign(centre, 3.725, 0.201, 3.177, 0.515, 'PIZZA PILGRIMS', 'transparent', '#fff8ee', 0, {
    font: 'Arial, sans-serif',
    weight: 900,
    height: 1.03,
    raised: true,
    border: false,
  })
}

function post(k: Kit, x: number, w: number) {
  k.box(x, 1.679, 0.075, w, 3.411, 0.17, green)
  k.box(x, 0.13, 0.079, w + 0.042, 0.26, 0.199, bead)
  for (const y of [0.297, 0.599, 3.305]) k.box(x, y, 0.089, w + 0.053, 0.055, 0.182, green)
}

// Thin layers in front of the survey wall. The pane is 12.5 cm out,
// leaving the paving, landing and passage entirely outside the display.
function casework(k: Kit, a: number, b: number) {
  const x = (a + b) / 2
  const w = b - a
  k.box(x, 0.215, 0.052, w, 0.683, 0.168, green)
  for (const y of [0.163, 0.507, 0.576]) k.box(x, y, 0.079, w, 0.04, 0.148, bead)
  panel(k, x, 1.975, 0.125, w, 2.784, 'plateGlass:#b8c5c5')
}

// Pale brick piers, counter shelving and hanging lights are visible
// through the return glazing. Keep the fittings behind the table rail.
function shelf(k: Kit, x: number, y: number, w: number, seed: number) {
  k.box(x, y, 0.041, w, 0.042, 0.052, '#996541')
  const stock = ['#ece0bf', '#8d9b54', '#b88047', '#467262', '#c4dcc9', '#a7452b']
  const n = Math.floor(w / 0.122)
  for (let j = 0; j < n; j++) {
    const u = x + ((j + 0.5) / n - 0.5) * w
    const c = stock[(j + seed) % stock.length]
    const h = 0.114 + ((j * 5 + seed) % 7) * 0.014
    panel(k, u, y + 0.021 + h / 2, 0.045, 0.081, h, c, 0.77, 1)
    panel(k, u, y + 0.055 + h, 0.041, 0.035, 0.068, c)
    if (j % 2) panel(k, u, y + 0.03 + h / 2, 0.049, 0.079, 0.048, '#f2dfbd')
  }
}

function tables(k: Kit, a: number, b: number, count: number, pier: number, sidney = false) {
  casework(k, a, b)
  const mid = (a + b) / 2
  const brick = 'stock:#b9a386:#b5a38d:0.67'
  if (sidney) sidneyPane(k, mid, 2.154, 0.014, b - a, 2.468, 'streetWindow:#abb4af')
  else panel(k, mid, 2.154, 0.014, b - a, 2.468, 'glass:#65767a', 0.74, 0.46)
  panel(k, mid, 0.774, 0.017, b - a, 0.363, '#824934', 0.46, 1)
  const side = pier > mid ? -1 : 1
  const cabinet = pier + side * 0.92
  panel(k, cabinet, 1.987, 0.024, 1.258, 1.978, '#443931', 0.65, 0.91)
  for (let j = 0; j < 3; j++) shelf(k, cabinet, 1.292 + j * 0.368, 1.175, j * 2 + count)
  for (const s of [-1, 1]) {
    k.box(cabinet + s * 0.604, 1.982, 0.041, 0.047, 1.99, 0.049, '#795435')
    k.box(mid + (s * (b - a - 0.127)) / 2, 1.958, 0.044, 0.126, 2.752, 0.06, brick)
  }
  k.box(pier, 2.091, 0.031, 0.585, 2.553, 0.041, brick)
  k.box(pier, 2.764, 0.054, 0.68, 0.11, 0.033, '#897d66')
  k.box(mid, 1.188, 0.049, b - a, 0.08, 0.042, '#835338')
  k.box(mid, 2.86, 0.054, b - a, 0.117, 0.068, '#625142')
  k.box(mid, 2.788, 0.054, b - a, 0.033, 0.042, '#c3935d')
  const bulbs = Math.round((b - a) / 0.385)
  for (let j = 0; j < bulbs; j++) {
    const u = (j + 0.5) / bulbs
    const x = a + (b - a) * u
    const drop = 0.076 + 0.14 * Math.sin(Math.PI * u)
    k.box(x, 2.795 - drop / 2, 0.078, 0.011, drop, 0.011, iron)
    k.cyl(x, 2.767 - drop, 0.078, 0.028, 0.028, 0.055, '!#ffce81', 6)
  }
  const width = (b - a) / count
  for (let i = 0; i < count; i++) {
    const x = a + (i + 0.5) * width
    const cloth = Math.min(1.284, width * 0.909)
    k.box(x, 0.935, 0.085, cloth, 0.184, 0.048, '#287253')
    k.box(x, 0.71, 0.083, 0.063, 0.281, 0.054, iron)
    const checks = Math.round(cloth / 0.046)
    for (let j = 0; j < 4; j++)
      for (let m = j % 2; m < checks; m += 2) {
        const u = x + ((m + 0.5) / checks - 0.5) * cloth
        panel(k, u, 0.866 + j * 0.046, 0.113, cloth / checks, 0.046, j % 2 ? '#abc9ad' : '#e8f0dc')
      }
    for (const s of [-1, 1]) {
      const chair = x + s * cloth * 0.39
      const timber = ['#a34c33', '#806343', '#626445'][(i + (s + 1) / 2) % 3]
      k.box(chair, 1.297, 0.079, 0.235, 0.081, 0.038, timber, 0, 0, -s * 0.089)
      for (const d of [-1, 1]) k.box(chair + d * 0.094, 1.043, 0.078, 0.031, 0.496, 0.033, timber)
      k.cyl(x + s * 0.165, 1.093, 0.078, 0.032, 0.032, 0.133, 'glass:#a8bfc2', 6)
    }
    k.box(x, 1.137, 0.083, 0.068, 0.227, 0.055, i % 2 ? '#9c3927' : '#466e41')
    k.box(x, 1.275, 0.083, 0.032, 0.069, 0.031, '#cdc39b')
    const y = 2.23 + (i % 2) * 0.178
    k.box(x, (2.95 + y) / 2, 0.061, 0.018, 2.95 - y, 0.02, iron)
    sheet(
      k,
      [x - 0.162, y, 0.093],
      [x + 0.162, y, 0.093],
      [x + 0.046, y + 0.157, 0.067],
      [x - 0.046, y + 0.157, 0.067],
      iron
    )
    k.box(x, y - 0.018, 0.081, 0.244, 0.036, 0.036, '!#ffe0a3')
  }
}

// The pale stacks and reclaimed timber counter canopy are distinctive
// to the kitchen on Sidney. Use small faces for the lid edges and vents.
function kitchen(k: Kit, a: number, b: number) {
  casework(k, a, b)
  const w = b - a
  sidneyPane(k, a + w / 2, 1.455, 0.014, w, 1.792, 'streetWindow:#626864')
  shelf(k, a + 0.68, 1.619, 1.196, 3)
  shelf(k, a + 0.68, 1.957, 1.196, 1)
  for (let j = 0; j < 4; j++) {
    const x = a + w * (0.377 + 0.165 * j)
    panel(k, x, 1.908, 0.027, w * 0.132, 0.702, j % 2 ? 'metal:#6f7670' : '#4a433c', 0.76, 0.4)
    k.box(x, 2.176, 0.05, 0.16, 0.028, 0.021, '!#ffdc96')
  }
  const timber = ['#b18d67', '#cab293', '#947353', '#b59777', '#debe98']
  const planks = 38
  for (let i = 0; i < planks; i++) {
    const x = a + ((i + 0.5) * w) / planks
    k.box(x, 2.841, 0.053, w / planks - 0.006, 1.06, 0.066, timber[(i * 3 + (i % 4)) % 5])
    if (i % 3 === 1) panel(k, x, 2.416, 0.091, 0.018, 0.019, '#605047')
  }
  k.box(a + w / 2, 2.3, 0.053, w, 0.06, 0.087, iron)
  k.box(a + w / 2, 1.566, 0.053, w, 0.053, 0.088, '#aca598')
  for (let j = 0; j < 5; j++) {
    const x = a + w * (0.63 + j * 0.055)
    k.box(x, 1.659, 0.057, 0.213, 0.125, 0.061, '#dcd7cb')
  }
  for (let i = 0; i < 10; i++) {
    const x = a + ((i + 0.5) * w) / 10
    const rows = [11, 12, 11, 11, 11, 12, 11, 11, 13, 11][i]
    const width = w / 10 - 0.027
    k.box(x, 0.59 + 0.04 * rows, 0.057, width, rows * 0.08, 0.081, '#969a9d')
    for (let j = 0; j < rows; j++) {
      const y = 0.631 + j * 0.08
      panel(k, x, y, 0.102, width, 0.076, '#fffefa', 0.9, 1)
      for (const s of [-1, 1]) panel(k, x + s * 0.065, y, 0.106, 0.021, 0.021, '#51504c')
    }
  }
}

export function unitMarket(k: Kit, w: number) {
  upper(k, w, true)
  corner(k, w)
  shop(k, w, w * 0.53)
  k.sign(w - 0.856, 5.322, 0.158, 1.525, 0.238, 'MARKET STREET', '#e8e5d6', '#27231f')
  // Keep the double doors on shopApproaches' .433 axis. The glass is
  // behind the two flanking frames, with no stallboard over the threshold.
  const mid = w * 0.433
  const left = mid - 0.827
  const right = mid + 0.827
  for (const x of [0.115, left, right, w - 0.115]) post(k, x, 0.176)
  panel(k, mid, 1.687, 0.021, 1.56, 3.38, 'glass:#596863', 0.62, 1.1)
  for (const y of [0.347, 1.272, 2.58]) k.box(mid, y, 0.032, 1.56, 0.067, 0.019, '#98704a')
  for (const s of [-1, 1]) {
    k.box(mid + s * 0.63, 1.479, 0.044, 0.173, 2.884, 0.024, 'stock:#c2af98')
    k.box(mid + s * 0.372, 2.514, 0.05, 0.203, 0.035, 0.022, '!#ffcd85')
  }
  panel(k, mid, 1.687, 0.068, 1.5, 3.38, 'plateGlass:#bdd0cd')
  for (const y of [0.088, 2.697]) k.box(mid, y, 0.077, 1.51, 0.105, 0.091, green)
  k.box(mid, 1.348, 0.074, 0.082, 2.696, 0.094, green)
  for (const s of [-1, 1]) {
    const x = mid + s * 0.151
    k.cyl(x, 1.171, 0.13, 0.023, 0.023, 0.612, 'metal:#d8ad71', 8)
    for (const y of [0.902, 1.436]) k.box(x, y, 0.083, 0.044, 0.044, 0.094, 'metal:#b28854')
  }
  tables(k, 0.198, left - 0.084, 2, 1.32)
  tables(k, right + 0.084, w - 0.198, 3, w - 1.394)
  blind(k, 0.198, left - 0.084)
  for (let i = 0; i < 3; i++) {
    const width = (w - 0.198 - right - 0.084) / 3
    const x = right + 0.084 + width * i
    if (i) k.box(x, 1.968, 0.131, 0.042, 2.788, 0.045, green)
    blind(k, x + (i ? 0.017 : 0), x + width - (i < 2 ? 0.017 : 0))
  }
}

export function unitSidney(k: Kit, w: number) {
  upper(k, w, false)
  shop(k, w, w * 0.503)
  k.sign(1.309, 4.797, 0.158, 1.847, 0.281, 'SIDNEY STREET', '#e8e5d6', '#27231f')
  const pipe = w * 0.436
  const zinc = '#d3c8b9'
  k.cyl(pipe, 6.19, 0.197, 0.051, 0.051, 3.592, zinc, 8)
  k.rod(pipe, 4.395, 0.197, pipe + 0.109, 4.23, 0.197, 0.051, zinc, 8)
  k.cyl(pipe + 0.109, 4.181, 0.197, 0.051, 0.051, 0.127, zinc, 8)
  for (const y of [4.405, 4.719, 5.976, 7.945]) k.cyl(pipe, y, 0.197, 0.065, 0.065, 0.061, '#b9ac9a', 8)
  k.box(pipe, 8.27, 0.191, 0.254, 0.189, 0.151, zinc)
  k.box(pipe, 8.377, 0.205, 0.302, 0.044, 0.189, iron)
  // In the 2023 return the wide post falls just to the right of the pipe,
  // between the tables and the kitchen. A single iron bar divides the pass.
  const pier = w * 0.469
  const bar = w * 0.752
  post(k, 0.115, 0.176)
  post(k, pier, 0.362)
  post(k, w - 0.151, 0.24)
  tables(k, 0.198, pier - 0.177, 3, pier * 0.706, true)
  kitchen(k, pier + 0.177, w - 0.266)
  k.box(bar, 1.968, 0.131, 0.042, 2.788, 0.045, green)
  blind(k, 0.198, pier - 0.177)
  blind(k, pier + 0.177, bar - 0.017)
  blind(k, bar + 0.017, w - 0.266)
  const blade = w - 0.435
  k.rod(blade, 3.995, 0.214, blade, 3.697, 0.91, 0.016, iron, 6)
  k.box(blade, 3.681, 0.619, 0.053, 0.041, 0.908, iron)
  k.box(blade, 3.327, 0.765, 0.143, 0.565, 0.396, '#f6f2e5')
  for (const s of [-1, 1])
    k.sign(
      blade + s * 0.076,
      3.327,
      0.765,
      0.535,
      0.132,
      'PIZZA PILGRIMS',
      '#185035',
      '#fff7e8',
      (s * Math.PI) / 2,
      {
        vertical: true,
        font: 'Arial, sans-serif',
        height: 0.82,
        border: false,
      }
    )
}
