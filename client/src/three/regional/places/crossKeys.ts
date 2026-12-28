import type { Vec2 } from '../../../geo'
import type { Kit } from '../../kit'
import { length, yawOf } from '../../roadPlan'
import { panel, windowGlass } from '../../wallPanel'
import type { Place } from '../placePainters'
import { glazed, pitched, sheet } from '../placeParts'
import { light, pierced, quad } from '../stEdmundsHomes'

// Former Cross Keys, 9 Saxon Street. Keep the Brookside study's roof levels
// (EA, 11 Dec 2019) and setback. Radius, openings, colours and rear are estimates.
// Brookside, N Chadwick, 24 Dec 2021 https://www.geograph.org.uk/photo/7200253
// Corner, Kim Fyson, 21 May 2014 https://www.geograph.org.uk/photo/3988291
// Address https://www.japassushi.co.uk/contact.aspx
const plum = 'render:#765652',
  yellow = 'paintedStock:#ffe867',
  trim = '#201e26',
  iron = 'enamel:#25232a'
const flat = 3.1,
  setback = 6.3,
  eaves = 6.7,
  ridge = 8.4

// Thin swept timber below the bargeboards and over the four lights of each sash.
function bow(
  k: Kit,
  l: number,
  r: number,
  a: number,
  b: number,
  rise: number,
  z: number,
  rail: number,
  cap?: number
) {
  let x = l,
    y = a
  const steps = r - l < 0.3 ? 4 : 8
  for (let i = 1; i <= steps; i++) {
    const t = i / steps,
      u = l + (r - l) * t,
      v = a + (b - a) * t + rise * 4 * t * (1 - t)
    quad(k, [x, y - rail, z], [u, v - rail, z], [u, v, z], [x, y, z], trim)
    // Close the wall over each head. Only the projecting brackets need soffits.
    if (cap) quad(k, [x, y, 0], [u, v, 0], [u, cap, 0], [x, cap, 0], yellow)
    if (z > 0)
      quad(k, [x, y - rail, z - rail], [u, v - rail, z - rail], [u, v - rail, z], [x, y - rail, z], trim)
    x = u
    y = v
  }
}

function gable(k: Kit) {
  const bays = [-1.31, 1.31].map((x) => ({ x, y: 5.71, w: 1.08, h: 1.32 }))
  pierced(k, 6, flat, () => eaves, bays, yellow)
  for (const { x, w, h, y } of bays) {
    // Pale fabric inside the upper panes. Leave the reflections on a
    // separate plane behind the bars and the curved glazing heads.
    windowGlass(k, x, y, -0.16, w, h, 3, false, x < 0 ? '#e3dcd5' : '#d8d1cc')
    for (const u of [-0.38, -0.13, 0.13, 0.38]) panel(k, x + u, y, -0.145, 0.043, h, '#bdb5af')
    panel(k, x, y, -0.096, w, h, 'plateGlass:#aeb8be')
    k.box(x, 5.03, 0, 1.2, 0.085, 0.21, trim)
    k.box(x, 5.91, -0.048, w, 0.049, 0.078, trim)
    const head = (u: number) => 6.34 - 0.19 * (u / 0.54) ** 2
    for (let i = 0; i <= 4; i++) {
      const u = (i - 2) * 0.255,
        top = head(u)
      k.box(x + u, (5.05 + top) / 2, -0.047, i % 4 ? 0.029 : 0.059, top - 5.05, 0.068, trim)
      if (i) bow(k, x + u - 0.255, x + u, 6.09, 6.09, 0.116, -0.031, 0.023)
    }
    bow(k, x - 0.54, x + 0.54, 6.15, 6.15, 0.19, 0, 0.073, 6.37)
  }
  // Small projecting circular sign between the two sashes, December 2021.
  k.cyl(0, 6.7, 0.094, 0.47, 0.47, 0.115, '#e7ded1', 24, Math.PI / 2)
  const crown = (angle: number): [number, number, number] => [
    0.46 * Math.cos(angle),
    6.7 + 0.46 * Math.sin(angle),
    0.155,
  ]
  for (let i = 0; i < 16; i++) {
    const a = ((i - 2) * Math.PI) / 12
    k.tri([0, 6.95, 0.155], crown(a), crown(a + Math.PI / 12), '#d84543')
  }
  k.sign(0, 6.54, 0.16, 0.65, 0.26, 'Japas', 'transparent', trim, 0, {
    font: 'sans-serif',
    border: false,
  })
  const drops = [-2.84, -2.04, -1.24, -0.44, 0.44, 1.24, 2.04, 2.84]
  const foot = (x: number) => ridge - 0.46 - (Math.abs(x) * (ridge - eaves)) / 3
  for (const [i, x] of drops.entries()) {
    const y = foot(x),
      end = i === 0 || i === drops.length - 1
    if (i) bow(k, drops[i - 1], x, foot(drops[i - 1]), y, i === 4 ? 0.55 : 0.32, 0.2, 0.081)
    k.box(x, y + 0.033, 0.104, end ? 0.12 : 0.062, end ? 0.56 : 0.2, 0.22, trim)
  }
}

// Printed menus catch the light behind the glass. Small, original rice
// and salmon shapes stand in for the changing pictures on the cards.
function menu(k: Kit, x: number, y: number, z: number, size: number, salmon: boolean) {
  for (const [i, [w, h, ink]] of (
    [
      [1, 0.82, '#342c2a'],
      [0.8, 0.66, '#ffebbf'],
      [0.43, 0.38, salmon ? '#e77450' : '#87a451'],
    ] as const
  ).entries()) {
    const point = (j: number): [number, number, number] => {
      const a = (Math.PI * j) / 4
      return [x + w * size * Math.cos(a), y + h * size * Math.sin(a), z + 0.004 * i]
    }
    for (let j = 1; j < 7; j++) k.tri(point(0), point(j), point(j + 1), ink)
  }
}

// A second motif for the curved poster. Keep the skewed paper shapes
// inside one facet so a joint cannot clip the edge of the design.
function nigiri(k: Kit, y: number, size: number) {
  const point = (x: number, h: number, z: number): [number, number, number] => [
    size * (x - h * 0.24),
    y + size * (h + x * 0.24),
    z,
  ]
  const fill = (a: number, b: number, c: number, d: number, z: number, ink: string) =>
    quad(k, point(a, -0.66, z), point(b, -0.66, z), point(d, 0.68, z), point(c, 0.68, z), ink)
  fill(-0.59, 0.59, -0.58, 0.59, 0.014, '#f7dfc4')
  fill(-0.55, 0.5, -0.47, 0.56, 0.018, '#e16a45')
  for (const dx of [-0.33, 0.07]) fill(dx, dx + 0.11, dx + 0.22, dx + 0.31, 0.022, '#f3b483')
}

// The entrance and a single recessed display face Brookside. Leave the pane
// clear of the blinds, menu cards and small pots on the inner sill.
function shop(k: Kit, width: number) {
  const door = { x: -1.69, y: 1.29, w: 1.16, h: 2.26 }
  const bay = { x: 0.72, y: 1.78, w: 3.04, h: 1.28 }
  pierced(k, width, -0.32, () => flat, [door, bay], plum, 0.31)
  k.box(door.x, door.y, -0.23, door.w, door.h, 0.16, trim)
  windowGlass(k, door.x, 2.21, -0.14, 1.04, 0.29, 4)
  for (const u of [-0.26, 0, 0.26]) k.box(door.x + u, 2.21, -0.115, 0.032, 0.31, 0.042, trim)
  k.box(door.x, 1.54, -0.14, 0.84, 0.84, 0.035, 'glass:#3c3942')
  k.box(door.x - 0.41, 1.12, -0.08, 0.04, 0.31, 0.07, 'metal:#bc9652')
  k.box(door.x, 0.08, -0.1, door.w, 0.16, 0.24, 'stone:#988d79')
  k.box(bay.x, bay.y, -0.31, bay.w, bay.h, 0.04, '#242025')
  k.box(bay.x, 1.09, -0.1, bay.w + 0.15, 0.12, 0.4, 'render:#71585e')
  for (let i = 0; i < 3; i++) {
    const x = bay.x + ((i - 1) * bay.w) / 3
    k.box(x, 2.14, -0.18, 1, 0.47, 0.024, ['#80534a', '#89654c', '#67443b'][i])
    if (i !== 1) {
      for (let n = -1; n <= 1; n++) menu(k, x + 0.24 * n, 2.15 + (i - 1) * n * 0.039, -0.156, 0.119, n !== 0)
    }
    if (i === 0) {
      for (const u of [-0.21, 0.21]) {
        k.box(x + u, 1.55, -0.09, 0.37, 0.67, 0.02, '#e8d4b5')
        for (let j = 0; j < 5; j++)
          panel(k, x + u, 1.73 - j * 0.091, -0.075, 0.26, j ? 0.011 : 0.062, '#9c5540')
      }
    } else {
      for (let j = -5; j <= 5; j++) panel(k, x + j * 0.088, 1.6, -0.257, 0.035, 0.89, '#493934')
      k.cyl(x, 1.22, -0.16, 0.089, 0.065, 0.14, '#ddd6c7', 8)
      for (const j of [-1, 0, 1])
        k.box(x + j * 0.05, 1.41, -0.16, 0.028, 0.29, 0.035, '#586444', 0, 0, -j * 0.36)
    }
  }
  panel(k, bay.x, bay.y, -0.05, bay.w, bay.h, 'plateGlass:#8d9fa5')
  for (let i = 0; i <= 3; i++) k.box(bay.x + (i / 3 - 0.5) * 2.98, bay.y, -0.025, 0.061, bay.h, 0.07, trim)
  for (const y of [1.18, 1.92, 2.39]) k.box(bay.x, y, -0.019, bay.w, 0.061, 0.069, trim)
  panel(k, 2.43, 1.28, 0.009, 0.39, 2.28, 'render:#ebd956')
  k.box(0.08, 2.99, 0.046, 4.39, 0.49, 0.1, trim)
  for (let i = 0; i < 6; i++) k.box(0.08, 2.79 + i * 0.08, 0.104, 4.38, 0.053, 0.047, '#38353c')
  k.sign(-1.23, 2.99, 0.138, 1.61, 0.45, 'Japas', 'transparent', '#efeff3', 0, {
    font: 'sans-serif',
    height: 0.91,
    border: false,
  })
}

// A small radius inside the mapped square corner carries the return glazing.
function lowRange(k: Kit) {
  const corner: Vec2[] = Array.from({ length: 7 }, (_, i) => [
    0.75 * (1 - Math.cos((i * Math.PI) / 12)),
    0.75 * (Math.sin((i * Math.PI) / 12) - 1),
  ])
  const ring: Vec2[] = [[0, -6], ...corner, [setback, 0], [setback, -6]]
  sheet(
    k,
    ring.map(([x, z]) => [x, flat, z]),
    '#49464a'
  )
  for (const [i, a] of ring.entries()) {
    const b = ring[(i + 1) % ring.length],
      w = length(a, b)
    if (i === corner.length + 1) continue // Gable wall.
    k.at((a[0] + b[0]) / 2, 0, (a[1] + b[1]) / 2, yawOf(a, b), () => {
      if (!i) shop(k, w)
      else if (i < corner.length) {
        panel(k, 0, 0.4, 0, w, 1.44, plum)
        panel(k, 0, 1.77, 0, w, 1.3, 'glass:#8a7262')
        // The curved return has a blind above and a printed display
        // below its transom. Confine each motif to one flat facet.
        panel(k, 0, 1.53, 0.01, w, 0.76, '#493738')
        if (i < 4) nigiri(k, 1.69 - (i - 1) * 0.095, 0.12)
        else nigiri(k, 1.32 + (i - 4) * 0.09, 0.116)
        if (i === 2 || i === 3) menu(k, 0, 1.35 - 0.037 * (i - 2), 0.014, 0.086, i === 2)
        if (i === 4 || i === 5) menu(k, 0, 1.7 + 0.054 * (i - 4), 0.014, 0.093, i === 5)
        for (let j = 0; j < 4; j++) panel(k, 0, 2 + j * 0.108, 0.009, w, 0.045, '#a58564')
        panel(k, 0, 2.76, 0, w, 0.68, plum)
        k.box(0, 1.09, 0.024, w + 0.028, 0.11, 0.12, plum)
        k.box(0, 1.92, 0.01, w + 0.01, 0.045, 0.04, trim)
      } else if (i === corner.length) {
        const returnBay = { x: w / 2 - 0.89, y: 1.78, w: 1.32, h: 1.28 }
        pierced(k, w, -0.32, () => flat, [returnBay], plum)
        light(k, returnBay, trim, { mullions: [0], transom: 0.5 })
      } else panel(k, 0, 1.39, 0, w, 3.42, plum)
      k.box(0, 3.23, -0.056, w, 0.26, 0.112, plum)
      k.box(0, 3.37, -0.048, w + 0.024, 0.062, 0.163, iron)
    })
  }
}

export default {
  homes: {
    w159705519(k, { points: [a, b] }) {
      // Edge 0 runs east along Saxon Street. The gable faces west, across
      // the flat roof. The two surveyed ends span 6.03 and 5.93 m.
      const span = length(a, b),
        run = span - setback
      k.at(a[0], 0, a[1], yawOf(a, b), () => {
        lowRange(k)
        k.at(setback, 0, -3, -Math.PI / 2, () => gable(k))
        k.at(setback + run / 2, 0, -3, 0, () => {
          pitched(k, {
            w: run / 2,
            d: 3,
            eaves,
            ridge,
            finish: 'slate:#a6a6ad',
            wall: yellow,
            trim,
            over: 0.22,
            verge: 0.19,
          })
        })
        for (const side of [-1, 1])
          k.at(setback + run / 2, 0, -3 + side * 3, side > 0 ? 0 : Math.PI, () => {
            panel(k, 0, 1.54, 0, run, 3.72, plum)
            panel(k, 0, (3.4 + eaves) / 2, 0, run, eaves - 3.4, yellow)
            glazed(k, -2.95, 2.4, 1.07, 1.38, { frame: trim, sill: trim, transom: 0.64 })
            glazed(k, 2.19, 3.98, 1.02, 1.5, { frame: trim, sill: trim, transom: 0.59 })
          })
        k.at(span, 0, -3, Math.PI / 2, () => {
          panel(k, 0, (eaves - 0.32) / 2, 0, 6, eaves + 0.32, yellow)
          for (const x of [-1.34, 1.34])
            glazed(k, x, 4.43, 1.02, 1.45, { frame: trim, sill: trim, transom: 0.6 })
        })
        // Service door, stack and paired downpipes along Saxon Street.
        panel(k, 11.83, 1.03, 0.012, 0.93, 2.26, trim)
        k.box(11.83, 2.17, 0.045, 1.08, 0.098, 0.14, trim)
        k.box(12.14, 0.97, 0.04, 0.036, 0.14, 0.055, 'metal:#b09d7e')
        k.box(8.43, 5.0, -0.17, 0.6, 3.2, 0.55, yellow)
        k.box(8.43, 7.4, -0.17, 0.6, 1.6, 0.55, 'stock:#c1a484')
        k.box(8.43, 8.1, -0.17, 0.71, 0.18, 0.69, 'stock:#bca38d')
        for (const x of [6.28, 8.06, 8.26, 12.7]) {
          k.cyl(x, 1.62, 0.148, 0.054, 0.054, 3.56, iron, 8)
          if (x > setback) {
            k.cyl(x, 4.96, 0.148, 0.054, 0.054, 3.12, 'enamel:#ae8e3d', 8)
            k.rod(x, 6.45, 0.148, x, 6.53, 0.3, 0.054, iron)
          }
          for (const y of [0.65, 2.85]) k.box(x, y, 0.085, 0.145, 0.045, 0.21, trim)
        }
      })
    },
  },
} satisfies Place
