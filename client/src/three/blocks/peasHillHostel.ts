import { streetThreshold } from '../coreFrontage'
import type { Kit } from '../kit'
import { coat, face } from '../regional/homeFinish'
import { panel, sheet, type Point } from './botolphMasonry'
import { peasAnthropologie } from './marketHillDisplays'
import { glazedEntrance, mannequin } from './shopDisplays'
import type { Elevation } from './types'

// Peas Hill, looking south towards St Edward's. Five narrow bays and a
// central shop door in Sandy B's frontal view, 29 December 2011 (Geograph
// 2753764). John Sutton, 28 April 2017 (5367980), shows the recessed upper
// glazing, guards and dark parapet. The shop display follows Mr Ignavy,
// 30 November 2024 (7939435). The internal layout and dimensions are estimates.
const brick = coat('brick:#ffe3b8:#9e8165:0.38'),
  charcoal = 'castConcrete:#898783',
  bronze = 'metal:#666260',
  steel = 'metal:#d6d5cf',
  pane = 'plateGlass:#b0b9b6',
  ivory = '#e8e2d3'
const soffit = 3.44
const sides = [-1, 1]

// The pale stretchers wrap both reveals. Use a target colour so the
// original red of the shared brick map does not stain the light piers.
function masonry(k: Kit, x: number, w: number, low: number, high: number) {
  const l = x - w / 2,
    r = x + w / 2,
    front = 0.257,
    back = 0.057
  const edges = [
    [l, back, l - 0.2],
    [l, front, l],
    [r, front, r],
    [r, back, r + 0.2],
  ]
  for (let i = 0; i < 3; i++) {
    const [a, z, u] = edges[i],
      [b, t, v] = edges[i + 1]
    face(
      k,
      [
        [a, low, z],
        [b, low, t],
        [b, high, t],
        [a, high, z],
      ],
      brick,
      [
        [u, low],
        [v, low],
        [v, high],
        [u, high],
      ]
    )
  }
  sheet(k, [l, low, back], [r, low, back], [r, low, front], [l, low, front], '#917659')
  sheet(k, [l, high, front], [r, high, front], [r, high, back], [l, high, back], '#c5ab84')
}

function guard(k: Kit, x: number, y: number, w: number, h: number) {
  k.box(x, y + h, 0.218, w, 0.044, 0.052, bronze)
  for (let i = 0; i < 9; i++) k.box(x + ((i - 4) * w) / 9, y + h / 2, 0.218, 0.021, h, 0.024, steel)
}

function rooms(k: Kit, w: number, h: number) {
  const opening = 1.3,
    pier = (w - opening * 5) / 6,
    pitch = opening + pier,
    first = soffit + 0.43,
    roof = h - 0.97,
    middle = (first + roof) / 2
  // The dark horizontal joints are much shallower at the brick piers
  // than the panels below the windows. The piers stand proud of both.
  k.box(0, (soffit + h) / 2, 0.024, w, h - soffit, 0.066, charcoal)
  for (let i = 0; i < 6; i++) {
    const x = (i - 2.5) * pitch
    for (const [bottom, top] of [
      [first - 0.055, middle - 0.08],
      [middle + 0.18, roof],
    ])
      masonry(k, x, pier, bottom, top)
    for (const [bottom, top] of [
      [soffit, first - 0.055],
      [middle - 0.08, middle + 0.18],
      [roof, h],
    ])
      k.box(x, (bottom + top) / 2, 0.09, pier, top - bottom, 0.196, charcoal)
    for (const t of [1 / 3, 2 / 3]) panel(k, x, roof + t * (h - roof), 0.191, pier, 0.018, '#453f3c')
    for (const s of sides)
      k.cyl(x + s * pier * 0.392, soffit + 0.17, 0.19, 0.023, 0.023, 0.012, steel, 7, Math.PI / 2)
  }
  for (let i = 0; i < 5; i++) {
    const x = (i - 2) * pitch
    for (const [bottom, top] of [
      [soffit, first],
      [middle - 0.3, middle + 0.48],
      [roof - 0.18, roof],
    ])
      k.box(x, (bottom + top) / 2, 0.086, opening, top - bottom, 0.196, 'castConcrete:#716f6e')
    for (const [lo, hi] of [
      [first, middle - 0.3],
      [middle + 0.48, roof - 0.18],
    ]) {
      const y = (lo + hi) / 2,
        height = hi - lo
      panel(k, x, y, 0.075, opening, height, 'glass:#8a9192', 0.83, 0.62)
      // Recess the curtains behind the transoms. The taller second-storey
      // panes reflect the sky, while the lower bays are often drawn across.
      if (lo === first || i === 1) {
        const drawn = i === 2 ? 0.29 : i === 0 ? 0.54 : 0.94
        for (let j = 0; j < 8; j++) {
          const size = (opening * drawn) / 8
          panel(
            k,
            x - opening / 2 + (j + 0.5) * size,
            y,
            0.083,
            size,
            height,
            j % 2 ? '#b1ada4' : '#d6d1c9',
            0.94,
            0.62
          )
        }
      }
      for (const s of sides) k.box(x + s * 0.627, y, 0.125, 0.046, height, 0.11, bronze)
      for (const v of [lo + 0.022, hi - 0.355, hi - 0.022]) k.box(x, v, 0.13, opening, 0.044, 0.09, bronze)
      if (lo === first) k.box(x, y - 0.164, 0.134, 0.046, height - 0.355, 0.074, bronze)
    }
    guard(k, x, first, opening, 0.91)
    guard(k, x, roof, opening, h - roof - 0.022)
  }
}

// The folded paper petals stand off a teal partition with a pale border.
function flower(k: Kit, x: number) {
  k.box(x + 0.195, 1.705, 0.023, 2.94, 2.736, 0.018, '#24635b')
  for (const [left, y, h, tint] of [
    [0.318, 2.27, 0.128, '#d2c5a7'],
    [0.469, 2.155, 0.039, '#b38a50'],
  ] as const) {
    const top = y - h / 2
    panel(k, x + (1.496 + left) / 2, y, 0.036, 1.496 - left, h, tint)
    panel(k, x + left + h / 2, (top + 0.35) / 2, 0.036, h, top - 0.35, tint)
  }
  const centre: Point = [x, 2.17, 0.098]
  for (let i = 0; i < 6; i++) {
    const a = (i * Math.PI) / 3 + 0.17
    const at = (r: number, angle: number, z: number): Point => [
      x + 1.28 * r * Math.cos(angle),
      2.17 + r * Math.sin(angle),
      z,
    ]
    const tip = at(0.735, a, 0.11)
    sheet(k, centre, at(0.41, a - 0.46, 0.049), at(0.67, a - 0.298, 0.059), tip, '#d2b987')
    sheet(k, centre, tip, at(0.67, a + 0.298, 0.059), at(0.41, a + 0.46, 0.049), '#f4dfb7')
  }
}

// Shallow racks of folded goods between the figures. Keep all contents
// behind the glass without cutting into the walk or loading interior photos.
function shelves(k: Kit, x: number) {
  const fabric = ['#eed8af', '#99604c', '#c69966', '#ead4bb', '#596764']
  for (const s of sides) k.box(x + s * 0.584, 1.235, 0.054, 0.036, 1.788, 0.072, '#654127')
  for (let i = 0; i < 4; i++) {
    const y = 0.55 + i * 0.506
    k.box(x, y, 0.102, 1.24, 0.052, 0.175, '#835331')
    for (let j = 0; j < 3; j++) {
      const u = x + (j - 1) * 0.36
      const height = 0.074 + ((j + i) % 3) * 0.038
      k.box(u, y + 0.026 + height / 2, 0.088, 0.317, height, 0.129, fabric[(i + j * 2) % 5])
      k.box(u, y + 0.062 + height, 0.094, 0.29, 0.072, 0.12, fabric[(i + j * 2 + 1) % 5])
    }
  }
}

function clothes(k: Kit, x: number) {
  const fabric = ['#76403b', '#c69255', '#d5b794', '#a17f67', '#495652']
  k.box(x, 2.13, 0.125, 1.72, 0.03, 0.026, 'metal:#b19668')
  for (const s of sides) k.box(x + s * 0.84, 1.23, 0.125, 0.027, 1.81, 0.027, bronze)
  for (let i = 0; i < 10; i++) {
    const u = x + (i - 4.5) * 0.154,
      height = 0.97 + ((i * 3) % 7) * 0.07
    k.box(u, 2.052, 0.125, 0.017, 0.154, 0.016, steel)
    k.box(u, 1.985 - height / 2, 0.125, 0.142, height, 0.18, fabric[Math.floor(i / 2)], 0, 0.19)
  }
}

function shop(k: Kit, face: Elevation) {
  const step = streetThreshold(k, 'r2196957', face, 0, 0.32),
    half = face.w / 2,
    jamb = 0.928,
    span = half - jamb,
    plinth = 0.307,
    foot = k.scope === 'district' ? -0.13 : 0
  peasAnthropologie(k, face.w, step)
  k.at(0, step, -0.03, 0, () => glazedEntrance(k, 2 * jamb, 2.56 - step, steel, true, true))
  k.box(0, (soffit + 2.56) / 2, 0.135, jamb * 2, soffit - 2.56, 0.283, ivory)
  for (const s of sides) {
    const x = (s * (half + jamb)) / 2
    k.box(x, (plinth + foot) / 2, 0.114, span, plinth - foot, 0.25, '#282729')
    k.box(x, plinth + 0.018, 0.119, span, 0.036, 0.258, ivory)
    k.box(x, 3.367, 0.18, span, 0.145, 0.387, '#9d8866')
    k.box(x, 2.995, 0.06, span, 0.04, 0.074, '#745737')
    for (const side of sides) {
      const u = x + side * (span / 2 - 0.072)
      k.box(u, 1.82, 0.108, 0.144, 2.99, 0.198, '#c9c3b1')
    }
    // Flush butt joints in the glass. Above the shop the panes fold back
    // towards the recessed strip of ceiling lights under the hostel rooms.
    for (let i = 0; i < 5; i++) {
      const u = x + ((i - 2) * span) / 5
      k.cyl(u, 3.28, 0.23, 0.062, 0.062, 0.035, 'light:#ffe6ac', 8)
      for (const d of sides) {
        k.box(u + d * 0.16, 2.928, 0.067, 0.076, 0.1, 0.076, '#85633c')
        k.box(u + d * 0.16, 2.856, 0.067, 0.09, 0.044, 0.09, 'light:#ffdda6')
      }
      if (i) panel(k, u - span / 10, 1.572, 0.239, 0.014, 2.48, '#948c7c')
    }
    const l = x - span / 2,
      r = x + span / 2
    panel(k, x, 1.571, 0.235, span, 2.48, pane)
    sheet(k, [l, 2.811, 0.235], [r, 2.811, 0.235], [r, 3.3, 0.135], [l, 3.3, 0.135], pane)
  }
  k.box(-4.11, 0.169, -0.752, 2.94, 0.37, 0.103, '#24635b')
  k.at(0, 0, -0.777, 0, () => flower(k, -4.305))
  for (const x of [-1.948, 3.275]) shelves(k, x)
  for (const [x, cloth, dress] of [
    [-4.87, '#e2d6bf', false],
    [-3.72, '#91c9ba', true],
    [2.18, '#80543b', true],
    [4.32, '#dbcdb0', false],
  ] as const)
    k.at(0, 0, -0.155, 0, () => mannequin(k, x, cloth, dress, plinth + 0.036))
  for (const x of [-6.655, 6.378]) clothes(k, x)
  k.box(3.21, 2.595, 0.168, 3.49, 0.342, 0.056, 'light:#fff2cb')
  k.sign(3.21, 2.595, 0.201, 3.43, 0.286, 'ANTHROPOLOGIE', 'transparent', '#363133', 0, {
    border: false,
    tracking: 0.176,
    weight: 600,
    height: 0.82,
  })
}

export function peasHillHostel(k: Kit, face: Elevation) {
  rooms(k, face.w, face.h)
  shop(k, face)
}
