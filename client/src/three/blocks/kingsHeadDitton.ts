import type { Kit } from '../kit'
import { plate } from '../regional/magdaleneRiver'
import { lantern } from '../regional/mitreParts'
import { panel } from '../wallPanel'
import { bar, hearth, roundTable, settle } from './petersfieldBars'

// The reopened pub, Fen Ditton & Marleigh Newsletter, summer 2025 p.3.
// Also https://camra.org.uk/pubs/kings-head-fen-ditton-131208. Only the
// two low rooms visible from Church Street are inferred behind the sashes.
const wine = '#923e32',
  wood = 'weatheredOak:#624338',
  seat = '#8d2e33',
  brass = 'metal:#d5ac65'
function room(k: Kit, l: number, r: number, h: number) {
  const w = r - l,
    x = (l + r) / 2
  k.box(x, -0.024, -2.31, w, 0.048, 4.48, '#743d37')
  k.box(x, h + 0.023, -2.34, w, 0.046, 4.55, '#b98070')
  for (const z of [-0.68, -2.22, -3.86]) k.box(x, h - 0.07, z, w, 0.14, 0.151, wood)
  for (const edge of [l, r]) k.box(edge, h / 2, -2.34, 0.116, h, 4.5, wine)
  k.box(x, h / 2, -4.52, w, h, 0.1, wine)
  panel(k, x, 0.487, -4.462, w, 0.974, wood)
  k.box(x, 0.976, -4.47, w, 0.044, 0.138, wood)
  // Broad checks crossed by a narrow pair of lighter threads.
  const band = (a: number, b: number, c: number, d: number, y: number, ink: string) => {
    k.tri([a, y, b], [c, y, d], [c, y, b], ink)
    k.tri([a, y, b], [a, y, d], [c, y, d], ink)
  }
  for (let u = l + 0.226; u < r - 0.187; u += 0.328) {
    band(u - 0.059, -4.45, u + 0.059, -0.149, 0.001, '#51282a')
    for (const s of [-1, 1]) band(u + 0.079 * s - 0.006, -4.45, u + 0.079 * s + 0.006, -0.149, 0.003, '#b18b76')
  }
  for (let z = -0.295; z > -4.32; z -= 0.328) {
    band(l, z - 0.041, r, z + 0.041, 0.002, '#633133')
    for (const s of [-1, 1]) band(l, z + 0.079 * s - 0.006, r, z + 0.079 * s + 0.006, 0.004, '#cba990')
  }
}

function pictures(k: Kit, x: number, y: number) {
  for (const s of [-1, 1]) {
    const u = x + s * 0.247
    k.box(u, y, -4.432, 0.437, 0.498, 0.05, wood)
    panel(k, u, y, -4.402, 0.384, 0.437, '#4a372a')
    // The pair of dark portrait prints in the reopening photograph.
    k.cyl(u, y + 0.036, -4.391, 0.076, 0.076, 0.014, '#ae855b', 8, Math.PI / 2)
    plate(
      k,
      [
        [u - 0.129, y - 0.139],
        [u - 0.038, y - 0.021],
        [u + 0.036, y - 0.021],
        [u + 0.129, y - 0.139],
      ],
      [],
      '#8f674b',
      -4.394
    )
    k.box(u, y + 0.113, -4.386, 0.137, 0.039, 0.012, brass)
  }
}

export function rooms(k: Kit) {
  k.at(0, 0.185, 0, 0, () => {
    room(k, 1.14, 6.74, 2.225)
    k.at(2.91, 0, -4.424, 0, () => settle(k, 3.38, seat))
    for (const u of [1.83, 3.67]) k.at(u, 0, -3.41, 0.1, () => roundTable(k, seat))
    k.at(0, 0, -4.467, 0, () => {
      for (const u of [1.96, 3.512]) lantern(k, u, 1.626, 0.157, 0.62)
    })
    pictures(k, 2.72, 1.505)
    k.at(5.603, 0, -4.457, 0, () => hearth(k, 2.22, 'stock:#bf9b7d'))
    k.box(5.59, 1.735, -4.15, 0.59, 0.517, 0.087, wood)
    panel(k, 5.59, 1.735, -4.099, 0.54, 0.466, 'glass:#806c52')
  })
  k.at(0, 0.001, 0, 0, () => {
    room(k, 6.76, 10.889, 2.39)
    k.at(8.846, 0, -4.426, 0, () => bar(k, 3.96, wood, 3, 'CASK ALES'))
    for (const x of [7.42, 10.21]) k.box(x, 1.674, -2.31, 0.087, 0.91, 0.082, brass)
    k.box(8.806, 2.121, -2.31, 2.94, 0.082, 0.092, wood)
  })
}
