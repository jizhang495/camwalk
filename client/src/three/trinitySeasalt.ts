import { masonry, opening, panel, sash, sheet, stroke, type Opening, type Point } from './blocks/botolphMasonry'
import type { Kit } from './kit'
import { boutique } from './trinityCases'
import { sageBrown } from './trinitySageBrown'

// West side of Trinity Street, looking towards the shops. +X runs north.
// Julian Paren, 1983, https://www.geograph.org.uk/photo/7569985
// Michael Garlick, 4 July 2023, https://www.geograph.org.uk/photo/7532934
// The two survey edges turn at the downpipe and have separate floor levels.
const blue = '#426485'
const navy = '#19344e'
const iron = 'enamel:#25272b'
const cream = '#e2dccd'
const bars = '#fff9e9'

// Low wrought iron guards on the three first-floor lights above No. 30.
// Sloping uprights meet in pairs at the lower rail, just above the sill.
function guard(k: Kit, { x, sill, w }: Opening) {
  const half = w / 2 + 0.025
  const z = 0.22
  const y = sill + 0.08
  k.box(x, sill - 0.092, 0.136, w + 0.18, 0.095, 0.31, cream)
  for (const h of [0, 0.065, 0.428]) k.box(x, y + h, z, w + 0.1, 0.026, 0.031, iron)
  for (const side of [-1, 1]) {
    k.box(x + side * half, y + 0.428, z / 2, 0.025, 0.026, z, iron)
    k.box(x + side * half, sill + 0.25, z, 0.029, 0.54, 0.031, iron)
  }
  const gap = (2 * half) / 6
  for (let i = 0; i < 6; i++) {
    const u = x - half + (i + 0.5) * gap
    for (const s of [-1, 1]) stroke(k, u, y + 0.077, u + (s * gap) / 2, y + 0.418, z, 0.018, iron)
    k.box(u, y + 0.062, z, 0.035, 0.123, 0.036, iron)
    k.box(u, y + 0.125, z, 0.064, 0.025, 0.044, iron)
  }
}

// Red brick dressings return into the dark stock. The brick field and
// the sash centres continue those on the same wall over No. 31.
function surrounds(k: Kit, o: Opening, index: number) {
  const { x, w, sill, head, depth } = o
  const h = head - sill
  const y = (sill + head) / 2
  for (const s of [-1, 1]) {
    const edge = x + (s * w) / 2
    const brick = 'brick:#ffdfcb:#d3b59e:0.82'
    panel(k, edge + s * 0.075, y, 0.006, 0.15, h, brick)
    if (index < 3) {
      // A few courses tooth into the stock beside each lower sash.
      for (let b = sill + 0.07; b < head - 0.15; b += 0.3)
        panel(k, edge + s * 0.186, b + 0.075, 0.006, 0.072, 0.15, brick)
      // The curtain folds stay behind the glazing bars and ironwork.
      if (index < 2)
        for (let j = 0; j < (index ? 2 : 4); j++) {
          const u = edge - s * (0.114 + 0.052 * j)
          panel(k, u, y, -depth + 0.006, 0.052, h - 0.14, j % 2 ? '#888780' : '#c0bfb4', 0.9, 0.66)
        }
    }
    k.box(edge + s * 0.009, y, 0.009, 0.043, h, 0.039, cream)
  }
  k.box(x, head + 0.021, 0.008, w + 0.064, 0.052, 0.041, cream)
  if (index < 3) guard(k, o)
}

function upper(k: Kit, w: number, h: number, top: number, no30: boolean) {
  const storey = (top - h) / 3
  const brick = no30 ? 'mixedStock:#867f7c:#796559:0.72' : 'brick:#dbc1ad:#b49c82:0.9'
  const lights: Opening[] = []
  for (let i = 0; i < 3; i++) {
    const sill = h + i * storey + (i ? 0.645 : 0.32)
    const head = h + (i + 1) * storey - (i === 2 ? 0.5 : 0.25)
    for (const t of no30 ? [0.21, 0.525, 0.84] : [0.17, 0.5, 0.83])
      lights.push(opening((t - 0.5) * w, 1.155, sill, head, 0.077))
  }
  k.at(w / 2, 0, 0.096, 0, () => {
    masonry(k, w, h, top, brick, lights, '#93634f')
    for (const [i, o] of lights.entries()) {
      const pane = ['#536266', '#455358', '#566363', '#4d5556'][i % 4]
      const blind = i === 3 || i === 7 ? 0.46 : no30 && i === 0 ? 0.25 : 0
      sash(k, o, pane, false, blind)
      if (no30) {
        surrounds(k, o, i)
      } else {
        // The left edge of 27 And 28, Trinity Street (27 August 2016)
        // shows one red gauged head. Spacing beyond it is estimated.
        const r = o.w / 2
        const { x, head: y } = o
        sheet(
          k,
          [x - r, y, 0.007],
          [x + r, y, 0.007],
          [x + r + 0.1, y + 0.22, 0.007],
          [x - r - 0.1, y + 0.22, 0.007],
          '#aa654c'
        )
        for (let j = -5; j <= 5; j++)
          stroke(k, x + (j * r) / 6, y, x + (j * (r + 0.1)) / 6, y + 0.22, 0.012, 0.011, '#cead94')
      }
    }
  })
}

// Rebate on the inside edge of the twelve segments of the timber arch.
// Keep the two different curvatures of the wide and narrow fanlights.
function bead(k: Kit, x: number, y: number, r: number, rise: number, tint: string) {
  const at = (i: number, d: number): Point => {
    const a = (i * Math.PI) / 12
    return [x + (r - d) * Math.cos(a), y + (rise - d) * Math.sin(a), 0.23]
  }
  for (let i = 0; i < 12; i++) sheet(k, at(i, 0.018), at(i + 1, 0.018), at(i + 1, 0.061), at(i, 0.061), tint)
}

// Two curved bars rise from each division to the arch. The pairs cross
// just short of the head, where the original pointed lights intersect.
function tracery(k: Kit, x: number, spring: number, r: number, rise: number, count: number, tint: string) {
  const step = (2 * r) / count
  for (let i = 1; i < count; i++) {
    const foot = x - r + i * step
    for (const side of [-1, 1]) {
      const dx = side * step * 0.755
      const dy = rise * Math.sqrt(1 - ((foot + dx - x) / r) ** 2)
      const u = (t: number) => foot + dx * t * t
      for (let j = 0; j < 5; j++) {
        const a = j / 5,
          b = (j + 1) / 5
        stroke(k, u(a), spring + dy * a, u(b), spring + dy * b, 0.22 + side * 0.002, 0.031, tint)
      }
    }
  }
}

// Separate six-panel door immediately north of SageBrown. The 2023
// photograph confirms the blue jamb, fluting, fanlight and white anchor.
function sideDoor(k: Kit, w: number, h: number) {
  const x = w / 2
  const spring = h - 1.535
  const r = 0.47
  k.box(x, h / 2, 0.058, w, h, 0.132, blue)
  for (const y of [h - 0.776, h - 0.143]) k.box(x, y, 0.183, w, 0.092, 0.237, blue)
  panel(k, x, (spring + 0.34) / 2, 0.135, 0.94, spring - 0.34, '#49749b')
  for (const s of [-1, 1]) {
    const u = x + s * 0.557
    k.box(u, spring / 2, 0.178, 0.165, spring, 0.173, blue)
    for (let j = -1; j <= 1; j++) {
      panel(k, u + j * 0.037, spring / 2 - 0.042, 0.27, 0.016, spring - 0.29, navy)
      panel(k, u + j * 0.037 + 0.013, spring / 2 - 0.042, 0.27, 0.01, spring - 0.29, '#6996b4')
    }
    for (const y of [spring, spring - 0.166]) k.box(u, y, 0.183, 0.213, 0.047, 0.247, '#6389a7')
    for (const [y, high] of [
      [0.86, 0.67],
      [1.726, 0.76],
      [2.348, 0.22],
    ]) {
      const cx = x + s * 0.213
      // Sloping shoulders on the six raised blue panels.
      const corner = (a: number, b: number, inset: number): Point => [
        cx + a * (0.17 - inset),
        y + b * (high / 2 - inset),
        0.135 + inset,
      ]
      const p = (a: number, b: number) => corner(a, b, 0)
      const q = (a: number, b: number) => corner(a, b, 0.034)
      for (const d of [-1, 1]) {
        sheet(k, p(d, -d), p(d, d), q(d, d), q(d, -d), navy)
        sheet(k, p(d, d), p(-d, d), q(-d, d), q(d, d), d > 0 ? '#6f9cbb' : '#1a344f')
      }
      panel(k, cx, y, 0.169, 0.272, high - 0.068, '#477195', 1, 0.88)
    }
  }
  k.box(x - 0.511, 1.393, 0.276, 0.037, 0.089, 0.016, 'metal:#696d72')
  panel(k, x - 0.511, 1.392, 0.287, 0.022, 0.021, cream)
  for (let i = 0; i < 3; i++)
    k.box(x, 0.06 + i * 0.12, 0.259 - i * 0.046, 0.94, 0.12, 0.33 - i * 0.092, '#beb5a5')
  k.box(x, spring, 0.184, 0.94, 0.068, 0.127, navy)
  const arc = (a: number): Point => [x + r * Math.cos(a), spring + r * Math.sin(a), 0.19]
  for (let i = 0; i < 12; i++) {
    const a = arc((i * Math.PI) / 12),
      b = arc(((i + 1) * Math.PI) / 12)
    k.tri([x, spring, 0.19], a, b, 'glass:#454b4f')
    k.rod(...a, ...b, 0.046, blue, 6)
  }
  tracery(k, x, spring, r, r, 3, navy)
  bead(k, x, spring, r, r, '#5c84a5')
  const u = 0.257,
    y = h - 0.45
  panel(k, u, y, 0.14, 0.024, 0.264, cream)
  panel(k, u, y + 0.072, 0.145, 0.136, 0.022, cream)
  const eye = (j: number): [number, number] => {
    const a = (j * Math.PI) / 4
    return [u + 0.025 * Math.cos(a), y + 0.15 + 0.025 * Math.sin(a)]
  }
  for (let j = 0; j < 8; j++) stroke(k, ...eye(j), ...eye(j + 1), 0.15, 0.012, cream)
  for (const s of [-1, 1]) stroke(k, u, y - 0.126, u + s * 0.13, y - 0.064, 0.145, 0.028, cream)
}

// Segmental stone basement openings in the blue riser beneath each case.
function vent(k: Kit, x: number, half: number) {
  const arc = (a: number, z: number): Point => [x + 0.49 * Math.cos(a), 0.285 * Math.sin(a), z]
  const top = (a: number): Point => [x + 0.49 * Math.cos(a), 0.37, 0.368]
  for (const s of [-1, 1]) k.box(x + (s * (half + 0.49)) / 2, 0.185, 0.247, half - 0.49, 0.37, 0.242, navy)
  for (let i = 0; i < 10; i++) {
    const a = (i * Math.PI) / 10,
      b = ((i + 1) * Math.PI) / 10
    k.tri([x, 0, 0.318], arc(a, 0.318), arc(b, 0.318), 'honedStone:#cdbfa8')
    sheet(k, arc(a, 0.318), arc(a, 0.368), arc(b, 0.368), arc(b, 0.318), navy)
    sheet(k, arc(a, 0.368), top(a), top(b), arc(b, 0.368), navy)
  }
  panel(k, x, 0.143, 0.323, 0.231, 0.148, '#1e2527')
  for (const y of [0.11, 0.146, 0.182]) panel(k, x, y, 0.329, 0.224, 0.015, '#484949')
}

function cornice(k: Kit, w: number, h: number, top: number, start = 0) {
  k.box(w / 2, top - 0.083, 0.079, w, 0.153, 0.213, '#d5c9b6')
  k.box(w / 2, top - 0.01, 0.071, w, 0.063, 0.318, '#e4ddcb')
  k.box((w + start) / 2, h + 0.005, 0.139, w - start, 0.097, 0.356, navy)
  k.box((w + start) / 2, h + 0.061, 0.143, w - start, 0.024, 0.389, '#545c60')
}

export function trinity29(k: Kit, w: number, top: number) {
  const h = 4.24
  upper(k, w, h, top, false)
  k.at(w / 2, 0, 0, 0, () => boutique(k, w, h, 29))
  cornice(k, w, h, top)
  // One drain at the change of bearing. Nos. 27–28 and 32 own the
  // outside pipes, keeping those party walls free of duplicate fittings.
  k.cyl(0.057, (top + h) / 2, 0.173, 0.051, 0.051, top - h, iron, 8)
  for (let y = h + 0.51; y < top; y += 2.62) {
    k.box(0.057, y, 0.116, 0.146, 0.046, 0.097, iron)
    k.cyl(0.057, y, 0.173, 0.064, 0.064, 0.073, iron, 8)
  }
}

export function trinity30(k: Kit, w: number, top: number) {
  const h = 4.14
  const end = w * 0.375
  const shopWidth = w / 2
  const shopStart = w - shopWidth
  sageBrown(k, end, h, top)
  k.at(end, 0, 0, 0, () => {
    upper(k, w - end, h, top, true)
    sideDoor(k, shopStart - end, h)
  })
  k.at(shopStart + shopWidth / 2, 0, 0, 0, () => {
    boutique(k, shopWidth, h, 30)
    // Use the shared case dimensions and keep a single outer pane.
    const door = 1.51
    const span = (shopWidth - door) / 2
    const r = span / 2 - 0.128
    const spring = h - 1.7
    // The 1983 display and entrance arches have pale inner beads. The
    // separate private fanlight to the south kept darker bars in 2023.
    const fan = (x: number, radius: number, count: number) => {
      bead(k, x, spring, radius, 0.806, bars)
      tracery(k, x, spring, radius, 0.806, count, bars)
    }
    fan(0, door / 2 - 0.128, 4)
    for (const s of [-1, 1]) {
      const x = (s * (door + span)) / 2
      vent(k, x, r)
      fan(x, r, 5)
      for (let j = 0; j <= 5; j++) {
        const edge = j === 0 || j === 5
        const u = x - r + (2 * r * j) / 5
        panel(k, u, (spring + 0.47) / 2, edge ? 0.576 : 0.56, edge ? 0.043 : 0.031, spring - 0.47, bars)
      }
      for (const y of [1.12, 1.78]) panel(k, x, y, 0.564, 2 * r, 0.031, bars)
      for (const y of [0.476, spring - 0.016]) panel(k, x, y, 0.58, 2 * r + 0.048, 0.044, bars)
      for (const u of [s * (shopWidth / 2 - 0.089), (s * door) / 2]) {
        k.box(u, 0.109, 0.343, 0.171, 0.047, 0.072, blue)
        k.box(u, spring + 0.012, 0.343, 0.171, 0.049, 0.072, blue)
      }
    }
  })
  cornice(k, w, h, top, end)
}
