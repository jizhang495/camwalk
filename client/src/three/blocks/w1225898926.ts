import type { Vec2 } from '../../geo'
import { foundationLevel } from '../foundations'
import type { Kit } from '../kit'
import { block, onSide, punched, rect } from '../regional/judgeParts'
import {
  archDoor,
  buttress,
  chimney,
  dark,
  elevation,
  rooflights,
  sill,
  step,
  volume,
  wing,
  type Light,
  type Skin,
} from '../regional/leysParts'
import { windowGlass } from '../wallPanel'
import { near } from './regionalDetails'
import type { BuildingDetail } from './types'

// Kelvin House of the Leys School, on The Fen Causeway. Geograph 3922385 (12
// January 2014) and 6007084 (29 August 2018) show red brick with yellow stone
// bands, a square bay, a hipped tower with the door at the east end, five
// rooflights and a plain brick addition to the west. The 1 m survey gives the
// roofs. The side to the school grounds is an estimate.
// https://www.theleys.net/about-us/explore-the-leys
// https://www.geograph.org.uk/photo/3922385
// https://www.geograph.org.uk/photo/6007084
const red = 'brick:#d2b7ba:#947973:0.73'
const dress = 'portland:#f8eada'
const slate = 'slate:#aab2bc'
const skin = {
  wall: red,
  dress,
  seed: 1,
  bands: [
    [0.75, 0.16],
    [1.3, 0.14],
    [4.48, 0.19],
    [5.93, 0.22],
    [8.9, 0.2],
  ],
} satisfies Skin
const bay: Skin = { ...skin, bands: [...skin.bands, [6.88, 0.14]] }
const modern: Skin = { wall: 'brick:#f7dcda:#b9958c:0.48', dress: 'portland:#c3bbae', bars: dark }
const course = 'brick:#be8c81'
const crest = '#8a5a4a'
const tall = (at: number[], w = 1.9): Light => ({ y: 1.45, h: 2.6, w, at, lights: 3, rails: [0.62] }),
  upper = (at: number[], w = 1.7): Light => ({ y: 6.2, h: 2.1, w, at, lights: 3, rails: [0.58] })

// Two transoms on the Fen Causeway elevation. The short middle and upper
// lights of the projecting bay sit between the continuous stone courses.
const lower = (x: number, w: number, lights = 3): Light => ({
  y: 1.44,
  h: 3.04,
  w,
  at: [x],
  lights,
  rails: [0.59, 0.8],
})

// The transom lights reflect the sky above dark lower panes. Set the small
// casements behind the stone mullions, keeping the pale stone and dark
// opening frame distinct in the street view.
function streetLights(k: Kit, span: Vec2, top: number, rows: Light[], finish: Skin = skin) {
  elevation(k, span, [-0.4, top], rows, finish)
  for (const { at, y, h, w, lights = 1, rails = [] } of rows) {
    if (typeof at === 'number') continue
    const cuts = y < 5 ? [...rails, 1] : [0, ...rails, 1]
    for (const x of at) {
      const left = x - w / 2
      rect(k, left, left + w, y + cuts[0] * h, y + h, -0.135, '#252325')
      for (let i = 0; i < lights; i++) {
        const u = left + ((i + 0.5) * w) / lights
        for (let j = 1; j < cuts.length; j++) {
          const bottom = y + cuts[j - 1] * h
          const height = (cuts[j] - cuts[j - 1]) * h
          const tint = y < 5 ? 'glass:#8797a3' : 'glass:#c1d1dc'
          windowGlass(k, u, bottom + height / 2, -0.114, w / lights - 0.15, height - 0.15, 3 + i, y < 5, tint)
        }
      }
    }
  }
}

// The west addition has a four-light steel window above three paired ones.
// Keep the brick reveals and the dark frame behind the sill's leading edge.
function westFront(k: Kit, w: number, top: number) {
  const casement = (x: number, y: number, width: number, h: number, lights: number) => {
    const l = x - width / 2,
      r = x + width / 2
    windowGlass(k, x, y + h / 2, -0.15, width, h, lights, false, 'glass:#d6e3eb')
    for (let i = 0; i <= lights; i++) {
      const c = l + (i * width) / lights
      rect(k, Math.max(l, c - 0.04), Math.min(r, c + 0.04), y, y + h, -0.116, dark)
    }
    for (const v of [y, y + h * 0.7, y + h])
      rect(k, l, r, Math.max(y, v - 0.035), Math.min(y + h, v + 0.035), -0.106, dark)
    // punched() already closes the lower sill back to the glazing.
    block(k, [l - 0.04, r + 0.04], [y - 0.09, y], [y < 4 ? 0 : -0.15, 0.05], course, 'ftlr')
    rect(k, l, r, y + h, y + h + 0.19, 0.015, course)
  }
  const span = w * 0.26
  for (const i of [-1, 0, 1]) {
    const x = w / 2 + i * span
    const opening = { y: 1.62, h: 2.27, w: 1.31 }
    punched(
      k,
      [i === -1 ? 0 : x - span / 2, i === 1 ? w : x + span / 2],
      [-0.4, 5.62],
      0,
      x,
      [opening],
      modern.wall,
      0.15
    )
    casement(x, opening.y, opening.w, opening.h, 2)
  }
  const high = { y: 6.09, h: 2.42, w: 2.67 }
  punched(k, [0, w], [5.62, top], 0, w / 2, [high], modern.wall, 0.15)
  casement(w / 2, high.y, high.w, high.h, 4)
  block(k, [0, w], [5.62, 5.73], [0, 0.045], course, 'ftu')
}

export default {
  id: 'w1225898926',
  name: 'Kelvin House, The Leys School',
  partOf: 'w138144307',
  view: [182.3, 742, 182.9, 750.95, 5],
  wall: red,
  eaves: 9.5,
  roofRise: 0,
  mass(k, site) {
    const p = site.points
    if (p.length !== 10 || !near(p[0], 196.1, 763.3)) return false
    const level = foundationLevel(site)
    const n1 = step(p[1], p[2], 4.1),
      n2 = p[6],
      s1 = step(p[0], p[9], 4.1),
      s2 = step(p[0], p[9], 20.9)
    // Main range below one long roof
    wing(k, site, {
      at: [s2, s1, n1, n2],
      eaves: 9.5,
      ridge: 13.9,
      skin,
      sides: [{ rows: [tall([2.4, 5.8, 9.4, 13.8]), upper([2.4, 5.8, 9.4, 13.8])] }, 9, null, 9],
      roof: { finish: slate, ridge: crest, over: 0.1, cope: dress },
    })
    onSide(k, n1, p[2], (w) => {
      streetLights(k, [0, 2.72], 9.5, [lower(1.49, 1.69)])
      streetLights(k, [2.72, w], 9.5, [
        lower(3.57, 1.09, 2),
        { y: 6.56, h: 1.8, w: 1.09, at: [3.57], lights: 2, rails: [0.36, 0.68] },
      ])
      buttress(k, 0.25, 0.44, 0.45, [-0.4, 7.6], red, dress)
    })
    onSide(k, p[2], p[5], (w) => rect(k, 0, w, 8.9, 9.5, 0, red))
    onSide(k, p[5], n2, (w) => {
      streetLights(k, [0, w], 9.5, [
        lower(2.34, 1.95),
        { ...upper([2.34], 1.95), y: 5.72, h: 2.44, rails: [0.74] },
      ])
      buttress(k, w - 0.34, 0.52, 0.5, [-0.4, 7.6], red, dress)
    })
    // Match roofOver's ridge axis. The front wall diverges enough from
    // the back that tracing it buries the two western skylights.
    const run = Math.hypot(s1[0] - n1[0], s1[1] - n1[1]) / 2
    const axis = Math.atan2(s1[1] - s2[1], s2[0] - s1[0])
    const centre = (i: number) => (s1[i] + s2[i] + n1[i] + n2[i]) / 4
    k.at(centre(0), 0, centre(1), axis, () => {
      k.at(0, 0, run, 0, () => rooflights(k, [-5, -2.5, 0, 2.5, 5], [0.95, 1.1], 9.5, 4.4 / run, 2.3))
    })
    // Square bay with three groups of lights
    onSide(k, p[3], p[4], (w) => {
      const group = (l: number, r: number, width: number, lights: number) => {
        const x = (l + r) / 2
        streetLights(
          k,
          [l, r],
          9.2,
          [
            lower(x, width, lights),
            { y: 5.11, h: 0.68, w: width, at: [x], lights },
            { y: 7.02, h: 1.39, w: width, at: [x], lights, rails: [0.59] },
          ],
          bay
        )
      }
      group(0, w * 0.3, 0.74, 1)
      group(w * 0.3, w * 0.7, 2.05, 3)
      group(w * 0.7, w, 0.74, 1)
    })
    wing(k, site, {
      at: [p[5], p[2], p[3], p[4]],
      eaves: 8.95,
      parapet: 0.25,
      skin: bay,
      sides: [null, {}, { from: 9.2 }, {}],
      roof: { finish: 'metal:#8f979c' },
    })
    // Tower with the entrance, under a hipped roof
    wing(k, site, {
      at: [s1, p[0], p[1], n1],
      eaves: 8.7,
      ridge: 13.2,
      skin,
      sides: [
        { rows: [tall([2], 1.4)] },
        {
          rows: [
            { y: 1.6, h: 1.8, w: 1.5, at: [2.4, 9.8], lights: 2, rails: [0.6] },
            { y: 5.35, h: 1.3, w: 1.5, at: [2.4, 6, 9.8], lights: 2 },
            { y: 7.1, h: 1.2, w: 1.5, at: [2.4, 6, 9.8], lights: 2 },
          ],
          paint() {
            archDoor(k, 6, sill(k, 6, level), 1.5, 2.7, '#5b3b2a')
          },
        },
        null,
        null,
      ],
      roof: { finish: slate, hips: [0, 4], cope: false, ridge: crest, over: 0.18 },
    })
    onSide(k, p[1], n1, (w) => {
      streetLights(k, [0, 1.95], 8.7, [{ y: 1.94, h: 1.64, w: 1.08, at: [0.97], lights: 2, rails: [0.61] }])
      streetLights(k, [1.95, w], 8.7, [lower(3.02, 1.57)])
    })
    // The mapped 1.71 m return at the corner brings the later wing forward.
    const top = 9.65
    volume(
      k,
      site,
      [p[9], s2, n2, p[7], p[8]],
      top,
      [
        {
          rows: [
            { y: 1.4, h: 1.9, w: 1.3, at: 3, lights: 2, plain: true },
            { y: 5.7, h: 2, w: 1.9, at: 2, lights: 3, plain: true },
          ],
        },
        null,
        { paint: (w) => block(k, [0, w], [5.62, 5.73], [0, 0.045], course, 'ftu') },
        { from: top, paint: (w) => westFront(k, w, top) },
        { rows: [{ y: 5.7, h: 2, w: 1.9, at: 2, lights: 3, plain: true }] },
      ],
      modern,
      { cap: 'metal:#9aa19f' }
    )
    onSide(k, s2, s1, () => chimney(k, 8, -1.6, [10.4, 14.6], red, 3))
    return true
  },
} satisfies BuildingDetail
