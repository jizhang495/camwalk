import { panel, sheet, type Point } from './blocks/botolphMasonry'
import { collegeGlazing } from './blocks/collegeGlazing'
import type { Kit } from './kit'

// Nos. 14 and 14A Trinity Street, w1288648571. The wub, 7 September 2013.
// https://commons.wikimedia.org/wiki/File:14_Trinity_Street,_Cambridge.JPG
// 13.jpg shows the south return and 15.jpg the stamped northern panels.
// Leave the later Free People shop and separate 14A door in the block.
const timber = '#252329',
  bead = '#403d40',
  iron = '#201f21',
  lime = 'render:#eeeae2',
  chalk = '#f3eee4',
  eaves = 1.324,
  shop = 3.965,
  jetty = 6.687

// A low ridge in the plaster. Both flanks catch the light as the player
// passes the wall. Keep the two edges seated on the original field.
function ridge(k: Kit, x: number, y: number, u: number, v: number, width = 0.041) {
  const d = width / (2 * Math.hypot(u - x, v - y))
  const a = (y - v) * d,
    b = (u - x) * d
  const left: Point = [x, y, 0.019],
    right: Point = [u, v, 0.019]
  sheet(k, [x - a, y - b, 0], [u - a, v - b, 0], right, left, chalk)
  sheet(k, left, right, [u + a, v + b, 0], [x + a, y + b, 0], chalk)
}

function cross(k: Kit, x: number, y: number, r: number) {
  for (const s of [-1, 1]) ridge(k, x - r, y - s * r, x + r, y + s * r, 0.034)
}

// Four heart-shaped leaves and the little corner stamps on the narrow
// panels. The first storey uses the denser stamp visible beside No. 15.
function leaves(k: Kit, w: number, h: number) {
  const r = Math.min(w * 0.319, h * 0.383)
  for (let j = 0; j < 4; j++) {
    const a = (j * Math.PI) / 2,
      c = r * Math.cos(a),
      s = r * Math.sin(a)
    const pt = (x: number, y: number, z = 0): Point => [x * c - y * s, x * s + y * c, z]
    const rim = [
      pt(0, 0),
      pt(0.73, -0.344),
      pt(0.96, -0.273),
      pt(1, -0.14),
      pt(0.888, 0),
      pt(1, 0.14),
      pt(0.96, 0.273),
      pt(0.73, 0.344),
    ]
    for (let i = 0; i < rim.length; i++) k.tri(pt(0.616, 0, 0.024), rim[i], rim[(i + 1) % rim.length], chalk)
  }
  for (const side of [-1, 1]) {
    for (const end of [-1, 1]) cross(k, side * w * 0.334, end * h * 0.322, r * 0.282)
    ridge(k, -0.35 * r, side * h * 0.417, 0.35 * r, side * h * 0.417)
  }
}

// The deeper panels below the upper casements have rows of octagons.
function lattice(k: Kit, w: number, h: number, count: number) {
  const d = Math.min(0.41 * h, (w - 0.04) / (2 * count))
  for (let j = 0; j < count; j++) {
    const x = d * (2 * j + 1 - count)
    for (const s of [-1, 1]) {
      const a = d * 0.42
      ridge(k, x - a, s * d, x + a, s * d)
      if (s < 0 || j === count - 1) ridge(k, x + s * d, -a, x + s * d, a)
      for (const v of [-1, 1]) ridge(k, x + v * d, s * a, x + v * a, s * d)
    }
  }
}

function field(k: Kit, w: number, low: number, high: number, stamp: 'leaves' | 'row' | 'octagon') {
  const h = high - low,
    y = (low + high) / 2
  panel(k, 0, y, 0, w, h, lime, 1, 0.82)
  k.at(0, y, 0, 0, () => {
    if (stamp === 'leaves') leaves(k, w, h)
    else if (stamp === 'octagon' && w < 0.7) {
      for (const s of [-1, 1]) cross(k, 0, s * h * 0.211, 0.114)
    } else if (stamp === 'octagon') lattice(k, w - 0.084, h, w > 1.4 ? 3 : 2)
    else {
      const n = Math.max(1, Math.round(w / 0.346))
      for (let i = 0; i < n; i++) {
        const x = w * ((i + 0.5) / n - 0.5)
        if (i % 2) cross(k, x, 0, 0.088)
        else for (const s of [-1, 0, 1]) ridge(k, x - 0.081, s * 0.079, x + 0.081, s * 0.079, 0.035)
      }
    }
  })
}

// Three lights in the front, one on each canted cheek. Dark structural
// mullions frame the finer lead grid. Sky colour varies by floor and face.
function casements(k: Kit, w: number, low: number, high: number, n: number, seed: number, sky: number) {
  const h = high - low,
    y = (high + low) / 2,
    bay = w / n
  for (let i = 0; i < n; i++) {
    const x = (i + 0.5) * bay - w / 2
    collegeGlazing(k, x, y, -0.022, bay, h, {
      style: 'leaded',
      cols: n === 1 ? 3 : 2,
      rows: n !== 2 && h > 0.86 ? 4 : 3,
      seed: seed + i,
      skyRows: sky,
    })
    if (i) {
      k.box(x - bay / 2, y, 0.008, 0.067, h, 0.106, timber)
      panel(k, x - bay / 2, y, 0.063, 0.027, h, bead)
    }
  }
}

function bayFace(k: Kit, w: number, low: number, high: number, upper: boolean, cheek: boolean, seed: number) {
  const sill = low + (upper ? 1.188 : 0.512),
    rail = sill + (high - sill) * 0.527,
    lights = cheek ? 1 : 3
  field(k, w, low, sill, upper ? 'octagon' : 'row')
  casements(k, w, sill, rail, lights, seed, upper && cheek ? 2 : 0)
  casements(k, w, rail, high, lights, seed + 7, upper ? 2 : 1)
  for (const y of [sill, rail]) {
    k.box(0, y, 0.011, w, 0.084, 0.112, timber)
    k.box(0, y - 0.037, 0.054, w, 0.016, 0.041, bead)
  }
}

function flank(k: Kit, w: number, low: number, high: number, upper: boolean) {
  const a = low + (upper ? 1.23 : 0.398),
    b = low + (upper ? 2.188 : 1.48)
  field(k, w, low, a, upper ? 'octagon' : 'row')
  field(k, w, a, b, upper ? 'octagon' : 'leaves')
  field(k, w, b, high, 'leaves')
  for (const y of [a, b]) k.box(0, y, 0.008, w, 0.059, 0.083, timber)
}

function carvedPost(k: Kit, x: number, low: number, high: number, z: number, reach: number) {
  k.box(x, (low + high) / 2, z, 0.147, high - low, 0.172, timber)
  k.box(x, (low + high) / 2, z + 0.091, 0.065, high - low, 0.024, bead)
  for (const y of [low + 0.39, high - 0.666, high - 0.388]) {
    k.box(x, y, z + 0.058, 0.172, 0.056, 0.146, timber)
    k.box(x, y + 0.036, z + 0.082, 0.126, 0.026, 0.107, bead)
  }
  const run = reach - 0.109
  k.box(
    x,
    high - 0.166,
    z + 0.092 + run / 2,
    0.118,
    0.105,
    Math.hypot(0.29, run),
    timber,
    -Math.atan2(0.29, run)
  )
  k.box(x, high - 0.046, z + reach / 2, 0.17, 0.106, reach - 0.031, timber)
  k.ball(x, high - 0.225, z + 0.119, 0.069, 0.097, 0.079, bead)
}

function ledge(k: Kit, span: number) {
  k.box(0, 0.098, 0, span, 0.197, 0.103, timber)
  k.box(0, 0.076, 0.046, span, 0.046, 0.065, bead)
  k.box(0, 0.161, 0.036, span, 0.045, 0.126, iron)
}

function floor(k: Kit, w: number, low: number, cap: number, upper: boolean) {
  const high = cap - 0.196,
    plane = upper ? 0.888 : 0.616,
    front = plane + 0.385,
    next = upper ? eaves : 0.888,
    half = w / 4
  for (const end of [0, 1]) {
    const x = (end * 2 + 1) * half
    // Follow each cant with the projecting rail. Only the last eaves
    // straighten out across the windows to support the two gables.
    const run = [
      [x - half, plane],
      [x - 1.239, plane],
      [x - 0.811, front],
      [x + 0.811, front],
      [x + 1.239, plane],
      [x + half, plane],
    ]
    for (let i = 1; i < run.length; i++) {
      const [a, d] = run[i - 1],
        [b, e] = run[i],
        u = (a + b) / 2,
        width = Math.hypot(b - a, e - d),
        turn = -Math.atan2(e - d, b - a)
      k.at(u, 0, (d + e) / 2, turn, () => {
        if (i === 1 || i === 5) flank(k, width, low, high, upper)
        else bayFace(k, width, low, high, upper, i !== 3, 14 + end * 7 + i)
        k.box(0, high - 0.021, 0.013, width, 0.062, 0.117, timber)
        if (!upper) k.box(0, low + 0.008, 0, width, 0.079, 0.165, timber)
      })
      if (i < 5) {
        const yaw = i <= 2 ? -0.366 : 0.366
        k.box(b, (low + high) / 2, e, 0.115, high - low, 0.132, timber, 0, yaw)
        k.box(b, (low + high) / 2, e + 0.053, 0.045, high - low, 0.049, bead, 0, yaw)
        if (!upper) k.box(b, high + 0.098, e + next - plane, 0.101, 0.196, 0.158, timber, 0, yaw)
      }
      const p = upper ? next : d + next - plane,
        q = upper ? next : e + next - plane
      sheet(k, [a, high, d - 0.035], [b, high, e - 0.035], [b, high, q], [a, high, p], '#e2d5bf', 0.56, 0.94)
      if (!upper) {
        k.at(u, high, (p + q) / 2, turn, () => ledge(k, width))
        if (i > 1 && i < 5)
          sheet(
            k,
            [a, low - 0.026, 0.6],
            [b, low - 0.026, 0.6],
            [b, low - 0.026, e],
            [a, low - 0.026, d],
            timber
          )
      }
    }
  }
  if (upper) k.at(w / 2, high, next, 0, () => ledge(k, w))
  for (const x of [0.092, w / 2, w - 0.092]) carvedPost(k, x, low, high, plane, next - plane)
  for (const x of [0.026, w - 0.026]) {
    k.box(x, (low + high) / 2, (plane - 0.055) / 2, 0.049, high - low, plane + 0.055, lime)
    k.box(x, high + 0.098, (next - 0.058) / 2, 0.052, 0.196, next + 0.058, timber)
  }
}

function pendant(k: Kit, peak: number) {
  k.box(0, peak - 0.082, 0.125, 0.157, 1.058, 0.162, timber)
  for (const s of [-1, 1]) k.box(s * 0.045, peak - 0.103, 0.211, 0.022, 0.721, 0.027, '#67656a')
  for (const y of [-0.578, -0.517, 0.292, 0.415]) k.box(0, peak + y, 0.133, 0.201, 0.048, 0.192, bead)
  k.cyl(0, peak - 0.682, 0.128, 0.095, 0.039, 0.153, timber, 6)
  k.cyl(0, peak + 0.508, 0.128, 0.071, 0.114, 0.169, '#716d6a', 6)
  k.box(0, peak + 0.601, 0.128, 0.183, 0.048, 0.18, iron)
}

// Only the short roof returns over the jetties. Leave the surveyed
// roof, central valley and party walls behind them in place.
function gable(k: Kit, half: number, seed: number) {
  const rise = 3.155,
    foot = half - 0.214,
    width = (y: number) => foot * (1 - y / rise),
    sill = 1.046,
    head = 2.029,
    a = 0.635,
    back = 3.68
  sheet(k, [-foot, 0, 0], [foot, 0, 0], [width(sill), sill, 0], [-width(sill), sill, 0], lime)
  k.tri([-width(head), head, 0], [width(head), head, 0], [0, rise, 0], lime)
  casements(k, 2 * a, sill, head, 2, seed, 2)
  k.box(0, sill - 0.023, 0.044, 1.506, 0.078, 0.178, timber)
  k.box(0, head - 0.022, 0.009, 1.334, 0.082, 0.122, timber)
  for (const s of [-1, 1]) {
    const l = s < 0 ? -width(sill) : a,
      r = s < 0 ? -a : width(sill)
    sheet(
      k,
      [l, sill, 0],
      [r, sill, 0],
      [s < 0 ? -a : width(head), head, 0],
      [s < 0 ? -width(head) : a, head, 0],
      lime
    )
    k.box(s * a, (sill + head) / 2, 0.006, 0.082, head - sill, 0.124, timber)
    // The repeated short horizontal relief below each pair of lights
    // continues up beside the window, stopping short of the bargeboard.
    for (const x of [0.432, 1.034, 1.537]) {
      const y = x > 1.5 ? 0.26 : x > 1 ? 0.677 : 0.808
      for (const side of [-1, 1]) ridge(k, s * x, y - 0.075, s * x + side * 0.124, y)
      for (let i = 0; i < 3 && y - i * 0.109 > 0.305; i++)
        ridge(k, s * x - 0.108, y - 0.187 - i * 0.109, s * x + 0.108, y - 0.187 - i * 0.109)
    }
    const angle = -s * Math.atan2(rise, foot),
      slope = Math.hypot(rise, foot)
    k.box((s * foot) / 2, rise / 2, 0.038, slope + 0.087, 0.139, 0.178, timber, 0, 0, angle)
    k.box((s * foot) / 2, rise / 2, 0.128, slope + 0.058, 0.04, 0.03, '#585455', 0, 0, angle)
    const f: Point = [s * foot, 0, 0],
      b: Point = [s * foot, 0, -back],
      apex: Point = [0, rise, 0],
      rear: Point = [0, rise - 0.16, -back],
      tile = 'agedClay:#795748'
    // Metres along the eaves and up the roof pitch on each slope.
    if (s < 0) {
      k.tri(f, apex, rear, tile, [
        [0, 0],
        [0, slope],
        [back, slope],
      ])
      k.tri(f, rear, b, tile, [
        [0, 0],
        [back, slope],
        [back, 0],
      ])
    } else {
      k.tri(f, b, rear, tile, [
        [0, 0],
        [back, 0],
        [back, slope],
      ])
      k.tri(f, rear, apex, tile, [
        [0, 0],
        [back, slope],
        [0, slope],
      ])
    }
    // Short lead-lined gutters between the pitches and beside each neighbour.
    k.box(s * (half - 0.282), 0.204, -back / 2 - 0.014, 0.564, 0.41, back, '#55555b')
    for (const y of [0.141, 0.289]) k.box(s * (half - 0.225), y, -0.014, 0.449, 0.023, 0.019, '#3d3b3a')
  }
  k.tri([-foot, 0, -back], [0, rise - 0.16, -back], [foot, 0, -back], '#b0a798')
  k.box(0, rise - 0.054, -back / 2, 0.123, 0.112, back, 'plainClay:#815a4c', -Math.atan2(0.16, back))
  pendant(k, rise)
}

export function trinity14(k: Kit, w: number, top: number) {
  k.box(w / 2, shop - 0.026, 0.42, w, 0.049, 0.735, timber)
  floor(k, w, shop, jetty, false)
  floor(k, w, jetty, top, true)
  for (const end of [0, 1]) k.at(((end + 0.5) * w) / 2, top, eaves, 0, () => gable(k, w / 4, 14 + end))
}
