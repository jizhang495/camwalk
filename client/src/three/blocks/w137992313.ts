import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { sashWindow } from './sashWindow'
import { pitch, plate, type Point } from '../regional/magdaleneRiver'
import { forecourt, pipe, stack, streetDoor } from '../regional/magdaleneStreet'
import { axes, pubId, ways } from '../regional/quaysidePlan'
import { pickerelRoom, pickerelWindow } from '../regional/pickerelInn'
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
      const first = [2.6, 5.79, 8.85],
        second = [2.7, 5.9, 9.05, 12.05]
      const holes = [
        ...first.map((x) => rect(x - 0.41, 3.41, x + 0.41, 4.96)),
        ...second.map((x) => rect(x - 0.41, 6.22, x + 0.41, 7.77)),
      ]
      // The arch leaves a pier of 0.3 m to No. 29.
      const head = clear + 0.736
      const arch = outline({ x: mid, sill: 0, w: r - l, h: head, arch: 0.28 }).slice(2)
      const bays = [
        [3.538, 5.978],
        [6.819, 9.126],
      ]
      // The narrow shut passage by No. 31 is separate from the pub door
      // and from the open carriage arch leading to the courtyard.
      const passage = outline({ x: 0.855, sill: 0, w: 1.341, h: 2.316, arch: 0.22 })
      plate(
        k,
        [[0, base], [l, base], ...arch.slice().reverse(), [r, base], [w, base], [w, eaves], [0, eaves]],
        [
          passage,
          rect(2.138, 0.012, 3.194, 2.441),
          ...bays.map(([a, b]) => rect(a, 1.311, b, 2.471)),
          ...holes,
        ],
        wall
      )
      for (const x of first) light(k, x, 3.41)
      for (const x of second) light(k, x, 6.22)
      k.box(w / 2, 5.72, 0.02, w, 0.14, 0.08, wall)
      plate(k, passage, [], '#231c1b', -0.193)
      for (let i = 0; i < 11; i++) {
        const h = 2.09 + 0.216 * Math.sin(((i + 0.5) * Math.PI) / 11)
        k.box(0.248 + i * 0.121, h / 2, -0.155, 0.115, h, 0.054, 'weatheredOak:#3d302b')
      }
      for (const x of [0.194, 1.516]) k.box(x, 1.041, -0.073, 0.07, 2.083, 0.155, ink)
      k.box(0.855, 1.119, -0.119, 1.33, 0.152, 0.044, ink)
      // Two paired windows with shallow segmental tops. The new paint is
      // dark, the bright surrounds and sill follow the earlier joinery.
      streetDoor(k, { x: 2.666, w: 1.056, foot: 0.126, top: 2.465, paint: ink, glass: 1.103, clear: true })
      for (const [a, b] of bays) pickerelWindow(k, a, b)
      for (const x of [1.953, 3.362, 6.161, 6.647, 9.31]) {
        k.box(x, 1.308, 0.037, 0.354, 2.497, 0.124, ink)
        k.box(x, 2.484, 0.075, 0.396, 0.103, 0.18, ink)
      }
      k.box(9.964, 0.69, 0.025, 1.06, 1.282, 0.087, ink)
      k.box(9.964, 0.681, 0.074, 0.804, 0.879, 0.03, 'enamel:#42423c')
      k.box(5.699, 2.787, 0.112, 7.973, 0.533, 0.184, ink)
      k.box(5.699, 3.093, 0.157, 8.183, 0.092, 0.341, 'weatheredOak:#44322a')
      const gilt = '#dfca91'
      for (const y of [2.546, 3.024]) k.box(5.699, y, 0.207, 7.922, 0.018, 0.017, gilt)
      for (const x of [2.105, 9.219])
        k.sign(x, 2.798, 0.211, 0.245, 0.166, '30', 'transparent', gilt, 0, {
          border: false,
          weight: 500,
          height: 0.82,
        })
      k.sign(5.645, 2.795, 0.211, 4.213, 0.399, 'THE PICKEREL INN', 'transparent', gilt, 0, {
        border: false,
        weight: 600,
        height: 0.77,
        tracking: 0.034,
        pixelsPerMetre: 325,
      })
      pickerelRoom(k)
      // Timber lining of the arch, the lantern over it and the yard walls.
      // The projecting arch is taller than the ceiling behind the fascia.
      // Draw the soffit inside the existing jambs, leaving the way clear.
      for (const x of [l, r])
        k.box(x + (x === l ? 0.09 : -0.09), (head - 0.25) / 2, -0.12, 0.18, head - 0.25, 0.3, ink)
      k.box(mid, (head + 3.07) / 2, -0.296, r - l, head - 3.07, 0.158, ink)
      k.box(mid, 3.591, -0.18, r - l - 0.244, 0.141, 0.127, 'weatheredOak:#3b3531')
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
      sign(k, 7.122, 5.647)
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
