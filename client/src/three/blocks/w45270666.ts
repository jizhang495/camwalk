import type { Feature, Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { coat, flat, sheet } from '../regional/homeFinish'
import type { Hole } from '../regional/homeFronts'
import { along, cover, strip } from '../regional/wallFrame'
import { atHeight, between, shutter, staffDoor, steelLights, yardWall } from './coldhamsRail'
import type { BuildingDetail } from './types'

// The three track centres are 4.1, 9.2 and 14.35 m along the south gable.
// https://commons.wikimedia.org/wiki/File:Coldham_Lane_depot.jpg
// The staff stair and propped lights face the public footbridge.
// https://www.geograph.org.uk/photo/7101362
const eave = 7.95,
  ridge = 11.55
const side = 6.18,
  peak = 8.34
const skin = flat('metal:#bbb9b0')
const red = coat('brick:#a5533c')
const sash = '#ecebe3',
  steel = 'metal:#444849',
  yellow = 'enamel:#e3b74d'
const grey = flat('metal:#858584')
const roofGlass = flat('glass:#50606b')

function roofPane(k: Kit, a: Vec2, b: Vec2, c: Vec2, d: Vec2, bays: number, wing = false) {
  const h = wing ? side : eave,
    r = wing ? peak : ridge
  cover(k, [atHeight(a, h), atHeight(b, h), atHeight(c, r), atHeight(d, r)], grey)
  if (!bays) return
  const at = (t: number, f: number, dy: number) =>
    atHeight(between(between(a, b, t), between(d, c, t), f), h + (r - h) * f + dy)
  // Long rooflights on both main slopes, one bank on the workshop.
  const lo = wing ? 0.15 : 0.33,
    hi = wing ? 0.73 : 0.77
  cover(k, [at(0.009, lo, 0.056), at(0.991, lo, 0.056), at(0.991, hi, 0.056), at(0.009, hi, 0.056)], roofGlass)
  for (let i = 0; i <= bays; i++) {
    const t = 0.009 + (0.982 * i) / bays
    strip(k, at(t, lo, 0.08), at(t, hi, 0.08), 0.08, 0.091, 'metal:#929b9d')
  }
}

function roof(k: Kit, [s, a, b, c, d, n, west, end]: Vec2[]) {
  const south = between(end, s),
    north = between(n, west)
  const r1 = between(south, north, 0.645),
    r2 = between(south, north, 0.822)
  roofPane(k, end, west, north, south, 56)
  roofPane(k, s, a, r1, south, 36)
  roofPane(k, a, d, r2, r1, 10)
  roofPane(k, d, n, north, r2, 10)
  strip(k, atHeight(north, ridge), atHeight(south, ridge), 0.135, 0.28, 'metal:#9b9a94')
  for (let i = 0; i < 18; i++) {
    const t = (i + 0.5) / 18
    strip(
      k,
      atHeight(between(south, north, t - 0.005), ridge + 0.06),
      atHeight(between(south, north, t + 0.005), ridge + 0.06),
      0.26,
      0.82,
      'metal:#c8c8be'
    )
  }
  const x = between(a, b),
    y = between(c, d)
  along(k, a, d, (w) => sheet(k, 0, w, side - 0.08, eave, 0, skin.tint))
  roofPane(k, a, d, y, x, 9, true)
  roofPane(k, b, c, y, x, 0, true)
  strip(k, atHeight(x, peak), atHeight(y, peak), 0.13, 0.25, 'metal:#97958b')
}

// One cut for each bank. Thin divisions sit behind the outer framing.
// At the bridge end of the Fen Line wall the glazing drops a storey.
function glazing(k: Kit, cut: Hole[], start: number, end: number, bays: number, tall = true) {
  const top = tall ? 6.87 : 3.58,
    low = 1.31
  const pitch = (end - start) / bays
  cut.push({ kind: 'window', x: (start + end) / 2, w: end - start, low, top, lights: bays, deep: 0.115 })
  const panes = ['glass:#526667', 'glass:#4c666a', 'glass:#506770', 'glass:#43595b']
  for (let i = 0; i < bays; i++) {
    const x = start + i * pitch
    sheet(k, x, x + pitch, low, top, -0.115, panes[i % 4])
    for (const f of [0.25, 0.5, 0.75])
      sheet(k, x + pitch * f - 0.026, x + pitch * f + 0.026, low, top, -0.075, steel)
    if (tall) {
      // Tilted outward from their heads, as seen above the siding.
      k.box(x + pitch * 0.375, 6.38, 0.157, pitch * 0.222, 0.99, 0.075, 'metal:#bcbdb8', -0.47)
      k.box(x + pitch * 0.375, 5.95, 0.389, pitch * 0.223, 0.061, 0.085, steel)
    }
  }
  for (let i = 0; i <= bays; i++)
    k.box(start + i * pitch, (top + low) / 2, -0.036, 0.102, top - low, 0.175, steel)
  for (const y of tall ? [low, 3.46, 5.88, top] : [low, top])
    k.box((start + end) / 2, y, -0.03, end - start + 0.1, 0.103, 0.215, y === low ? 'metal:#acaeaa' : steel)
}

function cladding(k: Kit, a: number, b: number, low: number, h: number) {
  const n = Math.max(1, Math.round((b - a) / 1.03))
  for (let i = 0; i < n; i++) {
    const x = a + ((i + 0.5) * (b - a)) / n
    sheet(k, x - 0.025, x + 0.025, low, h - 0.08, 0.012, 'metal:#807f77')
  }
}

// Only the face of the stair is modelled. Keep it against the mapped
// solid so none of the low rails obstruct the walk around the end.
function stair(k: Kit, low: number) {
  const high = 3.92
  k.box(10.52, high - 0.074, 0.16, 1.45, 0.15, 0.39, steel)
  for (let i = 0; i < 17; i++) {
    const y = high + ((low - high) * (i + 1)) / 18
    k.box(11.37 + i * 0.247, y, 0.09, 0.261, 0.07, 0.255, 'metal:#afb1aa')
  }
  for (const [rise, tint] of [
    [-0.19, steel],
    [0.43, yellow],
    [0.94, yellow],
  ] as const)
    strip(k, [11.18, high + rise, 0.216], [15.57, low + rise, 0.216], rise < 0 ? 0.16 : 0.053, 0.055, tint)
  for (let i = 0; i <= 6; i++)
    k.box(11.18 + (4.39 * i) / 6, high + 0.39 + ((low - high) * i) / 6, 0.214, 0.05, 1.17, 0.064, yellow)
  for (const y of [high + 0.43, high + 0.94]) k.box(10.49, y, 0.334, 1.4, 0.052, 0.05, yellow)
  for (const x of [9.81, 11.15]) k.box(x, high + 0.47, 0.334, 0.054, 0.96, 0.056, yellow)
}

function offices(k: Kit, site: Feature) {
  yardWall(
    k,
    site,
    5,
    [eave, ridge, eave],
    (y) => (y < 3.74 ? red : skin),
    (w, cut, ground) => {
      for (const x of [2.05, 6.6]) steelLights(k, cut, x, 2.28, 1.04, 2.46, 3, sash)
      staffDoor(k, cut, 10.03, ground(10.03) - 0.03, 'enamel:#ae2422')
      steelLights(k, cut, 7.49, 4.23, 3.96, 5.48, 5, sash)
      staffDoor(k, cut, 10.49, 3.92, 'enamel:#a9322d', false)
      steelLights(k, cut, 11.98, 1.66, 3.96, 5.48, 2, sash)
      k.box(9.03, 6.17, 0.086, 8.04, 0.19, 0.38, 'metal:#7f8181')
      k.box(w - 3.3, 2.89, 0.063, 3.86, 0.85, 0.13, sash)
      k.box(w - 3.3, 2.53, 0.163, 3.83, 0.112, 0.09, 'enamel:#42666d')
      stair(k, ground(15.57))
      cladding(k, 0.07, w - 0.07, 6.28, eave)
      for (const x of [0.2, w - 0.19]) k.box(x, (eave - 0.34) / 2, 0.103, 0.13, eave + 0.34, 0.14, steel)
    }
  )
  yardWall(
    k,
    site,
    6,
    [eave, eave],
    (y) => (y < 3.46 ? red : skin),
    (w, cut, ground) => {
      for (const x of [3.13, 7.82]) steelLights(k, cut, x, 2.48, 1.09, 2.62, 3, sash)
      glazing(k, cut, 10.56, 19.25, 2, false)
      glazing(k, cut, 19.42, w - 2.48, 24)
      cladding(k, 0, 19.32, 3.54, eave)
      for (let i = 0; i < 8; i++) {
        const x = 0.41 + i * 19.03,
          foot = ground(x) - 0.16
        k.box(x, (eave + foot) / 2, 0.09, 0.13, eave - foot, 0.14, steel)
      }
      // Ladder and guard rail along the west roof.
      for (const x of [9.45, 10.06]) k.box(x, 4.96, 0.157, 0.061, 8.48, 0.078, steel)
      for (let i = 0; i < 22; i++) k.box(9.755, 0.98 + i * 0.38, 0.15, 0.61, 0.037, 0.038, steel)
      for (const y of [8.62, 9.12]) k.box(79.35, y, -0.21, 139.54, 0.045, 0.045, steel)
      for (let i = 0; i <= 24; i++) k.box(9.58 + i * 5.82, 8.54, -0.21, 0.047, 1.2, 0.05, steel)
    }
  )
}

function workshop(k: Kit, site: Feature) {
  yardWall(
    k,
    site,
    0,
    [eave, eave],
    (y) => (y < 1.41 ? red : skin),
    (w, cut) => {
      glazing(k, cut, 2.45, w - 0.41, 17)
    }
  )
  yardWall(
    k,
    site,
    1,
    [side, peak, side],
    (y) => (y < 2.6 ? red : skin),
    (w, cut, ground) => {
      const x = w / 2,
        low = ground(x) - 0.16
      cut.push({ kind: 'door', x, w: w - 1.06, low, top: 4.55, lights: 6, deep: 0.15 })
      sheet(k, 0.53, w - 0.53, low, 4.55, -0.15, 'enamel:#e0bf4e')
      for (let i = 0; i <= 6; i++)
        k.box(
          0.57 + ((w - 1.14) * i) / 6,
          (4.55 + low) / 2,
          -0.068,
          0.071,
          4.55 - low,
          0.174,
          i % 3 ? 'metal:#be9f43' : steel
        )
      k.box(x, 4.59, 0.032, w - 0.54, 0.2, 0.31, steel)
      cladding(k, 0, w, 4.71, side)
    }
  )
  yardWall(
    k,
    site,
    2,
    [side, side],
    (y) => (y < 1.85 ? red : skin),
    (w, cut, ground) => {
      for (const x of [4.65, 11.05, 20.55, 25.02])
        steelLights(k, cut, x, 3.44, 2.18, 3.8, 4, steel, 'glass:#597176')
      for (const x of [1.28, 16.04]) staffDoor(k, cut, x, ground(x) - 0.04, 'enamel:#6e6255')
      for (const x of [0.22, 8.19, 18.28, w - 0.21])
        k.box(x, (side - 1.18) / 2, 0.087, 0.13, side + 1.18, 0.154, steel)
      cladding(k, 0, w, 3.96, side)
    }
  )
  yardWall(
    k,
    site,
    3,
    [side, peak, side],
    (y) => (y < 1.56 ? red : skin),
    (w, cut, ground) => {
      shutter(k, cut, 5.18, 4.58, ground(5.18) - 0.26, 3.18, 'metal:#968e92')
      staffDoor(k, cut, 8.38, ground(8.38) - 0.046, 'enamel:#8f4943', false)
      cladding(k, 0, w, 3.45, side)
      for (const x of [0.3, w - 0.3])
        k.box(x, (side - 1.24) / 2, 0.025, 0.5, side + 1.24, 0.099, 'brick:#b77465')
    }
  )
  yardWall(
    k,
    site,
    4,
    [eave, eave],
    (y) => (y < 1.38 ? red : skin),
    (w, cut, ground) => {
      glazing(k, cut, 0.32, 7.91, 2)
      glazing(k, cut, 10.03, w - 0.36, 4, false)
      staffDoor(k, cut, 8.93, ground(8.93) - 0.057, 'enamel:#374440')
      cladding(k, 8, w, 3.74, eave)
      for (const x of [14.1, 14.75]) k.box(x, 4.59, 0.12, 0.06, 7.1, 0.081, steel)
      for (let i = 0; i < 18; i++) k.box(14.42, 1.26 + i * 0.38, 0.126, 0.65, 0.045, 0.045, steel)
    }
  )
}

export default {
  id: 'w45270666',
  name: 'Coldhams Lane TMD',
  aliases: ['Coldham Lane Depot', 'Coldham’s Lane railway depot'],
  view: [2029.7, -339.98, 2034.25, -309.85, 1.7],
  eaves: eave,
  roofRise: ridge - eave,
  mass(k, site) {
    roof(k, site.points)
    offices(k, site)
    workshop(k, site)
    yardWall(
      k,
      site,
      7,
      [eave, ridge, eave],
      (y) => (y < 3.8 ? red : skin),
      (w, cut, ground) => {
        for (const [i, x] of [4.1, 9.2, 14.35].entries()) {
          shutter(k, cut, x, 4.8, ground(x) - 0.095, 5.64, i === 0 ? 'metal:#aeafb1' : 'enamel:#d5b562')
          k.box(x, 5.73, 0.19, 5.05, 0.28, 0.073, steel)
          k.box(x, 5.73, 0.242, 4.49, 0.105, 0.035, i === 1 ? yellow : 'metal:#899495')
        }
        cladding(k, 0, w, 5.98, eave)
        k.box(w / 2, 8.03, 0.046, 0.91, 1.17, 0.15, steel)
        k.box(w / 2, 8.03, 0.135, 0.71, 0.91, 0.066, sash)
        for (const x of [4.25, 14.29]) k.box(x, 6.46, 0.099, 0.48, 0.27, 0.21, steel)
      }
    )
    return true
  },
} satisfies BuildingDetail
