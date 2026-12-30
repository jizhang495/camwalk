import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { side, type Plot } from '../regional/fitzroyParts'
import { level } from '../regional/fitzroySouthParts'
import { toward } from '../regional/fitzroySouthPlan'
import type { WindowDisplay } from './shopDisplays'

// Fitzroy Street. The front fixtures and the rest of each room share a
// floor plan. Stock, partitions and layout beyond the glass are estimates.
const ivory = '#f6efe1',
  oak = '#b78b5f',
  ink = '#252529'
const both = [-1, 1]

function pendant(k: Kit, x: number, top: number) {
  const y = Math.min(2.1, top - 0.52)
  k.box(x, (top + y) / 2, -0.227, 0.014, top - y, 0.014, ink)
  k.cyl(x, y, -0.227, 0.062, 0.157, 0.169, ink, 8)
  k.cyl(x, y - 0.085, -0.227, 0.142, 0.142, 0.014, 'light:#ffdd9d', 8)
}

function menu(k: Kit, x: number) {
  const width = 0.682
  k.box(x, 1.725, -0.79, width, 0.583, 0.052, ink)
  for (let j = 0; j < 5; j++) {
    const y = 1.914 - j * 0.09
    k.box(x - 0.098 * width, y, -0.759, (j % 2 ? 0.54 : 0.63) * width, j ? 0.015 : 0.038, 0.006, ivory)
    k.box(x + 0.35 * width, y, -0.759, 0.08 * width, 0.021, 0.006, ivory)
  }
}

// The Backway has two little hanging cards and a central pendant.
// N Chadwick, 28 May 2018, https://www.geograph.org.uk/photo/5941828
export const backway: WindowDisplay = (k, w, top) => {
  for (const x of [-w * 0.371, w * 0.056]) {
    for (const s of both) k.box(x + s * 0.205, (top + 1.614) / 2, 0.161, 0.009, top - 1.614, 0.009, ink)
    k.box(x, 1.172, 0.161, 0.584, 0.894, 0.025, x < 0 ? '#ccb483' : '#93b9bc')
    k.box(x, 0.851, 0.177, 0.558, 0.195, 0.013, ivory)
    if (x < 0) {
      k.cyl(x, 1.267, 0.183, 0.191, 0.191, 0.01, ivory, 12, Math.PI / 2)
      for (const s of both) k.cyl(x + s * 0.061, 1.267, 0.196, 0.089, 0.089, 0.011, '#a35a2d', 9, Math.PI / 2)
      continue
    }
    k.tri([x - 0.102, 1.05, 0.184], [x + 0.102, 1.05, 0.184], [x - 0.144, 1.33, 0.184], ivory)
    k.tri([x + 0.102, 1.05, 0.184], [x + 0.144, 1.33, 0.184], [x - 0.144, 1.33, 0.184], ivory)
    k.box(x, 1.331, 0.184, 0.312, 0.045, 0.008, ink)
  }
}

// Four tiers under a continuous strip of light. Keep the price tickets
// between the glazing bars and stagger the devices behind them.
// Keith Edkins, 6 June 2015, https://www.geograph.org.uk/photo/4512671
export const devices: WindowDisplay = (k, w, _top, panes) => {
  const pitch = w / panes
  for (const s of both) {
    k.box(s * (w / 2 - 0.128), 1.395, -0.064, 0.034, 1.943, 0.391, 'metal:#47494b')
    k.box(s * (w / 2 - 0.363), 2.074, 0.187, 0.401, 0.612, 0.014, s < 0 ? '#a22229' : '#b88023')
    for (let i = 0; i < 5; i++)
      k.box(
        s * (w / 2 - 0.363),
        2.256 - i * 0.086,
        0.197,
        i % 2 ? 0.205 : 0.322,
        i ? 0.019 : 0.053,
        0.006,
        ivory
      )
  }
  k.box(0, 2.412, -0.032, w - 0.14, 0.043, 0.095, 'light:#fff2c7')
  k.box(0, 0.49, 0.163, w - 0.12, 0.13, 0.06, '#759f37')
  for (let row = 0; row < 4; row++) {
    const y = 0.617 + row * 0.396,
      z = 0.037 - row * 0.097
    k.box(0, y - 0.024, z, w - 0.098, 0.048, 0.336, 'metal:#68635f')
    for (let i = 0; i < panes; i++) {
      const large = row === 3 || (row === 1 && i !== 1)
      const n = large ? 3 : 6
      for (let j = 0; j < n; j++) {
        const x = pitch * (i + (j + 0.5) / n) - w / 2,
          width = large ? 0.296 : 0.092,
          h = (large ? 0.186 : 0.154) + ((j + i) % 3) * 0.011
        const casing = (j + row + i) % 4 === 0 ? '#d5d1c9' : ink
        k.box(x, y + h / 2, z, width, h, 0.034, casing, -0.218)
        k.box(x, y + h / 2, z + 0.019, width - 0.014, h - 0.024, 0.007, 'glass:#34424a', -0.218)
        if (large) k.box(x, y + 0.015, z + 0.056, width, 0.03, 0.182, casing)
        k.box(x, y + 0.049, z + 0.136, 0.121, 0.096, 0.012, ivory, -0.26)
        k.box(x, y + 0.073, z + 0.137, 0.1, 0.015, 0.009, '#b32e39', -0.26)
      }
    }
  }
}

const glass = 'plateGlass:#b6cccb'
const cherry = '#af292a'

function register(k: Kit, x: number, y: number, z: number) {
  k.box(x, y + 0.06, z, 0.421, 0.12, 0.308, ink)
  k.box(x, y + 0.14, z, 0.08, 0.16, 0.06, 'metal:#838783')
  k.box(x, y + 0.32, z, 0.435, 0.274, 0.04, ink, -0.17)
  k.box(x + 0.331, y + 0.072, z + 0.08, 0.097, 0.093, 0.16, '#434446', 0.28)
}

// The counter runs obliquely across the back, facing the corner door.
// The pastry case, back bar and checked floor follow the 2017 photos
// in https://chelsham-garage.co.uk/nero%20tour%20459.html.
function coffeeBar(k: Kit) {
  const brass = 'metal:#c09e77'
  k.box(0, 0.008, 0.88, 4.62, 0.016, 1.54, ivory)
  for (let i = 0; i < 12; i++)
    for (let j = i % 2; j < 4; j += 2)
      k.box((i - 5.5) * 0.385, 0.019, 0.88 + (j - 1.5) * 0.385, 0.379, 0.012, 0.379, ink)
  k.box(0, 0.429, 0, 4.64, 0.858, 0.723, '#583529')
  k.box(0, 0.878, 0, 4.69, 0.092, 0.803, ink)
  k.box(0, 0.17, 0.366, 4.64, 0.044, 0.042, brass)
  register(k, 1.51, 0.924, 0.03)
  // Two levels of bakes inside a brass-edged glass case.
  k.box(-0.832, 1.19, 0.351, 2.86, 0.55, 0.008, glass)
  k.box(-0.832, 1.467, 0, 2.86, 0.008, 0.71, glass)
  k.box(-0.832, 1.179, 0.027, 2.86, 0.021, 0.59, ivory)
  for (const x of [-2.26, 0.597]) k.box(x, 1.2, 0.03, 0.022, 0.56, 0.681, brass)
  k.box(-0.832, 1.464, 0.335, 2.86, 0.036, 0.047, 'light:#ffdfa2')
  for (let i = 0; i < 7; i++) {
    const x = (i - 3) * 0.392 - 0.832
    k.box(x, 0.977, 0.072, 0.283, 0.102, 0.234, i % 2 ? '#be7f40' : '#935f3d')
    k.cyl(x, 1.204, 0.06, 0.168, 0.145, 0.027, ivory, 8)
    k.cyl(x, 1.28, 0.06, 0.136, 0.136, 0.124, i % 2 ? '#673723' : '#d99855', 8)
    k.cyl(x, 1.33, 0.06, 0.137, 0.137, 0.021, i % 2 ? '#bc6543' : ivory, 8)
    k.box(x, 1.229, 0.278, 0.12, 0.07, 0.015, ink, -0.165)
  }
  // Back bar with menu boards, grinders, espresso machine and cups.
  k.box(0, 1.267, -1.994, 4.06, 2.534, 0.16, '#472921')
  k.box(0, 0.469, -1.667, 4.06, 0.938, 0.566, '#673e30')
  k.box(0, 0.977, -1.667, 4.1, 0.077, 0.676, ink)
  k.at(0, 0.377, -1.087, 0, () => {
    for (let i = -2; i <= 2; i++) menu(k, i * 0.758)
  })
  k.box(-0.24, 1.237, -1.638, 1.093, 0.445, 0.507, 'metal:#aba194')
  k.box(-0.24, 1.222, -1.374, 1.035, 0.251, 0.029, ink)
  for (let i = 0; i < 6; i++) k.cyl(i * 0.157 - 0.64, 1.504, -1.57, 0.042, 0.061, 0.095, ivory, 8)
  for (const x of [0.655, 0.992]) {
    k.box(x, 1.191, -1.602, 0.25, 0.35, 0.4, '#29282b')
    k.cyl(x, 1.474, -1.576, 0.14, 0.093, 0.227, '#583d32', 8)
    k.cyl(x, 1.6, -1.576, 0.148, 0.148, 0.034, ink, 8)
  }
}

// Two loose seats at a table. Turn chairs and vary the settings to
// break up the rows seen through the shopfront.
function table(k: Kit, i: number) {
  k.cyl(0, 0.026, 0, 0.203, 0.242, 0.052, ink, 8)
  k.cyl(0, 0.388, 0, 0.044, 0.044, 0.695, ink, 8)
  k.cyl(0, 0.753, 0, 0.373, 0.373, 0.054, oak, 12)
  for (const s of both) {
    const u = s * 0.137
    if (s === -1 || i % 3 === 1) {
      k.cyl(u, 0.788, 0.04, 0.081, 0.081, 0.016, ivory, 8)
      k.cyl(u, 0.838, 0.04, 0.058, 0.036, 0.084, ivory, 8)
      k.cyl(u, 0.88, 0.04, 0.047, 0.047, 0.004, '#563322', 8)
      k.box(u + s * 0.062, 0.847, 0.04, 0.037, 0.046, 0.021, ivory)
    } else if (i % 2 === 0) {
      k.box(u, 0.788, -0.043, 0.207, 0.015, 0.155, ivory, 0, -0.2)
      k.cyl(u, 0.825, -0.043, 0.066, 0.073, 0.061, '#c47738', 8)
    }
    k.at(s * 0.574, 0, s * 0.073, -s * (1.169 + (i % 3) * 0.199), () => {
      const leather = i % 2 ? '#783f32' : '#474e51'
      k.box(0, 0.445, 0, 0.408, 0.1, 0.433, leather)
      k.box(0, 0.683, -0.201, 0.42, 0.48, 0.077, leather, -0.13)
      for (const x of both)
        for (const z of both) k.box(x * 0.164, 0.2, z * 0.172, 0.036, 0.4, 0.036, ink, -z * 0.063, 0, x * 0.052)
    })
  }
}

// One room spans the Fitzroy Street window, the recessed corner doors
// and the Backway. Only the two unobserved tenancy partitions are added.
// The long wall stops short of the step in the back of the mapped block.
export function cafe(k: Kit, p: Plot, e: Vec2, f: Vec2) {
  const [corner, end] = [p.ring[1], p.ring[2]]
  const a: Vec2 = [17.34, 0.14],
    b = toward(corner, end, 10.95),
    c: Vec2 = [19.42, b[1]]
  const y = p.grade(17.6) + 0.05,
    ceiling = 3.15
  const footprint: Vec2[] = [a, toward(e, f, 0.17), f, b, c]
  level(k, footprint, y, 'weatheredOak:#987c5d', 1)
  level(k, footprint, ceiling, '#cbb59c')
  for (const [l, r] of [
    [a, c],
    [c, b],
  ])
    side(k, l, r, (w) => {
      k.box(w / 2, (ceiling + y) / 2, 0, w, ceiling - y + 0.02, 0.153, '#bca07b')
      k.box(w / 2, y + 0.515, 0, w, 1.03, 0.198, '#56372c')
      k.box(w / 2, y + 1.047, 0, w, 0.064, 0.241, oak)
    })

  // Inner linings at piers and beneath the higher Backway sill.
  const face = (l: number, r: number, bottom: number, top: number, z: number) =>
    k.box((l + r) / 2, (top + bottom) / 2, z, r - l, top - bottom, 0.12, '#774e39')
  face(17.34, 17.6, y, ceiling, -0.503)
  face(23.8, e[0], y, ceiling, -0.499)
  face(17.6, 23.8, 2.87, ceiling, -0.235)
  side(k, corner, end, () => {
    const sill = p.grade(p.w) + 0.45
    face(2.7, 3.3, y, ceiling, -0.149)
    face(8.8, 10.97, y, ceiling, -0.149)
    face(3.3, 8.8, y, sill, -0.149)
    face(3.3, 8.8, 2.89, ceiling, -0.149)
  })
  side(k, e, f, (w) => {
    face(0, w, 2.93, ceiling, -0.155)
    face(0, w, p.grade(p.w), y, -0.148)
    for (const x of [0.027, w - 0.027]) k.box(x, (y + ceiling) / 2, -0.119, 0.06, ceiling - y, 0.22, ink)
  })

  k.at(0, y, 0, 0, () => {
    const high = ceiling - y
    for (const x of [18.75, 20.68, 22.78]) k.at(x, 0, -1.1, 0, () => table(k, Math.round(x)))
    for (const x of [19.68, 22.22]) k.at(x, 0, -0.96, 0, () => pendant(k, 0, high))
    side(k, corner, end, () => {
      for (const d of [4.27, 6.13, 8.04]) k.at(d, 0, -1.01, 0, () => table(k, Math.floor(d * 0.83)))
      k.at(6.05, 0, -0.934, 0, () => pendant(k, 0, high))
    })
    k.at(22.16, 0, -7.22, 0.66, () => {
      coffeeBar(k)
      for (const x of [-1.62, 0, 1.62]) pendant(k, x, high)
    })
    // More seating in the quiet corner, behind the counter queue.
    k.at(19.25, 0, -3.66, 1.38, () => table(k, 3))
    k.at(25.27, 0, -6.18, 0.68, () => table(k, 1))
    k.at(26.96, 0, -9.36, 0.12, () => table(k, 2))
    for (const x of [24.9, 26.72]) k.at(x, 0, -8.04, 0, () => pendant(k, 0, high))
    k.box(26.66, 0.383, -10.017, 4.165, 0.766, 0.463, '#694438')
    k.box(26.66, 0.831, -9.988, 4.226, 0.129, 0.561, oak)
    for (const x of [25.32, 26.64, 27.96]) {
      k.box(x, 1.799, -10.444, 1.05, 0.78, 0.05, ink)
      k.box(x, 1.799, -10.408, 0.974, 0.71, 0.027, ivory)
      k.box(x, 1.799, -10.383, 0.854, 0.59, 0.029, x > 27 ? '#927c6b' : '#647479')
    }
  })
}

// Colour-coded media and console cases along each wall, with browsable
// runs down the centre. https://www.mapquest.com/gb/cambridgeshire/cex-506886075
const stock = ['#be5c45', '#c88e34', '#8a9396', '#273c54', '#678856', '#743943', '#9d9393', '#45759a']
// The shelf bands and price tickets are printed on the face of each case.
function sticker(k: Kit, x: number, y: number, z: number, w: number, h: number, tint: string) {
  const l = x - w / 2, r = x + w / 2, b = y - h / 2, t = y + h / 2
  k.tri([l, b, z], [r, b, z], [r, t, z], tint)
  k.tri([r, t, z], [l, t, z], [l, b, z], tint)
}
function media(k: Kit, w: number, tall: boolean, section: number) {
  const paint = ['#3c7142', '#30528c', cherry, ink][section]
  const h = tall ? 2.16 : 1.33
  k.box(0, h / 2, 0, w, h, 0.147, '#343235')
  for (let i = 0; i < (tall ? 4 : 3); i++) {
    const y = 0.161 + i * (tall ? 0.446 : 0.373)
    k.box(0, y, 0.186, w, 0.056, 0.336, '#595859')
    for (let j = 0; j < 7; j++) {
      const x = ((j - 3) * w) / 7
      const tint = stock[(j * 5 + i + section) % stock.length]
      k.box(x, y + 0.17, 0.195, w / 7 - 0.019, 0.284, 0.208, tint)
      sticker(k, x, y + 0.25, 0.3105, w / 7 - 0.023, 0.065, paint)
      if (j % 2) sticker(k, x, y + 0.071, 0.321, 0.11, 0.064, ivory)
    }
  }
  k.box(0, h - 0.077, 0.168, w, 0.158, 0.349, paint)
}

// The guide confirms a flight with two handrails and stock upstairs.
// Its position along the west wall and the run are estimates.
// https://www.accessable.co.uk/cambridgeshire/cambridgeshire-county-council/access-guides/cex
function upperShop(k: Kit, width: number, depth: number, head: number, rise: number, top: number) {
  const left = -width / 2,
    flight = 1.58,
    start = 5.62,
    steps = 26,
    tread = 0.284,
    step = rise / steps,
    end = start + steps * tread,
    opening = start + 4 * tread
  // Three pieces of the slab leave an uninterrupted stairwell. Carry
  // the slab down to the shop ceiling, clear of the first four treads.
  function slab(l: number, r: number, a: number, b: number) {
    k.box((l + r) / 2, (head + rise) / 2, -(a + b) / 2, r - l, rise - head, b - a, '#a29d96')
  }
  slab(left, -left, 0.24, opening)
  slab(left + flight, -left, opening, end)
  slab(left, -left, end, depth - 0.03)

  const rail = 'metal:#bdb6a7'
  const mid = left + flight / 2
  for (let i = 0; i < steps; i++) {
    const d = start + i * tread,
      y = (i + 1) * step
    k.box(mid, y / 2, -d - tread / 2, flight, y, tread, '#554d46')
    k.box(mid, y, -d - 0.031, flight, 0.015, 0.062, '#c9bea8')
    if (i % 3 === 0 || i === steps - 1)
      for (const s of both) k.box(mid + s * 0.694, y + 0.449, -d, 0.046, 0.898, 0.046, rail)
  }
  for (const s of both) {
    const x = mid + s * 0.694
    k.rod(x, 0.894, -start + tread, x, rise + 0.894, -end + tread, 0.038, rail, 7)
  }
  // Guard the edges of the landing, leaving the top tread as the exit.
  const edge = left + flight,
    run = end - opening,
    d = -(opening + end) / 2
  for (const y of [rise + 0.08, rise + 1.038]) {
    k.box(edge, y, d, 0.068, 0.054, run, ink)
    k.box(mid, y, -opening, flight, 0.054, 0.068, ink)
  }
  for (let i = 0; i <= 6; i++) k.box(edge, rise + 0.52, -opening - (run * i) / 6, 0.054, 1.04, 0.054, rail)
  k.box(edge, rise + 0.551, d, 0.009, 0.927, run, glass)
  k.box(mid, rise + 0.551, -opening, flight, 0.927, 0.009, glass)
  k.box(left + 0.044, rise + 0.52, -opening, 0.054, 1.04, 0.054, rail)

  k.box(0, top, -depth / 2 - 0.1, width, 0.069, depth - 0.23, '#ccc6b5')
  for (const s of both) {
    for (let i = 0; i < 4; i++)
      k.box(s * 1.613, top - 0.084, -3.41 - i * 4.006, 0.134, 0.091, 3.22, 'light:#fff1d6')
    k.at(s * (width / 2 - 0.12), rise, -3.536, (-s * Math.PI) / 2, () => media(k, 4.93, true, s > 0 ? 3 : 1))
    k.at(1.37 + s * 0.074, rise, -9.025, (s * Math.PI) / 2, () => media(k, 4.8, false, s > 0 ? 3 : 0))
  }
  k.at(0.415, rise, -depth + 0.157, 0, () => media(k, 5.07, true, 2))
  k.at(width / 2 - 0.12, rise, -14.35, -Math.PI / 2, () => media(k, 5.48, true, 1))
}

export function exchange(k: Kit, l: number, r: number, grade: number, head: number, coping: number) {
  // Stop short of the back wall to allow a stockroom. The main aisle
  // continues straight from the entry along the right of the island.
  const floor = grade + 0.047,
    h = head - floor,
    width = r - l,
    depth = 18.58,
    mid = (l + r) / 2
  k.at(mid, floor, 0, 0, () => {
    k.box(0, -0.042, -depth / 2 - 0.11, width, 0.084, depth - 0.31, '#817d77')
    const height = coping - floor
    upperShop(k, width, depth, h, 4.36 - floor, height)
    k.box(0, height / 2, -depth, width + 0.09, height + 0.08, 0.132, '#6c655f')
    for (const s of both) {
      k.box(s * (width / 2 + 0.043), height / 2, -depth / 2 - 0.158, 0.111, height, depth - 0.32, '#524e49')
      for (let i = 0; i < 4; i++) {
        const d = 3.42 + i * 3.438
        if (s > 0 || i === 0)
          k.at(s * (width / 2 - 0.12), 0, -d, (-s * Math.PI) / 2, () => media(k, 3.399, true, i))
        k.box(s * 1.559, h - 0.079, -d, 0.139, 0.082, 2.874, 'light:#fff1d6')
      }
      // Two groups of low freestanding cases with a cross aisle.
      for (const d of [5.66, 11.52]) {
        k.at(-0.352 + s * 0.074, 0, -d, (s * Math.PI) / 2, () =>
          media(k, 3.95, false, d > 10 ? 3 : s < 0 ? 0 : 1)
        )
      }
    }
    k.box(0, h - 0.079, -16.2, 4.35, 0.082, 0.143, 'light:#fff1d6')
    // Cash desk, trade-in station and service door.
    k.box(0.368, 0.486, -15.926, 5.074, 0.972, 0.723, ink)
    k.box(0.368, 0.967, -15.926, 5.11, 0.08, 0.798, cherry)
    for (const x of [-0.954, 0.93]) register(k, x, 1.007, -15.926)
    k.box(0.662, 1.819, -18.47, 4.452, 1.249, 0.1, cherry)
    k.sign(0.662, 1.819, -18.407, 1.481, 0.72, 'CeX', 'transparent', ivory, 0, { border: false, weight: 800 })
    k.box(-2.489, 1.094, -18.47, 1.012, 2.188, 0.115, '#393738')
    k.box(-2.089, 1.049, -18.402, 0.135, 0.041, 0.061, 'metal:#b6b6ad')
  })
}
