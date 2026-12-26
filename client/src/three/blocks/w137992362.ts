import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { sashWindow } from './sashWindow'
import { pitch, plate, type Point } from '../regional/magdaleneRiver'
import { forecourt, pipe, streetDoor } from '../regional/magdaleneStreet'
import { along } from '../regional/wallFrame'
import type { BuildingDetail } from './types'

// Pink rendered corner shop at the west end of Magdalene Bridge, with a red
// oriel towards the river.
// https://www.geograph.org.uk/photo/7906682 (28 July 2023)
// https://www.geograph.org.uk/photo/4357770 (10 January 2015)
// The number follows from its place beyond No. 30. The parapet follows the 2022
// lidar surface. The openings are scaled from the photographs.
const pink = 'matte:#e5c0b1',
  red = 'matte:#84352c',
  dark = 'enamel:#3a2523',
  coping = 'stone:#8c857a'
const high = 7.4,
  string = 5.42
const rect = (l: number, b: number, r: number, t: number): Vec2[] => [
  [l, b],
  [r, b],
  [r, t],
  [l, t],
]
const sides = [-1, 1]

function sash(k: Kit, x: number, sill: number, w: number, h: number) {
  sashWindow(k, x, sill + h / 2, 0.001, w, h, 3)
  for (const s of sides) {
    k.box(x + s * (w / 2 + 0.05), sill + h / 2, 0.035, 0.11, h + 0.2, 0.09, red)
    k.box(x, sill + h / 2 + s * (h / 2 + 0.05), 0.035, w, 0.11, 0.09, red)
  }
  k.box(x, sill - 0.13, 0.06, w + 0.3, 0.06, 0.17, red)
}

const model: BuildingDetail = {
  id: 'w137992362',
  name: '31 Magdalene Street',
  view: [-68.6, -656.2, -76.6, -651.4, 4],
  wall: pink,
  roof: 'metal:#8b9196',
  eaves: high,
  roofRise: 0,
  mass(k, site) {
    const p = site.points,
      base = k.scope === 'building' ? -0.12 : -0.8
    if (p.length !== 4) return false
    const top = (w: number) => {
      // String course under the tall parapet, and its dark coping.
      k.box(w / 2, string, 0.06, w + 0.2, 0.12, 0.2, 'matte:#c4958a')
      k.box(w / 2, string + 0.09, 0.09, w + 0.26, 0.06, 0.26, coping)
      k.box(w / 2, high + 0.04, -0.08, w + 0.16, 0.1, 0.36, coping)
    }
    // Towards the bridge.
    along(k, p[0], p[1], (w) => {
      plate(k, rect(0, base, w, high), [], pink)
      top(w)
      const x = w / 2 + 0.25,
        half = 1.12,
        out = 0.5,
        slant = 0.34
      const plan: Vec2[] = [
        [x - half, 0],
        [x - half + slant, out],
        [x + half - slant, out],
        [x + half, 0],
      ]
      for (let i = 0; i < 3; i++) {
        const [a, b] = [plan[i], plan[i + 1]],
          run = Math.hypot(b[0] - a[0], b[1] - a[1])
        k.at((a[0] + b[0]) / 2, 0, (a[1] + b[1]) / 2, Math.atan2(a[1] - b[1], b[0] - a[0]), () => {
          plate(k, rect(-run / 2, 2.05, run / 2, 2.72), [], pink)
          k.box(0, 2.78, 0, run, 0.14, 0.1, red)
          k.box(0, 4.98, 0, run, 0.2, 0.1, red)
          for (const s of sides) k.box(s * (run / 2 - 0.05), 3.9, 0, 0.13, 2.2, 0.1, red)
          sashWindow(k, 0, 3.87, -0.04, run - 0.22, 2.02, i === 1 ? 3 : 1)
        })
      }
      const ring = (y: number) => plan.map(([u, v]): Point => [u, y, v])
      const [hi, lo] = [ring(5.08), ring(2.05)]
      for (const [a, b] of [
        [1, 2],
        [2, 3],
      ]) {
        k.tri(hi[0], hi[a], hi[b], 'metal:#7d8286')
        k.tri(lo[0], lo[b], lo[a], pink)
      }
      // Shop window and door below the oriel, in the shade.
      k.box(x, 1.95, 0.05, 2.5, 0.16, 0.16, red)
      k.box(x, 0.85, 0.012, 2.3, 2.05, 0.05, dark)
      k.box(x - 0.55, 1.05, 0.045, 0.98, 1.4, 0.03, 'shopWindow:#6b6458')
      k.box(x + 0.62, 0.92, 0.045, 0.82, 1.7, 0.03, 'glass:#3a434c')
      for (const u of [-1.1, -0.02, 1.1]) k.box(x + u, 0.85, 0.06, 0.09, 2.05, 0.09, red)
      pipe(k, w - 0.14, 0.09, base, string)
    })
    // Magdalene Street.
    along(k, p[1], p[2], (w) => {
      forecourt(k, p[1], p[2])
      const front = 2.72
      plate(k, rect(0, base, w, high), [rect(0.7, 0.72, 3.8, 2.4), rect(5.5, 0.72, 9.5, 2.4)], pink)
      top(w)
      for (const x of [2, 5.1, 8.1]) sash(k, x, 3.12, 0.92, 1.62)
      k.box(w / 2, front, 0.14, w - 0.2, 0.12, 0.34, red)
      k.box(w / 2, front - 0.14, 0.07, w - 0.3, 0.18, 0.16, dark)
      for (const [l, r, n] of [
        [0.7, 3.8, 3],
        [5.5, 9.5, 4],
      ]) {
        const x = (l + r) / 2,
          run = r - l
        k.box(x, 1.56, -0.2, run, 1.68, 0.02, 'shopWindow:#7d7668')
        for (let i = 0; i <= n; i++) k.box(l + (run * i) / n, 1.56, 0.01, 0.075, 1.68, 0.1, '#ece9df')
        for (const y of [0.75, 1.3, 1.85, 2.37]) k.box(x, y, 0.005, run, 0.05, 0.08, '#ece9df')
        k.box(x, 0.66, 0.06, run + 0.14, 0.08, 0.2, '#ece9df')
      }
      streetDoor(k, { x: 4.65, w: 0.95, foot: 0.1, top: 2.42, paint: red, glass: 1, z: 0.03 })
      for (const x of [0.42, 4.02, 5.28, 9.78]) k.box(x, 1.32, 0.05, 0.18, 2.5, 0.1, red)
      pipe(k, 0.14, 0.09, base, string)
    })
    along(k, p[2], p[3], (w) => plate(k, rect(0, base, w, high), [], pink, -0.03))
    along(k, p[3], p[0], (w) => plate(k, rect(0, base, w, high), [], pink, -0.03))
    const roof = p.map(([x, z]): Point => [x, 6.75, z])
    pitch(k, roof, 'metal:#8b9196')
    // Inner faces of the parapet.
    p.forEach((a, i) => along(k, p[(i + 1) % 4], a, (w) => plate(k, rect(0, 6.7, w, high), [], pink)))
    return true
  },
}
export default model
