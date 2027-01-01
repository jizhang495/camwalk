import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { hallRooms } from '../regional/wolfsonHallParts'
import { annexe, landing, pier, piers, soffit as under } from '../regional/wolfsonHallPlan'
import { glass, hole, pierced } from '../regional/wychfieldParts'
import { sheet } from '../regional/placeParts'
import {
  brick,
  deck,
  felt,
  frame,
  from,
  frustum,
  gardenRoom,
  lead,
  metal,
  range,
  rect,
  ribbon,
  seen,
  shell,
} from '../regional/wolfsonParts'
import type { BuildingDetail } from './types'

// Dining hall and combination room of Wolfson College, with the club room below. Ferrey and
// Mennim of York, opened in 1977. Pale ribbed concrete over an open arcade.
// The gallery’s December 2020 folder shows the east side and garden rooms, exposure
// undated. Stephen Craven’s 25 August 2025 photographs show the ramp and front arcade.
// https://www.geograph.org.uk/photo/8138691
// https://www.geograph.org.uk/photo/8138675
// https://www.cambridge-colleges.co.uk/wolfson-college/
// https://www.wolfson.cam.ac.uk/about/our-history
// Rooms and doors: college plan of July 2023.
// https://www.wolfson.cam.ac.uk/sites/default/files/2023-07/college_plan_colour_latest.pdf
// Measured: hall 7.5 m, roof lantern 9.7 m, kitchen plant 9 m, rooms to the west 6.3 m.
// Environment Agency lidar, December 2019.
// Estimated: the west side as a mirror of the east, and the kitchen side.
const pale = seen('render:#cbb795'),
  shade = seen('render:#b4a68a'),
  paving = 'flags:#b6ab9c'
const [top, bay] = [7.55, 3.5]

/** Light ribs, recessed bronze frames and lead sills above the arcade. */
function upper(k: Kit, w: number, n: number, start = 0) {
  const bays = Array.from({ length: n }, (_, i) => hole(start + (i + 0.5) * bay, 1.298, 3.988, 2.535))
  pierced(k, [0, w], [under, top], bays, pale, 0.184)
  for (let i = 0; i <= n; i++) {
    const x = Math.min(w - 0.4, Math.max(0.4, start + i * bay))
    k.box(x, (under + top) / 2, 0.022, 0.778, top - under + 0.092, 0.106, pale)
  }
  for (const h of bays) {
    const x = (h.l + h.r) / 2
    for (const s of [-1, 1])
      k.box(x + s * 0.916, (under + top) / 2, 0.051, 0.219, top - under + 0.162, 0.16, pale)
    glass(k, h, -0.182, { frame, tint: 'glass:#35464b', bar: 0.062, bars: [0.59] })
    k.box(x, 3.946, -0.013, 1.431, 0.113, 0.374, lead)
  }
  k.box(w / 2, under + 0.17, 0.023, w, 0.316, 0.08, pale)
  k.box(w / 2, top + 0.025, -0.004, w, 0.069, 0.213, lead)
}

// The round pipes turn out just above the side steps.
function downpipe(k: Kit, d: number) {
  const grey = 'metal:#555963'
  k.cyl(d, 3.859, 0.147, 0.067, 0.067, 7.075, grey, 8)
  k.box(d, 7.393, 0.141, 0.218, 0.222, 0.159, lead)
  k.rod(d, 0.353, 0.147, d, 0.23, 0.289, 0.069, grey, 8)
  for (const y of [0.478, 2.618, 3.482, 5.883]) {
    k.cyl(d, y, 0.147, 0.091, 0.091, 0.062, grey, 8)
    if (y > under) k.box(d, y, 0.072, 0.135, 0.053, 0.133, grey)
  }
}

// Two steps, a 2.67 m clear slope, contrasting kerbs and low lights.
// The lower end allows for the fall of the terrain across Front Court.
// https://www.wolfson.cam.ac.uk/wolfson-accessibility-guide-main-buildings
function approach(k: Kit, w: number) {
  for (const [rise, out] of [
    [0.07, 0.413],
    [landing, 0],
  ]) {
    const l = 0.038 - out,
      r = w - l,
      z = annexe - out
    k.box(w / 2, (rise - 0.29) / 2, annexe / 2, r - l, rise + 0.29, out - z, '#9d907d')
    sheet(
      k,
      [
        [l, rise + 0.004, out],
        [r, rise + 0.004, out],
        [r, rise + 0.004, z],
        [l, rise + 0.004, z],
      ],
      paving
    )
  }
  for (const [x, z] of piers) {
    k.box(x, under / 2, z, pier, under, pier, pale)
    k.box(x, 0.238, z, pier + 0.016, 0.119, pier + 0.016, 'aggregate:#afa89b')
  }
  const run = 4.38,
    foot = -0.056,
    crest = landing + 0.004,
    pitch = Math.atan2(crest - foot, run),
    half = 2.67 / 2
  k.at(w / 2, (crest + foot) / 2, run / 2, 0, () => {
    k.box(0, -0.079, 0, 2 * half, 0.154, run + 0.005, '#c8bcaa', pitch)
    for (const s of [-1, 1]) {
      const x = s * (half + 0.034)
      k.box(x, -0.072, 0, 0.068, 0.164, run + 0.008, '#726353', pitch)
      for (const z of [-1.676, -0.41, 0.867, 1.87])
        k.box(x, 0.018 - z * Math.tan(pitch), z, 0.046, 0.018, 0.109, '#eee0bd', pitch)
    }
  })
}

const model: BuildingDetail = {
  id: 'w24620505',
  name: 'Wolfson College',
  aliases: ['Wolfson College Dining Hall'],
  view: [-1132, 634, -1129, 610.5, 3.6],
  wall: pale,
  roof: felt,
  eaves: top,
  roofRise: 0,
  mass(k, site) {
    if (site.points.length !== 13) return false
    from(k, site.points[3], site.points[4], (w) => {
      const back = annexe
      approach(k, w)
      hallRooms(k, w)
      const ring = rect(0, w, back, 0)
      deck(k, ring, under, shade, true)
      upper(k, w, 5, (w - 5 * bay) / 2)
      k.at(w, 0, 0, Math.PI / 2, () => {
        upper(k, -back, 7)
        for (const d of [0.367, 7.38, 14.38, 21.38]) downpipe(k, d)
      })
      k.at(0, 0, back, -Math.PI / 2, () => {
        upper(k, -back, 8, -back - 8 * bay)
        for (const d of [0.367, 7.38, 14.38, 21.38]) downpipe(k, -back - d)
      })
      deck(k, ring, top, felt)
      // Lantern over the hall
      const lantern: [number, number, number, number] = [4, w - 4, -28, -7.6]
      shell(k, rect(...lantern), [top, 9.1], lead, [
        (d) => ribbon(k, 0.2, d - 0.2, top + 0.4, 8.9, 10, lead, 0.06),
        (d) => ribbon(k, 0.2, d - 0.2, top + 0.4, 8.9, 20, lead, 0.06),
        null,
        (d) => ribbon(k, 0.2, d - 0.2, top + 0.4, 8.9, 20, lead, 0.06),
      ])
      k.box(w / 2, 9.14, -17.8, w - 7.4, 0.2, 21, lead)
      frustum(k, [3.8, w - 3.8, -28.2, -7.4], [9.24, 9.75], 1.8, metal)
      // Kitchen
      const kitchen: Vec2[] = rect(-0.2, w + 0.35, -40.4, back)
      const [h, floors] = [7.4, 2]
      shell(k, kitchen, [-0.35, h], brick, [
        // Ends of both walks behind the arcade
        undefined,
        (d) => range(k, d, 'w.w', { h, floors, bare: true }),
        (d) => range(k, d, 'wDwww', { h, floors }),
        (d) => range(k, d, '...', { h, floors, bare: true }),
      ])
      deck(k, kitchen, h - 0.03, felt)
      shell(k, rect(2.4, w - 2.4, -39.2, -33), [h - 0.1, 9], 'metal:#4c4a48', [
        (d) => ribbon(k, 0.1, d - 0.1, h + 0.2, 8.8, 16, 'metal:#6d6a66', 0.08),
      ])
      deck(k, rect(2.4, w - 2.4, -39.2, -33), 9, felt)
      // Rooms towards the west court
      const west = rect(-9.2, -0.2, -37.7, -27.8)
      shell(k, west, [-0.35, 5.4], brick, [
        (d) => {
          gardenRoom(k, d - 1.1, { open: 3, n: 7 })
          sheet(
            k,
            [
              [d - 1.4, 5.4, 0],
              [d, 5.4, 0],
              [d, 6.3, -0.5],
              [d - 1.4, 6.3, -0.5],
            ],
            lead
          )
        },
        null,
        (d) => gardenRoom(k, d, { open: 0, n: 7 }),
        null,
      ])
      deck(k, rect(-9.2, -0.2, -37.2, -28.3), 6.3, metal)
      shell(k, west, [5.4, 6.28], lead, [null, null, null, undefined])
    })
    return true
  },
}
export default model
