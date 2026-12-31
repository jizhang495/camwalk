import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { deck } from '../regional/accordiaParts'
import { chair, table } from '../regional/girtonReading'
import { revolver } from '../regional/stationOffices'
import { panel } from '../wallPanel'
import { charcoal, clear, silver } from './scienceParkOfficeParts'
import { glazing } from './trinityCentreParts'

const white = '#e1e0d9',
  light = 'light:#fff4db',
  timber = 'wood:#c39561'

// Oktra's fit-out gallery shows blue tiers, round lights, white tables
// and yellow chairs. The positions of the rooms are estimates.
// https://www.oktra.co.uk/our-work/displaylink/
function dining(k: Kit) {
  k.box(11.42, 1.95, -10.34, 11.83, 3.91, 0.155, '#527b8d')
  for (let i = 0; i < 3; i++) {
    const y = 0.445 * (i + 1),
      z = -8.27 - i * 0.736
    k.box(11.61, y / 2, z, 8.45, y, 0.738, '#88b2bf')
    k.box(11.61, y, z, 8.48, 0.042, 0.749, charcoal)
    for (let j = 0; j < 7; j++)
      k.box(8.15 + j * 1.145, y + 0.069, z, 0.847, 0.103, 0.521, ['#cdbea3', '#5991ac', '#b5af58'][j % 3])
  }
  for (const x of [8.77, 12.04, 15.07]) {
    const z = x === 12.04 ? -6.76 : -5.64
    k.cyl(x, 0.721, z, 0.586, 0.586, 0.047, white)
    k.cyl(x, 0.35, z, 0.055, 0.055, 0.72, silver, 7)
    for (const s of [-1, 1])
      k.at(x + s * 0.854, 0, z, (-s * Math.PI) / 2, () => chair(k, s > 0 ? '#dbb934' : white, charcoal))
    k.cyl(x, 3.613, z, 0.527, 0.527, 0.136, charcoal)
    k.cyl(x, 3.528, z, 0.481, 0.481, 0.044, light)
  }
}

function offices(k: Kit) {
  for (const y of [0, 3.95, 7.976]) {
    const start = y ? 7.65 : 32.23
    k.box(36.227, y + 1.826, -8.612, 9.04, 3.86, 0.147, y ? '#bbbcb3' : '#71918a')
    if (y) k.box(13.668, y + 1.826, -8.612, 13.607, 3.86, 0.147, '#a7c0be')
    for (const x of [32.946, 35.395, 37.843, 40.291]) k.box(x, y + 1.793, -8.472, 0.085, 3.718, 0.152, white)
    k.box(24.033, y + 3.516, -5.276, 13.17, 0.053, 0.151, light)
    for (let x = start + 1.31; x < 40.55; x += 3.51) {
      if (x > 20 && x < 31) continue
      const z = y ? -3.13 : -6.54
      k.at(x, y, z, 0, () => table(k, 2.218, 0.793, timber, white))
      k.box(x + 0.315, y + 1.041, z, 0.654, 0.409, 0.075, charcoal)
      k.box(x + 0.315, y + 0.847, z, 0.062, 0.269, 0.048, silver)
      k.box(x, y + 3.553, z, 1.689, 0.057, 0.591, light)
    }
  }
}

// The reception is visible through the closed glass and the two wings
// of the drum. The opening in each floor follows the roof light.
export function reception(k: Kit) {
  const x = 23.79,
    z = -2.875
  for (const [l, r, n] of [
    [5.92, x - 1.18, 11],
    [x + 1.18, 44.63, 13],
  ]) {
    k.at(l, 0.011, z, 0, () => glazing(k, r - l, 3.813, n, clear, charcoal))
    k.box((l + r) / 2, 2.804, z + 0.028, r - l, 0.064, 0.077, charcoal)
  }
  k.at(x - 1.18, 3.081, z, 0, () => glazing(k, 2.36, 0.752, 2, clear, charcoal))
  revolver(k, x, z, 1.116, 2.743, 'metal:#b6afa2', clear)
  k.box(x + 1.224, 1.351, z + 0.114, 0.124, 0.223, 0.14, charcoal)
  for (const y of [3.897, 7.932]) {
    // Stop the outer bays behind the two deep slots in the curtain wall.
    k.box(23.51, y, -4.738, 32.548, 0.136, 9.376, white)
    k.box(4.156, y, -5.824, 6.16, 0.136, 7.206, white)
    k.box(42.289, y, -5.824, 5.01, 0.136, 7.206, white)
    for (const [a, w] of [
      [12.079, 19.967],
      [37.91, 15.009],
    ])
      k.box(a, y, -15.69, w, 0.143, 12.672, white)
    k.box(26.181, y + 0.556, -9.432, 8.284, 1.024, 0.059, clear)
    k.box(26.181, y + 1.073, -9.432, 8.317, 0.052, 0.064, silver)
  }
  k.box(24.914, 6.21, -22.15, 38.59, 12.54, 0.24, '#ddd7cc')
  for (const l of [5.93, 44.574]) k.box(l, 1.934, -12.61, 0.142, 3.87, 19.54, white)
  for (const u of [9.011, 16.51, 24.013, 31.518, 39.015]) k.box(u, 8.16, -1.09, 0.342, 8.484, 0.357, white)
  k.box(26.368, 0.566, -7.43, 4.913, 1.125, 1.021, timber)
  k.box(26.368, 1.154, -7.43, 4.996, 0.086, 1.124, white)
  k.box(25.1, 1.391, -7.31, 0.698, 0.378, 0.073, charcoal)
  for (const a of [22.36, 29.955]) {
    k.box(a, 6.245, -19.918, 0.329, 12.497, 0.329, white)
    for (const h of [1.4, 5.4, 9.47]) panel(k, a, h, -19.74, 0.265, 0.223, light)
  }
  dining(k)
  offices(k)
}

// The 2022 surface returns rise roughly 2.3 m in 9 m here. Leave
// the opening clear under the inclined glazing, including from below.
export function lantern(k: Kit, p: Vec2[], top: number, roof: string) {
  const l = 22.06,
    r = 30.41,
    near = -11.087,
    far = -21.547
  const a: Vec2 = [l, near],
    b: Vec2 = [r, near],
    c: Vec2 = [r, far],
    d: Vec2 = [l, far]
  for (const section of [
    [p[2], p[3], p[4], b, a],
    [p[4], p[5], c, b],
    [p[5], p[0], d, c],
    [p[0], p[1], p[2], a, d],
  ]) {
    deck(k, section, top, roof)
    deck(k, section, top - 0.045, white, true)
  }
  const x = (l + r) / 2,
    z = (near + far) / 2,
    y = top + 2.055
  const pitch = Math.atan2(2.584, near - far),
    run = Math.hypot(2.584, near - far)
  k.box(x, top + 0.381, near, r - l, 0.762, 0.118, roof)
  k.box(x, top + 1.671, far, r - l, 3.342, 0.118, roof)
  k.box(x, y, z, r - l, 0.084, run, clear, pitch)
  for (const side of [l, r]) {
    k.box(side, top + 0.381, z, 0.123, 0.762, near - far, roof)
    k.tri(
      [side, top + 0.761, side === l ? far : near],
      [side, top + 0.761, side === l ? near : far],
      [side, top + 3.347, far],
      roof
    )
  }
  for (let j = 0; j <= 7; j++)
    k.box(l + (j * (r - l)) / 7, y + 0.041, z, 0.075, 0.142, run + 0.147, silver, pitch)
}
