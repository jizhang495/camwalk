import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { sashWindow } from './sashWindow'
import { pitch, plate, type Point } from '../regional/magdaleneRiver'
import { forecourt, pipe, streetDoor, wall } from '../regional/magdaleneStreet'
import { frederics } from '../regional/magdaleneDeli'
import { axes } from '../regional/quaysidePlan'
import { along } from '../regional/wallFrame'
import type { BuildingDetail } from './types'

// Pink rendered corner shop at the west end of Magdalene Bridge, with a red
// oriel towards the river.
// https://www.geograph.org.uk/photo/7906682 (28 July 2023)
// https://www.geograph.org.uk/photo/4357770 (10 January 2015)
// Frédéric’s, No. 31. The parapet follows the 2022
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
  aliases: ['Frédéric’s', "Frederic's", 'Frederics on the River'],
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
      // The 23 May 2026 river photograph shows a second canted window
      // directly beneath the upper oriel, facing the river.
      const x = w * 0.412,
        half = 1.12,
        out = 0.5,
        slant = 0.34
      plate(k, rect(0, base, w, high), [rect(x - half, 0.392, x + half, 2.306)], pink)
      top(w)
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
          const h = run / 2
          plate(k, rect(-h, -0.378, h, 0.383), [], pink)
          plate(k, rect(-h, 2.286, h, 2.866), [], pink)
          for (const [low, head] of [
            [0.391, 2.307],
            [2.812, 5.092],
          ]) {
            const mid = (low + head) / 2
            k.box(0, head - 0.059, 0.012, run, 0.13, 0.112, red)
            k.box(0, low, 0.024, run + 0.041, 0.137, 0.132, dark)
            for (const s of sides) k.box(s * (h - 0.05), mid, 0, 0.122, head - low, 0.118, red)
          }
          sashWindow(k, 0, 3.923, -0.04, run - 0.217, 2.053, i === 1 ? 3 : 1)
          wall(k, [-h, -0.024], [h, -0.024], 0.398, 2.296, 'plateGlass:#94a5ad')
          for (const y of [0.482, 1.313, 2.212]) k.box(0, y, 0.002, run - 0.169, 0.057, 0.043, '#eae5df')
          for (const s of sides) {
            k.box(s * (h - 0.103), 1.361, 0.002, 0.036, 1.774, 0.049, '#eae5df')
            if (i === 1) k.box((s * run) / 6, 1.361, 0.003, 0.029, 1.774, 0.044, '#eae5df')
          }
        })
      }
      const ring = (height: number) => plan.map(([u, v]): Point => [u, height, v])
      for (const [y, finish, down] of [
        [5.092, 'metal:#766c62', false],
        [2.3, pink, true],
        [0.403, pink, false],
        [-0.378, pink, true],
      ] as const) {
        const face = ring(y)
        for (const [a, b] of [
          [1, 2],
          [2, 3],
        ])
          k.tri(face[0], face[down ? b : a], face[down ? a : b], finish)
      }
      pipe(k, w - 0.14, 0.09, base, string)
    })
    // Magdalene Street.
    along(k, p[1], p[2], (w) => {
      forecourt(k, p[1], p[2])
      const bays = [
        [0.864, 3.57, 4],
        [5.59, 9.42, 3],
      ]
      plate(
        k,
        rect(0, base, w, high),
        [rect(4.37, 0.084, 5.419, 2.269), ...bays.map(([l, r]) => rect(l, 0.432, r, 2.309))],
        pink
      )
      top(w)
      for (const x of [2.242, 5.276, 7.643]) sash(k, x, 3.12, 0.92, 1.62)
      k.box(5.162, 2.712, 0.14, 9.754, 0.132, 0.337, dark)
      k.box(5.162, 2.545, 0.069, 9.216, 0.211, 0.153, '#eee6da')
      for (const [l, r, n] of bays) {
        const mid = (l + r) / 2
        wall(k, [l, -0.031], [r, -0.031], 0.429, 2.314, 'plateGlass:#a1b1b8')
        k.box(mid, 2.312, 0.018, r - l, 0.232, 0.109, '#e7e2dd')
        for (let i = 0; i <= n; i++) k.box(l + ((r - l) * i) / n, 1.321, 0.006, 0.041, 1.805, 0.059, '#eeeae3')
        k.box(mid, 0.456, 0.051, r - l + 0.113, 0.088, 0.21, '#e8e5dc')
      }
      streetDoor(k, {
        x: 4.895,
        w: 1.048,
        foot: 0.11,
        top: 2.383,
        paint: dark,
        glass: 0.43,
        z: -0.093,
        clear: true,
      })
      for (const x of [4.758, 5.032]) k.box(x, 1.364, -0.076, 0.024, 1.599, 0.059, '#ece7df')
      for (const h of [1.037, 1.554]) k.box(4.895, h, -0.074, 0.873, 0.024, 0.055, '#ece7df')
      k.box(4.895, 2.308, 0.018, 0.935, 0.261, 0.114, '#ebe8e4')
      for (const x of [0.718, 3.66, 4.314, 5.489, 9.534]) k.box(x, 1.259, 0.043, 0.154, 2.38, 0.123, dark)
      const frame = axes(p[1], p[2])
      const ring = p.map((point): Vec2 => {
        const [s, d] = frame.local(point)
        return [s * 0.98 + 0.086, -d * 0.98 - 0.045]
      })
      frederics(k, ring)
      pipe(k, 0.14, 0.09, base, string)
    })
    along(k, p[2], p[3], (w) => plate(k, rect(0, base, w, high), [], pink, -0.03))
    along(k, p[3], p[0], (w) => plate(k, rect(0, base, w, high), [], pink, -0.03))
    const roof = p.map(([x, z]): Point => [x, 6.75, z])
    pitch(k, roof, 'metal:#8b9196')
    // Face the roof behind the coping, clear of the street and river faces.
    p.forEach((a, i) =>
      along(k, p[(i + 1) % 4], a, (w) => plate(k, rect(0.06, 6.7, w - 0.06, high), [], pink, 0.16))
    )
    return true
  },
}
export default model
