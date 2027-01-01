import type { Feature } from '../../geo'
import type { Kit } from '../kit'
import { glazed, pitched } from '../regional/placeParts'
import { yawOf } from '../roadPlan'
import { panel, windowGlass } from '../wallPanel'
import type { BuildingDetail } from './types'

// Cambridge IVF's directions photo, from the forecourt north of the two gables.
// https://www.cambridge-ivf.nhs.uk/contact-us/how-to-find-us/
const brick = 'stock:#fffceb:#c1b49f:0.66',
  slate = 'slate:#71808c',
  frame = 'metal:#24303d',
  silver = 'metal:#a7adb2',
  sill = 'stone:#c1a277',
  eaves = 6.68

// The narrow east pair has a low opening light. The wider west one has
// a ventilation panel in place of the first column of glass.
function gable(k: Kit, east: boolean, w: number) {
  const x = east ? -1.95 : 0,
    size = east ? 1.34 : 4.74,
    l = x - size / 2,
    r = x + size / 2,
    columns = east ? 2 : 6
  function pier(a: number, b: number, y: number, h: number) {
    k.box((a + b) / 2, y + h / 2, -0.089, b - a, h, 0.178, brick)
  }
  pier(-w / 2, l, -0.27, eaves + 0.27)
  pier(r, w / 2, -0.27, eaves + 0.27)
  let bottom = -0.27
  for (const y of [0.99, 4.56]) {
    const h = 1.81
    pier(l, r, bottom, y - bottom)
    windowGlass(
      k,
      x,
      y + h / 2,
      -0.128,
      size,
      h,
      east ? 4 : 2,
      y < 2,
      y < 2 ? 'glass:#637380' : 'glass:#577f9d'
    )
    if (!east) {
      const vent = l + size / 12
      panel(k, vent, y + h / 2, -0.097, size / 6, h, 'metal:#3b3735')
      for (let j = 1; j < 21; j++) panel(k, vent, y + (j * h) / 21, -0.084, size / 6, 0.018, 'metal:#635956')
    } else if (y < 2) {
      panel(k, x, y + 1.09, -0.101, size - 0.12, 1.32, 'matte:#8d9192')
    }
    for (let j = 0; j <= columns; j++)
      k.box(l + (size * j) / columns, y + h / 2, -0.057, 0.065, h, 0.115, frame)
    for (const dh of [0.032, 0.47, h - 0.032]) panel(k, x, y + dh, 0.003, size, 0.065, frame)
    k.box(x, y - 0.054, 0.017, size + 0.18, 0.115, 0.32, sill)
    k.box(x, y + h + 0.04, -0.02, size + 0.06, 0.086, 0.21, brick)
    bottom = y + h
  }
  pier(l, r, bottom, eaves - bottom)
  if (!east) return
  k.box(0.12, 7.55, 0.026, 0.48, 0.27, 0.08, 'honedStone:#afa78e')
  k.sign(0.12, 7.55, 0.074, 0.39, 0.19, '2001', 'transparent', '#4a5054', 0, { border: false })
  k.box(1.99, 2.16, 0.044, 1.62, 0.62, 0.09, 'enamel:#e9e8e4')
  const label = { border: false, font: 'Arial,sans-serif', pixelsPerMetre: 490 }
  k.sign(1.99, 2.03, 0.097, 1.41, 0.23, 'Kefford House', 'transparent', '#243648', 0, label)
  k.sign(1.88, 2.3, 0.097, 1.03, 0.125, 'Cambridge IVF', 'transparent', '#36587b', 0, label)
  k.sign(2.56, 2.31, 0.097, 0.3, 0.14, 'NHS', '#1461ad', '#ffffff', 0, label)
  k.box(2.9, 5.81, 0.084, 0.17, 0.19, 0.17, 'enamel:#9a392e')
  k.box(2.2, 3.06, 0.104, 0.36, 0.11, 0.22, silver)
}

// Both ranges run a little obliquely to the street. The return lights and
// blank rear gables are estimates. Use the two measured roof axes throughout.
function range(k: Kit, east: boolean) {
  const w = east ? 8.14 : 7.49,
    d = east ? 27.51 : 29.61
  k.at(east ? -4.04 : 7.53, 0, east ? -5.32 : 0, east ? -0.045 : -0.024, () => {
    k.box(0, (eaves - 0.27) / 2, -d / 2 - 0.088, w, eaves + 0.27, d - 0.176, brick)
    k.at(0, 0, -d / 2, Math.PI / 2, () =>
      pitched(k, {
        w: d / 2,
        d: w / 2,
        eaves,
        ridge: 10.24,
        wall: brick,
        finish: slate,
        trim: frame,
        over: 0.2,
        verge: 0.16,
      })
    )
    gable(k, east, w)
    const s = east ? -1 : 1
    k.at((s * w) / 2, 0, -d / 2, (s * Math.PI) / 2, () => {
      for (let j = 0; j < 8; j++)
        for (const y of [1.04, 4.61])
          glazed(k, ((j - 3.5) * d) / 8, y, 1.56, 1.7, { frame, sill, transom: 0.26 })
      for (const x of [-d / 2 + 0.28, d / 2 - 0.28]) k.cyl(x, 3.22, 0.112, 0.066, 0.066, 6.62, frame, 8)
    })
  })
}

function curtain(k: Kit, w: number, door: boolean) {
  k.box(w / 2, 3.57, -0.17, w, 7.42, 0.27, 'metal:#283036')
  k.box(w / 2, 0.18, -0.052, w, 0.73, 0.095, brick)
  const count = door ? 5 : 3
  for (let j = 0; j < count; j++) {
    const width = w / count,
      x = (j + 0.5) * width
    windowGlass(k, x, 5.72, -0.026, width, 2.63, j + 3, false, door ? 'glass:#466273' : 'glass:#304d65')
    if (!door || (j !== 2 && j !== 3)) windowGlass(k, x, 1.65, -0.016, width, 2.12, j, true, 'glass:#3b4c57')
    if (door && j % 2) panel(k, x, 4.9, -0.014, width, 0.95, 'enamel:#80969c')
  }
  for (let j = 0; j <= count; j++) k.box((j * w) / count, 3.83, 0.009, 0.046, 6.63, 0.09, 'metal:#586673')
  for (const y of [0.57, 2.73, 4.39, 5.43, 7.03]) panel(k, w / 2, y, 0.059, w, 0.049, silver)
  k.box(w / 2, 7.24, 0.009, w + 0.23, 0.225, 0.46, frame)
  if (!door) return
  const x = w * 0.6
  k.box(x, 1.48, 0.037, 2.24, 2.48, 0.1, frame)
  for (const s of [-1, 1]) {
    panel(k, x + s * 0.532, 1.47, 0.094, 1, 2.28, 'glass:#263842')
    k.box(x + s * 0.126, 1.31, 0.149, 0.038, 0.58, 0.111, silver)
    panel(k, x + s * 0.51, 1.36, 0.109, 0.19, 0.26, '#dfdfdb')
  }
  panel(k, x, 2.52, 0.103, 0.46, 0.11, 'enamel:#43835b')
  k.box(x, 0.217, 0.53, 2.45, 0.51, 1.15, 'castConcrete:#b7afa1')
  k.box(x, 0.146, 1.219, 2.47, 0.311, 0.24, 'castConcrete:#bab2a4')
  // Short rails on either side of the approach. Keep the darker glazing
  // behind the door opaque, with no view through to the private clinic.
  for (const u of [x - 1.18, x + 1.18]) {
    for (const z of [0.18, 1.22]) k.cyl(u, z > 0.2 ? 0.749 : 0.89, z, 0.031, 0.031, 1.16, silver, 6)
    k.rod(u, 1.47, 0.12, u, 1.314, 1.28, 0.038, 'weatheredOak:#ba8454', 8)
    k.rod(u, 0.769, 0.16, u, 0.611, 1.22, 0.014, silver, 6)
  }
}

function clinic(k: Kit, { points: p }: Feature) {
  k.at(p[8][0], 0, p[8][1], yawOf(p[8], p[9]), () => {
    range(k, true)
    range(k, false)
    k.box(2.55, 3.58, -15.6, 4.52, 7.44, 24.84, brick)
    k.box(2.01, 7.17, -5.85, 4.46, 0.22, 11.82, 'metal:#a0a7ad')
    // The EA survey has a level, raised central return between the two ridges.
    k.box(2.32, 8.46, -17.64, 11.75, 2.97, 14.86, 'metal:#727e83')
    curtain(k, 3.89, false)
    k.at(0, 0, -5.34, -Math.PI / 2, () => curtain(k, 5.34, true))
    k.box(0, 0.27, 0, 0.157, 0.6, 0.157, brick)
    k.cyl(3.99, 3.58, 0.121, 0.058, 0.058, 7.14, silver, 8)
    k.box(-1.03, 0.62, -4.24, 0.91, 0.78, 0.58, 'enamel:#cfaa3e')
    k.box(-1.03, 1.02, -4.24, 0.98, 0.093, 0.62, 'enamel:#e6c453', 0, 0.1)
    for (const x of [-4.16, -2.85, -1.67]) {
      k.box(x, 0.59, -4.94, 0.42, 1.1, 0.42, 'metal:#95928b')
      for (let j = -2; j <= 2; j++) panel(k, x + j * 0.074, 0.638, -4.724, 0.012, 0.95, silver)
      if (x === -2.85) panel(k, x, 0.821, -4.716, 0.314, 0.302, '#dcd7c7')
      for (let j = -1; j < 2; j++)
        k.ball(x + j * 0.09, 1.18, -4.94, 0.085, 0.19, 0.108, j ? '#687450' : '#81905f')
    }
  })
  return true
}

export default {
  id: 'w150901470',
  name: 'Kefford House',
  aliases: ['Cambridge IVF'],
  view: [-393.16, 3350.39, -407.91, 3358.16, 3.59],
  wall: brick,
  roof: slate,
  eaves,
  roofRise: 3.56,
  mass: clinic,
} satisfies BuildingDetail
