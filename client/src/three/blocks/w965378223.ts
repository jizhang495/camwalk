import type { Vec2 } from '../../geo'
import { foundationLevel, roofProfiles } from '../foundations'
import type { Kit } from '../kit'
import { clump } from '../plants'
import {
  archRing,
  flatArch,
  houseSash,
  brass,
  panelledDoor,
  pots,
  roundHead,
  shaft,
} from '../regional/jesusLaneHouses'
import { copedGable, leads } from '../regional/jesusLaneWest'
import { slope } from '../regional/wesleyCourt'
import { elevation, masonry, opening, panel, stroke, type Opening, type Point } from './botolphMasonry'
import { roofHeight, type Pitch } from './roofPitches'
import type { BuildingDetail } from './types'

// 8, 9 and 10 Jesus Lane, about 1825. Nos 8 and 9 rise four storeys in one gault
// brick front with twin doors. No. 10 has three storeys over a stucco ground
// floor. Historic England 1126201.
// https://capturingcambridge.org/centre/jesus-lane/9-jesus-lane/ (5 June 2026)
// https://capturingcambridge.org/centre/jesus-lane/10-jesus-lane/ (5 June 2026)
// https://www.geograph.org.uk/photo/8224266 (26 December 2025, doors and passage)
// https://www.geograph.org.uk/photo/8224272 (26 December 2025, west flank)
// https://www.geograph.org.uk/photo/5903017 (22 April 2018, front and west flank)
// https://www.geograph.org.uk/photo/4336099 (7 December 2014, west flank)
// The openings are read from the two frontal views of 2026 and the west flank
// from the three others. The rear is an estimate over the 2019 survey heights.
const gault = 'stock:#dee0d5',
  streetBrick = 'stock:#e5fbff:#716f60:0.46',
  streetHead = 'stock:#bfd2db:#6f6a60:0.39',
  rubbed = 'stock:#b9ad99',
  coping = 'stone:#77716a',
  sill = 'stone:#8f8778',
  white = '#ece7da',
  stucco = '#ebe6da',
  iron = 'metal:#292829',
  lead = 'matte:#83888a',
  slates = 'slate:#6b6b75',
  pot = '#a9673f'
const both = [-1, 1]
const doorDepth = 0.31
// Metres along the front from the west corner, and heights above the pavement.
const joint = 9.4
const tall = 12.9,
  low = 11.1,
  crown = 14.55,
  ridge = 12.65
// Depth of the front ranges behind the pavement.
const back = 9.7,
  outshot = 12.7,
  shallow = 10.3,
  hip = 6.8,
  split = 5.2
const hole = (x: number, w: number, a: number, b: number) => opening(x, w, a, b, 0.1)

/** Pale wrought guard on a sill, open below its top rail. */
function sillGuard(k: Kit, o: Opening, tint = '#c9c8c0') {
  const w = o.w + 0.12,
    y = o.sill + 0.02
  for (const v of [0.06, 0.3]) k.box(o.x, y + v, 0.13, w, 0.014, 0.014, tint)
  for (const s of both) k.box(o.x + (s * w) / 2, y + 0.18, 0.07, 0.014, 0.014, 0.13, tint)
  const n = 9
  for (let i = 0; i <= n; i++) k.box(o.x + (i / n - 0.5) * w, y + 0.17, 0.13, 0.01, 0.3, 0.01, tint)
}
/** Black cast panel of small ovals between two rails, as on the first floor of No. 10. */
function lattice(k: Kit, o: Opening) {
  const w = o.w + 0.06,
    y = o.sill + 0.03,
    h = 0.27,
    n = 7
  for (const v of [0, h]) k.box(o.x, y + v, 0.1, w, 0.022, 0.022, iron)
  for (let i = 0; i < n; i++) {
    const x = o.x + ((i + 0.5) / n - 0.5) * w
    for (const s of both) {
      stroke(k, x + (s * w) / n / 2, y, x, y + h / 2, 0.112, 0.014, iron)
      stroke(k, x, y + h / 2, x + (s * w) / n / 2, y + h, 0.112, 0.014, iron)
      stroke(k, x, y + 0.04, x + (s * w) / n / 2.6, y + h / 2, 0.11, 0.012, iron)
      stroke(k, x + (s * w) / n / 2.6, y + h / 2, x, y + h - 0.04, 0.11, 0.012, iron)
    }
  }
}
function areaGrille(k: Kit, x: number, w: number, y: number, h: number) {
  k.box(x, y + h / 2, 0.004, w, h, 0.016, '#171716')
  k.box(x, y + h / 2, 0.03, w, 0.025, 0.025, iron)
  const n = Math.round(w / 0.085)
  for (let i = 0; i <= n; i++) k.box(x + (i / n - 0.5) * w, y + h / 2, 0.026, 0.018, h, 0.018, iron)
}
function window(k: Kit, o: Opening, high = 0.31, ledge = sill, blinds = false) {
  houseSash(k, o, {
    sill: ledge,
    trim: blinds ? '#d4dadf' : white,
    glass: blinds ? 'glass:#476071' : 'glass:#39434b',
  })
  flatArch(k, o, high, 0.17, blinds ? streetHead : rubbed, 0.005)
  if (!blinds) return
  // The narrow vanes show through both sashes. Keep each strip behind
  // its own glazing bars as the upper sash steps out over the lower one.
  const w = o.w - 0.16
  const h = (o.head - o.sill) / 2 - 0.05
  const n = Math.round(w / 0.096)
  for (const s of both) {
    const mid = (o.head + o.sill + s * h) / 2
    const face = (s > 0 ? 0.04 : 0.018) - o.depth
    for (let j = 0; j < n; j++) {
      const u = o.x + w * ((j + 0.5) / n - 0.5)
      const shade = j % 3 ? 'glass:#7e9eb3' : 'glass:#6b8b9e'
      const light = j === 0 || j === n - 1 ? 0.71 : 1
      panel(k, u, mid, face, (0.8 * w) / n, h - 0.06, shade, light, light * (s > 0 ? 0.47 : 0.92))
    }
  }
}
function pipe(k: Kit, x: number, top: number, foot: number, z = 0.09) {
  k.cyl(x, (top + foot) / 2, z, 0.05, 0.05, top - foot, iron, 8)
  for (let y = foot + 0.35; y < top; y += 1.83) k.cyl(x, y, z, 0.068, 0.068, 0.1, iron, 8)
}

/** Six panels in fine mouldings of the same paint. Only No. 9 has a letter plate. */
function leaf(k: Kit, x: number, y: number, w: number, h: number, tint: string, groove: string, post: boolean) {
  const z = -doorDepth
  k.box(x, y + h / 2, z, w, h, 0.06, tint)
  for (const s of both)
    for (const [a, b] of [
      [0.05, 0.36],
      [0.48, 0.79],
      [0.83, 0.94],
    ]) {
      const at = x + s * w * 0.225,
        mid = y + (h * (a + b)) / 2,
        high = h * (b - a),
        wide = w * 0.33
      k.box(at, mid, z + 0.031, wide, high, 0.008, groove)
      k.box(at, mid, z + 0.034, wide - 0.018, high - 0.018, 0.012, tint)
      k.box(at, mid, z + 0.037, wide - 0.036, high - 0.036, 0.012, groove)
      k.box(at, mid, z + 0.04, wide - 0.048, high - 0.048, 0.012, tint)
    }
  if (post) {
    const rail = y + h * 0.42
    k.box(x, rail, z + 0.04, 0.26, 0.08, 0.02, brass)
    k.box(x, rail, z + 0.051, 0.19, 0.036, 0.004, 'metal:#8a7446')
    k.cyl(x + w * 0.39, rail, z + 0.04, 0.022, 0.022, 0.03, brass, 10, Math.PI / 2)
    // A steel plate covers the lock.
    k.box(x + w * 0.405, y + h * 0.606, z + 0.06, 0.071, 0.32, 0.05, 'metal:#938d83')
  } else k.box(x - w * 0.42, y + h * 0.65, z + 0.04, 0.045, 0.072, 0.03, '#1c2023')
}

/** Round-headed doorway with a fan light over a fluted transom. */
function door(k: Kit, x: number, floor: number, [tint, groove]: string[], post: boolean) {
  const w = 0.92,
    spring = 2.93,
    foot = floor + 0.267
  roundHead(k, x, spring, w / 2, w / 2, doorDepth, streetBrick, '#b6b4af')
  archRing(k, x, spring, w / 2, w / 2, 0.238, 0.006, streetHead)
  for (const s of both) {
    k.box(x + s * (w / 2 - 0.025), (foot + spring) / 2, 0.02 - doorDepth, 0.05, spring - foot, 0.1, white)
    // Stone imposts carry the arch.
    k.box(x + s * (w / 2 + 0.12), spring - 0.06, -0.02, 0.24, 0.13, 0.08, 'stone:#adb7c2')
  }
  k.box(x, spring - 0.09, 0.026 - doorDepth, w, 0.18, 0.111, '#bbc6cf')
  for (let i = 0; i < 4; i++)
    k.box(x, spring - 0.149 + i * 0.039, 0.084 - doorDepth, w - 0.1, 0.011, 0.013, '#acb7c1')
  // Seat the fanlight against the same 18 divisions as the curved reveal.
  const on = (r: number, t: number): Vec2 => [x + r * Math.cos(t), spring + r * Math.sin(t)]
  const rim = (i: number): Point => [...on(w / 2, (i * Math.PI) / 18), -doorDepth]
  for (let i = 0; i < 18; i++)
    k.tri([x, spring, -doorDepth], rim(i), rim(i + 1), post ? 'glass:#484742' : 'glass:#435360')
  const paint = '#bac3cb'
  archRing(k, x, spring, 0.412, 0.412, 0.048, 0.02 - doorDepth, paint)
  // Two fine concentric beads at the foot of the fan.
  for (const r of [0.114, 0.144])
    for (let i = 0; i < 8; i++)
      stroke(k, ...on(r, (i * Math.PI) / 8), ...on(r, ((i + 1) * Math.PI) / 8), 0.023 - doorDepth, 0.015, paint)
  for (const t of [1.08, Math.PI - 1.08])
    stroke(k, ...on(0.144, t), ...on(0.412, t), 0.024 - doorDepth, 0.017, paint)
  leaf(k, x, foot, w - 0.09, spring - 0.177 - foot, tint, groove, post)
  // The stone tread sits inside the brick jambs, flush with the walk.
  k.box(x, (foot + floor) / 2 - 0.05, -0.21, w, foot - floor + 0.1, 0.28, 'stone:#bbc1c7')
  k.box(x, floor, -0.017, w, 0.096, 0.32, 'stone:#c6cbd1')
}

/** Recessed cellar lights have a slim pale frame and three divisions.
 * The grating turns out above the pavement at the foot of the frame. */
function cellar(k: Kit, o: Opening) {
  const { x, w, sill: y, head, depth } = o
  const rim = 'metal:#a3a7a7'
  const h = head - y
  const mid = (y + head) / 2
  flatArch(k, o, 0.267, 0.18, 'stock:#a8b6bf:#615e54:0.43')
  panel(k, x, mid, -depth, w, h, '#222221', 0.96, 0.48)
  for (let i = 1; i < 7; i++) panel(k, x, y + (h * i) / 7, 0.009 - depth, w, 0.008, 'metal:#3f4142')
  for (const s of both) {
    k.box(x + (s * w) / 2, mid, 0, 0.025, h, 0.04, rim)
    k.box(x + s * (w / 2 + 0.035), head - 0.048, 0.014, 0.05, 0.022, 0.021, rim)
    k.box(x, mid + (s * h) / 2, 0.008, w + 0.058, 0.024, 0.042, rim)
  }
  for (const s of [-1, 0, 1]) k.box(x + (s * w) / 4, mid, -0.018, 0.017, h, 0.021, rim)
  k.box(x, y - 0.023, 0.096, w, 0.02, 0.199, '#252420')
  for (let j = 0; j < 22; j++) k.box(x + ((j + 0.5) / 22 - 0.5) * w, y - 0.007, 0.096, 0.019, 0.018, 0.2, iron)
}

function eightAndNine(k: Kit, w: number, base: number, grade: (x: number) => number) {
  const u = (x: number) => x - w / 2
  const upper = [2.4, 5.9, 7.8].flatMap((x) => [
    hole(u(x), 1.05, 4.58, 6.5),
    hole(u(x), 1.05, 7.8, 9.5),
    hole(u(x), 0.98, 10.45, 11.82),
  ])
  const lower = [hole(u(1.9), 1.2, 1.21, 3.22), hole(u(7.6), 1.24, 1.21, 3.22)]
  const grilles = [1.7, 7.48].map((x) => {
    const y = grade(u(x)) + 0.044
    return opening(u(x), 1.28, y, y + 0.225, 0.116)
  })
  const lowVent = grade(u(6.13))
  const vent = opening(u(6.13), 0.249, lowVent, lowVent + 0.413, 0.138)
  const doors = [
    [u(3.95), ['#2d5680', '#233e65'], false],
    [u(5.35), ['#121b65', '#0e1345'], true],
  ] as const
  masonry(
    k,
    w,
    base,
    tall - 0.09,
    streetBrick,
    [...upper, ...lower, ...grilles, vent, ...doors.map(([x]) => opening(x, 0.92, base, 3.39, doorDepth))],
    '#b6b4af'
  )
  for (const o of upper) {
    window(k, o, o.sill > 10 ? 0.25 : 0.31, o.sill < 5 ? 'stone:#b4bbc2' : sill, o.sill < 5)
    if (o.sill < 10) sillGuard(k, o)
  }
  for (const o of lower) window(k, o, 0.33, 'stone:#bbc3cc', true)
  for (const [x, tint, post] of doors) door(k, x, grade(x), [...tint], post)
  for (const o of grilles) cellar(k, o)
  roundHead(k, vent.x, vent.head - 0.052, vent.w / 2, 0.052, vent.depth, streetBrick, '#857d71')
  panel(k, vent.x, lowVent + 0.206, -vent.depth, vent.w, 0.414, '#242521', 0.91, 0.48)
  for (const s of both) k.box(vent.x + s * 0.043, lowVent + 0.129, -0.066, 0.018, 0.254, 0.018, iron)
  // Narrow course below the first floor and another under the coping.
  k.box(0, 4.3, 0.008, w, 0.05, 0.05, 'brick:#5d5348')
  k.box(0, tall - 0.55, 0.008, w, 0.06, 0.05, rubbed)
  k.box(0, tall - 0.34, -0.17, w, 0.5, 0.26, gault)
  k.box(0, tall - 0.045, -0.13, w + 0.06, 0.09, 0.4, coping)
  k.box(u(0.16), tall + 0.07, -0.13, 0.34, 0.14, 0.4, coping)
  // Four round plates hold the ends of tie rods beside the west windows.
  for (const [x, y] of [
    [1.84, 9.98],
    [3.0, 9.98],
    [1.84, 12.12],
    [3.0, 12.12],
  ])
    k.cyl(u(x), y, 0.012, 0.1, 0.1, 0.024, '#dedbd0', 14, Math.PI / 2)
  k.box(u(6.18), 1.765, 0.012, 0.47, 0.146, 0.024, '#1c1d1e')
  const plate = { font: 'Georgia,serif', weight: 500, border: false, pixelsPerMetre: 900 }
  k.sign(u(6.18), 1.795, 0.026, 0.45, 0.061, 'SIDNEY SUSSEX COLLEGE', '#1c1d1e', '#e4e2da', 0, {
    ...plate,
    height: 0.6,
  })
  k.sign(u(6.18), 1.74, 0.026, 0.26, 0.047, '8 - 9 Jesus Lane', '#1c1d1e', '#e4e2da', 0, {
    ...plate,
    height: 0.72,
  })
  k.box(u(4.72), 4.72, 0.05, 0.2, 0.3, 0.1, '#dcd8cc')
  k.box(u(4.76), 4.54, 0.045, 0.101, 0.055, 0.089, iron)
  const foot = grade(u(4.79))
  k.cyl(u(4.79), (4.54 + foot) / 2, 0.043, 0.012, 0.012, 4.54 - foot, 'metal:#918f83', 5)
  pipe(k, w / 2 - 0.15, tall - 0.5, grade(w / 2 - 0.15) + 0.02)
  // Small service cover, short standpipe and tufts in the wall joint.
  const low = grade(u(8.95))
  k.box(u(8.82), low + 0.35, 0.014, 0.14, 0.136, 0.032, 'metal:#c5c6c0')
  k.cyl(u(8.96), low + 0.19, 0.044, 0.025, 0.025, 0.39, 'metal:#b4b7b7', 6)
  k.cyl(u(8.96), low + 0.4, 0.044, 0.031, 0.031, 0.075, iron, 6)
  if (k.scope === 'district')
    for (const [x, h] of [
      [6.39, 0.076],
      [8.16, 0.085],
      [8.94, 0.12],
      [9.08, 0.19],
      [9.2, 0.115],
    ])
      clump(k, [u(x), grade(u(x)) - 0.012, 0.11], h, 0.15, '#628351', { seed: x, cards: 7 })
  // A grey street post leans on the west corner in every view since 2014.
  k.rod(u(0.06), grade(u(0.06)), 0.16, u(0.36), 3.9, 0.07, 0.042, '#7b868d', 10)
  k.box(u(0.25), 2.62, 0.15, 0.36, 0.24, 0.012, '#eceae3', 0, 0, -0.08)
}

// The narrow outer panes and low horizontal lights set this borrowed
// sash apart from the six-over-six windows on the brick front.
function passage(k: Kit, gate: Opening, floor: number) {
  const { x, w, head, depth } = gate
  const rail = 2.392
  const h = rail - floor
  const mid = floor + h / 2
  const paint = '#d0ced0'
  const dark = 'metal:#222629'
  panel(k, x, mid, -depth, w, h, '#283035', 0.52, 1.09)
  // The fan of ironwork at the far end is visible above the mesh.
  k.box(x, rail - 0.163, -0.484, 0.45, 0.283, 0.022, 'glass:#8d9593')
  for (const s of both) {
    stroke(k, x + s * 0.228, rail - 0.215, x + s * 0.132, rail - 0.045, -0.463, 0.025, iron)
  }
  for (let i = -2; i <= 2; i++) panel(k, x + i * 0.08, rail - 0.166, -0.455, 0.016, 0.269, iron)
  panel(k, x, rail - 0.159, -0.45, 0.45, 0.025, iron)
  const span = w - 0.078
  const high = head - rail
  panel(k, x, rail + high / 2, -0.115, w, high, 'glass:#42464a', 1, 0.58)
  for (const s of both) {
    k.box(x + s * (w / 2 - 0.02), (floor + head) / 2, -0.018, 0.049, head - floor, 0.1, paint)
    k.box(x + s * 0.295, rail + high / 2, -0.076, 0.024, high, 0.04, paint)
  }
  k.box(x, rail + high / 2, -0.072, 0.028, high, 0.046, paint)
  for (const y of [0.106, 0.439]) k.box(x, rail + y, -0.069, span, 0.026, 0.05, paint)
  k.box(x, head - 0.018, -0.01, w + 0.035, 0.065, 0.13, white)
  k.box(x, rail, -0.037, w, 0.073, 0.1, paint)
  for (const v of [0.075, 1.019, h - 0.249]) k.box(x, floor + v, -0.062, span, 0.026, 0.033, iron)
  for (let i = 0; i <= 10; i++) k.box(x + (i / 10 - 0.5) * span, mid, -0.055, 0.017, h - 0.059, 0.018, dark)
  for (let i = 1; i < 28; i++) panel(k, x, floor + 0.07 + ((h - 0.319) * i) / 28, -0.081, span, 0.011, iron)
  for (const s of both) {
    const point = (i: number): Vec2 => {
      const a = (Math.PI * i) / 6
      const radius = 0.077 - i * 0.003
      return [x + s * (0.301 + Math.cos(a) * radius), rail - 0.149 + Math.sin(a) * radius]
    }
    for (let i = 0; i < 14; i++) stroke(k, ...point(i), ...point(i + 1), -0.04, 0.015, dark)
  }
  k.box(x + span / 2 - 0.027, floor + 1.144, -0.038, 0.07, 0.173, 0.038, dark)
  k.cyl(x + span / 2 - 0.024, floor + 1.144, -0.016, 0.016, 0.016, 0.015, brass, 6, Math.PI / 2)
}

function ten(k: Kit, w: number, base: number, grade: (x: number) => number) {
  const u = (x: number) => x - w / 2
  const upper = [1.8, 4.15].flatMap((x) => [hole(u(x), 1.05, 4.62, 6.6), hole(u(x), 1.05, 7.9, 9.85)])
  const head = 4.2
  const sash = hole(u(4.1), 1.04, 0.74, 2.74),
    gate = opening(u(0.62), 0.86, base, 3.14, 0.5),
    entry = opening(u(1.98), 0.96, base, 2.74, 0.14)
  // The stucco covers the foot of the brick front.
  masonry(k, w, base, head, stucco, [sash, gate, entry], white)
  k.at(0, head, -0.014, 0, () =>
    masonry(
      k,
      w,
      -0.7,
      low - 0.07 - head,
      gault,
      upper.map((o) => ({ ...o, sill: o.sill - head, head: o.head - head })),
      white
    )
  )
  for (const o of upper) {
    window(k, o)
    if (o.sill < 7) lattice(k, o)
    else sillGuard(k, o, iron)
  }
  houseSash(k, sash, { sill: stucco, trim: white, glass: 'glass:#7e7a69' })
  k.box(0, head - 0.05, 0.05, w, 0.09, 0.12, stucco)
  k.box(0, head + 0.02, 0.075, w, 0.06, 0.17, stucco)
  passage(k, gate, grade(gate.x))
  k.box(u(1.237), 1.704, 0.014, 0.138, 0.272, 0.036, 'metal:#a8a9a6')
  // White six-panel door under a dark light.
  const sillAt = grade(entry.x) + 0.04
  panelledDoor(
    k,
    entry.x,
    sillAt,
    0.84,
    2.2 - sillAt,
    -0.08,
    '#e6e3da',
    [
      [0.05, 0.33],
      [0.49, 0.76],
      [0.8, 0.95],
    ],
    '#b9b5aa'
  )
  panel(k, entry.x, 2.46, -0.1, 0.84, 0.42, 'glass:#23282b')
  for (const s of both) k.box(entry.x + s * 0.455, (sillAt + 2.74) / 2, -0.03, 0.07, 2.74 - sillAt, 0.14, white)
  k.box(entry.x, 2.23, -0.05, 0.84, 0.07, 0.12, white)
  k.box(entry.x, 2.72, -0.03, 0.96, 0.06, 0.14, white)
  k.box(entry.x, sillAt - 0.05, 0, 1.02, 0.1, 0.3, 'stone:#a39786')
  k.box(u(2.66), 1.5, 0.012, 0.11, 0.24, 0.03, '#2c2e2f')
  areaGrille(k, u(4.85), 0.88, grade(u(4.85)) + 0.03, 0.36)
  k.box(0, low - 0.3, -0.17, w, 0.46, 0.26, gault)
  k.box(0, low - 0.035, -0.13, w, 0.07, 0.36, coping)
  k.box(0, low - 0.1, 0.03, w, 0.07, 0.07, '#4a4642')
  pipe(k, 0.14 - w / 2, low - 0.12, grade(-w / 2) + 0.02)
  k.box(u(0.75), 4.72, 0.05, 0.2, 0.26, 0.1, '#dcd8cc')
  k.box(u(1.35), 8.72, 0.05, 0.2, 0.3, 0.1, '#2e6f86')
}

/** Stair and room windows of the west wall, seen over the roofs of 7a. `u` runs from the front. */
const flank = (w: number) => {
  const x = (d: number) => w / 2 - d
  return [
    hole(x(0.74), 0.92, 4.58, 6.5),
    hole(x(0.74), 0.92, 7.8, 9.5),
    hole(x(0.74), 0.92, 10.45, 11.82),
    hole(x(5.75), 0.84, 5.75, 7.4),
    hole(x(5.75), 0.84, 9.2, 10.85),
    hole(x(7.3), 0.88, 7.75, 9.4),
    hole(x(7.3), 0.88, 10.45, 11.8),
    hole(x(10.7), 0.46, 7.9, 8.95),
  ]
}

const model: BuildingDetail = {
  id: 'w965378223',
  name: '8–10 Jesus Lane',
  aliases: ['8 Jesus Lane', '9 Jesus Lane', '10 Jesus Lane'],
  view: [177.6, -457.6, 171.8, -464.2, 5.5],
  eaves: tall,
  mass(k, site) {
    const p = site.points
    const w = Math.hypot(p[1][0] - p[0][0], p[1][1] - p[0][1])
    const t: Vec2 = [(p[1][0] - p[0][0]) / w, (p[1][1] - p[0][1]) / w]
    // u along the front from the west corner, d behind it.
    const world = (u: number, d: number): Vec2 => [p[0][0] + u * t[0] + d * t[1], p[0][1] + u * t[1] - d * t[0]]
    const local = ([x, z]: Vec2): Vec2 => [
      (x - p[0][0]) * t[0] + (z - p[0][1]) * t[1],
      (x - p[0][0]) * t[1] - (z - p[0][1]) * t[0],
    ]
    const [north, rear, west] = [p[2], p[3], p[4]].map((q) => local(q))
    // The party walls lean a little towards the east.
    const left = (d: number) => (west[0] * d) / west[1]
    const party = (d: number) => joint + 0.045 * d
    const right = (d: number) =>
      d < north[1]
        ? w + ((north[0] - w) * d) / north[1]
        : north[0] + ((rear[0] - north[0]) * (d - north[1])) / (rear[1] - north[1])
    const end = (u: number) => rear[1] + ((west[1] - rear[1]) * (rear[0] - u)) / (rear[0] - west[0])

    elevation(k, site, world(0, 0), world(joint, 0), (n, base, grade) => eightAndNine(k, n, base, grade))
    elevation(k, site, world(joint, 0), world(w, 0), (n, base, grade) => ten(k, n, base, grade))

    // West wall: level parapet, a gable over the slates, then the lower rear.
    elevation(k, site, world(left(outshot), outshot), world(0, 0), (n, base) => {
      const holes = flank(n)
      // The front range stands higher than the rear one, so each has its own run of brick.
      const run = (from: number, to: number, y: number, top: [number, number][]) => {
        const middle = n / 2 - (from + to) / 2
        k.at(middle, 0, 0, 0, () => {
          const mine = holes
            .filter((o) => Math.abs(o.x - middle) < (to - from) / 2)
            .map((o) => ({ ...o, x: o.x - middle }))
          masonry(k, to - from, base, y, gault, mine, white)
          copedGable(k, to - from, y, top, gault, coping)
        })
      }
      run(back, n, 11.5, [
        [0, 11.7],
        [n - back, 14.45],
      ])
      run(0, back, 11.95, [
        [0, 14.45],
        [back - split, crown + 0.25],
        [back - 0.45, tall],
        [back, tall],
      ])
      for (const o of holes) {
        window(k, o, 0.27)
        if (o.x > 3 && o.sill < 10) sillGuard(k, o)
      }
      pipe(k, n / 2 - 0.16, 12.2, base)
      pipe(k, n / 2 - 3.55, 6.9, 3.9)
    })
    const at = (u: number, y: number, d: number): Point => {
      const [x, z] = world(u, d)
      return [x, y, z]
    }
    const roofs: Point[][] = []
    const roof = (...face: Point[]) => {
      slope(k, slates, ...face)
      roofs.push(face)
    }
    // 8 and 9: low pitch behind the parapet, a flat crown, then a steeper fall.
    const gutter = tall - 0.45
    roof(
      at(left(0.3) + 0.03, gutter, 0.3),
      at(party(0.3) - 0.03, gutter, 0.3),
      at(party(split), crown, split),
      at(left(split), crown, split)
    )
    const flat = [
      at(left(split), crown, split),
      at(party(split), crown, split),
      at(party(back), 14.2, back),
      at(left(back), 14.2, back),
    ]
    leads(k, lead, flat)
    roofs.push(flat)
    roof(
      at(left(outshot), 11.5, outshot),
      at(party(outshot), 11.5, outshot),
      at(party(back), 14.2, back),
      at(left(back), 14.2, back)
    )
    const wall = (a: Vec2, b: Vec2, y: number, holes: [number, number, number, number][] = [], foot?: number) =>
      elevation(k, site, world(...a), world(...b), (n, base) => {
        const open = holes.map(([x, wide, s, h]) => hole(x * n - n / 2, wide, s, h))
        masonry(k, n, foot ?? base, y, gault, open, white)
        for (const o of open) window(k, o, 0.24)
      })
    // Rear walls. No photograph shows them.
    const step = 5.6
    wall([party(outshot), outshot], [left(outshot), outshot], 11.52, [
      [0.2, 1, 4.6, 6.2],
      [0.2, 1, 7.7, 9.2],
      [0.5, 0.8, 9.1, 10.5],
      [0.8, 1, 7.7, 9.2],
    ])
    // East wall of the taller pair above the roof of No. 10, with the stack on it.
    elevation(k, site, world(party(0), 0.02), world(party(outshot), outshot), (n) => {
      const line: [number, number][] = [
        [0, tall],
        [0.45, tall],
        [split, crown + 0.25],
        [back, 14.45],
        [n, 11.7],
      ]
      copedGable(k, n, 2, line, gault, coping)
    })
    // No. 10, one storey lower and not so deep.
    roof(
      at(party(0.3), low - 0.4, 0.3),
      at(right(0.3), low - 0.4, 0.3),
      at(right(4), ridge, 4),
      at(party(4), ridge, 4)
    )
    const crest = [
      at(party(4), ridge, 4),
      at(right(4), ridge, 4),
      at(right(hip), ridge - 0.05, hip),
      at(party(hip), ridge - 0.05, hip),
    ]
    leads(k, lead, crest)
    roofs.push(crest)
    roof(
      at(party(shallow), 10.5, shallow),
      at(right(shallow), 10.5, shallow),
      at(right(hip), ridge - 0.05, hip),
      at(party(hip), ridge - 0.05, hip)
    )
    wall([right(shallow), shallow], [party(shallow), shallow], 10.54, [
      [0.25, 0.95, 4.6, 6.2],
      [0.25, 0.95, 7.7, 9.2],
      [0.7, 0.95, 4.6, 6.2],
      [0.7, 0.95, 7.7, 9.2],
    ])
    // The gable towards No. 11 is a party wall below that house's own roof.
    for (const [a, b] of [
      [0.02, north[1]],
      [north[1], shallow],
    ])
      elevation(k, site, world(right(a), a), world(right(b), b), (n, base) => {
        const y = (d: number) =>
          d < 0.4
            ? low
            : d < 4
              ? low - 0.35 + ((ridge + 0.2 - low + 0.35) * (d - 0.4)) / 3.6
              : d < hip
                ? ridge + 0.2
                : ridge + 0.2 - ((ridge - 10.5) * (d - hip)) / (shallow - hip)
        const stops = [a, 0.4, 4, hip, b].filter((d, i, all) => d >= a && d <= b && all.indexOf(d) === i)
        copedGable(
          k,
          n,
          base,
          stops.map((d): [number, number] => [((d - a) / (b - a)) * n, y(d)]),
          gault,
          coping
        )
      })
    // Low rear rooms up to the college range and the yard.
    const cut = 6
    const flatRoof = (a: (d: number) => number, b: (d: number) => number, d: number, y: number) => {
      const corner = (side: (d: number) => number): Point => {
        const far = end(side(15.4)) - 0.02
        return at(side(far), y - 0.12, far)
      }
      const face = [at(a(d), y, d), at(b(d), y, d), corner(b), corner(a)]
      leads(k, lead, face)
      roofs.push(face)
    }
    flatRoof(left, () => cut, outshot, step)
    flatRoof(() => cut, party, outshot, 3)
    flatRoof(party, right, shallow, 3.2)
    wall([right(shallow), shallow], [rear[0], rear[1]], 3.2)
    wall([rear[0], rear[1]], [party(end(10)), end(10)], 3.2, [[0.5, 1, 1.2, 2.3]])
    wall([party(end(10)), end(10)], [cut, end(cut)], 3)
    wall([cut, end(cut)], [west[0], west[1]], step, [[0.5, 1, 3.4, 4.8]])
    wall([west[0], west[1]], [left(outshot), outshot], step)
    wall([cut, outshot], [cut, end(cut)], step, [], 2.8)

    // Long stacks on the two eastern party walls.
    const [cx, cz] = world(party(4.6) - 0.16, 4.6)
    const yaw = Math.atan2(-t[1], t[0])
    k.at(cx, 0, cz, yaw, () => {
      shaft(k, 0, 0, 0.62, 2.7, 12.2, 15.1, rubbed)
      pots(
        k,
        [-1, -0.35, 0.35, 1].map((z): Vec2 => [0, z]),
        15.1,
        pot,
        0.5
      )
    })
    const [ex, ez] = world(right(3.25) - 0.42, 3.25)
    k.at(ex, 0, ez, yaw, () => {
      shaft(k, 0, 0, 0.8, 1.7, 11.2, 14.4, 'stock:#8d8472')
      pots(
        k,
        [-0.5, 0, 0.5].map((z): Vec2 => [0, z]),
        14.4,
        pot,
        0.42
      )
    })
    if (k.scope === 'district') {
      const pitches = roofs.flatMap((f) => f.slice(2).map((_, i): Pitch => [f[0], f[i + 1], f[i + 2]]))
      roofProfiles.set(site, roofHeight(foundationLevel(site), pitches, 3))
    }
    return true
  },
}
export default model
