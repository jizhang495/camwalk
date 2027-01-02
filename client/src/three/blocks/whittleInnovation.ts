import type { Feature } from '../../geo'
import type { Kit } from '../kit'
import { elevation, masonry, opening, panel, sheet } from './botolphMasonry'
import { labRoof, louvres } from './whittleWalls'

// Grimshaw’s completed building, https://grimshaw.global/projects/education-and-science/whittle-laboratory/
// The folded panels on the upper floors return into the windows. The ones
// on the propulsion hall are blind, apart from the deep display window.
export const labHeight = 15.38
const aluminium = 'metal:#e0e3e5',
  seam = 'metal:#90989d',
  reveal = 'metal:#c9cfd4',
  trim = 'metal:#474f57',
  dark = 'glass:#334556',
  pale = 'metal:#b6babc'

function fold(
  k: Kit,
  x: number,
  width: number,
  sill: number,
  head: number,
  z: number,
  inset: number,
  foot: number,
  top: number,
  depth: number
) {
  const left = x - width / 2,
    right = x + width / 2
  const l = left + inset,
    r = right - inset,
    d = z - depth
  sheet(k, [left, sill, z], [right, sill, z], [r, foot, d], [l, foot, d], aluminium, 1, 0.82)
  sheet(k, [right, sill, z], [right, head, z], [r, top, d], [r, foot, d], reveal, 1, 0.62)
  sheet(k, [right, head, z], [left, head, z], [l, top, d], [r, top, d], pale, 0.89, 0.58)
  sheet(k, [left, head, z], [left, sill, z], [l, foot, d], [l, top, d], aluminium, 1, 0.62)
  for (const u of [left, right]) panel(k, u, (sill + head) / 2, z + 0.012, 0.055, head - sill, aluminium)
  for (const y of [sill, head]) panel(k, x, y, z + 0.012, width, 0.06, aluminium)
}

function bay(k: Kit, x: number, w: number, sill: number, head: number, z: number, blind = false) {
  const y = (sill + head) / 2
  panel(k, x, y, z - 0.64, w, head - sill, trim)
  fold(k, x, w - 0.135, sill + 0.075, head - 0.075, z, 0.36, sill + 0.42, head - 0.36, 0.6)
  const bottom = sill + 0.5,
    top = head - 0.44
  panel(k, x, (bottom + top) / 2, z - 0.589, w - 1.04, top - bottom, blind ? 'metal:#828b93' : dark, 0.93, 0.67)
  if (blind) return
  panel(k, x, bottom + 0.42, z - 0.579, w - 1.04, 0.84, 'metal:#828990')
  for (const h of [bottom + 0.86, top - 0.35]) panel(k, x, h, z - 0.57, w - 1.04, 0.045, trim)
  panel(k, x - 0.21, top - 0.76, z - 0.568, 0.37, 0.027, '#a7b5b9')
}

function rail(k: Kit, x: number, y: number, z: number, width: number) {
  const pitch = width / Math.floor(width / 0.146)
  for (let u = -width / 2; u < width / 2; u += pitch) panel(k, x + u, y + 0.54, z, 0.031, 1.04, trim)
  for (const h of [0.04, 1.085]) k.box(x, y + h, z, width, 0.051, 0.06, seam)
}

function door(k: Kit) {
  // The glazed entry stays closed. A second, set-back pair of frames gives
  // the vestibule depth without opening the research floors.
  panel(k, 0, 3.08, -1.35, 5.98, 3.94, '#222a2c')
  k.box(0, 3.09, -0.78, 0.054, 3.92, 0.069, seam)
  for (const side of [-1, 1]) {
    k.box(side * 2.965, 3.08, -0.66, 0.095, 3.94, 1.46, trim)
    panel(k, side * 1.06, 2.72, -0.99, 1.82, 2.57, dark)
    k.box(side * 2.2, 2.36, -0.75, 0.16, 2.05, 0.1, 'metal:#9da19a')
    k.box(side * 2.2, 3.4, -0.75, 0.32, 0.15, 0.21, '#bcbdb1')
  }
  const frame = 'metal:#626666'
  for (const u of [-2.94, -2.12, -1.41, 0, 1.41, 2.12, 2.94]) k.box(u, 3.1, 0.09, 0.082, 3.94, 0.135, frame)
  for (const v of [1.36, 3.84, 4.24, 4.9]) k.box(0, v, 0.086, 5.86, 0.086, 0.147, frame)
  panel(k, 0, 3.15, 0.05, 5.82, 3.74, 'plateGlass:#a5b9ba')
  for (const s of [-1, 1]) {
    k.box(s * 0.12, 2.53, 0.194, 0.046, 0.83, 0.079, aluminium)
    panel(k, s * 1.51, 2.67, 0.15, 0.076, 0.075, '#f0efdb')
  }
  panel(k, 0, 4.05, 0.161, 2.92, 0.31, trim)
  k.box(0, 4.64, 0.47, 5.94, 0.29, 1.14, 'metal:#afb1ae')
  for (const x of [-1.91, 0, 1.91]) k.box(x, 4.489, 0.68, 0.106, 0.018, 0.053, '#efead3')
}

function colonnade(k: Kit, w: number, base: number, grade: (x: number) => number) {
  const half = w / 2,
    width = half - 3.06
  for (const side of [-1, 1]) {
    const mid = side * (3.06 + width / 2)
    panel(
      k,
      mid,
      (5.14 + base) / 2,
      0,
      width,
      5.14 - base,
      side === 1 ? 'metal:#777b7a' : 'glass:#263837',
      0.8,
      0.56
    )
    for (let i = 1; i < 7; i++) panel(k, side * (3.06 + (width * i) / 7), 3.0, 0.019, 0.048, 4, trim)
    for (const u of [3.23, 8.55, 9.97, half - 0.32]) {
      const ground = grade(side * u) - 0.16
      k.box(side * u, (5.16 + ground) / 2, 0.42, 0.57, 5.16 - ground, 0.92, 'castConcrete:#d2d0c8')
    }
    k.box(mid, 5.16, 0.425, width, 0.16, 1.06, 'metal:#b3b4af')
    for (let i = 0; i < 5; i++) panel(k, side * (4.32 + 2.16 * i), 5.15, 0.961, 0.026, 0.16, seam)
    // Two paired frames divided by a narrow glazed slot.
    const gap = 1.27,
      step = (width - gap) / 4
    const slot = side * (3.06 + width / 2)
    panel(k, slot, 10.29, 0.071, gap + 0.02, 10.24, dark, 0.7, 1)
    for (const y of [6.33, 9.27, 12.58, 14.93]) panel(k, slot, y, 0.092, gap, 0.048, seam)
    for (let i = 0; i < 4; i++) {
      const x = side * (3.06 + (i + 0.5) * step + (i > 1 ? gap : 0))
      if (side === -1) bay(k, x, step, 5.23, 9.27, 0.95)
      bay(k, x, step, 9.27, 13.15, 0.95)
      bay(k, x, step, 13.15, labHeight, 0.95, true)
    }
    for (const u of [3.06, half, 3.06 + 2 * step, 3.06 + 2 * step + gap])
      k.box(side * (u - 0.02), 10.29, 0.448, 0.075, 10.19, 1.03, aluminium)
    if (side === 1) {
      for (const x of [3.06 + step, half - step]) {
        panel(k, x, 7.26, -1.68, 2 * step + 0.09, 4.08, '#283137')
        fold(k, x, 2 * step - 0.12, 5.29, 9.2, 0.95, 0.34, 6.29, 8.99, 0.66)
        rail(k, x, 6.29, 0.25, 2 * step - 0.8)
        k.box(x, 6.21, -0.69, 2 * step, 0.16, 2.05, trim)
        k.box(x, 9.06, -0.69, 2 * step, 0.16, 2.05, trim)
        for (const s of [-1, 1]) k.box(x + s * (step - 0.33), 7.64, -0.69, 0.094, 2.73, 2.05, 'metal:#8d8f8c')
        for (let i = -7; i <= 7; i++) k.box(x + i * 0.26, 8.91, -0.69, 0.048, 0.16, 1.95, '#343936')
      }
    }
  }
  door(k)
  // Glazed atrium, shadowed balcony and the two lines over the doors.
  panel(k, 0, 10.15, -1.61, 6.2, 10.63, 'glass:#253c53', 0.55, 0.75)
  k.box(0, labHeight - 0.29, -0.77, 6.12, 0.64, 1.73, 'metal:#b7c0c5')
  for (const x of [-2.95, -1.5, 0, 1.5, 2.95]) panel(k, x, 10.03, -1.57, 0.068, 10.19, trim)
  for (const y of [7.36, 9.16, 11.14, 13.14, 15.1]) panel(k, 0, y, -1.565, 6.11, 0.068, seam)
  for (const side of [-1, 1]) k.box(side * 3.03, 10.2, -0.72, 0.086, 10.33, 1.84, reveal)
  k.box(0, 5.72, -0.55, 6.13, 1.06, 2.1, aluminium)
  k.box(0, 5.02, -0.53, 6.19, 0.34, 2.14, reveal)
  const letters = {
    font: 'Arial,sans-serif',
    weight: 700,
    tracking: 0.05,
    pixelsPerMetre: 375,
    raised: true,
    border: false,
    height: 0.94,
  }
  k.sign(0, 5.92, 0.524, 4.59, 0.302, 'BENNETT INNOVATION LAB', 'transparent', '#1e2125', 0, letters)
  k.sign(0, 5.54, 0.524, 2.91, 0.29, 'Whittle Laboratory', 'transparent', '#1e2125', 0, letters)
  rail(k, 0, 6.25, 0.44, 6.08)
}

// The NCPP hall has a tall picture window in the first three full panels.
// A short piece of machinery is visible through the glazing at walking height.
function display(k: Kit, x: number, width: number, sill: number) {
  fold(k, x, width - 0.058, sill, 9.19, 0.058, 1.56, sill + 0.99, 5.72, 0.88)
  panel(k, x, 4.86, -2.76, width, 9.12, '#273133')
  for (const side of [-1, 1]) k.box(x + side * 1.76, 3.31, -1.73, 0.14, 4.89, 2.06, trim)
  k.box(x, 2.16, -1.68, 3.38, 0.26, 2, trim)
  k.box(x, 2.67, -1.75, 2.53, 0.71, 0.82, 'enamel:#74532c')
  for (const [offset, radius] of [
    [-0.68, 0.47],
    [0.13, 0.34],
    [0.78, 0.31],
  ])
    k.cyl(x + offset, 3.35, -1.67, radius, radius, 0.72, 'metal:#676e72', 12, Math.PI / 2)
  panel(k, x, (sill + 6.71) / 2, -0.814, width - 3.12, 4.73 - sill, 'plateGlass:#859b9e')
  panel(k, x, 4.02, -0.791, 0.062, 3.46, trim)
}

// Horizontal joints pass across every other upright. Skip them at the
// display, whose head folds down to the top of the glazed aperture.
function plant(k: Kit, width: number, base: number, grade: (x: number) => number, west: boolean) {
  const n = west ? 11 : 18,
    pitch = width / n,
    left = -width / 2
  const end = left + 4 * pitch,
    start = left + pitch
  const sill = grade(left + 2.5 * pitch) + 0.165
  k.at(0, 0, -0.02, 0, () =>
    masonry(
      k,
      width,
      base,
      13.15,
      seam,
      west ? [opening((start + end) / 2, end - start, sill, 9.23, 0.03)] : []
    )
  )
  for (let i = 0; i < n; i++) {
    const x = left + (i + 0.5) * pitch
    const z = i % 2 ? 0.002 : 0
    const window = west && i >= 1 && i < 4
    const joints = window ? [base, sill, 9.23, 11.25, 13.15] : [base, 1.1, 3.16, 5.19, 7.2, 9.23, 11.25, 13.15]
    for (let j = 1; j < joints.length; j++) {
      const low = joints[j - 1],
        high = joints[j]
      if ((window && j === 2) || high <= low + 0.04) continue
      panel(
        k,
        x,
        (low + high) / 2,
        z,
        pitch - 0.024,
        high - low - (joints[j] === 9.23 || joints[j] === 5.19 ? 0.05 : 0.016),
        aluminium,
        low < 1 ? 0.71 : 0.96,
        1
      )
      panel(k, x, (low + high) / 2, z + 0.006, 0.012, high - low - 0.04, seam)
    }
    if (west || i >= 5) bay(k, x, pitch, 13.15, labHeight, 0.093, true)
    else panel(k, x, 14.28, z, pitch - 0.024, 2.245, aluminium)
  }
  if (west) {
    display(k, (start + end) / 2, end - start, sill)
    const centre = left + 7.45 * pitch
    k.sign(centre, 7.01, 0.12, pitch * 4.89, 1.41, 'Whittle Laboratory', 'transparent', '#252932', 0, {
      font: 'Arial,sans-serif',
      height: 0.92,
      weight: 600,
      raised: true,
      border: false,
    })
    k.box(centre, 5.79, 0.056, pitch * 4.81, 0.59, 0.111, 'metal:#eeefeb')
    k.sign(
      centre,
      5.79,
      0.121,
      pitch * 4.66,
      0.378,
      'NATIONAL CENTRE FOR PROPULSION AND POWER',
      'transparent',
      '#202323',
      0,
      {
        font: 'Arial,sans-serif',
        height: 0.94,
        tracking: 0.11,
        border: false,
      }
    )
  } else {
    for (const x of [-9.8, 7.6, 16.3]) {
      const y = grade(x)
      panel(k, x, y + 1.18, 0.018, 1.88, 2.36, trim)
      louvres(k, x, y + 1.18, 0.049, 1.72, 2.23, 10)
    }
  }
}

function avenue(k: Kit, w: number, base: number, grade: (x: number) => number) {
  const hall = 23.375
  k.at((hall - w) / 2, 0, 0, 0, () => plant(k, hall, base, (x) => grade(x + (hall - w) / 2), true))
  const slot = 1.08,
    group = (w - hall - 3 * slot) / 4,
    step = group / 4
  for (let j = 0; j < 4; j++) {
    const left = -w / 2 + hall + j * (group + slot)
    if (j) {
      panel(k, left - slot / 2, (base + labHeight) / 2, -0.55, slot, labHeight - base, dark)
      for (const y of [5.23, 9.27, 13.15]) panel(k, left - slot / 2, y, -0.51, slot, 0.065, trim)
    }
    for (let i = 0; i < 4; i++) {
      const x = left + (i + 0.5) * step
      panel(k, x, (base + 5.23) / 2, -0.09, step - 0.039, 5.23 - base, j === 3 ? dark : pale)
      panel(k, x - step / 2, (base + 5.23) / 2, -0.06, 0.045, 5.23 - base, seam)
      if (j === 3) panel(k, x, 4, -0.04, step, 0.058, trim)
      bay(k, x, step, 5.23, 9.27, 0.32)
      bay(k, x, step, 9.27, 13.15, 0.32)
      bay(k, x, step, 13.15, labHeight, 0.32, true)
    }
    for (const x of [left, left + group]) k.box(x, 10.3, -0.125, 0.066, 10.16, 0.92, aluminium)
  }
}

export function innovation(k: Kit, site: Feature) {
  const p = site.points
  labRoof(k, [p[2], p[3], p[4], p[5], ...p.slice(13)], labHeight)
  elevation(k, site, p[15], p[16], (w, base, grade) => colonnade(k, w, base, grade))
  elevation(k, site, p[14], p[15], (w, base, grade) => avenue(k, w, base, grade))
  elevation(k, site, p[13], p[14], (w, base, grade) => plant(k, w, base, grade, false))
  for (const [a, b] of [
    [2, 3],
    [3, 4],
    [4, 5],
    [5, 13],
    [16, 2],
  ]) {
    elevation(k, site, p[a], p[b], (w, base) => {
      const foot = b === 13 ? 8.2 : b === 2 ? 9.02 : base
      panel(k, 0, (foot + labHeight) / 2, 0, w, labHeight - foot, aluminium)
      for (let x = -w / 2 + 0.1; x < w / 2; x += 2.1)
        panel(k, x, (foot + labHeight) / 2, 0.022, 0.024, labHeight - foot, seam)
      for (const y of [5.19, 9.23, 13.15]) if (y > foot) panel(k, 0, y, 0.023, w, 0.045, seam)
      if (a === 2) louvres(k, 0, 8.52, 0.031, 10.66, 1.94, 10)
    })
  }
  // Roof plant behind the high north wall and a narrow run of atrium lights.
  k.at(-1732.8, labHeight, -920.5, -0.104, () => {
    for (let i = 0; i < 5; i++) {
      const x = -10 + i * 5
      k.box(x, 0.32, 1, 3.18, 0.67, 9.4, seam)
      k.box(x, 0.68, 1, 3.21, 0.077, 9.52, aluminium)
      for (let j = 0; j < 5; j++)
        for (const s of [-1, 1]) {
          const fan = Array.from({ length: 8 }, (_, i): [number, number] => {
            const a = (i * Math.PI) / 4
            return [x + s * 0.76 + 0.625 * Math.cos(a), -2.76 + j * 1.88 - 0.625 * Math.sin(a)]
          })
          k.convexGround(fan, 0.73, trim)
        }
    }
  })
  k.at(-1743.16, labHeight, -884.2, -0.104, () => {
    for (let j = -2; j <= 2; j++) {
      k.box(0, 0.26, j * 2.43, 4.02, 0.54, 2.35, aluminium)
      k.box(0, 0.555, j * 2.43, 3.78, 0.088, 2.12, 'glass:#6f8792')
    }
  })
}
