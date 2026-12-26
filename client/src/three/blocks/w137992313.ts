import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { sashWindow } from './sashWindow'
import { pitch, plate, type Point } from '../regional/magdaleneRiver'
import { forecourt, pipe, stack, streetDoor } from '../regional/magdaleneStreet'
import { axes, pubId, ways } from '../regional/quaysidePlan'
import { outline, paveWay } from '../regional/quaysideParts'
import { along } from '../regional/wallFrame'
import type { BuildingDetail } from './types'

// The Pickerel Inn, 30 Magdalene Street: painted brick in three storeys, with
// a carriage arch to the yard at its north end.
// https://www.geograph.org.uk/photo/7906682 (28 July 2023, off-white)
// https://www.geograph.org.uk/photo/6822109 (9 July 2016, light blue)
// Eaves and ridge follow the 2022 lidar surface. The yard side is an estimate.
const wall = 'paintedStock:#eceae2',
  ink = 'enamel:#22292b',
  slate = 'slate:#9ba0a4'
const at = (s: number, h: number, d: number): Point => [s, h, -d]
const rect = (l: number, b: number, r: number, t: number): Vec2[] => [
  [l, b],
  [r, b],
  [r, t],
  [l, t],
]
const { l, r, clear } = ways[pubId],
  mid = (l + r) / 2

/** A small sash under a painted arch, with its frame in the house colour. */
function light(k: Kit, x: number, sill: number, w = 0.82, h = 1.55) {
  sashWindow(k, x, sill + h / 2, -0.05, w, h, 2)
  for (const s of [-1, 1]) k.box(x + s * (w / 2 + 0.035), sill + h / 2, 0.012, 0.07, h + 0.05, 0.05, ink)
  k.box(x, sill + h + 0.03, 0.012, w + 0.14, 0.07, 0.05, ink)
  k.box(x, sill - 0.05, 0.05, w + 0.24, 0.09, 0.16, ink)
}

/** The hanging sign on its scrolled bracket. */
function sign(k: Kit, x: number, y: number) {
  k.rod(x, y + 0.72, 0, x, y + 0.72, 1.25, 0.022, ink, 6)
  k.rod(x, y + 1.15, 0, x, y + 0.74, 1, 0.014, ink, 6)
  for (const d of [0.3, 0.62, 0.95]) {
    for (let i = 0; i < 6; i++) {
      const a = (i * Math.PI) / 3,
        b = ((i + 1) * Math.PI) / 3
      const q = 0.12
      k.rod(
        x,
        y + 0.86 + q * Math.sin(a),
        d + q * Math.cos(a),
        x,
        y + 0.86 + q * Math.sin(b),
        d + q * Math.cos(b),
        0.011,
        ink,
        5
      )
    }
  }
  k.box(x, y + 0.1, 0.66, 0.06, 1.02, 0.86, ink)
  // A pike over blue water, as on the board of 2023. The lettering is too small to read.
  for (const s of [-1, 1]) {
    k.box(x + s * 0.034, y + 0.1, 0.66, 0.012, 0.88, 0.72, '#3e6f94')
    k.box(x + s * 0.041, y - 0.16, 0.66, 0.012, 0.3, 0.7, '#2c4d6a')
    k.ball(x + s * 0.045, y + 0.16, 0.66, 0.02, 0.075, 0.25, '#a9b08a')
    k.box(x + s * 0.045, y + 0.16, 0.4, 0.014, 0.15, 0.1, '#a9b08a', Math.PI / 4)
  }
}

const model: BuildingDetail = {
  id: pubId,
  name: 'The Pickerel Inn',
  aliases: ['The Pickerel'],
  view: [-80.15, -669.45, -87.4, -661.7, 4.5],
  wall,
  roof: slate,
  eaves: 8.3,
  mass(k, site) {
    const p = site.points,
      base = k.scope === 'building' ? -0.12 : -0.45
    if (p.length !== 4) return false
    const eaves = 8.3,
      ridge = 10.15,
      back = 7.5
    const F = axes(p[1], p[2])
    along(k, p[1], p[2], (w) => {
      forecourt(k, p[1], p[2])
      const first = [2.6, 5.9, 8.85],
        second = [2.7, 5.9, 9.05, 12.05]
      const holes = [
        ...first.map((x) => rect(x - 0.41, 3.55, x + 0.41, 5.1)),
        ...second.map((x) => rect(x - 0.41, 6.22, x + 0.41, 7.77)),
      ]
      // The arch leaves a pier of 0.3 m to No. 29.
      const arch = outline({ x: mid, sill: 0, w: r - l, h: clear, arch: 0.28 }).slice(2)
      plate(
        k,
        [[0, base], [l, base], ...arch.slice().reverse(), [r, base], [w, base], [w, eaves], [0, eaves]],
        [
          rect(0.55, base + 0.01, 1.55, 2.62),
          rect(2.25, 1.05, 5.05, 2.55),
          rect(5.75, 1.05, 9.1, 2.55),
          ...holes,
        ],
        wall
      )
      for (const x of first) light(k, x, 3.55)
      for (const x of second) light(k, x, 6.22)
      k.box(w / 2, 5.72, 0.02, w, 0.14, 0.08, wall)
      // Pub front: two broad windows between pilasters under a long board.
      streetDoor(k, { x: 1.05, w: 1, foot: 0.17, top: 2.55, paint: ink, glass: 1.1 })
      for (const [a, b] of [
        [2.25, 5.05],
        [5.75, 9.1],
      ]) {
        const c = (a + b) / 2,
          run = b - a
        k.box(c, 1.8, -0.16, run, 1.5, 0.02, 'shopWindow:#6f6557')
        for (let i = 0; i <= 3; i++) k.box(a + (run * i) / 3, 1.8, 0.0, 0.07, 1.5, 0.1, ink)
        k.box(c, 2.2, 0.0, run, 0.045, 0.08, ink)
        k.box(c, 1.02, 0.07, run + 0.12, 0.08, 0.2, ink)
        k.box(c, 0.6, 0.02, run, 0.76, 0.06, ink)
        for (let i = 0; i < 3; i++)
          k.box(a + (run * (i + 0.5)) / 3, 0.6, 0.055, run / 3 - 0.2, 0.5, 0.02, 'enamel:#2f383b')
      }
      for (const x of [0.35, 1.9, 5.4, 9.35]) {
        k.box(x, 1.36, 0.05, 0.26, 2.4, 0.12, ink)
        k.box(x, 2.5, 0.08, 0.32, 0.14, 0.18, ink)
      }
      k.box(4.85, 2.88, 0.1, 9.4, 0.5, 0.18, ink)
      k.box(4.85, 3.16, 0.16, 9.6, 0.08, 0.34, ink)
      // Lettered so on the board of 9 July 2016.
      k.sign(4.85, 2.88, 0.196, 3.6, 0.36, 'THE PICKEREL INN', 'transparent', '#d9c48b', 0, {
        border: false,
        weight: 600,
        height: 0.7,
        tracking: 0.05,
        pixelsPerMetre: 260,
      })
      // Timber lining of the arch, the lantern over it and the yard walls.
      for (const x of [l, r]) k.box(x + (x === l ? 0.09 : -0.09), 1.5, -0.12, 0.18, 3.15, 0.3, ink)
      for (let i = 1; i < arch.length; i++) {
        const [a, b] = [arch[i - 1], arch[i]]
        k.box(
          (a[0] + b[0]) / 2,
          (a[1] + b[1]) / 2 - 0.05,
          -0.1,
          Math.hypot(b[0] - a[0], b[1] - a[1]) + 0.05,
          0.2,
          0.32,
          ink,
          0,
          0,
          Math.atan2(b[1] - a[1], b[0] - a[0]) + Math.PI
        )
      }
      k.rod(9.75, 4.1, 0.02, 9.75, 4.35, 0.62, 0.02, ink, 6)
      k.rod(9.75, 3.8, 0.02, 9.75, 4.34, 0.58, 0.014, ink, 6)
      k.cyl(9.75, 4.6, 0.66, 0.15, 0.09, 0.36, 'glass:#8f9a94', 6)
      k.cyl(9.75, 4.86, 0.66, 0.03, 0.18, 0.16, ink, 6)
      sign(k, 6.9, 5.5)
      const deep = F.local(p[0])[1]
      paveWay(k, l, r, 5.3, 'flags:#c9c3b7', 0.5)
      along(k, [l, 0], [l, -5.45], (run) => plate(k, rect(0, base, run, 3.15), [], wall))
      along(k, [r, -5.25], [r, 0], (run) => plate(k, rect(0, base, run, 3.15), [], wall))
      k.tri(at(l, 3.12, 0), at(l, 3.12, 5.45), at(r, 3.12, 5.25), '#6a5f52')
      k.tri(at(l, 3.12, 0), at(r, 3.12, 5.25), at(r, 3.12, 0), '#6a5f52')
      for (const d of [1.2, 2.6, 4]) k.box(mid, 3.02, -d, r - l, 0.2, 0.18, '#4d443a')

      pipe(k, 0.12, 0.08, 0.05, eaves - 0.1)
      k.box(w / 2, eaves - 0.02, 0.12, w, 0.14, 0.2, ink)
      pitch(
        k,
        [
          at(-0.12, eaves - 0.12, -0.24),
          at(w + 0.05, eaves - 0.12, -0.24),
          at(w + 0.05, ridge, 2.75),
          at(-0.12, ridge, 2.75),
        ],
        slate
      )
      pitch(
        k,
        [
          at(-0.12, ridge, 2.75),
          at(w + 0.05, ridge, 2.75),
          at(w + 0.12, back - 0.05, 5.35),
          at(-0.12, back - 0.05, deep + 0.12),
        ],
        slate
      )
      k.box(w / 2, ridge + 0.03, -2.75, w + 0.1, 0.1, 0.24, 'slate:#7d7f80')
      stack(k, w - 0.42, -3, 0.66, 1.5, 9.2, 11.4, 'brick:#cfae9c', 4)
      stack(k, 0.5, -3.4, 0.66, 1, 9, 11.2, 'brick:#cfae9c', 2)
    })
    along(k, p[0], p[1], (w) => {
      plate(
        k,
        [
          [0, base],
          [w, base],
          [w, eaves],
          [w - 2.75, ridge - 0.03],
          [0, back],
        ],
        [],
        wall,
        -0.03
      )
    })
    along(k, p[2], p[3], (w) =>
      plate(
        k,
        [
          [0, base],
          [w, base],
          [w, back],
          [2.75, ridge - 0.03],
          [0, eaves],
        ],
        [],
        wall,
        -0.03
      )
    )
    along(k, p[3], p[0], (w) => {
      const s = F.local(p[3])[0],
        [a, b] = [s - r, s - l]
      plate(k, rect(0, base, a, 3.15), [], wall)
      plate(k, rect(b, base, w, 3.15), [], wall)
      plate(k, rect(0, 3.15, w, back), [], wall)
      k.box((a + b) / 2, 3.22, 0.03, b - a + 0.3, 0.24, 0.12, ink)
      for (const x of [1.9, 5.8, 9.4]) light(k, x, 5.4, 0.82, 1.3)
    })
    return true
  },
}
export default model
