import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { pitch, plate, type Point } from '../regional/magdaleneRiver'
import { fascia, forecourt, framedSash, pipe, shopWindow, stack, streetDoor } from '../regional/magdaleneStreet'
import { audioVisual } from '../regional/magdaleneDisplays'
import { along } from '../regional/wallFrame'
import type { BuildingDetail } from './types'

// Grade II, list entry 1126160: a house of the sixteenth century, timber-framed
// and plastered, refronted in the eighteenth, with a jettied first floor.
// https://commons.wikimedia.org/wiki/File:29_Magdalene_Street,_Cambridge.jpg (14 August 2022)
// https://www.geograph.org.uk/photo/6822109 (9 July 2016)
// Eaves and ridge follow the 2022 lidar surface. The rear is an estimate.
const pink = 'matte:#ecd0c3',
  painted = 'paintedStock:#eecdbd',
  red = 'matte:#a8382d',
  slate = 'slate:#9ba0a4'
/** First corner of 26 Magdalene Street, w137983092, across the mouth of the yard. */
const yardCorner: Vec2 = [-102, -675.7]
const at = (s: number, h: number, d: number): Point => [s, h, -d]
const rect = (l: number, b: number, r: number, t: number): Vec2[] => [
  [l, b],
  [r, b],
  [r, t],
  [l, t],
]

const model: BuildingDetail = {
  id: 'w137983082',
  name: '29 Magdalene Street',
  aliases: ['Audio Visual Consultancy'],
  view: [-89.9, -676.55, -96.4, -670.3, 3],
  wall: pink,
  roof: slate,
  eaves: 5,
  mass(k: Kit, site) {
    const p = site.points,
      base = k.scope === 'building' ? -0.12 : -0.45
    if (p.length !== 4) return false
    const jut = 0.3,
      jetty = 2.72,
      eaves = 5.05,
      ridge = 7.75
    // The flags run on across the mouth of Cross Keys Yard to the next shop.
    along(k, p[2], yardCorner, () => forecourt(k, p[2], yardCorner))
    along(k, p[1], p[2], (w) => {
      forecourt(k, p[1], p[2])
      // Shop: small panes, two pairs of red doors and a painted brick riser.
      const parts: [number, number][] = [
        [0, 0.35],
        [5, 5.02],
        [6.35, 6.55],
        [9.62, 9.98],
        [10.85, w],
      ]
      for (const [l, r] of parts) plate(k, rect(l, base, r, jetty), [], painted)
      for (const [l, r, cols] of [
        [0.35, 5, 9],
        [6.55, 9.62, 5],
      ])
        shopWindow(k, {
          x: (l + r) / 2,
          w: r - l,
          sill: 0.62,
          top: 2.38,
          cols,
          bars: l < 1 ? [1.04, 1.49, 1.95, 2.198] : [2.17],
          foot: 0,
          riser: painted,
          ledge: red,
          stock: 'clear',
          seed: 0,
        })
      for (const [l, r] of [
        [0.3, 5.05],
        [6.5, 9.68],
      ]) {
        k.box((l + r) / 2, 2.44, 0.03, r - l, 0.1, 0.12, red)
        for (const x of [l, r]) k.box(x, 1.5, 0.03, 0.12, 1.85, 0.12, red)
      }
      streetDoor(k, { x: 5.68, w: 1.28, foot: 0, top: 2.42, paint: red, leaves: 2, glass: 0.85, clear: true })
      for (const x of [5.36, 6]) for (const y of [1.23, 1.64]) k.box(x, y, -0.095, 0.46, 0.036, 0.041, red)
      streetDoor(k, { x: 10.41, w: 0.86, foot: 0, top: 2.42, paint: red })
      k.box(w / 2, 2.52, 0.02, w, 0.1, 0.1, red)
      k.at(0, 0, jut - 0.05, 0, () => fascia(k, 0.02, w - 0.02, 2.54, 2.9, '#efece4', [[0.4, '29']]))
      audioVisual(k)
      // First floor, standing out over the shop.
      k.at(0, 0, jut, 0, () => {
        plate(k, rect(0, jetty, w, eaves + 0.05), [], pink)
        for (const [x, width, h] of [
          [3.2, 0.92, 1.5],
          [6.6, 0.88, 1.5],
          [9.5, 0.86, 1.45],
        ])
          framedSash(k, x, 3.2 + h / 2, width, h, red)
        k.box(0.06, (jetty + eaves) / 2, 0.02, 0.14, eaves - jetty, 0.06, '#4a4442')
        k.box(5.1, 4.62, 0.02, 0.2, 0.16, 0.04, '#8a857c')
        k.box(w / 2, eaves - 0.05, 0.07, w + 0.1, 0.12, 0.14, 'enamel:#272a2b')
      })
      k.tri(at(0, jetty, 0), at(w, jetty, -jut), at(0, jetty, -jut), pink)
      k.tri(at(0, jetty, 0), at(w, jetty, 0), at(w, jetty, -jut), pink)
      for (const [x, y] of [
        [0, 1],
        [w, -1],
      ])
        k.at(x, 0, jut / 2, (-y * Math.PI) / 2, () => plate(k, rect(-jut / 2, jetty, jut / 2, eaves), [], pink))
      pipe(k, w - 0.12, 0.08, 0.05, jetty)
      pitch(
        k,
        [
          at(-0.02, eaves - 0.1, -jut - 0.22),
          at(w + 0.16, eaves - 0.1, -jut - 0.22),
          at(w + 0.16, ridge, 2.9),
          at(-0.02, ridge, 2.9),
        ],
        slate
      )
      pitch(
        k,
        [at(-0.02, ridge, 2.9), at(w + 0.16, ridge, 2.9), at(w + 0.16, 4.75, 6.05), at(-0.02, 4.75, 6.4)],
        slate
      )
      k.box(w / 2, ridge + 0.03, -2.9, w + 0.1, 0.1, 0.24, 'slate:#7d7f80')
      stack(k, 0.5, -3.1, 0.7, 1.3, 6.8, 9, 'stock:#b89f86', 3)
      stack(k, 9, -3.6, 0.62, 0.9, 6.6, 8.6, 'brick:#cfae9c', 2)
    })
    const end = (x0: number, y0: number) => (w: number) =>
      plate(
        k,
        [
          [0, base],
          [w, base],
          [w, y0],
          [x0, ridge - 0.04],
          [0, y0 === 4.9 ? 5 : 4.9],
        ],
        [],
        pink
      )
    along(k, p[0], p[1], (w) => end(w - 2.9, 5)(w))
    along(k, p[2], p[3], (w) => {
      end(2.9, 4.9)(w)
      k.box(2.9, 3.9, 0.01, 0.8, 1.1, 0.06, red)
      k.box(2.9, 3.9, 0.035, 0.62, 0.92, 0.03, 'glass:#3d4a5a')
    })
    along(k, p[3], p[0], (w) => {
      plate(k, rect(0, base, w, 4.95), [], painted)
      for (const x of [2.4, 6, 9.4]) framedSash(k, x, 3.9, 0.85, 1.25, '#e6e2d8')
      for (const x of [2.4, 9.4]) framedSash(k, x, 1.5, 0.9, 1.3, '#e6e2d8')
      k.box(6, 1, 0.03, 0.95, 2, 0.08, red)
    })
    return true
  },
}
export default model
