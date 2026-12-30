import type { Kit } from './kit'
import { masonry, opening, panel, sheet, type Point } from './blocks/botolphMasonry'
import { sashWindow } from './blocks/sashWindow'
import { counter } from './blocks/displayJoinery'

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
const turn = Math.atan2(29.89, -9.08) - Math.atan2(3.28, 9.53)
function corner(k: Kit, w: number) {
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

// The plate sits just outside the sill. Both streets look through to
// the same dining room.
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
  k.box(x, y, -0.021, w, 0.042, 0.218, '#996541')
  const stock = ['#ece0bf', '#8d9b54', '#b88047', '#467262', '#c4dcc9', '#a7452b']
  const n = Math.floor(w / 0.122)
  for (let j = 0; j < n; j++) {
    const u = x + ((j + 0.5) / n - 0.5) * w
    const c = stock[(j + seed) % stock.length]
    const h = 0.114 + ((j * 5 + seed) % 7) * 0.014
    k.box(u, y + 0.021 + h / 2, 0, 0.081, h, 0.081, c)
    k.box(u, y + 0.055 + h, 0, 0.035, 0.068, 0.035, c)
    if (j % 2) panel(k, u, y + 0.03 + h / 2, 0.042, 0.079, 0.048, '#f2dfbd')
  }
}

function cover(k: Kit, i: number) {
  const timber = ['#a34c33', '#806343', '#626445'][i % 3]
  k.cyl(0, 0.16, 0, 0.171, 0.211, 0.048, iron, 8)
  k.cyl(0, 0.493, 0, 0.043, 0.043, 0.641, iron, 8)
  k.box(0, 0.826, 0, 0.859, 0.172, 0.747, '#287253')
  // Checked cloth continues from the front hem onto the tabletop.
  for (let j = 0; j < 10; j++) {
    const x = (j - 4.5) * 0.086
    for (let n = 0; n < 2; n++)
      if (j % 2 === n) panel(k, x, 0.783 + n * 0.086, 0.376, 0.086, 0.086, n ? '#abc9ad' : '#e8f0dc')
    for (let n = j % 2; n < 8; n += 2) {
      const z = 0.374 - n * 0.0935
      sheet(
        k,
        [x - 0.043, 0.914, z],
        [x + 0.043, 0.914, z],
        [x + 0.043, 0.914, z - 0.0935],
        [x - 0.043, 0.914, z - 0.0935],
        j % 2 ? '#e8f0dc' : '#abc9ad'
      )
    }
  }
  for (const s of [-1, 1]) {
    const x = s * 0.487
    k.box(x, 0.592, 0, 0.38, 0.048, 0.414, timber)
    for (const t of [-1, 1]) {
      k.box(x - s * 0.144, 0.358, t * 0.163, 0.031, 0.454, 0.031, timber)
      k.box(x + s * 0.153, 0.599, t * 0.163, 0.031, 0.934, 0.031, timber)
    }
    k.box(x + s * 0.153, 1.038, 0, 0.055, 0.132, 0.401, timber)
    k.cyl(s * 0.311, 0.99, 0.119, 0.043, 0.034, 0.154, 'plateGlass:#b7d6d4', 7)
  }
  // A mix of set tables, shared pizza and drinks along the windows.
  if (i % 3 === 1) {
    for (const s of [-1, 1]) {
      k.cyl(s * 0.241, 0.927, -0.075, 0.138, 0.099, 0.022, paint, 10)
      k.cyl(s * 0.241, 0.939, -0.075, 0.108, 0.108, 0.006, '#dad4c8', 10)
      k.box(s * 0.241, 0.949, -0.075, 0.073, 0.014, 0.194, '#e2ab76', 0, s * 0.19)
    }
  } else {
    k.cyl(0, 0.934, 0.039, 0.217, 0.217, 0.032, '#e0b074', 12)
    k.cyl(0, 0.952, 0.039, 0.193, 0.193, 0.009, '#d38042', 12)
    for (let j = 0; j < 6; j++)
      k.cyl(
        0.134 * Math.cos(j),
        0.961,
        0.039 + 0.134 * Math.sin(j),
        0.039,
        0.039,
        0.01,
        j % 2 ? '#bd4225' : '#ffe3aa',
        6
      )
  }
  k.box(0.181, 1.023, -0.251, 0.073, 0.217, 0.073, i % 2 ? '#a63a20' : '#476542')
  k.box(0.181, 1.16, -0.251, 0.031, 0.057, 0.031, '#d6cba8')
  const y = 2.271 + (i % 2) * 0.169
  k.box(0, (3.378 + y) / 2, 0, 0.017, 3.378 - y, 0.017, iron)
  k.cyl(0, y, 0, 0.046, 0.175, 0.169, iron, 12)
  k.cyl(0, y - 0.085, 0, 0.152, 0.152, 0.019, 'light:#ffd19a', 12)
}

function tables(k: Kit, a: number, b: number, count: number, sidney = false) {
  casework(k, a, b)
  const mid = (a + b) / 2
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
  // Leave the corner to the last Market Street table.
  const start = sidney ? a + 1.198 : a
  for (let i = 0; i < count; i++) {
    const x = start + ((i + 0.5) * (b - start)) / count
    k.at(x, 0, -0.747, 0, () => cover(k, i))
  }
}

function diningRoom(k: Kit, w: number, d: number) {
  const edge = w + d * Math.cos(turn)
  const z = -d * Math.sin(turn)
  const brick = 'stock:#b9a386:#b5a38d:0.67'
  sheet(k, [0, 0.137, 0], [w, 0.137, 0], [edge, 0.137, z], [0, 0.137, z], '#a5795b')
  sheet(k, [0, 3.396, z], [edge, 3.396, z], [w, 3.396, 0], [0, 3.396, 0], '#ecd9c1')
  k.box(0.052, 1.768, z / 2, 0.104, 3.29, -z, brick)
  k.box(edge / 2, 1.768, z + 0.072, edge, 3.29, 0.143, brick)
  k.box(0.137, 0.698, z / 2, 0.084, 1.104, -z, green)
  k.box(edge / 2, 0.698, z + 0.136, edge, 1.104, 0.123, green)
  // A row of framed prints above the wall panelling. The individual
  // graphics are estimates, drawn as cut paper shapes.
  for (const [i, u] of [1.273, 2.487, 3.701, 4.915, 6.129].entries()) {
    const ink = i % 2 ? '#31654b' : '#b34c34'
    k.at(0.114, i % 2 ? 2.168 : 2.044, -u, Math.PI / 2, () => {
      k.box(0, 0, 0, 0.843, 1.012, 0.048, '#573823')
      panel(k, 0, 0, 0.028, 0.763, 0.932, '#ebd8ac')
      panel(k, 0, 0.318, 0.033, 0.557, 0.036, ink)
      if (i % 2) {
        for (const x of [-0.177, 0, 0.177]) {
          panel(k, x, -0.06, 0.036, 0.137, 0.263, x ? ink : '#b34c34')
          panel(k, x, 0.138, 0.036, 0.059, 0.137, x ? ink : '#b34c34')
          panel(k, x, -0.041, 0.038, 0.115, 0.064, paint)
        }
      } else {
        k.cyl(0, 0.026, 0.036, 0.228, 0.228, 0.009, ink, 14, Math.PI / 2)
        for (let j = 0; j < 3; j++) {
          const angle = i + (j * Math.PI * 2) / 3
          k.cyl(
            0.119 * Math.cos(angle),
            0.026 + 0.119 * Math.sin(angle),
            0.044,
            0.048,
            0.048,
            0.006,
            paint,
            7,
            Math.PI / 2
          )
        }
      }
      for (const y of [-0.295, -0.354]) panel(k, 0, y, 0.033, y < -0.3 ? 0.271 : 0.464, 0.015, ink)
    })
  }
  for (const x of [1.442, 3.352, 5.262]) {
    k.at(x, 0, -3.697, 0, () => cover(k, Math.floor(x)))
    k.at(x, 0, -5.477, 0, () => cover(k, Math.floor(x) + 1))
  }
  k.at(3.294, 0.137, -7.383, 0, () => counter(k, 5.051, green, '#d1a166'))
  for (const x of [1.741, 4.601]) {
    k.at(x, 0, z + 0.291, 0, () => {
      k.box(0, 1.81, -0.127, 2.398, 1.509, 0.041, '#483729')
      for (let j = 0; j < 3; j++) shelf(k, 0, 1.283 + j * 0.393, 2.37, j)
    })
  }
  k.sign(3.281, 2.868, z + 0.204, 3.173, 0.469, 'PIZZA PILGRIMS', '#20513c', paint)
  // Tiled mouth of the pizza oven facing the dining room.
  k.box(8.028, 0.694, -7.978, 2.452, 1.121, 1.755, green)
  k.box(8.028, 1.255, -7.978, 2.518, 0.089, 1.926, '#beaf98')
  k.cyl(8.028, 1.714, -7.874, 0.579, 1.018, 0.856, '#d9c5af', 16)
  k.cyl(8.028, 2.766, -7.874, 0.212, 0.247, 1.273, 'metal:#393d38', 10)
  // Brick arch, hearth and split logs inside the dark oven mouth.
  k.at(8.028, 1.319, -6.841, 0, () => {
    k.box(0, 0.103, -0.181, 1.024, 0.206, 0.331, '#39271d')
    k.box(0, -0.012, -0.041, 1.411, 0.063, 0.402, '#8e7161')
    for (let i = 0; i < 11; i++) {
      const a = (i * Math.PI) / 11
      const b = ((i + 1) * Math.PI) / 11
      k.tri(
        [0, 0.201, -0.012],
        [0.512 * Math.cos(a), 0.201 + 0.318 * Math.sin(a), -0.012],
        [0.512 * Math.cos(b), 0.201 + 0.318 * Math.sin(b), -0.012],
        '#39271d'
      )
      const mid = (a + b) / 2
      k.box(
        0.57 * Math.cos(mid),
        0.201 + 0.371 * Math.sin(mid),
        -0.243,
        0.117,
        0.148,
        0.529,
        i % 2 ? '#b35938' : '#cb8555',
        0,
        0,
        mid
      )
    }
    for (const s of [-1, 1]) {
      k.box(s * 0.571, 0.105, -0.119, 0.118, 0.213, 0.281, '#b35938')
      k.box(s * 0.186, 0.093, 0.04, 0.463, 0.072, 0.104, '#70422b', 0, 0, s * 0.186)
    }
    for (let j = -3; j <= 3; j++) {
      const x = j * 0.121
      const depth = 0.003 * j
      k.tri(
        [x - 0.114, 0.067, depth],
        [x + 0.104, 0.067, depth],
        [x + 0.061, 0.24 + 0.093 * Math.cos(4 * j), depth],
        j % 2 ? 'light:#ef7029' : 'light:#ffb347'
      )
    }
  })
}

// The pale stacks and reclaimed timber counter canopy are distinctive
// to the kitchen on Sidney. Use small faces for the lid edges and vents.
function kitchen(k: Kit, a: number, b: number) {
  casework(k, a, b)
  const w = b - a
  k.box(a + w / 2, 0.362, -0.312, w, 0.451, 0.643, green)
  k.box(a + w / 2, 0.593, -0.312, w, 0.059, 0.686, '#b7a98a')
  shelf(k, a + 0.68, 1.619, 1.196, 3)
  shelf(k, a + 0.68, 1.957, 1.196, 1)
  for (const x of [a + 0.091, a + 1.273]) k.box(x, 1.937, 0.041, 0.038, 0.703, 0.042, iron)
  for (let j = 0; j < 4; j++) {
    const x = a + w * (0.377 + 0.165 * j)
    k.box(x, 2.273, 0.05, 0.16, 0.028, 0.021, '!#ffdc96')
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
    k.box(x, 0.59 + 0.04 * rows, -0.114, width, rows * 0.08, 0.423, '#dcd9cd')
    for (let j = 0; j < rows; j++) {
      const y = 0.631 + j * 0.08
      panel(k, x, y, 0.102, width, 0.076, '#fffefa', 0.9, 1)
      for (const s of [-1, 1]) panel(k, x + s * 0.065, y, 0.106, 0.021, 0.021, '#51504c')
    }
  }
}

export function unitMarket(k: Kit, w: number, depth: number) {
  diningRoom(k, w, depth - 0.059)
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
  k.box(mid, 0.065, 0.071, 1.559, 0.136, 0.213, '#8a8171')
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
  tables(k, 0.198, left - 0.084, 2)
  tables(k, right + 0.084, w - 0.198, 3)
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
  tables(k, 0.198, pier - 0.177, 2, true)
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
